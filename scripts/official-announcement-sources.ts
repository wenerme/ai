export interface OfficialAnnouncementSource {
  id: string;
  url: string;
  publisher: string;
  channel?: string;
  region?: string;
  skill?: string;
}

/** Exact native Markdown endpoints that can be refreshed independently of provider snapshots. */
export const officialAnnouncementSources: readonly OfficialAnnouncementSource[] = [
  {
    id: "openai-api-changelog", url: "https://developers.openai.com/api/docs/changelog.md",
    publisher: "openai", channel: "release-notes", skill: "openai-docs",
  },
  {
    id: "openai-api-deprecations", url: "https://developers.openai.com/api/docs/deprecations.md",
    publisher: "openai", channel: "lifecycle", skill: "openai-docs",
  },
  {
    id: "openai-api-pricing", url: "https://developers.openai.com/api/docs/pricing.md",
    publisher: "openai", channel: "pricing", skill: "openai-docs",
  },
  {
    id: "stepfun-model-deprecations",
    url: "https://platform.stepfun.com/docs/zh/guides/models/deprecations.md",
    publisher: "stepfun", channel: "lifecycle", skill: "stepfun-docs",
  },
  {
    id: "stepfun-step-router-v1-retirement",
    url: "https://platform.stepfun.com/docs/zh/announcements/step-router-v1-retirement.md",
    publisher: "stepfun", channel: "lifecycle", skill: "stepfun-docs",
  },
  {
    id: "stepfun-stepaudio-3-release",
    url: "https://platform.stepfun.com/docs/zh/announcements/stepaudio-3-release.md",
    publisher: "stepfun", channel: "model-release", skill: "stepfun-docs",
  },
  {
    id: "stepfun-step-5-preview-retirement",
    url: "https://platform.stepfun.com/docs/zh/announcements/step-5-preview-retirement.md",
    publisher: "stepfun", channel: "lifecycle", skill: "stepfun-docs",
  },
  {
    id: "stepfun-step-5-preview-price-adjustment",
    url: "https://platform.stepfun.com/docs/zh/announcements/step-5-preview-price-adjustment.md",
    publisher: "stepfun", channel: "pricing", skill: "stepfun-docs",
  },
  {
    id: "stepfun-org-space-postpaid",
    url: "https://platform.stepfun.com/docs/zh/announcements/org-space-postpaid.md",
    publisher: "stepfun", channel: "pricing", skill: "stepfun-docs",
  },
  {
    id: "stepfun-openai-migration",
    url: "https://platform.stepfun.com/docs/zh/guides/developer/openai.md",
    publisher: "stepfun", channel: "api-compatibility", skill: "stepfun-docs",
  },
  {
    id: "anthropic-claude-platform-release-notes",
    url: "https://platform.claude.com/docs/en/release-notes/overview.md",
    publisher: "anthropic", channel: "release-notes", skill: "anthropic-api",
  },
  {
    id: "volcengine-ark-seedance-2-5-and-2-6",
    url: "https://ark.volcengine.com/region:cn-beijing/docs/seedance-2-5-and-2-6.md",
    publisher: "volcengine", channel: "model-guide", region: "cn-beijing", skill: "volcengine-ark-docs",
  },
  {
    id: "volcengine-ark-model-releases",
    url: "https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement.md",
    publisher: "volcengine", channel: "model-release", region: "cn-beijing", skill: "volcengine-ark-docs",
  },
  {
    id: "volcengine-ark-product-updates",
    url: "https://ark.volcengine.com/region:cn-beijing/docs/product-update-announcements.md",
    publisher: "volcengine", channel: "product-update", region: "cn-beijing", skill: "volcengine-ark-docs",
  },
  {
    id: "volcengine-ark-model-deprecations",
    url: "https://ark.volcengine.com/region:cn-beijing/docs/model-deprecation-notice.md",
    publisher: "volcengine", channel: "lifecycle", region: "cn-beijing", skill: "volcengine-ark-docs",
  },
  {
    id: "volcengine-ark-model-deprecation-migration",
    url: "https://ark.volcengine.com/region:cn-beijing/docs/model-deprecation-migration-guide.md",
    publisher: "volcengine", channel: "lifecycle", region: "cn-beijing", skill: "volcengine-ark-docs",
  },
  {
    id: "volcengine-ark-api-schema-upgrades",
    url: "https://ark.volcengine.com/region:cn-beijing/docs/api-schema-upgrade-notice.md",
    publisher: "volcengine", channel: "api-compatibility", region: "cn-beijing", skill: "volcengine-ark-docs",
  },
  {
    id: "byteplus-modelark-seedance-2-5-and-2-6",
    url: "https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6.md",
    publisher: "byteplus", channel: "model-guide", region: "ap-southeast-1", skill: "byteplus-modelark-docs",
  },
  {
    id: "byteplus-modelark-model-releases",
    url: "https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-release-announcement.md",
    publisher: "byteplus", channel: "model-release", region: "ap-southeast-1", skill: "byteplus-modelark-docs",
  },
  {
    id: "byteplus-modelark-product-updates",
    url: "https://ai.byteplus.com/ark/region:ap-southeast-1/docs/product-update-announcements.md",
    publisher: "byteplus", channel: "product-update", region: "ap-southeast-1", skill: "byteplus-modelark-docs",
  },
  {
    id: "byteplus-modelark-model-deprecations",
    url: "https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-deprecation-notice.md",
    publisher: "byteplus", channel: "lifecycle", region: "ap-southeast-1", skill: "byteplus-modelark-docs",
  },
  {
    id: "byteplus-modelark-model-deprecation-migration",
    url: "https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-deprecation-migration-guide.md",
    publisher: "byteplus", channel: "lifecycle", region: "ap-southeast-1", skill: "byteplus-modelark-docs",
  },
  {
    id: "byteplus-modelark-api-schema-upgrades",
    url: "https://ai.byteplus.com/ark/region:ap-southeast-1/docs/api-schema-upgrade-notice.md",
    publisher: "byteplus", channel: "api-compatibility", region: "ap-southeast-1", skill: "byteplus-modelark-docs",
  },
];
