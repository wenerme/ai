import { describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { collectOfficialFeed, fetchBoundedOfficialText, OfficialFetchError, type OfficialFeedSource } from "./official-feeds";
import { officialFeedSources } from "./official-feed-sources";

const start = "https://publisher.com/blog/feed.xml";
const source: OfficialFeedSource = { id: "test", publisher: "Publisher, Inc.", url: start };
const rssType = "application/rss+xml";
const atomType = "application/atom+xml";
const rss = (...items: string[]) => `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"
  xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:a="http://www.w3.org/2005/Atom" xmlns:x="https://spoof.com/ns"><channel>${items.join("\n")}</channel></rss>`;
const item = (fields: string) => `<item>${fields}</item>`;
const one = item("<title>One</title><link>/article</link>");
const text = (body: BodyInit | null, type = rssType, headers?: Record<string, string>) => new Response(body, {
  headers: { "Content-Type": type, ...headers },
});
const xml = (body: string, type = rssType) => ({ fetch: async () => text(body, type) });
const atom = (...entries: string[]) => `<a:feed xmlns:a="http://www.w3.org/2005/Atom" xmlns:x="https://spoof.com/ns">${entries.map((fields) => `<a:entry>${fields}</a:entry>`).join("")}</a:feed>`;
const sha256 = (input: string) => createHash("sha256").update(input).digest("hex");

describe("official feed metadata", () => {
  test("real RSS namespaces, CDATA, predefined/numeric entities, RSS dates, and community authors", async () => {
    const feed = rss(item(`<title><![CDATA[Reasoning]]> &amp; agents &#x1F916;</title>
      <link>/blog/community?model=v2&amp;utm_SOURCE=feed&amp;authorship=community&amp;fbclid=foo#details</link>
      <pubDate>Fri, 18 Dec 2026 05:00:13 -0500</pubDate><a:updated>2026-12-19T01:23:45.123+08:00</a:updated>
      <x:creator>Not the author</x:creator><author>team@example.org (Community Contributor)</author>
      <dc:creator>Community Contributor</dc:creator><dc:creator><![CDATA[R&D Lab]]></dc:creator>
      <category>Community</category><description><![CDATA[<p>Private to the parser</p>]]></description>
      <content:encoded><![CDATA[<img src="https://untrusted.com/image.png">]]></content:encoded>`),
    item(`<title>Unknown author</title><link>/unknown</link><author>unattributed@example.org</author>
      <x:updated>2026-12-18T08:00:00Z</x:updated><pubDate>2026-99-18T10:00:00Z</pubDate>`));
    const result = await collectOfficialFeed(source, xml(feed));
    expect(result).toMatchObject({ feedUrl: start, mediaType: rssType, kind: "rss2", stats: { seen: 2, invalid: 0, filtered: 0, duplicates: 0, conflicts: 0 } });
    expect(result.entries[0]).toMatchObject({
      title: "Reasoning & agents 🤖", url: "https://publisher.com/blog/community?model=v2&authorship=community",
      authors: ["Community Contributor", "R&D Lab"], categories: ["Community"],
      publishedAt: "2026-12-18T10:00:13.000Z", updatedAt: "2026-12-18T17:23:45.123Z",
    });
    expect(result.entries[1]).toMatchObject({ authors: [], publishedAt: null, updatedAt: null });
    expect(result.entries.every((entry) => /^[0-9a-f]{64}$/.test(entry.fingerprint))).toBe(true);
    const serialized = JSON.stringify(result);
    for (const value of ["Private to the parser", "untrusted.com/image.png", "Publisher, Inc.", "example.org", "Not the author"]) expect(serialized).not.toContain(value);
  });

  test("prefixed Atom, inherited xml:base, entry author only, allowed anchors, and HTML title", async () => {
    const feed = `<a:feed xmlns:a="http://www.w3.org/2005/Atom" xml:base="https://docs.publisher.com/releases/">
      <a:author><a:name>Feed publisher</a:name></a:author>
      <a:entry xml:base="v1/"><a:title type="html"><![CDATA[A &amp; <b>B</b> <script>hidden</script> <i>&#x3A9;</i>]]></a:title>
        <a:published>2026-12-17T23:59:59-08:00</a:published><a:updated>2026-12-18T10:01:00</a:updated>
        <a:category term="GA"/><a:link rel="alternate" type="application/json" href="bad"/>
        <a:link rel="enclosure" href="audio"/><a:link rel="alternate" xml:base="../" href="notes#December_18_2026"/>
        <a:content src="https://external.com/content"/></a:entry>
      <a:entry><a:title>v2</a:title><a:author><a:name>External contributor</a:name></a:author>
        <a:link href="notes#December_17_2026"/><a:updated>2026-12-17T00:00:00Z</a:updated></a:entry>
    </a:feed>`;
    const input = { ...source, allowedOrigins: ["https://docs.publisher.com"], preserveFragment: /^December_\d{1,2}_2026$/ };
    const result = await collectOfficialFeed(input, xml(feed, atomType));
    expect(result.kind).toBe("atom");
    expect(result.entries).toMatchObject([
      { title: "A & B Ω", url: "https://docs.publisher.com/releases/notes#December_18_2026", authors: [], categories: ["GA"], publishedAt: "2026-12-18T07:59:59.000Z", updatedAt: null },
      { title: "v2", url: "https://docs.publisher.com/releases/notes#December_17_2026", authors: ["External contributor"], publishedAt: null, updatedAt: "2026-12-17T00:00:00.000Z" },
    ]);
    expect((await collectOfficialFeed({ ...input, preserveFragment: undefined }, xml(feed, atomType))).stats.conflicts).toBe(1);
  });

  test("off-origin, bogus namespace, credentials, and IP links cannot expand scope", async () => {
    const feed = rss(one, ...[
      "//publisher.com.external.com/article", "https://external.com/article", "https://claimed.publisher.com/article",
      "https://publisher.com@external.com/article", "https://publisher.com:8443/article", "https://127.1/article",
      "https://2130706433/article", "https://[::1]/article", "//localhost/article", "http://publisher.com/article",
    ].map((url) => item(`<title>Wrong</title><link>${url}</link>`)),
    item(`<title>Spoof</title><x:link>/article</x:link><guid isPermaLink="false">/bad</guid>`),
    item(`<title>Explicit</title><link>https://docs.publisher.com/ok</link>`));
    const result = await collectOfficialFeed({ ...source, allowedOrigins: ["https://docs.publisher.com"] }, xml(feed));
    expect(result.entries.map(({ url }) => url)).toEqual(["https://publisher.com/article", "https://docs.publisher.com/ok"]);
    expect(result.stats.invalid).toBe(11);
  });

  test("canonical URL keeps non-tracking parameter values and order verbatim", async () => {
    const feed = rss(item(`<title>GUID fallback</title><guid>https://publisher.com/article?q=a%20b&amp;%75tm_medium=rss&amp;q=c+d&amp;sig=%2f#top</guid>`));
    const result = await collectOfficialFeed(source, xml(feed));
    expect(result.entries[0]!.url).toBe("https://publisher.com/article?q=a%20b&q=c+d&sig=%2f");
  });

  test("two native Atom IDs with different dates can share one canonical link", async () => {
    const result = await collectOfficialFeed(source, xml(atom(
      `<a:id> tag:news.example,2026:版本 A </a:id><a:title>Release A</a:title><a:link href="/releases#new"/><a:updated>2026-12-18T03:00:00Z</a:updated>`,
      `<a:id><![CDATA[https://external.com/may-look-like-a-url]]></a:id><a:title>Release B</a:title><a:link href="/releases#old"/><a:updated>2026-12-17T03:00:00Z</a:updated>`,
    ), atomType));
    expect(result.entries).toMatchObject([
      { key: `id:${sha256("tag:news.example,2026:版本 A")}`, url: "https://publisher.com/releases", updatedAt: "2026-12-18T03:00:00.000Z" },
      { key: `id:${sha256("https://external.com/may-look-like-a-url")}`, url: "https://publisher.com/releases", updatedAt: "2026-12-17T03:00:00.000Z" },
    ]);
    expect(result.stats).toMatchObject({ duplicates: 0, conflicts: 0 });
    expect(JSON.stringify(result)).not.toContain("external.com");
  });

  test("Atom permalink changes preserve key, but the exact legacy fingerprint preimage still uses the URL", async () => {
    const fields = (link: string, updated: string) => `<a:title>Release</a:title><a:link href="${link}"/><a:updated>${updated}</a:updated>`;
    const id = "<a:id>urn:example:release</a:id>";
    const old = fields("/before", "2026-12-18T03:00:00Z");
    const moved = fields("/after", "2026-12-18T04:00:00Z");
    const read = (...rows: string[]) => collectOfficialFeed(source, xml(atom(...rows), atomType));
    const [before] = (await read(id + old)).entries;
    const [movedOnly] = (await read(id + fields("/after", "2026-12-18T03:00:00Z"))).entries;
    expect(movedOnly!.key).toBe(before!.key);
    expect(movedOnly!.fingerprint).not.toBe(before!.fingerprint);
    const legacyFingerprint = sha256(JSON.stringify([before!.url, "Release", [], null, "2026-12-18T03:00:00.000Z", [], sha256("")]));
    expect(before!.fingerprint).toBe(legacyFingerprint);
    expect((await read(old)).entries[0]!.fingerprint).toBe(legacyFingerprint);
    expect((await read("<a:id>opaque-different-id</a:id>" + old)).entries[0]!.fingerprint).toBe(legacyFingerprint);
    const batch = await read(id + old, id + moved);
    expect(batch.entries).toMatchObject([{ key: before!.key, url: "https://publisher.com/after" }]);
    expect(batch.stats).toMatchObject({ duplicates: 1, conflicts: 1 });
  });

  test("RSS GUID is opaque, with a separate allowed permalink fallback only when declared", async () => {
    const guid = `<guid isPermaLink="false"> opaque  ID </guid>`;
    const named = item(`<title>One</title><link>/article</link>${guid}`);
    const permalink = "https://publisher.com/guid-link";
    const result = await collectOfficialFeed(source, xml(rss(named, named,
      item(`<title>Two</title><guid>${permalink}</guid>`),
      item(`<title>Not a URL</title>${guid}`),
      item(`<title>Explicitly opaque</title><guid isPermaLink="false">${permalink}</guid>`),
      item(`<title>Relative opaque ID</title><guid>id-123</guid>`),
      item(`<title>Off origin</title><guid>https://external.com/story</guid>`),
      item(`<title>URL key</title><link>/fallback</link><x:guid>ignored</x:guid><a:id>ignored Atom ID in RSS</a:id>`),
      item(`<title>URL key</title><link>/fallback</link><guid> </guid>`),
    )));
    expect(result.entries).toMatchObject([
      { key: `id:${sha256("opaque  ID")}`, url: "https://publisher.com/article" },
      { key: `id:${sha256(permalink)}`, url: permalink },
      { key: "https://publisher.com/fallback", url: "https://publisher.com/fallback" },
    ]);
    expect(result.stats).toMatchObject({ seen: 9, invalid: 4, duplicates: 2, conflicts: 0 });
  });

  test("wrong-namespace, oversized, ambiguous or structured native IDs fall back to the URL", async () => {
    const ids = ["<id>not Atom</id><x:id>not Atom either</x:id>", `<a:id>${"x".repeat(4097)}</a:id>`,
      "<a:id>A</a:id><a:id>B</a:id>", "<a:id><x:id>nested</x:id></a:id>", "<a:id>safe&#x202E;hidden</a:id>"];
    const result = await collectOfficialFeed(source, xml(atom(...ids.map((id, i) =>
      `${id}<a:title>Release</a:title><a:link href="/release-${i}"/>`),
    `<a:id>https://publisher.com/cannot-be-a-link</a:id><a:title>No link</a:title>`), atomType));
    expect(result.entries.map(({ key }) => key)).toEqual(ids.map((_, i) => `https://publisher.com/release-${i}`));
    expect(result.stats.invalid).toBe(1);
  });

  test("parser cleans display metadata without losing names, script joiners, and emoji", async () => {
    const unsafe = "&#x202E;&#x2067;&#x2069;&#x7F;&#x85;&#x9F;&#x061C;&#x200E;&#x200F;&#x200B;&#xFEFF;";
    const rssItem = item(`<title>研${unsafe}究\t👩‍💻</title><link>/clean</link>
      <author>dev@example.org ( 张&#x202D;伟 )</author><dc:creator>张伟</dc:creator>
      <dc:creator>می‌نا</dc:creator><category>  推${unsafe}理&#xA0; API </category><category>推理 API</category><category>${unsafe}</category>`);
    const result = await collectOfficialFeed(source, xml(rss(rssItem)));
    expect(result.entries).toMatchObject([{ title: "研究 👩‍💻", authors: ["张伟", "می‌نا"], categories: ["推理 API"] }]);
    const payload = atom(`<a:title type="html"><![CDATA[🧑🏽‍🔬 <b>推&#x202C;理</b>]]></a:title><a:link href="/clean"/>
      <a:author><a:name>Élo&#x202E;die 🏳️‍🌈</a:name></a:author><a:category term="ن&#x200F;ص"/>`);
    expect((await collectOfficialFeed(source, xml(payload, atomType))).entries).toMatchObject([
      { title: "🧑🏽‍🔬 推理", authors: ["Élodie 🏳️‍🌈"], categories: ["نص"] },
    ]);
    await expect(collectOfficialFeed(source, xml(rss(item(`<title>${unsafe}</title><link>/blank</link>`))))).rejects.toThrow("no valid entries");
    const oversized = item(`<title>Too long category</title><link>/oversized</link><category>${"&#x202E;".repeat(513)}</category>`);
    await expect(collectOfficialFeed(source, xml(rss(oversized)))).rejects.toThrow("feed field exceeds limit");
  });

  test("short window repeats and revisions, including summary-only edits; caller handles disappearance", async () => {
    const revision = (title: string, date: string, author: string, summary: string, query = "utm_medium=rss") => item(
      `<title>${title}</title><link>/stable?${query}#ignored</link><pubDate>${date}</pubDate><dc:creator>${author}</dc:creator>` +
      `<description><![CDATA[${summary}]]></description>`,
    );
    const firstDate = "18 Dec 2026 00:10:00 GMT";
    const nextDate = "18 Dec 2026 00:20:00 GMT";
    const old = revision("Model", firstDate, "A", "v1");
    const fresh = revision("Model", nextDate, "A", "v2");
    const aged = item("<title>Old window member</title><link>/aged</link><pubDate>Fri, 1 Jan 1999 00:00:00 GMT</pubDate>");
    const first = await collectOfficialFeed(source, xml(rss(old, old.replace("utm_medium=rss", "utm_source=x"), aged)));
    expect(first.entries).toHaveLength(2);
    expect(first.stats).toMatchObject({ duplicates: 1, conflicts: 0 });
    const repeat = await collectOfficialFeed(source, xml(rss(old.replace("</description>", "</description>\n  "), aged)));
    expect(repeat.entries).toEqual(first.entries);
    const second = await collectOfficialFeed(source, xml(rss(fresh, old)));
    expect(second.entries).toMatchObject([{ url: first.entries[0]!.url, publishedAt: "2026-12-18T00:20:00.000Z" }]);
    expect(second.entries).toHaveLength(1);
    expect(second.stats).toMatchObject({ duplicates: 1, conflicts: 1 });
    expect((await collectOfficialFeed(source, xml(rss(old, fresh)))).entries).toEqual(second.entries);
    for (const changed of [revision("New title", firstDate, "A", "v1"), revision("Model", nextDate, "A", "v1"),
      revision("Model", firstDate, "B", "v1"), revision("Model", firstDate, "A", "v2")]) {
      const updated = (await collectOfficialFeed(source, xml(rss(changed)))).entries[0]!;
      expect(updated.url).toBe(first.entries[0]!.url);
      expect(updated.fingerprint).not.toBe(first.entries[0]!.fingerprint);
    }
  });

  test("topical filtering keeps candidates by title/category and distinguishes a filtered-out window from empty XML", async () => {
    const input = { ...source, include: /model|inference/gi };
    const feed = rss(
      item("<title>Library: a community guide</title><link>/guide</link><category>Inference</category><dc:creator>Community writer</dc:creator>"),
      item("<title>Model Y</title><link>/model</link>"), one,
    );
    const result = await collectOfficialFeed(input, xml(feed));
    expect(result.entries.map(({ title, authors }) => ({ title, authors }))).toEqual([
      { title: "Library: a community guide", authors: ["Community writer"] }, { title: "Model Y", authors: [] },
    ]);
    expect(result.stats.filtered).toBe(1);
    expect(await collectOfficialFeed(input, xml(rss(one)))).toMatchObject({ entries: [], stats: { seen: 1, filtered: 1 } });
    await expect(collectOfficialFeed(input, xml(rss()))).rejects.toThrow("feed is empty");
    await expect(collectOfficialFeed(input, xml(rss(item("<title>Bad</title>"))))).rejects.toThrow("no valid entries");
  });
});

describe("untrusted documents", () => {
  test.each([
    ["DOCTYPE", `<!DOCTYPE rss><rss version="2.0"><channel>${one}</channel></rss>`, /DTD/],
    ["external entity", `<!DOCTYPE rss [<!ENTITY foo SYSTEM "file:///etc/passwd">]><rss version="2.0"><channel>&foo;</channel></rss>`, /DTD/],
    ["entity declaration", `<!DOCTYPE rss [<!ENTITY foo "anything">]><rss version="2.0"><channel>&foo;</channel></rss>`, /DTD/],
    ["undefined entity", rss(item("<title>&nbsp;</title><link>/story</link>")), /undefined entity/],
    ["wrong encoding declaration", rss(one).replace("UTF-8", "ISO-8859-1"), /encoding declaration/],
    ["UTF-16 NULs", "<\0r\0s\0s\0>\0", /NUL byte/],
    ["HTML as XML", "<html><head><title>Bot challenge</title></head><body>Test</body></html>", /expected an RSS/],
    ["mismatched XML tags", rss(one.replace("</title>", "</name>")), /mismatched tag/],
    ["unqualified Atom", "<feed><entry><title>Spoof</title></entry></feed>", /expected an RSS/],
    ["wrong RSS version", rss(one).replace('rss version="2.0"', 'rss version="0.91"'), /expected an RSS/],
  ])("rejects %s", async (_label, payload, message) => {
    await expect(collectOfficialFeed(source, xml(payload))).rejects.toThrow(message);
  });

  test("encoding and specialized media must agree with the payload", async () => {
    await expect(collectOfficialFeed(source, xml(rss(one), "text/html"))).rejects.toMatchObject({ code: "media", retryable: false });
    await expect(collectOfficialFeed(source, xml(rss(one), atomType))).rejects.toThrow("disagrees");
    await expect(collectOfficialFeed({ ...source, kind: "atom" }, xml(rss(one)))).rejects.toThrow("disagrees");
    await expect(collectOfficialFeed(source, xml(rss(one), "application/xml;charset=iso-8859-1"))).rejects.toMatchObject({ code: "encoding" });
    await expect(collectOfficialFeed(source, { fetch: async () => text(Uint8Array.of(0xff, 0xfe, 0x3c, 0x00)) })).rejects.toMatchObject({ code: "encoding" });
    await expect(collectOfficialFeed(source, { fetch: async () => text(rss(one), rssType, { "content-encoding": "gzip" }) })).rejects.toMatchObject({ code: "encoding" });
  });

  test("bounded parser rejects XML nesting and metadata output blow-up", async () => {
    await expect(collectOfficialFeed(source, xml(`<rss version="2.0"><channel>${"<x>".repeat(65)}${"</x>".repeat(65)}</channel></rss>`))).rejects.toThrow("complexity");
    const hugeOutput = rss(...Array.from({ length: 550 }, (_, i) => item(`<title>One</title><link>/a${i}</link><category>${"x".repeat(510)}</category><category>${"y".repeat(510)}</category><category>${"z".repeat(510)}</category><category>${"w".repeat(510)}</category>`)));
    await expect(collectOfficialFeed(source, xml(hugeOutput))).rejects.toThrow("parser output exceeds byte limit");
  });
});

describe("homepage and bounded transport", () => {
  const page = { ...source, url: "https://publisher.com/home", kind: "homepage" as const };
  const homepageWith = (...urls: string[]) => text(`<head>${urls.map((url) => `<link rel="alternate" type="${rssType}" href="${url}">`).join("")}</head>`, "text/html");
  test("discovers an actual head link, resolves HTML entity/base, never follows forged candidates", async () => {
    const link = (href: string) => `<LINK rel="ALTERNATE syndication" type="application/rss+xml" href="${href}">`;
    const html = `<!doctype html><html><head>
      <!-- ${link("/comment")} --><script>let fake = '${link("/script")}';</script><title>${link("/title")}</title>
      <template><template>${link("/template")}</template></template>
      <base href="/blog/">${link("//127.1/feed")}${link("//publisher.com.evil.com/feed")}${link("//www.publisher.com/feed")}
      ${link("javascript:alert(1)")}${link("feed.xml?a=1&amp;b=2")}</head><body>${link("/body")}</body></html>`;
    const fetched: string[] = [];
    const result = await collectOfficialFeed(page, { fetch: async (url, init) => {
      expect(init.redirect).toBe("manual");
      fetched.push(url);
      return url === page.url ? text(html, "text/html") : text(rss(one));
    } });
    expect(fetched).toEqual([page.url, "https://publisher.com/blog/feed.xml?a=1&b=2"]);
    expect(result.feedUrl).toBe(fetched[1]!);
  });

  test("homepage tries later alternatives after invalid responses, without broadening origin", async () => {
    const calls: string[] = [];
    const result = await collectOfficialFeed({ ...page, allowedOrigins: ["https://docs.publisher.com"] }, { fetch: async (url) => {
      calls.push(url);
      if (url === page.url) return homepageWith("/gone", "/gone#duplicate", "https://docs.publisher.com/feed", "/redirect", "/works");
      if (url.endsWith("/gone")) return new Response(null, { status: 404 });
      if (url.endsWith("/redirect")) return Response.redirect("https://docs.publisher.com/feed", 302);
      return text(rss(one));
    } });
    expect(result.feedUrl).toBe("https://publisher.com/works");
    expect(calls).toEqual([page.url, "https://publisher.com/gone", "https://publisher.com/redirect", "https://publisher.com/works"]);
  });

  test("homepage alternates require parsed, nonempty feeds and attempts are bounded", async () => {
    const calls: string[] = [];
    const collect = (urls: string[]) => collectOfficialFeed(page, { fetch: async (url) => {
      calls.push(url);
      if (url === page.url) return homepageWith(...urls);
      if (url.endsWith("/html")) return text("<html></html>");
      if (url.endsWith("/empty")) return text(rss());
      if (url.endsWith("/busy")) return new Response(null, { status: 429, headers: { "retry-after": "2" } });
      return text(rss(one));
    } });
    expect((await collect(["/html", "/empty", "/works"])).feedUrl).toBe("https://publisher.com/works");
    calls.length = 0;
    await expect(collect(["/html", "/empty", "/busy", "/works"])).rejects.toMatchObject({ status: 429, retryAfterMs: 2_000 });
    expect(calls).toEqual([page.url, "https://publisher.com/html", "https://publisher.com/empty", "https://publisher.com/busy"]);
  });

  test("homepage request and alternate share one deadline", async () => {
    const calls: string[] = [];
    let alternateAborted = false;
    await expect(collectOfficialFeed(page, { timeoutMs: 1100, fetch: async (url, init) => {
      calls.push(url);
      if (url === page.url) {
        await Bun.sleep(400);
        return homepageWith("/slow", "/not-reached");
      }
      init.signal?.addEventListener("abort", () => { alternateAborted = true; });
      // This response would fit a fresh 1100ms request budget, but not the remaining time.
      await Bun.sleep(1000);
      return text(rss(one));
    } })).rejects.toMatchObject({ code: "timeout" });
    expect(calls).toEqual([page.url, "https://publisher.com/slow"]);
    expect(alternateAborted).toBe(true);
  });

  test.each([
    '<head><base href="https://evil.com/feed/"><link rel="alternate" type="application/rss+xml" href="feed.xml"></head>',
    '<head></head><body><head><link rel="alternate" type="application/rss+xml" href="/fake-head"></head></body>',
    '<head><div><link rel="alternate" type="application/rss+xml" href="/not-in-head"></div>',
    '<head><template/><link rel="alternate" type="application/rss+xml" href="/template"></template></head>',
    '<head><link rel="alternate" type="application/rss+xml" href="//local.publisher.local/feed"></head>',
  ])("does not expand origin from an untrusted homepage", async (html) => {
    const urls: string[] = [];
    await expect(collectOfficialFeed(page, { fetch: async (url) => { urls.push(url); return text(html, "text/html"); } })).rejects.toThrow("no allowed RSS/Atom alternate");
    expect(urls).toEqual([page.url]);
  });

  test("redirects are bounded and restricted to configured HTTPS origins", async () => {
    const location = "https://docs.publisher.com/official";
    const redirect = (href: string) => new Response(null, { status: 301, headers: { Location: href } });
    const calls: string[] = [];
    const fetch = async (url: string) => { calls.push(url); return url === start ? redirect(location) : text(rss(one)); };
    await expect(collectOfficialFeed(source, { fetch })).rejects.toMatchObject({ code: "url" });
    expect(calls).toEqual([start]);
    const input = { ...source, allowedOrigins: ["https://docs.publisher.com"] };
    expect((await collectOfficialFeed(input, { fetch })).entries[0]!.url).toBe("https://docs.publisher.com/article");
    await expect(collectOfficialFeed(input, { fetch, maxRedirects: 0 })).rejects.toMatchObject({ code: "redirect" });
    await expect(collectOfficialFeed(source, { fetch: async () => redirect(start) })).rejects.toThrow("redirect loop");
  });

  test("rejects non-public DNS before opening HTTPS, including mixed answers", async () => {
    for (const addresses of [["127.0.0.1"], ["192.168.1.1"], ["198.18.0.64"], ["::ffff:127.0.0.1"], ["fc00::1"], ["8.8.8.8", "169.254.169.254"]]) {
      await expect(collectOfficialFeed(source, { resolveAddresses: async () => addresses })).rejects.toMatchObject({ code: "url", retryable: false });
    }
    await expect(collectOfficialFeed({ ...source, url: "https://127.1/feed" })).rejects.toMatchObject({ code: "url" });
  });

  test("rejects large declared and streamed bodies; slow headers or body time out", async () => {
    await expect(collectOfficialFeed(source, { maxBytes: 100, fetch: async () => text(rss(one), rssType, { "content-length": "120" }) })).rejects.toMatchObject({ code: "size" });
    await expect(collectOfficialFeed(source, { maxBytes: 100, ...xml(rss(one)) })).rejects.toMatchObject({ code: "size" });
    let signal: AbortSignal | null | undefined;
    await expect(collectOfficialFeed(source, { timeoutMs: 25, fetch: async (_url, init) => {
      signal = init.signal;
      return new Promise(() => {});
    } })).rejects.toMatchObject({ code: "timeout", retryable: true });
    expect(signal?.aborted).toBe(true);
    let cancelled = false;
    const stream = new ReadableStream({ cancel() { cancelled = true; } });
    await expect(collectOfficialFeed(source, { timeoutMs: 25, fetch: async () => text(stream) })).rejects.toMatchObject({ code: "timeout" });
    expect(cancelled).toBe(true);
  });

  test("Markdown callers get bounded text; HTTP errors expose retry hints and never auto-retry", async () => {
    const result = await fetchBoundedOfficialText("https://publisher.com/readme.md", {
      mediaTypes: ["text/markdown"], fetch: async () => text("# README", "Text/Markdown; charset=\"UTF-8\""),
    });
    expect(result).toEqual({ url: "https://publisher.com/readme.md", text: "# README", bytes: 8, mediaType: "text/markdown" });
    for (const status of [404, 429, 503]) {
      let calls = 0;
      const attempt = collectOfficialFeed(source, { fetch: async () => {
        calls++;
        return new Response(null, { status, headers: { "retry-after": "2" } });
      } });
      await expect(attempt).rejects.toBeInstanceOf(OfficialFetchError);
      await expect(attempt).rejects.toMatchObject({ code: "status", status, retryAfterMs: 2_000, retryable: status !== 404 });
      expect(calls).toBe(1);
    }
  });
});

test("eight unique configured first-party endpoints; Anthropic RSS intentionally absent", () => {
  expect(officialFeedSources).toHaveLength(8);
  expect(new Set(officialFeedSources.map(({ id }) => id)).size).toBe(8);
  expect(officialFeedSources.some(({ url }) => url.includes("anthropic.com"))).toBe(false);
});
