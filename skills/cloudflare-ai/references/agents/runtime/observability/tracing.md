---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Trace agent runs, model calls, and tool calls across invocations, and inspect them in the Agents dashboard.
title: Tracing
image: https://developers.cloudflare.com/agents/runtime/observability/tracing/og.png?v=227a76068403c203
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/agents/llms.txt
> Use this file to discover all available pages before exploring further.

# Tracing

Agent tracing shows what an agent did on every turn, including its model calls and tool calls. Use traces to investigate unexpected behavior, find slow operations, and review token usage in the [Agents dashboard ↗︎](https://dash.cloudflare.com/?to=/:account/agents).

![](https://developers.cloudflare.com/icons/agents/claude/light.svg)![](https://developers.cloudflare.com/icons/agents/claude/dark.svg)![](https://developers.cloudflare.com/icons/agents/codex/light.svg)![](https://developers.cloudflare.com/icons/agents/codex/dark.svg)![](https://developers.cloudflare.com/icons/agents/cursor/light.svg)![](https://developers.cloudflare.com/icons/agents/cursor/dark.svg)![](https://developers.cloudflare.com/icons/agents/opencode/light.svg)![](https://developers.cloudflare.com/icons/agents/opencode/dark.svg)Copy promptPrompt copied!

## Get started

To trace an agent, turn on agent tracing for your account, add an `otlp` binding to your Worker, and pass the binding to your framework.

### 1. Turn on agent tracing

In the Cloudflare dashboard, go to [Observability settings ↗︎](https://dash.cloudflare.com/?to=/:account/observability/settings) and turn on agent tracing for your account, or run `cf o11y config datasets update`.

### 2. Add the OTLP binding

Add an `otlp` binding to your Worker configuration using the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) or Wrangler 4.172.0 or later.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "my-agent",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-24",
  	env: {
  		OTLP: bindings.otlp(),
  	},
  },
});
```

Wrangler

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "my-agent",
  "main": "src/index.ts",
  // Set this to today's date
  "compatibility_date": "2026-12-24",
  "otlp": {
    "binding": "OTLP"
  }
}
```

```toml
name = "my-agent"
main = "src/index.ts"
# Set this to today's date
compatibility_date = "2026-12-24"

[otlp]
binding = "OTLP"
```

### 3. Connect your framework

Pass the `otlp` binding as `exporter` in your framework's `tracing` configuration:

| Framework | Where to configure tracing | Minimum version |
| --- | --- | --- |
| [Pi](#pi) | `tracing` on `PiHarness`, or `piTracing()` for a harness you open | `agents` 0.37.0+ |
| [AI SDK v6 or v7](#ai-sdk) | `wrapAISDK()`, or `cloudflareTelemetry()` for v7 text calls | `agents` 0.37.0+ |
| [Flue](#flue) | `piHarness` export in `src/cloudflare.ts` | Flue v3 |
| [Think](#think) | `tracing` property on your agent class | `@cloudflare/think` 0.26.0+, `agents` 0.37.0+ |
| [Custom harnesses](#custom-harnesses) | Call `env.OTLP.ingest()` with OpenTelemetry GenAI spans | — |

Content is recorded by default

When `tracing` is set, agent tracing records messages, system instructions, tool definitions, tool arguments and results, and error text. This content can contain personal or sensitive data. To record metadata only, add `content: false` next to `exporter` before you deploy. Refer to [Content recording](#content-recording).

## Framework setup

### Pi

Set `tracing` on `PiHarness` and pass the factory's options through `instrument`:

```js
import { DurableObject } from "cloudflare:workers";
import { createRegistry, Harness } from "@earendil-works/pi-durable";
import { PiHarness } from "agents/harness/pi";
import { Lifecycle } from "agents/lifecycle";

export class Assistant extends DurableObject {
	registry = createRegistry();

	harness = new PiHarness({
		harness: ({ storage, context, instrument }) =>
			Harness.open(
				storage,
				instrument({ models, registry: this.registry }),
				context,
			),
		defaults: { model },
		tracing: { exporter: this.env.OTLP },
	});

	lifecycle = Lifecycle.install(this).use(this.harness);
}
```

```ts
import { DurableObject } from "cloudflare:workers";
import { createRegistry, Harness } from "@earendil-works/pi-durable";
import { PiHarness } from "agents/harness/pi";
import { Lifecycle } from "agents/lifecycle";

export class Assistant extends DurableObject<Env> {
	registry = createRegistry();

	harness = new PiHarness({
		harness: ({ storage, context, instrument }) =>
			Harness.open(
				storage,
				instrument({ models, registry: this.registry }),
				context,
			),
		defaults: { model },
		tracing: { exporter: this.env.OTLP },
	});

	lifecycle = Lifecycle.install(this).use(this.harness);
}
```

`PiHarness` fills in identity, continues traces across evictions, and flushes spans automatically. For all options, refer to [Trace runs](https://developers.cloudflare.com/agents/harnesses/pi/#trace-runs).

To trace a Pi `Harness` that you open yourself, use `piTracing()` from `agents/observability/pi`, call `observe()` on each harness, and flush after Pi finishes its work:

```js
import { piTracing } from "agents/observability/pi";

const tracing = piTracing({ exporter: this.env.OTLP });
const harness = await Harness.open(
	storage,
	tracing.instrument({ models, registry }),
	context,
);
tracing.observe(harness);

// After the request or alarm that ran Pi's work:
this.ctx.waitUntil(tracing.flush());
```

```ts
import { piTracing } from "agents/observability/pi";

const tracing = piTracing({ exporter: this.env.OTLP });
const harness = await Harness.open(
	storage,
	tracing.instrument({ models, registry }),
	context,
);
tracing.observe(harness);

// After the request or alarm that ran Pi's work:
this.ctx.waitUntil(tracing.flush());
```

### AI SDK

For direct [AI SDK ↗︎](https://ai-sdk.dev/) calls, wrap the namespace with `wrapAISDK()`. It supports AI SDK v6 and v7, and instruments `generateText`, `streamText`, `generateObject`, and `streamObject`.

Inside an `Agent`, define a `tracing` property on the class and pass `this.tracing` (not a copy) to `wrapAISDK()`. The agent flushes traces automatically:

```js
import * as ai from "ai";
import { Agent } from "agents";
import { wrapAISDK } from "agents/observability/ai";

export class BookingAgent extends Agent {
	tracing = { exporter: this.env.OTLP, agentName: "booking-agent" };

	async book(prompt) {
		const { generateText } = wrapAISDK(ai, { tracing: this.tracing });
		const result = await generateText({ model, prompt });
		return result.text;
	}
}
```

```ts
import * as ai from "ai";
import { Agent } from "agents";
import { wrapAISDK } from "agents/observability/ai";

export class BookingAgent extends Agent<Env> {
	tracing = { exporter: this.env.OTLP, agentName: "booking-agent" };

	async book(prompt: string) {
		const { generateText } = wrapAISDK(ai, { tracing: this.tracing });
		const result = await generateText({ model, prompt });
		return result.text;
	}
}
```

In a plain Worker, create a tracing instance with `otlpTracing()` and flush it after the call finishes:

```js
import * as ai from "ai";
import { otlpTracing } from "agents/observability";
import { wrapAISDK } from "agents/observability/ai";

export default {
	async fetch(request, env, ctx) {
		const tracing = otlpTracing({
			exporter: env.OTLP,
			agentName: "booking-agent",
			conversationId: request.headers.get("x-conversation-id") ?? undefined,
		});
		const { generateText } = wrapAISDK(ai, { tracing });

		try {
			const result = await generateText({
				model,
				prompt: "Find an available appointment",
			});
			return new Response(result.text);
		} finally {
			ctx.waitUntil(tracing.flush());
		}
	},
};
```

```ts
import * as ai from "ai";
import { otlpTracing } from "agents/observability";
import { wrapAISDK } from "agents/observability/ai";

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const tracing = otlpTracing({
			exporter: env.OTLP,
			agentName: "booking-agent",
			conversationId: request.headers.get("x-conversation-id") ?? undefined,
		});
		const { generateText } = wrapAISDK(ai, { tracing });

		try {
			const result = await generateText({
				model,
				prompt: "Find an available appointment",
			});
			return new Response(result.text);
		} finally {
			ctx.waitUntil(tracing.flush());
		}
	},
} satisfies ExportedHandler<Env>;
```

For streaming responses, flush after the stream finishes rather than when `streamText()` returns — for example, `ctx.waitUntil(Promise.resolve(result.finishReason).finally(() => tracing.flush()))`. Omit `conversationId` for stateless requests, and do not share one conversation ID across unrelated requests.

#### Per-call identity

Identity set on `tracing` applies to every call. To override it for a single call, use AI SDK telemetry fields.

With AI SDK v7, pass identity in `runtimeContext` and select those keys in `telemetry.includeRuntimeContext`. You can also include other scalar context, such as a tenant ID, to make traces easier to query:

```js
await generateText({
	model,
	prompt: "Find an available appointment",
	runtimeContext: {
		agentId: "booking-agent-production",
		conversationId: "conversation-123",
		tenantId: "tenant-42",
	},
	telemetry: {
		functionId: "booking-agent",
		includeRuntimeContext: {
			agentId: true,
			conversationId: true,
			tenantId: true,
		},
	},
});
```

```ts
await generateText({
	model,
	prompt: "Find an available appointment",
	runtimeContext: {
		agentId: "booking-agent-production",
		conversationId: "conversation-123",
		tenantId: "tenant-42",
	},
	telemetry: {
		functionId: "booking-agent",
		includeRuntimeContext: {
			agentId: true,
			conversationId: true,
			tenantId: true,
		},
	},
});
```

`functionId`, `agentId`, and `conversationId` map to `gen_ai.agent.name`, `gen_ai.agent.id`, and `gen_ai.conversation.id`. Other included scalar values appear under `cloudflare.agents.runtime_context.*`.

With AI SDK v6, use `experimental_telemetry.metadata`:

```js
await generateText({
	model,
	prompt: "Find an available appointment",
	experimental_telemetry: {
		functionId: "booking-agent",
		metadata: {
			agentId: "booking-agent-production",
			conversationId: "conversation-123",
			tenantId: "tenant-42",
		},
	},
});
```

```ts
await generateText({
	model,
	prompt: "Find an available appointment",
	experimental_telemetry: {
		functionId: "booking-agent",
		metadata: {
			agentId: "booking-agent-production",
			conversationId: "conversation-123",
			tenantId: "tenant-42",
		},
	},
});
```

Other scalar metadata appears under `cloudflare.agents.metadata.*`. Do not include credentials, tokens, user input, or other secrets.

#### AI SDK v7 telemetry integration

For AI SDK v7 text calls, you can pass `cloudflareTelemetry()` in `telemetry.integrations` instead of wrapping the namespace:

```js
import { generateText } from "ai";
import { otlpTracing } from "agents/observability";
import { cloudflareTelemetry } from "agents/observability/ai";

// Inside an Agent, pass `this.tracing` instead. In a plain Worker, flush when done.
const tracing = otlpTracing({ exporter: env.OTLP, agentName: "booking-agent" });

await generateText({
	model,
	prompt: "Hello",
	telemetry: { integrations: [cloudflareTelemetry({ tracing })] },
});
ctx.waitUntil(tracing.flush());
```

```ts
import { generateText } from "ai";
import { otlpTracing } from "agents/observability";
import { cloudflareTelemetry } from "agents/observability/ai";

// Inside an Agent, pass `this.tracing` instead. In a plain Worker, flush when done.
const tracing = otlpTracing({ exporter: env.OTLP, agentName: "booking-agent" });

await generateText({
	model,
	prompt: "Hello",
	telemetry: { integrations: [cloudflareTelemetry({ tracing })] },
});
ctx.waitUntil(tracing.flush());
```

Use either `wrapAISDK()` or `cloudflareTelemetry()` on a given call to avoid duplicate spans. Keep `wrapAISDK()` for `generateObject` and `streamObject`.

### Flue

[Flue ↗︎](https://flueframework.com/) v3 runs each agent on `PiHarness`. To trace its runs, export `piHarness` with a `tracing` option from `src/cloudflare.ts`:

*src/cloudflare.jsjs*

```js
import { env } from "cloudflare:workers";

export const piHarness = {
	tracing: { exporter: env.OTLP },
};
```

*src/cloudflare.tsts*

```ts
import { env } from "cloudflare:workers";

export const piHarness = {
	tracing: { exporter: env.OTLP },
};
```

Declare the binding in `cloudflare.config.ts`:

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "my-flue-worker",
		compatibilityDate: "<COMPATIBILITY_DATE>",
		env: { OTLP: bindings.otlp() },
	},
});
```

Set `content: false` to record metadata only, or `content: true` to record messages and tool payloads. Each agent is named after its exported function or its `agentName` static. Without a `piHarness` export, Flue records nothing.

Flue v2 does not send traces to the Agents view. Upgrade to Flue v3 to use the `otlp` binding.

### Think

Add `tracing` to your Think class. Think instruments its own model calls and tool calls, and flushes traces automatically.

```js
import { Think } from "@cloudflare/think";

export class MyAgent extends Think {
	tracing = { exporter: this.env.OTLP };
}
```

```ts
import { Think } from "@cloudflare/think";

export class MyAgent extends Think<Env> {
	tracing = { exporter: this.env.OTLP };
}
```

By default, the agent name is the class name, the agent ID is the instance name, and the conversation ID is the Durable Object ID. To override any field, set `agentName`, `agentId`, or `conversationId` next to `exporter`:

```js
import { Think } from "@cloudflare/think";

export class MyAgent extends Think {
	tracing = { exporter: this.env.OTLP, agentName: "support" };
}
```

```ts
import { Think } from "@cloudflare/think";

export class MyAgent extends Think<Env> {
	tracing = { exporter: this.env.OTLP, agentName: "support" };
}
```

Identity set in [`beforeTurn`](https://developers.cloudflare.com/agents/harnesses/think/lifecycle-hooks/) takes precedence.

### Custom harnesses

If your agent does not use a supported framework, send [OpenTelemetry GenAI spans ↗︎](https://opentelemetry.io/docs/specs/semconv/gen-ai/) to the `otlp` binding with `env.OTLP.ingest()`.

`ingest()` accepts an OTLP `ExportTraceServiceRequest` as an object or string (OTLP/JSON), or a `Uint8Array` or `ArrayBuffer` (protobuf). You can pass `{ contentType: "application/json" | "application/x-protobuf" }` as a second argument.

Every span must set `gen_ai.operation.name` to `invoke_agent`, `chat`, or `execute_tool`. Create one `invoke_agent` span for each run, named `invoke_agent` or `invoke_agent {agent name}`, with `chat` spans for model requests and `execute_tool` spans for tool calls. To record an approval, add a span named `tool_approval {tool}` under the tool call with `gen_ai.operation.name` set to `execute_tool`.

Add identity attributes to the `invoke_agent` and `chat` spans so the dashboard can associate them with your agent and conversation:

| Attribute | `invoke_agent` span | `chat` span |
| --- | --- | --- |
| `gen_ai.operation.name` | `invoke_agent` | `chat` |
| `gen_ai.agent.name` | A shared agent name, such as `booking-agent` | The same agent name |
| `gen_ai.agent.id` | A stable identifier for the agent instance | The same agent ID |
| `gen_ai.conversation.id` | The conversation, session, or thread identifier | The same conversation, session, or thread ID |

Runs whose `invoke_agent` span has no `gen_ai.agent.name` still appear under the Worker, but not under a named agent. Set it to group and filter runs by agent. Add `gen_ai.request.model`, `gen_ai.response.model`, `gen_ai.provider.name`, `gen_ai.usage.input_tokens`, and `gen_ai.usage.output_tokens` to `chat` spans to display the model and token usage.

To record content, add `gen_ai.input.messages`, `gen_ai.output.messages`, `gen_ai.system_instructions`, and `gen_ai.tool.definitions` to `chat` spans, and `gen_ai.tool.call.arguments` and `gen_ai.tool.call.result` to `execute_tool` spans. Only record content that is safe to store.

This example sends a run with one model request:

```js
const hex = (bytes) =>
	[...crypto.getRandomValues(new Uint8Array(bytes))]
		.map((byte) => byte.toString(16).padStart(2, "0"))
		.join("");

const nanos = (ms) => `${ms}000000`;

const attributes = (values) =>
	Object.entries(values).map(([key, value]) => ({
		key,
		value:
			typeof value === "number"
				? { intValue: String(value) }
				: { stringValue: value },
	}));

export default {
	async fetch(request, env, ctx) {
		const traceId = hex(16);
		const runSpanId = hex(8);
		const identity = {
			"gen_ai.agent.name": "booking-agent",
			"gen_ai.agent.id": "booking-agent-production",
			"gen_ai.conversation.id": "conversation-123",
		};

		const runStart = Date.now();
		const chatStart = Date.now();
		const answer = await callModel(); // Your model call.
		const end = Date.now();

		const payload = {
			resourceSpans: [
				{
					resource: { attributes: [] },
					scopeSpans: [
						{
							scope: { name: "my-harness" },
							spans: [
								{
									traceId,
									spanId: runSpanId,
									name: "invoke_agent booking-agent",
									kind: 1,
									startTimeUnixNano: nanos(runStart),
									endTimeUnixNano: nanos(end),
									attributes: attributes({
										"gen_ai.operation.name": "invoke_agent",
										...identity,
									}),
								},
								{
									traceId,
									spanId: hex(8),
									parentSpanId: runSpanId,
									name: `chat ${answer.model}`,
									kind: 3,
									startTimeUnixNano: nanos(chatStart),
									endTimeUnixNano: nanos(end),
									attributes: attributes({
										"gen_ai.operation.name": "chat",
										...identity,
										"gen_ai.request.model": answer.model,
										"gen_ai.usage.input_tokens": answer.inputTokens,
										"gen_ai.usage.output_tokens": answer.outputTokens,
									}),
								},
							],
						},
					],
				},
			],
		};

		ctx.waitUntil(
			env.OTLP.ingest(payload)
				.then((response) => {
					if (!response.ok)
						console.warn(`OTLP ingest failed: ${response.status}`);
				})
				.catch((error) => console.warn(error.message)),
		);
		return new Response(answer.text);
	},
};
```

```ts
const hex = (bytes: number) =>
	[...crypto.getRandomValues(new Uint8Array(bytes))]
		.map((byte) => byte.toString(16).padStart(2, "0"))
		.join("");

const nanos = (ms: number) => `${ms}000000`;

const attributes = (values: Record<string, string | number>) =>
	Object.entries(values).map(([key, value]) => ({
		key,
		value:
			typeof value === "number"
				? { intValue: String(value) }
				: { stringValue: value },
	}));

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const traceId = hex(16);
		const runSpanId = hex(8);
		const identity = {
			"gen_ai.agent.name": "booking-agent",
			"gen_ai.agent.id": "booking-agent-production",
			"gen_ai.conversation.id": "conversation-123",
		};

		const runStart = Date.now();
		const chatStart = Date.now();
		const answer = await callModel(); // Your model call.
		const end = Date.now();

		const payload = {
			resourceSpans: [
				{
					resource: { attributes: [] },
					scopeSpans: [
						{
							scope: { name: "my-harness" },
							spans: [
								{
									traceId,
									spanId: runSpanId,
									name: "invoke_agent booking-agent",
									kind: 1,
									startTimeUnixNano: nanos(runStart),
									endTimeUnixNano: nanos(end),
									attributes: attributes({
										"gen_ai.operation.name": "invoke_agent",
										...identity,
									}),
								},
								{
									traceId,
									spanId: hex(8),
									parentSpanId: runSpanId,
									name: `chat ${answer.model}`,
									kind: 3,
									startTimeUnixNano: nanos(chatStart),
									endTimeUnixNano: nanos(end),
									attributes: attributes({
										"gen_ai.operation.name": "chat",
										...identity,
										"gen_ai.request.model": answer.model,
										"gen_ai.usage.input_tokens": answer.inputTokens,
										"gen_ai.usage.output_tokens": answer.outputTokens,
									}),
								},
							],
						},
					],
				},
			],
		};

		ctx.waitUntil(
			env.OTLP.ingest(payload)
				.then((response) => {
					if (!response.ok)
						console.warn(`OTLP ingest failed: ${response.status}`);
				})
				.catch((error) => console.warn(error.message)),
		);
		return new Response(answer.text);
	},
} satisfies ExportedHandler<Env>;
```

`ingest()` rejects the call if any span is not an agent span or if agent tracing is not turned on for your account. For span names, attributes, and implementation examples, refer to the [OpenTelemetry GenAI reference implementations ↗︎](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/reference/README.md).

### MCP tool calls

Agent traces can show a product logo or the MCP icon on a tool call, along with the MCP server's host and why the call failed.

With `agents` 0.38.1 or later, tools that call a server through [`MCPClientManager`](https://developers.cloudflare.com/agents/runtime/capabilities/mcp-client-manager/) record this automatically when you use the AI SDK, Think, or Pi.

For a custom harness, add these [OpenTelemetry MCP attributes ↗︎](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/mcp/README.md) to the `execute_tool` span. Do not create a separate span for the MCP request, because it appears as a second tool call.

| Attribute | Value |
| --- | --- |
| `mcp.method.name` | `tools/call` |
| `server.address` | The MCP server's host, such as `mcp.linear.app` |

Set both. Without an MCP attribute such as `mcp.method.name`, the dashboard ignores `server.address`. Hosts it does not recognize show the MCP icon.

If the call fails, set the span status to error and add `error.type`:

| Failure | Attributes |
| --- | --- |
| The tool returned `isError: true` | `error.type` set to `tool_error` |
| The server returned a JSON-RPC error | `error.type` and `rpc.status_code` set to the code, such as `-32602` |
| The call was cancelled | `error.type` set to `cancelled` |
| Authentication failed | `error.type`, and `cloudflare.mcp.outcome` set to `auth_failed` |

If your harness renames tools before giving them to the model, keep the renamed tool in `gen_ai.tool.name` and set `cloudflare.mcp.tool.name` to the server's own name for it. The dashboard shows the server's name.

## View agent activity

Open the [Agents tab ↗︎](https://dash.cloudflare.com/?to=/:account/agents) in the Cloudflare dashboard to see traced agents and subagents. The overview shows each agent's model, session count, runs, and total token usage.

A session is a conversation made up of one or more turns. A turn is one request to an agent and its response.

![Agents dashboard showing agents with session, run, and token totals](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1178,height=730,format=webp/_astro/agent_overview.BMb9IqA6.png)

Select an agent to see its traces. Each trace includes its duration, token breakdown, and status.

![Agent details showing recent traces and token totals](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1178,height=830,format=webp/_astro/agent_tracing_turn_view.D7PpK2wb.png)

There are two ways to inspect a trace: **Activity** (session replay) and **Timeline** (trace waterfall).

### Session replay

The **Activity** tab shows the recorded conversation across turns, including messages, reasoning, tool calls, and subagent activity. What appears depends on your [content recording settings](#content-recording).

![Activity view showing user prompt, model thinking, tool calls, and subagent output](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1178,height=830,format=webp/_astro/agent_tracing_session_replay.DtmBloqz.png)

### Trace waterfall

The **Timeline** tab shows a waterfall of the operations performed during a run, including when each model call, tool call, or subagent started, how long it took, and token usage.

![Timeline waterfall showing nested agent, model, tool, and subagent spans](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1178,height=830,format=webp/_astro/agent_tracing_waterfall.QXuIuy7z.png)

If a trace is missing, allow a few minutes for indexing. Confirm that agent tracing is turned on in Observability settings, that the deployed Worker has the `otlp` binding, and that model calls go through the integration you configured.

To query traces from your terminal or coding agent, use `cf sql query` or `cf o11y agents traces` in the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/), or call the [SQL API](https://developers.cloudflare.com/analytics/sql-api/):

```sh
cf o11y agents traces list
cf o11y agents traces events <TRACE_ID>
```

## Content recording

With `tracing` set, agent tracing records every content category by default. Set any of these options next to `exporter` to control what is stored:

| Option | What it records |
| --- | --- |
| `content` | Every category that is not set on its own |
| `messages` | Model input and output messages on `chat` spans |
| `systemInstructions` | Per-request system instructions on `chat` spans |
| `tools` | Full tool definitions on `chat` spans, including descriptions and parameter schemas |
| `toolCalls` | Tool arguments and results on `execute_tool` spans |
| `errors` | Error descriptions in failed span statuses, up to 500 characters, without stack trace |

Each option accepts a boolean or a function that returns a boolean, evaluated at runtime. A category option overrides `content`. Tool names, token usage, timings, and status are always recorded.

For example, to record only messages:

```js
harness = new PiHarness({
	harness: ({ storage, context, instrument }) =>
		Harness.open(
			storage,
			instrument({ models, registry: this.registry }),
			context,
		),
	defaults: { model },
	tracing: {
		exporter: this.env.OTLP,
		content: false,
		messages: true,
	},
});
```

```ts
harness = new PiHarness({
	harness: ({ storage, context, instrument }) =>
		Harness.open(
			storage,
			instrument({ models, registry: this.registry }),
			context,
		),
	defaults: { model },
	tracing: {
		exporter: this.env.OTLP,
		content: false,
		messages: true,
	},
});
```

These options cannot remove sensitive text that the model repeats in another recorded field, such as a reply that quotes a tool result. Only record content that is safe to store.

## Trace structure

Each run produces one trace made of spans for each timed operation. With Pi and Flue, a run keeps the same trace even when it continues across invocations or after an eviction:

```txt
invoke_agent {agent name}
├── chat {model}
├── execute_tool {tool}
│   └── tool_approval {tool}
└── chat {model}
```

The `invoke_agent` span covers the run. Each model request is a `chat` span, and each tool call is an `execute_tool` span. When a tool call waits for approval, the AI SDK integration records a `tool_approval` span under it. A subagent's run nests under the tool call that started it.

Note

Approval spans represent lifecycle events within a Worker invocation. They do not measure the time a person waits before responding across invocations.

### Link with Workers traces

Agent traces are stored separately from [Workers traces](https://developers.cloudflare.com/workers/observability/traces/). When Workers traces are turned on (`observability.traces`), each agent trace links to the Worker trace that ran it so you can inspect platform operations — such as model provider `fetch` calls, KV reads, and D1 queries — alongside model and tool calls. Message and tool content stays out of Worker traces.

Agent traces and Workers traces are sampled independently, so a linked Worker trace may not be present if it was not sampled.

### Agent and session attributes

Agent spans use three fields to identify the work shown in the dashboard:

| Field | Attribute | Description |
| --- | --- | --- |
| Agent name | `gen_ai.agent.name` | The logical agent implementation. Use a shared name, such as `booking-agent`. |
| Agent ID | `gen_ai.agent.id` | The stable agent instance or resource, such as `booking-agent-production` or a Durable Object. |
| Conversation ID | `gen_ai.conversation.id` | The current conversation or session. |

Each framework fills in defaults from the agent. For Think, `wrapAISDK()`, and `piTracing()`, override a field by setting `agentName`, `agentId`, or `conversationId` next to `exporter`. On `PiHarness`, set `agentName` as a top-level option on `new PiHarness({ ... })` instead of inside `tracing` (and in Flue, set the agent's `agentName` static).

Do not derive the agent name from a request, conversation, or user identifier. The dashboard groups runs by agent name, so a per-request name creates too many distinct agents.

## Sampling

Set the sample rate for agent traces in your account's [Observability settings ↗︎](https://dash.cloudflare.com/?to=/:account/observability/settings). By default, every run is traced.

Cloudflare samples agent traces by trace ID so each run is kept or dropped as a whole. The sampling rate for Workers traces in your Worker configuration does not apply to agent traces.

## Export traces

Agent spans follow the [OpenTelemetry GenAI semantic conventions ↗︎](https://github.com/open-telemetry/semantic-conventions-genai), so any tool that reads OpenTelemetry data can consume them.

To send agent traces to an external destination, create an [OpenTelemetry destination](https://developers.cloudflare.com/observability/export/opentelemetry/) for traces and select it in your agent tracing settings. You can store agent traces in Cloudflare, export them, or both. Exported spans include the content you record.

## Pricing

Agent traces are billed under [Cloudflare Observability pricing](https://developers.cloudflare.com/observability/pricing/) and count toward your account's shared ingestion and storage allowances. Traces have seven-day retention.

## Limitations

- Use agent traces for debugging and observability. Traces are not a complete or lossless record of a conversation.
- Payload data is subject to span size limits. Long messages, reasoning, tool definitions, arguments, and results may be truncated. These limits may change.
- The `otlp` binding accepts agent spans only. Send other custom spans with the [Workers custom spans API](https://developers.cloudflare.com/workers/observability/traces/custom-spans/).
- Session replay does not display images.

## Next steps

### [Diagnostics channels](https://developers.cloudflare.com/agents/runtime/observability/diagnostics-channels/)

Subscribe to structured agent events for state changes, schedules, workflows, and more.

### [Pi](https://developers.cloudflare.com/agents/harnesses/pi/)

Run Pi Durable in a Durable Object with PiHarness, and trace its runs.

### [Lifecycle](https://developers.cloudflare.com/agents/runtime/lifecycle/)

Run capabilities inside any Durable Object.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/agents/runtime/observability/tracing/#page","headline":"Tracing","description":"Trace agent runs, model calls, and tool calls across invocations, and inspect them in the Agents dashboard.","url":"https://developers.cloudflare.com/agents/runtime/observability/tracing/","inLanguage":"en","image":"https://developers.cloudflare.com/agents/runtime/observability/tracing/og.png?v=227a76068403c203","dateModified":"2026-12-24","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
