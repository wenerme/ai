---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bfl.ml/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Quick Start

> Get started with FLUX in minutes — use the API to build and integrate directly, or connect via MCP for instant image generation inside your AI tools.

> [tab] API
>
> Start generating images with FLUX: create an account, add credits, create an API key, and make your first call — for FLUX 3 or FLUX.2.
>
> **1. Create your account**
>
> Go to [dashboard.bfl.ai](https://dashboard.bfl.ai) and register your account. You'll need to confirm your email before logging in.
>
> When you create your account, we automatically set up:
>
> * A **Default Organization** - your workspace for managing team members and billing
>
> * A **Default Project** - where your API keys and usage are tracked
>
> > [!TIP]
> >
> > **Organizations** group your team and billing. **Projects** isolate your work with separate API keys and usage tracking. Think of organizations as your company and projects as different apps or environments.
>
> **2. Add credits to your account**
>
> Credits power all API and Playground usage.
>
> > [!NOTE]
> >
> > **Simple pricing:** 1 credit = \$0.01 USD
>
> **To add credits:**
>
> 1. Go to [dashboard.bfl.ai](https://dashboard.bfl.ai)
>
> 2. In your organization sidebar, navigate to **API → Credits**
>
> 3. Click **Add Credits**
>
> 4. Choose your amount and complete payment via Stripe
>
> > [!TIP]
> >
> > Credits are available immediately after payment. Start with \$10-20 to experiment with different models.
>
> [Full credits & billing guide](../account_management/credits_billing.md)
>
> **3. Create your API key**
>
> > [!NOTE]
> >
> > **Prefer an interactive experience?** Use our [Dashboard Quickstart](https://dashboard.bfl.ai/get-started) to create your API key and make your first call.
>
> Navigate to **API → Keys** in your project sidebar and click **Add Key**. Give it a descriptive name like "Production App" or "Testing Environment" — each key is scoped to its project. The key is shown **once**, so copy it right away, then add it to your environment:
>
> ```bash theme={null}
> export BFL_API_KEY="your_api_key_here"
> ```
>
> > [!WARNING]
> >
> > Your API key is only shown once when created. Store it securely before closing the dialog and never expose it in client-side code — treat it like a password.
>
> **4. Make your first call**
>
> Generation is **asynchronous**: you POST a request, get back a `polling_url`, then poll it for the finished result. Here is that first request — a FLUX 3 video from a text prompt.
>
> ```python Python theme={null}
> import os, requests
>
> r = requests.post(
>     "https://api.bfl.ai/v1/flux-3-video",
>     headers={"x-key": os.environ["BFL_API_KEY"], "Content-Type": "application/json"},
>     json={
>         "mode": "t2v",
>         "prompt": "a fox running through dawn mist",
>     },
> ).json()
> print(r["polling_url"])
> ```
>
> ```bash cURL theme={null}
> curl -X POST https://api.bfl.ai/v1/flux-3-video \
>   -H "x-key: $BFL_API_KEY" \
>   -H "Content-Type: application/json" \
>   -d '{
>     "mode": "t2v",
>     "prompt": "a fox running through dawn mist"
>   }'
> ```
>
> See the [image generation guide](https://docs.bfl.ml/quick_start/generating_images) for the polling loop and full examples in Python, TypeScript, and cURL.
>
> > [!TIP]
> >
> > Want to skip the code? Try our [Playground](https://playground.bfl.ai) to generate images directly in your browser.
>
> > [!NOTE]
> >
> > See our [full pricing page](pricing.md) for complete details or use the [pricing calculator](https://bfl.ai/pricing).

> [tab] MCP
>
> Connect FLUX to the tools you already use and generate images and video by prompting. OAuth sign-in, no API keys to manage.
>
> 1
>
> ### Set up in one click
>
> Click your client. The editor buttons install mcp.bfl.ai directly. The agent buttons open a session with a setup prompt ready to send, which registers the server and verifies it worked.
>
> or
>
> 2
>
> ### Set up manually
>
> Pick your client for the full steps. For stdio-only or OAuth-incompatible clients (for example Hermes), use Other clients: it runs mcp-remote locally, handles the browser OAuth flow, refreshes tokens for you, and exposes FLUX as a normal stdio server.
>
> > [!NOTE]
> >
> > See our [full pricing page](pricing.md) for complete details or use the [pricing calculator](https://bfl.ai/pricing).

## Next Steps

> [card] [Generate Your First Image](https://docs.bfl.ml/quick_start/generating_images)
>
> Learn how to create images using our API

> [card] [Try the Playground](https://playground.bfl.ai)
>
> Test models instantly without writing code

> [card] [Explore FLUX.2](https://docs.bfl.ml/flux_2/flux2_overview.md)
>
> Our latest and most powerful model family

> [card] [Prompting Guide](https://docs.bfl.ml/guides/prompting_summary.md)
>
> Get better results with effective prompts


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
