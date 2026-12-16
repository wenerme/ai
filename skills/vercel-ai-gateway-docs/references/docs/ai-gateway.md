---
title: "Vercel AI Gateway: Models, Routing, and Observability"
description: A hosted AI gateway for any cloud or language. Centralize credentials, request logs, cost tracking, budgets, prompt caching, and provider failover.
url: "https://vercel.com/docs/ai-gateway"
last_updated: 2026-11-25
related:
  - /docs/ai-gateway/modalities
  - /docs/ai-gateway/inputs-and-tools
  - /docs/ai-gateway/sdks-and-apis/ai-sdk
  - /docs/ai-gateway/sdks-and-apis/openai-chat-completions
  - /docs/ai-gateway/sdks-and-apis/responses
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: npx vercel@latest docs search "<query>"
search_kb_with_vercel_cli: npx vercel@latest kb search "<query>"
---

# Vercel AI Gateway: Models, Routing, and Observability

## Call AI models across providers with Vercel AI Gateway

Use one managed gateway from any infrastructure to centralize credentials, log requests, control spend, and fail over across providers.

#### AI SDK

```typescript filename="index.mts"
import { generateText } from 'ai';

const { text } = await generateText({
  model: 'openai/gpt-6-astra',
  prompt: 'Explain AI Gateway in one sentence.',
});

console.log(text);
```

#### cURL

```bash filename="Terminal"
curl https://ai-gateway.vercel.sh/v1/chat/completions \
  -H "Authorization: Bearer $AI_GATEWAY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "openai/gpt-6-astra",
    "messages": [
      {
        "role": "user",
        "content": "Explain AI Gateway in one sentence."
      }
    ]
  }'
```

> AI Gateway is available on all plans. Your use of each AI provider is subject to their terms listed on each model's page and subject to Vercel's [AI Product Terms](https://vercel.com/legal/ai-product-terms).

## Use AI Gateway across modalities and clients

Vercel AI Gateway gives applications and coding agents shared access to models across providers. It supports [modalities](https://vercel.com/docs/ai-gateway/modalities) including text generation, image generation, video generation, speech, transcription, realtime, embeddings, reranking, and decisions. Add [files and tool calls](https://vercel.com/docs/ai-gateway/inputs-and-tools) where the selected model supports them.

Call AI Gateway from any environment with the [AI SDK](https://vercel.com/docs/ai-gateway/sdks-and-apis/ai-sdk), [OpenAI Chat Completions](https://vercel.com/docs/ai-gateway/sdks-and-apis/openai-chat-completions), [OpenAI Responses API](https://vercel.com/docs/ai-gateway/sdks-and-apis/responses), [Anthropic Messages](https://vercel.com/docs/ai-gateway/sdks-and-apis/anthropic-messages-api), coding agents and desktop apps like [Claude Code](https://vercel.com/docs/ai-gateway/coding-agents/claude-code), [Claude Desktop](https://vercel.com/docs/ai-gateway/coding-agents/claude-desktop), and [OpenAI Codex](https://vercel.com/docs/ai-gateway/coding-agents/openai-codex) (see all [coding agents](https://vercel.com/docs/ai-gateway/coding-agents)), or a [framework integration](https://vercel.com/docs/ai-gateway/ecosystem/framework-integrations).

AI Gateway routes requests across providers and fallback models, then records status, provider, latency, token usage, cost, and every routing attempt. To prefer an inference provider and verify which provider served the request, [set a provider order and read the response metadata](https://vercel.com/docs/ai-gateway/models-and-providers/provider-filtering-and-ordering#provider-ordering). Configure [budgets](https://vercel.com/docs/ai-gateway/observability-and-spend/budgets), access policies, data handling, and [Bring Your Own Key (BYOK)](https://vercel.com/docs/ai-gateway/authentication-and-byok/byok) for your team. AI Gateway adds zero markup to provider token prices, including with BYOK.

## Use AI Gateway from any cloud or language

AI Gateway is a hosted API at `https://ai-gateway.vercel.sh`. Your application does not need to run on Vercel. Call AI Gateway from any server, cloud, or local environment with an [AI Gateway API key](https://vercel.com/docs/ai-gateway/authentication-and-byok/api-keys). You need a Vercel account to create the key and manage billing, but not a Vercel project or deployment. Vercel deployments can use [OpenID Connect (OIDC)](https://vercel.com/docs/ai-gateway/authentication-and-byok/oidc) instead of a key.

| Language                  | Connect with                                                                                                                                                                                                                                                                              |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript and JavaScript | The [AI SDK](https://vercel.com/docs/ai-gateway/sdks-and-apis/ai-sdk), or the OpenAI or Anthropic SDK with the AI Gateway base URL                                                                                                                                                                          |
| Python                    | The [OpenAI or Anthropic Python SDK](https://vercel.com/docs/ai-gateway/sdks-and-apis/python), the [AI SDK for Python](https://vercel.com/docs/ai-gateway/sdks-and-apis/ai-sdk-python), or a [framework integration](https://vercel.com/docs/ai-gateway/ecosystem/framework-integrations) such as LangChain, LiteLLM, or Pydantic AI             |
| Go                        | The [OpenAI or Anthropic Go SDK](https://vercel.com/docs/ai-gateway/sdks-and-apis/go) with the AI Gateway base URL                                                                                                                                                                                          |
| Other languages           | Any client for the [OpenAI Chat Completions](https://vercel.com/docs/ai-gateway/sdks-and-apis/openai-chat-completions), [OpenAI Responses](https://vercel.com/docs/ai-gateway/sdks-and-apis/responses), or [Anthropic Messages](https://vercel.com/docs/ai-gateway/sdks-and-apis/anthropic-messages-api) API, or the [REST API](ai-gateway/sdks-and-apis/rest-api.md) |

## Centralize multi-provider AI operations

Use AI Gateway when you want these controls without operating your own proxy, database, and routing control plane:

| Requirement             | How AI Gateway handles it                                                                                                                                                                                                                                                                                                                             |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Centralized credentials | Authenticate your application once, then use Vercel's provider keys or your own provider accounts through [BYOK](https://vercel.com/docs/ai-gateway/authentication-and-byok/byok).                                                                                                                                                                                      |
| Request logging         | Inspect each request's model, provider attempts, latency, token usage, status, and cost in [request logs](https://vercel.com/docs/ai-gateway/observability-and-spend/logs).                                                                                                                                                                                             |
| Cost tracking           | See spend by model in the dashboard and the cost of each request in request logs. Query spend by user, tag, or provider with [Custom Reporting](https://vercel.com/docs/ai-gateway/observability-and-spend/custom-reporting), which has [its own pricing](https://vercel.com/docs/ai-gateway/observability-and-spend/custom-reporting#pricing).                                           |
| Spending controls       | Set [budgets](https://vercel.com/docs/ai-gateway/observability-and-spend/budgets) for a team, project, API key, or team member. AI Gateway rejects new requests after an applicable budget is exceeded.                                                                                                                                                                 |
| Caching                 | Set `caching: 'auto'` for [prompt caching](https://vercel.com/docs/ai-gateway/models-and-providers/automatic-caching) across providers. You pay the provider's reduced cache-read rate for cached input tokens. To reuse full responses, [cache them in your application](https://vercel.com/docs/ai-gateway/models-and-providers/automatic-caching#cache-responses-in-your-application). |
| Provider failover       | Route a model across healthy providers and configure ordered [provider](https://vercel.com/docs/ai-gateway/models-and-providers/provider-filtering-and-ordering) and [model fallbacks](https://vercel.com/docs/ai-gateway/models-and-providers/model-fallbacks).                                                                                                                          |

Budgets cover spend billed through Vercel's provider keys. BYOK spend is metered separately and does not count toward those limits. The [BYOK without fallback fee](ai-gateway/pricing.md#byok-without-fallback) is the exception. If a BYOK request fails, AI Gateway can fall back to Vercel's provider keys. After a budget is exceeded, AI Gateway rejects every request in that budget's scope with an HTTP `402` response. This includes BYOK requests. Review the [BYOK behavior](https://vercel.com/docs/ai-gateway/authentication-and-byok/byok) and [soft-cap budget semantics](https://vercel.com/docs/ai-gateway/observability-and-spend/budgets#how-budgets-work) when strict provider-account use or zero-overshoot limits are requirements.

## Vercel AI Gateway vs other AI gateways

If you're evaluating AI gateways, each of these guides compares Vercel AI Gateway with one gateway and shows which workloads fit each product:

- [Vercel AI Gateway vs Datadog AI Gateway](https://vercel.com/kb/guide/vercel-ai-gateway-vs-datadog-ai-gateway): Call catalog models on Vercel's provider keys, or connect your own provider accounts and add access policies and AI Guard checks in Datadog.
- [Vercel AI Gateway vs Neon AI Gateway](https://vercel.com/kb/guide/vercel-ai-gateway-vs-neon-ai-gateway): One gateway host for every environment, next to an endpoint and credential scoped to each Neon database branch.
- [Vercel AI Gateway vs Netlify AI Gateway](https://vercel.com/kb/guide/vercel-ai-gateway-vs-netlify-ai-gateway): Call models from any host with one credential, or use provider SDKs with the keys Netlify injects into the compute it runs.
- [Vercel AI Gateway vs OpenRouter](https://vercel.com/kb/guide/vercel-ai-gateway-vs-openrouter): Team-wide routing rules and Vercel OIDC authentication, next to OpenRouter's router models, response caching, and prompt guardrails.

## Choose how to start

Browse [AI Gateway examples](https://vercel.com/docs/ai-gateway/examples) to add semantic search to a Next.js app, compare ad copy with a landing page, or draft release notes from Linear issues.

**Make your first request**: Start with a coding agent, cURL, TypeScript, or Python. [Learn more →](https://vercel.com/docs/ai-gateway/getting-started)

**Build an AI agent with AI SDK**: Follow a step-by-step guide to add streaming, tools, and model fallbacks. [Learn more →](https://vercel.com/kb/guide/ai-gateway-and-ai-sdk)

**Use an SDK or API**: Connect an existing AI SDK, OpenAI, Anthropic, or HTTP client. [Learn more →](https://vercel.com/docs/ai-gateway/sdks-and-apis)

**Connect a coding agent**: Route Claude Code, Claude Desktop, Codex, and other coding agents through AI Gateway. [Learn more →](https://vercel.com/docs/ai-gateway/coding-agents)

**Use Token Pass with a coding agent**: Cover featured open-weight models in your coding agent with a monthly subscription. [Learn more →](https://vercel.com/docs/ai-gateway/token-pass)

**Migrate existing model calls**: Keep your current request format while moving model execution to AI Gateway. [Learn more →](https://vercel.com/docs/ai-gateway/migrate)

## Configure and operate AI Gateway

**Models and providers**: Choose models and configure routing, filtering, fallbacks, caching, and service tiers. [Learn more →](https://vercel.com/docs/ai-gateway/models-and-providers)

**Modalities**: Work with text, images, video, speech, realtime, embeddings, reranking, and decisions. [Learn more →](https://vercel.com/docs/ai-gateway/modalities)

**Observability and spend**: Inspect requests, usage, latency, routing attempts, and cost. [Learn more →](https://vercel.com/docs/ai-gateway/observability-and-spend)

**Authentication and BYOK**: Authenticate with team-scoped API keys or OIDC, and connect provider credentials. [Learn more →](https://vercel.com/docs/ai-gateway/authentication-and-byok)

**Security and compliance**: Configure access, data handling, regional inference, and safety controls. [Learn more →](https://vercel.com/docs/ai-gateway/security-and-compliance)

**Pricing**: Review model prices, credits, payment options, and discounts. [Learn more →](ai-gateway/pricing.md)

Explore [coding agents and chat platforms](https://vercel.com/docs/ai-gateway/coding-agents) (including [OpenAI Codex](https://vercel.com/docs/ai-gateway/coding-agents/openai-codex), [Cursor](https://vercel.com/docs/ai-gateway/coding-agents/cursor), and [OpenCode](https://vercel.com/docs/ai-gateway/coding-agents/opencode)) and [ecosystem integrations](https://vercel.com/docs/ai-gateway/ecosystem), learn how to handle [`429` responses](ai-gateway/rate-limits.md), or see the [AI Gateway FAQ](https://vercel.com/docs/ai-gateway/faq) for common questions about model availability, pricing, and request errors.

### Search the docs and Knowledge Base from your terminal

Use [`vercel docs`](https://vercel.com/docs/cli/docs) to look up AI Gateway provider routing and fallbacks. With [`vercel kb`](https://vercel.com/docs/cli/kb), you can learn how to build an agent with AI Gateway and AI SDK:

**Terminal**

```bash filename="Terminal" language=bash package-manager="pnpm"
pnpm dlx vercel@latest docs search "AI Gateway routing"
pnpm dlx vercel@latest docs inspect ai-gateway/models-and-providers/provider-options

pnpm dlx vercel@latest kb search "AI Gateway"
pnpm dlx vercel@latest kb inspect ai-gateway-and-ai-sdk
```

**Terminal**

```bash filename="Terminal" language=bash package-manager="npm"
npx vercel@latest docs search "AI Gateway routing"
npx vercel@latest docs inspect ai-gateway/models-and-providers/provider-options

npx vercel@latest kb search "AI Gateway"
npx vercel@latest kb inspect ai-gateway-and-ai-sdk
```

**Terminal**

```bash filename="Terminal" language=bash package-manager="yarn"
yarn dlx vercel@latest docs search "AI Gateway routing"
yarn dlx vercel@latest docs inspect ai-gateway/models-and-providers/provider-options

yarn dlx vercel@latest kb search "AI Gateway"
yarn dlx vercel@latest kb inspect ai-gateway-and-ai-sdk
```

**Terminal**

```bash filename="Terminal" language=bash package-manager="bun"
bunx vercel@latest docs search "AI Gateway routing"
bunx vercel@latest docs inspect ai-gateway/models-and-providers/provider-options

bunx vercel@latest kb search "AI Gateway"
bunx vercel@latest kb inspect ai-gateway-and-ai-sdk
```

You and your coding agent can run these Vercel CLI commands without logging in or linking a project. To read another result as Markdown, pass its URL to the corresponding `inspect` command.

## Search the docs from your terminal

Search the Vercel docs and read pages as Markdown with the Vercel CLI. No login required.

```bash
# Find docs pages by keyword
npx vercel@latest docs search "environment variables"
npx vercel@latest docs search "function timeout"

# Print a docs page as Markdown, by path or URL
npx vercel@latest docs inspect <page>
```

## Search guides from your terminal

Search the Knowledge Base and read guides as Markdown with the Vercel CLI. No login required.

```bash
# Find guides by keyword
npx vercel@latest kb search "rewrites and redirects"
npx vercel@latest kb search "AI SDK streaming"

# Show the latest guides
npx vercel@latest kb

# Print a guide as Markdown, by slug or URL
npx vercel@latest kb inspect <guide>
```

---

[View full sitemap](https://vercel.com/docs/sitemap)


If you encounter incorrect information, can’t find what you need, need a capability Vercel doesn’t currently offer, or have any other feedback to report, please do it by following the instructions at https://vercel.com/feedback.md.
