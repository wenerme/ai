import { gatewayProviderSources } from "./provider-doc-sources-gateways";
import { multimodalProviderSources } from "./provider-doc-sources-multimodal";
import { pacificProviderSources } from "./provider-doc-sources-pacific";
import { specialtyProviderSources } from "./provider-doc-sources-specialty";

export interface ProviderSource {
  skill: string;
  /** Domestic refresh is a separate CI step, preserving the existing run's evidence contract. */
  refreshInCI?: true | "domestic";
  origin: string;
  discovery: { kind: "llms" | "sitemap" | "curated"; path: string };
  aliases?: readonly string[];
  prefixes: readonly string[];
  selected?: readonly string[];
  omit?: readonly string[];
  stripPrefix?: string;
  /** Curated pages whose canonical URL serves Markdown through Accept negotiation. */
  markdownAccept?: boolean;
  specs?: readonly (string | { url: string; path: string })[];
  /** Exact publisher spellings that resolve to a different official spec URL. */
  specReferences?: Readonly<Record<string, string>>;
  defaultSpec?: string;
  required: readonly string[];
  minPages: number;
  maxPages: number;
  pacingMs?: number;
  apiKeyEnv?: string;
  stripSiteDecorations?: boolean;
}

function curated(prefix: string, required: readonly string[]) {
  return { prefixes: [prefix], stripPrefix: prefix, selected: required.map((path) => prefix + path), required, minPages: required.length, maxPages: required.length };
}

export const providerSources: readonly ProviderSource[] = [
  ...pacificProviderSources,
  ...specialtyProviderSources,
  ...multimodalProviderSources,
  ...gatewayProviderSources,
  {
    skill: "exa-docs",
    origin: "https://exa.ai",
    aliases: ["https://docs.exa.ai"],
    discovery: { kind: "llms", path: "/docs/llms.txt" },
    ...curated("/docs/", [
      "get-started/quickstart.md", "search/quickstart.md", "contents/quickstart.md",
      "admin/pricing.md", "admin/billing.md", "admin/openapi-spec.md", "changelog.md",
    ]),
    specs: [
      { url: "https://exa.ai/docs/exa-spec.json", path: "api.openapi.json" },
      { url: "https://exa.ai/docs/team-management-spec.yaml", path: "team-management.openapi.yaml" },
    ],
  },
  {
    skill: "deepseek-docs",
    refreshInCI: "domestic",
    origin: "https://api-docs.deepseek.com",
    discovery: { kind: "sitemap", path: "/zh-cn/sitemap.xml" },
    prefixes: ["/zh-cn/"],
    omit: ["/zh-cn/"], // The site homepage is only available as HTML.
    stripPrefix: "/zh-cn/",
    required: ["api/create-chat-completion.md", "api/create-message.md", "api/create-response.md", "guides/tool_calls.md", "quick_start/pricing.md", "updates.md"],
    minPages: 60,
    maxPages: 150,
  },
  {
    skill: "zhipu-docs",
    refreshInCI: "domestic",
    origin: "https://docs.bigmodel.cn",
    discovery: { kind: "llms", path: "/llms.txt" },
    prefixes: ["/cn/", "/api-reference/"],
    // The /api-reference pages may just point to a method and operation in one of these files.
    specs: ["/openapi/openapi.json",
      { url: "https://docs.bigmodel.cn/openapi/openapi-responses.json", path: "openapi/responses.openapi.json" },
      { url: "https://docs.bigmodel.cn/openapi/openapi-managed-agents.json", path: "openapi/managed-agents.openapi.json" },
      { url: "https://docs.bigmodel.cn/openapi/openapi-channel.json", path: "openapi/channel.openapi.json" },
      "/asyncapi/asyncapi.json"],
    required: ["cn/guide/start/quick-start.md", "cn/guide/start/model-overview.md", "cn/guide/start/pricing.md", "cn/api/api-code.md", "api-reference/模型-api/对话补全.md", "api-reference/response/创建-response.md"],
    minPages: 220,
    maxPages: 400,
    apiKeyEnv: "ZHIPU_API_KEY",
  },
  {
    skill: "kimi-docs",
    refreshInCI: "domestic",
    origin: "https://platform.kimi.com",
    discovery: { kind: "llms", path: "/docs/llms.txt" },
    prefixes: ["/docs/guide/", "/docs/api/", "/docs/pricing/", "/docs/changelog/", "/docs/get-api-key.md", "/docs/models.md"],
    stripPrefix: "/docs/",
    specs: ["/docs/openapi.json"],
    defaultSpec: "/docs/openapi.json",
    required: ["get-api-key.md", "models.md", "api/chat.md", "api/responses.md", "api/messages.md", "api/errors.md", "openapi.json"],
    minPages: 60,
    maxPages: 130,
  },
  {
    skill: "minimax-docs",
    refreshInCI: "domestic",
    origin: "https://platform.minimax.cn",
    aliases: ["https://platform.minimaxi.com"], // The mainland index still links to the former domain.
    discovery: { kind: "llms", path: "/docs/llms.txt" },
    ...curated("/docs/", [
      "guides/models-intro.md", "guides/quickstart-preparation.md", "guides/quickstart-sdk.md", "guides/rate-limits.md",
      "guides/text-generation.md", "guides/server-tools.md", "api-reference/text-prompt-caching.md",
      "api-reference/api-overview.md", "api-reference/errorcode.md", "api-reference/text-anthropic-api.md", "api-reference/text-openai-api.md",
      "api-reference/text-ai-sdk.md", "api-reference/text-chat-anthropic.md", "api-reference/text-chat-openai.md", "api-reference/responses-create.md",
      "api-reference/responses-input-tokens.md", "api-reference/models/openai/list-models.md", "api-reference/models/openai/retrieve-model.md",
      "api-reference/models/anthropic/list-models.md", "api-reference/models/anthropic/retrieve-model.md", "pricing/overview.md", "release-notes/models.md",
      "api-reference/speech-t2a-http.md", "api-reference/speech-t2a-async-create.md", "api-reference/speech-t2a-async-query.md",
      "api-reference/voice-cloning-uploadcloneaudio.md", "api-reference/voice-cloning-clone.md", "api-reference/voice-design-design.md",
      "api-reference/music-generation.md", "api-reference/video-generation-v2-create.md", "api-reference/video-generation-v2-query.md",
      "release-notes/apis.md",
    ]),
    specs: [
      ...[
        ["text/api/openapi-chat-anthropic.json", "text/api/chat-anthropic.openapi.json"],
        ["text/api/openapi-chat-openai.json", "text/api/chat-openai.openapi.json"],
        ["text/api/openapi-responses.json", "text/api/responses.openapi.json"],
        ["models/openai/api/list-models.json", "models/openai/api/list-models.openapi.json"],
        ["models/openai/api/retrieve-model.json", "models/openai/api/retrieve-model.openapi.json"],
        ["models/anthropic/api/list-models.json", "models/anthropic/api/list-models.openapi.json"],
        ["models/anthropic/api/retrieve-model.json", "models/anthropic/api/retrieve-model.openapi.json"],
      ].map(([upstream, local]) => ({ url: `https://platform.minimax.cn/docs/api-reference/${upstream}`, path: `api-reference/${local}` })),
      "/docs/api-reference/speech/t2a/api/openapi.json", "/docs/api-reference/speech/t2a-async/api/openapi.json",
      "/docs/api-reference/speech/voice-cloning/api/openapi.json", "/docs/api-reference/speech/voice-design/api/openapi.json",
      "/docs/api-reference/music/api/openapi.json",
      { url: "https://platform.minimax.cn/docs/api-reference/speech/voice-cloning/api/upload-file.json", path: "api-reference/speech/voice-cloning/api/upload-file.openapi.json" },
      { url: "https://platform.minimax.cn/docs/api-reference/video/generation/api/v2-video-generation.json", path: "api-reference/video/generation/api/v2-video-generation.openapi.json" },
    ],
  },
  {
    skill: "stepfun-docs",
    refreshInCI: "domestic",
    origin: "https://platform.stepfun.com",
    discovery: { kind: "llms", path: "/docs/llms.txt" },
    prefixes: ["/docs/zh/quickstart/", "/docs/zh/guides/models/", "/docs/zh/guides/developer/", "/docs/zh/guides/pricing/", "/docs/zh/api-reference/"],
    stripPrefix: "/docs/zh/",
    required: ["quickstart/overview.md", "guides/models/list.md", "guides/developer/tool-call.md", "api-reference/chat/chat-completion-create.md", "api-reference/chat/messages-create.md", "api-reference/responses/responses-create.md"],
    minPages: 65,
    maxPages: 155,
    apiKeyEnv: "STEPFUN_API_KEY",
  },
  {
    skill: "mimo-docs",
    refreshInCI: "domestic",
    origin: "https://mimo.mi.com",
    discovery: { kind: "llms", path: "/llms.txt" },
    prefixes: ["/docs/en-US/quick-start/summary/", "/docs/en-US/quick-start/usage-guide/", "/docs/en-US/api/", "/docs/en-US/integration/", "/docs/en-US/price/"],
    stripPrefix: "/docs/en-US/",
    required: ["quick-start/summary/first-api-call.md", "api/chat/openai-api-post.md", "api/chat/responses-post.md", "api/chat/anthropic-api-post.md", "api/guidance/error-codes.md"],
    minPages: 34,
    maxPages: 105,
    apiKeyEnv: "MIMO_API_KEY",
  },
  {
    skill: "volcengine-ark-docs",
    refreshInCI: "domestic",
    origin: "https://ark.volcengine.com",
    discovery: { kind: "llms", path: "/llms.txt" },
    ...curated("/region:cn-beijing/docs/", [
      "quick-start.md", "quick-start-code.md", "base-url-and-authentication.md", "api-key.md", "model-list.md", "model-pricing.md",
      "text-generation.md", "deep-thinking.md", "context-cache.md", "structured-output-beta.md", "chat-api.md", "compatible-with-openai-sdk.md",
      "responses-api-migration.md", "responses-api-text-generation.md", "responses-api-structured-output.md", "responses-api-deep-thinking.md",
      "responses-api-tool-calling.md", "create-model-responses-api.md", "list-model-responses-api.md", "delete-model-responses-api.md",
      "streaming-responses-tools.md", "messages-api.md", "messages-count-tokens-api.md", "error-codes.md",
      // The former seedance-2-5.md permanently redirects to this indexed guide.
      "seedance-2-5-and-2-6.md", "seedance-2-0.md", "seedream-5-5.md", "seedream-5-0-pro.md", "image-generation-api.md",
      "create-video-generation-task-api.md", "get-video-generation-task-api.md", "list-video-generation-tasks-api.md",
      "cancel-or-delete-video-generation-tasks-api.md", "model-release-announcement.md", "product-update-announcements.md",
    ]),
  },
  {
    skill: "xai-grok-docs",
    refreshInCI: true,
    origin: "https://docs.grok.com",
    discovery: { kind: "llms", path: "/llms.txt" },
    ...curated("/developers/", [
      "models.md", "pricing.md", "rate-limits.md", "release-notes.md", "rest-api-reference/inference/chat-completions.md",
      "rest-api-reference/inference/responses.md", "rest-api-reference/inference/models.md",
    ]),
    specs: ["/openapi.json"],
    apiKeyEnv: "XAI_API_KEY",
  },
  {
    skill: "aws-bedrock-docs",
    refreshInCI: true,
    origin: "https://docs.aws.amazon.com",
    discovery: { kind: "curated", path: "/bedrock/latest/userguide/llms.txt" },
    ...curated("/", [
      "bedrock/latest/APIReference/API_runtime_Converse.md", "bedrock/latest/userguide/inference-responses-api.md",
      "bedrock/latest/userguide/models-api-compatibility.md", "bedrock/latest/userguide/model-cards.md",
      "bedrock/latest/userguide/model-lifecycle.md", "bedrock/latest/userguide/model-lifecycle-legacy.md",
      "bedrock/latest/userguide/bedrock-ug-doc-history.md", "general/latest/gr/bedrock.md",
    ]),
  },
  {
    skill: "azure-foundry-docs",
    refreshInCI: true,
    origin: "https://learn.microsoft.com",
    discovery: { kind: "curated", path: "/en-us/azure/foundry/" },
    markdownAccept: true,
    ...curated("/en-us/azure/foundry/", [
      "openai/how-to/responses.md", "foundry-models/concepts/models-sold-directly-by-azure.md",
      "openai/concepts/model-retirement-schedule.md", "openai/quotas-limits.md", "foundry-models/quotas-limits.md",
    ]),
  },
  {
    skill: "vercel-ai-gateway-docs",
    refreshInCI: true,
    origin: "https://vercel.com",
    discovery: { kind: "curated", path: "/docs/ai-gateway" },
    ...curated("/", [
      "docs/ai-gateway.md", "docs/ai-gateway/pricing.md", "docs/ai-gateway/rate-limits.md",
      "docs/ai-gateway/sdks-and-apis/rest-api.md", "docs/ai-gateway/sdks-and-apis/openai-chat-completions/chat-completions.md",
      "ai-gateway/models.md", "changelog/ai-gateway-is-now-generally-available.md",
    ]),
    apiKeyEnv: "AI_GATEWAY_API_KEY",
  },
  {
    skill: "deepinfra-docs",
    refreshInCI: true,
    origin: "https://docs.deepinfra.com",
    discovery: { kind: "llms", path: "/llms.txt" },
    ...curated("/", [
      "models.md", "account/rate-limits.md", "api-reference/chat-completions/openai-chat-completions.md",
      "api-reference/responses/openai-responses.md", "api-reference/models/openai-models.md",
    ]),
    specs: [{ url: "https://api.deepinfra.com/openapi.json", path: "openapi.json" }],
    apiKeyEnv: "DEEPINFRA_TOKEN",
  },
  {
    skill: "together-ai-docs",
    refreshInCI: true,
    origin: "https://docs.together.ai",
    discovery: { kind: "llms", path: "/llms.txt" },
    ...curated("/", [
      "docs/serverless/models.md", "docs/serverless/rate-limits.md", "docs/dedicated-endpoints/pricing.md", "docs/changelog.md",
      "reference/chat-completions.md", "docs/inference/chat/parameters.md",
    ]),
    specs: ["/openapi.yaml"],
    defaultSpec: "/openapi.yaml",
    apiKeyEnv: "TOGETHER_API_KEY",
  },
  {
    skill: "fireworks-ai-docs",
    refreshInCI: true,
    origin: "https://docs.fireworks.ai",
    discovery: { kind: "llms", path: "/llms.txt" },
    ...curated("/", [
      "api-reference/post-chatcompletions.md", "api-reference/post-responses.md", "api-reference/list-models.md",
      "serverless/pricing.md", "serverless/rate-limits.md", "updates/changelog.md",
    ]),
    specs: ["/merged.openapi.yaml"],
    defaultSpec: "/merged.openapi.yaml",
    apiKeyEnv: "FIREWORKS_API_KEY",
  },
  {
    skill: "huawei-modelarts-maas-docs",
    refreshInCI: true,
    origin: "https://support.huaweicloud.com",
    discovery: { kind: "llms", path: "/maas/llms.txt" },
    ...curated("/", [
      "model-call-maas/model-call-019.md", "model-call-maas/model-call-029.md", "api-maas/api-maas-0005.md",
      "model-list-maas/model_list_0001.md", "bulletin-maas/bulletin-maas-0001.md", "bulletin-maas/bulletin-maas-0002.md",
      "price-maas/price-maas-0002.md", "bestpractice-maas/bestpractice_maas_0022.md",
    ]),
  },
  {
    skill: "siliconflow-docs",
    refreshInCI: true,
    origin: "https://docs.siliconflow.com",
    discovery: { kind: "curated", path: "/llms.txt" },
    ...curated("/cn/", [
      "userguide/quickstart.md", "api-reference/chat-completions/chat-completions.md", "api-reference/models/get-model-list.md",
      "userguide/rate-limits/rate-limit-and-upgradation.md", "release-notes/overview.md",
    ]),
    specs: ["/cn/api-reference/openapi.yaml"],
    defaultSpec: "/cn/api-reference/openapi.yaml",
    apiKeyEnv: "SILICONFLOW_API_KEY",
  },
  {
    skill: "kling-docs",
    origin: "https://kling.ai",
    discovery: { kind: "llms", path: "/document-api/llms.txt" },
    ...curated("/document-api/", [
      "guides/get-started/quick-start.md", "guides/capability-map/video.md", "guides/capability-map/image.md",
      "api/get-started/authentication.md", "api/get-started/error-codes.md", "api/get-started/concurrency-rules.md",
      "api/get-started/callbacks.md", "api/get-started/kling-skills.md", "api/usage-guide/kling-4-0.md",
      "api/video/4-0/text-to-video/create-text-to-video.md", "api/video/4-0/text-to-video/query-text-to-video-single.md",
      "api/video/4-0/image-to-video/create-image-to-video.md", "api/video/4-0/image-to-video/query-image-to-video-single.md",
      "api/video/4-0-flash/text-to-video/create-text-to-video.md", "api/video/4-0-flash/text-to-video/query-text-to-video-single.md",
      "api/video/4-0-flash/image-to-video/create-image-to-video.md", "api/video/4-0-flash/image-to-video/query-image-to-video-single.md",
      "api/video/4-0-flash/video-omni/create-omni-video.md", "api/video/4-0-flash/video-omni/query-omni-video-single.md",
      "pricing/base/video.md", "updates/api.md",
    ]),
  },
  {
    skill: "aliyun-bailian-docs",
    refreshInCI: "domestic",
    origin: "https://help.aliyun.com",
    discovery: { kind: "llms", path: "/zh/model-studio/what-is-model-studio/llms.txt" },
    ...curated("/zh/model-studio/", [
      "get-started-with-models.md", "get-api-key.md", "regions.md", "model-studio-model-list.md", "model-pricing.md", "text-generation.md",
      "model-list-visual-understanding.md", "model-list-embedding-reranking.md", "qwen-api-reference.md", "qwen-api-via-openai-chat-completions.md",
      "qwen-api-via-openai-responses.md", "openai-compatible-responses.md", "anthropic-api-messages.md", "qwen-api-via-dashscope.md",
      "qwen-function-calling.md", "qwen-structured-output.md", "context-cache.md", "openai-compatible-batch-chat.md", "list-models.md",
      "error-code.md", "rate-limit.md",
      "happywan.md", "happywan-guide.md", "happywan-video-generation-api-reference.md", "wan3-video-generation-api-reference.md",
      "wan-image-generation-and-editing-api-reference.md", "qwen-image-generation-and-editing-api-reference.md", "qwen-image-api.md",
      "manage-asynchronous-tasks.md", "newly-released-models.md",
    ]),
    pacingMs: 1_500,
    stripSiteDecorations: true,
  },
];
