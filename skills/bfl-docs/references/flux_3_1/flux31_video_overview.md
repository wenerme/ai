---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bfl.ml/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# FLUX 3.1 Video

> Generate and edit video with synchronized audio using FLUX 3.1 Video, combining up to 8 images, video clips, and audio references in one request.

![FLUX 3.1 Video: Anything in. Film out.](https://cdn.sanity.io/images/2gpum2i6/production/14f2acaa7a28441d9302e7a613257748951f01cc-2400x816.webp)

# FLUX 3.1 Video

Generate and edit video with synchronized audio. Mix up to 8 images, video clips, and audio tracks with Omni Reference, animate a start frame, or generate from text.

[Try FLUX 3.1 Video in FLUX Studio](https://flux.bfl.ai/studio/create?model=flux-3.1-video)

> [card] [Omni Reference](https://docs.bfl.ml/flux_3_1/flux31_video_references.md)
>
> Mix images, video clips, and audio tracks to keep characters, products, motion, and voices consistent across scenes.

> [card] [Edit and animate](https://docs.bfl.ml/flux_3_1/flux31_video_edit_and_animate.md)
>
> Edit existing clips with a prompt, animate a `start_frame`, or generate from text.

> [card] [Quality and speed](#quality-and-speed)
>
> Pick `quality` (default) for highest fidelity or `fast` for quicker previews.

> [card] [Sizing and aspect ratios](#sizing)
>
> Render in `hd`, `fhd`, `qhd`, or `uhd` across 8 aspect ratios (`21:9` to `9:21`), or use `auto`.

## Quickstart

One endpoint handles every workflow: pass `references` for Omni Reference or video editing, `start_frame` for image-to-video, or neither for text-to-video.

Set `BFL_API_KEY` from the [BFL dashboard](https://dashboard.bfl.ai), then submit a request:

```python Python theme={null}
import os
import requests

response = requests.post(
    "https://api.bfl.ai/v1/flux-3.1-video",
    headers={"x-key": os.environ["BFL_API_KEY"], "Content-Type": "application/json"},
    json={
        "prompt": "The wooden fox traveler from image 1 walks across the sunlit harbor pier from image 2, warm light reflecting on the water. Slow tracking shot; use audio 1 as the score.",
        "references": [
            {"type": "image", "url": "https://cdn.sanity.io/images/2gpum2i6/production/36440e8bd0942d2b3c0eca0129e0a5ef90eca8f9-1455x1081.png"},
            {"type": "image", "url": "https://cdn.sanity.io/images/2gpum2i6/production/55a360867b5624514aaa82e4607c522ed615345b-1360x768.png"},
            {"type": "audio", "url": "https://cdn.sanity.io/files/2gpum2i6/production/e1af888c1c430fb3ca558b87917a405cdc555759.mp3"},
        ],
        "aspect_ratio": "16:9",
        "duration": 6,
    },
    timeout=60,
)
response.raise_for_status()
print(response.json())
```

```bash cURL theme={null}
curl --fail-with-body https://api.bfl.ai/v1/flux-3.1-video \
  -H "x-key: $BFL_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "The wooden fox traveler from image 1 walks across the sunlit harbor pier from image 2, warm light reflecting on the water. Slow tracking shot; use audio 1 as the score.",
    "references": [
      {"type": "image", "url": "https://cdn.sanity.io/images/2gpum2i6/production/36440e8bd0942d2b3c0eca0129e0a5ef90eca8f9-1455x1081.png"},
      {"type": "image", "url": "https://cdn.sanity.io/images/2gpum2i6/production/55a360867b5624514aaa82e4607c522ed615345b-1360x768.png"},
      {"type": "audio", "url": "https://cdn.sanity.io/files/2gpum2i6/production/e1af888c1c430fb3ca558b87917a405cdc555759.mp3"}
    ],
    "aspect_ratio": "16:9",
    "duration": 6
  }'
```

Poll the returned `polling_url` until `status` is `Ready`:

```bash cURL theme={null}
curl "$POLLING_URL" -H "x-key: $BFL_API_KEY"
```

> [!WARNING]
>
> Download `result.sample` as soon as `status` is `Ready` because signed URLs expire after **1 hour**. Always check `status` in the JSON body; failed tasks can return HTTP `503`.

> [accordion] Complete clients: submit, poll, and save
>
> Each client submits a prompt, polls until the task finishes, and saves the `.mp4`. The Python `generate_video()` helper is reused in the examples across the FLUX 3.1 Video guides. The cURL client requires `jq`.
>
> ```python Python theme={null}
> import os
> import time
> import requests
>
> API_KEY = os.environ["BFL_API_KEY"]
>
>
> def generate_video(payload: dict, name: str = "flux31_video") -> str:
>     submit = requests.post(
>         "https://api.bfl.ai/v1/flux-3.1-video",
>         headers={"x-key": API_KEY, "Content-Type": "application/json"},
>         json=payload,
>         timeout=60,
>     )
>     submit.raise_for_status()
>     polling_url = submit.json()["polling_url"]
>
>     while True:
>         time.sleep(2.0)
>         poll = requests.get(polling_url, headers={"x-key": API_KEY}, timeout=60)
>         result = poll.json()
>         if result.get("status") not in ("Pending", "Generating"):
>             break
>     if result.get("status") != "Ready":
>         raise RuntimeError(result)
>
>     video = requests.get(result["result"]["sample"], timeout=180)
>     video.raise_for_status()
>     out = f"{name}.mp4"
>     with open(out, "wb") as f:
>         f.write(video.content)
>     return out
>
>
> generate_video({
>     "prompt": "A red fox trots through a snowy forest at dawn, paws crunching in the snow, crisp winter air.",
>     "mode": "fast",
>     "aspect_ratio": "16:9",
>     "duration": 6,
> })
> ```
>
> ```javascript JavaScript theme={null}
> // Node.js 18+
> import { writeFile } from "node:fs/promises";
>
> const headers = { "x-key": process.env.BFL_API_KEY, "Content-Type": "application/json" };
>
> const submit = await fetch("https://api.bfl.ai/v1/flux-3.1-video", {
>   method: "POST",
>   headers,
>   body: JSON.stringify({
>     prompt: "A red fox trots through a snowy forest at dawn, paws crunching in the snow.",
>     mode: "fast",
>     aspect_ratio: "16:9",
>     duration: 6,
>   }),
> });
> if (!submit.ok) throw new Error(await submit.text());
> const { polling_url } = await submit.json();
>
> let result;
> do {
>   await new Promise((resolve) => setTimeout(resolve, 2000));
>   const poll = await fetch(polling_url, { headers });
>   result = await poll.json();
> } while (["Pending", "Generating"].includes(result.status));
> if (result.status !== "Ready") throw new Error(JSON.stringify(result));
>
> const video = await fetch(result.result.sample);
> if (!video.ok) throw new Error(`Download failed: ${video.status}`);
> await writeFile("flux31_video.mp4", Buffer.from(await video.arrayBuffer()));
> ```
>
> ```bash cURL theme={null}
> set -euo pipefail
>
> SUBMIT=$(curl -sS --fail-with-body https://api.bfl.ai/v1/flux-3.1-video \
>   -H "x-key: $BFL_API_KEY" \
>   -H "Content-Type: application/json" \
>   -d '{
>     "prompt": "A red fox trots through a snowy forest at dawn, paws crunching in the snow.",
>     "mode": "fast",
>     "aspect_ratio": "16:9",
>     "duration": 6
>   }')
> POLLING_URL=$(echo "$SUBMIT" | jq -er '.polling_url // empty')
> [ -n "$POLLING_URL" ] || { echo "$SUBMIT" >&2; exit 1; }
>
> while true; do
>   RESULT=$(curl -sS "$POLLING_URL" -H "x-key: $BFL_API_KEY")
>   STATUS=$(echo "$RESULT" | jq -er '.status // empty')
>   [[ "$STATUS" =~ ^(Pending|Generating)$ ]] || break
>   sleep 2
> done
>
> if [ "$STATUS" = "Ready" ]; then
>   curl -sS --fail-with-body -o flux31_video.mp4 "$(echo "$RESULT" | jq -er .result.sample)"
> else
>   echo "$RESULT" >&2
>   exit 1
> fi
> ```

## Quality and speed

Use `mode` to choose between speed and fidelity. Both modes support every workflow, resolution, and reference type; `"quality"` is the default.

| Mode | Best for |
| - | - |
| `"quality"` (default) | Final renders, multi-reference scenes, and multi-cut clips |
| `"fast"` | Quick previews, prompt iteration, and low-latency workflows |

Same two image references and prompt rendered in both modes:

<video src="https://cdn.sanity.io/files/2gpum2i6/production/e3bc110d8fafdccbfda94ff2084f70bbf5ac9e30.mp4" poster="https://cdn.sanity.io/images/2gpum2i6/production/2c13917736ab78f0695fd8a3d86bc27a1acca4e7-1280x704.jpg" autoPlay loop playsInline preload="metadata" aria-label="Man in dark suit riding a red mini pocket bike down an elevated Tokyo expressway rendered in fast mode" />

mode: "fast"

<video src="https://cdn.sanity.io/files/2gpum2i6/production/d485d9519477055fba518e6a49ee7817117f07c0.mp4" poster="https://cdn.sanity.io/images/2gpum2i6/production/9c8be3f097ecb5bfe35ee06063fd4a8544951513-1280x704.jpg" autoPlay loop playsInline preload="metadata" aria-label="Man in dark suit riding a red mini pocket bike down an elevated Tokyo expressway rendered in quality mode" />

mode: "quality"

> [!NOTE]
>
> **Coming from FLUX 3 Video?** `mode` now picks `"quality"` or `"fast"` rather than the task type. `start_frame` replaces `keyframes` (single opening frame only), and `start_video`, `draft`, and `generate_audio` are removed: pass clips through `references`, and every video renders with synchronized audio.

## Sizing

`aspect_ratio` and `duration` default to `"auto"` (inferred from your inputs), and `resolution` defaults to `"hd"`. Higher resolutions (`fhd`, `qhd`, `uhd`) take longer to render.

| Aspect ratio | `hd` | `fhd` | `qhd` | `uhd` |
| - | - | - | - | - |
| `16:9` | 1280 × 704 | 1920 × 1088 | 2560 × 1440 | 3840 × 2176 |
| `9:16` | 704 × 1280 | 1088 × 1920 | 1440 × 2560 | 2176 × 3840 |
| `1:1` | 960 × 960 | 1440 × 1440 | 1920 × 1920 | 2880 × 2880 |

> [accordion] All other aspect ratios (21:9, 2:1, 4:3, 3:4, 9:21)
>
> | Aspect ratio | `hd` | `fhd` | `qhd` | `uhd` |
> | - | - | - | - | - |
> | `21:9` | 1440 × 608 | 2176 × 928 | 2912 × 1248 | 4352 × 1856 |
> | `2:1` | 1344 × 672 | 2016 × 1024 | 2720 × 1376 | 4032 × 2048 |
> | `4:3` | 1088 × 800 | 1632 × 1216 | 2176 × 1632 | 3264 × 2432 |
> | `3:4` | 800 × 1088 | 1216 × 1632 | 1632 × 2176 | 2432 × 3264 |
> | `9:21` | 608 × 1440 | 928 × 2176 | 1248 × 2912 | 1856 × 4352 |

All dimensions are multiples of 32, so outputs differ slightly from broadcast sizes (for example, 16:9 `hd` is 1280 × 704, not 1280 × 720). Crop the output if you need exact dimensions.

## Limits and responses

### Limits

| Constraint | Value |
| - | - |
| Output | MP4 at 24 fps, always with synchronized audio |
| Duration (`duration`) | Whole seconds `5` to `20`, or `"auto"` (default) |
| References (`references`) | 1–8 total (`image`, `video`, `audio`); ≤ 20 MB image/audio, ≤ 50 MB video; first 20 s used |
| Start frame (`start_frame`) | Single opening image (URL or base64, ≤ 20 MB); cannot be combined with `references` |
| Moderation (`safety_tolerance`) | `0` (strictest) to `4`, default `2` |

### Polling and webhooks

Without a webhook, submit returns `id` and `polling_url`. With `webhook_url` (and optional `webhook_secret`), submit omits `polling_url` and posts the finished result to your webhook with `X-Webhook-Secret`.

| Status | Next step |
| - | - |
| `Pending`, `Generating` | Keep polling `polling_url` |
| `Ready` | Download `result.sample` within 1 hour |
| `Request Moderated`, `Content Moderated` | Blocked by moderation; edit the prompt or inputs and retry |
| `Error` | Check the error message (also returned when duration + references exceed the request budget) |
| `Task not found` | Check the task ID and `polling_url`, or resubmit if expired |

See the [API reference](../api-reference/utility/generate-a-video-with-flux-3-1.md) for the full request schema, [Errors](../api_integration/errors.md) for shared HTTP codes (`402`, `422`, `429`), and [Integration guidelines](../api_integration/integration_guidelines.md) for retry patterns.

## Keep exploring

> [card] [API reference](../api-reference/utility/generate-a-video-with-flux-3-1.md)
>
> Full request schema, validation rules, and cURL examples for FLUX 3.1 Video.

> [card] [Omni Reference prompting guide](https://docs.bfl.ml/guides/prompting_video_omni_reference.md)
>
> Role assignment, motion transfer, audio reuse vs voice cloning, and editing tips.

> [card] [Try in FLUX Studio](https://flux.bfl.ai/studio/create?model=flux-3.1-video)
>
> Run FLUX 3.1 Video in your browser with Omni Reference support.

> [card] [Pricing](../quick_start/pricing.md)
>
> Compare per-second video rates and billing across BFL endpoints.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
