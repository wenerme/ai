---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Build a Sandbox SDK 0.x code interpreter using the Workers AI GPT-OSS model and the workers-ai-provider package.
title: Code interpreter with Workers AI
image: https://developers.cloudflare.com/sandbox/sdk/tutorials/workers-ai-code-interpreter/og.png?v=09a347cf9eb5745f
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/sandbox/llms.txt
> Use this file to discover all available pages before exploring further.

# Code interpreter with Workers AI

Note

This page documents Sandbox SDK 0.x for existing applications. For new applications, refer to [Build an AI code interpreter](https://developers.cloudflare.com/sandbox/get-started/build-an-ai-code-interpreter/). To move an existing application to `@cloudflare/sandbox` 1.0, refer to [Migrate from Sandbox SDK 0.x](https://developers.cloudflare.com/sandbox/sdk/migrate/).

Build a powerful code interpreter that gives the [gpt-oss model](https://developers.cloudflare.com/workers-ai/models/gpt-oss-120b/) on Workers AI the ability to execute Python code using the Cloudflare Sandbox SDK.

**Time to complete:** 15 minutes

## What you'll build

A Cloudflare Worker that accepts natural language prompts, uses GPT-OSS to decide when Python code execution is needed, runs the code in isolated sandboxes, and returns results with AI-powered explanations.

## Prerequisites

1. Sign up for a [Cloudflare account ↗︎](https://dash.cloudflare.com/sign-up/workers-and-pages).
2. Install [`Node.js` ↗︎](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm).

<details>

<summary>

Node.js version manager

</summary>

Use <a href="https://viteplus.dev/guide/env">Vite+ (<code>vp env</code>) ↗︎</a> to install and manage Node.js versions.

For supported Node.js versions, refer to the <a href="https://developers.cloudflare.com/workers/wrangler/install-and-update/#install-wrangler">Wrangler system requirements</a>.

</details>

You'll also need:

- [Docker ↗︎](https://www.docker.com/) running locally

## 1. Create your project

Create a project from the Wrangler-based Sandbox SDK 0.12 template:

npmyarnpnpm

```
npm create cloudflare@latest -- workers-ai-interpreter --template=cloudflare/sandbox-sdk/examples/code-interpreter#v0 --no-deploy
```

```
yarn create cloudflare workers-ai-interpreter --template=cloudflare/sandbox-sdk/examples/code-interpreter#v0 --no-deploy
```

```
pnpm create cloudflare@latest workers-ai-interpreter --template=cloudflare/sandbox-sdk/examples/code-interpreter#v0 --no-deploy
```

```sh
cd workers-ai-interpreter
```

## 2. Review the implementation

The template includes a complete implementation using the latest best practices. Let's examine the key components:

```typescript
// src/index.ts
import { getSandbox } from "@cloudflare/sandbox";
import { generateText, stepCountIs, tool } from "ai";
import { createWorkersAI } from "workers-ai-provider";
import { z } from "zod";

const MODEL = "@cf/openai/gpt-oss-120b" as const;

async function handleAIRequest(input: string, env: Env): Promise<string> {
	const workersai = createWorkersAI({ binding: env.AI });

	const result = await generateText({
		model: workersai(MODEL),
		messages: [{ role: "user", content: input }],
		tools: {
			execute_python: tool({
				description: "Execute Python code and return the output",
				inputSchema: z.object({
					code: z.string().describe("The Python code to execute"),
				}),
				execute: async ({ code }) => {
					return executePythonCode(env, code);
				},
			}),
		},
		stopWhen: stepCountIs(5),
	});

	return result.text || "No response generated";
}
```

**Key improvements over direct REST API calls:**

- **Official packages**: Uses `workers-ai-provider` instead of manual API calls
- **Vercel AI SDK**: Leverages `generateText()` and `tool()` for clean function calling
- **No API keys**: Uses native AI binding instead of environment variables
- **Type safety**: Full TypeScript support with proper typing

## 3. Check your configuration

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

The template uses Wrangler by default. Install `cf` as a dev dependency so `cloudflare.config.ts` can import `cf/config`:

npmyarnpnpm

```
npm i -D cf
```

```
yarn add -D cf
```

```
pnpm add -D cf
```

Then replace `wrangler.jsonc` with `cloudflare.config.ts`:

Wrangler

The template's `wrangler.jsonc` already configures Workers AI, Containers, and Durable Objects:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig, defineContainer, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

const sandbox = defineContainer({
  name: "sandbox",
  image: { dockerfile: "./Dockerfile" },
  instanceType: "basic",
  maxInstances: 1,
});

export default defineConfig({
  worker: {
  	name: "sandbox-code-interpreter-example",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-08",
  	compatibilityFlags: ["nodejs_compat"],
  	observability: { enabled: true },
  	exports: {
  		Sandbox: exports.durableObject({
  			storage: "sqlite",
  			container: sandbox,
  		}),
  	},
  	env: {
  		AI: bindings.ai(),
  		Sandbox: bindings.durableObject({
  			worker: "sandbox-code-interpreter-example",
  			exportName: "Sandbox",
  		}),
  	},
  },
  containers: [sandbox],
});
```

Wrangler

```jsonc
{
  "name": "sandbox-code-interpreter-example",
  "main": "src/index.ts",
  "upload_source_maps": true,
  // Set this to today's date
  "compatibility_date": "2026-12-08",
  "ai": {
    "binding": "AI"
  },
  "containers": [
    {
      "class_name": "Sandbox",
      "image": "./Dockerfile",
      "name": "sandbox",
      "max_instances": 1,
      "instance_type": "basic"
    }
  ],
  "durable_objects": {
    "bindings": [
      {
        "class_name": "Sandbox",
        "name": "Sandbox"
      }
    ]
  }
}
```

```toml
name = "sandbox-code-interpreter-example"
main = "src/index.ts"
upload_source_maps = true
# Set this to today's date
compatibility_date = "2026-12-08"

[ai]
binding = "AI"

[[containers]]
class_name = "Sandbox"
image = "./Dockerfile"
name = "sandbox"
max_instances = 1
instance_type = "basic"

[[durable_objects.bindings]]
class_name = "Sandbox"
name = "Sandbox"
```

**Configuration highlights:**

- **AI binding**: Enables direct access to Workers AI models
- **Container setup**: Configures sandbox container with Dockerfile
- **Durable Objects**: Provides persistent sandboxes with state management

## 4. Test locally

The Workers AI binding connects to Cloudflare even when the Worker runs locally. Sign in to [Wrangler](https://developers.cloudflare.com/workers/wrangler/commands/general/#login) or [`cf`](https://developers.cloudflare.com/cf/get-started/#sign-in), then start the development server:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf dev
```

Wrangler

npmyarnpnpm

```
npx wrangler dev
```

```
yarn wrangler dev
```

```
pnpm wrangler dev
```

Note

First run builds the Docker container (2-3 minutes). Subsequent runs are much faster.

Test with curl:

```sh
# Simple calculation
curl -X POST http://localhost:8787/run \
  -H "Content-Type: application/json" \
  -d '{"input": "Calculate 5 factorial using Python"}'

# Complex operations
curl -X POST http://localhost:8787/run \
  -H "Content-Type: application/json" \
  -d '{"input": "Use Python to find all prime numbers under 20"}'

# Data analysis
curl -X POST http://localhost:8787/run \
  -H "Content-Type: application/json" \
  -d '{"input": "Create a list of the first 10 squares and calculate their sum"}'
```

## 5. Deploy

Deploy your Worker:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf deploy
```

Wrangler

npmyarnpnpm

```
npx wrangler deploy
```

```
yarn wrangler deploy
```

```
pnpm wrangler deploy
```

Caution

After first deployment, wait 2-3 minutes for container provisioning before making requests.

## 6. Test your deployment

Try more complex queries. Replace `YOUR_WORKER_URL` with your Worker's hostname:

```sh
# Data visualization preparation
curl -X POST https://YOUR_WORKER_URL/run \
  -H "Content-Type: application/json" \
  -d '{"input": "Generate sample sales data for 12 months and calculate quarterly totals"}'

# Algorithm implementation
curl -X POST https://YOUR_WORKER_URL/run \
  -H "Content-Type: application/json" \
  -d '{"input": "Implement a binary search function and test it with a sorted array"}'

# Mathematical computation
curl -X POST https://YOUR_WORKER_URL/run \
  -H "Content-Type: application/json" \
  -d '{"input": "Calculate the standard deviation of [2, 4, 4, 4, 5, 5, 7, 9]"}'
```

## How it works

1. **User input**: Send natural language prompts to the `/run` endpoint
2. **AI decision**: GPT-OSS receives the prompt with an `execute_python` tool available
3. **Smart execution**: Model decides whether Python code execution is needed
4. **Sandbox isolation**: Code runs in isolated Cloudflare Sandbox containers
5. **AI explanation**: Results are integrated back into the AI's response for final output

## What you built

You deployed a sophisticated code interpreter that:

- **Native Workers AI integration**: Uses the official `workers-ai-provider` package for seamless integration
- **Function calling**: Leverages Vercel AI SDK for clean tool definitions and execution
- **Secure execution**: Runs Python code in isolated sandbox containers
- **Intelligent responses**: Combines AI reasoning with code execution results

## Next steps

- [Analyze data with AI](https://developers.cloudflare.com/sandbox/sdk/tutorials/analyze-data-with-ai/) - Add pandas and matplotlib for advanced data analysis
- [Code Interpreter API](https://developers.cloudflare.com/sandbox/sdk/api/interpreter/) - Use the built-in code interpreter with structured outputs
- [Streaming output](https://developers.cloudflare.com/sandbox/sdk/guides/streaming-output/) - Show real-time execution progress
- [API reference](https://developers.cloudflare.com/sandbox/sdk/api/) - Explore all available sandbox methods

## Related resources

- [Workers AI](https://developers.cloudflare.com/workers-ai/) - Learn about Cloudflare's AI platform
- [workers-ai-provider package ↗︎](https://github.com/cloudflare/ai/tree/main/packages/workers-ai-provider) - Official Workers AI integration
- [Vercel AI SDK ↗︎](https://sdk.vercel.ai/) - Universal toolkit for AI applications
- [GPT-OSS model documentation](https://developers.cloudflare.com/workers-ai/models/gpt-oss-120b/) - Model details and capabilities

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/sandbox/sdk/tutorials/workers-ai-code-interpreter/#page","headline":"Code interpreter with Workers AI","description":"Build a Sandbox SDK 0.x code interpreter using the Workers AI GPT-OSS model and the workers-ai-provider package.","url":"https://developers.cloudflare.com/sandbox/sdk/tutorials/workers-ai-code-interpreter/","inLanguage":"en","image":"https://developers.cloudflare.com/sandbox/sdk/tutorials/workers-ai-code-interpreter/og.png?v=09a347cf9eb5745f","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
