"""Read a bounded UTF-8 RSS2/Atom document from stdin; emit metadata, not prose."""

from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from hashlib import sha256
from html.parser import HTMLParser
import json
import re
import sys
from xml.etree import ElementTree as ET


MAX_INPUT = 4 * 1024 * 1024
MAX_OUTPUT = 1024 * 1024
ATOM = "{http://www.w3.org/2005/Atom}"
DC = "{http://purl.org/dc/elements/1.1/}"
DCTERMS = "{http://purl.org/dc/terms/}"
CONTENT = "{http://purl.org/rss/1.0/modules/content/}"
BASE = "{http://www.w3.org/XML/1998/namespace}base"
RFC3339 = re.compile(r"[0-9]{4}-[0-9]{2}-[0-9]{2}[Tt][0-9]{2}:[0-9]{2}:[0-9]{2}(?:\.[0-9]+)?(?:[Zz]|[+-](?:[01][0-9]|2[0-3]):[0-5][0-9])")
RFC822 = re.compile(r"(?:[A-Za-z]{3},\s*)?[0-9]{1,2}\s+[A-Za-z]{3}\s+[0-9]{2,4}\s+[0-9]{2}:[0-9]{2}(?::[0-9]{2})?\s+(?:[+-][0-9]{4}|[A-Za-z]{1,3})(?:\s+\([A-Za-z]{1,8}\))?")
# Controls, bidi overrides/marks, and invisible formatting used for spoofing.
# Keep ZWJ/ZWNJ and variation selectors for names, scripts and emoji sequences.
UNSAFE_TEXT = re.compile(r"[\x00-\x1f\x7f-\x9f\u00ad\u061c\u180e\u200b\u200e\u200f\u202a-\u202e\u2060-\u206f\ufeff]")


class FeedError(ValueError):
    pass


class LockedTree(ET.TreeBuilder):
    depth = 0
    nodes = 0

    def doctype(self, *_):
        # Expat calls this at the start of the DTD, before reading any entity declarations.
        raise FeedError("DTD/entity declarations are forbidden")

    def start(self, tag, attrs):
        self.depth += 1
        self.nodes += 1
        if self.depth > 64 or self.nodes > 64_000:
            raise FeedError("XML complexity exceeds limit")
        return super().start(tag, attrs)

    def end(self, tag):
        self.depth -= 1
        return super().end(tag)


class HeadLinks(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.in_head = False
        self.done = False
        self.inert = []
        self.base = None
        self.alternates = []

    def handle_starttag(self, tag, attrs):
        if self.done:
            return
        if self.inert:
            if self.inert[-1] in ("template", "noscript") and tag in ("script", "style", "title", "template", "noscript"):
                self.inert.append(tag)
            return
        if not self.in_head:
            if tag == "head":
                self.in_head = True
            elif tag != "html":
                self.done = True
            return
        if tag in ("script", "style", "title", "template", "noscript"):
            self.inert.append(tag)
            return
        if tag not in ("base", "link", "meta", "basefont", "bgsound"):
            self.done = True
            return
        values = {}
        for name, value in attrs:
            values.setdefault(name, value or "")
        if tag == "base" and self.base is None and "href" in values:
            self.base = field(values["href"].strip())
        if tag == "link" and "href" in values and "alternate" in values.get("rel", "").lower().split():
            media_type = values.get("type", "").split(";", 1)[0].strip().lower()
            if media_type in ("application/rss+xml", "application/atom+xml"):
                if len(self.alternates) >= 32:
                    raise FeedError("homepage exceeds alternate limit")
                self.alternates.append(field(values["href"].strip()))

    def handle_endtag(self, tag):
        if self.inert:
            if tag == self.inert[-1]:
                self.inert.pop()
        elif tag in ("head", "html", "body"):
            self.done = True

    def handle_startendtag(self, tag, attrs):
        # HTML ignores '/>' on non-void elements such as <template/>.
        self.handle_starttag(tag, attrs)

    def handle_data(self, data):
        if not self.inert and data.strip():
            self.done = True


class TitleText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
        self.hidden = []

    def handle_starttag(self, tag, _attrs):
        if tag in ("script", "style", "template"):
            self.hidden.append(tag)
        elif not self.hidden and tag in ("br", "p", "div"):
            self.parts.append(" ")

    def handle_endtag(self, tag):
        if self.hidden and self.hidden[-1] == tag:
            self.hidden.pop()

    def handle_data(self, data):
        if not self.hidden:
            self.parts.append(data)


def field(value, maximum=4096):
    if len(value) > maximum:
        raise FeedError("feed field exceeds limit")
    return value


def text(node):
    return "" if node is None else "".join(node.itertext())


def metadata(value, maximum=4096):
    field(" ".join(value.split()), maximum)  # Do not let stripping bypass the existing field limit.
    cleaned = UNSAFE_TEXT.sub(lambda match: " " if match[0] in "\t\n\r" else "", value)
    return " ".join(cleaned.split())


def native_id(entry, tag):
    nodes = entry.findall(tag)
    if len(nodes) != 1 or len(nodes[0]):
        return None, None  # Ambiguous or structured values are not opaque IDs.
    node = nodes[0]
    value = (node.text or "").strip()
    raw = value.encode("utf-8")
    if not raw or len(raw) > 4096 or UNSAFE_TEXT.search(value) or "\u2028" in value or "\u2029" in value:
        return None, None
    # Do not normalize case, whitespace inside the ID, URLs, or Unicode. Never emit the raw ID.
    return "id:" + sha256(raw).hexdigest(), node


def date(value, rss=False):
    value = value.strip()
    if len(value) > 128:
        return None
    try:
        if RFC3339.fullmatch(value):
            stamp = datetime.fromisoformat(value.upper().replace("Z", "+00:00"))
        elif rss and RFC822.fullmatch(value):
            stamp = parsedate_to_datetime(value)
            # RFC 2822 -0000 still gives the clock time in UTC, with local zone unspecified.
            if stamp.tzinfo is None and re.search(r"\s-0000(?:\s|$)", value):
                stamp = stamp.replace(tzinfo=timezone.utc)
        else:
            return None
        if stamp.tzinfo is not None:
            return stamp.astimezone(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")
    except (ValueError, OverflowError):
        pass
    return None


def dates(node, tags, rss=False):
    return next((value for tag in tags if (value := date(text(node.find(tag)), rss))), None)


def from_nodes(node, tags):
    for tag in tags:
        yield from node.findall(tag)


def unique(values):
    seen = dict.fromkeys(filter(None, values))
    if len(seen) > 64:
        raise FeedError("too many metadata values in an entry")
    return list(seen)


def rss_author(value):
    # RSS 2.0 <author> often has an email with a parenthesized display name.
    if match := re.fullmatch(r"\S+@\S+\s+\(([^()]+)\)", value):
        return match[1].strip()
    if match := re.fullmatch(r"([^<>]+)\s+<\S+@\S+>", value):
        return match[1].strip()
    return "" if re.fullmatch(r"[^\s@]+@[^\s@]+", value) else value


def bases(nodes):
    return [field(node.attrib[BASE]) for node in nodes if BASE in node.attrib]


def link(value, *nodes):
    return {"href": field(value.strip()), "bases": bases(nodes)}


def atom_links(entry, parents):
    for node in entry.findall(ATOM + "link"):
        kind = node.get("type", "text/html").split(";", 1)[0].strip().lower()
        if node.get("rel", "alternate") == "alternate" and kind in ("text/html", "application/xhtml+xml") and node.get("href"):
            yield link(node.attrib["href"], *parents, node)


def digest(entry, tags):
    # Hash the XML text construct (including any embedded markup), never emit it.
    # Length delimiters prevent collisions between concatenated fields.
    h = sha256()
    for node in from_nodes(entry, tags):
        node.tail = None  # The indentation after a field is not part of its value.
        for child in node.iter():
            if len(child.attrib) > 1:
                child.attrib = dict(sorted(child.attrib.items()))
        content = ET.tostring(node, encoding="utf-8")
        h.update(len(content).to_bytes(8, "big"))
        h.update(content)
    return h.hexdigest()


def parse_entry(entry, parents, atom):
    if atom:
        title = entry.find(ATOM + "title")
        name = text(title)
        if title is not None and title.get("type") == "html":
            parser = TitleText()
            parser.feed(field(name, 16_384))
            parser.close()
            name = "".join(parser.parts)
        links = list(atom_links(entry, parents))
        authors = (metadata(text(node.find(ATOM + "name")), 512) for node in entry.findall(ATOM + "author"))
        categories = (metadata(node.get("term", ""), 512) for node in entry.findall(ATOM + "category"))
        published = dates(entry, [ATOM + "published"])
        updated = dates(entry, [ATOM + "updated"])
        body = digest(entry, [ATOM + "summary", ATOM + "content"])
        key, _ = native_id(entry, ATOM + "id")
    else:
        name = text(entry.find("title"))
        links = [link(text(node), *parents, node) for node in entry.findall("link")]
        links.extend(atom_links(entry, parents))
        key, guid = native_id(entry, "guid")
        # RSS may explicitly declare its GUID an absolute permalink (including the spec's default).
        # The permalink is only a fallback link and receives the same exact-origin check as <link>.
        if guid is not None and guid.get("isPermaLink", "true") == "true" and re.match(r"https://[^/]", text(guid).strip(), re.I):
            links.append(link(text(guid), *parents, guid))
        authors = (rss_author(metadata(text(node), 512)) for node in from_nodes(entry, ["author", DC + "creator", DCTERMS + "creator"]))
        categories = (metadata(text(node), 512) for node in entry.findall("category"))
        published = dates(entry, ["pubDate", DC + "date", DCTERMS + "issued", ATOM + "published"], rss=True)
        updated = dates(entry, [ATOM + "updated", DCTERMS + "modified"], rss=True)
        body = digest(entry, ["description", CONTENT + "encoded", ATOM + "summary", ATOM + "content"])
    if len(links) > 32:
        raise FeedError("too many alternate links in an entry")
    return dict(key=key, title=metadata(name), links=links, authors=unique(authors),
                categories=unique(categories), publishedAt=published, updatedAt=updated, bodyDigest=body)


def read_source():
    raw = sys.stdin.buffer.read(MAX_INPUT + 1)
    if len(raw) > MAX_INPUT:
        raise FeedError("input exceeds byte limit")
    try:
        source = raw.decode("utf-8-sig", errors="strict")
    except UnicodeError:
        raise FeedError("input is not UTF-8") from None
    if "\x00" in source:
        raise FeedError("input contains a NUL byte or has unexpected encoding")
    return source


def parse_xml(source):
    # The XML parser validates declaration syntax. Check its optional encoding
    # separately, before passing through the decoded Unicode character stream.
    if source.startswith(("<?xml ", "<?xml\t", "<?xml\r", "<?xml\n")):
        declaration = source.split("?>", 1)[0]
        encoding = re.search(r"\bencoding\s*=\s*(['\"])([^'\"]+)\1", declaration)
        if encoding and encoding[2].lower() != "utf-8":
            raise FeedError("unexpected XML encoding declaration")
    parser = ET.XMLParser(target=LockedTree())
    parser.feed(source)
    root = parser.close()
    if root.tag == "rss" and root.get("version") == "2.0" and len(channels := root.findall("channel")) == 1:
        kind, container, parents, tag = "rss2", channels[0], [root, channels[0]], "item"
    elif root.tag == ATOM + "feed":
        kind, container, parents, tag = "atom", root, [root], ATOM + "entry"
    else:
        raise FeedError("expected an RSS 2.0 channel or Atom feed")
    items = container.findall(tag)
    if len(items) > 4096:
        raise FeedError("feed entry count exceeds limit")
    output = [b'{"kind":"' + kind.encode("ascii") + b'","entries":[']
    size = len(output[0]) + 2
    for item in items:
        row = parse_entry(item, [*parents, item], kind == "atom")
        encoded = json.dumps(row, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
        size += len(encoded) + 1
        if size > MAX_OUTPUT:
            raise FeedError("parser output exceeds byte limit")
        if len(output) > 1:
            output.append(b",")
        output.append(encoded)
    output.append(b"]}")
    sys.stdout.buffer.write(b"".join(output))


if __name__ == "__main__":
    try:
        source = read_source()
        if sys.argv[1:] == ["html"]:
            parser = HeadLinks()
            parser.feed(source)
            parser.close()
            sys.stdout.buffer.write(json.dumps(dict(base=parser.base, alternates=parser.alternates)).encode("ascii"))
        else:
            parse_xml(source)
    except (FeedError, ET.ParseError) as error:
        # Expat error messages contain location, not the source text.
        sys.stderr.write(str(error) + "\n")
        sys.exit(2)
