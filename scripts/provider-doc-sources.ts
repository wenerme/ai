export interface ProviderSource {
  skill: string;
  origin: string;
  discovery: { kind: "llms" | "sitemap"; path: string };
  aliases?: readonly string[];
  prefixes: readonly string[];
  selected?: readonly string[];
  omit?: readonly string[];
  stripPrefix?: string;
  specs?: readonly string[];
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
  {
    skill: "deepseek-docs",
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
    origin: "https://docs.bigmodel.cn",
    discovery: { kind: "llms", path: "/llms.txt" },
    prefixes: ["/cn/", "/api-reference/"],
    // The /api-reference pages may just point to a method and operation in one of these files.
    specs: ["/openapi/openapi.json", "/openapi/openapi-responses.json", "/openapi/openapi-managed-agents.json", "/openapi/openapi-channel.json", "/asyncapi/asyncapi.json"],
    required: ["cn/guide/start/quick-start.md", "cn/guide/start/model-overview.md", "cn/guide/start/pricing.md", "cn/api/api-code.md", "api-reference/模型-api/对话补全.md", "api-reference/response/创建-response.md"],
    minPages: 220,
    maxPages: 400,
    apiKeyEnv: "ZHIPU_API_KEY",
  },
  {
    skill: "kimi-docs",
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
    origin: "https://platform.minimax.cn",
    aliases: ["https://platform.minimaxi.com"], // The mainland index still links to the former domain.
    discovery: { kind: "llms", path: "/docs/llms.txt" },
    ...curated("/docs/", [
      "guides/models-intro.md", "guides/quickstart-preparation.md", "guides/quickstart-sdk.md", "guides/rate-limits.md",
      "guides/text-generation.md", "guides/text-m3-function-call.md", "guides/server-tools.md", "api-reference/text-prompt-caching.md",
      "api-reference/api-overview.md", "api-reference/errorcode.md", "api-reference/text-anthropic-api.md", "api-reference/text-openai-api.md",
      "api-reference/text-ai-sdk.md", "api-reference/text-chat-anthropic.md", "api-reference/text-chat-openai.md", "api-reference/responses-create.md",
      "api-reference/responses-input-tokens.md", "api-reference/models/openai/list-models.md", "api-reference/models/openai/retrieve-model.md",
      "api-reference/models/anthropic/list-models.md", "api-reference/models/anthropic/retrieve-model.md", "pricing/overview.md", "release-notes/models.md",
    ]),
    specs: [
      "/docs/api-reference/text/api/openapi-chat-anthropic.json", "/docs/api-reference/text/api/openapi-chat-openai.json", "/docs/api-reference/text/api/openapi-responses.json",
      "/docs/api-reference/models/openai/api/list-models.json", "/docs/api-reference/models/openai/api/retrieve-model.json",
      "/docs/api-reference/models/anthropic/api/list-models.json", "/docs/api-reference/models/anthropic/api/retrieve-model.json",
    ],
  },
  {
    skill: "stepfun-docs",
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
    origin: "https://ark.volcengine.com",
    discovery: { kind: "llms", path: "/llms.txt" },
    ...curated("/region:cn-beijing/docs/", [
      "quick-start.md", "quick-start-code.md", "base-url-and-authentication.md", "api-key.md", "model-list.md", "model-pricing.md",
      "text-generation.md", "deep-thinking.md", "context-cache.md", "structured-output-beta.md", "chat-api.md", "compatible-with-openai-sdk.md",
      "responses-api-migration.md", "responses-api-text-generation.md", "responses-api-structured-output.md", "responses-api-deep-thinking.md",
      "responses-api-tool-calling.md", "create-model-responses-api.md", "list-model-responses-api.md", "delete-model-responses-api.md",
      "streaming-responses-tools.md", "messages-api.md", "messages-count-tokens-api.md", "error-codes.md",
    ]),
  },
  {
    skill: "aliyun-bailian-docs",
    origin: "https://help.aliyun.com",
    discovery: { kind: "llms", path: "/zh/model-studio/what-is-model-studio/llms.txt" },
    ...curated("/zh/model-studio/", [
      "get-started-with-models.md", "get-api-key.md", "regions.md", "model-studio-model-list.md", "model-pricing.md", "text-generation.md",
      "model-list-visual-understanding.md", "model-list-embedding-reranking.md", "qwen-api-reference.md", "qwen-api-via-openai-chat-completions.md",
      "qwen-api-via-openai-responses.md", "openai-compatible-responses.md", "anthropic-api-messages.md", "qwen-api-via-dashscope.md",
      "qwen-function-calling.md", "qwen-structured-output.md", "context-cache.md", "openai-compatible-batch-chat.md", "list-models.md",
      "error-code.md", "rate-limit.md",
    ]),
    pacingMs: 1_500,
    stripSiteDecorations: true,
  },
];
