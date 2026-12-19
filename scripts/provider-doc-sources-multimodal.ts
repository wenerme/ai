import type { ProviderSource } from './provider-doc-sources';

const elevenLabsOrigin = "https://elevenlabs.io";
const elevenLabsSpec = "https://api.elevenlabs.io/openapi.json";

function indexedSelection(prefix: string, pages: readonly string[]) {
  return {
    prefixes: [prefix],
    stripPrefix: prefix,
    selected: pages.map((page) => prefix + page),
    required: pages,
    minPages: pages.length,
    maxPages: pages.length,
  };
}

const elevenLabsSelection = indexedSelection("/docs/", [
  "overview/models.md",
  "eleven-api/quickstart.md",
  "api-reference/introduction.md",
  "api-reference/authentication.md",
  "api-reference/streaming.md",
  "api-reference/analytics/workspace/usage.md",
]);

export const multimodalProviderSources: readonly ProviderSource[] = [
  {
    skill: "wavespeed-docs",
    origin: "https://wavespeed.ai",
    discovery: { kind: "llms", path: "/docs/llms.txt" },
    ...indexedSelection("/docs/", [
      "get-started-api.md", "api-authentication.md", "list-models.md", "submit-task.md",
      "get-result.md", "how-to-use-webhooks.md", "verify-webhooks.md", "check-balance.md",
      "check-usage.md", "pricing-api.md", "account-levels.md", "errors-retries-timeouts.md",
    ]),
  },
  {
    skill: "vidu-docs",
    origin: "https://platform.vidu.com",
    discovery: { kind: "llms", path: "/docs/llms.txt" },
    ...indexedSelection("/docs/", [
      "overview/introduction.md", "overview/model-map.md", "overview/pricing.md",
      "api-reference/video-models/vidu-q3/text-to-video.md",
      "api-reference/video-models/vidu-q3/image-to-video.md",
      "api-reference/video-models/vidu-q3/reference-to-video.md",
      "api-reference/task-management/task-detail.md", "api-reference/task-management/cancel-task.md",
      "api-reference/task-management/account-balance.md", "api-reference/other-documentation/callback-signature.md",
      "api-reference/other-documentation/error-codes.md", "terms-and-policies/usage-and-limits.md",
    ]),
  },
  {
    skill: "elevenlabs-docs",
    origin: elevenLabsOrigin,
    discovery: { kind: "llms", path: "/docs/llms.txt" },
    ...elevenLabsSelection,
  },
  {
    skill: "byteplus-modelark-docs",
    origin: "https://ai.byteplus.com",
    discovery: { kind: "llms", path: "/ark/llms.txt" },
    ...indexedSelection("/ark/region:ap-southeast-1/docs/", [
      "base-url-and-authentication.md", "region-availability.md", "model-list.md", "model-pricing.md",
      "seedance-2-5-and-2-6.md", "seedance-2-0.md", "video-generation-tutorial.md", "create-video-generation-task-api.md",
      "get-video-generation-task-api.md", "list-video-generation-tasks-api.md",
      "cancel-or-delete-video-generation-tasks-api.md", "seedream-5-5.md", "image-generation-api.md",
      "image-generation-streaming-responses.md", "get-inference-task-usage-api.md",
      "model-release-announcement.md", "product-update-announcements.md",
    ]),
  },
];

if (import.meta.main) {
  const { refreshProvider } = await import("./fetch-provider-docs");
  // The published spec currently triggers gitleaks. Keep the normal snapshot
  // usable and offer a retry of the exact spec under the same scan gate.
  const retrySpec = Bun.argv.includes("--retry-elevenlabs-spec", 2);
  const names = Bun.argv.slice(2).filter((arg) => arg !== "--retry-elevenlabs-spec");
  const selected = multimodalProviderSources.filter(({ skill }) => !names.length || names.includes(skill));
  if (names.some((name) => !selected.some(({ skill }) => skill === name))) throw new Error("Unknown multimodal provider skill");
  for (const source of selected) {
    try {
      const target: ProviderSource = retrySpec && source.skill === "elevenlabs-docs" ? {
        ...source,
        specs: [{ url: elevenLabsSpec, path: "openapi.json" }],
        required: [...source.required, "openapi.json"],
      } : source;
      console.log(source.skill, await refreshProvider(target, "manual"));
    } catch (error) {
      console.error(source.skill, error);
      process.exitCode = 1;
    }
  }
}
