---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.ppio.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Generate videos

> Create a video generation task from a prompt, a first frame or reference material, poll the query endpoint, read the result, and regenerate a clip.

> [!NOTE]
>
> The reference documents this protocol under `/v3/minimax-en/`. Both `/v3/minimax/` and `/v3/minimax-en/` reach the same service; the reference prefix is authoritative when the two differ.

Video generation runs as an asynchronous task. A create request returns a task ID, the query endpoint reports progress, and a finished task carries a temporary link to the video. A request takes a text prompt and, depending on the model, a first frame, a last frame, reference images, a reference video or reference audio.

## How video generation works

**1. Create a task**

Send the prompt and the input material to the create endpoint. Save the `task_id` from the response; it is the only handle on the task.

**2. Poll the task**

Call the query endpoint with the task ID. A task in `queued` or `running` is still working. A task in `succeeded` holds the video URL in `task.content.url`. A task in `failed` or `cancelled` is finished and does not change again.

**3. Download the video**

Fetch `task.content.url` and store the file. The link expires. If it has expired, query the task again to receive a new one.

## Create a task

All three input styles use the same endpoint, `https://api.ppio.com/v3/minimax/v2/video_generation`. The `content` array and the `role` values decide which style applies.

> [tab] Text to video
>
> Send a text item and a fixed aspect ratio. Text to video requires `ratio` and cannot use `adaptive`.
>
> ```bash cURL theme={null}
> curl "https://api.ppio.com/v3/minimax/v2/video_generation" \
>   -H "Content-Type: application/json" \
>   -H "Authorization: Bearer ${PPIO_API_KEY}" \
>   -d '{
>     "model": "MiniMax-H3",
>     "content": [
>       {
>         "type": "text",
>         "text": "A cinematic product video on a clean studio table, soft daylight"
>       }
>     ],
>     "resolution": "768P",
>     "duration": 4,
>     "ratio": "16:9"
>   }'
> ```
>
> ```python Python theme={null}
> import os
>
> import requests
>
> response = requests.post(
>     "https://api.ppio.com/v3/minimax/v2/video_generation",
>     headers={
>         "Authorization": f"Bearer {os.environ['PPIO_API_KEY']}",
>         "Content-Type": "application/json",
>     },
>     json={
>         "model": "MiniMax-H3",
>         "content": [
>             {
>                 "type": "text",
>                 "text": "A cinematic product video on a clean studio table, soft daylight",
>             }
>         ],
>         "resolution": "768P",
>         "duration": 4,
>         "ratio": "16:9",
>     },
>     timeout=30,
> )
> response.raise_for_status()
> print(response.json()["task_id"])
> ```

> [tab] First frame
>
> Add an image item with `role` set to `first_frame`. A `last_frame` item can follow it, so the video starts and ends on the supplied pictures. Image input fixes the aspect ratio, so `ratio` is treated as `adaptive`.
>
> ```bash cURL theme={null}
> curl "https://api.ppio.com/v3/minimax/v2/video_generation" \
>   -H "Content-Type: application/json" \
>   -H "Authorization: Bearer ${PPIO_API_KEY}" \
>   -d '{
>     "model": "MiniMax-H3",
>     "content": [
>       {
>         "type": "text",
>         "text": "Animate the subject naturally and keep the composition stable"
>       },
>       {
>         "type": "image_url",
>         "image_url": {
>           "url": "https://your-cdn.example.com/first-frame.png"
>         },
>         "role": "first_frame"
>       }
>     ],
>     "resolution": "768P",
>     "duration": 4,
>     "ratio": "adaptive"
>   }'
> ```
>
> ```python Python theme={null}
> import os
>
> import requests
>
> response = requests.post(
>     "https://api.ppio.com/v3/minimax/v2/video_generation",
>     headers={
>         "Authorization": f"Bearer {os.environ['PPIO_API_KEY']}",
>         "Content-Type": "application/json",
>     },
>     json={
>         "model": "MiniMax-H3",
>         "content": [
>             {
>                 "type": "text",
>                 "text": "Animate the subject naturally and keep the composition stable",
>             },
>             {
>                 "type": "image_url",
>                 "image_url": {"url": "https://your-cdn.example.com/first-frame.png"},
>                 "role": "first_frame",
>             },
>         ],
>         "resolution": "768P",
>         "duration": 4,
>         "ratio": "adaptive",
>     },
>     timeout=30,
> )
> response.raise_for_status()
> print(response.json()["task_id"])
> ```

> [tab] Reference material
>
> Give the model images, a video or audio to draw style and subject from, each with its own `role`. Reference material and frame modes cannot be combined in one request.
>
> ```bash cURL theme={null}
> curl "https://api.ppio.com/v3/minimax/v2/video_generation" \
>   -H "Content-Type: application/json" \
>   -H "Authorization: Bearer ${PPIO_API_KEY}" \
>   -d '{
>     "model": "MiniMax-H3",
>     "content": [
>       {
>         "type": "text",
>         "text": "Create a product demonstration while keeping the reference style"
>       },
>       {
>         "type": "image_url",
>         "image_url": {
>           "url": "https://your-cdn.example.com/product.png"
>         },
>         "role": "reference_image"
>       },
>       {
>         "type": "video_url",
>         "video_url": {
>           "url": "https://your-cdn.example.com/reference.mp4"
>         },
>         "role": "reference_video"
>       },
>       {
>         "type": "audio_url",
>         "audio_url": {
>           "url": "https://your-cdn.example.com/reference.mp3"
>         },
>         "role": "reference_audio"
>       }
>     ],
>     "resolution": "2K",
>     "duration": 6,
>     "ratio": "16:9"
>   }'
> ```
>
> ```python Python theme={null}
> import os
>
> import requests
>
> response = requests.post(
>     "https://api.ppio.com/v3/minimax/v2/video_generation",
>     headers={
>         "Authorization": f"Bearer {os.environ['PPIO_API_KEY']}",
>         "Content-Type": "application/json",
>     },
>     json={
>         "model": "MiniMax-H3",
>         "content": [
>             {
>                 "type": "text",
>                 "text": "Create a product demonstration while keeping the reference style",
>             },
>             {
>                 "type": "image_url",
>                 "image_url": {"url": "https://your-cdn.example.com/product.png"},
>                 "role": "reference_image",
>             },
>             {
>                 "type": "video_url",
>                 "video_url": {"url": "https://your-cdn.example.com/reference.mp4"},
>                 "role": "reference_video",
>             },
>             {
>                 "type": "audio_url",
>                 "audio_url": {"url": "https://your-cdn.example.com/reference.mp3"},
>                 "role": "reference_audio",
>             },
>         ],
>         "resolution": "2K",
>         "duration": 6,
>         "ratio": "16:9",
>     },
>     timeout=30,
> )
> response.raise_for_status()
> print(response.json()["task_id"])
> ```

**model** `string` *required*

The model that generates the video. Browse the [model library](https://ppio.ai/models) for the models that support video generation.

**content** `array` *required*

The inputs for the request. Every request needs at least one non-empty text item; each text item holds up to 7000 characters.

**properties**

**content\[].type** `string` *required*

`text`, `image_url`, `video_url` or `audio_url`.

**content\[].text** `string`

The prompt. Required on a text item.

**content\[].image\_url.url** `string`

A publicly reachable URL, `mm_file://{file_id}` or an image data URI.

**content\[].video\_url.url** `string`

A publicly reachable URL, `mm_file://{file_id}` or an MP4 data URI.

**content\[].audio\_url.url** `string`

A publicly reachable URL, `mm_file://{file_id}` or an audio data URI.

**content\[].role** `string`

`first_frame`, `last_frame`, `reference_image`, `reference_video` or `reference_audio`. A single image with no role is treated as the first frame.

**resolution** `string` *required*

`768P` or `2K` on MiniMax-H3; `480P` or `768P` on MiniMax-H3-Max, MiniMax-H3-Highspeed and MiniMax-H3-Lite.

**duration** `integer` *required*

The length of the video in whole seconds, from 4 to 15 seconds. On MiniMax-H3-Max the range starts at 5 seconds.

**ratio** `string`

`adaptive`, `21:9`, `16:9`, `4:3`, `1:1`, `3:4` or `9:16`. Required for text to video, where `adaptive` is not allowed. Image input always produces `adaptive`. With reference material the field is optional and defaults to `adaptive`; MiniMax-H3-Lite cannot take `adaptive` there and needs a fixed ratio.

> [!NOTE]
>
> `callback_url` is not supported. A request that carries it is rejected; poll the query endpoint instead.

## Check the task and get the video

Call the query endpoint with the task ID:

```bash theme={null}
curl "https://api.ppio.com/v3/minimax/v2/query/video_generation/<task-id>" \
  -H "Authorization: Bearer ${PPIO_API_KEY}"
```

A task in `queued` or `running` returns the task fields without `content`. Poll again after 10 to 30 seconds. A task in `succeeded` adds `content.url`. A task in `failed` or `cancelled` is final: fix the request and create a new task instead of polling the same ID again.

**task.id** `string`

The task ID.

**task.status** `string`

`queued`, `running`, `succeeded`, `failed` or `cancelled`.

**task.model** `string`

The model that runs the task.

**task.task\_type** `string`

`generation` for a video generated from scratch and `regeneration` for a video re-rendered from an earlier one.

**task.content.url** `string`

The link to the video, present on a successful task. The link expires, so download the video soon. Query the task again when the link has expired.

**task.error.code** `string`

The failure code, present on a failed task.

**task.error.message** `string`

The failure reason, present on a failed task.

**task.resolution** `string`

The output resolution.

**task.duration** `integer`

The output length in seconds.

**task.ratio** `string`

The aspect ratio of the output. Empty when the ratio does not apply.

**task.created\_at** `integer`

When the task was created, as a Unix timestamp.

**task.updated\_at** `integer`

When the task last changed, as a Unix timestamp.

**task.usage** `object`

The measured input and output. Empty on some failures.

**properties**

**total\_seconds** `integer`

Input length plus output length, in seconds.

**input\_seconds** `integer`

The length of the reference video input, in seconds.

**output\_seconds** `integer`

The length of the generated video, in seconds.

**input\_image\_count** `integer`

Every input image, first frame, last frame and reference images together.

**input\_audio\_seconds** `integer`

The length of the reference audio input, in seconds. Absent when the request sends no audio.

> [!NOTE]
>
> The query endpoint answers only for tasks created in the last 7 days. An older task ID is rejected.

## Regenerate a video

Regeneration re-renders a finished video at `2K`. It has its own create endpoint, `https://api.ppio.com/v3/minimax/v2/video_regeneration`, with `resolution` fixed to `2K`; the result is read from the same query endpoint, where `task.task_type` is `regeneration`.

Send one of the two input styles below, not both.

* **By source task**: pass `source_task_id`, the ID of an earlier successful generation task. The task belongs to the same team, is `succeeded`, and sits inside the query window.
* **By source video**: pass `content` with exactly one `video_url` item whose role is `base_video`, and repeat the other inputs that produced the original video. The text item must hold the prompt that was sent to the model, not a prompt written before any rewriting step.

```bash theme={null}
curl "https://api.ppio.com/v3/minimax/v2/video_regeneration" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${PPIO_API_KEY}" \
  -d '{
    "model": "MiniMax-H3",
    "source_task_id": "<generation-task-id>",
    "resolution": "2K"
  }'
```

```bash theme={null}
curl "https://api.ppio.com/v3/minimax/v2/video_regeneration" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${PPIO_API_KEY}" \
  -d '{
    "model": "MiniMax-H3",
    "content": [
      {
        "type": "video_url",
        "video_url": {
          "url": "https://your-cdn.example.com/source-768p.mp4"
        },
        "role": "base_video"
      },
      {
        "type": "text",
        "text": "The prompt that was sent to the model"
      }
    ],
    "resolution": "2K"
  }'
```

The source video must be a `768P` output with an audio track, a frame rate of 24 fps, sides that are multiples of 32, an area between 768x768 and 768x1344, and from 107 to 362 frames. `aigc_watermark` adds an AIGC watermark and defaults to `false`.

Regeneration is billed by the length of the output video, with the source video counted as input. See [Billing](billing.md).

## Input limits

Every request needs one non-empty text prompt. Frame modes and reference modes cannot be mixed.

* **Frames**: at most one `first_frame` and one `last_frame`, either alone or together.
* **Reference images**: up to 9.
* **Reference video and audio**: up to 3 of each. Each clip runs from 2 to 15 seconds, and the clips of one kind add up to the same maximum.

| Input | Formats | Maximum size | Dimensions and length | Count |
| - | - | - | - | - |
| Image | `JPG`, `JPEG`, `PNG`, `WEBP`, `HEIC`, `HEIF` | 30 MB | Width and height from 256 to 5760 px; aspect ratio from 0.4 to 2.5 | Up to 9 reference images, plus one first frame and one last frame |
| Video | `MP4`, `MOV`; `H.264/AVC` or `H.265/HEVC` video with `AAC` or `MP3` audio | 50 MB | Width and height from 256 to 5760 px; aspect ratio from 0.4 to 2.5; frame rate from 23.976 to 60 fps; length from 2 to 15 seconds | Up to 3 |
| Audio | `WAV`, `MP3` | 15 MB | Length from 2 to 15 seconds | Up to 3 |

The request body as a whole may be up to 64 MB. Base64 raises the payload size by about a third, so large inputs belong at a public URL or behind `mm_file://{file_id}`.

## Prompting tips

> [!TIP]
>
> Store the task ID outside the client process. A task outlives the connection that created it, and the ID is the only way to reach a finished video.

* Poll on a steady interval rather than in a tight loop, and give the client an overall timeout that covers the whole job.
* Download `content.url` as soon as the task succeeds. A query on the same task returns a fresh link when the old one has expired.
* The platform and the upstream model both fetch the input material, so an internal address or a link behind a sign-in does not work.
* Use a first frame and a last frame for a fixed start and end, or reference material for style, never both in one request.

## Common questions

> [accordion] Why did a video task fail?
>
> Check the failure code and message on the task, then match it to the likely cause.
>
> | Failure | Likely cause | What to change |
> | - | - | - |
> | The task times out in the queue | Congestion at a peak hour | Submit again later or outside the peak |
> | The prompt is rejected | Prohibited content | Rewrite the prompt |
> | The image input is rejected | An unsupported format or size | Convert the image to `JPEG` or `PNG`, with at least 512 px on each side |
> | A parameter is out of range | `duration`, `ratio` or `resolution` outside the model's values | Send values the model accepts |
> | The task stops on a balance error | The team balance ran out | Top up the team balance, then submit again |

> [accordion] How do I set a timeout for video generation?
>
> Video generation is asynchronous, so the timeout belongs to the polling loop rather than to one request. Set an overall wait and a poll interval that suit the model, and stop as soon as the task leaves `queued` and `running`:
>
> ```python theme={null}
> import os
> import time
>
> import requests
>
> headers = {"Authorization": f"Bearer {os.environ['PPIO_API_KEY']}"}
> deadline = time.time() + 600
>
> while time.time() < deadline:
>     response = requests.get(
>         "https://api.ppio.com/v3/minimax/v2/query/video_generation/<task-id>",
>         headers=headers,
>         timeout=30,
>     )
>     response.raise_for_status()
>     task = response.json()["task"]
>     if task["status"] == "succeeded":
>         print(task["content"]["url"])
>         break
>     if task["status"] in ("failed", "cancelled"):
>         raise RuntimeError(task)
>     time.sleep(20)
> ```
>
> Generation time varies by model, from about 30 seconds to 10 minutes. Set the overall wait from the model's own timings rather than one value for all models.


## Related topics

- [Vision Language Models](https://docs.ppio.ai/model-api/vision.md)
- [MiniMax H3](https://docs.ppio.ai/api-reference/model-apis-minimax-h3.md)
- [Rate limits](https://docs.ppio.ai/model-api/model-apis-rate-limits.md)


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
