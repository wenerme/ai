# Omni Video Generation - Create Task

> Source: https://kling.ai/document-api/api/video/4-0-flash/video-omni
> Locale: en
> Current Tab: Omni Video Generation - Create Task
> Sibling Tabs: Text to Video / Image to Video / Omni Video Generation / Element Management
> This content is optimized for LLMs. In-page tabs are expanded and UI-only controls are omitted.

## Create Task

### API Overview

- Method: `POST`
- Path: `/omni-video/kling-4.0-flash`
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
| `contents` | array | Yes | - | - | Reference input collection, including prompt, images (first_frame, refer_image), videos, Elements, etc |
| `contents[].type` | string | Yes | - | `prompt`, `first_frame`, `refer_image`, `feature_video`, `base_video`, `element` | Input type. Supports: prompt, reference images, reference videos, Element |
| `settings` | object | No | - | - | Output configuration-related parameters, such as resolution, duration, etc |
| `settings.audio` | string | No | `native` | `native`, `original` | Specifies how audio is handled in the generated video. |
| `settings.resolution` | string | No | `720p` | `720p` | The resolution of the generated video |
| `settings.aspect_ratio` | string | No | `adaptive` | `21:9`, `16:9`, `9:16`, `1:1`, `4:3`, `3:4`, `adaptive` | The aspect ratio (width:height) of the generated video frames |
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
      "url": "string",
      "id": "string"
    },
    {
      "type": "refer_image",
      "url": "string",
      "id": "string"
    },
    {
      "type": "feature_video",
      "url": "string",
      "id": "string"
    },
    {
      "type": "base_video",
      "url": "string",
      "id": "string"
    },
    {
      "type": "element",
      "element_id": "string",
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
- `contents[].type.prompt`: > **The Kling 4.0 and Kling 4.0 Flash APIs support multi-reference video generation and video editing through prompts that describe reference roles, scene content, event sequences, and audio requirements.**
  >
  > 
  > 1. **Reference input materials using custom IDs.** When defining an image, video, or element object in `contents`, assign it an `id` and use `@id` to reference it in the prompt. For example, set `"id": "image_1"` on a `refer_image` object, then reference it as `@image_1`. IDs must be unique within the same task.
  >
  > 
  > 2. **Specify the purpose and scope of each reference.** For example: “Preserve the person’s facial features, hairstyle, and clothing from `@image_1`” or “Follow the movement rhythm in `@video_1` without using its background.” If a material is referenced without an explicit purpose, the model will infer how to use it, which may produce results that differ from your intent.
  >
  > 
  > 3. **Organize prompts around reference roles, overall settings, event sequences, and audio requirements.** Describe the scene, visual style, camera movement, action sequence, dialogue, ambient sounds, music, and sound effects as needed. For video editing, explicitly specify what to change and what to preserve. For more details, see the [Kling 4.0 & Kling 4.0 Flash User Guide](../../../usage-guide/kling-4-0.md).
- `contents[].type.first_frame / refer_image`: Image reference input parameters
- `contents[].type.first_frame / refer_image`: Images can be used as reference images for scenes, styles, etc., and can also be used as keyframes to generate videos.
- `contents[].type.first_frame / refer_image`: Defined in JSON format, as follows:
- `contents[].type.first_frame / refer_image`: ```json
  {
    "type": "string", // Image input identifier. Must match enum values: first_frame, refer_image; required
    "url": "string", // The input content can be provided through URL or base64; required
    "id": "string" // Reference ID for this input, used to reference it in the prompt (for example, @image_1); must be unique within the task
  }
  ```
- `contents[].type.first_frame / refer_image`: Image format: .jpg, .jpeg, .png.
- `contents[].type.first_frame / refer_image`: The size of the image file cannot exceed 30MB.
- `contents[].type.first_frame / refer_image`: The width and height dimensions of the image should not be less than 300px, and the aspect ratio of the image should be between 2:5 and 5:2.
- `contents[].type.first_frame / refer_image`: Maximum number of images: 10.
- `contents[].type.first_frame / refer_image`: The combined number of images (including first_frame and refer_image), videos and Elements must not exceed 15.
- `contents[].type.feature_video / base_video`: Video reference input parameters
- `contents[].type.feature_video / base_video`: feature_video is a feature reference video, and base_video is a video to be edited.
- `contents[].type.feature_video / base_video`: Defined in JSON format, as follows:
- `contents[].type.feature_video / base_video`: ```json
  {
    "type": "string", // Video input identifier. Must match enum values: feature_video, base_video; required
    "url": "string", // input content can be provided through URLs; required
    "id": "string" // Reference ID for this input, used to reference it in the prompt (for example, @video_1); must be unique within the task; optional
  }
  ```
- `contents[].type.feature_video / base_video`: Video format: .mp4, .mov.
- `contents[].type.feature_video / base_video`: The video file size cannot exceed 300MB.
- `contents[].type.feature_video / base_video`: The duration of each video and the total video duration must both be between 3 seconds (inclusive) and 20 seconds (inclusive). The total duration includes feature_video, base_video and video character Elements.
- `contents[].type.feature_video / base_video`: The width and height dimensions of the video should be between 700px (inclusive) and 4553px (inclusive), with a total pixel area not exceeding 8294400. The aspect ratio of the video should be between 2:5 and 5:2.
- `contents[].type.feature_video / base_video`: Supported input frame rate: 24–60 fps. Generated videos use 24 fps.
- `contents[].type.feature_video / base_video`: Reference video limits:
    - Without video character Elements, up to 5 reference videos are supported.
    - With video character Elements, the combined number of reference videos and video character Elements must not exceed 5.
    - At most 1 base_video is supported.
- `contents[].type.feature_video / base_video`: The combined number of images (including first_frame and refer_image), videos and Elements must not exceed 15.
- `contents[].type.element`: Element reference input parameters
- `contents[].type.element`: Defined in JSON format, as follows:
- `contents[].type.element`: ```json
  {
    "type": "element", // Input type, fixed parameter value: element; required
    "element_id": "string", // The element ID, generated by the system, is returned by querying the element related API; required
    "id": "string" // Reference ID for this input, used to reference it in the prompt (for example, @element_1); must be unique within the task; required
  }
  ```
- `contents[].type.element`: Elements are divided into video character Elements (customized from video) and multi-image Elements (customized from images). Their applicable scopes differ.
- `contents[].type.element`: Element limits:
    - Up to 7 Elements are supported, including no more than 3 video character Elements.
    - With video character Elements, the combined number of video character Elements and reference videos must not exceed 5.
- `contents[].type.element`: The combined number of images (including first_frame and refer_image), videos and Elements must not exceed 15.
- `contents[].type.element`: For more information about the official Element, please refer to the [Kling Element Library User Guide](https://kling.ai/quickstart/klingai-element-library-3-user-guide).
- `settings.audio`: `native`: Generates audio alongside the video, matching the visual content.
  - `original`: Preserves the original audio from an input video, subject to the following rules:
    - Voice references cannot be included in the same request.
    - At least one `base_video` or `feature_video` must be provided. If `base_video` is provided, its audio is used. Otherwise, the audio from the first `feature_video` in `contents` is used.
- `settings.resolution`: 720p: output video with a resolution of 720p
- `settings.aspect_ratio`: When set to a valid aspect ratio other than adaptive, this parameter determines the output aspect ratio and takes precedence over any aspect ratio requested in the prompt.
- `settings.aspect_ratio`: If omitted or set to adaptive, the model first uses the aspect ratio explicitly requested in the prompt. For example, "Generate a 9:16 portrait video" sets the target aspect ratio to 9:16.
- `settings.aspect_ratio`: If the prompt does not specify an aspect ratio, the model uses the first applicable source in the following order: base_video, the first-frame image, then feature_video. If the model falls back to feature_video and multiple reference videos are provided, it uses 16:9.
- `settings.aspect_ratio`: If none of these sources applies, the aspect ratio defaults to 16:9.
- `settings.duration`: When this parameter is set, its value takes precedence over any duration requested in the prompt.
- `settings.duration`: When this parameter is omitted, the model uses an explicit duration identified in the prompt. For example, "Generate a 15-second video" sets the target duration to 15 seconds.
- `settings.duration`: When this parameter is omitted and no explicit duration is identified in the prompt, the duration of base_video is rounded to the nearest integer when base_video is provided. Otherwise, the default is 10 seconds.
- `settings.duration`: The final target duration is used to bill the output video. It is returned as usage.output_duration in the task query response and as output_duration in deduction details. Use output_duration together with the billed input duration input_duration, when applicable, and the corresponding [billing rules](https://kling.ai/document-api/pricing/base/video) when calculating the cost.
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

#### Camera Motion Reference

```bash
curl -sS --request POST \
  'https://api-singapore.klingai.com/omni-video/kling-4.0-flash' \
  --header "Authorization: Bearer ${KLING_API_KEY}" \
  --header 'Content-Type: application/json' \
  --data-raw '{
  "contents": [
    {
      "type": "prompt",
      "text": "Reference the camera path and pacing of @Video1. Replace the subject with the car in @Image1 and the background with @Image2."
    },
    {
      "type": "feature_video",
      "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_3_camera_motion_source.mp4",
      "id": "Video1"
    },
    {
      "type": "refer_image",
      "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_3_race_car_ref.png",
      "id": "Image1"
    },
    {
      "type": "refer_image",
      "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_3_neon_arena_ref.png",
      "id": "Image2"
    }
  ],
  "settings": {
    "resolution": "720p",
    "aspect_ratio": "adaptive"
  }
}'
```

#### Feature Reference Video

```bash
curl --location --request POST \
  'https://api-singapore.klingai.com/omni-video/kling-4.0-flash' \
  --header "Authorization: Bearer ${KLING_API_KEY}" \
  --header 'Content-Type: application/json' \
  --data-raw '{
    "contents": [
      {
        "type": "prompt",
        "text": "Reference the fighting movements and attack rhythm from @video_1, and use @image_1 and @image_2 for the character designs."
      },
      {
        "type": "feature_video",
        "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_2_fight_motion_source.mp4",
        "id": "video_1"
      },
      {
        "type": "refer_image",
        "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_2_dark_hair_fighter_ref.png",
        "id": "image_1"
      },
      {
        "type": "refer_image",
        "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_2_silver_hair_fighter_ref.png",
        "id": "image_2"
      }
    ],
    "settings": {
      "duration": 15,
      "resolution": "720p",
      "aspect_ratio": "adaptive"
    }
  }'
```

#### Video Editing

```bash
curl --request POST \
  'https://api-singapore.klingai.com/omni-video/kling-4.0-flash' \
  --header "Authorization: Bearer ${KLING_API_KEY}" \
  --header 'Content-Type: application/json' \
  --data-raw '{
  "contents": [
    {
      "type": "prompt",
      "text": "Edit @Video1. Remove the foreground person from the video. Keep everything else unchanged."
    },
    {
      "type": "base_video",
      "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_5_guitar_foreground_source.mp4",
      "id": "Video1"
    }
  ],
  "settings": {
    "resolution": "720p",
    "aspect_ratio": "adaptive"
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
