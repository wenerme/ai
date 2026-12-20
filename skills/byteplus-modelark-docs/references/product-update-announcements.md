# Product updates

> The complete documentation index is available at [llms.txt](https://ai.byteplus.com/ark/llms.txt). Append `.md` to any documentation page URL to get its Markdown version.

This document describes the key feature updates of the ModelArk platform.

> For more information, see [Model releases](https://ai.byteplus.com/docs/model-release-announcement).

> For previously released features, see [Previous releases.](https://ai.byteplus.com/docs/product-update-announcement-2025)

<span id="rn-2611"></span>
## Release note - 202611

| Module | Description |
| --- | --- |
| API |The new `ListModelPrices` API supports batch queries for model prices by model and billing dimension. | \
|  |The [Messages API](https://ai.byteplus.com/docs/messages-api) now supports structured output. | \
|  |The [Responses API](https://ai.byteplus.com/docs/create-model-responses-api#request-parameters) supports the `stop` parameter for specifying stop sequences. | \
|  |The Responses API now ignores [unknown fields](https://ai.byteplus.com/docs/api-schema-upgrade-notice#upgrades-202611) at the top level and in certain request objects. | \
|  |The [input video limit](https://ai.byteplus.com/docs/seedance-2-5-and-2-6#2.5_multimodal_input) for Dreamina-Seedance-2.5 and Dreamina-Seedance-2.5-flash increased to 8.84736M pixels. | \
|  |Dreamina-Seedance-2.5 now supports [10-bit 4K video generation](https://ai.byteplus.com/docs/create-video-generation-task-api). |
| Agent Plan | BytePlus offers [Agent Plan](https://ai.byteplus.com/docs/agent-plan-personal-plan-overview) for individual users and [Agent Plan Team](https://ai.byteplus.com/docs/agent-plan-enterprise-plan-overview) for teams. Only accounts with completed enterprise verification and administrator permissions can purchase Agent Plan Team. |
| Managed Agents |Subscribe to Session, Agent, and Environment events through [webhooks](https://ai.byteplus.com/docs/receive-webhook-events). Use signed callbacks to synchronize state or trigger downstream tasks. | \
|  |[Cloud sandbox environments](https://ai.byteplus.com/docs/configure-cloud-environment) support prebuilt dependencies, configurable CPU and memory, and a browser template for web automation. | \
|  |[Scheduled deployments](https://ai.byteplus.com/docs/schedule-agent-runs) support cron schedules and manual runs. | \
|  |The [Create Session API](https://ai.byteplus.com/docs/create-session-api) supports initial messages and inline creation of the Agent and Environment. | \
|  |The [Session workspace](https://ai.byteplus.com/ark/region:ap-southeast-1/managed-agents/sessions?projectName=default) now has separate conversation and debugging views, a file tree for browsing files and multimodal artifacts, and navigation across nested subagent calls. |
| Online inference |Online inference supports [log delivery](https://ai.byteplus.com/ark/region:ap-southeast-1/endpoint/create) to BytePlus Torch Log Service (TLS). | \
|  |Monitoring data can now be sent to a separate [VMP workspace](https://ai.byteplus.com/docs/monitoring-data-delivery) for each project. |
| Fine-tuning |The dashboard supports filtering and aggregating [fine-tuning metrics](https://ai.byteplus.com/ark/region:ap-southeast-1/finetune) by file or validation set. It also supports saving existing multi-task comparison views and managing experiments. | \
|  |[Fine-tuning charts](https://ai.byteplus.com/ark/region:ap-southeast-1/finetune) now support regular expression filters, curve smoothing, linked views, and custom axes. This update also improves chart performance and adds resizing, full-screen viewing, and export. |
| Playground |The Model Playground supports audio generation with [Dola-Seed-Audio-1.5](https://ai.byteplus.com/docs/seed-audio-1-5) and chat with [GLM-5.4](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=glm-5-4). | \
|  |The maximum output image size for [Dola-Seedream-5.5](https://ai.byteplus.com/docs/seedream-5-5#output-specifications) increased to 8.2944M pixels. | \
|  |The [Model Playground](https://ai.byteplus.com/ark/region:ap-southeast-1/experience/gen_video?model=dreamina-seedance-2-5-260628) now offers Dreamina-Seedance-2.5-flash and supports 4K video generation with Dreamina-Seedance-2.5. |

<span id="rn-2610"></span>
## Release note - 202610

| Module | Description |
| --- | --- |
| Tools | The [DeepSeek Harness plugin](https://ai.byteplus.com/docs/coding-plan-personal-ai-deepseek-harness#configure-deepseek-harness) supports connecting Agent Plan, Coding Plan, or postpaid models through the official ModelArk plugin. |
| API | The validity period of [Draft](https://ai.byteplus.com/docs/video-generation-tutorial#5acd28c8) video task IDs is extended to 14 days. After expiration, the Draft video cannot be used to generate a final video. |
| Playground | Added experience with the Kimi-K3.1-Pro, DeepSeek-V4.1-Flash, and DeepSeek-V4.1-Flash-Economy models in the [Experience Center](https://ai.byteplus.com/ark/region:ap-southeast-1/experience). |
| Model Finetune | The `lora_alpha` hyperparameter is no longer available for LoRA training tasks. Use `lora_scaling=1.0` instead. See [Model fine-tuning overview](https://ai.byteplus.com/docs/fine-tuning-overview). |
| Usage |Supports querying usage by request and asynchronous task. See [Query single request usage](https://ai.byteplus.com/docs/get-inference-request-usage-api) and [Query asynchronous task usage](https://ai.byteplus.com/docs/get-inference-task-usage-api). | \
| |Call data can be split by model, inference endpoint, and API Key, with further usage detail available. See [IAM API Key best practices](https://ai.byteplus.com/docs/iam-api-key-best-practices). |
| Managed Agents |Supports [Webhook notifications](https://ai.byteplus.com/docs/receive-webhook-events), which can be subscribed to as needed for key events such as session lifecycle, Agent, and resource changes. | \
| |Supports [asynchronous tool execution](https://ai.byteplus.com/docs/background-tool-tasks). | \
| |When a task has ended, supports [archiving the Session](https://ai.byteplus.com/docs/manage-session) to release runtime resources while retaining the configuration and history for querying. | \
| |The Session API supports returning [usage information](https://ai.byteplus.com/docs/manage-session). | \
| |Supports configuring [automatic context compaction](https://ai.byteplus.com/docs/context-compaction). | \
| |Adds `session.usage` usage statistics. See [Manage Session](https://ai.byteplus.com/docs/manage-session). |

<span id="rn-2609"></span>
## Release note - 202609

| Module | Description |
| --- | --- |
| Console | The homepage supports displaying the [account balance](https://ai.byteplus.com/ark/region:ap-southeast-1/overview). |
| Model Inference |Added [Online inference (Flex)](https://ai.byteplus.com/docs/online-inference-flex), which lets you use low-priority resources for inference by specifying `service_tier=flex` in your request. Flex has an independent TPM quota and a more favorable price, making it suitable for latency-insensitive scenarios. Requests in Flex mode are queued and retried on the server side. You can use `X-Ark-Max-Wait-Timeout-Ms` to specify the server-side timeout, up to a maximum of 20 minutes. | \
| |Added model-level and endpoint-level [usage limits](https://ai.byteplus.com/ark/region:ap-southeast-1/openManagement). You can configure usage controls by model or endpoint. When the limit is reached, the platform automatically suspends the corresponding model service or endpoint service. |
| Managed Agents |Added support for project-level permission management across all Managed Agents modules. | \
| |The Session detail page adds a file resource system that supports previewing and uploading file resources, making it easy to view resource status, mount paths, and other related information. | \
| Model finetune | Model fine-tuning [performance metrics](https://ai.byteplus.com/docs/fine-tuning-overview) now support multi-task comparison, allowing you to compare training metric curves across tasks in one view. |
| Playground |Responses API supports parsing external link readers, with no cloud service activation required. The platform provides online browsing and non-PDF parsing for a seamless experience. | \
| |[Dreamina-Seedance-2.5](https://ai.byteplus.com/ark/region:ap-southeast-1/experience/gen_video?model=dreamina-seedance-2-5-260628) supports sample generation mode. Try it in the Experience Center. |
| Gallery | [Gallery](https://ai.byteplus.com/ark/region:ap-southeast-1/gallery) is now available, allowing you to browse high-quality Seedance film and TV works, as well as information on select open-source productions. |
| API | [API compatibility enhancements](https://ai.byteplus.com/docs/api-schema-upgrade-notice). |

<span id="rn-2608"></span>
## Release note - 202608

| Module | Description |
| --- | --- |
| Playground | The [Voice Playground](https://ai.byteplus.com/ark/region:ap-southeast-1/experience/voice?model=dola-seed-audio-1-0) now supports experience with the `Dola-Seed-Audio-1.0` model. |
| Managed Agents | Added support for [custom skill](https://console.byteplus.com/ark/region:ap-southeast-1/managed-agents/skills) downloads. | \
|  | [Credentials Optimization](https://console.byteplus.com/ark/region:ap-southeast-1/managed-agents/credentials-vault): supports custom header authentication and re-editing of custom MCP configurations. | \
|  | Environments [introduces reusable TOS artifact storage configurations](https://ai.byteplus.com/docs/create-environment-api), allowing Agent artifacts to be uniformly saved to specified TOS directories by default according to the environment. Session-level override is also supported, maintaining flexibility for special scenarios. | \
|  | Added a user message queueing mechanism, allowing users to continue sending messages while an Agent is busy. Queued messages are consumed automatically between runs to improve conversation continuity and correction efficiency. | \
|  | Added a [Quickstart onboarding flow](https://console.byteplus.com/ark/region:ap-southeast-1/managed-agents/quickstart), enabling new users to initialize Agents, configure environments, run trials, and integrate APIs in 3 minutes using templates or natural language. | \
|  | Users can more conveniently [view, configure, and manage skills](https://console.byteplus.com/ark/region:ap-southeast-1/managed-agents/skills) in Managed Agents, and directly select and orchestrate available skills when building Agents. | \
|  | Users can configure model thinking mode and reasoning intensity parameters as needed in [Managed Agents](https://console.byteplus.com/ark/region:ap-southeast-1/managed-agents/agents/create), allowing more flexible control over model behavior during Agent setup and runtime. |
| Activation | Added support for [deactivating the Managed Agents service](https://console.byteplus.com/ark/region:ap-southeast-1/openManagement?LLM=%7B%7D&advancedActiveKey=manageAgent). |
| API | Added support for downloading Managed Agents [session artifacts](https://ai.byteplus.com/docs/search-files-api) via the Files API. | \
|  | [Error Code](https://ai.byteplus.com/docs/error-codes) optimization for Managed Agents: errors are now distinguished between the HTTP phase and the SSE phase based on the delivery channel. | \
|  | The [Session Query](https://ai.byteplus.com/docs/get-session-api) API endpoint now returns the configuration snapshot of each sub-agent invoked within a session. | \
|  | The Chat and Responses APIs support the [reasoning_effort parameter with compatibility handling](https://ai.byteplus.com/docs/deep-thinking#fc5eac89). Values outside the supported range of the current model or API are processed according to compatibility logic. |

<span id="rn-2607"></span>
## Release note - 202607

| Module | Description |
| --- | --- |
| Managed Agents | Added [Managed Agents Product Demonstration Cookbook](https://ai.byteplus.com/docs/managed-agent-custom-tool-tutorial). | \
|  | Supports custom scripts configuration for [Environment](https://ai.byteplus.com/docs/configure-cloud-environment). | \
|  | Added streaming output capability for Agent thinking and message. | \
|  | Supports overriding Agent and Environment configurations during session creation. | \
|  | Supports injecting credentials via environment variables (ENV), covering managed credentials and credential-switching scenarios. | \
|  | Added custom tool capability for end-user [Custom Tool](https://ai.byteplus.com/docs/managed-agent-custom-tool-tutorial). | \
|  | Supports custom [skills](https://ai.byteplus.com/docs/skills). |
| API | Released model activation APIs, including [Batch activation of foundation models](https://ai.byteplus.com/docs/activate-models-api), [Enable automatic activation of new models](https://ai.byteplus.com/docs/enable-auto-model-activation-api), [Turn off automatic activation of new models](https://ai.byteplus.com/docs/disable-auto-model-activation-api), [Query model activation details](https://ai.byteplus.com/docs/get-model-activation-api), and [List activated models](https://ai.byteplus.com/docs/list-model-activations-api). | \
|  | Released `GetArkOfficialResult` - [Obtain ModelArk artifact verification result](https://ai.byteplus.com/docs/get-ark-official-result-api) API. |
| Model Generations Quality Diagnostics | Launched [Model Generations Quality Diagnostics](https://ai.byteplus.com/docs/model-diagnostic-service-acknowledgement). Once users enable this feature, the platform will retain input and output data to track and diagnose issues related to generation quality. Task data is retained for 3 days by default, and data retention will cease immediately after the feature is disabled. |
| Copyright Commercialization | Enabled copyright library capability. |

<span id="rn-2606"></span>
## Release note - 202606

| Module | Description |
| --- | --- |
| API | Added support for 4K resolution in [Dreamina-Seedance-2.0](https://ai.byteplus.com/ark/region:ap-southeast-1/model/detail?Id=dreamina-seedance-2-0&_vtm_=a78999.b69280.0_0.0_0.auth_login_signup-42.41_7652373917182445061). |

<span id="rn-2605"></span>
## Release note - 202605

| Module | Description |
| --- | --- |
| Model Playground | Added [audio understanding](https://ai.byteplus.com/docs/audio-understanding) support for the Dola-Seed-2.0-lite and Dola-Seed-2.0-mini models. | \
|  | [Dola-Seedream-5.0](https://ai.byteplus.com/docs/image-generation-tutorial) supports output 4k images now. |
| Coding Plan | Supports the DeepSeek-V4 model family. | \
|  | Supports the [Responses API](https://ai.byteplus.com/docs/create-model-responses-api). | \
|  | Supports [integration with the latest Codex CLI](https://ai.byteplus.com/docs/coding-plan-personal-ai-codex). |
| API | The [Video generation API](https://ai.byteplus.com/docs/create-video-generation-task-api) now includes a `priority` field, which lets you set request-level task priority within the same inference endpoint. | \
|  | [Seedance-2.0 series models](https://ai.byteplus.com/docs/create-video-generation-task-api) now support `heic` and `heif` input image formats. |

<span id="d22fddc7"></span>
## Release note - 202604

|Module | Description |Document/link |
|---|---|---|
|Model Playground | Dreamina-Seedance-2.0 now supports 1080p output. |[Model Playground](https://ai.byteplus.com/ark/region:ap-southeast-1/experience/chat?csid=excs-202605081959-%5BnhuY1R_p4nHfgw2FO4L3U%5D&modelId=seed-2-0-code-preview-260328) |
|Model Inference |The custom endpoint details page now shows the default value of the thinking parameter and supports editing it. If either thinking.type or reasoning_effort is explicitly provided in an API request, the API request value takes precedence. |[Online Inference](https://ai.byteplus.com/docs/manage-inference-endpoints#86e82076)  | \
| |The default thinking mode configuration is preserved when switching model versions. |[Batch Inference](https://ai.byteplus.com/docs/batch-inference-via-console#c34d231e)  | \
| |Ark now trusts face-containing outputs generated by the following models. You can use face-containing source outputs generated by these models under your account within the last 30 days as input materials for further creation with the Seedance-2.0 series models. | |
|Token calculator |Dreamina-Seedance-2.0 and Dreamina-Seedance-2.0-fast are now supported. |[Token calculator](https://ai.byteplus.com/ark/region:ap-southeast-1/tokenCalculator) | \
| | | |
|API |The input image size limit for the Image Generation API has been increased from 10MB to 30MB. |[Image generation](https://ai.byteplus.com/docs/image-generation-api) | \
| | | |
|API Key Management |Support billing at the API Key level. |[Monitoring](https://ai.byteplus.com/docs/usage-statistics) | \
| | | |

<span id="a72573fe"></span>
## Release note - 202603

|Module |Description |Document/link |
|---|---|---|
|Starter apps | Support long Video Understanding, with models including Dola-Seed-2.0-lite and Dola-Seed-2.0-mini. |[Starter apps](https://ai.byteplus.com/ark/region:ap-southeast-1/application) |
|API  |Responses API Prefill mode now supports context caching |[Prefill-based response](https://ai.byteplus.com/docs/responses-api-text-generation#a1384090) | \
| |The thinking summary is enabled by default for the Seed pro and lite models of version 260328 and later. When it is enabled, the summary of the model's thinking content (choices.message.reasoning_content) and the encrypted thinking content (choices.message.encrypted_content) will be returned instead of the thinking content. |[Output-thinking-summary](https://ai.byteplus.com/docs/deep-thinking#8cfd447b) | \
| | | | \
| | | |

<span id="c8adbe9f"></span>
## Release note - 202602

|Module |Description |Document/link |
|---|---|---|
|Playground | Playground supports trial access to ByteDance-Seedream-5.0-lite/260128 |[Playground](https://ai.byteplus.com/ark/region:ap-southeast-1/experience) | \
| | | |
|Model Inference |SNS integration is available, supporting user subscription to model unit notifications and batch inference alerts. |[Online Inference](https://ai.byteplus.com/docs/manage-inference-endpoints#86e82076)  | \
| |Video generation models support monitoring alert configuration via VMP. |[Batch Inference](https://ai.byteplus.com/docs/batch-inference-via-console#75759432)  | \
| | | |
|API  |Seed-2.0-mini model error code updates: when requests are sent to the ModelArk platform excessively fast, the error code will be updated from **ServerOverloaded** to **RequestBurstTooFast**. The new models up from 2.0 will follow this rule. Please note that in scenarios such as the platform having reached an excessively high load percentage or accessing an endpoint that has not been used for a long time, the error code will still return **ServerOverloaded**. For models before Seed-2.0, the error code will remain **ServerOverloaded** as before. |[API](https://ai.byteplus.com/docs/api-key)  | \
| |Seed-2.0 upgraded image/video understanding capabilities | | \
| |For security moderation scenarios, new error codes have been added to vision models. | | \
| |ByteDance-Seedream-5.0-lite/260128 API has been fully released. | |

<span id="301dd6a6"></span>
## Release note - 202601

|Module |Description |Document/link |
|---|---|---|
|API | Bytedance-Seedance-1.5-pro model supports generating 1080p videos. |[Video Generation API](https://ai.byteplus.com/docs/create-video-generation-task-api) | \
| |Bytedance-Seedance-1.5-pro model supports the Draft Sample Mode. | |
|Coding Plan |Coding Plan has been upgraded to support auto mode and multiple models. |[Coding Plan](https://ai.byteplus.com/docs/coding-plan-personal-plan-overview) | \
| | | |
|Playground |Download supported for storybooks generated by Seedream-4.0. |[Playground](https://ai.byteplus.com/ark/region:ap-southeast-1/experience) | \
| | | |
|Usage |Usage viewing period is extended to 6 months | | \
| | |[Usage](https://ai.byteplus.com/ark/region:ap-southeast-1/usageTrackin) |
|Foundation models |Support model comparison and card view on the foundation model page |[Foundation models](https://ai.byteplus.com/ark/region:ap-southeast-1/model) | \
| | | |

|<style> | \
|table { | \
|  width: 100%; | \
|  table-layout: fixed; | \
|} | \
| | \
|/* Directly set the width for table headers (example: 4 columns) */ | \
|th:nth-child(1) { width: 4% !important; } | \
|th:nth-child(2) { width: 12.5% !important; } | \
|th:nth-child(3) { width: 4% !important; } | \
|th:nth-child(4) { width: 12.5% !important; } | \
|th:nth-child(5) { width: 12.5% !important; } | \
|th:nth-child(6) { width: 12.5% !important; } | \
|th:nth-child(7) { width: 12.5% !important; } | \
|th:nth-child(8) { width: 12.5% !important; } | \
| | \
|/* Ensure that cells inherit the header width */ | \
|td { | \
|  width: inherit !important; | \
|  box-sizing: border-box; | \
|} | \
|     | \
|     | \
|/* Responsive picture */ | \
|img { | \
|    max-width: 100%; | \
|    height: auto; | \
|    border-radius: 4px; | \
|} | \
|     | \
|     | \
|</style> |
|---|
