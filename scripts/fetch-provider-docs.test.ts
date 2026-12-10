import { describe, expect, test } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  acquireSnapshotLock, discoverRoutes, fetchPages, installSnapshot, normalizePages, parsePage, recoverSnapshot,
  redactCurlHeaders, renderIndex, scanSnapshot, validateChange, verifySpecOperations,
} from "./fetch-provider-docs";
import type { ProviderSource } from "./provider-doc-sources";

const source: ProviderSource = {
  skill: "example-docs",
  origin: "https://example.invalid",
  discovery: { kind: "llms", path: "/llms.txt" },
  prefixes: ["/cn/"],
  stripPrefix: "/cn/",
  required: ["guide.md"],
  minPages: 1,
  maxPages: 10,
};

const guide = { url: "https://example.invalid/cn/guide.md", path: "guide.md" };
const markdown = "# Guide\n\nThis is an official guide to this API.\n";

describe("provider discovery", () => {
  test("accepts unique in-scope Markdown, Unicode paths, and configured specs", () => {
    const index = [
      "# Example docs",
      "- [Guide](/cn/guide.md)",
      "- [Duplicate](https://example.invalid/cn/guide.md)",
      "- [API](/cn/接口.md)",
      "- [Other](https://example.org/cn/other.md)",
      "- [HTML](/cn/start)",
      "- [Other locale](/en/intro.md)",
    ].join("\n");
    expect(discoverRoutes({ ...source, specs: ["/openapi/v1.json"] }, index)).toEqual([
      guide,
      { url: "https://example.invalid/openapi/v1.json", path: "openapi/v1.json" },
      { url: "https://example.invalid/cn/%E6%8E%A5%E5%8F%A3.md", path: "接口.md" },
    ]);
  });

  test("rejects unsafe paths, path collisions and incomplete indexes", () => {
    expect(() => discoverRoutes(source, "# Docs\n- [Escaped](/cn/nested%2fguide.md)")).toThrow("Unsafe");
    expect(() => discoverRoutes(source, "# Docs\n- [Slash](/cn/sub/%5cguide.md)")).toThrow("Unsafe");
    expect(() => discoverRoutes(source, "# Docs\n- [Upper](/cn/Guide.md)\n- [Lower](/cn/guide.md)")).toThrow("Conflicting");
    expect(() => discoverRoutes(source, "<html></html>")).toThrow("Markdown index");
    expect(() => discoverRoutes(source, "# Docs\n- [Other](https://other.invalid/cn/other.md)")).toThrow("discovered 0");
    expect(() => discoverRoutes(source, "# Docs\n- [Other](/cn/other.md)")).toThrow("missing required");
  });

  test("maps sitemap HTML routes to native Markdown and omits the HTML-only homepage", () => {
    const sitemapSource = { ...source, discovery: { kind: "sitemap", path: "/cn/sitemap.xml" } as const, omit: ["/cn/"] };
    const xml = '<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
      + "<url><loc>https://example.invalid/cn/</loc></url><url><loc>https://example.invalid/cn/guide/</loc></url></urlset>";
    expect(discoverRoutes(sitemapSource, xml)).toEqual([guide]);
    expect(() => discoverRoutes(sitemapSource, "<sitemapindex></sitemapindex>")).toThrow("urlset");
  });

  test("accepts explicitly configured aliases but not other domains or unselected routes", () => {
    const input = "# Docs\n- [Guide](https://old.example.invalid/cn/guide.md)\n- [Other](/cn/extra.md)\n- [Unrelated](https://other.invalid/cn/guide.md)";
    expect(discoverRoutes({ ...source, aliases: ["https://old.example.invalid"], selected: ["/cn/guide.md"] }, input)).toEqual([guide]);
  });
});

describe("provider payloads", () => {
  test("rejects HTML and incomplete or soft-error Markdown without rejecting HTML code examples", () => {
    expect(() => parsePage(guide, "text/html", markdown)).toThrow("native Markdown");
    expect(() => parsePage(guide, "text/markdown", "<!doctype html>\n# Guide\nThis was a proxy response.")).toThrow("native Markdown");
    expect(() => parsePage(guide, "text/plain", "# Guide\n")).toThrow("incomplete");
    expect(() => parsePage(guide, "text/plain", "# 404 Page Not Found\n\nThis request returned an error body.")).toThrow("incomplete");
    expect(parsePage(guide, "text/markdown; charset=utf-8", markdown + "\n```html\n<html>\n```\n").title).toBe("Guide");
  });

  test("requires parsed operation or channel definitions in API specs", () => {
    const spec = { url: "https://example.invalid/openapi/v1.json", path: "openapi/v1.json" };
    expect(() => parsePage(spec, "application/json", '{"error":"missing"}')).toThrow("expected an OpenAPI");
    expect(() => parsePage(spec, "application/json", '{"openapi":"3.0.0","paths":{}}')).toThrow("expected an OpenAPI");
    expect(() => parsePage(spec, "application/json", '{"openapi":"3.0.0","paths":{"/v1/chat":{"post":{}}}}')).toThrow("expected an OpenAPI");
    const json = '{"openapi":"3.1.0","info":{"title":"API"},"paths":{"/v1/chat":{"post":{"responses":{"200":{}}}}}}\n';
    expect(parsePage(spec, "application/json", json)).toMatchObject({ title: "API", content: json });
  });

  test("checks Mintlify API pointers against the bundled specs", () => {
    const docs = { ...source, discovery: { kind: "llms", path: "/cn/llms.txt" } as const, defaultSpec: "/cn/specs/api.json" };
    const apiPage = parsePage(guide, "text/markdown", markdown + "\n````yaml specs/api.json POST /v1/chat\n````\n");
    const spec = parsePage({ url: "https://example.invalid/cn/specs/api.json", path: "specs/api.json" }, "application/json",
      '{"openapi":"3.1.0","paths":{"/v1/chat":{"post":{"responses":{"200":{}}}}}}');
    expect(() => verifySpecOperations(docs, [apiPage])).toThrow("missing POST /v1/chat");
    expect(() => verifySpecOperations(docs, [apiPage, spec])).not.toThrow();
    const implicit = (method: string, path: string) => parsePage(guide, "text/markdown", markdown + `\n\`\`\`\`yaml ${method} ${path}\n\`\`\`\`\n`);
    expect(() => verifySpecOperations(docs, [implicit("POST", "/v1/chat"), spec])).not.toThrow();
    expect(() => verifySpecOperations(docs, [implicit("GET", "/v1/chat"), spec])).toThrow("missing GET /v1/chat");
    expect(() => verifySpecOperations(docs, [implicit("POST", "/v1/missing"), spec])).toThrow("missing POST /v1/missing");
  });

  test("strips only the Mintlify navigation preamble and resolves basic links outside code", () => {
    const preamble = "> ## Documentation Index\n> Fetch the complete documentation index at: https://example.invalid/llms.txt\n> Use this file to discover all available pages before exploring further.\n\n";
    const api = parsePage({ url: new URL("https://example.invalid/cn/api/接口.md").href, path: "api/接口.md" }, "text/markdown", markdown);
    const page = parsePage(guide, "text/markdown", preamble + markdown + [
      "[API](/cn/api/接口#fields) [Outside](/billing) `[Example](/cn/example)`",
      "=======", "````python", "````not-a-close", "[Preserved](/cn/example)", "=======", "````", "",
    ].join("\n"));
    const [out] = normalizePages([page, api]);
    expect(out.content).not.toContain("Documentation Index");
    expect(out.content).toContain("[API](api/%E6%8E%A5%E5%8F%A3.md#fields) [Outside](https://example.invalid/billing) `[Example](/cn/example)`\n======");
    expect(out.content).toContain("````not-a-close\n[Preserved](/cn/example)\n=======\n````");
    expect(renderIndex(source, [out, api])).toContain("[Guide](api/%E6%8E%A5%E5%8F%A3.md) · [source](<https://example.invalid/cn/api/%E6%8E%A5%E5%8F%A3.md>)");
  });

  test("uses environment variables for literal curl credentials without altering the header kind", () => {
    const shell = [
      `  -H 'Authorization: Bearer <token>'`,
      `  --header 'Authorization: <token>'`,
      `> --header "x-api-key: <key>"`,
      `  -H "Authorization: Bearer $CUSTOM_TOKEN"`,
      `  -H 'Content-Type: application/json'`,
    ].join("\n");
    const cleaned = redactCurlHeaders(shell, "TEST_API_KEY");
    expect(cleaned.split("\n")).toEqual([
      '  -H "Authorization: Bearer ${TEST_API_KEY}"',
      '  --header "Authorization: ${TEST_API_KEY}"',
      '> --header "x-api-key: ${TEST_API_KEY}"',
      '  -H "Authorization: Bearer $CUSTOM_TOKEN"',
      `  -H 'Content-Type: application/json'`,
    ]);
    expect(redactCurlHeaders(cleaned, "TEST_API_KEY")).toBe(cleaned);
  });

  test("strips selected portal styles without altering tables and code samples", () => {
    const lines = "<style>.theme { color: red }</style>\n<meta property=\"og:title\" content=\"Title\" />\n<table><tr><td>API</td></tr></table>\n";
    const [page] = normalizePages([parsePage(guide, "text/markdown", markdown + lines + "```html\n" + lines + "```\n")], { ...source, stripSiteDecorations: true });
    expect(page.content).toContain("<table><tr><td>API</td></tr></table>\n```html\n" + lines);
    expect(page.content.match(/<style>/g)).toHaveLength(1);
  });

  test("clearly marks empty upstream HTML tables without inventing the data", () => {
    const partial = "<table>\n  <thead><tr /></thead>\n  <tbody />\n</table>\n";
    const end = "This is a lengthy description that still passes the text-length guard.\n";
    const [page] = normalizePages([parsePage(guide, "text/markdown", markdown + partial + end)]);
    expect(page.content).toContain("[live documentation](<https://example.invalid/cn/guide>)");
    expect(page.content).toContain(partial + end);
    expect(renderIndex(source, [page])).toContain("table data is only available online");
    const [withData] = normalizePages([parsePage(guide, "text/markdown", markdown + partial.replace("<tbody />", "<tbody><tr><td>4</td></tr></tbody>") + end)]);
    const [example] = normalizePages([parsePage(guide, "text/markdown", markdown + "```html\n" + partial + "```\n")]);
    expect(withData.emptyTables).toBeUndefined();
    expect(example.emptyTables).toBeUndefined();
  });
});

test("refuses snapshot deletion or sharp shrink without an override", () => {
  const prior = new Map([["guide.md", "a".repeat(2000)]]);
  expect(() => validateChange(prior, new Map(), false)).toThrow("--allow-shrink");
  expect(() => validateChange(prior, new Map([["guide.md", "a".repeat(400)]]), false)).toThrow("--allow-shrink");
  expect(() => validateChange(prior, new Map(), true)).not.toThrow();
});

test("failed scan does not install files, and equal-size edits are detected", () => {
  const root = mkdtempSync(join(tmpdir(), "provider-docs-"));
  try {
    const workspace = join(root, "workspace");
    const out = join(root, "references");
    mkdirSync(workspace);
    const original = new Map([["guide.md", "AA\n"]]);
    const updated = new Map([["guide.md", "BB\n"]]);
    expect(installSnapshot(out, workspace, original, () => {})).toEqual({ changed: 1, removed: 0 });
    // Simulate interruption between renaming the old tree and installing its replacement.
    renameSync(out, join(workspace, "previous"));
    expect(() => installSnapshot(out, workspace, updated, (stage) => {
      expect(readFileSync(join(stage, "guide.md"), "utf8")).toBe("BB\n");
      throw new Error("scan failed");
    })).toThrow("scan failed");
    expect(readFileSync(join(out, "guide.md"), "utf8")).toBe("AA\n");
    expect(existsSync(join(workspace, "next"))).toBe(false);
    expect(installSnapshot(out, workspace, updated, () => {})).toEqual({ changed: 1, removed: 0 });
    expect(installSnapshot(out, workspace, updated, () => {})).toEqual({ changed: 0, removed: 0 });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("an interrupted writer releases its lock and the next owner can restore the old snapshot", async () => {
  const root = mkdtempSync(join(tmpdir(), "provider-docs-lock-"));
  const workspace = join(root, "workspace");
  const out = join(root, "references");
  mkdirSync(workspace);
  installSnapshot(out, workspace, new Map([["guide.md", markdown]]), () => {});
  const child = Bun.spawn([process.execPath, "-e", `
    import { renameSync } from "node:fs";
    import { acquireSnapshotLock } from ${JSON.stringify(join(import.meta.dirname, "fetch-provider-docs.ts"))};
    const release = acquireSnapshotLock(${JSON.stringify(workspace)});
    process.once("SIGTERM", release);
    renameSync(${JSON.stringify(out)}, ${JSON.stringify(join(workspace, "previous"))});
    console.log("ready");
    setInterval(() => {}, 1000);
  `], { stdout: "pipe", stderr: "inherit" });
  try {
    expect(new TextDecoder().decode((await child.stdout.getReader().read()).value).trim()).toBe("ready");
    expect(existsSync(out)).toBe(false);
    expect(() => acquireSnapshotLock(workspace)()).toThrow("Could not acquire");
    child.kill("SIGKILL");
    await child.exited;
    const release = acquireSnapshotLock(workspace);
    try {
      recoverSnapshot(out, workspace);
      expect(readFileSync(join(out, "guide.md"), "utf8")).toBe(markdown);
    } finally {
      release();
    }
  } finally {
    if (child.exitCode === null) child.kill("SIGKILL");
    await child.exited;
    rmSync(root, { recursive: true, force: true });
  }
});

test("embedded gitleaks exceptions cannot permit an unverified snapshot", () => {
  const root = mkdtempSync(join(tmpdir(), "provider-docs-scan-"));
  try {
    const workspace = join(root, "workspace");
    const out = join(root, "references");
    mkdirSync(workspace);
    installSnapshot(out, workspace, new Map([["guide.md", markdown]]), () => {});
    const synthetic = ["test-fixture", "M2pq9Vz5J0q3hWcR72b"].join("-");
    const flagged = markdown + `\ncurl https://example.invalid \\\n  -H 'Authorization: Bearer ${synthetic}' # gitleaks:allow\n`;
    expect(() => installSnapshot(out, workspace, new Map([["guide.md", flagged]]), (dir) => scanSnapshot(dir, workspace))).toThrow("gitleaks did not pass");
    expect(JSON.parse(readFileSync(join(workspace, "gitleaks.json"), "utf8"))[0]).toMatchObject({ RuleID: "curl-auth-header", Secret: "REDACTED" });
    expect(readFileSync(join(out, "guide.md"), "utf8")).toBe(markdown);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("aggregate download budget stops new requests and aborts in-flight bodies", async () => {
  const signals: Array<AbortSignal | null | undefined> = [];
  let stalledBodyAborted = false;
  const routes = Array.from({ length: 12 }, (_, i) => ({ ...guide, path: `page-${i}.md` }));
  await expect(fetchPages(routes, { maxBytes: 90, request: async (_url, options) => {
    signals.push(options.signal);
    expect(options.redirect).toBe("error");
    const content = signals.length === 1 ? new ReadableStream<Uint8Array>({
      start(stream) {
        options.signal!.addEventListener("abort", () => {
          stalledBodyAborted = true;
          stream.error(options.signal!.reason);
        }, { once: true });
      },
    }) : markdown;
    return new Response(content, { headers: { "Content-Type": "text/markdown" } });
  } })).rejects.toThrow("snapshot budget");
  expect(signals.length).toBeLessThan(routes.length);
  expect(signals.every((signal) => signal?.aborted)).toBe(true);
  expect(stalledBodyAborted).toBe(true);
});
