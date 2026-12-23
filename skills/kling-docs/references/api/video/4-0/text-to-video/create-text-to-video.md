# Text to Video - Create Task

> Source: https://kling.ai/document-api/api/video/4-0/text-to-video
> Locale: en
> Current Tab: Text to Video - Create Task
> Sibling Tabs: Text to Video / Image to Video / Omni Video Generation / Element Management / Voice Management
> This content is optimized for LLMs. In-page tabs are expanded and UI-only controls are omitted.

## Create Task

### API Overview

- Method: `POST`
- Path: `/text-to-video/kling-4.0`
- Auth: `Authorization: Bearer <API_KEY>`
- Content-Type: `application/json`

### Headers

| Field | Type | Required | Default | Enum | Description |
|---|---|---:|---|---|---|
| `Content-Type` | string | Yes | `application/json` | - | Data Exchange Format |
| `Authorization` | string | Yes | - | - | Authentication information, refer to API authentication |

### Request Body

| Field Path | Type | Required | Default | Enum | Description |
|---|---|---:|---|---|---|
| `prompt` | string | Yes | - | - | The prompt can include positive and negative descriptions |
| `settings` | object | No | - | - | Output configuration-related parameters, such as resolution, duration, etc |
| `settings.resolution` | string | No | `1080p` | `720p`, `1080p`, `4k` | The resolution of the generated video |
| `settings.dynamic_range` | string | No | `sdr` | `sdr`, `hdr` | Dynamic range of the generated video. |
| `settings.aspect_ratio` | string | No | `16:9` | `21:9`, `16:9`, `9:16`, `1:1`, `4:3`, `3:4` | The aspect ratio (width:height) of the generated video frames |
| `settings.duration` | int | No | - | `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `14`, `15`, `16`, `17`, `18`, `19`, `20`, `21`, `22`, `23`, `24`, `25`, `26`, `27`, `28`, `29`, `30` | Target duration of the generated video, in seconds. Integer values are supported. |
| `options` | object | No | - | - | General configurations, such as callback address, whether to include watermark, etc |
| `options.callback_url` | string | No | - | - | Callback notification URL for task result |
| `options.external_task_id` | string | No | - | - | Customized Task ID |
| `options.watermark_info` | object | No | - | - | Whether to generate watermarked results simultaneously |
| `options.watermark_info.enabled` | boolean | No | `false` | - | true: generate watermarked result; false: do not generate |

#### Request Body Field Notes

- `prompt`: English-only input supports up to 26,000 characters, and non-English-only input supports up to 11,000 characters. Mixed input must satisfy E / 26000 + N / 11000 <= 1, where E is the number of English characters and N is the number of non-English characters.
- `prompt`: > **The Kling 4.0 Text-to-Video endpoint generates videos from prompts that describe scene content, character actions, camera movement, event sequences, and visual style.**
  >
  > 
  > 1. **Define the scene.** Describe the characters, setting, visual style, and lighting. For example: “A man in a white shirt walks along a beach at sunset, in a realistic cinematic style.”
  >
  > 
  > 2. **Describe actions and camera movement.** Specify how characters or objects move, how the camera follows them, and the order of events. For a sequence with multiple stages, describe each stage in chronological order. For more details, see the [Kling 4.0 & Kling 4.0 Flash User Guide](../../../usage-guide/kling-4-0.md).
  >
  > 
  > 3. **This endpoint generates videos from text prompts. To provide reference images, videos, or elements, use the Omni Reference Generation endpoint.**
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
- `settings.duration`: The final target duration is used to bill the output video. It is returned as usage.output_duration in the task query response and as output_duration in deduction details. Use output_duration when calculating the cost, and apply the corresponding [billing rules](../../../../pricing/base/video.md).
- `options.callback_url`: If configured, the server will actively notify when the task status changes
- `options.callback_url`: For specific message schema, see [Callback Protocol](../../../get-started/callbacks.md)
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

#### Text to Video

```bash
curl --location 'https://api-singapore.klingai.com/text-to-video/kling-4.0' \
  --header 'Content-Type: application/json' \
  --header "Authorization: Bearer ${KLING_API_KEY}" \
  --data '{
    "prompt": "A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train.",
    "settings": {
      "duration": 10,
      "resolution": "1080p",
      "aspect_ratio": "16:9"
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
  "message": "Invalid parameter: prompt",
  "request_id": "string"
}
```
