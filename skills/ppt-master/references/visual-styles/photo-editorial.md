# Visual style: photo-editorial

Photo-led editorial — large full-bleed photography dominates the page, text points and captions. The big image speaks; words title it. Magazine photo-essay rhythm. For architecture, design, fashion, culture, photography-forward long-reads.

---

## 1. Shape & decoration

- Shape language: full-bleed or subject-shaped photo fields lead the page. Pair them with columns, captions, kickers, overlay headlines or direct callouts. A shaped clip, leader, detail lens or tonal derivative can focus attention on the evidence.
- Composition geometry: an L-shaped text zone carved out of the full bleed; a headline straddling the photo edge; native callouts or detail lenses anchored directly to visible photographic evidence; a diptych / triptych or purposeful cutout opening; one floating caption block breaking the image boundary — moves that serve the photograph, never bury it.
- Decoration: hairline rules, oversized section numbers and precise figure notes complement the photograph.
- Whitespace: let photos bleed to the edge and set concise type in continuous open space. Use asymmetry and strong title-to-body contrast for a magazine rhythm.

> **No planned image → fall back to `editorial`.** This style's spine is the photograph; when no photograph is planned for the page, render it with `editorial` typographic and structural hierarchy. For declared assets (`Needs-Manual`, `Placeholder`, etc.), follow [`svg-image-embedding.md`](../svg-image-embedding.md) § Image Status Enum. A deterministic, observable condition, not a judgment call.

## 2. Typography character

- Editorial serif / CJK title × clean sans body; magazine-column cadence; small precise captions and figure notes. Words are concise — they point, they don't fill.

## 3. Using the deck's colors

- Let photography carry color against quiet neutral fields. A solid color drawn from the subject can mark an emotional turn or chapter opening. Use an accent for numbering, rules or a key word.
- Deliberately understated on the type side — the image and negative space lead.

## 4. Texture / elevation

- Photography supplies the texture. Separate prose from images or use the full-bleed overlay guidance in [`executor-base.md`](../executor-base.md) §1.2. For tonal grading use `image_treat.py` (`--warmth`, `--contrast`, `--vignette`). Crisp offset framing or subtle lift can give a physical artifact presence.

## 5. Paired image-rendering

`corporate-photo` — real editorial photography as the hero imagery the layout is built around.

## 6. Illustration propensity

**sparse** — photography leads. Use illustration selectively when it frames, connects, or extends the photographic composition without displacing factual or visual authority; form and scale follow the page job.
