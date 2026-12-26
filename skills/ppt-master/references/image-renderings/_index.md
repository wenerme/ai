# Renderings — Index

A **rendering** is a deck-wide medium and visual-treatment family: mark/edge quality, surface texture, depth, material, and lighting mood. Use one rendering per deck so every AI image belongs to the same series, while leaving camera angle, framing, focal scale, and composition to each image's own job.

> **Deck identity** — Apply the deck's color anchors per [`image-generator.md`](../image-generator.md) §2. Replace sample HEX values with the project's roles. Derive tints, light and shadow, material colors and atmospheric hues within that palette. Keep recurring tones consistent without adding unrequested locks.

---

## 1. Catalog (20 renderings)

Each leaf gives a medium and material description, line, texture and depth cues, deck HEX usage and an example prompt. Image sourcing follows [`plan-core.md`](../plan-core.md) §5.1.

### 1.1 Modern / commercial

| Rendering | Medium & visual character |
|---|---|
| [`vector-illustration`](./vector-illustration.md) | Clean flat vector art with crisp outlines and solid fills |
| [`flat`](./flat.md) | Bold modern geometric silhouettes and clean color zones |
| [`minimalist-swiss`](./minimalist-swiss.md) | Bauhaus / Swiss geometric austerity and crisp 2D color planes |
| [`glassmorphism`](./glassmorphism.md) | Translucent frosted-glass panels with refractive edge light |
| [`3d-isometric`](./3d-isometric.md) | True 30°/30°/30° orthographic isometric volumes with tonal shading |
| [`digital-dashboard`](./digital-dashboard.md) | Clean UI surfaces and stylized data-interface forms |
| [`corporate-photo`](./corporate-photo.md) | Authentic editorial photography with palette-matched color grading |
| [`blueprint`](./blueprint.md) | Crisp technical schematic linework and engineering precision |
| [`editorial`](./editorial.md) | Refined magazine illustration with confident ink/gouache poise and restrained palette |

### 1.2 Hand-drawn / tactile

| Rendering | Medium & visual character |
|---|---|
| [`sketch-notes`](./sketch-notes.md) | Warm paper, hand-drawn ink lines, soft pastel washes |
| [`ink-notes`](./ink-notes.md) | Crisp light paper, confident dark ink, sparse semantic accents |
| [`chalkboard`](./chalkboard.md) | Dark slate surface with dry powdery chalk strokes |
| [`paper-cut`](./paper-cut.md) | Layered matte construction paper with scissor-cut edges and tactile depth |

### 1.3 Narrative / atmospheric

| Rendering | Medium & visual character |
|---|---|
| [`watercolor`](./watercolor.md) | Painterly pigment washes, soft edges, wet-on-wet color bleeding |
| [`warm-scene`](./warm-scene.md) | Golden-hour cinematic illustration with directional light and atmospheric depth |
| [`screen-print`](./screen-print.md) | Bold silkscreen poster art with flat ink blocks, halftone, and slight misregistration |
| [`vintage-poster`](./vintage-poster.md) | Mid-century printed poster art with warm grain and stylized silhouettes |

### 1.4 Specialty

| Rendering | Medium & visual character |
|---|---|
| [`fantasy-animation`](./fantasy-animation.md) | Hand-painted storybook animation warmth and atmospheric softness |
| [`pixel-art`](./pixel-art.md) | Crisp 8-bit / 16-bit pixel grid with limited retro palette |
| [`nature`](./nature.md) | Organic botanical illustration with tactile natural textures |

### 1.5 Editable `custom` projection

For Guided Mode recording, follow [`strategist.md`](../strategist.md) §1c. Resolve unrestricted rendering per §§2–3 before assembling prompts.

**Hard rule — `rendering_behavior` prose**:

| Rule | Value |
|---|---|
| Length | Concise enough to reuse across the series |
| Axes covered | medium / mark quality / texture / depth / material / lighting mood (never slide-layout metaphors or per-image camera prescriptions) |
| Catalog basis | Name only adopted IDs, each with a distinct contribution (§3) |

```yaml
- image_rendering: custom
- image_rendering_behavior: "Hand-screened silkscreen print on warm matte paper — flat ink fields with tactile halftone dot transitions, crisp stencil-cut silhouettes, subtle layer misregistration, and restrained print grain."
```

---

## 2. Selection Boundary

**Reference — not a constraint**: Resolve the intended image jobs and visual
style before choosing. Compare every catalog row through the image's required
line quality, texture, depth, material, mood, documentary identity, and role in
the page. A topic or industry keyword never selects the deck-wide rendering or
turns a named real-world subject into an AI row. A paired visual-style
rendering is one coherence candidate, not a default answer. When no preset
describes the intended treatment, use `custom` per §1.5.

| Decision dimension | Evidence to compare |
|---|---|
| Subject identity | Documentary likeness, invented expression, metaphor, atmosphere, or abstract structure |
| Mark language | Photographic detail, vector edges, hand-drawn line, halftone, pixel grid, or material contour |
| Depth and material | Flat fields, layered paper, glass, isometric volume, wash, grain, or natural light |
| Page role | Full composition, local illustration, reusable transparent element, or supporting visual cue |
| Deck coherence | Fit with the resolved visual system and color roles without replacing the page's actual communication job |

---

## 3. How to use

1. Read the resolved visual system and the deck's intended AI image jobs.
2. Compare the complete catalog and choose the strongest whole-deck fit, or use a warranted `custom` treatment.
3. Read **every adopted rendering leaf**, with no fixed upper cap. For a preset, read `image-renderings/<chosen>.md`. For `custom`, combine the contributions of all `image_rendering_references` into one medium. With no references, use the behavior directly.
4. Keep the same medium and color identity across images while varying camera, lighting and framing for each job per [`image-generator.md`](../image-generator.md) §4.
