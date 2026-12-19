import { describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { planOpenAiModelOverlay } from "./fetch-openai-docs.ts";
import {
  discoverOpenAiModels, fetchOpenAiModelCards, OPENAI_MODELS_INDEX_URL, type OpenAiModelTarget,
} from "./openai-model-discovery.ts";

const BASE = "https://developers.openai.com/api/docs/models/";
const PATH = "/api/docs/models/";
const TYPE = { "content-type": "text/markdown; charset=utf-8" };
const md = (content: string | Uint8Array<ArrayBuffer>, headers: Record<string, string> = TYPE) => new Response(content, { headers });
const index = (body: string) => `# All models\n\n## Some models\n\n${body}\n`;
const link = (slug: string) => `- [${slug}](${PATH}${slug}.md): Description.`;
const model = (slug: string, description = "Good model.") => `# Model ${slug}\n\n> ${description}\n\nModel ID: \`${slug}\`\nStatus: Deprecated\n\n## Model details\n\n- Text\n`;
const target = (slug: string): OpenAiModelTarget => ({ slug, url: `${BASE}${slug}`, markdownUrl: `${BASE}${slug}.md`, title: `Index ${slug}` });
const discovery = (content: string) => discoverOpenAiModels({ fetcher: async (url, init) => {
  expect(url).toBe(OPENAI_MODELS_INDEX_URL);
  expect(init.redirect).toBe("manual");
  return md(content);
} });

describe("OpenAI model index", () => {
  test("uses a variable target set, deduplicates in body order and parses real Markdown links", async () => {
    const first = await discovery(index(link("alpha")));
    expect(first).toEqual({ indexUrl: OPENAI_MODELS_INDEX_URL, indexBytes: Buffer.byteLength(index(link("alpha"))), targets: [{ ...target("alpha"), title: "alpha" }] });
    const second = await discovery(index([
      "[**Beta Pro**][Beta]", "", `[Repeat](${BASE}beta-2.1.md)`, "", `[Alpha](${BASE}alpha)`, "",
      `[Gamma](<${PATH}gpt-image-2.6-flare.md> "title")`, "", `[Beta]: ${PATH}beta-2.1.md`,
    ].join("\n")));
    expect(second.targets).toEqual([
      { ...target("beta-2.1"), title: "Beta Pro" }, { ...target("alpha"), title: "Alpha" },
      { ...target("gpt-image-2.6-flare"), title: "Gamma" },
    ]);
  });

  test("rejects non-body links, nav, URLs with ambiguous encodings and invalid paths", async () => {
    const hrefs = [
      `${PATH}all.md`, `${PATH}compare`, `${PATH}tab.md`, `${PATH}index.md`, `${PATH}list`, `${PATH}overview.md`,
      "/api/docs/models.md", "/api/docs/models", `${PATH}valid.md#foo`, `${PATH}valid?tab=x`, `${PATH}valid.md?`,
      `${PATH}valid.md#`, "#valid", "valid.md", `${PATH}valid/`, `${PATH}valid/other`, `${PATH}foo/../valid.md`,
      `${PATH}../models/valid`, `${PATH}./valid`, `${PATH}a..b`, `${PATH}.valid`, `${PATH}valid-`,
      `${PATH}valid%2f`, `${PATH}%76alid.md`, `${PATH}%2576alid.md`, `${PATH}v&#97;lid.md`, `${PATH}valid\\.md`,
      `${PATH}valid.md.md`, `${PATH}UPPER.md`, `${PATH}a_b.md`, `${PATH}a:b.md`, `${PATH}${"a".repeat(129)}.md`,
      `https://other.example${PATH}external.md`, `//developers.openai.com${PATH}protocol.md`,
      `http://developers.openai.com${PATH}plain.md`, `https://developers.openai.com:443${PATH}port.md`,
      `https://developers.openai.com@example.com${PATH}user-info.md`, `https://developers.openai.com.evil.example${PATH}suffix.md`,
    ];
    const fixtures = [
      ...hrefs.map(href => `- [Not a model](${href})`), "", "```md", link("fenced"), "```", "",
      "~~~", link("tilde-fenced"), "~~~", "", `    ${link("indented")}`, "", `> ${link("quote")}`, "",
      `<!-- ${link("commented")} -->`, "", `<a href="${PATH}raw-html.md">raw</a>`, "",
      `![Image](${PATH}image.md)`, "", `\`${link("inline-code")}\``, "", `\\[escaped](${PATH}escaped.md)`, "",
      `<${BASE}autolink.md>`, "", `[unused]: ${PATH}unused-reference.md`, "", link("survivor"),
    ];
    expect((await discovery(index(fixtures.join("\n")))).targets.map(t => t.slug)).toEqual(["survivor"]);
  });

  test("does not treat an empty, HTML, spoofed, redirected or oversized index as a snapshot", async () => {
    await expect(discovery(index("Nothing yet."))).rejects.toThrow("no canonical Markdown detail links");
    await expect(discovery("<html>Not found</html>")).rejects.toThrow("Markdown heading");
    await expect(discovery(`    # All models\n\n${link("alpha")}`)).rejects.toThrow("Markdown heading");
    await expect(discovery(index(Array.from({ length: 513 }, (_, i) => link(`model-${i}`)).join("\n")))).rejects.toThrow("512 unique targets");
    await expect(discovery(index(" ".repeat(256 * 1024) + link("alpha")))).rejects.toThrow("response-byte-limit");
    await expect(discoverOpenAiModels({ fetcher: async () => Response.redirect("https://example.com", 302) })).rejects.toThrow("redirect (302)");
  });
});

describe("OpenAI model cards", () => {
  test("verifies exact primary IDs, fingerprints native Markdown and preserves per-link failures", async () => {
    const targets = ["valid", "mismatch", "related", "quoted", "fenced", "weak", "list-id", "ambiguous", "copy-with-html", "wrong-type", "bad-utf8", "missing", "redirected", "moved", "unexpected-304", "network-down"].map(target);
    const calls: string[] = [];
    const report = await fetchOpenAiModelCards(targets, { fetcher: async (url, init) => {
      expect(init.redirect).toEqual("manual");
      expect(init.headers).toMatchObject({ Accept: "text/markdown" });
      calls.push(url);
      const slug = url.slice(BASE.length, -3);
      switch (slug) {
        case "mismatch": return md(model("mismatch-extra"));
        case "related": return md(model("other") + "\nModel ID: `related`\n");
        case "quoted": return md(`# Quoted\n\n> Model ID: \`quoted\`\n\n## Model details\n\n- Text\n`);
        case "fenced": return md(`# Fenced\n\n\`\`\`md\nModel ID: \`fenced\`\n\`\`\`\n\n## Model details\n\n- Text\n`);
        case "weak": return md("# Weak\n\nModel ID: `weak`\n");
        case "list-id": return md(`# List ID\n\n- Model ID: \`list-id\`\n\n## Model details\n\n- Text\n`);
        case "ambiguous": return md(model(slug).replace("Status: Deprecated", "Model ID: `other`"));
        case "copy-with-html": return md(`<html>\n\n${model(slug)}\n</html>`);
        case "wrong-type": return md(model(slug), { "content-type": "text/html" });
        case "bad-utf8": return md(Uint8Array.from([0xff, 0xff]));
        case "missing": return new Response("gone", { status: 404 });
        case "redirected": return Response.redirect("https://elsewhere.example/other", 302);
        case "moved": return Response.redirect(`${BASE}valid.md`, 307);
        case "unexpected-304": return new Response(null, { status: 304 });
        case "network-down": throw new Error("Network down");
        default: return md(model(slug));
      }
    } });
    expect(calls).toEqual(targets.map(t => t.markdownUrl));
    expect(report).toMatchObject({ discovered: targets.length, verified: 1, unconfirmed: targets.length - 1 });
    expect(report.results[0]).toEqual({
      ...target("valid"), title: "Model valid", state: "verified", content: model("valid"), bytes: Buffer.byteLength(model("valid")),
      contentFingerprint: `sha256:${createHash("sha256").update(model("valid")).digest("hex")}`,
    });
    const expected = ["invalid-card", "invalid-card", "invalid-card", "invalid-card", "invalid-card", "invalid-card", "invalid-card", "invalid-card",
      "not-markdown", "invalid-utf8", "http", "redirect", "redirect", "http", "network"];
    for (const [i, reason] of expected.entries()) expect(report.results[i + 1]).toMatchObject({ ...targets[i + 1], state: "unconfirmed", reason });
    expect(report.results.find(r => r.slug === "missing")).toMatchObject({ httpStatus: 404 });
  });

  test("fails closed before network access for forged targets and duplicate slugs", async () => {
    const fetcher = async () => { throw new Error("Should not fetch"); };
    for (const targets of [[{ ...target("valid"), markdownUrl: `${BASE}another.md` }], [target("../bad")], [target("valid"), target("valid")]]) {
      await expect(fetchOpenAiModelCards(targets, { fetcher })).rejects.toThrow("invalid or duplicate target");
    }
  });

  test("a caller mutating its input during a batch cannot alter validated fetch URLs", async () => {
    const targets = [target("first"), target("second")];
    const calls: string[] = [];
    const result = await fetchOpenAiModelCards(targets, { concurrency: 1, fetcher: async url => {
      calls.push(url);
      targets[1].markdownUrl = "https://elsewhere.example/second.md";
      return md(model(url.slice(BASE.length, -3)));
    } });
    expect(calls).toEqual([target("first").markdownUrl, target("second").markdownUrl]);
    expect(result.verified).toBe(2);
  });

  test("bounds declared and streamed response bytes and total bytes, including rejected content", async () => {
    const large = await fetchOpenAiModelCards(["declared", "streamed", "valid"].map(target), {
      responseBytes: 256, concurrency: 1, fetcher: async url => {
        if (url.endsWith("declared.md")) return md("x", { ...TYPE, "content-length": "270" });
        if (url.endsWith("streamed.md")) return md("x".repeat(270));
        return md(model("valid"));
      },
    });
    expect(large.results).toMatchObject([{ reason: "response-byte-limit" }, { reason: "response-byte-limit" }, { state: "verified" }]);
    expect(large.decodedBytes).toBe(270 + Buffer.byteLength(model("valid")));
    const calls: string[] = [];
    const total = await fetchOpenAiModelCards(["rejected", "overflowing", "unfetched"].map(target), {
      totalBytes: 120, concurrency: 1, fetcher: async url => { calls.push(url); return md("x".repeat(70)); },
    });
    expect(total.results).toMatchObject([{ reason: "invalid-card" }, { reason: "total-byte-limit" }, { reason: "total-byte-limit" }]);
    expect(total.decodedBytes).toBe(120);
    expect(calls).toEqual([target("rejected").markdownUrl, target("overflowing").markdownUrl]);
  });

  test("enforces concurrency, request timeout and stream cancellation at batch timeout", async () => {
    const slugs = ["a", "b", "c", "d", "e"];
    let active = 0, peak = 0;
    const parallel = await fetchOpenAiModelCards(slugs.map(target), { concurrency: 2, fetcher: async url => {
      peak = Math.max(peak, ++active);
      await Bun.sleep(5);
      active--;
      return md(model(url.slice(BASE.length, -3)));
    } });
    expect(peak).toBe(2);
    expect(parallel.results.map(r => r.slug)).toEqual(slugs);
    expect(parallel.verified).toBe(slugs.length);

    let requested = 0, cancelled = 0;
    const stalling = async () => {
      requested++;
      return new Response(new ReadableStream({ cancel: () => { cancelled++; } }), { headers: TYPE });
    };
    const timed = await fetchOpenAiModelCards(slugs.map(target), { batchMs: 30, concurrency: 2, fetcher: stalling });
    expect(requested).toBe(2);
    expect(cancelled).toBe(2);
    expect(timed.results.map(r => r.state === "unconfirmed" && r.reason)).toEqual(slugs.map(() => "timeout"));

    const perRequest = await fetchOpenAiModelCards([target("slow"), target("ok")], { requestMs: 30, concurrency: 1, fetcher: async url => (
      url.endsWith("slow.md") ? stalling() : md(model("ok"))
    ) });
    expect(perRequest.results).toMatchObject([{ reason: "timeout" }, { state: "verified" }]);
  });
});

describe("OpenAI model manifest overlay", () => {
  test("updates same-byte changes, preserves identical content and never drops failed or unlisted cards", async () => {
    const key = (slug: string) => `openai-docs/models/${slug}.md`;
    const original = model("updated", "Old text. 中文");
    const changed = model("updated", "New text. 中文");
    expect(Buffer.byteLength(original)).toBe(Buffer.byteLength(changed));
    const files: Record<string, string> = { updated: original, unchanged: model("unchanged"), failed: model("failed"), unlisted: model("unlisted") };
    const old = (slug: string) => ({
      url: target(slug).markdownUrl, skill: "openai-docs", size: files[slug].length, updatedAt: "then",
      contentFingerprint: `sha256:${createHash("sha256").update(files[slug]).digest("hex")}`,
    });
    const manifest = Object.fromEntries(Object.keys(files).map(slug => [key(slug), old(slug)]));
    manifest["openai-docs/models/all.md"] = old("updated");
    const report = await fetchOpenAiModelCards(["updated", "unchanged", "failed", "missing"].map(target), { fetcher: async url => {
      const slug = url.slice(BASE.length, -3);
      if (slug === "updated") return md(changed);
      if (slug === "unchanged") return md(files.unchanged);
      return new Response(null, { status: 404 });
    } });
    const planned = planOpenAiModelOverlay(manifest, report.results, slug => files[slug], "now");
    expect(planned.overlay[key("updated")]).toMatchObject({ updatedAt: "now", size: old("updated").size });
    expect(planned.overlay[key("updated")].contentFingerprint).not.toBe(old("updated").contentFingerprint);
    for (const slug of ["failed", "unchanged", "unlisted"]) expect(planned.overlay[key(slug)]).toEqual(old(slug));
    expect(Object.keys(planned.overlay).sort()).toEqual(["failed", "unchanged", "unlisted", "updated"].map(key));
    expect(planned.results).toMatchObject([{ storage: "updated" }, { storage: "unchanged" }, { storage: "retained" }, { storage: "missing" }]);
    expect(planned.notInIndex).toEqual([{ slug: "unlisted", markdownUrl: target("unlisted").markdownUrl, storage: "retained" }]);
    expect(files.updated).toBe(original);
    expect(files.failed).toBe(model("failed"));
  });
});
