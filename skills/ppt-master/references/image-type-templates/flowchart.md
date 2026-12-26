# Type: flowchart

Sequential blocks connected by arrows, showing process / workflow / pipeline. Used for "how-it-works" visuals, onboarding steps, pipeline diagrams, sequential methodologies.

> Let directional connectors reveal the sequence of stages.

## 1. Composition skeleton

Sub-structures: horizontal flow (most common), vertical flow, or 2-row looping return.

| Axis | Guidance |
|---|---|
| LAYOUT | Link the stages with directional connectors (arrows or lines with arrowheads). |
| ELEMENTS | Visually consistent stages (same shape family and size); uniform connector stroke weight and arrowhead style. |
| NEGATIVE SPACE | Generous breathing room around the flow so stages do not touch edges and connectors stay uncluttered. |
| DIRECTIONAL CLARITY | Flow direction is unambiguous. |

## 2. Text-policy variants

- **`text_policy: none`**: each stage holds one iconic symbol only; SVG overlays stage labels externally.
- **`text_policy: embedded`**: each stage carries a short keyword in the required script ([`image-generator.md`](../image-generator.md) §5).
