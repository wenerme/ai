---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Explore AI Gateway features including caching, rate limiting, guardrails, routing, and data loss prevention.
title: Features
image: https://developers.cloudflare.com/ai-gateway/features/og.png?v=a314f5db4519c9a8
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ai-gateway/llms.txt
> Use this file to discover all available pages before exploring further.

# Features

AI Gateway provides a comprehensive set of features to help you build, deploy, and manage AI applications with confidence. From performance optimization to security and observability, these features work together to create a robust AI infrastructure.

## Core Features

### Performance & Cost Optimization

[Caching](https://developers.cloudflare.com/ai-gateway/features/caching/)

Serve identical requests directly from Cloudflare's global cache, reducing latency by up to 90% and significantly cutting costs by avoiding repeated API calls to AI providers.

**Key benefits:**

- Reduced response times for repeated queries
- Lower API costs through cache hits
- Configurable TTL and per-request cache control
- Works across all supported AI providers

Use Caching

[Spend and Model Access Policies](https://developers.cloudflare.com/ai-gateway/features/policies/)

Control how much each user or group can spend, and which models and providers they can call. Policies use the verified identity of the caller from Cloudflare Access or [custom metadata](https://developers.cloudflare.com/ai-gateway/observability/custom-metadata/). Policies replace [spend limits](https://developers.cloudflare.com/ai-gateway/features/spend-limits/).

**Key benefits:**

- Shared budgets for teams or email domains
- Individual spend caps for each user
- Hourly, daily, weekly, or monthly budgets
- Email or webhook spend alerts as usage approaches or reaches a cap
- Block or allowlist models by IdP group, user, email domain, or custom metadata
- Test policies before they affect live traffic

Use Spend and Model Access Policies

[Rate Limiting](https://developers.cloudflare.com/ai-gateway/features/rate-limiting/)

Control application scaling and protect against abuse with flexible rate limiting options. Set limits based on requests per time window with sliding or fixed window techniques.

**Key benefits:**

- Prevent API quota exhaustion
- Control costs and usage patterns
- Configurable per gateway or per request
- Multiple rate limiting techniques available

Use Rate Limiting

[Auto Router](https://developers.cloudflare.com/ai-gateway/features/routing/auto-router/)

Automatically route each request to the most cost-effective model that can handle the task while maintaining response quality.

**Key benefits:**

- Content-aware model selection
- Cost optimization across models
- Automatic fallback when a model is unavailable
- Session affinity to support caching

Use Auto Router

[Routing](https://developers.cloudflare.com/ai-gateway/features/routing/)

Choose models without changing application code. Use model aliases for shared model choices and routing preferences, or dynamic routes for conditional flows.

**Key benefits:**

- Stable model names with configurable model order or smart routing
- Conditional routing and percentage-based traffic splits
- Rate and budget limits within dynamic routes
- Fallbacks when a model is unavailable

Use Routing

### Security & Safety

[Guardrails](https://developers.cloudflare.com/ai-gateway/features/guardrails/)

Deploy AI applications safely with real-time content moderation. Automatically detect and block harmful content in both user prompts and model responses across all providers.

**Key benefits:**

- Consistent moderation across all AI providers
- Real-time prompt and response evaluation
- Configurable content categories and actions
- Compliance and audit capabilities
- Enhanced user safety and trust

Use Guardrails

[Data Loss Prevention (DLP)](https://developers.cloudflare.com/ai-gateway/features/dlp/)

Protect your organization from inadvertent exposure of sensitive data through AI interactions. Scan prompts and responses for PII, financial data, and other sensitive information.

**Key benefits:**

- Real-time scanning of AI prompts and responses
- Detection of PII, financial, healthcare, and custom data patterns
- Configurable actions: flag or block sensitive content
- Integration with Cloudflare's enterprise DLP solution
- Compliance support for GDPR, HIPAA, and PCI DSS

Use Data Loss Prevention (DLP)

[Authentication](https://developers.cloudflare.com/ai-gateway/configuration/authentication/)

Secure your AI Gateway with token-based authentication. Control access to your gateways and protect against unauthorized usage.

**Key benefits:**

- Token-based access control
- Configurable per gateway
- Integration with Cloudflare's security infrastructure
- Audit trail for access attempts

Use Authentication

[Bring Your Own Keys (BYOK)](https://developers.cloudflare.com/ai-gateway/configuration/bring-your-own-keys/)

Securely store and manage AI provider API keys in Cloudflare's encrypted infrastructure. Remove hardcoded keys from your applications while maintaining full control.

**Key benefits:**

- Encrypted key storage at rest and in transit
- Centralized key management across providers
- Easy key rotation without code changes
- Support for 20+ AI providers
- Enhanced security and compliance

Use Bring Your Own Keys (BYOK)

### Observability & Analytics

[Analytics](https://developers.cloudflare.com/ai-gateway/observability/analytics/)

Gain deep insights into your AI application usage with comprehensive analytics. Track requests, tokens, costs, errors, and performance across all providers.

**Key benefits:**

- Real-time usage metrics and trends
- Cost tracking and estimation across providers
- Error monitoring and troubleshooting
- Cache hit rates and performance insights
- GraphQL API for custom dashboards

Use Analytics

[Logging](https://developers.cloudflare.com/ai-gateway/observability/logging/)

Capture detailed logs of all AI requests and responses for debugging, compliance, and analysis. Configure log retention and export options.

**Key benefits:**

- Complete request/response logging
- Configurable log retention policies
- Export capabilities via Logpush
- Custom metadata support
- Compliance and audit support

Use Logging

[Custom Metadata](https://developers.cloudflare.com/ai-gateway/observability/custom-metadata/)

Enrich your logs and analytics with custom metadata. Tag requests with user IDs, team information, or any custom data for enhanced filtering and analysis.

**Key benefits:**

- Enhanced request tracking and filtering
- User and team-based analytics
- Custom business logic integration
- Improved debugging and troubleshooting

Use Custom Metadata

### Advanced Configuration

[Custom Costs](https://developers.cloudflare.com/ai-gateway/configuration/custom-costs/)

Override default pricing with your negotiated rates or custom cost models. Apply custom costs at the request level for accurate cost tracking.

**Key benefits:**

- Accurate cost tracking with negotiated rates
- Per-request cost customization
- Better budget planning and forecasting
- Support for enterprise pricing agreements

Use Custom Costs

## Feature Comparison by Use Case

| Use Case | Recommended Features |
| --- | --- |
| **Cost Optimization** | Caching, Auto Router, Policies, Rate Limiting, Custom Costs |
| **High Availability** | Fallbacks using Dynamic Routing |
| **Security & Compliance** | Guardrails, DLP, Authentication, BYOK, Logging |
| **Performance Monitoring** | Analytics, Logging, Custom Metadata |
| **A/B Testing** | Dynamic Routing, Custom Metadata, Analytics |

## Getting Started with Features

1. **Start with the basics**: Enable [Caching](https://developers.cloudflare.com/ai-gateway/features/caching/) and [Analytics](https://developers.cloudflare.com/ai-gateway/observability/analytics/) for immediate benefits
2. **Add reliability**: Configure Fallbacks and Rate Limiting using [dynamic routes](https://developers.cloudflare.com/ai-gateway/features/routing/dynamic-routing/)
3. **Enhance security**: Implement [Guardrails](https://developers.cloudflare.com/ai-gateway/features/guardrails/), [DLP](https://developers.cloudflare.com/ai-gateway/features/dlp/), and [Authentication](https://developers.cloudflare.com/ai-gateway/configuration/authentication/)

---

*All features work seamlessly together and across all 20+ supported AI providers. Get started with [AI Gateway](https://developers.cloudflare.com/ai-gateway/get-started/) to begin using these features in your applications.*

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/ai-gateway/features/#page","headline":"Features","description":"Explore AI Gateway features including caching, rate limiting, guardrails, routing, and data loss prevention.","url":"https://developers.cloudflare.com/ai-gateway/features/","inLanguage":"en","image":"https://developers.cloudflare.com/ai-gateway/features/og.png?v=a314f5db4519c9a8","dateModified":"2026-12-10","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
