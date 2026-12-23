# Video Capability Map

> Source: https://kling.ai/document-api/guides/capability-map/video
> Locale: en
> Updated At: 2026-10-20
> This content is optimized for LLMs. UI-only controls are omitted.

Organized from the existing Video Models document, showing model, mode, and capability support for video APIs.

## Model Information

| Model | Model ID | Description | Input Type | Duration | Resolution | Dynamic Range | Aspect Ratio |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Kling 4.5 Preview | kling-4.5-preview | Native 45s generation, complex motion, upgraded visuals and sound, with draft mode | Text, Image | 3~45s | 480p, 1080p (480p draft videos can be used to generate final videos.) | SDR | 21:9, 16:9, 1:1, 9:16, 4:3, 3:4, adaptive |
| Kling 4.0 | kling-4.0 | Native 30s generation, dynamic motions, omni reference, and precise control over narrative beats | Text, Image, Video | 3~30s | 720p, 1080p, 4K | SDR, 10-bit HDR (HDR Only at 1080p & 4K) | 21:9, 16:9, 1:1, 9:16, 4:3, 3:4, adaptive |
| Kling 4.0 Flash | kling-4.0-flash | Faster generation, greater value | Text, Image, Video | 3~20s | 720p | SDR | 21:9, 16:9, 1:1, 9:16, 4:3, 3:4, adaptive |
| Kling 3.0 Turbo | kling-3.0-turbo | Consistently excellent results, with even better value. | Text, Image | 3~15s | 720p, 1080p | SDR | 16:9, 1:1, 9:16 |
| Kling 3.0 | kling-v3 | Enhanced native audio, improved element consistency, and support for multi-shot storytelling | Text, Image, Video | 3~15s | 720p, 1080p, 4K | SDR | 16:9, 1:1, 9:16 |
| Kling 3.0 Omni | kling-v3-omni | All-in-one multimodal input, voice-driven characters, and native audio output with storyboards | Text, Image, Video | 3~15s | 720p, 1080p, 4K | SDR | 16:9, 1:1, 9:16 |
| Kling O1 | kling-video-o1 | Unified video model with all-in-one multimodal instructions and exceptional consistency. | Text, Image, Video | 3~10s | 720p, 1080p | SDR | 16:9, 1:1, 9:16 |
| Kling 2.6 | kling-v2-6 | See the sound, hear the visual | Text, Image, Video | 5s, 10s | 720p, 1080p (720p supports silent video only; 1080p supports both audio-enabled and silent video) | SDR | 16:9, 1:1, 9:16 |
| Kling 2.5 Turbo | kling-v2-5-turbo | Max creativity with exceptional value | Text, Image | 5s, 10s | 720p, 1080p | SDR | 16:9, 1:1, 9:16 |

## Text to Video

| Capability | Description | Kling 4.5 Preview | Kling 4.0 | Kling 4.0 Flash | Kling 3.0 Turbo | Kling 3.0 | Kling 3.0 Omni | Kling O1 | Kling 2.6 | Kling 2.5 Turbo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Single/Multi-shot Video Generation | - | Supported | Supported | Supported | Supported | Supported | Not Supported | Not Supported | Supported: Single-shot only | Supported: Single-shot only |
| Native Audio | - | Supported | Supported | Supported | Supported | Supported | Not Supported | Not Supported | Not Supported | Not Supported |

## Image to Video

| Capability | Description | Kling 4.5 Preview | Kling 4.0 | Kling 4.0 Flash | Kling 3.0 Turbo | Kling 3.0 | Kling 3.0 Omni | Kling O1 | Kling 2.6 | Kling 2.5 Turbo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| First/Last Frame | - | Supported | Supported | Supported: First frame only | Supported: First frame only | Supported | Not Supported | Not Supported | Supported: Only supports 1080p silent videos | Supported: Only supports 1080p |
| Multi-Keyframes | - | Not Supported | Supported | Not Supported | Not Supported | - | Not Supported | - | Not Supported | - |
| Voice Reference | - | Not Supported | Not Supported | Not Supported | Not Supported | Not Supported | Not Supported | Not Supported | Supported: Audio-enabled video only supports 1080p | - |
| Single/Multi-shot Video Generation | - | Supported | Supported | Supported | Supported | Supported | Not Supported | Not Supported | Supported: Single-shot only | Supported: Single-shot only |
| Native Audio | - | Supported | Supported | Supported | Supported | Supported | Not Supported | Not Supported | Not Supported | Not Supported |

## Omni Reference

| Capability | Description | Kling 4.5 Preview | Kling 4.0 | Kling 4.0 Flash | Kling 3.0 Turbo | Kling 3.0 | Kling 3.0 Omni | Kling O1 | Kling 2.6 | Kling 2.5 Turbo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Video Reference | Feature reference and video editing | Not Supported | Supported: Up to 5 videos, with a combined duration of up to 30 seconds | Supported: Up to 5 videos, with a combined duration of up to 20 seconds | - | - | Supported: Up to 1 reference video, 3–15.5 seconds in duration | Supported: Up to 1 reference video, 3–10 seconds in duration | - | - |
| Image Reference | - | Not Supported | Supported: Up to 10 images | Supported: Up to 10 images | - | - | Supported: Image limits vary depending on other reference inputs; [See the API documentation](https://kling.ai/document-api/api/video/3-0-omni/video-omni) | Supported: Image limits vary depending on other reference inputs; [See the API documentation](https://kling.ai/document-api/api/video/o1/video-omni) | - | - |
| First/Last Frame | - | Not Supported | Supported | Supported: First frame only | - | - | Supported | Supported: Only supports the first frame with a duration of 5s or 10s | - | - |
| Multi-Keyframes | - | Not Supported | Supported | Not Supported | - | - | Not Supported | Not Supported | - | - |
| Element Management | Video character and multi-image elements | Not Supported | Supported: Up to 7 elements in total, including up to 3 video-based elements | Supported: Up to 7 elements in total, including up to 3 video-based elements | - | - | Supported: Element limits depend on element type, reference image count, and whether reference videos are included; [See the API documentation](https://kling.ai/document-api/api/video/3-0-omni/video-omni) | Supported: Multi-image elements only | - | - |
| Voice Reference | - | Not Supported | Supported: Supports binding a voice to an element or directly referencing a created voice | Not Supported | - | - | Supported: Only supports binding a voice to an element | - | - | - |
| Single/Multi-shot Video Generation | - | Not Supported | Supported | Supported | - | - | Supported | Supported | Not Supported | Not Supported |
| Native Audio | - | Not Supported | Supported | Supported | - | - | Supported | - | - | - |
| Reference Combination Limit | - | Not Supported | Supported: Up to 15 items across images, videos, elements, and voices | Supported: Up to 15 items across images, videos, and elements | - | - | Supported: For limits on reference materials and their allowed combinations, [See the API documentation](https://kling.ai/document-api/api/video/3-0-omni/video-omni) | Supported: For limits on reference materials and their allowed combinations, [See the API documentation](https://kling.ai/document-api/api/video/o1/video-omni) | Not Supported | Not Supported |

## Other Capabilities

| Capability | Scope | Description |
| --- | --- | --- |
| Motion Control | Only available for Kling 3.0 and Kling 2.6 models. | - |
| Avatar | All model versions | Generate digital human broadcast-style videos with just one photo |
| Lip Sync | All model versions | Can be combined with text or audio to drive the mouth shape of characters in the video |
| Multi-element Video Editing | All model versions | Supports marking, replacing, and adding or removing elements in videos |
| Video to Audio | All model versions | Supports adding audio to all videos generated by Kling models and user-uploaded videos |
| Text to Audio | All model versions | Supports generating audio by text prompts |
