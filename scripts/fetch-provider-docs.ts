#!/usr/bin/env bun
/** Refresh native Markdown and API specs without publishing partial snapshots. */

import { Database } from "bun:sqlite";
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { providerSources, type ProviderSource } from "./provider-doc-sources";

const ROOT = join(import.meta.dirname, "..");
const INDEX = "index.md";
const WORKERS = 4;
const MAX_BYTES = 10 * 1024 * 1024;
const MAX_SNAPSHOT_BYTES = 24 * 1024 * 1024;
const ACQUISITION_TIMEOUT_MS = 120_000;
const HTTP_METHODS = new Set(["get", "put", "post", "delete", "patch", "head", "options", "trace"]);

export interface Route {
  path: string;
  url: string;
  markdownAccept?: true;
}

export interface Page extends Route {
  title: string;
  content: string;
  emptyTables?: boolean;
}

type Snapshot = ReadonlyMap<string, string>;

function localPath(pathname: string): string {
  const parts = pathname.slice(1).split("/").map(decodeURIComponent);
  for (const part of parts) {
    if (!part || part === "." || part === ".." || /[%/\\<>:"|?*#\x00-\x1f]/.test(part) || /[. ]$/.test(part)
      || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part)) {
      throw new Error(`Unsafe documentation path: ${pathname}`);
    }
  }
  return parts.join("/").normalize("NFC");
}

export function discoverRoutes(source: ProviderSource, index = ""): Route[] {
  const indexUrl = new URL(source.discovery.path, source.origin);
  if (source.markdownAccept && source.discovery.kind !== "curated") throw new Error("Markdown negotiation requires curated routes");
  let targets: string[];
  if (source.discovery.kind === "curated") {
    if (!source.selected?.length || source.selected.some((path) => !/^\/(?!\/)[^?#]+\.md$/.test(path))) {
      throw new Error(`${source.skill}: curated sources require explicit origin-relative Markdown routes`);
    }
    targets = [...source.selected];
  } else if (source.discovery.kind === "llms") {
    if (!/^\s*#[ \t]+\S/.test(index)) throw new Error(`${indexUrl} did not return a Markdown index`);
    targets = [...index.matchAll(/^[ \t]*-\s+\[[^\n]+?\]\(([^)\s]+)\)/gm)].map((m) => m[1]);
  } else {
    if (!/^\s*(?:<\?xml[^>]*>\s*)?<urlset[\s>]/i.test(index) || !/<\/urlset>\s*$/i.test(index)) {
      throw new Error(`${indexUrl} did not return a sitemap urlset`);
    }
    targets = [...index.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1].replaceAll("&amp;", "&"));
  }
  return routesFromTargets(source, targets);
}

function routesFromTargets(source: ProviderSource, targets: readonly string[]): Route[] {
  const indexUrl = new URL(source.discovery.path, source.origin);
  const routes = new Map<string, Route>();
  function add(url: URL, stripPrefix?: string, options: { path?: string; markdownAccept?: true } = {}) {
    if (url.protocol !== "https:" || (!options.path && url.origin !== source.origin) || url.username || url.password || url.search || url.hash) {
      throw new Error(`Unexpected documentation URL: ${url.origin}${url.pathname}`);
    }
    const output = stripPrefix && url.pathname.startsWith(stripPrefix)
      ? `/${url.pathname.slice(stripPrefix.length)}` : url.pathname;
    const path = localPath(options.path ? `/${options.path}` : output);
    if (options.path && (path !== options.path || !SPEC_PATH.test(path))) throw new Error(`Invalid explicit API spec path: ${path}`);
    if (options.markdownAccept) url.pathname = url.pathname.slice(0, -3);
    const key = path.toLowerCase();
    const prior = routes.get(key);
    if (key === INDEX || (prior && prior.url !== url.href)) {
      throw new Error(`Conflicting documentation output path: ${path}`);
    }
    routes.set(key, { path, url: url.href, ...(options.markdownAccept && { markdownAccept: true as const }) });
  }

  for (const target of targets) {
    let url = new URL(target, indexUrl);
    if (source.aliases?.includes(url.origin) && !url.username && !url.password && !url.search && !url.hash) {
      url = new URL(source.origin + url.pathname);
    }
    if (url.origin !== source.origin || !source.prefixes.some((prefix) => url.pathname.startsWith(prefix)) || source.omit?.includes(url.pathname)) continue;
    if (source.discovery.kind === "sitemap" && !url.pathname.endsWith(".md")) {
      url.pathname = url.pathname.replace(/\/$/, "") + ".md";
    }
    if (url.pathname.endsWith(".md") && (!source.selected || source.selected.includes(url.pathname))) {
      add(url, source.stripPrefix, { markdownAccept: source.markdownAccept ? true : undefined });
    }
  }

  if (routes.size < source.minPages || routes.size > source.maxPages) {
    throw new Error(`${source.skill}: discovered ${routes.size} Markdown pages; expected ${source.minPages}–${source.maxPages}`);
  }
  for (const spec of source.specs ?? []) {
    if (typeof spec === "string") add(new URL(spec, source.origin), source.stripPrefix);
    else add(new URL(spec.url), undefined, { path: spec.path });
  }
  const paths = new Set([...routes.values()].map(({ path }) => path));
  for (const required of source.required) {
    if (!paths.has(required)) throw new Error(`${source.skill}: missing required page ${required}`);
  }
  return [...routes.values()].sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
}

function textLf(text: string): string {
  return text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function hasResponses(operation: unknown): boolean {
  if (!isRecord(operation) || !isRecord(operation.responses)) return false;
  const responses = Object.entries(operation.responses).filter(([key]) => !key.startsWith("x-"));
  return responses.length > 0 && responses.every(([key, value]) =>
    /^(?:default|[1-5](?:[0-9]{2}|XX))$/.test(key) && isRecord(value)
    && (typeof value.description === "string" || (typeof value.$ref === "string" && Boolean(value.$ref.trim()))));
}

const SPEC_PATH = /\.(?:json|ya?ml)$/i;
const OPENAPI_PATH = /(?:^|\/)(?:[a-z0-9]+(?:-[a-z0-9]+)*\.)?openapi\.(?:json|yaml)$/;

function parseSpec(path: string, content: string) {
  return /\.json$/i.test(path) ? JSON.parse(content) : Bun.YAML.parse(content);
}

function stripDocIndex(content: string): string {
  return content.replace(
    /^> ## Documentation Index\n(?:>[ \t]*\n)?> Fetch the complete documentation index at: [^\n]+\n> Use this file to discover all available pages before exploring further\.\s*\n+/,
    "",
  );
}

const SEARCH_FRONTMATTER_ENDPOINTS = new Map([
  ["https://docs.siliconflow.com", "https://docs.siliconflow.com/.well-known/search?q={query}"],
  ["https://exa.ai", "https://exa.ai/docs/.well-known/search?q={query}"],
]);

export function parsePage(route: Route, mediaType: string, text: string): Page {
  const type = mediaType.split(";", 1)[0].trim().toLowerCase();
  let content = textLf(text).replace(/\n*$/, "\n");
  if (SPEC_PATH.test(route.path)) {
    const allowed = /\.json$/i.test(route.path) ? /^(application\/(?:json|[a-z0-9.+-]+\+json)|text\/plain)$/
      : /^(?:application\/(?:yaml|x-yaml|[a-z0-9.+-]+\+yaml)|text\/(?:yaml|x-yaml|plain))$/;
    if (!allowed.test(type)) {
      throw new Error(`${route.url}: unexpected API spec type ${type || "(unknown)"}`);
    }
    const spec = parseSpec(route.path, content);
    const operations = isRecord(spec?.paths) ? Object.entries(spec.paths).flatMap(([endpoint, item]) =>
      endpoint.startsWith("/") && isRecord(item) ? Object.entries(item).filter(([method]) => HTTP_METHODS.has(method)).map(([, operation]) => operation) : []) : [];
    const openApiOk = typeof spec?.openapi === "string" && /^3\.\d+\.\d+$/.test(spec.openapi) && operations.some(hasResponses)
      && operations.every((operation) => isRecord(operation) && (!("responses" in operation) || hasResponses(operation)));
    const asyncApiOk = typeof spec?.asyncapi === "string" && /^[23]\.\d+\.\d+$/.test(spec.asyncapi)
      && isRecord(spec.channels) && Object.values(spec.channels).some((channel) => isRecord(channel) && Object.keys(channel).length > 0);
    if (!openApiOk && !asyncApiOk) {
      throw new Error(`${route.url}: expected an OpenAPI or AsyncAPI spec with operations or channels`);
    }
    if (openApiOk && !OPENAPI_PATH.test(route.path)) {
      throw new Error(`${route.path}: an OpenAPI artifact must be named openapi.json, openapi.yaml, or <scope>.openapi.json|yaml`);
    }
    return { ...route, title: String(spec.info?.title || route.path), content };
  }

  if (!/^text\/(?:markdown|x-markdown|plain)$/.test(type) || /^\s*(?:<!doctype\s+html|<html\b)/i.test(content)) {
    throw new Error(`${route.url}: expected native Markdown, got ${type || "(unknown)"}`);
  }
  const origin = new URL(route.url).origin;
  content = stripDocIndex(content.trimStart());
  if (origin === "https://elevenlabs.io") {
    content = content.replace(/^> This is a page from the ElevenLabs documentation\. For an index of the documentation, fetch https:\/\/elevenlabs\.io\/docs\/llms\.txt\.[^\n]*\n\n+(?=# )/, "");
  }
  if (origin === "https://docs.grok.com") {
    // The Markdown export puts the navigation section above its H1.
    content = content.replace(/^#### (?:Key Information|Release notes|Inference API)\n\n(?=# )/i, "");
  }
  const frontmatter = /^---\n([\s\S]*?)\n---\s*\n/.exec(content);
  let prose = stripDocIndex((frontmatter ? content.slice(frontmatter[0].length) : content).trimStart());
  if (origin === "https://exa.ai" || origin === "https://fal.ai") {
    prose = prose.replace(/^> ## Agent Instructions\n(?:> [^\n]+\n)+\n+(?=#[ \t]+\S)/, "");
  }
  if (frontmatter) {
    // Drop only an exact, known Cloudflare AI Search metadata block.
    const endpoint = SEARCH_FRONTMATTER_ENDPOINTS.get(origin);
    const search = /^agent:\n  instructions: [^\n]+\n  endpoint: ([^\n]+)\n  method: GET\n  documentation: https:\/\/developers\.cloudflare\.com\/ai-search\/how-to\/search-for-agents\/$/.exec(frontmatter[1]);
    const searchOnly = search && search[1] === endpoint;
    content = (searchOnly ? "" : frontmatter[0]) + prose;
  } else content = prose;
  const heading = /^#\s+([^\n]+)\n/.exec(prose);
  const title = heading?.[1] ?? frontmatter?.[1].match(/^title:[ \t]*([^\n]+)/m)?.[1]?.replace(/^["']|["']$/g, "");
  const body = prose.slice(heading?.[0].length ?? 0).trim();
  if (!title || body.length < 24 || /^(?:(?:HTTP\s+)?(?:403|404|429|5\d\d)\b|page not found\b|access denied\b|service unavailable\b|just a moment\b)/i.test(title)) {
    throw new Error(`${route.url}: missing or incomplete Markdown page`);
  }
  return { ...route, title, content };
}

function linkKey(url: URL): string {
  return `${url.origin}${decodeURIComponent(url.pathname).replace(/\.md$|\/$/g, "")}`;
}

function encodePath(path: string): string {
  return path.split("/").map((part) => encodeURIComponent(part).replace(/[()]/g, (c) => c === "(" ? "%28" : "%29")).join("/");
}

export function redactCurlHeaders(content: string, apiKeyEnv: string): string {
  return content.replace(
    /(^|[>\s])(-H|--header)([ \t]+|=)(["'])((?:Authorization|x-api-key):[ \t]*)(?:(Bearer)[ \t]+)?([^"'\r\n]+)\4/gi,
    (original, whitespace: string, flag: string, separator: string, _quote: string, header: string, scheme: string | undefined, value: string) => {
      if (/^\$(?:\w+|\{\w+\})$/.test(value.trim())) return original;
      return `${whitespace}${flag}${separator}"${header}${scheme ? scheme + " " : ""}\${${apiKeyEnv}}"`;
    },
  );
}

function normalizeVercelModelCatalog(content: string): string {
  // The portal ranks models dynamically. Keep each table row and model description intact, ordered by ID.
  const table = /^(\| Model \| Type \| Context \| Input \| Output \| Providers \| Tags \|\n\|[-| ]+\|\n)((?:\|[^\n]+\|\n)+)/m.exec(content);
  const detailHeading = "\n## Detailed Model Information\n\n";
  const detail = content.indexOf(detailHeading);
  if (!table || detail < table.index + table[0].length) throw new Error("Vercel model catalog structure changed");
  const entries = (blocks: string[], getId: RegExp) => {
    const byId = new Map<string, string>();
    for (const block of blocks) {
      const id = getId.exec(block)?.[1];
      if (!id || byId.has(id)) throw new Error("Invalid or duplicate model ID in Vercel catalog");
      byId.set(id, block);
    }
    return byId;
  };
  const rows = entries(table[2].trimEnd().split("\n"), /^\| ([^\s|]+\/[^\s|]+) \|/);
  const detailBody = content.slice(detail + detailHeading.length);
  const footer = /\n{2,}If you encounter incorrect information, [^\n]+https:\/\/vercel\.com\/feedback\.md\.\n$/.exec(detailBody);
  const descriptions = entries(detailBody.slice(0, footer?.index).trimEnd().split(/\n\n(?=### )/), /^### ([^\s|]+\/[^\s|]+)\n/);
  const ids = [...rows.keys()].sort();
  if (ids.length !== descriptions.size || ids.some((id) =>
    !descriptions.get(id)?.endsWith(`- **Details:** <https://vercel.com/ai-gateway/models/${id}>`))) {
    throw new Error("Vercel model catalog rows and descriptions do not match");
  }
  return content.slice(0, table.index) + table[1] + ids.map((id) => rows.get(id)).join("\n") + "\n"
    + content.slice(table.index + table[0].length, detail + detailHeading.length)
    + ids.map((id) => descriptions.get(id)).join("\n\n") + (footer?.[0] ?? "\n");
}

function omitKlingCallbackVector(content: string): string {
  const lines = content.split("\n");
  const fixtureLabel = /^[ \t]*(?:Secret|Expected[ \t]+signature)[ \t]*:/i;
  const formatChanged = () => new Error("Kling callback test vector format changed; review the official page before refreshing");
  let fence: { start: number; marker: string; info: string } | undefined;
  let omitted: { start: number; end: number } | undefined;
  for (const [index, line] of lines.entries()) {
    const marker = /^ {0,3}(`{3,}|~{3,})([^\n]*)$/.exec(line);
    if (!marker) {
      if (!fence && fixtureLabel.test(line)) throw formatChanged();
      continue;
    }
    if (!fence) {
      if (marker[1][0] !== "`" || !marker[2].includes("`")) {
        fence = { start: index, marker: marker[1], info: marker[2].trim() };
      }
      continue;
    }
    if (marker[1][0] !== fence.marker[0] || marker[1].length < fence.marker.length || marker[2].trim()) continue;
    const body = lines.slice(fence.start + 1, index);
    const labels = body.flatMap((value, position) => fixtureLabel.test(value) ? [position] : []);
    if (labels.length) {
      const [secret, signature] = labels;
      // A second or differently formatted block (even inside a nested example) is not approved for omission.
      if (omitted || fence.info !== "text" || labels.length !== 2 || secret !== 0 || signature < 2
        || !/^Secret:[ \t]*$/.test(body[secret]) || !body[1]?.trim()
        || !/^Expected signature:[ \t]*$/i.test(body[signature]) || !body[signature + 1]?.trim()) {
        throw formatChanged();
      }
      omitted = { start: fence.start, end: index };
    }
    fence = undefined;
  }
  if (fence || !omitted) throw new Error("Kling callback test vector is missing or incomplete; review the official page before refreshing");
  lines.splice(omitted.start, omitted.end - omitted.start + 1,
    "The signature verification test vector is omitted from this snapshot. See the complete [official callback example](<https://kling.ai/document-api/api/get-started/callbacks>).",
  );
  return lines.join("\n");
}

export function normalizePages(pages: readonly Page[], source?: ProviderSource): Page[] {
  const byUrl = new Map(pages.map(({ url, path }) => [linkKey(new URL(url)), path]));
  return pages.map((page) => {
    if (page.url === "https://exa.ai/docs/team-management-spec.yaml" && page.path === "team-management.openapi.yaml") {
      // Rewrite only the verified example placeholder. Double quotes allow shell expansion.
      const content = page.content.replace(/(^|\s)((?:-H|--header)(?:[ \t]+|=))(["'])(x-api-key:[ \t]*)YOUR-SERVICE-KEY\3/gim,
        (_match, leading: string, flag: string, _quote: string, header: string) => `${leading}${flag}"${header}\${EXA_SERVICE_KEY}"`);
      if (content !== page.content) parseSpec(page.path, content);
      return { ...page, content };
    }
    if (!page.path.endsWith(".md")) return page;
    let fence: string | undefined;
    let inTable = false;
    let emptyTables = false;
    let raw = source?.apiKeyEnv ? redactCurlHeaders(page.content, source.apiKeyEnv) : page.content;
    if (page.url === "https://kling.ai/document-api/api/get-started/callbacks.md" && page.path === "api/get-started/callbacks.md") {
      raw = omitKlingCallbackVector(raw);
    }
    if (page.url === "https://vercel.com/ai-gateway/models.md") raw = normalizeVercelModelCatalog(raw);
    const content = raw.split("\n").map((line) => {
      const marker = /^\s*(`{3,}|~{3,})(.*)$/.exec(line);
      if (fence) {
        if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = undefined;
        return line;
      }
      if (marker) {
        fence = marker[1];
        return line;
      }
      if (/^ {0,3}<table\b[^>]*>[ \t]*$/i.test(line)) inTable = true;
      if (inTable && /^\s*<tbody\s*\/>\s*$/i.test(line)) emptyTables = true;
      if (/^\s*<\/table>\s*$/i.test(line)) inTable = false;
      if (/^(?: {4}|\t)/.test(line)) return line;
      if (source?.stripSiteDecorations && /^\s*(?:<style\b[^>]*>.*<\/style>|<meta\s+property=["']og:[^>]+>)\s*$/i.test(line)) return "";
      return line.replace(/^={7,}/, "======").replace(
        /`+[^`\n]*`+|(!?\[[^\]\n]*\]\()([^\s<>()]+)(?=[ \t)]|$)/g,
        (original, prefix: string | undefined, target: string | undefined) => {
          if (!prefix || !target || target.startsWith("#")) return original;
          try {
            const remote = new URL(target, page.url);
            if (!/^https?:$/.test(remote.protocol)) return original;
            const key = source?.aliases?.includes(remote.origin) ? new URL(source.origin + remote.pathname) : remote;
            const local = !remote.search && byUrl.get(linkKey(key));
            if (local) return `${prefix}${encodePath(posix.relative(posix.dirname(page.path), local))}${remote.hash}`;
            return /^https?:\/\//i.test(target) ? original : `${prefix}${remote.href}`;
          } catch {
            return original;
          }
        },
      );
    }).join("\n");
    if (!emptyTables) return { ...page, content };
    const live = new URL(page.url);
    live.pathname = live.pathname.replace(/\.md$/, "");
    const note = `> [!NOTE]\n> The upstream Markdown export omits data in one or more tables on this page. Use the [live documentation](<${live.href}>) for the missing values.\n\n`;
    // Keep frontmatter and the page title first, when present.
    const title = /^(?:---\n[\s\S]*?\n---[ \t]*\n\n*)?#[ \t]+[^\n]+\n\n*/.exec(content)?.[0];
    return { ...page, emptyTables, content: title ? title.trimEnd() + "\n\n" + note + content.slice(title.length) : note + content };
  });
}

export function verifySpecOperations(source: ProviderSource, pages: readonly Page[]): void {
  const indexUrl = new URL(source.discovery.path, source.origin);
  const specs = new Map(pages.filter(({ path }) => SPEC_PATH.test(path)).map(({ path, url, content }) => [url, parseSpec(path, content)]));
  for (const page of pages) {
    if (!page.path.endsWith(".md")) continue;
    for (const [, explicitSpec, method, endpoint] of page.content.matchAll(/^`{3,}yaml[ \t]+(?:(\S+\.(?:json|ya?ml))[ \t]+)?([a-z]+)[ \t]+(\/\S+)[ \t]*$/gim)) {
      const specRef = explicitSpec ?? source.defaultSpec;
      if (!specRef) continue; // Some providers inline the complete operation instead of referencing a file.
      // Mintlify spec paths are relative to the docs root (where llms.txt is served).
      const publishedPath = source.specReferences && Object.hasOwn(source.specReferences, specRef) ? source.specReferences[specRef] : specRef;
      const spec = specs.get(new URL(publishedPath, indexUrl).href);
      if (!hasResponses(spec?.paths?.[endpoint]?.[method.toLowerCase()])) {
        throw new Error(`${page.url}: missing ${method.toUpperCase()} ${endpoint} in ${specRef}`);
      }
    }
  }
}

function indexMediaType(source: ProviderSource, mediaType: string): boolean {
  const type = mediaType.split(";", 1)[0].trim().toLowerCase();
  return source.discovery.kind === "sitemap" ? /^(?:text|application)\/xml$/.test(type)
    : /^text\/(?:markdown|plain)$/.test(type);
}

export function renderIndex(source: ProviderSource, pages: readonly Page[]): string {
  const discovery = new URL(source.discovery.path, source.origin).href;
  const selection = source.discovery.kind === "curated" ? "a curated selection from" : "indexed from";
  const lines = ["# Official documentation index", "", `The local snapshot is ${selection} [the official source](${discovery}).`, ""];
  const groups = new Map<string, Page[]>();
  for (const page of pages) {
    const directories = page.path.split("/").slice(0, -1);
    const group = directories.slice(0, directories[0] === "cn" ? 2 : 1).join("/") || "Overview";
    const list = groups.get(group) ?? [];
    list.push(page);
    groups.set(group, list);
  }
  for (const [group, list] of groups) {
    lines.push(`## ${group}`, "");
    for (const { path, title, url, emptyTables } of list) {
      const label = title.replace(/[\r\n]/g, " ").replace(/[\[\]\\]/g, "\\$&");
      lines.push(`- [${label}](${encodePath(path)}) · [source](<${url}>)${emptyTables ? " · _some table data is only available online_" : ""}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

type Request = (url: string, options: RequestInit) => Promise<Response>;

async function fetchNative(url: string, options: { request?: Request; signal?: AbortSignal; account?: (bytes: number) => void; markdownAccept?: true } = {}): Promise<{ mediaType: string; text: string }> {
  for (let attempt = 0; ; attempt++) {
    options.signal?.throwIfAborted();
    let response: Response;
    try {
      const timeout = AbortSignal.timeout(25_000);
      response = await (options.request ?? fetch)(url, {
        headers: { "User-Agent": "wenerme-ai-provider-docs/1.0", ...(options.markdownAccept && { Accept: "text/markdown" }) },
        // Providers use their final native endpoint in the source registry; don't follow unexpected locations.
        redirect: "error",
        signal: options.signal ? AbortSignal.any([options.signal, timeout]) : timeout,
      });
    } catch (error) {
      options.signal?.throwIfAborted();
      if (attempt >= 2) throw new Error(`${url}: request failed`, { cause: error });
      await Bun.sleep(750 * 2 ** attempt);
      continue;
    }
    if (!response.ok) {
      await response.body?.cancel();
      if (attempt >= 2 || !(response.status === 408 || response.status === 429 || response.status >= 500)) {
        throw new Error(`${url}: HTTP ${response.status}`);
      }
      const retryAfter = response.headers.get("retry-after");
      const delay = retryAfter && Number.isFinite(Number(retryAfter)) ? Number(retryAfter) * 1000
        : retryAfter ? Date.parse(retryAfter) - Date.now() : 0;
      await Bun.sleep(Math.min(10_000, Math.max(750 * 2 ** attempt, delay || 0)));
      continue;
    }
    let bytes = 0;
    const chunks: Uint8Array[] = [];
    if (!response.body) throw new Error(`${url}: empty response`);
    for await (const chunk of response.body) {
      bytes += chunk.byteLength;
      if (bytes > MAX_BYTES) throw new Error(`${url}: response exceeded ${MAX_BYTES} bytes`);
      options.account?.(chunk.byteLength);
      chunks.push(chunk);
    }
    return { mediaType: response.headers.get("content-type") ?? "", text: new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks)) };
  }
}

export async function fetchPages(routes: readonly Route[], { pacingMs, maxBytes = MAX_SNAPSHOT_BYTES, request, signal }: { pacingMs?: number; maxBytes?: number; request?: Request; signal?: AbortSignal } = {}): Promise<Page[]> {
  let next = 0;
  let bytes = 0;
  const controller = new AbortController();
  const runSignal = signal ? AbortSignal.any([signal, controller.signal]) : controller.signal;
  const options = { request, signal: runSignal, account: (length: number) => {
    bytes += length;
    if (bytes > maxBytes) throw new Error(`Provider responses exceeded the ${maxBytes}-byte snapshot budget`);
  } };
  const pages = new Array<Page>(routes.length);
  await Promise.all(Array.from({ length: pacingMs ? 1 : WORKERS }, async () => {
    try {
      while (!runSignal.aborted && next < routes.length) {
        const i = next++;
        if (pacingMs) await Bun.sleep(pacingMs);
        const data = await fetchNative(routes[i].url, { ...options, markdownAccept: routes[i].markdownAccept });
        pages[i] = parsePage(routes[i], data.mediaType, data.text);
      }
    } catch (error) {
      if (!controller.signal.aborted) controller.abort(error);
    }
  }));
  runSignal.throwIfAborted();
  return pages;
}

function readSnapshot(root: string): Map<string, string> {
  const files = new Map<string, string>();
  function walk(relative: string) {
    for (const item of readdirSync(join(root, relative), { withFileTypes: true })) {
      const path = posix.join(relative, item.name).normalize("NFC");
      if (item.isDirectory()) walk(posix.join(relative, item.name));
      else if (item.isFile()) {
        if (files.has(path)) throw new Error(`Conflicting normalized paths in ${root}: ${path}`);
        files.set(path, new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(readFileSync(join(root, relative, item.name))));
      }
      else throw new Error(`Unexpected non-file entry in ${root}: ${path}`);
    }
  }
  if (existsSync(root)) {
    if (!lstatSync(root).isDirectory()) throw new Error(`Not a documentation directory: ${root}`);
    walk("");
  }
  return files;
}

export function validateChange(previous: Snapshot, next: Snapshot, allowShrink: boolean): void {
  if (allowShrink) return;
  for (const [path, oldBody] of previous) {
    const body = next.get(path);
    const oldBytes = Buffer.byteLength(oldBody);
    if (body === undefined || (path !== INDEX && oldBytes >= 1024 && Buffer.byteLength(body) < oldBytes * 0.5)) {
      throw new Error(`Refusing to remove or sharply shrink ${path}; verify the upstream change before using --allow-shrink`);
    }
  }
}

export function recoverSnapshot(out: string, workspace: string): void {
  const staging = join(workspace, "next");
  const backup = join(workspace, "previous");
  // After an interrupted swap, restore the old tree only if no validated tree was installed.
  if (existsSync(backup) && !existsSync(out)) renameSync(backup, out);
  rmSync(staging, { recursive: true, force: true });
  rmSync(backup, { recursive: true, force: true });
}

export function installSnapshot(out: string, workspace: string, files: Snapshot, scan: (dir: string) => void, allowShrink = false) {
  const staging = join(workspace, "next");
  const backup = join(workspace, "previous");
  const totalBytes = [...files.values()].reduce((sum, content) => sum + Buffer.byteLength(content), 0);
  if (totalBytes > MAX_SNAPSHOT_BYTES) throw new Error(`Generated snapshot exceeded ${MAX_SNAPSHOT_BYTES} bytes`);
  recoverSnapshot(out, workspace);
  const previous = readSnapshot(out);
  validateChange(previous, files, allowShrink);
  try {
    for (const [path, content] of files) {
      if (localPath(`/${path.split("/").map(encodeURIComponent).join("/")}`) !== path) throw new Error(`Unsafe output path: ${path}`);
      const file = join(staging, path);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, content);
    }
    scan(staging);
    const changed = [...files].filter(([path, content]) => content !== previous.get(path)).length;
    const removed = [...previous.keys()].filter((path) => !files.has(path)).length;
    if (changed || removed) {
      if (existsSync(out)) renameSync(out, backup);
      try {
        renameSync(staging, out);
      } catch (error) {
        if (existsSync(backup)) renameSync(backup, out);
        throw error;
      }
      rmSync(backup, { recursive: true, force: true });
    }
    return { changed, removed };
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}

export function acquireSnapshotLock(workspace: string): () => void {
  // Use SQLite only for its OS-backed writer lock; no tables or state are stored in it.
  const lock = new Database(join(workspace, "snapshot-lock.sqlite"));
  try {
    lock.run("PRAGMA busy_timeout = 0");
    lock.run("BEGIN IMMEDIATE");
  } catch (error) {
    lock.close();
    throw new Error(`Could not acquire snapshot lock in ${workspace}`, { cause: error });
  }
  return () => lock.close();
}

export function scanSnapshot(dir: string, workspace: string): void {
  const report = join(workspace, "gitleaks.json");
  const ignore = join(workspace, "empty.gitleaksignore");
  rmSync(report, { force: true });
  writeFileSync(ignore, "");
  try {
    const scan = Bun.spawnSync([
      "gitleaks", "dir", dir, "--redact=100", "--no-banner", "--exit-code", "1", "--ignore-gitleaks-allow",
      "--config", join(import.meta.dirname, "provider-docs-gitleaks.toml"), "--gitleaks-ignore-path", ignore,
      "--report-format", "json", "--report-path", report,
    ], { stdout: "inherit", stderr: "inherit", timeout: 90_000 });
    if (!scan.success) throw new Error(`gitleaks did not pass; references not replaced. Look for a redacted report at ${report}`);
    rmSync(report, { force: true });
  } finally {
    rmSync(ignore, { force: true });
  }
}

type RefreshOptions = {
  root?: string;
  request?: Request;
  scan?: (dir: string, workspace: string) => void;
};
type RefreshResult =
  | { state: "validated"; pages: number; changed: number; removed: number }
  | { state: "retained"; reason: string };

function equalSnapshots(previous: Snapshot, next: Snapshot): boolean {
  return previous.size === next.size && [...previous].every(([path, content]) => next.get(path) === content);
}

function assertBaseline(source: ProviderSource, baseline: Snapshot) {
  const index = baseline.get(INDEX);
  if (!index) throw new Error(`${source.skill}: no complete baseline for CI refresh`);
  // Dynamic inventories are seeded from our generated index, not from a live
  // discovery request. Re-apply host/prefix, count, required and spec constraints.
  const routes = source.selected
    ? discoverRoutes({ ...source, discovery: { ...source.discovery, kind: "curated" } })
    : routesFromTargets(source, Array.from(index.matchAll(/^- \[.+\]\(([^)]+)\) · \[source\]\(<([^>]+)>\)/gm))
      .filter(([, path]) => path.endsWith(".md")).map(([, , url]) => url));
  if (baseline.size !== routes.length + 1) {
    throw new Error(`${source.skill}: no complete baseline for CI refresh`);
  }
  const pages = routes.map((route) => {
    const content = baseline.get(route.path);
    if (!content) throw new Error(`${source.skill}: baseline missing ${route.path}`);
    return parsePage(route, SPEC_PATH.test(route.path) ? (route.path.endsWith(".json") ? "application/json" : "text/yaml") : "text/markdown", content);
  });
  verifySpecOperations(source, pages);
  // The optional empty-table notice is generated from the upstream export, not re-inferred on disk.
  if (index.replace(/ · _some table data is only available online_$/gm, "") !== renderIndex(source, pages)) {
    throw new Error(`${source.skill}: baseline index does not match the expected pages and sources`);
  }
}

async function collectSnapshot(source: ProviderSource, request?: Request, signal?: AbortSignal): Promise<Map<string, string>> {
  const discovery = new URL(source.discovery.path, source.origin).href;
  let index: string | undefined;
  if (source.discovery.kind !== "curated") {
    const response = await fetchNative(discovery, { request, signal });
    if (!indexMediaType(source, response.mediaType)) throw new Error(`${discovery}: unexpected index type ${response.mediaType || "(unknown)"}`);
    index = response.text;
  }
  const routes = discoverRoutes(source, index);
  console.log(`${source.skill}: fetching ${routes.length} documents from ${discovery}`);
  const pages = normalizePages(await fetchPages(routes, { pacingMs: source.pacingMs, request, signal }), source);
  verifySpecOperations(source, pages);
  const files = new Map(pages.map(({ path, content }) => [path, content]));
  files.set(INDEX, renderIndex(source, pages));
  return files;
}

function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export async function refreshProvider(
  source: ProviderSource, mode: "ci" | "manual" | "manual-allow-shrink", options: RefreshOptions = {},
): Promise<RefreshResult> {
  const root = options.root ?? ROOT;
  const scan = options.scan ?? scanSnapshot;
  const skill = join(root, "skills", source.skill);
  if (!existsSync(join(skill, "SKILL.md"))) throw new Error(`Missing ${source.skill}/SKILL.md`);
  const workspace = join(root, ".agents", "tmp", "provider-docs", source.skill);
  mkdirSync(workspace, { recursive: true });
  const release = acquireSnapshotLock(workspace);
  try {
    const out = join(skill, "references");
    recoverSnapshot(out, workspace);
    const baseline = readSnapshot(out);
    if (mode === "ci") {
      // A fallback is only safe if the local seed meets the same shape and scan gates.
      assertBaseline(source, baseline);
      scan(out, workspace);
    }
    const allowShrink = mode === "manual-allow-shrink";
    let files: Snapshot;
    try {
      files = await collectSnapshot(source, options.request, mode === "ci" ? AbortSignal.timeout(ACQUISITION_TIMEOUT_MS) : undefined);
      validateChange(baseline, files, allowShrink);
    } catch (error) {
      if (mode !== "ci" || !equalSnapshots(baseline, readSnapshot(out))) throw error;
      return { state: "retained", reason: describeError(error) };
    }
    // No catch here: scan, staging, rollback or write failures must block the publish job.
    if (mode === "ci" && !equalSnapshots(baseline, readSnapshot(out))) throw new Error(`${source.skill}: baseline changed during refresh`);
    const result = installSnapshot(out, workspace, files, (dir) => scan(dir, workspace), allowShrink);
    return { state: "validated", pages: files.size - 1, ...result };
  } finally {
    release();
  }
}

export async function refreshCISources(sources: readonly ProviderSource[], options: RefreshOptions = {}) {
  if (!sources.length) throw new Error("No providers configured for CI refresh");
  const results: { skill: string; outcome: RefreshResult | { state: "failed"; reason: string } }[] = [];
  for (const source of sources) {
    try {
      results.push({ skill: source.skill, outcome: await refreshProvider(source, "ci", options) });
    } catch (error) {
      results.push({ skill: source.skill, outcome: { state: "failed", reason: describeError(error) } });
    }
  }
  return results;
}

function printValidated(skill: string, outcome: Extract<RefreshResult, { state: "validated" }>) {
  console.log(`${skill}: ${outcome.pages} documents validated; ${outcome.changed} changed, ${outcome.removed} removed`);
}

function printCIStatus(level: "warning" | "error", message: string) {
  if (process.env.GITHUB_ACTIONS === "true") console.error(`::${level}::${message.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A")}`);
  else console.error(`${level}: ${message}`);
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const ciSources = providerSources.filter((source) => source.refreshInCI);
  if (args.length === 1 && args[0] === "--ci-paths") {
    if (!ciSources.length) throw new Error("No providers configured for CI refresh");
    console.log(ciSources.map((source) => `skills/${source.skill}`).join("\n"));
  } else if (args.length === 1 && (args[0] === "--ci" || args[0] === "--ci-domestic")) {
    const mode = args[0] === "--ci" ? true : "domestic";
    const results = await refreshCISources(ciSources.filter((source) => source.refreshInCI === mode));
    let retained = 0;
    let failed = 0;
    for (const { skill, outcome } of results) {
      if (outcome.state === "validated") printValidated(skill, outcome);
      else if (outcome.state === "retained") {
        retained++;
        printCIStatus("warning", `${skill}: kept the verified previous snapshot: ${outcome.reason}`);
      } else {
        failed++;
        printCIStatus("error", `${skill}: refresh safety gate failed: ${outcome.reason}`);
      }
    }
    console.log(`Provider refresh: ${results.length - retained - failed} validated, ${retained} retained, ${failed} failed`);
    if (failed) process.exitCode = 1;
  } else {
    const names = args.filter((arg) => arg !== "--allow-shrink");
    const registry = new Map(providerSources.map((source) => [source.skill, source]));
    if (!names.length || names.some((name) => !registry.has(name))) {
      console.error(`Usage: just update-provider-docs <${[...registry.keys()].join(" | ")}> … [--allow-shrink]`);
      process.exit(2);
    }
    const mode = args.includes("--allow-shrink") ? "manual-allow-shrink" : "manual";
    for (const name of new Set(names)) {
      const result = await refreshProvider(registry.get(name)!, mode);
      if (result.state === "validated") printValidated(name, result);
    }
  }
}
