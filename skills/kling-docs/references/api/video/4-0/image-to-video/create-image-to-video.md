# Image to Video - Create Task

> Source: https://kling.ai/document-api/api/video/4-0/image-to-video
> Locale: en
> Current Tab: Image to Video - Create Task
> Sibling Tabs: Text to Video / Image to Video / Omni Video Generation / Element Management / Voice Management
> This content is optimized for LLMs. In-page tabs are expanded and UI-only controls are omitted.

## Create Task

### API Overview

- Method: `POST`
- Path: `/image-to-video/kling-4.0`
- Auth: `Authorization: Bearer <API_KEY>`
- Content-Type: `application/json`

### Description

Supports video generation from multiple keyframes, including first frame, middle frame and last frame, with up to 10 images per request.

### Headers

| Field | Type | Required | Default | Enum | Description |
|---|---|---:|---|---|---|
| `Content-Type` | string | Yes | `application/json` | - | Data Exchange Format |
| `Authorization` | string | Yes | - | - | Authentication information, refer to API authentication |

### Request Body

| Field Path | Type | Required | Default | Enum | Description |
|---|---|---:|---|---|---|
| `contents` | array | Yes | - | - | Reference input collection, such as prompt and images |
| `contents[].type` | string | Yes | - | `prompt`, `first_frame`, `middle_frame`, `last_frame` | Input type. Supports: prompt, first frame, middle frame and last frame |
| `settings` | object | No | - | - | Output configuration-related parameters, such as resolution, duration, etc |
| `settings.resolution` | string | No | `1080p` | `720p`, `1080p`, `4k` | The resolution of the generated video |
| `settings.dynamic_range` | string | No | `sdr` | `sdr`, `hdr` | Dynamic range of the generated video. |
| `settings.duration` | int | No | - | `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `14`, `15`, `16`, `17`, `18`, `19`, `20`, `21`, `22`, `23`, `24`, `25`, `26`, `27`, `28`, `29`, `30` | Target duration of the generated video, in seconds. Integer values are supported. |
| `options` | object | No | - | - | General configurations, such as callback address, whether to include watermark, etc |
| `options.callback_url` | string | No | - | - | Callback notification URL for task result |
| `options.external_task_id` | string | No | - | - | Customized Task ID |
| `options.watermark_info` | object | No | - | - | Whether to generate watermarked results simultaneously |
| `options.watermark_info.enabled` | boolean | No | `false` | - | true: generate watermarked result; false: do not generate |

#### Request Body Field Notes

- `contents`: The reference format is as follows, with detailed parameter descriptions provided below:
- `contents`: ```json
  "contents": [
    {
      "type": "prompt",
      "text": "string"
    },
    {
      "type": "first_frame",
      "url": "string",
      "id": "string"
    },
    {
      "type": "middle_frame",
      "url": "string",
      "id": "string"
    },
    {
      "type": "last_frame",
      "url": "string",
      "id": "string"
    }
  ]
  ```
- `contents[].type.prompt`: The prompt can include positive and negative descriptions
- `contents[].type.prompt`: English-only input supports up to 26,000 characters, and non-English-only input supports up to 11,000 characters. Mixed input must satisfy E / 26000 + N / 11000 <= 1, where E is the number of English characters and N is the number of non-English characters.
- `contents[].type.prompt`: Defined in JSON format, as follows:
- `contents[].type.prompt`: ```json
  {
    "type": "prompt", // Input type, fixed parameter value: prompt; required
    "text": "string" // Text prompt content; required
  }
  ```
- `contents[].type.prompt`: > **The Kling 4.0 image-to-video API accepts first-frame, middle-frame, and last-frame images. Use the prompt to describe character actions, camera movements, and transitions between frames to generate the desired video.**
  >
  > 
  > 1. Specify each image’s type and assign a reference id. In `contents`, use the image object’s `type` field to identify it as `first_frame`, `middle_frame`, or `last_frame`. We recommend also assigning an `id` so you can reference the image using `@id` in the prompt and describe its content and role. For example, assign `"id": "frame_1"`, `"id": "frame_2"`, and `"id": "frame_3"` to the `first_frame`, `middle_frame`, and `last_frame` image objects, respectively, then reference them as `@frame_1`, `@frame_2`, and `@frame_3`. The order in which keyframe images are provided must match the order in which they are referenced in the prompt.
  >
  > 
  > 2. Describe visual changes in sequence. Reference and describe the images in the order they should appear in the video, with the first frame at the beginning and the last frame at the end. For example: “Start with the scene in `@frame_1`. The character slowly stands up, transitioning to the standing pose in `@frame_2`, then walks toward the window. End with the scene in `@frame_3`.” For more details, see the [Kling 4.0 & Kling 4.0 Flash Usage Guide](../../../usage-guide/kling-4-0.md).
  >
  > 
  > 3. This API uses keyframes to control video generation. To provide reference videos, elements, or other reference assets, use the Omni reference-to-video API.
- `contents[].type.first_frame / middle_frame / last_frame`: Keyframe image reference input
- `contents[].type.first_frame / middle_frame / last_frame`: Defined in JSON format, as follows:
- `contents[].type.first_frame / middle_frame / last_frame`: ```json
  {
    "type": "string", // Frame image identifier. Must match enum values: first_frame, middle_frame, last_frame; required
    "url": "string", // The content of the input can be provided via URL or Base64; required
    "id": "string" // Reference ID for this input, used to reference it in the prompt (for example, @image_1); must be unique within the task; optional
  }
  ```
- `contents[].type.first_frame / middle_frame / last_frame`: Image format: .jpg, .jpeg, .png.
- `contents[].type.first_frame / middle_frame / last_frame`: The size of the image file cannot exceed 30MB.
- `contents[].type.first_frame / middle_frame / last_frame`: The width and height dimensions of the image should not be less than 300px, and the aspect ratio of the image should be between 2:5 and 5:2.
- `contents[].type.first_frame / middle_frame / last_frame`: Maximum number of images: 10.
- `contents[].type.first_frame / middle_frame / last_frame`: When `first_frame`, `middle_frame`, and `last_frame` are provided together, arrange the images in `contents` in that order. If multiple middle frames are provided, arrange them in the order they should appear in the video. We recommend referencing image IDs in the prompt using `@id` and describing each image’s role.
- `settings.resolution`: 720p: output video with a resolution of 720p
- `settings.resolution`: 1080p: output video with a resolution of 1080p
- `settings.resolution`: 4k: output video with a resolution of 4K
- `settings.resolution`: Output resolution is controlled by this parameter. Mentioning "4K", "1080p", or "720p" only in the prompt does not enable the corresponding output settings.
- `settings.dynamic_range`: sdr: Standard dynamic range. Generates an SDR video.
  - hdr: High dynamic range. Generates an HDR video.
- `settings.dynamic_range`: Defaults to sdr if omitted. hdr is supported only when settings.resolution is 1080p or 4k. The output dynamic range is controlled by this parameter. Mentioning "HDR" only in the prompt does not enable HDR output.
- `settings.duration`: When this parameter is set, its value takes precedence over any duration requested in the prompt.
- `settings.duration`: When this parameter is omitted, the model uses an explicit duration identified in the prompt. For example, "Generate a 15-second video" sets the target duration to 15 seconds.
- `settings.duration`: When this parameter is omitted and no explicit duration is identified in the prompt, the default is 10 seconds.
- `settings.duration`: The final target duration is used to bill the output video. It is returned as usage.output_duration in the task query response and as output_duration in deduction details. Use output_duration when calculating the cost, and apply the corresponding [billing rules](https://kling.ai/document-api/pricing/base/video).
- `options.callback_url`: If configured, the server will actively notify when the task status changes
- `options.callback_url`: For specific message schema, see [Callback Protocol](https://kling.ai/document-api/api/get-started/callbacks)
- `options.external_task_id`: Will not overwrite the system-generated task ID, but can be used for task queries
- `options.external_task_id`: Must be unique within a single user account
- `options.watermark_info`: Defined through the enabled parameter:
  ```json
  "watermark_info": {
    "enabled": false // true: generate watermarked result; false: do not generate; default: false
  }
  ```
- `options.watermark_info`: Custom watermarks are not currently supported

### Response Body

| Field Path | Type | Description |
|---|---|---|
| `code` | int | Error code. See Error Codes for details |
| `message` | string | Error information |
| `request_id` | string | Request ID, generated by the system |
| `data` | object | Response data |
| `data.id` | string | The task ID generated by the system |
| `data.status` | string | Task status, Enum values: submitted, processing, succeeded, failed |
| `data.create_time` | long | Task creation time, Unix timestamp, unit ms |
| `data.update_time` | long | Task update time, Unix timestamp, unit ms |
| `data.external_id` | string | The custom task ID for this task (if any) |

### Request Example

#### First Frame

```bash
curl --location 'https://api-singapore.klingai.com/image-to-video/kling-4.0' \
  --header 'Content-Type: application/json' \
  --header "Authorization: Bearer ${KLING_API_KEY}" \
  --data '{
    "contents": [
      {
        "type": "prompt",
        "text": "A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train."
      },
      {
        "type": "first_frame",
        "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release_note/image_25.png"
      }
    ],
    "settings": {
      "resolution": "1080p",
      "duration": 10
    },
    "options": {
      "callback_url": "https://xxx/callback",
      "external_task_id": "",
      "watermark_info": {
        "enabled": false
      }
    }
  }'
```

#### Multiple Keyframes

```bash
curl --location 'https://api-singapore.klingai.com/image-to-video/kling-4.0' \
  --header "Authorization: Bearer ${KLING_API_KEY}" \
  --header 'Content-Type: application/json' \
  --data-raw '{
    "contents": [
      {
        "type": "prompt",
        "text": "A cinematic, photorealistic fashion video. Begin with the female model in @image_1, preserving her facial features, hairstyle, clothing, and accessories. She moves naturally and gracefully, transitioning smoothly into the pose and composition shown in @image_2. Continue the motion toward the final pose and scene shown in @image_3. Ensure seamless transitions between all three keyframes, with realistic body movements, natural facial expressions, consistent character identity, and coherent lighting. Smooth camera movement, premium fashion commercial aesthetic. Avoid abrupt cuts, distorted anatomy, and unnatural motion."
      },
      {
        "type": "first_frame",
        "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/file_size/person-ref-pad-2x3-2MB.jpg",
        "id": "image_1"
      },
      {
        "type": "middle_frame",
        "url": "https://p4-kling.klingai.com/kcdn/cdn-kcdn112452/chrome-plugin-upload/2026-10-13/1791892036356.caca59ef0c55e171.png",
        "id": "image_2"
      },
      {
        "type": "last_frame",
        "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/chrome-plugin-upload/2026-10-13/1791892087071.f32f7a727b1832bf.png",
        "id": "image_3"
      }
    ],
    "options": {
      "external_task_id": "i2v_v4_three_frames_1013",
      "watermark_info": {
        "enabled": false
      }
    }
  }'
```

### Response Example

```json
{
  "code": 0, // Error code. See Error Codes for details
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system
  "data": {
    "id": "string", // The task ID generated by the system
    "status": "string", // Task status, Enum values: submitted, processing, succeeded, failed
    "create_time": 1781080778802, // Task creation time, Unix timestamp, unit ms
    "update_time": 1781080794151, // Task update time, Unix timestamp, unit ms
    "external_id": "string" // The custom task ID for this task (if any)
  }
}
```

### Error Response Example

```json
{
  "code": 1201, // Invalid parameter. See Error Codes for details
  "message": "Invalid parameter: contents",
  "request_id": "string"
}
```
