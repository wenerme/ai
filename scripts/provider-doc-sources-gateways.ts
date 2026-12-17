import type { ProviderSource } from './provider-doc-sources';

function allowlist(prefix: string, required: readonly string[]) {
  return {
    prefixes: [prefix],
    stripPrefix: prefix,
    selected: required.map((path) => prefix + path),
    required,
    minPages: required.length,
    maxPages: required.length,
  };
}

export const gatewayProviderSources: readonly ProviderSource[] = [
  {
    skill: "bifrost-docs",
    origin: "https://docs.getbifrost.ai",
    discovery: { kind: "llms", path: "/_llms/oss.txt" },
    ...allowlist("/", [
      "overview.md",
      "quickstart/gateway/setting-up.md",
      "quickstart/gateway/provider-configuration.md",
      "features/drop-in-replacement.md",
      "features/retries-and-fallbacks.md",
      "features/governance/virtual-keys.md",
      "providers/provider-routing.md",
      "providers/aliasing-models.md",
      "providers/response-headers.md",
      "providers/custom-pricing.md",
      "providers/datasheet-editor.md",
    ]),
  },
  {
    skill: "portkey-docs",
    origin: "https://portkey.ai",
    // The index still links to the previous docs host, which redirects page requests.
    aliases: ["https://docs.portkey.ai"],
    discovery: { kind: "llms", path: "/docs/_llms/latest.txt" },
    ...allowlist("/docs/", [
      "api-reference/inference-api/introduction.md",
      "api-reference/inference-api/authentication.md",
      "api-reference/inference-api/error-codes.md",
      "api-reference/inference-api/config-object.md",
      "api-reference/inference-api/chat.md",
      "api-reference/inference-api/responses/responses.md",
      "api-reference/inference-api/models/models.md",
    ]),
  },
  {
    skill: "fal-docs",
    origin: "https://fal.ai",
    // The overview index links to a separate documentation index for detailed Model API guides.
    discovery: { kind: "curated", path: "/docs/llms.txt" },
    ...allowlist("/docs/", [
      "documentation/quickstart.md",
      "documentation/model-apis/overview.md",
      "documentation/model-apis/authentication/key-based.md",
      "documentation/model-apis/pricing.md",
      "documentation/model-apis/inference/queue.md",
      "documentation/model-apis/inference/webhooks.md",
      "documentation/model-apis/request-errors.md",
      "api-reference/inference-api/index.md",
      "api-reference/inference-api/queue/submit.md",
      "api-reference/inference-api/queue/status.md",
      "api-reference/inference-api/queue/result.md",
      "api-reference/inference-api/sync/run.md",
    ]),
    specs: [
      { url: "https://fal.ai/docs/api-reference/inference-api/openapi/queue.json", path: "queue.openapi.json" },
      { url: "https://fal.ai/docs/api-reference/inference-api/openapi/sync.json", path: "sync.openapi.json" },
    ],
    specReferences: {
      "/api-reference/inference-api/openapi/queue.json": "/docs/api-reference/inference-api/openapi/queue.json",
      "/api-reference/inference-api/openapi/sync.json": "/docs/api-reference/inference-api/openapi/sync.json",
    },
  },
];
