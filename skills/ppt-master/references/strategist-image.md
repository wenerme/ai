> See [`strategist.md`](./strategist.md) for the core role and load trigger.

# Strategist Image Planning

Plan upfront image resources for `design_spec.md` §VIII.

**Trigger** — Follow [`generate-pptx.md`](../workflows/generate-pptx.md) Step 4 after confirmation. A named rendering preset alone needs no specialist load.

**Contract — what this module writes**: §VIII rows for planned images (`Filename` `.jpg` opaque / `.png` alpha or key / `.gif` animated / `.svg` vector; row grammar in `design_spec_reference.md` §3, status enum in [`svg-image-embedding.md`](./svg-image-embedding.md), lock projection in `spec_lock_reference.md` §4 — omit unplaced `Source` / `Illustration Sheet` parents; `Image pattern` never enters the lock). Keep unavailable required assets `Pending` / `Needs-Manual` — never delete or reclassify.

## 1. Proposed and Confirmed Image Plan

Run inside [`strategist.md`](./strategist.md)'s one-pass resource-need scan (`plan-core.md` §5): confirmed sources are the acquisition boundary; explicit `image_notes` assets/roles remain required; never reopen resource need or materialize files here.

- **Provided assets** — Start with captions, `image_notes`, and `analysis/image_analysis.csv`. On photo-led decks with vision, inspect a contact sheet or key candidates once for subjects, focal zones, and quiet space; without vision, rely on captions and verified metadata. Apply [`plan-core.md`](./plan-core.md) §5.1 source hygiene (exclude trailing ads, promos, QR boilerplate, and unused optional assets) and never infer unstated facts from pixels. When photographic mood serves the arc, representative photos may also appear on covers, section dividers, and closing pages.
- **Illustration families, illustrated icons & decorative lettering** (confirmed `ai`): use the style's `Illus.` propensity (`core` / `supportive` / `sparse`) to tune recurrence without restricting scale or page types. Batch compatible transparent illustrations, illustrated-icon cues (`Type: Illustrated icon`, `Crop Policy: no-crop`), or exact-string decorative lettering (`text_policy: embedded`, paired with a separate native title where searchable/outline text matters) as one unplaced `ai` `Illustration Sheet` parent plus placed `slice` child rows ([`image-generator.md`](./image-generator.md) §§4.3, 5). Illustrated-icon slices live in `images/`, never `icons/`. Selecting zero lettering/illustrated icons is valid.
- **Preparation & registration** — Check [`plan-core.md`](./plan-core.md) §5.1 before locking §VIII. Declare needed `image_treat.py` derivatives (including focal crops), `script` visuals (e.g., `geo_map.py` basemap + overlay coords JSON), `data-pptx-text-image-fill` textures, transparent `slice` sheets and registered RGBA layers (`image-generator.md` §4.4, `#A2-03`) before Step 5.
- **Intricate native schematics and isometrics** — Note `svg_draft.py` fragments (`fragments/<name>.svg` via `svg_components.json` `"file"`) in §IX per [`plan-core.md`](./plan-core.md) §5.1, never as §VIII `<image>` rows or AI bitmaps.

## 2. AI Image Strategy

Apply [`strategist.md`](./strategist.md) §1c to both restricted and open rendering proposals. For `custom`, describe the physical medium and how it uses the deck's color roles. Follow [`image-renderings/_index.md`](./image-renderings/_index.md) §3 for adopted references.

Read the confirmed Stage-2 `image_notes`. Mark only confirmed full-bleed or image-led hero pages `page_role: hero_page` (default `local`). Reserve `text_policy: embedded` for stable diagram-internal labels or decorative lettering; titles, data, and prose stay native SVG. Keep paper-figure prompt depth per `image-generator.md` §4.2.

## 3. Image Resource List (§VIII)

- **Prepared derivatives**: keep the canonical row and add a deterministic child `.png` (or `.jpg` for an opaque photographic derivative such as `--fit`) with `Reference: Derived from <bare filename>; treatment=<operation>;`. If the original never appears on a slide, mark it `Type: Source` (unplaced, excluded from lock, ≥1 derived child required; [`image-base.md`](./image-base.md) §§1–2).
- **References**: AI rows state subject + intent + composition (do not repeat locked rendering or HEX); web rows state exact subject, mood, focal/quiet zone, and crop safety (Image_Searcher derives a separate short provider query); `script` rows follow [`plan-core.md`](./plan-core.md) §5.1 scope/data-origin rules and state the visual block's exact subject/region/aspect, generator (`geo_map.py` or `project/scripts/<name>.py`), and for maps the companion `analysis/<name>_coords.json` path (starting at `Status: Pending` until Step 5 renders to `Rendered`). Put stable composition needs (subject/quiet zones, seam/overlap, approximate share) in `Reference` or §IX `Images`.
- **User pool** — Use the compact table in [`design_spec_reference.md`](../templates/design_spec_reference.md) §3 with exact basenames, `Acquire Via: user` and `Status: Existing`. Describe each photo in `Content`. Register supplied licence terms in `image_sources.json` per [`image-base.md`](./image-base.md) §4.
- **Extended rows** — Follow [`image-base.md`](./image-base.md) §1 for required `Reference` values, including the parent sheet for each `slice`. Use `Type` for sheet, source or illustrated-icon roles. Include `text_policy` and `page_role` for AI images. Local derivatives follow [`plan-core.md`](./plan-core.md) §5.1.
