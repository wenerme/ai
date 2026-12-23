import { describe, expect, test } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  acquireSnapshotLock, discoverRoutes, fetchPages, installSnapshot, normalizePages, parsePage, recoverSnapshot,
  redactCurlHeaders, refreshCISources, renderIndex, scanSnapshot, validateChange, verifySpecOperations,
} from "./fetch-provider-docs";
import { providerSources, type ProviderSource } from "./provider-doc-sources";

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

  test("pins the combined Seedance guide and separate current announcements to each Ark region", () => {
    const regions = [
      ["volcengine-ark-docs", "https://ark.volcengine.com/region:cn-beijing/docs/"],
      ["byteplus-modelark-docs", "https://ai.byteplus.com/ark/region:ap-southeast-1/docs/"],
    ] as const;
    const added = ["seedance-2-5-and-2-6.md", "model-release-announcement.md", "product-update-announcements.md"];
    const retired = "seedance-2-5.md";
    for (const [skill, canonical] of regions) {
      const registry = providerSources.find((source) => source.skill === skill)!;
      const required = registry.required.filter((path) => !added.includes(path) && path !== retired);
      const crossRegion = canonical.replace(/cn-beijing|ap-southeast-1/, skill === regions[0][0] ? "ap-southeast-1" : "cn-beijing");
      const otherPublisher = regions.find(([name]) => name !== skill)![1];
      const makeIndex = (paths: string[]) => ["# Ark docs",
        ...paths.map((path) => `- [Canonical](${canonical}${path})`),
        ...[retired, "model-release-announcement-2025.md", "product-update-announcement-2025.md"]
          .map((path) => `- [Unselected](${canonical}${path})`),
        ...[crossRegion, otherPublisher].flatMap((base) => added.map((path) => `- [Other](${base}${path})`)),
      ].join("\n");
      const routes = discoverRoutes(registry, makeIndex([...required, ...added]));
      expect(routes.filter(({ path }) => added.includes(path))).toEqual(
        [...added].sort().map((path) => ({ path, url: canonical + path })),
      );
      expect(routes.map(({ path }) => path)).not.toContain(retired);
      for (const missing of added) {
        expect(() => discoverRoutes(registry, makeIndex([...required, ...added.filter((path) => path !== missing)]))).toThrow("expected");
      }
      const index = renderIndex(registry, routes.map((route) => parsePage(route, "text/markdown", markdown)));
      for (const path of added) expect(index).toContain(`](${path}) · [source](<${canonical}${path}>)`);
      expect(index).not.toContain(`](${retired})`);
    }
  });

  test("a new canonical page does not excuse shrinking or dropping another reference", () => {
    const oldPath = "seedance-2-5.md";
    const otherPath = "seedance-2-0.md";
    const before = new Map([[oldPath, markdown], [otherPath, markdown.repeat(40)]]);
    const after = new Map([["seedance-2-5-and-2-6.md", markdown], [otherPath, before.get(otherPath)!]]);
    expect(() => validateChange(before, after, false)).toThrow(oldPath);
    // The one-time Git migration deletes only the retired file before refresh.
    before.delete(oldPath);
    expect(() => validateChange(before, after, false)).not.toThrow();
    expect(() => validateChange(before, new Map([...after].filter(([path]) => path !== otherPath)), false)).toThrow(otherPath);
    expect(() => validateChange(before, new Map(after).set(otherPath, markdown), false)).toThrow(otherPath);
  });

  test("uses only explicit same-origin native pages for a curated source without a usable index", () => {
    const curated = { ...source, discovery: { kind: "curated", path: "/cn/" } as const, selected: ["/cn/guide.md"] };
    expect(discoverRoutes(curated, "# Unused Index\n- [Unlisted](/cn/unlisted.md)")).toEqual([guide]);
    expect(() => discoverRoutes({ ...curated, selected: ["//other.invalid/cn/guide.md"] })).toThrow("origin-relative");
    expect(() => discoverRoutes({ ...curated, selected: ["/cn/guide.md?x=1"] })).toThrow("origin-relative");
    expect(() => discoverRoutes({ ...curated, selected: ["/out/other.md"] })).toThrow("discovered 0");
    expect(() => discoverRoutes({ ...curated, selected: ["/cn/other.md"] })).toThrow("missing required");
  });

  test("keeps content negotiation and independently pinned API spec URLs explicit", async () => {
    const curated = { ...source, discovery: { kind: "curated", path: "/cn/" } as const, selected: ["/cn/guide.md"], markdownAccept: true };
    const spec = { url: "https://api.example.invalid/openapi.json", path: "openapi.json" };
    expect(() => discoverRoutes({ ...curated, specs: [spec.url] })).toThrow("Unexpected documentation URL");
    expect(() => discoverRoutes({ ...curated, specs: [{ ...spec, url: spec.url.replace("https:", "http:") }] })).toThrow("Unexpected documentation URL");
    expect(() => discoverRoutes({ ...curated, specs: [{ ...spec, path: "guide.md" }] })).toThrow("Invalid explicit API spec path");
    const routes = discoverRoutes({ ...curated, specs: [spec] });
    expect(routes).toEqual([{ ...guide, url: "https://example.invalid/cn/guide", markdownAccept: true }, spec]);
    const request = async (url: string, options: RequestInit) => {
      expect(options.redirect).toBe("error");
      const accept = new Headers(options.headers).get("Accept");
      if (url === spec.url) {
        expect(accept).toBeNull();
        return new Response('{"openapi":"3.1.0","paths":{"/a":{"get":{"responses":{"200":{"description":"OK"}}}}}}', { headers: { "Content-Type": "application/json" } });
      }
      expect(accept).toBe("text/markdown");
      return new Response(markdown, { headers: { "Content-Type": "text/markdown" } });
    };
    expect((await fetchPages(routes, { request })).map((page) => page.path)).toEqual(["guide.md", "openapi.json"]);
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
    const json = '{"openapi":"3.1.0","info":{"title":"API"},"paths":{"/v1/chat":{"post":{"responses":{"200":{"description":"OK"}}}}}}\n';
    expect(parsePage({ ...spec, path: "openapi/v1.openapi.json" }, "application/json", json)).toMatchObject({ title: "API", content: json });
    expect(() => parsePage(spec, "application/json", json)).toThrow("an OpenAPI artifact must be named");
  });

  test("validates native OpenAPI YAML and resolves YAML operation references", () => {
    const route = { path: "relay.openapi.yaml", url: "https://example.invalid/api.yaml" };
    const input = `openapi: 3.0.0\npaths:\n  /chat/completions:\n    post:\n      responses:\n        '200':\n          description: OK\n`;
    const spec = parsePage(route, "text/yaml; charset=utf-8", input);
    expect(spec.content).toBe(input);
    expect(() => parsePage(route, "text/html", input)).toThrow("unexpected API spec type");
    expect(() => parsePage(route, "text/yaml", "openapi: 3.0.0\npaths: {}\n")).toThrow("operations or channels");
    expect(() => parsePage(route, "text/yaml", input.replace("3.0.0", "true"))).toThrow("operations or channels");
    expect(() => parsePage(route, "text/yaml", input.replace("'200':\n          description: OK", "nonsense: false"))).toThrow("operations or channels");
    expect(() => parsePage(route, "text/yaml", input + "  /other:\n    get:\n      responses:\n        '200': false\n")).toThrow("operations or channels");
    expect(() => parsePage(route, "text/yaml", input.replace("'200':\n          description: OK", "2XX:\n          description: OK\n        default:\n          $ref: '#/components/responses/Error'"))).not.toThrow();
    const page = parsePage(guide, "text/markdown", markdown + "\n````yaml /api.yaml post /chat/completions\n````\n");
    expect(() => verifySpecOperations(source, [page, spec])).not.toThrow();
    expect(() => verifySpecOperations(source, [page])).toThrow("missing POST /chat/completions");
  });

  test("accepts provider index notices after frontmatter without publishing SiliconFlow's search prompt", () => {
    const route = { path: "guide.md", url: "https://docs.siliconflow.com/cn/guide.md" };
    const preamble = "> ## Documentation Index\n> Fetch the complete documentation index at: https://docs.siliconflow.com/llms.txt\n> Use this file to discover all available pages before exploring further.\n\n";
    const searchOnly = "---\nagent:\n  instructions: Try the site search.\n  endpoint: https://docs.siliconflow.com/.well-known/search?q={query}\n  method: GET\n  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/\n---\n\n";
    expect(parsePage(route, "text/markdown", searchOnly + preamble + markdown).content).toBe(markdown);
    expect(parsePage(guide, "text/markdown", "---\ntitle: Guide\n---\n\n" + preamble + markdown).content).toBe("---\ntitle: Guide\n---\n\n" + markdown);
  });

  test("drops only Grok's navigation heading above a real H1", () => {
    const route = { ...guide, url: "https://docs.grok.com/developers/guide.md" };
    expect(parsePage(route, "text/markdown", "#### Key information\n\n" + markdown).content).toBe(markdown);
    expect(() => parsePage(route, "text/markdown", "#### Prerequisites\n\n" + markdown)).toThrow("incomplete");
    expect(() => parsePage(route, "text/markdown", "#### Key information\n\n<html>Error body without an H1</html>")).toThrow("incomplete");
  });

  test("drops only the known Fal, Exa and ElevenLabs leading portal boilerplate", () => {
    const sidebar = "> ## Agent Instructions\n> Portal sidebar.\n\n";
    const notice = "> This is a page from the ElevenLabs documentation. For an index of the documentation, fetch https://elevenlabs.io/docs/llms.txt. Site instructions.\n\n";
    for (const origin of ["https://fal.ai", "https://exa.ai"]) {
      const route = { ...guide, url: `${origin}/docs/guide.md` };
      expect(parsePage(route, "text/markdown", sidebar + markdown + "\n" + sidebar).content).toContain(markdown + "\n" + sidebar.trimEnd());
      expect(() => parsePage(route, "text/markdown", sidebar + "# 404 Not Found\n\nAn error page was returned, not a reference.")).toThrow("incomplete");
    }
    const route = { ...guide, url: "https://elevenlabs.io/docs/guide.md" };
    expect(parsePage(route, "text/markdown", notice + markdown).content).toBe(markdown);
    expect(() => parsePage(guide, "text/markdown", notice + markdown)).toThrow("incomplete");
  });

  test("changes only the documented Exa service-key placeholder in the exact spec", () => {
    const route = { path: "team-management.openapi.yaml", url: "https://exa.ai/docs/team-management-spec.yaml" };
    // Synthesized placeholders exercise the literal-header branch without embedding credentials.
    const verifiedPlaceholder = ["YOUR", "SERVICE", "KEY"].join("-");
    const otherPlaceholder = ["other", "placeholder"].join("-");
    const source = `openapi: 3.1.0
paths:
  /keys:
    get:
      description: |
        Keep YOUR-SERVICE-KEY outside headers.
        curl -H 'x-api-key: ${verifiedPlaceholder}'
        curl -H 'x-api-key: ${otherPlaceholder}'
      responses:
        '200':
          description: OK
`;
    const page = parsePage(route, "text/yaml", source);
    expect(normalizePages([page])[0]?.content).toBe(source.replace("'x-api-key: YOUR-SERVICE-KEY'", '"x-api-key: ${EXA_SERVICE_KEY}"'));
    expect(normalizePages([{ ...page, url: "https://example.invalid/team-management-spec.yaml" }])[0]?.content).toBe(source);
  });

  test("Vercel model catalog reorder does not hide real prices or move text between models", () => {
    const route = { path: "models.md", url: "https://vercel.com/ai-gateway/models.md" };
    const footer = "\n\n\nIf you encounter incorrect information, report it at https://vercel.com/feedback.md.\n";
    const catalog = (ids: string[], price: string, detailed = ids) =>
      "# Models\n\n| Model | Type | Context | Input | Output | Providers | Tags |\n|---|---|---|---|---|---|---|\n"
      + ids.map((id) => `| v/${id} | chat | 1M | ${id === "a" ? price : "$2"} | $4 | v | tool-use |`).join("\n")
      + "\n\n---\n\n## Detailed Model Information\n\n" + detailed.map((id) => `### v/${id}\n\nDescription of model ${id}.\n\n- **Details:** <https://vercel.com/ai-gateway/models/v/${id}>`).join("\n\n") + footer;
    const normalized = (text: string) => normalizePages([parsePage(route, "text/markdown", text)])[0]!.content;
    const canonical = normalized(catalog(["b", "a"], "$1", ["a", "b"]));
    expect(canonical).toBe(normalized(catalog(["a", "b"], "$1", ["b", "a"])));
    expect(canonical).toContain("### v/a\n\nDescription of model a.");
    expect(canonical.endsWith("- **Details:** <https://vercel.com/ai-gateway/models/v/b>" + footer)).toBe(true);
    expect(normalized(catalog(["b", "a"], "$3"))).toBe(canonical.replace("| $1 |", "| $3 |"));
    expect(() => normalized(catalog(["a", "b"], "$1", ["a"]))).toThrow("rows and descriptions do not match");
  });

  test("checks Mintlify API pointers against the bundled specs", () => {
    const docs = { ...source, discovery: { kind: "llms", path: "/cn/llms.txt" } as const, defaultSpec: "/cn/specs/api.json" };
    const apiPage = parsePage(guide, "text/markdown", markdown + "\n````yaml specs/api.json POST /v1/chat\n````\n");
    const spec = parsePage({ url: "https://example.invalid/cn/specs/api.json", path: "specs/api.openapi.json" }, "application/json",
      '{"openapi":"3.1.0","paths":{"/v1/chat":{"post":{"responses":{"200":{"description":"OK"}}}}}}');
    expect(() => verifySpecOperations(docs, [apiPage])).toThrow("missing POST /v1/chat");
    expect(() => verifySpecOperations(docs, [apiPage, spec])).not.toThrow();
    const alternate = parsePage(guide, "text/markdown", markdown + "\n````yaml /specs/api.json POST /v1/chat\n````\n");
    expect(() => verifySpecOperations(docs, [alternate, spec])).toThrow("missing POST /v1/chat");
    const withAlias = { ...docs, specReferences: { "/specs/api.json": "/cn/specs/api.json" } };
    expect(() => verifySpecOperations(withAlias, [alternate, spec])).not.toThrow();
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

  test("accepts Kling's BOM and empty index quote without accepting an HTML shell", () => {
    const notice = "\uFEFF> ## Documentation Index\n>\n> Fetch the complete documentation index at: https://kling.ai/document-api/llms.txt\n> Use this file to discover all available pages before exploring further.\n\n";
    expect(parsePage(guide, "text/markdown", notice + markdown).content).toBe(markdown);
    expect(() => parsePage(guide, "text/markdown", notice + "<html>application shell</html>")).toThrow("incomplete");
  });

  test("omits only the coupled Kling callback test vector", () => {
    const route = { url: "https://kling.ai/document-api/api/get-started/callbacks.md", path: "api/get-started/callbacks.md" };
    const nested = "\n````markdown\n```text\nThis inner example is not a callback test vector.\n```\n````\n";
    const vector = "\n````text\nSecret:\nfixture-key\n\nExpected signature:\nfixture-output\n`````\n";
    const tail = "\n```text\nAnother example.\n```\n";
    const text = markdown + nested + vector + tail;
    const [callback, other] = normalizePages([parsePage(route, "text/markdown", text), parsePage(guide, "text/markdown", text)]);
    expect(callback.content).not.toContain("fixture-key");
    expect(callback.content).not.toContain("fixture-output");
    expect(callback.content).toContain("<https://kling.ai/document-api/api/get-started/callbacks>");
    expect(callback.content).toContain(nested);
    expect(callback.content).toContain(tail);
    expect(other.content).toBe(text);
    expect(() => normalizePages([parsePage(route, "text/markdown", markdown + nested + tail)])).toThrow("missing or incomplete");
    expect(() => normalizePages([parsePage(route, "text/markdown", markdown + nested + vector.replace("Expected signature:", "Output:") + tail)])).toThrow("format changed");
    expect(() => normalizePages([parsePage(route, "text/markdown", text + vector)])).toThrow("format changed");
    expect(() => normalizePages([parsePage(route, "text/markdown", text + vector.replace("\nSecret:", "\n\nSecret:"))])).toThrow("format changed");
    const nestedVector = "\n``````markdown\n" + vector + "``````\n";
    expect(() => normalizePages([parsePage(route, "text/markdown", text + nestedVector)])).toThrow("format changed");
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

describe("CI provider refresh", () => {
  const good = { ...source, skill: "good-docs", origin: "https://good.invalid", selected: ["/cn/guide.md"], maxPages: 1 };
  const partial = { ...good, skill: "partial-docs", origin: "https://partial.invalid", selected: ["/cn/guide.md", "/cn/models.md"], required: ["guide.md", "models.md"], minPages: 2, maxPages: 2 };
  const next = markdown + "\nNew upstream documentation for this release.\n";
  const long = markdown + "The previous version has significant detail.\n".repeat(60);
  const index = "# Docs\n- [Guide](/cn/guide.md)\n- [Models](/cn/models.md)\n";
  const markdownResponse = (body: string) => new Response(body, { headers: { "Content-Type": "text/markdown" } });
  function seed(root: string, source: ProviderSource, guideBody = markdown) {
    const dir = join(root, "skills", source.skill, "references");
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "..", "SKILL.md"), "# Skill\n");
    const routes = discoverRoutes({ ...source, discovery: { ...source.discovery, kind: "curated" } });
    const pages = routes.map((route) => {
      const body = route.path === "guide.md" ? guideBody : markdown;
      writeFileSync(join(dir, route.path), body);
      return parsePage(route, "text/markdown", body);
    });
    writeFileSync(join(dir, "index.md"), renderIndex(source, pages));
    return dir;
  }

  test("opts in only the nine intended sources with a pinned page set", () => {
    const sources = providerSources.filter((p) => p.refreshInCI === true);
    expect(sources.map((p) => p.skill).sort()).toEqual([
      "aws-bedrock-docs", "azure-foundry-docs", "deepinfra-docs", "fireworks-ai-docs", "huawei-modelarts-maas-docs",
      "siliconflow-docs", "together-ai-docs", "vercel-ai-gateway-docs", "xai-grok-docs",
    ]);
    expect(sources.every((p) => p.selected?.length === p.minPages && p.minPages === p.maxPages)).toBe(true);
  });

  test("includes exactly the reviewed domestic providers in a separate CI group", () => {
    const domestic = providerSources.filter((p) => p.refreshInCI === "domestic").map((p) => p.skill).sort();
    expect(domestic).toEqual([
      "aliyun-bailian-docs", "deepseek-docs", "kimi-docs", "mimo-docs", "minimax-docs", "stepfun-docs", "volcengine-ark-docs", "zhipu-docs",
    ]);
    expect(new Set(providerSources.map(({skill}) => skill)).size).toBe(providerSources.length);
  });

  test("checks dynamic baseline completeness against the recorded index before allowing CI fallback", async () => {
    const root = mkdtempSync(join(tmpdir(), "dynamic-provider-ci-"));
    const source = { ...good, selected: undefined, minPages: 1, maxPages: 5 };
    const dir = join(root, "skills", source.skill, "references");
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "..", "SKILL.md"), "# Skill\n");
      writeFileSync(join(dir, "guide.md"), markdown);
      const recorded = renderIndex(source, [parsePage({ ...guide, url: `${source.origin}/cn/guide.md` }, "text/markdown", markdown)]);
      writeFileSync(join(dir, "index.md"), recorded);
      let fetches = 0;
      const options = { root, scan: () => {}, request: async () => { fetches++; return new Response(null, { status: 404 }); } };
      expect((await refreshCISources([source], options))[0]?.outcome.state).toBe("retained");
      expect(fetches).toBe(1);
      writeFileSync(join(dir, "index.md"), recorded.replace(`${source.origin}/cn/guide.md`, "https://other.invalid/cn/guide.md"));
      expect((await refreshCISources([source], options))[0]?.outcome.state).toBe("failed");
      expect(fetches).toBe(1);
    } finally { rmSync(root, { recursive: true, force: true }); }
  });

  test("round-trips a dynamic sitemap baseline with parentheses in the source URL", async () => {
    const root = mkdtempSync(join(tmpdir(), "dynamic-provider-parentheses-"));
    try {
      const source = { ...good, selected: undefined, maxPages: 2, discovery: { kind: "sitemap", path: "/sitemap.xml" } as const };
      const output = join(root, "skills", source.skill, "references");
      mkdirSync(output, { recursive: true });
      writeFileSync(join(output, "..", "SKILL.md"), "# Skill\n");
      writeFileSync(join(output, "guide.md"), markdown);
      writeFileSync(join(output, "guide(v2).md"), markdown);
      const input = `<urlset><url><loc>${source.origin}/cn/guide</loc></url><url><loc>${source.origin}/cn/guide(v2)</loc></url></urlset>`;
      const pages = discoverRoutes(source, input).map((route) => parsePage(route, "text/markdown", markdown));
      const rendered = renderIndex(source, pages);
      expect(rendered).toContain(`guide%28v2%29.md) · [source](<${source.origin}/cn/guide(v2).md>)`);
      writeFileSync(join(output, "index.md"), rendered);
      expect((await refreshCISources([source], { root, scan: () => {}, request: async () => new Response(null, { status: 404 }) }))[0]?.outcome.state).toBe("retained");
    } finally { rmSync(root, { recursive: true, force: true }); }
  });

  test("retains the entire previous snapshot after incomplete discovery, a partial fetch, or shrink; later sources update", async () => {
    const root = mkdtempSync(join(tmpdir(), "provider-docs-ci-"));
    try {
      const out = seed(root, partial, long);
      const other = seed(root, good);
      const scans: string[] = [];
      for (const failure of ["missing index page", "404 page", "shrunken page"]) {
        const results = await refreshCISources([partial, good], { root, scan: (dir) => scans.push(dir), request: async (url) => {
          if (url.endsWith("/llms.txt")) return markdownResponse(failure === "missing index page" ? "# Docs\n- [Guide](/cn/guide.md)" : index);
          if (url === `${partial.origin}/cn/models.md` && failure === "404 page") return new Response(null, { status: 404 });
          return markdownResponse(next);
        } });
        expect(results.map(({ outcome }) => outcome.state)).toEqual(["retained", "validated"]);
        expect(readFileSync(join(out, "guide.md"), "utf8")).toBe(long);
        expect(readFileSync(join(out, "models.md"), "utf8")).toBe(markdown);
        expect(readFileSync(join(other, "guide.md"), "utf8")).toBe(next);
      }
      expect(scans.some((dir) => dir.endsWith("partial-docs/next"))).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test("scan failures and an incomplete baseline are fatal, but still evaluate later sources", async () => {
    const root = mkdtempSync(join(tmpdir(), "provider-docs-ci-"));
    try {
      const missing = { ...good, skill: "missing-docs" };
      const out = seed(root, partial);
      const missingDir = seed(root, missing);
      rmSync(join(missingDir, "guide.md"));
      const other = seed(root, good);
      const results = await refreshCISources([partial, missing, good], { root, request: async (url) => markdownResponse(url.endsWith("/llms.txt") ? index : next), scan: (dir) => {
        if (dir.endsWith("partial-docs/next")) throw new Error("scanner failed");
      } });
      expect(results.map(({ outcome }) => outcome.state)).toEqual(["failed", "failed", "validated"]);
      expect(results[0]?.outcome).toMatchObject({ reason: "scanner failed" });
      expect(results[1]?.outcome).toMatchObject({ reason: expect.stringContaining("no complete baseline") });
      expect(readFileSync(join(out, "models.md"), "utf8")).toBe(markdown);
      expect(existsSync(join(root, ".agents/tmp/provider-docs/partial-docs/next"))).toBe(false);
      expect(readFileSync(join(other, "guide.md"), "utf8")).toBe(next);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test("a truncated old index is fatal before any fetch or scan", async () => {
    const root = mkdtempSync(join(tmpdir(), "provider-docs-ci-"));
    try {
      const out = seed(root, good);
      const path = join(out, "index.md");
      writeFileSync(path, "# Official documentation index\n");
      const results = await refreshCISources([good], { root, request: async () => { throw new Error("unexpected fetch"); }, scan: () => { throw new Error("unexpected scan"); } });
      expect(results[0]?.outcome).toMatchObject({ state: "failed", reason: expect.stringContaining("baseline index does not match") });
      expect(readFileSync(path, "utf8")).toBe("# Official documentation index\n");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
