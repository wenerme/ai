import { createHash } from "node:crypto";

const ORIGIN = "https://developers.openai.com";
const MODELS_PATH = "/api/docs/models/";
export const OPENAI_MODELS_INDEX_URL = `${ORIGIN}${MODELS_PATH}all.md`;

const NON_CARDS = new Set(["all", "compare", "index", "list", "models", "overview", "tab", "tabs"]);
const SLUG = /^[a-z0-9]+(?:[.-][a-z0-9]+)*$/;
const MAX_TARGETS = 512;
const INDEX_BYTES = 256 * 1024;
const DEFAULT_LIMITS = {
  concurrency: 4,
  responseBytes: 256 * 1024,
  totalBytes: 8 * 1024 * 1024,
  requestMs: 12_000,
  batchMs: 120_000,
};

/** `url` is the human-facing canonical URL; `markdownUrl` is the exact fetch URL. */
export interface OpenAiModelTarget {
  slug: string;
  url: string;
  markdownUrl: string;
  title: string;
}

export interface OpenAiModelDiscovery {
  indexUrl: string;
  indexBytes: number;
  targets: OpenAiModelTarget[];
}

export type OpenAiModelFailureReason = "timeout" | "total-byte-limit" | "response-byte-limit" | "redirect"
  | "http" | "not-markdown" | "invalid-utf8" | "invalid-card" | "network";

/** Unconfirmed means that the index link was found, not that the model is retired or unavailable. */
export type OpenAiModelCard = OpenAiModelTarget & (
  | { state: "verified"; content: string; contentFingerprint: `sha256:${string}`; bytes: number }
  | { state: "unconfirmed"; reason: OpenAiModelFailureReason; httpStatus?: number }
);

export interface OpenAiModelCardReport {
  discovered: number;
  verified: number;
  unconfirmed: number;
  /** Decoded bytes charged to the batch budget, including rejected bodies and capped at the limit. */
  decodedBytes: number;
  results: OpenAiModelCard[];
}

type Fetcher = (url: string, init: RequestInit) => Promise<Response>;
export type OpenAiModelDiscoveryOptions = { fetcher?: Fetcher; requestMs?: number };
export type OpenAiModelCardOptions = OpenAiModelDiscoveryOptions & Partial<typeof DEFAULT_LIMITS>;

export function isOpenAiModelSlug(slug: string): boolean {
  return slug.length <= 128 && SLUG.test(slug) && !slug.endsWith(".md") && !NON_CARDS.has(slug);
}

function canonicalUrls(slug: string) {
  const url = `${ORIGIN}${MODELS_PATH}${slug}`;
  return { url, markdownUrl: `${url}.md` };
}

function slugFromHref(href: string): string | undefined {
  // Check the raw Markdown destination before URL parsing can normalize it. In particular,
  // reject credentials, ports, protocol-relative URLs, dot segments, query, fragment,
  // backslashes, escapes and percent/entity-encoded forms instead of resolving them.
  const path = href.startsWith(ORIGIN) ? href.slice(ORIGIN.length) : href;
  if (!path.startsWith(MODELS_PATH)) return;
  const id = path.slice(MODELS_PATH.length);
  const slug = id.endsWith(".md") ? id.slice(0, -3) : id;
  if (isOpenAiModelSlug(slug)) return slug;
}

function cleanText(text: string): string {
  return text.replace(/[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069]/g, " ").replace(/\s+/g, " ").trim();
}

function parseModelIndex(content: string): OpenAiModelTarget[] {
  if (!/^\uFEFF? {0,3}# All models[ \t]*(?:\r?\n|$)/i.test(content)) {
    throw new Error("OpenAI model index did not start with its Markdown heading");
  }

  // Collect only parsed Markdown links that survive rendering the document body. Callbacks
  // run bottom-up, so collecting in `link` directly would also capture links inside quotes.
  const links: OpenAiModelTarget[] = [];
  const markedBody = Bun.markdown.render(content, {
    link: (label, { href }) => {
      const slug = slugFromHref(href);
      const title = cleanText(label);
      if (!slug || !title || title === href || title.length > 200) return "";
      return `\0${links.push({ slug, ...canonicalUrls(slug), title }) - 1}\0`;
    },
    text: text => text.replaceAll("\0", ""),
    codespan: text => text.replaceAll("\0", ""),
    blockquote: () => "",
    code: () => "",
    heading: () => "",
    html: () => "",
    image: () => "",
  });

  const targets = new Map<string, OpenAiModelTarget>();
  for (const match of markedBody.matchAll(/\0(\d+)\0/g)) {
    const target = links[Number(match[1])];
    if (!targets.has(target.slug)) targets.set(target.slug, target);
    if (targets.size > MAX_TARGETS) throw new Error(`OpenAI model index exceeded ${MAX_TARGETS} unique targets`);
  }
  if (!targets.size) throw new Error("OpenAI model index yielded no canonical Markdown detail links");
  return [...targets.values()];
}

class MarkdownFetchError extends Error {
  constructor(readonly reason: OpenAiModelFailureReason, readonly httpStatus?: number) {
    super(httpStatus === undefined ? reason : `${reason} (${httpStatus})`);
  }
}

function bounded(value: number | undefined, cap: number): number {
  if (value === undefined) return cap;
  if (!Number.isSafeInteger(value) || value < 1) throw new Error("OpenAI model limits must be positive integers");
  return Math.min(value, cap);
}

type Budget = { remaining: number };

async function fetchMarkdown(url: string, fetcher: Fetcher, signal: AbortSignal, maxBytes: number, budget: Budget) {
  signal.throwIfAborted();
  if (!budget.remaining) throw new MarkdownFetchError("total-byte-limit");
  const res = await fetcher(url, {
    signal,
    redirect: "manual",
    headers: { "User-Agent": "OpenAI-Docs-Fetcher/1.0", Accept: "text/markdown" },
  });
  let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;
  let completed = false;
  const cancelRead = () => { void reader?.cancel().catch(() => {}); };
  try {
    signal.throwIfAborted();
    if (res.redirected || (res.url && res.url !== url) || (res.status >= 300 && res.status < 400 && res.status !== 304)) {
      throw new MarkdownFetchError("redirect", res.status);
    }
    if (res.status !== 200) throw new MarkdownFetchError("http", res.status);
    if (res.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase() !== "text/markdown" || !res.body) {
      throw new MarkdownFetchError("not-markdown");
    }
    const length = res.headers.get("content-length");
    if (length && Number(length) > maxBytes) throw new MarkdownFetchError("response-byte-limit");
    if (length && Number(length) > budget.remaining) throw new MarkdownFetchError("total-byte-limit");

    reader = res.body.getReader();
    signal.addEventListener("abort", cancelRead, { once: true });
    const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
    const chunks: string[] = [];
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      signal.throwIfAborted();
      if (done) break;
      // Count each decoded chunk once across workers, including chunks of a rejected card.
      const overBudget = value.byteLength > budget.remaining;
      budget.remaining = Math.max(0, budget.remaining - value.byteLength);
      bytes += value.byteLength;
      if (bytes > maxBytes) throw new MarkdownFetchError("response-byte-limit");
      if (overBudget) throw new MarkdownFetchError("total-byte-limit");
      try { chunks.push(decoder.decode(value, { stream: true })); }
      catch { throw new MarkdownFetchError("invalid-utf8"); }
    }
    try { chunks.push(decoder.decode()); }
    catch { throw new MarkdownFetchError("invalid-utf8"); }
    completed = true;
    return { content: chunks.join(""), bytes };
  } finally {
    signal.removeEventListener("abort", cancelRead);
    if (reader) {
      if (!completed) cancelRead();
      reader.releaseLock();
    } else {
      void res.body?.cancel().catch(() => {});
    }
  }
}

/** Fetch the bounded official all.md index. Throws on a missing or unrecognized index. */
export async function discoverOpenAiModels(options: OpenAiModelDiscoveryOptions = {}): Promise<OpenAiModelDiscovery> {
  const signal = AbortSignal.timeout(bounded(options.requestMs, DEFAULT_LIMITS.requestMs));
  const { content, bytes } = await fetchMarkdown(OPENAI_MODELS_INDEX_URL, options.fetcher ?? fetch, signal, INDEX_BYTES, { remaining: INDEX_BYTES });
  return { indexUrl: OPENAI_MODELS_INDEX_URL, indexBytes: bytes, targets: parseModelIndex(content) };
}

function modelTitle(content: string, slug: string): string | undefined {
  if (!/^\uFEFF? {0,3}# [^\r\n]+/.test(content)) return;

  // Use top-level Markdown structure, not substring matches in related-model prose, code,
  // HTML, lists or tables. The primary Model ID declaration precedes the first subheading.
  const body = Bun.markdown.render(content, {
    text: text => text.replace(/[\0\x01]/g, ""),
    codespan: text => `\x01${text.replace(/[\0\x01]/g, "")}\x01`,
    heading: (text, { level }) => `\0h${level}:${text}\0`,
    paragraph: text => `\0p:${text}\0`,
    blockquote: () => "",
    code: () => "",
    html: () => "",
    image: () => "",
    link: () => "",
    list: () => "",
    table: () => "",
  });
  const blocks = [...body.matchAll(/\0([^\0]+)\0/g)].map(match => match[1]);
  const title = cleanText(blocks[0]?.startsWith("h1:") ? blocks[0].slice(3) : "");
  if (!title || title.length > 200 || blocks.filter(block => block.startsWith("h1:")).length !== 1) return;
  const firstSection = blocks.findIndex(block => /^h[2-6]:/.test(block));
  if (firstSection < 0 || !blocks.includes("h2:Model details")) return;
  const ids = blocks.slice(1, firstSection).filter(block => block.startsWith("p:"))
    .flatMap(block => block.slice(2).split("\n").filter(line => /^Model ID:/i.test(line.trim())));
  if (ids.length === 1 && ids[0].trim() === `Model ID: \x01${slug}\x01`) return title;
}

/** Fetch all targets in index order, isolating failures and never asserting availability/GA. */
export async function fetchOpenAiModelCards(targets: readonly OpenAiModelTarget[], options: OpenAiModelCardOptions = {}): Promise<OpenAiModelCardReport> {
  if (targets.length > MAX_TARGETS) throw new Error(`OpenAI model batch exceeded ${MAX_TARGETS} targets`);
  const slugs = new Set<string>();
  const validated = targets.map(({ slug, url, markdownUrl, title }) => {
    const canonical = canonicalUrls(slug);
    if (!isOpenAiModelSlug(slug) || url !== canonical.url || markdownUrl !== canonical.markdownUrl || slugs.has(slug)) {
      throw new Error("OpenAI model batch contains an invalid or duplicate target");
    }
    slugs.add(slug);
    return { slug, ...canonical, title: cleanText(title).slice(0, 200) };
  });
  const fetcher = options.fetcher ?? fetch;
  const requestMs = bounded(options.requestMs, DEFAULT_LIMITS.requestMs);
  const maxBytes = bounded(options.responseBytes, DEFAULT_LIMITS.responseBytes);
  const initialBudget = bounded(options.totalBytes, DEFAULT_LIMITS.totalBytes);
  const budget = { remaining: initialBudget };
  const deadline = AbortSignal.timeout(bounded(options.batchMs, DEFAULT_LIMITS.batchMs));
  const concurrency = bounded(options.concurrency, DEFAULT_LIMITS.concurrency);
  const results = new Array<OpenAiModelCard>(validated.length);
  let next = 0;

  await Promise.all(Array.from({ length: Math.min(concurrency, validated.length) }, async () => {
    while (next < validated.length) {
      const i = next++;
      const target = validated[i];
      const signal = AbortSignal.any([deadline, AbortSignal.timeout(requestMs)]);
      try {
        const { content, bytes } = await fetchMarkdown(target.markdownUrl, fetcher, signal, maxBytes, budget);
        const title = modelTitle(content, target.slug);
        if (!title) throw new MarkdownFetchError("invalid-card");
        results[i] = {
          ...target, title, state: "verified", bytes, content,
          contentFingerprint: `sha256:${createHash("sha256").update(content, "utf8").digest("hex")}`,
        };
      } catch (error) {
        results[i] = {
          ...target, state: "unconfirmed",
          reason: signal.aborted ? "timeout" : error instanceof MarkdownFetchError ? error.reason : "network",
          ...(error instanceof MarkdownFetchError && error.httpStatus !== undefined ? { httpStatus: error.httpStatus } : {}),
        };
      }
    }
  }));

  const verified = results.filter(result => result.state === "verified").length;
  return { discovered: validated.length, verified, unconfirmed: validated.length - verified, decodedBytes: initialBudget - budget.remaining, results };
}
