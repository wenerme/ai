import type { ProviderSource } from './provider-doc-sources';

function selectPages(required: readonly string[]) {
  return {
    prefixes: ["/"],
    selected: required.map((path) => `/${path}`),
    required,
    minPages: required.length,
    maxPages: required.length,
  };
}

export const specialtyProviderSources: readonly ProviderSource[] = [
  {
    skill: "pixverse-docs",
    origin: "https://docs.platform.pixverse.ai",
    // The official index inserts section labels before its Markdown links.
    discovery: { kind: "curated", path: "/llms.txt" },
    ...selectPages([
      "start-here-2394989m0.md", "model-capability-map-2394982m0.md",
      "billing-and-usage-2394984m0.md", "pixverse-api-pricing-2394995m0.md", "concurrency-rules-2394990m0.md",
      "query-task-status-2394991m0.md", "webhook-callbacks-2394994m0.md", "error-codes-2394992m0.md",
      "text-to-video-13016634e0.md", "image-to-video-and-video-templates-13016633e0.md",
      "upload-image-13016631e0.md", "query-task-status-43051212e0.md",
      "get-account-balance-13778057e0.md", "usage-deduction-query-43051211e0.md",
    ]),
    // Endpoint pages include their own OpenAPI documents in fenced code blocks.
  },
  {
    skill: "bfl-docs",
    origin: "https://docs.bfl.ml",
    discovery: { kind: "llms", path: "/llms.txt" },
    ...selectPages([
      "quick_start/get_started.md", "quick_start/pricing.md", "account_management/credits_billing.md",
      "api_integration/integration_guidelines.md", "api_integration/errors.md",
      "flux_3_1/flux31_image_overview.md", "flux_3_1/flux31_image_edit.md", "flux_3_1/flux31_video_overview.md",
      "flux_2/flux2_text_to_image.md", "flux_2/flux2_image_editing.md",
      "api-reference/utility/generate-an-image-with-flux-3-1.md", "api-reference/utility/generate-a-video-with-flux-3-1.md",
      "api-reference/utility/get-result.md", "api-reference/get-the-users-credits.md",
    ]),
    specs: [{ url: "https://api.bfl.ai/openapi.json", path: "openapi.json" }],
    defaultSpec: "https://api.bfl.ai/openapi.json",
    apiKeyEnv: "BFL_API_KEY",
  },
  {
    skill: "fish-audio-docs",
    origin: "https://docs.fish.audio",
    discovery: { kind: "llms", path: "/llms.txt" },
    ...selectPages([
      "developer-guide/getting-started/quickstart.md", "developer-guide/getting-started/api-keys-and-scopes.md",
      "api-reference/introduction.md", "api-reference/endpoint/openapi-v1/text-to-speech.md",
      "api-reference/endpoint/openapi-v1/text-to-speech-stream-with-timestamps.md",
      "api-reference/endpoint/websocket/tts-live.md", "api-reference/endpoint/websocket/realtime.md",
      "api-reference/endpoint/openapi-v1/voice-design.md", "api-reference/endpoint/model/create-model.md",
      "api-reference/endpoint/model/list-models.md", "api-reference/endpoint/model/get-model.md",
      "api-reference/endpoint/model/update-model.md", "api-reference/endpoint/model/delete-model.md",
      "developer-guide/best-practices/real-time-streaming.md", "developer-guide/models-pricing/pricing-and-rate-limits.md",
      "api-reference/endpoint/billing/get-billing-usage.md",
    ]),
    specs: [{ url: "https://docs.fish.audio/api-reference/openapi.json", path: "openapi.json" }],
    defaultSpec: "/api-reference/openapi.json",
    apiKeyEnv: "FISH_API_KEY",
  },
  {
    skill: "tavily-docs",
    origin: "https://docs.tavily.com",
    discovery: { kind: "llms", path: "/llms.txt" },
    ...selectPages([
      "documentation/api-headers.md", "documentation/api-credits.md", "documentation/rate-limits.md",
      "documentation/api-reference/endpoint/search.md", "documentation/api-reference/endpoint/extract.md",
      "documentation/api-reference/endpoint/crawl.md", "documentation/api-reference/endpoint/map.md",
      "documentation/api-reference/endpoint/research.md", "documentation/api-reference/endpoint/research-get.md",
      "documentation/api-reference/endpoint/research-streaming.md", "documentation/api-reference/endpoint/usage.md",
      "sdk/python/quick-start.md", "sdk/javascript/quick-start.md",
    ]),
    specs: [{ url: "https://docs.tavily.com/documentation/api-reference/openapi.json", path: "openapi.json" }],
    defaultSpec: "/documentation/api-reference/openapi.json",
    apiKeyEnv: "TAVILY_API_KEY",
  },
];
