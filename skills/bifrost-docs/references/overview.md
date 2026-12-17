---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.getbifrost.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Bifrost AI Gateway

> The fastest way to build AI applications that never go down. A high-performance AI gateway unifying 20+ providers through a single OpenAI-compatible API.

Bifrost is a high-performance AI gateway that unifies access to 20+ providers OpenAI, Anthropic, AWS Bedrock, Google Vertex, Azure, and more, through a unified API. Deploy in seconds with zero configuration and get automatic failover, load balancing, semantic caching, and enterprise-grade governance. In sustained benchmarks at 5,000 requests per second, Bifrost adds only **11 µs** of overhead per request.

![Bifrost architecture diagram](https://mintcdn.com/bifrost/M5YvU0Q_Bmw1Jg0Y/media/architecture.png?fit=max\&auto=format\&n=M5YvU0Q_Bmw1Jg0Y\&q=85\&s=ca611f34a0405ad4b541adc2253a0015)

## Get started

> [card] [Gateway setup](quickstart/gateway/setting-up.md)
>
> Deploy the HTTP API gateway with a built-in web UI for visual configuration and real-time monitoring

> [card] [Go SDK](https://docs.getbifrost.ai/quickstart/go-sdk/setting-up.md)
>
> Integrate directly into your Go application for maximum performance and control

***

## Open source features

> [card] [Drop-in Replacement](features/drop-in-replacement.md)
>
> Replace existing AI SDK connections by changing just the base URL. Keep your code, gain fallbacks and governance.

> [card] [Automatic Fallbacks](https://docs.getbifrost.ai/features/fallbacks.md)
>
> Seamless failover between providers and models. When your primary provider fails, Bifrost switches to backups automatically.

> [card] [Load Balancing](https://docs.getbifrost.ai/features/keys-management.md)
>
> Intelligent API key distribution with weighted load balancing, model-specific filtering, and automatic failover.

> [card] [Virtual Keys](features/governance/virtual-keys.md)
>
> The primary governance entity. Control access permissions, budgets, rate limits, and routing per consumer.

> [card] [Routing](https://docs.getbifrost.ai/features/governance/routing.md)
>
> Direct requests to specific models, providers, and keys. Implement weighted strategies and automatic fallbacks.

> [card] [Budget & Rate Limits](https://docs.getbifrost.ai/features/governance/budget-and-limits.md)
>
> Hierarchical cost control with budgets and rate limits at virtual key, team, and customer levels.

> [card] [MCP Tool Filtering](https://docs.getbifrost.ai/features/governance/mcp-tools.md)
>
> Control which MCP tools are available per virtual key with strict allow-lists.

> [card] [Semantic Caching](https://docs.getbifrost.ai/features/semantic-caching.md)
>
> Intelligent response caching based on semantic similarity. Reduce costs and latency for similar queries.

> [card] [Built-in Observability](https://docs.getbifrost.ai/features/observability/default.md)
>
> Monitor every AI request in real-time. Track performance, debug issues, and analyze usage patterns.

> [card] [Prometheus Metrics](https://docs.getbifrost.ai/features/observability/prometheus.md)
>
> Native Prometheus metrics via scraping or Push Gateway for monitoring and alerting.

> [card] [OpenTelemetry](https://docs.getbifrost.ai/features/observability/otel.md)
>
> OTLP integration for distributed tracing with Grafana, New Relic, Honeycomb, and more.

> [card] [Telemetry](https://docs.getbifrost.ai/features/telemetry.md)
>
> Built-in Prometheus-based monitoring tracking HTTP-level and upstream provider metrics.

> [card] [Custom Plugins](https://docs.getbifrost.ai/plugins/getting-started.md)
>
> Extensible middleware architecture. Build Go or WASM plugins for custom logic.

> [card] [Mocker Plugin](https://docs.getbifrost.ai/features/plugins/mocker.md)
>
> Mock AI provider responses for testing, development, and simulation.

***

## MCP Gateway

Enable AI models to discover and execute external tools dynamically via the **Model Context Protocol**. Bifrost acts as both an MCP client and server, connecting to external tool servers and exposing tools to clients like Claude Desktop.

> [card] [Overview](https://docs.getbifrost.ai/mcp/overview.md)
>
> Learn how Bifrost integrates MCP to transform static chat models into action-capable agents.

> [card] [Tool Execution](https://docs.getbifrost.ai/mcp/tool-execution.md)
>
> Execute MCP tools with full control over approval, security validation, and conversation flow.

> [card] [Agent Mode](https://docs.getbifrost.ai/mcp/agent-mode.md)
>
> Autonomous tool execution with configurable auto-approval for trusted operations.

> [card] [Code Mode](https://docs.getbifrost.ai/mcp/code-mode.md)
>
> Let AI write Python to orchestrate multiple tools - 50% less tokens, 40% lower latency.

> [card] [MCP Authentication](https://docs.getbifrost.ai/mcp/auth/overview.md)
>
> Five auth types — None, Headers, OAuth 2.0, Per-User OAuth, Per-User Headers. Lazy auth for per-user.

> [card] [Bifrost as an MCP Gateway](https://docs.getbifrost.ai/mcp/overview.md#bifrost-as-an-mcp-gateway)
>
> Expose Bifrost itself as an MCP server so Claude Desktop, Cursor, and other MCP clients can use your configured tools.

> [card] [Tool Hosting](https://docs.getbifrost.ai/mcp/tool-hosting.md)
>
> Register custom tools directly in your application and expose them via MCP.

***

## Enterprise features

Advanced capabilities for teams running production AI systems at scale. Enterprise deployments include private networking, custom security controls, and governance features designed for enterprise-grade reliability.

> [card] [Guardrails](https://docs.getbifrost.ai/enterprise/guardrails.md)
>
> Content safety with AWS Bedrock Guardrails, Azure Content Safety, Google Model Armor, and Patronus AI for real-time protection.

> [card] [Adaptive Routing](https://docs.getbifrost.ai/enterprise/adaptive-routing/overview.md)
>
> Routes each request to the healthiest provider and key, holds back keys a provider refuses, and shows what it did and why.

> [card] [Clustering](https://docs.getbifrost.ai/enterprise/clustering.md)
>
> High-availability with automatic service discovery, gossip-based sync, and zero-downtime deployments.

> [card] [Identity Providers (Okta, Entra)](https://docs.getbifrost.ai/enterprise/advanced-governance.md)
>
> OpenID Connect integration, user-level governance, team sync, and compliance frameworks.

> [card] [Role-Based Access Control](https://docs.getbifrost.ai/enterprise/rbac.md)
>
> Fine-grained permissions with custom roles controlling access across all Bifrost resources.

> [card] [In-VPC Deployments](https://docs.getbifrost.ai/enterprise/invpc-deployments.md)
>
> Deploy within your private cloud infrastructure with VPC isolation and enhanced security controls.

> [card] [Audit Logs](https://docs.getbifrost.ai/enterprise/audit-logs.md)
>
> Immutable audit trails for SOC 2, GDPR, HIPAA, and ISO 27001 compliance.

> [card] [Datadog Connector](https://docs.getbifrost.ai/features/observability/datadog.md)
>
> Native Datadog integration for APM traces, LLM Observability, and metrics.

> [card] [Log Exports](https://docs.getbifrost.ai/enterprise/log-exports.md)
>
> Automated export of request logs and telemetry to storage systems and data lakes.

***

## SDK integrations

Use Bifrost as a drop-in replacement for popular AI SDKs with zero code changes - just update the base URL.

> [card] [OpenAI SDK](https://docs.getbifrost.ai/integrations/openai-sdk/overview.md)
>
> Drop-in replacement for the OpenAI Python and Node.js SDKs.

> [card] [Anthropic SDK](https://docs.getbifrost.ai/integrations/anthropic-sdk/overview.md)
>
> Drop-in replacement for the Anthropic Python and TypeScript SDKs.

> [card] [Bedrock SDK](https://docs.getbifrost.ai/integrations/bedrock-sdk/overview.md)
>
> Native AWS Bedrock SDK integration with full model support.

> [card] [GenAI SDK](https://docs.getbifrost.ai/integrations/genai-sdk/overview.md)
>
> Drop-in replacement for the Google GenAI SDK.

> [card] [LiteLLM](https://docs.getbifrost.ai/integrations/litellm-sdk.md)
>
> Compatibility with LiteLLM proxy and SDK for unified model access.

> [card] [LangChain](https://docs.getbifrost.ai/integrations/langchain-sdk.md)
>
> Integration with the LangChain framework for building AI applications.

> [card] [PydanticAI](https://docs.getbifrost.ai/integrations/pydanticai-sdk.md)
>
> Integration with PydanticAI for type-safe AI agent development.

***

## Supported providers

Bifrost supports 20+ AI providers through a single unified API. Configure multiple providers and Bifrost handles routing, failover, and load balancing automatically. See the [full provider support matrix](https://docs.getbifrost.ai/providers/supported-providers/overview.md) for detailed capability comparisons.

> [card] [OpenAI](https://docs.getbifrost.ai/providers/supported-providers/openai.md)
>
> GPT-4o, o1, GPT-4, and more with full feature support.

> [card] [Anthropic](https://docs.getbifrost.ai/providers/supported-providers/anthropic.md)
>
> Claude 4, Claude 3.5, and Claude 3 model family.

> [card] [AWS Bedrock](https://docs.getbifrost.ai/providers/supported-providers/bedrock.md)
>
> Multi-model access with native AWS authentication.

> [card] [Google Vertex AI](https://docs.getbifrost.ai/providers/supported-providers/vertex.md)
>
> Gemini and PaLM models with OAuth2 authentication.

> [card] [Azure OpenAI](https://docs.getbifrost.ai/providers/supported-providers/azure.md)
>
> OpenAI models via Azure with deployment management.

> [card] [Google Gemini](https://docs.getbifrost.ai/providers/supported-providers/gemini.md)
>
> Gemini models with vision, audio, and embeddings.

> [card] [Groq](https://docs.getbifrost.ai/providers/supported-providers/groq.md)
>
> Ultra-fast inference with LPU hardware acceleration.

> [card] [Mistral](https://docs.getbifrost.ai/providers/supported-providers/mistral.md)
>
> Mistral and Mixtral models with tool support.

> [card] [Cohere](https://docs.getbifrost.ai/providers/supported-providers/cohere.md)
>
> Command models with chat, embeddings, and reasoning.

> [card] [Cerebras](https://docs.getbifrost.ai/providers/supported-providers/cerebras.md)
>
> High-speed inference with full streaming support.

> [card] [Databricks](https://docs.getbifrost.ai/providers/supported-providers/databricks.md)
>
> Model Serving and Unity AI Gateway with PAT or OAuth M2M auth.

> [card] [DeepSeek](https://docs.getbifrost.ai/providers/supported-providers/deepseek.md)
>
> OpenAI-compatible chat, reasoning, tools, and FIM completions.

> [card] [Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama.md)
>
> Local inference with OpenAI-compatible format.

> [card] [Hugging Face](https://docs.getbifrost.ai/providers/supported-providers/huggingface.md)
>
> Inference API with chat, vision, TTS, and STT.

> [card] [OpenRouter](https://docs.getbifrost.ai/providers/supported-providers/openrouter.md)
>
> Route to multiple providers with reasoning support.

> [card] [Perplexity](https://docs.getbifrost.ai/providers/supported-providers/perplexity.md)
>
> Web search integration with reasoning support.

> [card] [ElevenLabs](https://docs.getbifrost.ai/providers/supported-providers/elevenlabs.md)
>
> Text-to-speech and speech-to-text models.

> [card] [Nebius](https://docs.getbifrost.ai/providers/supported-providers/nebius.md)
>
> OpenAI-compatible with streaming and embeddings.

> [card] [xAI](https://docs.getbifrost.ai/providers/supported-providers/xai.md)
>
> Grok models with vision and reasoning support.

> [card] [Parasail](https://docs.getbifrost.ai/providers/supported-providers/parasail.md)
>
> Chat and streaming with tool calling support.

> [card] [Replicate](https://docs.getbifrost.ai/providers/supported-providers/replicate.md)
>
> Prediction-based architecture with async modes.

> [card] [SGL](https://docs.getbifrost.ai/providers/supported-providers/sgl.md)
>
> SGLang runtime with streaming and embeddings.

> [card] [vLLM](https://docs.getbifrost.ai/providers/supported-providers/vllm.md)
>
> Self-hosted OpenAI-compatible inference with chat, embeddings, and STT.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
