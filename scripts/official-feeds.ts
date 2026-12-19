/** Read-only official RSS 2.0 / Atom collection. Window and history belong to the caller. */
import { createHash } from "node:crypto";
import { lookup } from "node:dns/promises";
import { request } from "node:https";
import { BlockList, isIP } from "node:net";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";

export type OfficialFeedKind = "rss2" | "atom";

export interface OfficialFeedSource {
  id: string;
  publisher: string;
  url: string;
  kind?: OfficialFeedKind | "homepage";
  /** Additional exact HTTPS origins, for fetches and entry URLs. Never learned from content. */
  allowedOrigins?: readonly string[];
  /** Keep titles or categories matching this expression. No implicit date cutoff. */
  include?: RegExp;
  /** Exceptional stable entry anchors only (without #); other fragments are discarded. */
  preserveFragment?: RegExp;
}

export interface OfficialFeedEntry {
  /** Scoped to the configured source; an opaque native ID hash, otherwise the canonical URL. */
  key: string;
  url: string;
  title: string;
  authors: string[];
  categories: string[];
  publishedAt: string | null;
  updatedAt: string | null;
  fingerprint: string;
}

export interface OfficialFeedResult {
  feedUrl: string;
  kind: OfficialFeedKind;
  mediaType: string;
  entries: OfficialFeedEntry[];
  stats: {
    seen: number;
    invalid: number;
    filtered: number;
    duplicates: number;
    /** Duplicates of the same source-local key with a different fingerprint. */
    conflicts: number;
  };
}

export class OfficialFetchError extends Error {
  constructor(
    public readonly code: "url" | "dns" | "network" | "timeout" | "redirect" | "status" | "media" | "encoding" | "size",
    message: string,
    public readonly status?: number,
    public readonly retryAfterMs?: number,
  ) {
    super(message);
    this.name = "OfficialFetchError";
  }

  get retryable() {
    return this.code === "network" || this.code === "timeout" || this.code === "dns" ||
      this.status === 408 || this.status === 429 || (this.status !== undefined && this.status >= 500 && this.status <= 599);
  }
}

export interface OfficialFetchOptions {
  allowedOrigins?: readonly string[];
  maxBytes?: number;
  timeoutMs?: number;
  maxRedirects?: number;
  /** Trusted resolver override; returned addresses still pass the public-address check and are pinned. */
  resolveAddresses?: (hostname: string) => Promise<readonly string[]>;
  /** Trusted test transport. Production should use the default pinned HTTPS transport. */
  fetch?: (url: string, init: RequestInit) => Promise<Response>;
}

export interface BoundedOfficialTextOptions extends OfficialFetchOptions {
  mediaTypes: readonly string[];
}

const XML_TYPES = ["application/rss+xml", "application/atom+xml", "application/xml", "text/xml"] as const;
const HTML_TYPE = "text/html";
const DEFAULT_BYTES = 2 * 1024 * 1024;
const MAX_BYTES = 4 * 1024 * 1024;
const DEFAULT_TIMEOUT_MS = 12_000;
const MAX_TIMEOUT_MS = 30_000;
const MAX_ALTERNATE_ATTEMPTS = 3;
const PARSER_OUTPUT_BYTES = 1024 * 1024;
const PARSER = fileURLToPath(new URL("./parse-official-feed.py", import.meta.url));

const nonPublicV4 = new BlockList();
for (const [network, bits] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16],
  ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16],
  ["198.18.0.0", 15], ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 3],
] as const) nonPublicV4.addSubnet(network, bits);
const globalV6 = new BlockList();
globalV6.addSubnet("2000::", 3, "ipv6");
const specialV6 = new BlockList();
for (const [network, bits] of [["2001::", 23], ["2001:db8::", 32], ["2002::", 16], ["3fff::", 20]] as const) {
  specialV6.addSubnet(network, bits, "ipv6");
}

function publicAddress(address: string) {
  const family = isIP(address);
  return family === 4 ? !nonPublicV4.check(address) : family === 6 && !address.includes("%") &&
    globalV6.check(address, "ipv6") && !specialV6.check(address, "ipv6");
}

function checkedUrl(value: string, base?: URL, origins?: ReadonlySet<string>): URL {
  let url: URL;
  try {
    if (!value || value.length > 4096 || /[\u0000-\u0020\u007f\\]/u.test(value)) throw new Error();
    url = new URL(value, base);
  } catch {
    throw new OfficialFetchError("url", "Invalid official URL");
  }
  const host = url.hostname;
  if (url.protocol !== "https:" || url.port || url.username || url.password || url.href.length > 4096 ||
    !/^(?:[a-z0-9-]+\.)+[a-z0-9-]+$/.test(host) || isIP(host) ||
    /(?:^|\.)(?:localhost|local|internal|lan|home|test|invalid|example|onion|arpa)$/.test(host) ||
    (origins && !origins.has(url.origin))) {
    throw new OfficialFetchError("url", "Official URL is not on an allowed HTTPS origin");
  }
  return url;
}

function permittedOrigins(start: URL, extra: readonly string[] = []) {
  const origins = new Set([start.origin]);
  for (const value of extra) {
    const origin = checkedUrl(value);
    if (origin.pathname !== "/" || origin.search || origin.hash) throw new OfficialFetchError("url", "Expected an exact HTTPS origin");
    origins.add(origin.origin);
  }
  return origins;
}

function limit(value: number | undefined, fallback: number, max: number, min = 1) {
  const n = value ?? fallback;
  if (!Number.isSafeInteger(n) || n < min || n > max) throw new RangeError("Invalid official fetch limit");
  return n;
}

function abortable<T>(work: Promise<T>, signal: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    const stop = () => reject(signal.reason);
    signal.addEventListener("abort", stop, { once: true });
    if (signal.aborted) stop();
    work.then(resolve, reject).finally(() => signal.removeEventListener("abort", stop));
  });
}

async function readBounded(stream: ReadableStream<Uint8Array> | null, max: number, signal?: AbortSignal) {
  if (!stream) return new Uint8Array();
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      signal?.throwIfAborted();
      const read = reader.read();
      const { value, done } = await (signal ? abortable(read, signal) : read);
      if (done) break;
      size += value.byteLength;
      if (size > max) throw new OfficialFetchError("size", "Official response exceeds byte limit");
      chunks.push(value);
    }
  } finally {
    void reader.cancel().catch(() => {});
    reader.releaseLock();
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

async function pinnedHttps(url: URL, headers: Record<string, string>, signal: AbortSignal, options: OfficialFetchOptions) {
  let addresses: readonly string[];
  try {
    addresses = await abortable(options.resolveAddresses?.(url.hostname) ??
      lookup(url.hostname, { all: true }).then((rows) => rows.map(({ address }) => address)), signal);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (signal.aborted) throw error;
    // A nonexistent name is a configuration/source error, not a transient resolver failure.
    throw new OfficialFetchError(code === "ENOTFOUND" || code === "ENODATA" ? "url" : "dns", "Official host DNS lookup failed");
  }
  if (!addresses.length || !addresses.every(publicAddress)) {
    throw new OfficialFetchError("url", "Official host did not resolve exclusively to public addresses");
  }
  // Connect to the checked address, but keep TLS verification / SNI and HTTP Host on the allowed name.
  const response = await new Promise<import("node:http").IncomingMessage>((resolve, reject) => {
    request({ hostname: addresses[0], servername: url.hostname, rejectUnauthorized: true,
      path: url.pathname + url.search, method: "GET", agent: false, signal, headers: { ...headers, Host: url.hostname },
    }, resolve).on("error", reject).end();
  });
  const status = response.statusCode ?? 502;
  const responseHeaders = new Headers();
  for (const [name, value] of Object.entries(response.headers)) {
    if (value !== undefined) responseHeaders.set(name, Array.isArray(value) ? value.join(", ") : value);
  }
  if (status !== 200) response.destroy();
  // Node's and Bun's WebStream declarations differ for BYOB, but this is a default-reader byte stream.
  const body = status === 200 ? Readable.toWeb(response) as unknown as ReadableStream<Uint8Array> : null;
  return { status, headers: responseHeaders, body };
}

function retryAfter(value: string | null) {
  if (!value) return undefined;
  const delay = /^\d{1,9}$/.test(value) ? Number(value) * 1000 : Date.parse(value) - Date.now();
  return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

function mediaType(header: string) { return header.split(";", 1)[0]!.trim().toLowerCase(); }

/** Stateless GET with exact-origin policy, pinned public DNS, media/UTF-8 and request/stream limits. */
export async function fetchBoundedOfficialText(startUrl: string, options: BoundedOfficialTextOptions): Promise<{
  url: string; mediaType: string; text: string; bytes: number;
}> {
  let url = checkedUrl(startUrl);
  url.hash = "";
  const origins = permittedOrigins(url, options.allowedOrigins);
  const maxBytes = limit(options.maxBytes, DEFAULT_BYTES, MAX_BYTES);
  const maxRedirects = limit(options.maxRedirects, 3, 5, 0);
  const timeoutMs = limit(options.timeoutMs, DEFAULT_TIMEOUT_MS, MAX_TIMEOUT_MS);
  const types = [...new Set(options.mediaTypes.map((value) => value.trim().toLowerCase()))];
  if (!types.length || types.some((value) => !/^[a-z0-9.+-]+\/[a-z0-9.+-]+$/.test(value))) throw new RangeError("Expected exact official response media types");
  const controller = new AbortController();
  const signal = controller.signal;
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  const headers = { Accept: types.join(", "), "Accept-Encoding": "identity", "User-Agent": "OfficialFeedCollector/1.0" };
  const visited = new Set<string>();
  try {
    for (let hops = 0; ; hops++) {
      signal.throwIfAborted();
      if (visited.has(url.href)) throw new OfficialFetchError("redirect", "Official redirect loop");
      visited.add(url.href);
      const response = options.fetch ? await abortable(options.fetch(url.href, { method: "GET", headers, redirect: "manual", signal }), signal) :
        await pinnedHttps(url, headers, signal, options);
      const discard = () => { void response.body?.cancel().catch(() => {}); };
      if ("redirected" in response && response.redirected) {
        discard();
        throw new OfficialFetchError("redirect", "Official transport followed a redirect automatically");
      }
      if ([301, 302, 303, 307, 308].includes(response.status)) {
        discard();
        const location = response.headers.get("location");
        if (!location || hops >= maxRedirects) throw new OfficialFetchError("redirect", "Official redirect missing Location or exceeds hop limit");
        url = checkedUrl(location, url, origins);
        url.hash = "";
        continue;
      }
      if (response.status !== 200) {
        discard();
        throw new OfficialFetchError("status", `Official HTTP ${response.status}`, response.status, retryAfter(response.headers.get("retry-after")));
      }
      const typeHeader = response.headers.get("content-type") ?? "";
      const type = mediaType(typeHeader);
      if (!types.includes(type)) {
        discard();
        throw new OfficialFetchError("media", "Unexpected official response media type");
      }
      const charsets = [...typeHeader.matchAll(/;\s*charset\s*=(?:\s*"([^"]*)"|\s*([^;\s]+))?/gi)];
      const encoding = response.headers.get("content-encoding")?.trim().toLowerCase();
      if (charsets.length > 1 || (charsets.length === 1 && (charsets[0]![1] ?? charsets[0]![2])?.toLowerCase() !== "utf-8") ||
        (encoding && encoding !== "identity")) {
        discard();
        throw new OfficialFetchError("encoding", "Unexpected official response encoding (expected UTF-8 over identity HTTP)");
      }
      const declared = response.headers.get("content-length");
      if (declared && (!/^\d+$/.test(declared) || Number(declared) > maxBytes)) {
        discard();
        throw new OfficialFetchError("size", "Official Content-Length exceeds byte limit or is invalid");
      }
      const body = await readBounded(response.body, maxBytes, signal);
      try {
        return { url: url.href, mediaType: type, text: new TextDecoder("utf-8", { fatal: true }).decode(body), bytes: body.byteLength };
      } catch {
        throw new OfficialFetchError("encoding", "Official response is not valid UTF-8");
      }
    }
  } catch (error) {
    if (signal.aborted) throw new OfficialFetchError("timeout", `Official request exceeded ${timeoutMs}ms`);
    if (error instanceof OfficialFetchError) throw error;
    throw new OfficialFetchError("network", "Official HTTPS request or response stream failed");
  } finally {
    clearTimeout(timeout);
    controller.abort();
  }
}

async function discover(html: string, pageUrl: URL, timeoutMs: number) {
  const { base, alternates } = await parseDocument<{ base: string | null; alternates: string[] }>(html, "html", timeoutMs);
  const origins = new Set([pageUrl.origin]);
  let baseUrl: URL | undefined = pageUrl;
  if (base !== null) {
    try { baseUrl = checkedUrl(base || pageUrl.href, pageUrl, origins); }
    catch { baseUrl = undefined; }
  }
  const candidates = new Set<string>();
  for (const href of alternates) {
    try {
      const url = checkedUrl(href.trim(), baseUrl, origins);
      url.hash = "";
      candidates.add(url.href);
      if (candidates.size === MAX_ALTERNATE_ATTEMPTS) break;
    }
    catch { /* Ignore untrusted candidate; never fetch it. */ }
  }
  if (!candidates.size) throw new Error("Official homepage has no allowed RSS/Atom alternate in head");
  return [...candidates];
}

interface ParsedEntry extends Omit<OfficialFeedEntry, "key" | "url" | "fingerprint"> {
  key: string | null;
  links: { href: string; bases: string[] }[];
  bodyDigest: string;
}

async function parseDocument<T>(text: string, mode: "xml" | "html", timeoutMs = 3_000): Promise<T> {
  let child: ReturnType<typeof spawnParser>;
  try { child = spawnParser(text, mode, Math.min(timeoutMs, 3_000)); }
  catch { throw new Error("Official feed parser could not start (python3 is required)"); }
  try {
    const [stdout, stderr, code] = await Promise.all([
      readBounded(child.stdout, PARSER_OUTPUT_BYTES), readBounded(child.stderr, 4096), child.exited,
    ]);
    if (child.signalCode) throw new Error("Official feed parser timed out or was terminated");
    if (code !== 0) {
      const message = code === 2 ? new TextDecoder().decode(stderr).trim() : "parser process failed";
      throw new Error(`Official ${mode.toUpperCase()} rejected: ${message}`);
    }
    return JSON.parse(new TextDecoder().decode(stdout));
  } finally {
    if (child.exitCode === null && child.signalCode === null) child.kill("SIGKILL");
  }
}

function spawnParser(text: string, mode: "xml" | "html", timeoutMs: number) {
  return Bun.spawn(["python3", "-I", PARSER, mode], {
    stdin: Buffer.from(text), stdout: "pipe", stderr: "pipe", timeout: timeoutMs, killSignal: "SIGKILL",
  });
}

const TRACKING = /^(?:utm_[a-z0-9_]+|gclid|dclid|gbraid|wbraid|fbclid|msclkid|igshid|mc_cid|mc_eid|mkt_tok|_hsenc|_hsmi)$/i;

function matches(pattern: RegExp, value: string) {
  return new RegExp(pattern.source, pattern.flags.replace(/[gy]/g, "")).test(value);
}

function entryUrl(links: ParsedEntry["links"], base: URL, origins: ReadonlySet<string>, keep?: RegExp) {
  for (const link of links) {
    try {
      // An absolute article URL does not depend on xml:base.
      const resolvedBase = /^[a-z][a-z0-9+.-]*:/i.test(link.href) ? base :
        link.bases.reduce((parent, part) => part ? checkedUrl(part, parent, origins) : parent, base);
      const url = checkedUrl(link.href, resolvedBase, origins);
      if (url.search) {
        // Do not reserialize retained values (e.g. %20 vs +) or reorder signed parameters.
        const parts = url.search.slice(1).split("&");
        const retained = parts.filter((part) => !TRACKING.test(new URLSearchParams(`?${part}`).keys().next().value ?? ""));
        if (retained.length !== parts.length) url.search = retained.join("&");
      }
      if (!keep || !matches(keep, url.hash.slice(1))) url.hash = "";
      return url.href;
    } catch (error) {
      if (!(error instanceof OfficialFetchError)) throw error;
    }
  }
  return undefined;
}

// Prefer the newest observed revision. Undated/tied versions have a deterministic tiebreak, not an inferred ordering.
const revisionKey = (entry: OfficialFeedEntry) => `${entry.updatedAt ?? entry.publishedAt ?? ""}\0${entry.publishedAt ?? ""}\0${entry.fingerprint}`;

export async function collectOfficialFeed(source: OfficialFeedSource, options: Omit<OfficialFetchOptions, "allowedOrigins"> = {}): Promise<OfficialFeedResult> {
  const start = checkedUrl(source.url);
  const origins = permittedOrigins(start, source.allowedOrigins);
  const allowedOrigins = [...origins];
  if (source.kind !== "homepage") {
    const feed = await fetchBoundedOfficialText(start.href, { ...options, allowedOrigins, mediaTypes: XML_TYPES });
    return parseFeed(source, feed, origins);
  }

  const timeoutMs = limit(options.timeoutMs, DEFAULT_TIMEOUT_MS, MAX_TIMEOUT_MS);
  const deadline = performance.now() + timeoutMs;
  const remaining = () => {
    const ms = Math.floor(deadline - performance.now());
    if (ms < 1) throw new OfficialFetchError("timeout", `Official homepage and feed discovery exceeded ${timeoutMs}ms`);
    return ms;
  };
  const page = await fetchBoundedOfficialText(start.href, { ...options, timeoutMs: remaining(), allowedOrigins, mediaTypes: [HTML_TYPE] });
  const targets = await discover(page.text, new URL(page.url), remaining());
  let failure: unknown;
  let retryable: OfficialFetchError | undefined;
  for (const target of targets) {
    try {
      // Homepage alternates and their redirects stay on the final homepage origin.
      const feed = await fetchBoundedOfficialText(target, { ...options, timeoutMs: remaining(), allowedOrigins: [], mediaTypes: XML_TYPES });
      const result = await parseFeed(source, feed, origins, remaining());
      remaining();
      return result;
    } catch (error) {
      remaining();
      failure = error;
      if (error instanceof OfficialFetchError && error.retryable) retryable ??= error;
    }
  }
  throw retryable ?? failure;
}

async function parseFeed(
  source: OfficialFeedSource,
  feed: Awaited<ReturnType<typeof fetchBoundedOfficialText>>,
  origins: ReadonlySet<string>,
  timeoutMs?: number,
): Promise<OfficialFeedResult> {
  const parsed = await parseDocument<{ kind: OfficialFeedKind; entries: ParsedEntry[] }>(feed.text, "xml", timeoutMs);
  const { kind } = parsed;
  if ((source.kind && source.kind !== "homepage" && kind !== source.kind) ||
    (feed.mediaType === XML_TYPES[0] && kind !== "rss2") || (feed.mediaType === XML_TYPES[1] && kind !== "atom")) {
    throw new Error("Official feed format disagrees with configuration or media type");
  }
  if (!parsed.entries.length) throw new Error("Official feed is empty");
  const stats = { seen: parsed.entries.length, invalid: 0, filtered: 0, duplicates: 0, conflicts: 0 };
  const byKey = new Map<string, { entry: OfficialFeedEntry; include: boolean }>();
  const feedUrl = new URL(feed.url);
  for (const row of parsed.entries) {
    const url = entryUrl(row.links, feedUrl, origins, source.preserveFragment);
    const { title } = row;
    if (!url || !title) { stats.invalid++; continue; }
    const key = row.key ?? url;
    const { authors, publishedAt, updatedAt, categories, bodyDigest } = row;
    categories.sort();
    const fingerprint = createHash("sha256").update(JSON.stringify([url, title, authors, publishedAt, updatedAt, categories, bodyDigest])).digest("hex");
    const entry = { key, url, title, authors, publishedAt, updatedAt, categories, fingerprint };
    const previous = byKey.get(key);
    if (previous) {
      stats.duplicates++;
      if (entry.fingerprint !== previous.entry.fingerprint) stats.conflicts++;
      if (revisionKey(entry) <= revisionKey(previous.entry)) continue;
    }
    const include = !source.include || [title, ...categories].some((value) => matches(source.include!, value));
    byKey.set(key, { entry, include });
  }
  if (!byKey.size) throw new Error(`Official feed has no valid entries (${stats.seen} seen)`);
  const entries = [...byKey.values()].flatMap(({ entry, include }) => {
    if (include) return [entry];
    stats.filtered++;
    return [];
  });
  return { feedUrl: feed.url, mediaType: feed.mediaType, kind, entries, stats };
}

/** Explicit opt-in for networks whose system DNS supplies synthetic proxy IPs.
 * Only allowlisted public names are queried, and HTTPS still pins checked IPs. */
export function officialFeedOptions(mode = process.env.OFFICIAL_FEED_DNS): Omit<OfficialFetchOptions, "allowedOrigins"> {
  if (!mode) return {};
  if (mode !== "google-doh") throw new Error("OFFICIAL_FEED_DNS must be unset or google-doh");
  const addresses = new Map<string, Promise<readonly string[]>>();
  return { resolveAddresses(host) {
    const cached = addresses.get(host);
    if (cached) return cached;
    const query = fetchBoundedOfficialText(`https://dns.google/resolve?name=${encodeURIComponent(host)}&type=A`, {
      mediaTypes: ["application/json", "application/dns-json"], maxBytes: 64 * 1024, maxRedirects: 0,
      timeoutMs: 5000, resolveAddresses: async () => ["8.8.8.8"],
    }).then(({ text }) => {
      const value = JSON.parse(text) as { Status: number; Answer?: { type: number; data: string }[] };
      const result = value.Status === 0 ? value.Answer?.filter(({ type }) => type === 1).map(({ data }) => data) ?? [] : [];
      if (!result.length) throw new Error("Trusted DNS returned no public IPv4 answer");
      return result;
    });
    addresses.set(host, query);
    void query.catch(() => addresses.delete(host));
    return query;
  } };
}

if (import.meta.main) {
  const { officialFeedSources } = await import("./official-feed-sources");
  const ids = Bun.argv.slice(2);
  if (ids.some((id) => !officialFeedSources.some((source) => source.id === id))) {
    console.error(`Usage: bun scripts/official-feeds.ts [${officialFeedSources.map(({ id }) => id).join(" | ")} ...]`);
    process.exitCode = 2;
  } else {
    const options = officialFeedOptions();
    for (const source of officialFeedSources.filter(({ id }) => !ids.length || ids.includes(id))) {
      try { console.log(JSON.stringify({ id: source.id, publisher: source.publisher, ...await collectOfficialFeed(source, options) })); }
      catch (error) {
        const retry = error instanceof OfficialFetchError ? {
          code: error.code, status: error.status, retryable: error.retryable, retryAfterMs: error.retryAfterMs,
        } : { retryable: false };
        console.error(JSON.stringify({ id: source.id, error: String(error), ...retry }));
        process.exitCode = 1;
      }
    }
  }
}
