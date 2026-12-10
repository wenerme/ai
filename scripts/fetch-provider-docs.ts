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
const HTTP_METHODS = new Set(["get", "put", "post", "delete", "patch", "head", "options", "trace"]);

export interface Route {
  path: string;
  url: string;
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

export function discoverRoutes(source: ProviderSource, index: string): Route[] {
  const indexUrl = new URL(source.discovery.path, source.origin);
  let targets: string[];
  if (source.discovery.kind === "llms") {
    if (!/^\s*#[ \t]+\S/.test(index)) throw new Error(`${indexUrl} did not return a Markdown index`);
    targets = [...index.matchAll(/^[ \t]*-\s+\[[^\n]+?\]\(([^)\s]+)\)/gm)].map((m) => m[1]);
  } else {
    if (!/^\s*(?:<\?xml[^>]*>\s*)?<urlset[\s>]/i.test(index) || !/<\/urlset>\s*$/i.test(index)) {
      throw new Error(`${indexUrl} did not return a sitemap urlset`);
    }
    targets = [...index.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1].replaceAll("&amp;", "&"));
  }

  const routes = new Map<string, Route>();
  function add(url: URL, stripPrefix?: string) {
    if (url.origin !== source.origin || url.username || url.password || url.search || url.hash) {
      throw new Error(`Unexpected documentation URL: ${url.origin}${url.pathname}`);
    }
    const output = stripPrefix && url.pathname.startsWith(stripPrefix)
      ? `/${url.pathname.slice(stripPrefix.length)}` : url.pathname;
    const path = localPath(output);
    const key = path.toLowerCase();
    const prior = routes.get(key);
    if (key === INDEX || (prior && prior.url !== url.href)) {
      throw new Error(`Conflicting documentation output path: ${path}`);
    }
    routes.set(key, { path, url: url.href });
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
    if (url.pathname.endsWith(".md") && (!source.selected || source.selected.includes(url.pathname))) add(url, source.stripPrefix);
  }

  if (routes.size < source.minPages || routes.size > source.maxPages) {
    throw new Error(`${source.skill}: discovered ${routes.size} Markdown pages; expected ${source.minPages}–${source.maxPages}`);
  }
  for (const spec of source.specs ?? []) add(new URL(spec, source.origin), source.stripPrefix);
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
  return isRecord(operation) && isRecord(operation.responses) && Object.keys(operation.responses).length > 0;
}

export function parsePage(route: Route, mediaType: string, text: string): Page {
  const type = mediaType.split(";", 1)[0].trim().toLowerCase();
  let content = textLf(text).replace(/\n*$/, "\n");
  if (route.path.endsWith(".json")) {
    if (!/^(application\/(?:json|[a-z0-9.+-]+\+json)|text\/plain)$/.test(type)) {
      throw new Error(`${route.url}: unexpected API spec type ${type || "(unknown)"}`);
    }
    const spec = JSON.parse(content);
    const openApiOk = spec?.openapi && isRecord(spec.paths) && Object.entries(spec.paths).some(([endpoint, item]) =>
      endpoint.startsWith("/") && isRecord(item) && Object.entries(item).some(([method, operation]) => HTTP_METHODS.has(method) && hasResponses(operation)));
    const asyncApiOk = spec?.asyncapi && isRecord(spec.channels) && Object.values(spec.channels).some((channel) => isRecord(channel) && Object.keys(channel).length > 0);
    if (!openApiOk && !asyncApiOk) {
      throw new Error(`${route.url}: expected an OpenAPI or AsyncAPI spec with operations or channels`);
    }
    return { ...route, title: String(spec.info?.title || route.path), content };
  }

  if (!/^text\/(?:markdown|x-markdown|plain)$/.test(type) || /^\s*(?:<!doctype\s+html|<html\b)/i.test(content)) {
    throw new Error(`${route.url}: expected native Markdown, got ${type || "(unknown)"}`);
  }
  content = content.trimStart().replace(
    /^> ## Documentation Index\n> Fetch the complete documentation index at: [^\n]+\n> Use this file to discover all available pages before exploring further\.\s*\n+/,
    "",
  );
  const frontmatter = /^---\n([\s\S]*?)\n---\s*\n/.exec(content);
  const prose = (frontmatter ? content.slice(frontmatter[0].length) : content).trimStart();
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

export function normalizePages(pages: readonly Page[], source?: ProviderSource): Page[] {
  const byUrl = new Map(pages.map(({ url, path }) => [linkKey(new URL(url)), path]));
  return pages.map((page) => {
    if (!page.path.endsWith(".md")) return page;
    let fence: string | undefined;
    let inTable = false;
    let emptyTables = false;
    const raw = source?.apiKeyEnv ? redactCurlHeaders(page.content, source.apiKeyEnv) : page.content;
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
  const specs = new Map(pages.filter(({ path }) => path.endsWith(".json")).map(({ url, content }) => [url, JSON.parse(content)]));
  for (const page of pages) {
    if (!page.path.endsWith(".md")) continue;
    for (const [, explicitSpec, method, endpoint] of page.content.matchAll(/^`{3,}yaml[ \t]+(?:(\S+\.json)[ \t]+)?([a-z]+)[ \t]+(\/\S+)[ \t]*$/gim)) {
      const specRef = explicitSpec ?? source.defaultSpec;
      if (!specRef) continue; // Some providers inline the complete operation instead of referencing a file.
      // Mintlify spec paths are relative to the docs root (where llms.txt is served).
      const spec = specs.get(new URL(specRef, indexUrl).href);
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
  const lines = ["# Official documentation index", "", `The local snapshot is indexed from [the official source](${discovery}).`, ""];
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

async function fetchNative(url: string, options: { request?: Request; signal?: AbortSignal; account?: (bytes: number) => void } = {}): Promise<{ mediaType: string; text: string }> {
  for (let attempt = 0; ; attempt++) {
    options.signal?.throwIfAborted();
    let response: Response;
    try {
      const timeout = AbortSignal.timeout(25_000);
      response = await (options.request ?? fetch)(url, {
        headers: { "User-Agent": "wenerme-ai-provider-docs/1.0" },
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

export async function fetchPages(routes: readonly Route[], { pacingMs, maxBytes = MAX_SNAPSHOT_BYTES, request }: { pacingMs?: number; maxBytes?: number; request?: Request } = {}): Promise<Page[]> {
  let next = 0;
  let bytes = 0;
  const controller = new AbortController();
  const options = { request, signal: controller.signal, account: (length: number) => {
    bytes += length;
    if (bytes > maxBytes) throw new Error(`Provider responses exceeded the ${maxBytes}-byte snapshot budget`);
  } };
  const pages = new Array<Page>(routes.length);
  await Promise.all(Array.from({ length: pacingMs ? 1 : WORKERS }, async () => {
    try {
      while (!controller.signal.aborted && next < routes.length) {
        const i = next++;
        if (pacingMs) await Bun.sleep(pacingMs);
        const data = await fetchNative(routes[i].url, options);
        pages[i] = parsePage(routes[i], data.mediaType, data.text);
      }
    } catch (error) {
      if (!controller.signal.aborted) controller.abort(error);
    }
  }));
  controller.signal.throwIfAborted();
  return pages;
}

function readSnapshot(root: string): Map<string, string> {
  const files = new Map<string, string>();
  function walk(relative: string) {
    for (const item of readdirSync(join(root, relative), { withFileTypes: true })) {
      const path = posix.join(relative, item.name).normalize("NFC");
      if (item.isDirectory()) walk(posix.join(relative, item.name));
      else if (item.isFile()) files.set(path, readFileSync(join(root, relative, item.name), "utf8"));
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
    ], { stdout: "inherit", stderr: "inherit" });
    if (!scan.success) throw new Error(`gitleaks did not pass; references not replaced. Look for a redacted report at ${report}`);
    rmSync(report, { force: true });
  } finally {
    rmSync(ignore, { force: true });
  }
}

async function update(source: ProviderSource, allowShrink: boolean) {
  const skill = join(ROOT, "skills", source.skill);
  if (!existsSync(join(skill, "SKILL.md"))) throw new Error(`Missing ${source.skill}/SKILL.md`);
  const workspace = join(ROOT, ".agents", "tmp", "provider-docs", source.skill);
  mkdirSync(workspace, { recursive: true });
  const release = acquireSnapshotLock(workspace);
  try {
    const out = join(skill, "references");
    recoverSnapshot(out, workspace);
    const discovery = new URL(source.discovery.path, source.origin).href;
    const index = await fetchNative(discovery);
    if (!indexMediaType(source, index.mediaType)) throw new Error(`${discovery}: unexpected index type ${index.mediaType || "(unknown)"}`);
    const routes = discoverRoutes(source, index.text);
    console.log(`${source.skill}: fetching ${routes.length} documents from ${discovery}`);
    const pages = normalizePages(await fetchPages(routes, { pacingMs: source.pacingMs }), source);
    verifySpecOperations(source, pages);
    const files = new Map(pages.map(({ path, content }) => [path, content]));
    files.set(INDEX, renderIndex(source, pages));
    const result = installSnapshot(out, workspace, files, (dir) => scanSnapshot(dir, workspace), allowShrink);
    console.log(`${source.skill}: ${pages.length} documents validated; ${result.changed} changed, ${result.removed} removed`);
  } finally {
    release();
  }
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const names = args.filter((arg) => arg !== "--allow-shrink");
  const registry = new Map(providerSources.map((source) => [source.skill, source]));
  if (!names.length || names.some((name) => !registry.has(name))) {
    console.error(`Usage: just update-provider-docs <${[...registry.keys()].join(" | ")}> … [--allow-shrink]`);
    process.exit(2);
  }
  for (const name of new Set(names)) await update(registry.get(name)!, args.includes("--allow-shrink"));
}
