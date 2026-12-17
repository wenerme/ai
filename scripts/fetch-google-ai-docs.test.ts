import { expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { discoverLinks, refreshGoogleDocs } from "./fetch-google-ai-docs";

const studio = "https://aistudio.google.com";
const legacy = "https://ai.google.dev";

test("discovery uses exact official origins and canonical Markdown URLs", () => {
  const content = [
    `[old](${legacy}/api/live.md.txt#server)`,
    `[new](${studio}/docs/models/gemini-3.8-live.md#overview)`,
    `[relative](/docs/live-api/live-interactions)`,
    `<${studio}/docs/live-api/live-interactions.md>`,
    `[reference](${studio}/api-reference/live.md)`,
    `[overview](${studio}/docs.md)`,
    `[variant](${studio}/docs/live-api.md?generate-content=true)`,
    "[suffix](https://aistudio.google.com.example.org/docs/live-api.md)",
    "[legacy suffix](https://ai.google.dev.example.org/api/live)",
    "[userinfo](https://attacker@aistudio.google.com/docs/live-api.md)",
    "[port](https://aistudio.google.com:8443/docs/live-api.md)",
    `[embedded](https://example.org/?target=${studio}/docs/live-api.md)`,
    `[asset](${studio}/docs/image.png)`,
  ].join("\n");
  expect(discoverLinks(content, `${studio}/llms.txt`)).toEqual([
    `${legacy}/api/live.md.txt`,
    `${studio}/docs/models/gemini-3.8-live.md`,
    `${studio}/docs/live-api/live-interactions.md`,
    `${studio}/api-reference/live.md`,
    `${studio}/docs.md`,
  ]);
});

test("default refresh follows the official migration and discovers links from a cached seed", async () => {
  const skillsDir = mkdtempSync(join(tmpdir(), "google-ai-docs-"));
  try {
    const refs = join(skillsDir, "google-ai-docs", "references");
    mkdirSync(refs, { recursive: true });
    writeFileSync(join(refs, "changelog.md"), "# Cached\n\n[Guide](/docs/cached-guide)\n");
    writeFileSync(join(skillsDir, ".google-ai-docs-manifest.json"), JSON.stringify({
      "google-ai-docs/changelog.md": { url: `${studio}/docs/changelog`, etag: '"cached"' },
    }));
    const requests: string[] = [];
    await refreshGoogleDocs({
      skillsDir, delayMs: 0,
      fetchPage: async (url) => {
        requests.push(url);
        if (url === `${legacy}/gemini-api/docs/quickstart.md.txt`) {
          return Response.redirect(`${studio}/docs/get-started.md.txt`);
        }
        if (url === `${studio}/docs/get-started.md`) return new Response("# Migrated guide\n\n[Child](/docs/migrated-child)\n");
        if (url === `${studio}/docs/changelog.md`) return new Response(null, { status: 304 });
        return new Response(`# ${new URL(url).pathname}\n`);
      },
    });
    expect(requests).toContain(`${studio}/docs/cached-guide.md`);
    expect(requests).toContain(`${studio}/docs/get-started.md`);
    expect(requests).toContain(`${studio}/docs/migrated-child.md`);
    expect(readFileSync(join(refs, "quickstart.md"), "utf-8")).toContain("# Migrated guide");
  } finally {
    rmSync(skillsDir, { recursive: true, force: true });
  }
});

test("the Studio subset refuses redirects to another allowed official page", async () => {
  const skillsDir = mkdtempSync(join(tmpdir(), "google-ai-docs-scope-"));
  try {
    const refs = join(skillsDir, "google-ai-docs", "references");
    mkdirSync(refs, { recursive: true });
    writeFileSync(join(refs, "changelog.md"), "# Known changelog\n");
    const requests: string[] = [];
    const stats = await refreshGoogleDocs({
      skillsDir, studioOnly: true, delayMs: 0,
      fetchPage: async (url) => {
        requests.push(url);
        if (url.endsWith("/changelog.md")) return Response.redirect(`${legacy}/api/live.md.txt`);
        if (url.endsWith("/deprecations.md")) return Response.redirect(`${studio}/docs/unselected.md`);
        return new Response("# A selected page\n");
      },
    });
    expect(stats["google-ai-docs"].failed).toBe(2);
    expect(requests).toHaveLength(6);
    expect(readFileSync(join(refs, "changelog.md"), "utf-8")).toBe("# Known changelog\n");
  } finally { rmSync(skillsDir, { recursive: true, force: true }); }
});

test("bounded refresh writes same-size edits, respects valid 304s and keeps old entries on failures", async () => {
  const skillsDir = mkdtempSync(join(tmpdir(), "google-ai-docs-"));
  try {
    const refs = join(skillsDir, "google-ai-docs", "references");
    const manifestPath = join(skillsDir, ".google-ai-docs-manifest.json");
    mkdirSync(refs, { recursive: true });
    for (const name of ["changelog", "deprecations", "live-api", "legacy-child"]) {
      writeFileSync(join(refs, `${name}.md`), "# Old\n");
    }
    const entry = { skill: "google-ai-docs", size: 6, updatedAt: "before", etag: '"old"' };
    const original = {
      "google-ai-docs/changelog.md": { ...entry, url: `${studio}/docs/changelog` },
      "google-ai-docs/deprecations.md": { ...entry, url: `${legacy}/gemini-api/docs/deprecations` },
      "google-ai-docs/live-api.md": { ...entry, url: `${studio}/docs/live-api` },
      "google-ai-docs/legacy-child.md": { ...entry, url: `${legacy}/gemini-api/docs/legacy-child` },
      "google-ai-docs/decisions-api.md": { ...entry, url: `${studio}/docs/decisions-api` },
    };
    writeFileSync(manifestPath, JSON.stringify(original));
    const requests = new Map<string, string | null>();
    const stats = await refreshGoogleDocs({
      skillsDir, studioOnly: true, delayMs: 0,
      fetchPage: async (url, init) => {
        requests.set(url, new Headers(init?.headers).get("if-none-match"));
        if (url.endsWith("/deprecations.md")) return new Response(null, { status: 429 });
        if (url.endsWith("/live-api.md")) return new Response(null, { status: 304 });
        if (url.endsWith("/get-started-sdk.md")) {
          return Response.redirect("https://aistudio.google.com.example.org/docs/unsafe.md");
        }
        return new Response("# New\n", { headers: { etag: '"new"' } });
      },
    });
    const refreshed = JSON.parse(readFileSync(manifestPath, "utf-8"));
    expect(stats["google-ai-docs"]).toEqual({ updated: 3, unchanged: 1, failed: 2 });
    expect(requests.size).toBe(6);
    expect(requests.get(`${studio}/docs/changelog.md`)).toBe('"old"');
    expect(requests.get(`${studio}/docs/deprecations.md`)).toBeNull();
    expect(requests.get(`${studio}/docs/decisions-api.md`)).toBeNull();
    expect(readFileSync(join(refs, "changelog.md"), "utf-8")).toBe("# New\n");
    expect(refreshed["google-ai-docs/changelog.md"].etag).toBe('"new"');
    for (const key of ["google-ai-docs/live-api.md", "google-ai-docs/deprecations.md", "google-ai-docs/legacy-child.md"] as const) {
      expect(refreshed[key]).toEqual(original[key]);
      expect(readFileSync(join(refs, key.split("/")[1]), "utf-8")).toBe("# Old\n");
    }
  } finally {
    rmSync(skillsDir, { recursive: true, force: true });
  }
});
