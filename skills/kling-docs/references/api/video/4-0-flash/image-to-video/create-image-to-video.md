# Image to Video - Create Task

> Source: https://kling.ai/document-api/api/video/4-0-flash/image-to-video
> Locale: en
> Current Tab: Image to Video - Create Task
> Sibling Tabs: Text to Video / Image to Video / Omni Video Generation / Element Management
> This content is optimized for LLMs. In-page tabs are expanded and UI-only controls are omitted.

## Create Task

### API Overview

- Method: `POST`
- Path: `/image-to-video/kling-4.0-flash`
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
| `contents` | array | Yes | - | - | Reference input collection, such as prompt and images |
| `contents[].type` | string | Yes | - | `prompt`, `first_frame` | Input type. Supports: prompt, first frame |
| `settings` | object | No | - | - | Output configuration-related parameters, such as resolution, duration, etc |
| `settings.resolution` | string | No | `720p` | `720p` | The resolution of the generated video |
| `settings.duration` | int | No | - | `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `14`, `15`, `16`, `17`, `18`, `19`, `20` | Target duration of the generated video, in seconds. Integer values are supported. |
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
      "url": "string"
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
- `contents[].type.prompt`: > **The Kling 4.0 Flash Image-to-Video endpoint uses the first-frame image as the starting point of the video. Use the prompt to describe subsequent character actions, camera movement, and changes in the scene.**
  >
  > 
  > 1. **Describe what happens after the first frame.** Specify how characters or objects move and how the scene develops. For example: “The character slowly turns toward the window as the trees outside move backward with the train’s motion.”
  >
  > 
  > 2. **Specify actions and camera movement.** Describe camera movements such as pushing in, pulling back, tracking, or panning, and identify the aspects of the characters’ appearance, the setting, and the visual style that should remain consistent. For more details, see the [Kling 4.0 & Kling 4.0 Flash User Guide](../../../usage-guide/kling-4-0.md).
  >
  > 
  > 3. **This endpoint supports first-frame-to-video generation only. To combine reference images, videos, or elements, use the Omni Reference Generation endpoint.**
- `contents[].type.first_frame`: First frame reference image
- `contents[].type.first_frame`: Defined in JSON format, as follows:
- `contents[].type.first_frame`: ```json
  {
    "type": "string", // Frame image identifier. Must match enum values: first_frame; required
    "url": "string" // The content of the input can be provided via URL or Base64; required
  }
  ```
- `contents[].type.first_frame`: Image format: .jpg, .jpeg, .png.
- `contents[].type.first_frame`: The size of the image file cannot exceed 30MB.
- `contents[].type.first_frame`: The width and height dimensions of the image should not be less than 300px, and the aspect ratio of the image should be between 2:5 and 5:2.
- `contents[].type.first_frame`: Only first-frame-to-video generation is supported.
- `settings.resolution`: 720p: output video with a resolution of 720p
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

#### First Frame to Video

```bash
curl --location 'https://api-singapore.klingai.com/image-to-video/kling-4.0-flash' \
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
      "resolution": "720p",
      "duration": 16
    },
    "options": {
      "callback_url": "https://xxx/callback",
      "external_task_id": "",
      "watermark_info": {
        "enabled": true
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
