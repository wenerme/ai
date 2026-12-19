# Model catalog

> The complete documentation index is available at [llms.txt](https://ai.byteplus.com/ark/llms.txt). Append `.md` to any documentation page URL to get its Markdown version.

ModelArk provides models for text and code, video, image, audio, 3D, and embedding workloads. Compare the capabilities and limits in each section to select a model.

<span id="featured-models"></span>
## Featured models

**[Dola-Seed-2.1-turbo](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seed-2-1-turbo)**

* **Best for:** General-purpose agentic workloads
* **Key capabilities:** Deep reasoning, multimodal understanding, tool use, and structured output
* **Key limits:** 256K context, 256K max output (incl. CoT), and 0.5K max RPM

**[Dreamina-Seedance-2.6](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-6)**

* **Best for:** Video generation and editing
* **Key capabilities:** Reference-to-video, video editing, video extension, image-to-video, and text-to-video; Up to 4K (10-bit) output
* **Key limits:** 4-30 seconds, and 0.6K default max RPM for enterprise users

**[Dola-Seedream-5.5](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seedream-5-5)**

* **Best for:** Precise multi-round image editing and layer decomposition
* **Key capabilities:** Native RGBA image generation, rich text OCR, and up to 99 output layers
* **Key limit:** 50 max IPM

> **Note: Tip**
>
> * **Region availability**:
>     * Currently, all the models listed in [Model catalog](https://ai.byteplus.com/docs/model-list) are supported in the `ap-southeast-1` region.
>     * The seed-2-0 and seedream-5-0-lite models are also supported in the `eu-west-1` region.
> * Base URL by region:
>     * `ap-southeast-1`: `https://ark.ap-southeast.bytepluses.com/api/v3`
>     * `eu-west-1`: `https://ark.eu-west.bytepluses.com/api/v3`
>
> For more information, see [Region availability](https://ai.byteplus.com/docs/region-availability).

> **Warning: Rate limits**
>
> The rate limits in this document are theoretical maximum values. Actual limits depend on platform load and the invocation method. For details, see [Best practices for handling burst traffic](https://ai.byteplus.com/docs/traffic-burst-handling-best-practices).

> **Note: Legend**
>
> ◉ Supported ◯ Not supported

<span id="text-and-code"></span>
## Text and code generation

Tutorials: [Text generation](https://ai.byteplus.com/docs/text-generation) | [Image understanding](https://ai.byteplus.com/docs/image-understanding) | [Video understanding](https://ai.byteplus.com/docs/video-understanding) | [Document understanding](https://ai.byteplus.com/docs/document-understanding) | [Audio understanding](https://ai.byteplus.com/docs/audio-understanding) | [Structured output (beta)](https://ai.byteplus.com/docs/structured-output-beta)
API documentation: [Chat API](https://ai.byteplus.com/docs/chat-api) | [Responses API](https://ai.byteplus.com/docs/create-model-responses-api) | [Messages API](https://ai.byteplus.com/docs/messages-api)

<span id="text-code-capabilities"></span><span id="visual-understanding"></span><span id="audio-understanding"></span><span id="structured-output"></span>
### Capabilities

| Provider | Model ID | Deep | Visual | Audio | Structured | \
| | | reasoning | understanding | understanding | output |
| --- | --- | --- | --- | --- | --- |
| ByteDance | [`dola-seed-2-1-turbo-260628`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seed-2-1-turbo) | ◉ | ◉ | ◯ | ◉ |
| ^^ | [`seed-2-0-lite-260428`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-lite) [<span data-label="purple">LTS</span>](https://ai.byteplus.com/docs/lts-mechanism#lts-model-list) | ◉ | ◉ | ◉ | `json_schema` recommended |
| ^^ | [`seed-2-0-mini-260428`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-mini) [<span data-label="purple">LTS</span>](https://ai.byteplus.com/docs/lts-mechanism#lts-model-list) | ◉ | ◉ | ◉ | `json_schema` recommended |
| ^^ | [`seed-2-0-code-preview-260328`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-code) | ◉ | ◉ | ◯ | ◯ |
| ^^ | [`seed-2-0-pro-260328`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-pro) | ◉ | ◉ | ◯ | ◯ |
| DeepSeek | [`deepseek-v4-1-flash-economy-261214`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash-economy) | ◉ | ◉ | ◯ | ◉ |
| ^^ | [`deepseek-v4-1-flash-261214`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash) | ◉ | ◉ | ◯ | ◉ |
| ^^ | [`deepseek-v4-1-flash-economy-261017`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash-economy) | ◉ | ◉ | ◯ | ◉ |
| ^^ | [`deepseek-v4-1-flash-261017`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash) | ◉ | ◉ | ◯ | ◉ |
| ^^ | [`deepseek-v4-1-flash-260910`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash) | ◉ | ◉ | ◯ | ◉ |
| ^^ | [`deepseek-v4-pro-ga-260813`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-pro-ga) | ◉ | ◯ | ◯ | ◉ |
| ^^ | [`deepseek-v4-flash-ga-260731`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-flash-ga) | ◉ | ◯ | ◯ | ◉ |
| ^^ | [`deepseek-v4-flash-260425`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-flash) | ◉ | ◯ | ◯ | ◯ |
| ^^ | [`deepseek-v4-pro-260425`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-pro) | ◉ | ◯ | ◯ | ◯ |
| Z.ai | [`glm-5-4-261123`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=glm-5-4) | ◉ | ◉ | ◯ | ◉ |
| ^^ | [`glm-5-3-flash-260828`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=glm-5-3-flash) | ◉ | ◉ | ◯ | ◯ |
| ^^ | [`glm-5-2-260617`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=glm-5-2) | ◉ | ◯ | ◯ | ◉ |

<span id="text-code-limits"></span>
### Limits

The default output is 4K for all models unless otherwise specified. Max output includes CoT.

| Provider | Model ID | Context | Max input | Max output | Max CoT | Max RPM | Max TPM |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ByteDance | [`dola-seed-2-1-turbo-260628`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seed-2-1-turbo) | 256K | 256K | 256K | 256K | 0.5K | 1000K |
| ^^ | [`seed-2-0-lite-260428`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-lite) [<span data-label="purple">LTS</span>](https://ai.byteplus.com/docs/lts-mechanism#lts-model-list) | 256K | 224K | 128K | 128K | 30K | 1500K |
| ^^ | [`seed-2-0-mini-260428`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-mini) [<span data-label="purple">LTS</span>](https://ai.byteplus.com/docs/lts-mechanism#lts-model-list) | 256K | 224K | 128K | 128K | 30K | 1500K |
| ^^ | [`seed-2-0-code-preview-260328`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-code) | 256K | 224K | 128K | 128K | 30K | 1500K |
| ^^ | [`seed-2-0-pro-260328`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-pro) | 256K | 224K | 128K | 128K | 30K | 1500K |
| DeepSeek | [`deepseek-v4-1-flash-economy-261214`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash-economy) | 1024K | 1024K | 384K | 128K | 3K | 5000K |
| ^^ | [`deepseek-v4-1-flash-261214`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash) | 1024K | 1024K | 384K | 128K | 3K | 5000K |
| ^^ | [`deepseek-v4-1-flash-economy-261017`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash-economy) | 1024K | 1024K | 384K | 128K | 3K | 5000K |
| ^^ | [`deepseek-v4-1-flash-261017`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash) | 1024K | 1024K | 384K | 128K | 3K | 5000K |
| ^^ | [`deepseek-v4-1-flash-260910`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash) | 1024K | 1024K | 384K | 128K | 3K | 5000K |
| ^^ | [`deepseek-v4-pro-ga-260813`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-pro-ga) | 1024K | 1024K | 384K | 128K | 0.5K | 1000K |
| ^^ | [`deepseek-v4-flash-ga-260731`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-flash-ga) | 1024K | 1024K | 384K | 128K | 0.5K | 1000K |
| ^^ | [`deepseek-v4-flash-260425`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-flash) | 1024K | 1024K | 384K | 128K | 15K | 1500K |
| ^^ | [`deepseek-v4-pro-260425`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-pro) | 1024K | 1024K | 384K | 128K | 15K | 1500K |
| Z.ai | [`glm-5-4-261123`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=glm-5-4) | 1024K | 1024K | 128K | 128K | 3K | 3000K |
| ^^ | [`glm-5-3-flash-260828`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=glm-5-3-flash) | 1024K | 1024K | 128K | 128K | 0.5K | 1000K |
| ^^ | [`glm-5-2-260617`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=glm-5-2) | 1024K | 1024K | 128K | 128K | 0.5K | 1000K |

> **Note: Tip**
>
> `deepseek-v4-1-flash-economy-261214` has a maximum concurrency of 15 per 1M TPM.
> `deepseek-v4-1-flash-261214` has a maximum concurrency of 5 per 1M TPM.

<span id="text-code-tool-use"></span>
### Tool use

Tutorials: [Function call](https://ai.byteplus.com/docs/function-calling) | [Cloud-deployed MCP / remote MCP](https://ai.byteplus.com/docs/mcp-remote-mcp)

| Provider | Model ID | Function calling | MCP |
| --- | --- | --- | --- |
| ByteDance | [`dola-seed-2-1-turbo-260628`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seed-2-1-turbo) | ◉ | ◉ |
| ^^ | [`seed-2-0-lite-260428`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-lite) [<span data-label="purple">LTS</span>](https://ai.byteplus.com/docs/lts-mechanism#lts-model-list) | ◉ | ◉ |
| ^^ | [`seed-2-0-mini-260428`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-mini) [<span data-label="purple">LTS</span>](https://ai.byteplus.com/docs/lts-mechanism#lts-model-list) | ◉ | ◉ |
| ^^ | [`seed-2-0-code-preview-260328`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-code) | ◉ | ◯ |
| ^^ | [`seed-2-0-pro-260328`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-pro) | ◉ | ◉ |
| DeepSeek | [`deepseek-v4-1-flash-economy-261214`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash-economy) | ◉ | ◉ |
| ^^ | [`deepseek-v4-1-flash-261214`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash) | ◉ | ◉ |
| ^^ | [`deepseek-v4-1-flash-economy-261017`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash-economy) | ◉ | ◉ |
| ^^ | [`deepseek-v4-1-flash-261017`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash) | ◉ | ◉ |
| ^^ | [`deepseek-v4-1-flash-260910`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash) | ◉ | ◉ |
| ^^ | [`deepseek-v4-pro-ga-260813`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-pro-ga) | ◉ | ◉ |
| ^^ | [`deepseek-v4-flash-ga-260731`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-flash-ga) | ◉ | ◉ |
| ^^ | [`deepseek-v4-flash-260425`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-flash) | ◉ | ◉ |
| ^^ | [`deepseek-v4-pro-260425`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-pro) | ◉ | ◉ |
| Z.ai | [`glm-5-4-261123`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=glm-5-4) | ◉ | ◉ |
| ^^ | [`glm-5-3-flash-260828`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=glm-5-3-flash) | ◉ | ◉ |
| ^^ | [`glm-5-2-260617`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=glm-5-2) | ◉ | ◉ |

<span id="text-code-context-caching"></span>
### Context caching

Tutorials: [Context cache](https://ai.byteplus.com/docs/context-cache)
API documentation: [Chat API](https://ai.byteplus.com/docs/chat-api) | [Responses API](https://ai.byteplus.com/docs/create-model-responses-api) | [Messages API](https://ai.byteplus.com/docs/messages-api) | [Batch API](https://ai.byteplus.com/docs/batch-chat-api)

> **Note: Tip**
>
> For available models, implicit caching can be used with the [Chat API](https://ai.byteplus.com/docs/chat-api), [Responses API](https://ai.byteplus.com/docs/create-model-responses-api), [Messages API](https://ai.byteplus.com/docs/messages-api), or [Batch API](https://ai.byteplus.com/docs/batch-chat-api), depending on the model. Explicit caching uses the [Responses API](https://ai.byteplus.com/docs/create-model-responses-api), and every model that supports explicit caching supports both prefix caching and session caching.

| Provider | Model ID | Implicit caching |||| Explicit caching |
| --- | --- | --- | --- | --- | --- | --- |
| Supported API || Chat | Responses | Messages | Batch | Responses |
| ByteDance | [`dola-seed-2-1-turbo-260628`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seed-2-1-turbo) | ◉ | ◉ | ◯ | ◉ | ◉ |
| ^^ | [`seed-2-0-lite-260428`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-lite) [<span data-label="purple">LTS</span>](https://ai.byteplus.com/docs/lts-mechanism#lts-model-list) | ◉ | ◉ | ◯ | ◯ | ◉ |
| ^^ | [`seed-2-0-mini-260428`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-mini) [<span data-label="purple">LTS</span>](https://ai.byteplus.com/docs/lts-mechanism#lts-model-list) | ◉ | ◉ | ◯ | ◯ | ◉ |
| ^^ | [`seed-2-0-code-preview-260328`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-code) | ◯ | ◯ | ◯ | ◯ | ◉ |
| ^^ | [`seed-2-0-pro-260328`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seed-2-0-pro) | ◯ | ◯ | ◯ | ◯ | ◉ |
| DeepSeek | [`deepseek-v4-1-flash-economy-261214`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash-economy) | ◉ | ◉ | ◯ | ◯ | ◉ |
| ^^ | [`deepseek-v4-1-flash-261214`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash) | ◉ | ◉ | ◯ | ◯ | ◉ |
| ^^ | [`deepseek-v4-1-flash-economy-261017`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash-economy) | ◉ | ◉ | ◯ | ◯ | ◉ |
| ^^ | [`deepseek-v4-1-flash-261017`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash) | ◉ | ◉ | ◯ | ◯ | ◉ |
| ^^ | [`deepseek-v4-1-flash-260910`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-1-flash) | ◉ | ◉ | ◯ | ◯ | ◉ |
| ^^ | [`deepseek-v4-pro-ga-260813`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-pro-ga) | ◉ | ◉ | ◯ | ◯ | ◉ |
| ^^ | [`deepseek-v4-flash-ga-260731`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-flash-ga) | ◉ | ◉ | ◯ | ◯ | ◉ |
| ^^ | [`deepseek-v4-flash-260425`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-flash) | ◉ | ◯ | ◯ | ◯ | ◉ |
| ^^ | [`deepseek-v4-pro-260425`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=deepseek-v4-pro) | ◉ | ◯ | ◯ | ◯ | ◉ |
| Z.ai | [`glm-5-4-261123`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=glm-5-4) | ◉ | ◉ | ◉ | ◯ | ◯ |
| ^^ | [`glm-5-3-flash-260828`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=glm-5-3-flash) | ◉ | ◉ | ◉ | ◯ | ◉ |
| ^^ | [`glm-5-2-260617`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=glm-5-2) | ◉ | ◉ | ◯ | ◯ | ◉ |

<span id="video-generation"></span>
## Video generation

Tutorials: [Video generation tutorial](https://ai.byteplus.com/docs/video-generation-tutorial) | [Dreamina-Seedance-2.6 and 2.5 series tutorial](https://ai.byteplus.com/docs/seedance-2-5-and-2-6) | [Dreamina-Seedance-2.5 series prompt guide](https://ai.byteplus.com/docs/seedance-2-5-prompt-guide)
API documentation: [Create task](https://ai.byteplus.com/docs/create-video-generation-task-api) | [List tasks](https://ai.byteplus.com/docs/list-video-generation-tasks-api) | [Get task](https://ai.byteplus.com/docs/get-video-generation-task-api) | [Cancel or delete task](https://ai.byteplus.com/docs/cancel-or-delete-video-generation-tasks-api)

<span id="video-generation-capabilities"></span>
### Capabilities

| Model ID | Text-to-video | First-frame-to-video | First-last-frame-to-video | Reference-to-video | Video editing | Video extension |
| --- | --- | --- | --- | --- | --- | --- |
| [`dreamina-seedance-2-6-261215`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-6) | ◉ | ◉ | ◉ | ◉ | ◉ | ◉ |
| [`dreamina-seedance-2-5-flash-261115`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-5-flash) | ◉ | ◉ | ◉ | ◉ | ◉ | ◉ |
| [`dreamina-seedance-2-5-260628`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-5) | ◉ | ◉ | ◉ | ◉ | ◉ | ◉ |
| [`dreamina-seedance-2-0-mini-260615`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-0-mini) | ◉ | ◉ | ◉ | ◉ | ◉ | ◉ |
| [`dreamina-seedance-2-0-fast-260128`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-0-fast) | ◉ | ◉ | ◉ | ◉ | ◉ | ◉ |
| [`dreamina-seedance-2-0-260128`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-0) | ◉ | ◉ | ◉ | ◉ | ◉ | ◉ |
| [`seedance-1-0-pro-fast-251015`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seedance-1-0-pro-fast) | ◉ | ◉ | ◯ | ◯ | ◯ | ◯ |
| [`seedance-1-0-pro-250528`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seedance-1-0-pro) | ◉ | ◉ | ◉ | ◯ | ◯ | ◯ |

<span id="video-generation-output"></span>
### Output

| Model ID | Format | Resolution | Frame rate | Duration |
| --- | --- | --- | --- | --- |
| [`dreamina-seedance-2-6-261215`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-6) | `.mp4` | 720p (8-bit) | 24 fps | 4-30 seconds | \
| | `.mov` | 1080p (10-bit) | | | \
| | | 4K (10-bit) | | |
| [`dreamina-seedance-2-5-flash-261115`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-5-flash) | `.mp4` | 480p (8-bit) | 24 fps | 4-30 seconds | \
| | `.mov` | 720p (8-bit) | | |
| [`dreamina-seedance-2-5-260628`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-5) | `.mp4` | 480p (8-bit) | 24 fps | 4-30 seconds | \
| | `.mov` | 720p (8-bit) | | | \
| | | 1080p (10-bit) | | | \
| | | 4K (10-bit) | | |
| [`dreamina-seedance-2-0-mini-260615`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-0-mini) | `.mp4` | 480p (8-bit) | 24 fps | 4-15 seconds | \
| | | 720p (8-bit) | | |
| [`dreamina-seedance-2-0-fast-260128`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-0-fast) | `.mp4` | 480p (8-bit) | 24 fps | 4-15 seconds | \
| | | 720p (8-bit) | | |
| [`dreamina-seedance-2-0-260128`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-0) | `.mp4` | 480p (8-bit) | 24 fps | 4-15 seconds | \
| | | 720p (8-bit) | | | \
| | | 1080p (8-bit) | | | \
| | | 4K (10-bit) | | |
| [`seedance-1-0-pro-fast-251015`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seedance-1-0-pro-fast) | `.mp4` | 480p | 24 fps | 2-12 seconds | \
| | | 720p | | | \
| | | 1080p | | |
| [`seedance-1-0-pro-250528`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seedance-1-0-pro) | `.mp4` | 480p | 24 fps | 2-12 seconds | \
| | | 720p | | | \
| | | 1080p | | |

<span id="video-generation-limits"></span>
### Limits

| Model ID | Default || Flex |
| --- | --- | --- | --- |
| | Max RPM | Max concurrency | |
| [`dreamina-seedance-2-6-261215`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-6) | Non-4K enterprise: 600 | Non-4K enterprise: 10 | ◯ | \
| | Non-4K individual: 180 | Non-4K individual: 3 | | \
| | 4K, all users: 15 | 4K, all users: 1 | |
| [`dreamina-seedance-2-5-flash-261115`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-5-flash) | Enterprise: 600 | Enterprise: 10 | ◯ | \
| | Individual: 180 | Individual: 3 | |
| [`dreamina-seedance-2-5-260628`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-5) | Non-4K enterprise: 600 | Non-4K enterprise: 10 | ◯ | \
| | Non-4K individual: 180 | Non-4K individual: 3 | | \
| | 4K, all users: 15 | 4K, all users: 1 | |
| [`dreamina-seedance-2-0-mini-260615`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-0-mini) | Enterprise: 600 | Enterprise: 10 | ◯ | \
| | Individual: 180 | Individual: 3 | |
| [`dreamina-seedance-2-0-fast-260128`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-0-fast) | Enterprise: 600 | Enterprise: 10 | ◯ | \
| | Individual: 180 | Individual: 3 | |
| [`dreamina-seedance-2-0-260128`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-0) | Non-4K enterprise: 600 | Non-4K enterprise: 10 | ◯ | \
| | Non-4K individual: 180 | Non-4K individual: 3 | | \
| | 4K, all users: 15 | 4K, all users: 1 | |
| [`seedance-1-0-pro-fast-251015`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seedance-1-0-pro-fast) | 600 | 10 | TPD 500B |
| [`seedance-1-0-pro-250528`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seedance-1-0-pro) | 600 | 10 | TPD 500B |

<span id="image-generation"></span>
## Image generation

Tutorials: [Image generation tutorial](https://ai.byteplus.com/docs/image-generation-tutorial) | [Dola-Seedream-5.0-pro / flash tutorial](https://ai.byteplus.com/docs/seedream-5-0-pro)
API documentation: [Generate images](https://ai.byteplus.com/docs/image-generation-api)

<span id="image-generation-capabilities"></span>
### Capabilities

| Model ID | Interactive editing | Layer decomposition | Single-image generation | Batch-image generation |
| --- | --- | --- | --- | --- |
| [`dola-seedream-5-5-261028`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seedream-5-5) | ◉ | 1 base image + up to 99 layers (rich-text OCR supported) | Text-to-image | ◯ | \
| | | | Single-reference image-to-image | | \
| | | | Multi-reference image-to-image | | \
| | | | Native RGBA images are supported for all three task types. | |
| [`dola-seedream-5-0-flash-260915`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seedream-5-0-flash) | ◉ | 1 base image + up to 16 layers | Text-to-image | ◯ | \
| | | | Single-reference image-to-image | | \
| | | | Multi-reference image-to-image | | \
| | | | Native RGBA images are supported only for single-reference image-to-image. | |
| [`dola-seedream-5-0-pro-260628`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seedream-5-0-pro) | ◉ | 1 base image + up to 16 layers | Text-to-image | ◯ | \
| | | | Single-reference image-to-image | | \
| | | | Multi-reference image-to-image | | \
| | | | Native RGBA images are supported only for single-reference image-to-image. | |
| [`seedream-5-0-260128`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seedream-5-0) | ◯ | ◯ | Text-to-image | Text-to-multiple images | \
| | | | Single-reference image-to-image | Single-reference image-to-multiple images | \
| | | | Multi-reference image-to-image | Multi-reference image-to-multiple images | \
| Also supports `seedream-5-0-lite-260128` | | | Web search supported. | |
| [`seedream-4-5-251128`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seedream-4-5) | ◯ | ◯ | Text-to-image | Text-to-multiple images | \
| | | | Single-reference image-to-image | Single-reference image-to-multiple images | \
| | | | Multi-reference image-to-image | Multi-reference image-to-multiple images |
| [`seedream-4-0-250828`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seedream-4-0) | ◯ | ◯ | Text-to-image | Text-to-multiple images | \
| | | | Single-reference image-to-image | Single-reference image-to-multiple images | \
| | | | Multi-reference image-to-image | Multi-reference image-to-multiple images |

<span id="image-generation-limits"></span>
### Limits

| Model ID | Max IPM |
| --- | --- |
| [`dola-seedream-5-5-261028`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seedream-5-5) | 50 | \
| | <Tip title="Rate limit adjustment"> | \
| | All times below are in UTC+8. | \
| | **Accounts with this model enabled at or after 21:00 on November 30, 2026** have a default rate limit of 50 IPM. | \
| | **Accounts with this model enabled before that time** retain their existing rate limit through December 4, 2026 (inclusive). Starting December 5, 2026, the rate limit is adjusted to 50 IPM. | \
| | </Tip> |
| [`dola-seedream-5-0-flash-260915`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seedream-5-0-flash) | 500 |
| [`dola-seedream-5-0-pro-260628`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seedream-5-0-pro) | 500 |
| [`seedream-5-0-260128`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seedream-5-0) | 500 | \
| Also supports `seedream-5-0-lite-260128` | |
| [`seedream-4-5-251128`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seedream-4-5) | 500 |
| [`seedream-4-0-250828`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=seedream-4-0) | 500 |

<span id="audio-generation"></span>
## Audio generation

Tutorials: [Seed-Audio-1.5 tutorial](https://ai.byteplus.com/docs/seed-audio-1-5) | [Seed-Audio-1.5 prompt guide](https://ai.byteplus.com/docs/seed-audio-1-5-prompt-guide)
API documentation: [Audio generation API](https://ai.byteplus.com/docs/generate-audio-api)

<span id="audio-generation-capabilities"></span>
### Capabilities

| Model ID | Input | Tasks | Output |
| --- | --- | --- | --- |
| [`dola-seed-audio-1-5-261128`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seed-audio-1-5) | Video | Text-to-audio | Audio | \
| | Image | Multimodal reference-to-audio | Video | \
| | Audio | Audio track separation | | \
| | Text | Video translation and dubbing | |

Input and output combinations depend on the task. See the audio generation API for supported combinations.

<span id="audio-generation-output"></span>
### Output

| Model ID | Audio format | Sample rates (kHz) | Default sample rate (kHz) | Subtitle formats |
| --- | --- | --- | --- | --- |
| [`dola-seed-audio-1-5-261128`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seed-audio-1-5) | .mp3 | 8, 16, 24, 32, 44.1, 48 | 44.1 | .srt | \
| | | | | .jsonl |
| ^^ | .wav | 8, 16, 24, 32, 44.1, 48 | 44.1 | ^^ |
| ^^ | .pcm | 8, 16, 24, 32, 44.1, 48 | 44.1 | ^^ |
| ^^ | .ogg (Opus) | 48 (fixed) | 48 | ^^ |

Subtitle output is optional for text-to-audio, multimodal reference-to-audio, and video translation and dubbing. Audio track separation does not support subtitle output.

<span id="audio-generation-limits"></span>
### Limits

| Model ID | Max RPM | Max Concurrency | Maximum output duration |
| --- | --- | --- | --- |
| [`dola-seed-audio-1-5-261128`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dola-seed-audio-1-5) | 120 | 5 | Audio: 6 min | \
| | | | Video (optional): 6 min |

<span id="3d-generation"></span>
## 3D generation

<span id="3d-generation-capabilities"></span>
### Capabilities

| Provider | Model ID | Input | Output types | File formats |
| --- | --- | --- | --- | --- |
| Deemos | [`hyper3d-gen2-260112`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=hyper3d-gen2) | Text | White model | `.glb` | \
| | | Images | Textured model | `.obj` | \
| | | | PBR material model | `.stl` | \
| | | | Textured PBR material model | `.fbx` | \
| | | | | `.usdz` |
| Hitem3D | [`hitem3d-2-0-251223`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=hitem3d-2-0) | Images | Standard white model | `.glb` | \
| | | | Standard textured model | `.obj` | \
| | | | High-precision white model | `.stl` | \
| | | | High-precision textured model | `.fbx` | \
| | | | | `.usdz` |

<span id="3d-generation-limits"></span>
### Limits

| Provider | Model ID | Output limits || Rate limits || Free quota |
| --- | --- | --- | --- | --- | --- | --- |
| | | Polygon count | Resolution | Max RPM | Max concurrency | |
| Deemos | [`hyper3d-gen2-260112`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=hyper3d-gen2) | Triangular mesh: 0.5K-1000K | ◯ | 0.06K | 3 | 150K | \
| | | Quad mesh: 1K-200K | | | | |
| Hitem3D | [`hitem3d-2-0-251223`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=hitem3d-2-0) | 100K-2000K | 1536 | 0.6K | 30 | 500K | \
| | | | 1536pro | | | |

<span id="embedding"></span>
## Embedding

Tutorials: [Multimodal embedding](https://ai.byteplus.com/docs/vectorization)
API documentation: [Embeddings Multimodal API](https://ai.byteplus.com/docs/multimodal-vectorization-api)

<span id="embedding-capabilities"></span>
### Capabilities

| Model ID | Input | Languages |
| --- | --- | --- |
| [`skylark-embedding-vision-251215`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=skylark-embedding-vision) | Video | Chinese | \
| | Image | English | \
| | Text | |

<span id="embedding-limits"></span>
### Limits

| Model ID | Context | Max vector dimension | Max RPM | Max TPM |
| --- | --- | --- | --- | --- |
| [`skylark-embedding-vision-251215`](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=skylark-embedding-vision) | 128K | 2048 | 1.2K | 1200K |
