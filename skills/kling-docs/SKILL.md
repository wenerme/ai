---
name: kling-docs
description: USE THIS SKILL WHEN integrating the official Kling AI (Kuaishou, 可灵) API for Kling 4.0 or 4.0 Flash video generation, choosing text-to-video or image-to-video routes, authenticating requests, polling tasks, handling callbacks, or checking model availability and pricing.
---

# Kling AI API Documentation

This skill covers Kuaishou's [official international Kling AI API](https://kling.ai/document-api/llms.txt). Do not reuse its endpoints, credentials, or prices for the mainland platform or third-party gateways.

1. Confirm the API base URL and supported credentials in the [quickstart](references/guides/get-started/quick-start.md) and [authentication guide](references/api/get-started/authentication.md). A Bearer API key and an AK/SK-signed JWT are different credential types.
2. Use the [video capability map](references/guides/capability-map/video.md) to choose a model and match its create and query endpoints. A successful submission does not mean that generation has completed.
3. Review [callbacks](references/api/get-started/callbacks.md), [concurrency limits](references/api/get-started/concurrency-rules.md), and [errors](references/api/get-started/error-codes.md). Check [live video pricing](https://kling.ai/document-api/pricing/base/video.md) and [API updates](https://kling.ai/document-api/updates/api.md) before quoting costs or availability. For Kling 4.5 Preview beta, use the [official Preview routes](https://kling.ai/document-api/llms.txt) and confirm account access; the local endpoint pages below cover 4.0 and 4.0 Flash.

| Topic | Local reference |
|---|---|
| Kling 4.0 text to video | [Create](references/api/video/4-0/text-to-video/create-text-to-video.md) · [Query](references/api/video/4-0/text-to-video/query-text-to-video-single.md) |
| Kling 4.0 image to video | [Create](references/api/video/4-0/image-to-video/create-image-to-video.md) · [Query](references/api/video/4-0/image-to-video/query-image-to-video-single.md) |
| Kling 4.0 Flash text to video | [Create](references/api/video/4-0-flash/text-to-video/create-text-to-video.md) · [Query](references/api/video/4-0-flash/text-to-video/query-text-to-video-single.md) |
| Kling 4.0 Flash image to video | [Create](references/api/video/4-0-flash/image-to-video/create-image-to-video.md) · [Query](references/api/video/4-0-flash/image-to-video/query-image-to-video-single.md) |
| Kling 4.0 Flash Omni video | [Create](references/api/video/4-0-flash/video-omni/create-omni-video.md) · [Query](references/api/video/4-0-flash/video-omni/query-omni-video-single.md) |
| Other API topics | [Local index with official source links](references/index.md) · [Image capability map](references/guides/capability-map/image.md) · [Official Kling Skills](references/api/get-started/kling-skills.md) |

Use this skill as a reference. It does not install Kling Skills, send credentials, or run generation requests.
