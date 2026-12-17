import type { ProviderSource } from './provider-doc-sources';

function selectedPages(prefix: string, pages: readonly string[]) {
  return {
    prefixes: [prefix],
    stripPrefix: prefix,
    selected: pages.map((page) => prefix + page),
    required: pages,
    minPages: pages.length,
    maxPages: pages.length,
  };
}

export const pacificProviderSources: readonly ProviderSource[] = [
  {
    skill: "ppio-docs",
    origin: "https://ppio.com",
    discovery: { kind: "llms", path: "/docs/llms.txt" },
    ...selectedPages("/docs/", [
      "model/get-start.md",
      "model/llm-billing.md",
      "model/llm-rate-limits.md",
      "models/reference-authentication.md",
      "models/reference-error-code.md",
      "models/reference-llm-list-models.md",
      "models/reference-llm-retrieve-model.md",
      "models/reference-llm-create-chat-completion.md",
      "models/reference-minimax-h3.md",
      "announcement/changelog-llm.md",
    ]),
  },
  {
    skill: "paile-docs",
    origin: "https://docs.ppio.ai",
    discovery: { kind: "llms", path: "/llms.txt" },
    ...selectedPages("/", [
      "quickstart.md",
      "model-api/billing.md",
      "model-api/video-generation.md",
      "api-reference/basic-authentication.md",
      "api-reference/basic-error-code.md",
      "api-reference/model-apis-llm-list-models.md",
      "api-reference/model-apis-llm-retrieve-model.md",
      "api-reference/model-apis-llm-create-chat-completion.md",
      "api-reference/model-apis-task-result.md",
      "changelog.md",
    ]),
  },
  {
    skill: "novita-docs",
    origin: "https://docs.novita.ai",
    discovery: { kind: "llms", path: "/llms.txt" },
    ...selectedPages("/", [
      "guides/llm-api.md",
      "guides/llm-batch-api.md",
      "api-reference/basic-authentication.md",
      "api-reference/basic-error-code.md",
      "api-reference/basic-query-monthly-bill.md",
      "api-reference/model-apis-llm-list-models.md",
      "api-reference/model-apis-llm-retrieve-model.md",
      "api-reference/model-apis-llm-create-chat-completion.md",
      "api-reference/model-apis-llm-create-batch.md",
      "api-reference/model-apis-llm-retrieve-batch.md",
      "api-reference/model-apis-llm-upload-batch-input-file.md",
    ]),
  },
  {
    skill: "jiekou-docs",
    origin: "https://docs.jiekou.ai",
    discovery: { kind: "llms", path: "/llms.txt" },
    ...selectedPages("/docs/", [
      "support/quickstart.md",
      "model/llm-rate-limits.md",
      "models/reference-authentication.md",
      "models/reference-error-code.md",
      "models/reference-llm-list-models.md",
      "models/reference-llm-retrieve-model.md",
      "models/reference-llm-create-chat-completion.md",
      "models/reference-get-async-task-result.md",
      "models/reference-get-bill-pay-as-you-model.md",
      "announcement/announcement.md",
    ]),
  },
];
