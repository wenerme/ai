---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Limits for Cloudflare Workflows, including maximum steps, payload sizes, and instance concurrency.
title: Limits
image: https://developers.cloudflare.com/workflows/reference/limits/og.png?v=4b832dd62c6be7cf
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workflows/llms.txt
> Use this file to discover all available pages before exploring further.

# Limits

Limits that apply to authoring, deploying, and running Workflows are detailed below.

Many limits are inherited from those applied to Workers scripts and as documented in the [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) documentation.

Note

Workflows cannot be deployed to Workers for Platforms namespaces, as Workflows do not support Workers for Platforms.

| Feature | Workers Free | Workers Paid |
| --- | --- | --- |
| Workflow class definitions per script | 64 MiB max script size (uncompressed) per [Worker size limits](https://developers.cloudflare.com/workers/platform/limits/#worker-size) | 64 MiB max script size (uncompressed) per [Worker size limits](https://developers.cloudflare.com/workers/platform/limits/#worker-size) |
| Total scripts per account | 100 | 500 (shared with [Worker script limits](https://developers.cloudflare.com/workers/platform/limits/#account-plan-limits) |
| Compute time per step <sup>[1](#user-content-fn-3)</sup> | 10 ms | 30 seconds (default) / configurable to 5 minutes of [active CPU time](https://developers.cloudflare.com/workers/platform/limits/#cpu-time) |
| Duration (wall clock) per step <sup>[1](#user-content-fn-3)</sup> | Unlimited | Unlimited - for example, waiting on network I/O calls or querying a database |
| Maximum non-stream step result per step <sup>[2](#user-content-fn-9)</sup> | 1MiB (2^20 bytes) | 1MiB (2^20 bytes) |
| Maximum event [payload size](https://developers.cloudflare.com/workflows/build/events-and-parameters/) | 1MiB (2^20 bytes) | 1MiB (2^20 bytes) |
| Maximum state that can be persisted per Workflow instance <sup>[3](#user-content-fn-10)</sup> | 100MB | 1GB |
| Maximum `step.sleep`, `step.sleepUntil`, and `step.waitForEvent` timeout duration | 5 years | 5 years |
| Maximum steps per Workflow <sup>[4](#user-content-fn-5)</sup> | 1,024 | 10,000 (default) / configurable up to 25,000 |
| Maximum Workflow executions | 100,000 per day [shared with Workers daily limit](https://developers.cloudflare.com/workers/platform/limits/#account-plan-limits) | Unlimited |
| Concurrent Workflow instances (executions) per account <sup>[5](#user-content-fn-7)</sup> | 100 | 50,000 |
| Concurrent Workflow instances (executions) per Workflow <sup>[6](#user-content-fn-11)</sup> | No limit by default; configurable up to the account limit | No limit by default; configurable up to the account limit |
| Maximum Workflow instance creation rate <sup>[7](#user-content-fn-8)</sup> | 100 per second <sup>[8](#user-content-fn-6)</sup> | 300 per second per account <sup>[8](#user-content-fn-6)</sup>, 100 per second per workflow |
| Maximum number of [queued instances](https://developers.cloudflare.com/workflows/observability/metrics-analytics/#event-types) | 100,000 | 2,000,000 |
| Retention limit for completed Workflow instance state | 3 days | 7 days (default) / configurable up to 30 days <sup>[9](#user-content-fn-2)</sup> |
| Maximum length of a Workflow name <sup>[10](#user-content-fn-4)</sup> | 64 characters | 64 characters |
| Maximum length of a Workflow instance ID <sup>[10](#user-content-fn-4)</sup> | 100 characters | 100 characters |
| Maximum number of subrequests per Workflow instance | 50/request | 10,000/request (default) / configurable up to 10 million |
| Maximum number of retries per step | 10,000 | 10,000 |

Request a limit increase

Open [Limits in the Cloudflare dashboard ↗︎](https://dash.cloudflare.com/?to=/:account/limits-usage). To find it from your account, go to **Settings** > **Limits** under **Manage account**.

Select **Request increase**, then choose the product and limit. If the product is listed but the limit is missing, select **Other** and describe the limit.

If Cloudflare can increase the limit, we will contact you with next steps.

In JavaScript Workflows, if you need to persist large binary output from a step, return a `ReadableStream<Uint8Array>`. Streamed outputs still count toward the per-instance storage limit, so store very large or long-lived artifacts in external storage such as [R2](https://developers.cloudflare.com/r2/) and return a reference when appropriate.

### `waiting` instances do not count towards instance concurrency limits

Instances that are in a `waiting` state — either sleeping via `step.sleep`, waiting for a retry, or waiting for an event via `step.waitForEvent` — do **not** count towards concurrency limits. This means you can have millions of Workflow instances sleeping or waiting for events simultaneously, as instances in the `waiting` state do not count toward your account's concurrent instance limit, or toward any [concurrency limit](https://developers.cloudflare.com/workflows/build/concurrency-limits/#per-workflow-concurrency-limits) set on the Workflow. However, if your account or the Workflow is already at its concurrency limit, an instance that has been in a `waiting` state will be queued instead of resuming immediately. When an instance transitions from `running` to `waiting`, other `queued` instances will be scheduled (usually the oldest queued instance, on a best-effort basis). This state transition may not occur if the wait duration is very short.

For example, consider a Workflow that does some work, waits for 30 days, and then continues with more work:

*src/index.tsts*

```ts
import {
	WorkflowEntrypoint,
	WorkflowStep,
	WorkflowEvent,
} from "cloudflare:workers";

type Env = {
	MY_WORKFLOW: Workflow;
};

export class MyWorkflow extends WorkflowEntrypoint<Env> {
	async run(event: WorkflowEvent<unknown>, step: WorkflowStep) {
		await step.do("initial work", async () => {
			let resp = await fetch("https://api.cloudflare.com/client/v4/ips");
			return await resp.json<any>();
		});

		await step.sleep("wait 30 days", "30 days");

		await step.do(
			"make a call to write that could maybe, just might, fail",
			{
				retries: {
					limit: 5,
					delay: "5 seconds",
					backoff: "exponential",
				},
				timeout: "15 minutes",
			},
			async () => {
				if (Math.random() > 0.5) {
					throw new Error("API call to $STORAGE_SYSTEM failed");
				}
			},
		);
	}
}
```

While a given Workflow instance is waiting for 30 days, it will transition to the `waiting` state, allowing other `queued` instances to run if concurrency limits are reached.

### Cron-triggered instances on Workers Paid

On [Workers Paid](https://developers.cloudflare.com/workers/platform/pricing/#workers), Workflow instances created by `schedules` can run for up to one hour per cron firing without consuming a Workflow concurrency slot.

After that budget is used, the instance yields and enters the normal concurrency queue. It resumes when a concurrency slot is available. The instance does not fail, time out, or terminate because it used this cron concurrency budget. During the budget, the instance is also not held back by a [Workflow's concurrency limit](https://developers.cloudflare.com/workflows/build/concurrency-limits/#per-workflow-concurrency-limits).

The following limits apply to Workflow `schedules`:

| Limit | Value |
| --- | --- |
| Maximum number of `schedules` (cron expressions) per account | 100 |
| Maximum length of a cron expression | 256 characters |

### Increasing Workflow step limits

Each Workflow instance supports 10,000 steps by default, but this can be increased up to 25,000 steps in your configuration file. Refer to [Workflow step limits](https://developers.cloudflare.com/workflows/build/workers-api/#workflow-step-limits) for more information.

### Increasing Workflow CPU limits

Workflows are Worker scripts, and share the same [per invocation CPU limits](https://developers.cloudflare.com/workers/platform/limits/#account-plan-limits) as any Workers do. Note that CPU time is active processing time: not time spent waiting on network requests, storage calls, or other general I/O, which don't count towards your CPU time or Workflows compute consumption.

If your Workflow exceeds its CPU time limit, it will throw the following error:

```txt
Error: Worker exceeded CPU time limit.
```

This will appear as `exceededCpu` in [`wrangler tail`](https://developers.cloudflare.com/workers/wrangler/commands/general/#tail) outcomes and as `exceededResources` in [Workers metrics](https://developers.cloudflare.com/workers/observability/metrics-and-analytics/#invocation-statuses).

By default, the maximum CPU time per Workflow invocation is set to 30 seconds, but can be increased for all invocations associated with a Workflow definition by setting `limits.cpu_ms` in your Wrangler configuration (or `worker.limits.cpuMs` in `cloudflare.config.ts`):

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	// ...rest of your configuration...
  	entrypoint,
  	limits: {
  		cpuMs: 300000, // 300,000 milliseconds = 5 minutes
  	},
  	// ...rest of your configuration...
  },
});
```

Wrangler

```jsonc
{
	// ...rest of your configuration...
	"limits": {
		"cpu_ms": 300000, // 300,000 milliseconds = 5 minutes
	},
	// ...rest of your configuration...
}
```

```toml
[limits]
cpu_ms = 300_000
```

To learn more about CPU time and limits, [review the Workers documentation](https://developers.cloudflare.com/workers/platform/limits/#cpu-time).

### Increasing Workflow subrequest limits

A subrequest is any request that a Workflow makes to either Internet resources using the [Fetch API](https://developers.cloudflare.com/workers/runtime-apis/fetch/) or requests to other Cloudflare services like [R2](https://developers.cloudflare.com/r2/), [KV](https://developers.cloudflare.com/kv/), or [D1](https://developers.cloudflare.com/d1/). Because Workflows are long-running and often make many calls to external services or Cloudflare APIs, they can exceed the default subrequest limit.

If your Workflow exceeds its subrequest limit, it will throw the following error:

```txt
Error: Too many subrequests.
```

This will appear as `exceededResources` in [Workers metrics](https://developers.cloudflare.com/workers/observability/metrics-and-analytics/#invocation-statuses) and as `exception` in [`wrangler tail`](https://developers.cloudflare.com/workers/wrangler/commands/general/#tail) outcomes.

By default, the maximum number of subrequests per Workflow instance is 10,000 on Workers Paid plans, but this can be increased up to 10 million by setting `limits.subrequests` in your Wrangler configuration (or `worker.limits.subrequests` in `cloudflare.config.ts`):

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	// ...rest of your configuration...
  	entrypoint,
  	limits: {
  		subrequests: 10000000, // 10 million (maximum)
  	},
  	// ...rest of your configuration...
  },
});
```

Wrangler

```jsonc
{
	// ...rest of your configuration...
	"limits": {
		"subrequests": 10000000, // 10 million (maximum)
	},
	// ...rest of your configuration...
}
```

```toml
[limits]
subrequests = 10_000_000
```

Workers on the free plan remain limited to 50 external subrequests and 1,000 subrequests to Cloudflare services per invocation.

To learn more about subrequest limits, [review the Workers documentation](https://developers.cloudflare.com/workers/platform/limits/#subrequests).

## Wall time limits by invocation type

Wall time (also called wall-clock time) is the total elapsed time from the start to end of an invocation, including time spent waiting on network requests, I/O, and other asynchronous operations. This is distinct from [CPU time](https://developers.cloudflare.com/workers/platform/limits/#cpu-time), which only measures time the CPU spends actively executing your code.

The following table summarizes the wall time limits for different types of Worker invocations across the developer platform:

| Invocation type | Wall time limit | Details |
| --- | --- | --- |
| Incoming HTTP request | Unlimited | No hard limit while the client remains connected. Workers requests are subject to the [grace period for runtime updates](https://developers.cloudflare.com/workers/platform/limits/#runtime-updates). A Worker that is still streaming a response body remains active. [`waitUntil()`](https://developers.cloudflare.com/workers/runtime-apis/context/#waituntil) extends execution for up to 30 seconds after the response or disconnect. |
| [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/) | 15 minutes | Scheduled Workers have a maximum wall time of 15 minutes per invocation. |
| [Queue consumers](https://developers.cloudflare.com/queues/configuration/javascript-apis/#consumer) | 15 minutes | Each consumer invocation has a maximum wall time of 15 minutes. |
| [Durable Object alarm handlers](https://developers.cloudflare.com/durable-objects/api/alarms/) | 15 minutes | Alarm handler invocations have a maximum wall time of 15 minutes. |
| [Durable Objects](https://developers.cloudflare.com/durable-objects/) (RPC / HTTP) | Unlimited | No hard limit while the caller stays connected to the Durable Object. Durable Objects remain active while a request, RPC call, response stream, WebSocket, or pending I/O is in flight. |
| [Workflows](https://developers.cloudflare.com/workflows/) (per step) | Unlimited | Each step can run for an unlimited wall time. Individual steps are subject to the configured [CPU time limit](https://developers.cloudflare.com/workers/platform/limits/#cpu-time). |

## Footnotes

1. A Workflow instance can run forever, as long as each step does not take more than the CPU time limit and the maximum number of steps per Workflow is not reached. [↩](#user-content-fnref-3) [↩<sup>2</sup>](#user-content-fnref-3-2)
2. Applies to non-stream `step.do()` return values. In JavaScript Workflows, `ReadableStream<Uint8Array>` is also a supported serializable return type for larger binary output. [↩](#user-content-fnref-9)
3. This total includes persisted bytes from streamed step outputs returned from JavaScript `step.do()` calls. [↩](#user-content-fnref-10)
4. `step.sleep` does not count towards the maximum steps limit [↩](#user-content-fnref-5)
5. Instances in the `waiting` or `paused` state do not count towards the concurrency limits. Workers Paid cron-triggered Workflow instances have a separate one-hour cron concurrency budget per firing. [↩](#user-content-fnref-7)
6. By default, each Workflow can use all of your account's concurrency. To cap the number of instances of a single Workflow that run at once, set a [concurrency limit](https://developers.cloudflare.com/workflows/build/concurrency-limits/#per-workflow-concurrency-limits). Instances above the limit are queued. [↩](#user-content-fnref-11)
7. Each instance created or restarted counts towards this limit [↩](#user-content-fnref-8)
8. Workflows will return a HTTP 429 rate limited error if you exceed the rate of new Workflow instance creation. [↩](#user-content-fnref-6) [↩<sup>2</sup>](#user-content-fnref-6-2)
9. On the Workers Free plan, Workflow instance state and logs are retained for 3 days. On the Workers Paid plan, instance state and logs are retained for 7 days by default, and you can configure retention up to 30 days. Workflows created before the [Workers Paid default changed](https://developers.cloudflare.com/changelog/post/2026-09-10-paid-retention-default/) keep their existing 30-day default. You can change the retention period by setting [`default_retention`](https://developers.cloudflare.com/workflows/build/workers-api/#default-instance-retention) ( `defaultRetention` in `cloudflare.config.ts`), or [`retention`](https://developers.cloudflare.com/workflows/build/workers-api/#workflowinstancecreateoptions) on an individual instance. [↩](#user-content-fnref-2)
10. Match pattern: \_`^[a-zA-Z0-9_][a-zA-Z0-9-_]\*$`\_ [↩](#user-content-fnref-4) [↩<sup>2</sup>](#user-content-fnref-4-2)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workflows/reference/limits/#page","headline":"Limits","description":"Limits for Cloudflare Workflows, including maximum steps, payload sizes, and instance concurrency.","url":"https://developers.cloudflare.com/workflows/reference/limits/","inLanguage":"en","image":"https://developers.cloudflare.com/workflows/reference/limits/og.png?v=4b832dd62c6be7cf","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
