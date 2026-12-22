---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Add background tasks to a built-in FIFO queue for asynchronous processing within Cloudflare Agents.
title: Queue tasks
image: https://developers.cloudflare.com/agents/agent-class/queue-tasks/og.png?v=63ff62770e95a3dd
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/agents/llms.txt
> Use this file to discover all available pages before exploring further.

# Queue tasks

The Agents SDK provides a built-in queue system that allows you to schedule tasks for asynchronous execution. This is useful for background processing, delayed operations, and managing workloads that do not need immediate execution.

## Overview

The queue system is built into the base `Agent` class. Tasks are stored in the [Lifecycle job queue](https://developers.cloudflare.com/agents/runtime/lifecycle/job-queue/) in SQLite and processed automatically in FIFO (First In, First Out) order.

## `QueueItem` type

```ts
type QueueItem<T> = {
	id: string; // Unique identifier for the queued task
	payload: T; // Data to pass to the callback function
	callback: keyof Agent; // Name of the method to call
	created_at: number; // Timestamp when the task was created
	retry?: RetryOptions; // Retry options for this task
};
```

## Core methods

### `queue()`

Adds a task to the queue for future execution.

```ts
async queue<T>(
  callback: keyof this,
  payload: T,
  options?: { retry?: RetryOptions }
): Promise<string>
```

**Parameters:**

- `callback` - The name of the method to call when processing the task
- `payload` - Data to pass to the callback method
- `options` - Optional configuration:
  - `retry` - Retry options for the callback execution. If the callback throws, it is retried with exponential backoff. Refer to [Retries](https://developers.cloudflare.com/agents/agent-class/retries/) for details on `RetryOptions`

**Returns:** The unique ID of the queued task

**Example:**

```js
class MyAgent extends Agent {
	async processEmail(data) {
		// Process the email
		console.log(`Processing email: ${data.subject}`);
	}

	async onMessage(message) {
		// Queue an email processing task
		const taskId = await this.queue("processEmail", {
			email: "user@example.com",
			subject: "Welcome!",
		});

		console.log(`Queued task with ID: ${taskId}`);
	}
}
```

```ts
class MyAgent extends Agent {
	async processEmail(data: { email: string; subject: string }) {
		// Process the email
		console.log(`Processing email: ${data.subject}`);
	}

	async onMessage(message: string) {
		// Queue an email processing task
		const taskId = await this.queue("processEmail", {
			email: "user@example.com",
			subject: "Welcome!",
		});

		console.log(`Queued task with ID: ${taskId}`);
	}
}
```

### `dequeue()`

Removes a specific task from the queue by ID. This method is synchronous.

```ts
dequeue(id: string): void
```

**Parameters:**

- `id` - The ID of the task to remove

**Example:**

```js
// Remove a specific task
agent.dequeue("abc123def");
```

```ts
// Remove a specific task
agent.dequeue("abc123def");
```

### `dequeueAll()`

Removes all tasks from the queue. This method is synchronous.

```ts
dequeueAll(): void
```

**Example:**

```js
// Clear the entire queue
agent.dequeueAll();
```

```ts
// Clear the entire queue
agent.dequeueAll();
```

### `dequeueAllByCallback()`

Removes all tasks that match a specific callback method. This method is synchronous.

```ts
dequeueAllByCallback(callback: string): void
```

**Parameters:**

- `callback` - Name of the callback method

**Example:**

```js
// Remove all email processing tasks
agent.dequeueAllByCallback("processEmail");
```

```ts
// Remove all email processing tasks
agent.dequeueAllByCallback("processEmail");
```

### `getQueue()`

Retrieves a specific queued task by ID. This method is asynchronous.

```ts
async getQueue<T>(id: string): Promise<QueueItem<T> | undefined>
```

**Parameters:**

- `id` - The ID of the task to retrieve

**Returns:** A `Promise` that resolves to the `QueueItem` with parsed payload, or `undefined` if not found

The payload is automatically parsed from JSON before being returned. Always `await` the call before checking for absence — testing an unawaited `Promise` in `if (task)` always evaluates to truthy, even when no task exists.

**Example:**

```js
const task = await agent.getQueue("abc123def");
if (task) {
	console.log(`Task callback: ${task.callback}`);
	console.log(`Task payload:`, task.payload);
}
```

```ts
const task = await agent.getQueue("abc123def");
if (task) {
	console.log(`Task callback: ${task.callback}`);
	console.log(`Task payload:`, task.payload);
}
```

### `getQueues()`

Retrieves all queued tasks that match a specific key-value pair in their payload. This method is asynchronous.

```ts
async getQueues<T>(key: string, value: string): Promise<QueueItem<T>[]>
```

**Parameters:**

- `key` - The key to filter by in the payload
- `value` - The value to match

**Returns:** A `Promise` that resolves to an array of matching `QueueItem` objects

This method fetches all queue items and filters them in memory by parsing each payload and checking if the specified key matches the value.

**Example:**

```js
// Find all tasks for a specific user
const userTasks = await agent.getQueues("userId", "12345");
```

```ts
// Find all tasks for a specific user
const userTasks = await agent.getQueues("userId", "12345");
```

## How queue processing works

1. **Validation**: When calling `queue()`, the method validates that the callback exists as a function on the agent.
2. **Automatic processing**: After queuing, the system automatically attempts to flush the queue.
3. **FIFO order**: Tasks are processed in the order they were created ( `created_at` timestamp).
4. **Agent instance context**: Each queued callback runs in the Agent instance's context ( `this` and [`getCurrentAgent()`](https://developers.cloudflare.com/agents/runtime/lifecycle/get-current-agent/) expose the `agent` instance), but it does not retain the originating `request`, `connection`, or `email` (those fields are `undefined`). Pass any serializable identifiers or job inputs you need in the task `payload` or store them in durable state.
5. **Automatic dequeue**: Successfully executed tasks are automatically removed from the queue.
6. **Error handling**: If a callback method does not exist at execution time, an error is logged and the task is skipped.
7. **Persistence**: Tasks are stored in the [Lifecycle job queue](https://developers.cloudflare.com/agents/runtime/lifecycle/job-queue/) in SQLite and survive agent restarts. Use the SDK queue methods to inspect or clean up tasks rather than querying internal tables directly.

## Queue callback methods

When defining callback methods for queued tasks, they must follow this signature:

```ts
async callbackMethod(payload: unknown, queueItem: QueueItem): Promise<void>
```

**Example:**

```js
class MyAgent extends Agent {
	async sendNotification(payload, queueItem) {
		console.log(`Processing task ${queueItem.id}`);
		console.log(
			`Sending notification to user ${payload.userId}: ${payload.message}`,
		);

		// Your notification logic here
		await this.notificationService.send(payload.userId, payload.message);
	}

	async onUserSignup(userData) {
		// Queue a welcome notification
		await this.queue("sendNotification", {
			userId: userData.id,
			message: "Welcome to our platform!",
		});
	}
}
```

```ts
class MyAgent extends Agent {
	async sendNotification(
		payload: { userId: string; message: string },
		queueItem: QueueItem<{ userId: string; message: string }>,
	) {
		console.log(`Processing task ${queueItem.id}`);
		console.log(
			`Sending notification to user ${payload.userId}: ${payload.message}`,
		);

		// Your notification logic here
		await this.notificationService.send(payload.userId, payload.message);
	}

	async onUserSignup(userData: any) {
		// Queue a welcome notification
		await this.queue("sendNotification", {
			userId: userData.id,
			message: "Welcome to our platform!",
		});
	}
}
```

## Use cases

### Background processing

```js
class DataProcessor extends Agent {
	async processLargeDataset(data) {
		const results = await this.heavyComputation(data.datasetId);
		await this.notifyUser(data.userId, results);
	}

	async onDataUpload(uploadData) {
		// Queue the processing instead of doing it synchronously
		await this.queue("processLargeDataset", {
			datasetId: uploadData.id,
			userId: uploadData.userId,
		});

		return { message: "Data upload received, processing started" };
	}
}
```

```ts
class DataProcessor extends Agent {
	async processLargeDataset(data: { datasetId: string; userId: string }) {
		const results = await this.heavyComputation(data.datasetId);
		await this.notifyUser(data.userId, results);
	}

	async onDataUpload(uploadData: any) {
		// Queue the processing instead of doing it synchronously
		await this.queue("processLargeDataset", {
			datasetId: uploadData.id,
			userId: uploadData.userId,
		});

		return { message: "Data upload received, processing started" };
	}
}
```

### Batch operations

```js
class BatchProcessor extends Agent {
	async processBatch(data) {
		for (const item of data.items) {
			await this.processItem(item);
		}
		console.log(`Completed batch ${data.batchId}`);
	}

	async onLargeRequest(items) {
		// Split large requests into smaller batches
		const batchSize = 10;
		for (let i = 0; i < items.length; i += batchSize) {
			const batch = items.slice(i, i + batchSize);
			await this.queue("processBatch", {
				items: batch,
				batchId: `batch-${i / batchSize + 1}`,
			});
		}
	}
}
```

```ts
class BatchProcessor extends Agent {
	async processBatch(data: { items: any[]; batchId: string }) {
		for (const item of data.items) {
			await this.processItem(item);
		}
		console.log(`Completed batch ${data.batchId}`);
	}

	async onLargeRequest(items: any[]) {
		// Split large requests into smaller batches
		const batchSize = 10;
		for (let i = 0; i < items.length; i += batchSize) {
			const batch = items.slice(i, i + batchSize);
			await this.queue("processBatch", {
				items: batch,
				batchId: `batch-${i / batchSize + 1}`,
			});
		}
	}
}
```

## Error handling

Use the built-in `retry` option instead of manual re-queue logic. When a callback throws, the task is automatically retried with exponential backoff:

```js
class RobustAgent extends Agent {
	async reliableTask(payload, queueItem) {
		console.log(`Processing task ${queueItem.id}`);
		const response = await fetch(payload.url);
		if (!response.ok) {
			throw new Error(`Request failed: ${response.status}`);
		}
	}

	async onMessage(connection, message) {
		await this.queue(
			"reliableTask",
			{ url: "https://api.example.com/data" },
			{
				retry: {
					maxAttempts: 5,
					baseDelayMs: 500,
					maxDelayMs: 10_000,
				},
			},
		);
	}
}
```

```ts
class RobustAgent extends Agent {
	async reliableTask(payload: { url: string }, queueItem: QueueItem) {
		console.log(`Processing task ${queueItem.id}`);
		const response = await fetch(payload.url);
		if (!response.ok) {
			throw new Error(`Request failed: ${response.status}`);
		}
	}

	async onMessage(connection: Connection, message: WSMessage) {
		await this.queue(
			"reliableTask",
			{ url: "https://api.example.com/data" },
			{
				retry: {
					maxAttempts: 5,
					baseDelayMs: 500,
					maxDelayMs: 10_000,
				},
			},
		);
	}
}
```

If no `retry` option is provided, the class-level defaults from `static options.retry` are used (3 attempts, 100ms base delay, 3s max delay). Refer to [Retries](https://developers.cloudflare.com/agents/agent-class/retries/) for full details.

## Best practices

1. **Keep payloads small**: Payloads are JSON-serialized and stored in the database.
2. **Idempotent operations**: Design callback methods to be safe to retry.
3. **Error handling**: Include proper error handling in callback methods.
4. **Monitoring**: Use logging to track queue processing.
5. **Cleanup**: Regularly clean up completed or failed tasks if needed.

## Integration with other features

The queue system works with other Agent SDK features:

- **State management**: Access agent state within queued callbacks.
- **Scheduling**: Combine with [`schedule()`](https://developers.cloudflare.com/agents/agent-class/schedule-tasks/) for time-based queue processing.
- **Context**: Queued callbacks run with access to the Agent instance ( `this` and `getCurrentAgent().agent`), not the originating `request`, `connection`, or `email`. Include needed serializable identifiers or inputs in the task `payload` or store them in durable state.
- **Database**: Uses the same database as other agent data.

## Limitations

- Tasks are processed sequentially, not in parallel.
- No priority system (FIFO only).
- Queue processing happens during agent execution, not as separate background jobs.

## Queue vs Schedule

Use **queue** when you want tasks to execute as soon as possible in order. Use [**schedule**](https://developers.cloudflare.com/agents/agent-class/schedule-tasks/) when you need tasks to run at specific times or on a recurring basis. Both are backed by the shared [Lifecycle job queue](https://developers.cloudflare.com/agents/runtime/lifecycle/job-queue/) in SQLite (legacy `cf_agents_queues` and `cf_agents_schedules` tables are migrated automatically). Use the SDK queue and schedule APIs for inspection and cleanup instead of querying private internal tables.

| Feature | Queue | Schedule |
| --- | --- | --- |
| Execution timing | Immediate (FIFO) | Specific time, delay, interval, or cron |
| Use case | Background processing | Delayed or recurring tasks |
| Storage | Shared [Lifecycle job queue](https://developers.cloudflare.com/agents/runtime/lifecycle/job-queue/) | Shared [Lifecycle job queue](https://developers.cloudflare.com/agents/runtime/lifecycle/job-queue/) |

## Next steps

### [Agents API](https://developers.cloudflare.com/agents/agent-class/)

Complete API reference for the Agents SDK.

### [Schedule tasks](https://developers.cloudflare.com/agents/agent-class/schedule-tasks/)

Time-based execution with cron and delays.

### [Run Workflows](https://developers.cloudflare.com/agents/agent-class/run-workflows/)

Durable multi-step background processing.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/agents/agent-class/queue-tasks/#page","headline":"Queue tasks","description":"Add background tasks to a built-in FIFO queue for asynchronous processing within Cloudflare Agents.","url":"https://developers.cloudflare.com/agents/agent-class/queue-tasks/","inLanguage":"en","image":"https://developers.cloudflare.com/agents/agent-class/queue-tasks/og.png?v=63ff62770e95a3dd","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
