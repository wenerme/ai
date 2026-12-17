#!/usr/bin/env bun
/**
 * Fetch Google AI (Gemini) docs from ai.google.dev and Google AI Studio.
 * Dispatches to:
 *   google-ai-api   — /api/** (Gemini REST API reference)
 *   google-ai-docs  — /gemini-api/docs/** (guides, quickstart, concepts)
 *
 * Use --studio for the bounded AI Studio guide refresh.
 */

import { mkdirSync, writeFileSync, readFileSync, existsSync } from "fs";
import { join, dirname } from "path";

const BASE_URL = "https://ai.google.dev";
const STUDIO_URL = "https://aistudio.google.com";
const STUDIO_INDEX = `${STUDIO_URL}/llms.txt`;
const SKILLS_DIR = join(import.meta.dir, "../skills");
const RATE_LIMIT_MS = 300;
// Curated from the AI Studio index and the Live SDK guide's Live Interactions link.
const STUDIO_PAGES = [
  "changelog",
  "deprecations",
  "decisions-api",
  "live-api",
  "live-api/get-started-sdk",
  "live-api/live-interactions",
];

// Known API reference pages
const API_PAGES = [
  "/api",
  "/api/generate-content",
  "/api/caching",
  "/api/embeddings",
  "/api/files",
  "/api/live",
  "/api/models",
  "/api/tokens",
  "/api/batch-mode",
  "/api/semantic-retrieval",
  "/api/tuning",
];

// Known docs/guides pages
const DOC_PAGES = [
  "/gemini-api/docs/quickstart",
  "/gemini-api/docs/api-versions",
  "/gemini-api/docs/thinking",
  "/gemini-api/docs/text-generation",
  "/gemini-api/docs/image-understanding",
  "/gemini-api/docs/audio",
  "/gemini-api/docs/video",
  "/gemini-api/docs/document-processing",
  "/gemini-api/docs/structured-output",
  "/gemini-api/docs/function-calling",
  "/gemini-api/docs/code-execution",
  "/gemini-api/docs/grounding",
  "/gemini-api/docs/caching",
  "/gemini-api/docs/context-window",
  "/gemini-api/docs/long-context",
  "/gemini-api/docs/prompting-strategies",
  "/gemini-api/docs/safety",
  "/gemini-api/docs/embeddings",
  "/gemini-api/docs/pricing",
  "/gemini-api/docs/models/gemini-v2",
  "/gemini-api/docs/rate-limits",
  "/gemini-api/docs/openai",
  "/gemini-api/docs/files",
  "/gemini-api/docs/live",
  "/gemini-api/docs/imagen",
  "/gemini-api/docs/batch-mode",
  "/gemini-api/docs/tuning",
];

interface ManifestEntry {
  url: string;
  skill: string;
  etag?: string;
  lastModified?: string;
  size: number;
  updatedAt: string;
}
type Manifest = Record<string, ManifestEntry>;
type FetchPage = (url: string, init?: RequestInit) => Promise<Response>;

function pagePath(url: URL): string {
  return url.pathname.replace(/\/$/, "").replace(/\.md(?:\.txt)?$/, "");
}

function routeUrl(url: URL): { skill: string; filepath: string } | null {
  if (url.username || url.password) return null;
  const path = pagePath(url);
  if (!/^\/(?:[\w.-]+\/)*[\w.-]+$/.test(path) || /(?<!\d)\.|\.(?!\d)/.test(path)) return null;
  if (url.origin === BASE_URL && /^\/api(?:\/|$)/.test(path)) {
    return { skill: "google-ai-api", filepath: (path.slice(5) || "overview") + ".md" };
  }
  if (url.origin === STUDIO_URL && /^\/api-reference(?:\/|$)/.test(path)) {
    return { skill: "google-ai-api", filepath: (path.slice(15) || "overview") + ".md" };
  }
  const prefix = url.origin === BASE_URL ? "/gemini-api/docs" : url.origin === STUDIO_URL ? "/docs" : null;
  if (prefix && (path === prefix || path.startsWith(`${prefix}/`))) {
    return { skill: "google-ai-docs", filepath: (path.slice(prefix.length + 1) || "overview") + ".md" };
  }
  return null;
}

export function discoverLinks(content: string, source: string): string[] {
  const links = new Set<string>();
  // Parse whole URL tokens so another host or a query containing an official URL cannot match.
  for (const match of content.matchAll(/\]\(([^\s)]+)\)|<([^\s<>]+)>|(?:^|\s)(https:\/\/[^\s<>`"'\])]+)/gm)) {
    const target = match[1] ?? match[2] ?? match[3];
    if (!target.startsWith("https://") && !/^\/(?!\/)/.test(target)) continue;
    let url: URL;
    try { url = new URL(target, source); } catch { continue; }
    if (url.search || !routeUrl(url)) continue; // Keep the canonical Markdown variant.
    url.hash = "";
    url.pathname = pagePath(url) + (url.origin === STUDIO_URL ? ".md" : ".md.txt");
    links.add(url.href);
  }
  return [...links];
}

async function fetchOfficial(url: string, headers: Record<string, string>, fetchPage: FetchPage, studioOnly: boolean) {
  const signal = AbortSignal.timeout(12_000);
  const expectedPath = pagePath(new URL(url));
  for (let redirect = 0; redirect <= 5; redirect++) {
    const res = await fetchPage(url, { headers, signal, redirect: "manual" });
    if (![301, 302, 303, 307, 308].includes(res.status)) return { response: res, finalUrl: url };
    const location = res.headers.get("location");
    await res.body?.cancel();
    const next = location && new URL(location, url);
    if (!next || !routeUrl(next) || next.search) throw new Error("redirect outside canonical Google documentation");
    if (next.origin === STUDIO_URL && next.pathname.endsWith(".md.txt")) {
      next.pathname = next.pathname.slice(0, -4);
    }
    if (studioOnly && (next.origin !== STUDIO_URL || pagePath(next) !== expectedPath || !next.pathname.endsWith(".md"))) {
      throw new Error("redirect changed the selected AI Studio document");
    }
    next.hash = "";
    url = next.href;
    headers = { "User-Agent": headers["User-Agent"] }; // Validators are scoped to the original URL.
  }
  throw new Error("too many redirects");
}

async function fetchMdTxt(
  url: string,
  old: ManifestEntry | undefined,
  fetchPage: FetchPage,
  studioOnly: boolean,
): Promise<{ content: string; finalUrl: string; etag?: string; lastModified?: string } | "not-modified"> {
  const headers: Record<string, string> = { "User-Agent": "Google-AI-Docs-Fetcher/1.0" };
  if (old?.etag) headers["If-None-Match"] = old.etag;
  if (old?.lastModified) headers["If-Modified-Since"] = old.lastModified;

  const { response: res, finalUrl } = await fetchOfficial(url, headers, fetchPage, studioOnly);
  if (res.status === 304) {
    if (!old || finalUrl !== url) throw new Error("unexpected 304 without a local canonical copy");
    return "not-modified";
  }
  if (!res.ok) throw new Error(`${res.status}`);

  const content = await res.text();
  if (!content.trim() || /text\/html/i.test(res.headers.get("content-type") ?? "") || /^\s*<(?:!doctype html|html\b)/i.test(content)) {
    throw new Error("expected nonempty Markdown");
  }
  return {
    content: content.replace(/^> +$/gm, ">").trimEnd() + "\n",
    finalUrl,
    etag: res.headers.get("etag") ?? undefined,
    lastModified: res.headers.get("last-modified") ?? undefined,
  };
}

export async function refreshGoogleDocs({ studioOnly = false, skillsDir = SKILLS_DIR, fetchPage = fetch as FetchPage, delayMs = RATE_LIMIT_MS } = {}) {
  const manifestPath = join(skillsDir, ".google-ai-docs-manifest.json");
  const previous = existsSync(manifestPath) ? readFileSync(manifestPath, "utf-8") : "";
  const manifest: Manifest = previous ? JSON.parse(previous) : {};
  const stats: Record<string, { updated: number; unchanged: number; failed: number }> = {};
  const studioPages = STUDIO_PAGES.map((path) => `${STUDIO_URL}/docs/${path}.md`);
  const seeds = studioOnly ? studioPages : [...studioPages, ...[...API_PAGES, ...DOC_PAGES].map((path) => `${BASE_URL}${path}.md.txt`)];
  const discovered = new Set<string>();
  const processedKeys = new Set<string>();

  for (const batch of [seeds, discovered]) {
    for (const url of batch) {
      const route = routeUrl(new URL(url));
      if (!route) continue;
      const { skill, filepath } = route;
      const key = `${skill}/${filepath}`;
      if (processedKeys.has(key)) continue;
      processedKeys.add(key);
      const fullPath = join(skillsDir, skill, "references", filepath);
      const old = manifest[key];
      const stat = stats[skill] ??= { updated: 0, unchanged: 0, failed: 0 };
      try {
        const local = existsSync(fullPath) ? readFileSync(fullPath, "utf-8") : undefined;
        const canonicalUrl = url.replace(/\.md(?:\.txt)?$/, "");
        const validators = local !== undefined && old?.url === canonicalUrl && (old.etag || old.lastModified) ? old : undefined;
        const result = await fetchMdTxt(url, validators, fetchPage, studioOnly);
        const content = result === "not-modified" ? local! : result.content;
        const changed = content !== local;
        if (changed) {
          mkdirSync(dirname(fullPath), { recursive: true });
          writeFileSync(fullPath, content);
          console.log(`${key} ... ${local === undefined ? "new" : "updated"}`);
          stat.updated++;
        } else {
          stat.unchanged++;
        }
        if (result !== "not-modified") {
          manifest[key] = { url: result.finalUrl.replace(/\.md(?:\.txt)?$/, ""), skill, etag: result.etag, lastModified: result.lastModified, size: content.length, updatedAt: !changed && old ? old.updatedAt : new Date().toISOString() };
        }
        if (!studioOnly && batch === seeds) {
          for (const link of discoverLinks(content, result === "not-modified" ? url : result.finalUrl)) discovered.add(link);
        }
      } catch (error) {
        console.error(`${key} ... FAILED: ${error}`);
        stat.failed++;
      }
      if (delayMs) await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  const next = JSON.stringify(manifest, null, 2) + "\n";
  if (next !== previous) writeFileSync(manifestPath, next);
  for (const [skill, stat] of Object.entries(stats)) {
    console.log(`${skill}: ${stat.updated} new/updated, ${stat.unchanged} unchanged, ${stat.failed} failed`);
  }
  return stats;
}

async function main(args: string[]) {
  if (args.length > 1 || (args.length === 1 && args[0] !== "--studio")) {
    throw new Error(`Usage: bun scripts/fetch-google-ai-docs.ts [--studio]\nAI Studio index: ${STUDIO_INDEX}`);
  }
  const stats = await refreshGoogleDocs({ studioOnly: args[0] === "--studio" });
  if (args[0] === "--studio" && Object.values(stats).some((stat) => stat.failed)) process.exitCode = 1;
}

if (import.meta.main) main(process.argv.slice(2)).catch((error) => { console.error(error); process.exitCode = 1; });
