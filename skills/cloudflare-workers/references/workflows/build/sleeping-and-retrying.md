---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure sleep durations and retry logic for Workflows steps, including relative and absolute sleep timers.
title: Sleeping and retrying
image: https://developers.cloudflare.com/workflows/build/sleeping-and-retrying/og.png?v=729dfea88ce53cd9
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workflows/llms.txt
> Use this file to discover all available pages before exploring further.

# Sleeping and retrying

This guide details how to sleep a Workflow and/or configure retries for a Workflow step.

## Sleep a Workflow

You can set a Workflow to sleep as an explicit step, which can be useful when you want a Workflow to wait, schedule work ahead, or pause until an input or other external state is ready.

Note

A Workflow instance that is resuming from sleep will take priority over newly scheduled (queued) instances. This helps ensure that older Workflow instances can run to completion and are not blocked by newer instances.

### Sleep for a relative period

Use `step.sleep` to have a Workflow sleep for a relative period of time:

```ts
await step.sleep("sleep for a bit", "1 hour");
```

The second argument to `step.sleep` accepts both `number` (milliseconds) or a human-readable format, such as "1 minute" or "26 hours". The accepted units for `step.sleep` when used this way are as follows:

```ts
| "second"
| "minute"
| "hour"
| "day"
| "week"
| "month"
| "year"
```

### Sleep until a fixed date

Use `step.sleepUntil` to pause a Workflow until a specific point in time, such as a scheduled deadline from another system.

`step.sleepUntil` accepts a JavaScript `Date` object or a number in milliseconds since the Unix epoch. The following example reads an ISO 8601 date and time with a time zone from the Workflow payload. It skips the sleep if the deadline has already passed when it runs the check.

```js
import { WorkflowEntrypoint } from "cloudflare:workers";
import { NonRetryableError } from "cloudflare:workflows";

export class MyWorkflow extends WorkflowEntrypoint {
	async run(event, step) {
		const deadlineMs = await step.do("check scheduled deadline", async () => {
			const timestamp = Date.parse(event.payload.runAtIso);
			if (Number.isNaN(timestamp)) {
				throw new NonRetryableError(
					"Could not parse runAtIso as a date and time.",
				);
			}
			return timestamp > Date.now() ? timestamp : null;
		});

		if (deadlineMs !== null) {
			await step.sleepUntil("wait until scheduled deadline", deadlineMs);
		}
	}
}
```

```ts
import {
	WorkflowEntrypoint,
	type WorkflowEvent,
	type WorkflowStep,
} from "cloudflare:workers";
import { NonRetryableError } from "cloudflare:workflows";

type Params = {
	runAtIso: string;
};

export class MyWorkflow extends WorkflowEntrypoint<unknown, Params> {
	async run(event: WorkflowEvent<Params>, step: WorkflowStep) {
		const deadlineMs = await step.do("check scheduled deadline", async () => {
			const timestamp = Date.parse(event.payload.runAtIso);
			if (Number.isNaN(timestamp)) {
				throw new NonRetryableError(
					"Could not parse runAtIso as a date and time.",
				);
			}
			return timestamp > Date.now() ? timestamp : null;
		});

		if (deadlineMs !== null) {
			await step.sleepUntil("wait until scheduled deadline", deadlineMs);
		}
	}
}
```

`Date.parse()` returns a number, not a `Date` object. To pass a `Date` instead, use `new Date(deadlineMs)` as the second argument to `step.sleepUntil`.

Workflows saves the result of `step.do`. If the Workflow hibernates during the sleep, `run()` runs again when it wakes up. The step then returns its saved result instead of reading the clock again, so the Workflow makes the same decision about whether to sleep. Refer to [Rules of Workflows](https://developers.cloudflare.com/workflows/build/rules-of-workflows/) for more on deterministic control flow.

Caution

`step.sleepUntil` throws an error if its deadline is already in the past when the sleep starts. In this example, that can still happen if the deadline passes between the check and the start of the sleep. An uncaught error ends the instance in an `Errored` state. To handle the error, refer to [Catch Workflow errors](#catch-workflow-errors).

After a sleep has started, the same call does not throw, even when the Workflow wakes up after the deadline.

## Retry steps

Each call to `step.do` in a Workflow accepts an optional `StepConfig`, which allows you define the retry behaviour for that step.

If you do not provide your own retry configuration, Workflows applies the following defaults:

```ts
const defaultConfig: WorkflowStepConfig = {
	retries: {
		limit: 5,
		delay: 10000,
		backoff: "exponential",
	},
	timeout: "10 minutes",
};
```

When providing your own `StepConfig`, you can configure:

- The total number of attempts to make for a step (limited to 10,000 retries per step)
- The delay between attempts. Use a fixed duration as a `number` in milliseconds or a human-readable string, or use a function that returns the next delay.
- What backoff algorithm to apply between each attempt: any of `constant`, `linear`, or `exponential`
- When to timeout (in duration) before considering the step as failed (including during a retry attempt, as the timeout is set per attempt)

For example, to limit a step to 10 retries and have it apply an exponential delay (starting at 10 seconds) between each attempt, you would pass the following configuration as an optional object to `step.do`:

```ts
let someState = await step.do(
	"call an API",
	{
		retries: {
			limit: 10, // The total number of retries (11 attempts total)
			delay: "10 seconds", // Delay between each retry
			backoff: "exponential", // Any of "constant" | "linear" | "exponential";
		},
		timeout: "30 minutes",
	},
	async () => {
		/* Step code goes here */
	},
);
```

### Set a dynamic retry delay

Use a delay function when the next retry delay should depend on the failed attempt or the thrown error. This gives you more control than a fixed delay with `constant`, `linear`, or `exponential` backoff. It is useful for rate limits, downstream provider recovery, and short network failures.

The delay function receives an object with:

- `ctx` - the current [`WorkflowStepContext`](https://developers.cloudflare.com/workflows/build/step-context/), including `ctx.attempt`.
- `error` - the error that caused the retry.

Return a duration string, a number in milliseconds, or a promise that resolves to either value.

```js
await step.do(
	"sync customer",
	{
		retries: {
			limit: 5,
			delay: ({ ctx, error }) => {
				if (error.message.includes("rate limit")) {
					return `${ctx.attempt * 30} seconds`;
				}

				return "10 seconds";
			},
		},
	},
	async () => {
		await syncCustomer();
	},
);
```

```ts
await step.do(
	"sync customer",
	{
		retries: {
			limit: 5,
			delay: ({ ctx, error }) => {
				if (error.message.includes("rate limit")) {
					return `${ctx.attempt * 30} seconds`;
				}

				return "10 seconds";
			},
		},
	},
	async () => {
		await syncCustomer();
	},
);
```

## Force a Workflow instance to fail

You can also force a Workflow instance to fail and *not* retry by throwing a `NonRetryableError` from within the step.

This can be useful when you detect a terminal (permanent) error from an upstream system (such as an authentication failure) or other errors where retrying would not help.

```ts
// Import the NonRetryableError definition
import {
	WorkflowEntrypoint,
	WorkflowStep,
	WorkflowEvent,
} from "cloudflare:workers";
import { NonRetryableError } from "cloudflare:workflows";

// In your step code:
export class MyWorkflow extends WorkflowEntrypoint<Env, Params> {
	async run(event: WorkflowEvent<Params>, step: WorkflowStep) {
		await step.do("some step", async () => {
			if (!event.payload.data) {
				throw new NonRetryableError(
					"event.payload.data did not contain the expected payload",
				);
			}
		});
	}
}
```

The Workflow instance itself will fail immediately, no further steps will be invoked, and the Workflow will not be retried.

If any step registered a rollback handler, Workflows runs rollback before the instance's status changes to `errored`.

## Register rollback handlers

You can attach a rollback handler to `step.do()` to implement saga-style compensation. When the Workflow later fails, Workflows runs registered rollback handlers in reverse `step-start` order.

Rollback includes every step that started and registered a handler, not only steps that completed. A step that failed has no output, so its handler receives `output` set to `undefined`.

```js
import { WorkflowEntrypoint } from "cloudflare:workers";
import { NonRetryableError } from "cloudflare:workflows";

export class OrderWorkflow extends WorkflowEntrypoint {
	async run(_event, step) {
		await step.do(
			"reserve inventory",
			async () => {
				const reservation = await reserveInventory();
				return { reservationId: reservation.id };
			},
			{
				rollback: async ({ output }) => {
					if (output === undefined) return;
					const { reservationId } = output;
					await releaseInventory(reservationId);
				},
				rollbackConfig: {
					retries: { limit: 3, delay: "10 seconds", backoff: "linear" },
					timeout: "2 minutes",
				},
			},
		);

		await step.do("charge card", async () => {
			throw new NonRetryableError("payment processor rejected the charge");
		});
	}
}
```

```ts
import {
	WorkflowEntrypoint,
	type WorkflowEvent,
	type WorkflowStep,
} from "cloudflare:workers";
import { NonRetryableError } from "cloudflare:workflows";

export class OrderWorkflow extends WorkflowEntrypoint<Env> {
	async run(_event: WorkflowEvent<unknown>, step: WorkflowStep) {
		await step.do(
			"reserve inventory",
			async () => {
				const reservation = await reserveInventory();
				return { reservationId: reservation.id };
			},
			{
				rollback: async ({ output }) => {
					if (output === undefined) return;
					const { reservationId } = output as { reservationId: string };
					await releaseInventory(reservationId);
				},
				rollbackConfig: {
					retries: { limit: 3, delay: "10 seconds", backoff: "linear" },
					timeout: "2 minutes",
				},
			},
		);

		await step.do("charge card", async () => {
			throw new NonRetryableError("payment processor rejected the charge");
		});
	}
}
```

Rollback handlers receive:

- `error` - the error that caused the Workflow to fail.
- `output` - the value that the forward step returned, or `undefined` if the step failed or had not finished when rollback started.

You can use `rollbackConfig` to control retry behavior for the rollback handler. Throw a `NonRetryableError` from the rollback handler to stop retrying it immediately.

Workflows runs rollback handlers one at a time. If a handler throws a `NonRetryableError` or runs out of retries, rollback stops. Do not rely on the remaining handlers running. The `rollback.outcome` field of the [instance status](https://developers.cloudflare.com/workflows/build/workers-api/#instancestatus) is then `failed`. In local development, `status()` does not return the `rollback` field.

To keep one failing handler from blocking the others, catch errors inside the handler. Workflows treats a handler that returns as successful: it does not retry that handler, it runs the next one, and `rollback.outcome` does not report the error. If you need to act on the error later, record it yourself.

Rollback also includes a step that had started but had not finished when the Workflow failed. For example, if one step in a `Promise.all()` fails and you do not catch the error, the Workflow fails while the other steps may still be running. A step that has not finished when rollback starts has no output, so its handler receives `output` set to `undefined`. If the step may have already changed something outside the Workflow, write the handler so that it can find and undo that change without `output`. For example, use an identifier that exists before the step runs, such as one from the event payload, instead of one that the step returns.

## Catch Workflow errors

Any uncaught exceptions that propagate to the top level, or any steps that reach their retry limit, will cause the Workflow to end execution in an `Errored` state.

If you want to avoid this, you can catch exceptions emitted by a `step`. This can be useful if you need to trigger clean-up tasks or have conditional logic that triggers additional steps.

To allow the Workflow to continue its execution, surround the intended steps that are allowed to fail with a `try...catch` block.

```ts
...
await step.do('task', async () => {
	// work to be done
});

try {
    await step.do('non-retryable-task', async () => {
		// work not to be retried
        throw new NonRetryableError('oh no');
    });
} catch (e) {
    console.log(`Step failed: ${e.message}`);
    await step.do('clean-up-task', async () => {
      // Clean up code here
    });
}

// the Workflow will not fail and will continue its execution

await step.do('next-task', async() => {
	// more work to be done
});
...
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workflows/build/sleeping-and-retrying/#page","headline":"Sleeping and retrying","description":"Configure sleep durations and retry logic for Workflows steps, including relative and absolute sleep timers.","url":"https://developers.cloudflare.com/workflows/build/sleeping-and-retrying/","inLanguage":"en","image":"https://developers.cloudflare.com/workflows/build/sleeping-and-retrying/og.png?v=729dfea88ce53cd9","dateModified":"2026-12-15","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
