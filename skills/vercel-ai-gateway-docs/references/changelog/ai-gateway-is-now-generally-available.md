---
search_vercel_guides: "npx vercel@latest kb search \"<query>\""
search_vercel_templates: "npx vercel@latest templates search \"<query>\""
---

# AI Gateway is now generally available

**Published:** August 21, 2025 | **Authors:** Walter Korman, Jeremy Philemon, Sam Chitgopekar, Josh Lipman, Dan Erickson, Rohan Taneja, Allen Zhou, Harpreet Arora

---

[AI Gateway](https://vercel.com/ai-gateway) is now generally available, providing a single unified API to access hundreds of AI models with transparent pricing and built-in observability.

With sub-20ms latency routing across multiple inference providers, AI Gateway delivers:

- Transparent pricing with no markup on tokens (including Bring Your Own Keys)
- Automatic failover for higher availability
- High rate limits
- Detailed cost and usage analytics

You can use AI Gateway with the [AI SDK](https://ai-sdk.dev/) or through the [OpenAI-compatible endpoint](https://vercel.com/docs/ai-gateway/sdks-and-apis/openai-chat-completions). With the AI SDK, it’s just a simple model string switch.

Get started with a single API call:

```tsx
import { streamText } from 'ai'
const result = streamText({
  model: 'openai/gpt-5',
  prompt: 'How can AI Gateway not have a markup on tokens?'
})
```

Read more about the [announcement](https://vercel.com/blog/ai-gateway-is-now-generally-available), learn more about [AI Gateway documentation](../docs/ai-gateway.md), or [get started now](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai%2Fquick-start&title=Get+started+with+AI+Gateway).

---

📚 **More updates:** [View all changelog entries](https://vercel.com/changelog/sitemap.md) | [Blog](https://vercel.com/blog/sitemap.md)

If you encounter incorrect information, can’t find what you need, need a capability Vercel doesn’t currently offer, or have any other feedback to report, please do it by following the instructions at https://vercel.com/feedback.md.
