---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Gemini 4 Neon is a Gemini 4 model from Google for reasoning, coding and agentic work.
title: Gemini 4 Neon
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Google logo](https://examples.aig.cloudflare.com/provider-icons/google/brand-475df4ceb2e4354e.svg)![Google logo](https://examples.aig.cloudflare.com/provider-icons/google/brand-dark-553c4f8d640e5a3c.svg)

# Gemini 4 Neon

Text Generation • Google

Model ID

`google/gemini-4-neon` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party
- Zero data retention

Gemini 4 Neon is a Gemini 4 model from Google for reasoning, coding and agentic work.

| Model Info | |
| --- | --- |
| Context Window [↗](https://developers.cloudflare.com/workers-ai/platform/glossary/) | 1,048,576 tokens |
| Terms and License | [link ↗](https://ai.google.dev/gemini-api/terms) |
| More information | [link ↗](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/4-neon) |
| Zero data retention | Yes |
| Request formats | Chat Completions |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Input | Cached input | Output |
| --- | --- | --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/google/brand-475df4ceb2e4354e.svg)![](https://examples.aig.cloudflare.com/provider-icons/google/brand-dark-553c4f8d640e5a3c.svg) [Google ↗](https://ai.google/) | `google-vertex-ai` | $3.00 | $0.15 | $15.00 |

Token prices are in USD per 1M tokens.

## Usage

```ts
const response = await env.AI.run(
  'google/gemini-4-neon',
  {
    systemInstruction: {
      parts: [{ text: 'You are a senior TypeScript engineer. Be precise and concise.' }],
    },
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: "Users report some jobs run twice. Find the root cause in 3 bullets, give a fixed version of processJob, and write one vitest test that fails on the old code and passes on the fix.\n\n```ts\ntype Job = { id: string; status: 'queued' | 'running' | 'done'; attempts: number }\n\nconst jobs = new Map<string, Job>()\n\nexport async function processJob(id: string, run: (job: Job) => Promise<void>) {\n  const job = jobs.get(id)\n  if (!job || job.status === 'done') return\n  if (job.status === 'running') return\n  await loadContext(job) // network call, ~50ms\n  job.status = 'running'\n  job.attempts++\n  try {\n    await run(job)\n    job.status = 'done'\n  } catch {\n    job.status = 'queued'\n    setTimeout(() => processJob(id, run), 100) // retry\n  }\n}\n\n// The scheduler also polls every 25ms and calls processJob for every queued job.\nasync function loadContext(_job: Job) {\n  await new Promise((r) => setTimeout(r, 50))\n}\n```",
          },
        ],
      },
    ],
    generationConfig: { thinkingConfig: { thinkingLevel: 'xhigh' } },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/gemini-4-neon",
  "input": {
    "systemInstruction": {
      "parts": [
        {
          "text": "You are a senior TypeScript engineer. Be precise and concise."
        }
      ]
    },
    "contents": [
      {
        "role": "user",
        "parts": [
          {
            "text": "Users report some jobs run twice. Find the root cause in 3 bullets, give a fixed version of processJob, and write one vitest test that fails on the old code and passes on the fix.\n\n```ts\ntype Job = { id: string; status: '\''queued'\'' | '\''running'\'' | '\''done'\''; attempts: number }\n\nconst jobs = new Map<string, Job>()\n\nexport async function processJob(id: string, run: (job: Job) => Promise<void>) {\n  const job = jobs.get(id)\n  if (!job || job.status === '\''done'\'') return\n  if (job.status === '\''running'\'') return\n  await loadContext(job) // network call, ~50ms\n  job.status = '\''running'\''\n  job.attempts++\n  try {\n    await run(job)\n    job.status = '\''done'\''\n  } catch {\n    job.status = '\''queued'\''\n    setTimeout(() => processJob(id, run), 100) // retry\n  }\n}\n\n// The scheduler also polls every 25ms and calls processJob for every queued job.\nasync function loadContext(_job: Job) {\n  await new Promise((r) => setTimeout(r, 50))\n}\n```"
          }
        ]
      }
    ],
    "generationConfig": {
      "thinkingConfig": {
        "thinkingLevel": "xhigh"
      }
    }
  }
}'
```

````
### Root Cause

- **TOCTOU race across `await`:** `processJob` checks `job.status` before `await loadContext(job)` (~50ms), but only sets `job.status = 'running'` *after* it resolves.
- **Overlapping scheduler polls:** While `loadContext` is in flight, `job.status` stays `'queued'`, so the next 25ms poll passes the guard and starts a second execution.
- **No re-check after `await`:** When the second `loadContext` resolves, it unconditionally overwrites `job.status = 'running'`, increments `attempts`, and invokes `run(job)` again—either concurrently or after the job is already `'done'`.

### Fixed `processJob`

```ts
export async function processJob(id: string, run: (job: Job) => Promise<void>) {
  const job = jobs.get(id)
  if (!job || job.status !== 'queued') return

  job.status = 'running' // claim synchronously before any await
  job.attempts++
  try {
    await loadContext(job)
    await run(job)
    job.status = 'done'
  } catch {
    job.status = 'queued'
    setTimeout(() => void processJob(id, run), 100) // retry
  }
}
```

Moving `loadContext` inside `try` also ensures a failed context load resets `status` to `'queued'` instead of stranding the job in `'running'`.

### Vitest Test

```ts
import { expect, it, vi } from 'vitest'
import { jobs, processJob } from './jobs' // assumes `jobs` is exported

it('runs a queued job only once across overlapping polls', async () => {
  vi.useFakeTimers()
  jobs.set('1', { id: '1', status: 'queued', attempts: 0 })
  const run = vi.fn(async () => {})

  try {
    // Two scheduler polls 25ms apart while loadContext takes 50ms
    const first = processJob('1', run)
    await vi.advanceTimersByTimeAsync(25)
    const second = processJob('1', run)

    await vi.advanceTimersByTimeAsync(50)
    await Promise.all([first, second])

    expect(run).toHaveBeenCalledTimes(1)
    expect(jobs.get('1')).toMatchObject({ status: 'done', attempts: 1 })
  } finally {
    jobs.clear()
    vi.useRealTimers()
  }
})
```
````

```json
{
  "candidates": [
    {
      "content": {
        "role": "model",
        "parts": [
          {
            "text": "### Root Cause\n\n- **TOCTOU race across `await`:** `processJob` checks `job.status` before `await loadContext(job)` (~50ms), but only sets `job.status = 'running'` *after* it resolves.\n- **Overlapping scheduler polls:** While `loadContext` is in flight, `job.status` stays `'queued'`, so the next 25ms poll passes the guard and starts a second execution.\n- **No re-check after `await`:** When the second `loadContext` resolves, it unconditionally overwrites `job.status = 'running'`, increments `attempts`, and invokes `run(job)` again—either concurrently or after the job is already `'done'`.\n\n### Fixed `processJob`\n\n```ts\nexport async function processJob(id: string, run: (job: Job) => Promise<void>) {\n  const job = jobs.get(id)\n  if (!job || job.status !== 'queued') return\n\n  job.status = 'running' // claim synchronously before any await\n  job.attempts++\n  try {\n    await loadContext(job)\n    await run(job)\n    job.status = 'done'\n  } catch {\n    job.status = 'queued'\n    setTimeout(() => void processJob(id, run), 100) // retry\n  }\n}\n```\n\nMoving `loadContext` inside `try` also ensures a failed context load resets `status` to `'queued'` instead of stranding the job in `'running'`.\n\n### Vitest Test\n\n```ts\nimport { expect, it, vi } from 'vitest'\nimport { jobs, processJob } from './jobs' // assumes `jobs` is exported\n\nit('runs a queued job only once across overlapping polls', async () => {\n  vi.useFakeTimers()\n  jobs.set('1', { id: '1', status: 'queued', attempts: 0 })\n  const run = vi.fn(async () => {})\n\n  try {\n    // Two scheduler polls 25ms apart while loadContext takes 50ms\n    const first = processJob('1', run)\n    await vi.advanceTimersByTimeAsync(25)\n    const second = processJob('1', run)\n\n    await vi.advanceTimersByTimeAsync(50)\n    await Promise.all([first, second])\n\n    expect(run).toHaveBeenCalledTimes(1)\n    expect(jobs.get('1')).toMatchObject({ status: 'done', attempts: 1 })\n  } finally {\n    jobs.clear()\n    vi.useRealTimers()\n  }\n})\n```",
            "thoughtSignature": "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
... response truncated ...
```

## Examples

<details>

<summary>**Constraint scheduling as JSON** — Default thinking (high) on a multi-constraint planning problem, returned as strict JSON.</summary>



```ts
const response = await env.AI.run(
  'google/gemini-4-neon',
  {
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: 'Schedule 30-minute 1:1s between Maya (CST) and each of: Ana (PT), Ben (PT), Chloé (CET), Dieter (CET), Eli (CST) on Thursday.\nRules:\n- Maya is free 09:00-15:00 CST.\n- CET people only meet 08:00-17:00 their local time.\n- PT people only meet after 08:00 their local time.\n- Ana and Ben must not be scheduled back to back.\n- Rooms: Austin (video), Lisbon (video), Oak (no video). Anyone outside CST needs a video room.\n- No two meetings overlap.\nReturn only JSON: {"meetings":[{"person":string,"start_cst":"HH:MM","room":string,"reason":string}]}, sorted by start time, with a one-line reason per meeting.',
          },
        ],
      },
    ],
    generationConfig: {
      responseMimeType: 'application/json',
      thinkingConfig: { thinkingLevel: 'high' },
    },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/gemini-4-neon",
  "input": {
    "contents": [
      {
        "role": "user",
        "parts": [
          {
            "text": "Schedule 30-minute 1:1s between Maya (CST) and each of: Ana (PT), Ben (PT), Chloé (CET), Dieter (CET), Eli (CST) on Thursday.\nRules:\n- Maya is free 09:00-15:00 CST.\n- CET people only meet 08:00-17:00 their local time.\n- PT people only meet after 08:00 their local time.\n- Ana and Ben must not be scheduled back to back.\n- Rooms: Austin (video), Lisbon (video), Oak (no video). Anyone outside CST needs a video room.\n- No two meetings overlap.\nReturn only JSON: {\"meetings\":[{\"person\":string,\"start_cst\":\"HH:MM\",\"room\":string,\"reason\":string}]}, sorted by start time, with a one-line reason per meeting."
          }
        ]
      }
    ],
    "generationConfig": {
      "responseMimeType": "application/json",
      "thinkingConfig": {
        "thinkingLevel": "high"
      }
    }
  }
}'
```

```
{"meetings":[{"person":"Chloé","start_cst":"09:00","room":"Lisbon","reason":"Fits Maya's 09:00-15:00 CST availability and Chloé's 16:00-16:30 CET window with required video."},{"person":"Dieter","start_cst":"09:30","room":"Austin","reason":"Fits Maya's availability and Dieter's final 16:30-17:00 CET slot with required video."},{"person":"Ana","start_cst":"10:30","room":"Lisbon","reason":"Starts at 08:30 PT (after 08:00 PT) in a video room and avoids being back-to-back with Ben."},{"person":"Eli","start_cst":"11:00","room":"Oak","reason":"Local CST meeting using the non-video room while separating Ana's and Ben's meetings."},{"person":"Ben","start_cst":"11:30","room":"Austin","reason":"Starts at 09:30 PT (after 08:00 PT) in a video room and is not back-to-back with Ana."}]}
```

```json
{
  "candidates": [
    {
      "content": {
        "role": "model",
        "parts": [
          {
            "text": "{\"meetings\":[{\"person\":\"Chloé\",\"start_cst\":\"09:00\",\"room\":\"Lisbon\",\"reason\":\"Fits Maya's 09:00-15:00 CST availability and Chloé's 16:00-16:30 CET window with required video.\"},{\"person\":\"Dieter\",\"start_cst\":\"09:30\",\"room\":\"Austin\",\"reason\":\"Fits Maya's availability and Dieter's final 16:30-17:00 CET slot with required video.\"},{\"person\":\"Ana\",\"start_cst\":\"10:30\",\"room\":\"Lisbon\",\"reason\":\"Starts at 08:30 PT (after 08:00 PT) in a video room and avoids being back-to-back with Ben.\"},{\"person\":\"Eli\",\"start_cst\":\"11:00\",\"room\":\"Oak\",\"reason\":\"Local CST meeting using the non-video room while separating Ana's and Ben's meetings.\"},{\"person\":\"Ben\",\"start_cst\":\"11:30\",\"room\":\"Austin\",\"reason\":\"Starts at 09:30 PT (after 08:00 PT) in a video room and is not back-to-back with Ana.\"}]}",
            "thoughtSignature": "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
... response truncated ...
```

</details>

<details>

<summary>**Multi-turn secure code review** — Multi-turn review (thinkingLevel medium): spot a SQL injection, then rewrite it safely without changing the API.</summary>



```ts
const response = await env.AI.run(
  'google/gemini-4-neon',
  {
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: "Review this Express handler. What's wrong with it?\n\n```js\napp.get('/users', async (req, res) => {\n  const { name, sort } = req.query\n  const rows = await db.query(\n    \"SELECT id, name, email FROM users WHERE name LIKE '%\" + name + \"%' ORDER BY \" + sort\n  )\n  res.json({ users: rows })\n})\n```",
          },
        ],
      },
      {
        role: 'model',
        parts: [
          {
            text: "Two problems: `name` and `sort` go straight into the SQL string, so both are injectable (`sort` can't even be parameterized as-is), and a missing `name` produces `%undefined%`.",
          },
        ],
      },
      {
        role: 'user',
        parts: [
          {
            text: 'Rewrite it safely and keep exactly the same response shape. Allow sorting only by name or email.',
          },
        ],
      },
    ],
    generationConfig: { thinkingConfig: { thinkingLevel: 'medium' } },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/gemini-4-neon",
  "input": {
    "contents": [
      {
        "role": "user",
        "parts": [
          {
            "text": "Review this Express handler. What'\''s wrong with it?\n\n```js\napp.get('\''/users'\'', async (req, res) => {\n  const { name, sort } = req.query\n  const rows = await db.query(\n    \"SELECT id, name, email FROM users WHERE name LIKE '\''%\" + name + \"%'\'' ORDER BY \" + sort\n  )\n  res.json({ users: rows })\n})\n```"
          }
        ]
      },
      {
        "role": "model",
        "parts": [
          {
            "text": "Two problems: `name` and `sort` go straight into the SQL string, so both are injectable (`sort` can'\''t even be parameterized as-is), and a missing `name` produces `%undefined%`."
          }
        ]
      },
      {
        "role": "user",
        "parts": [
          {
            "text": "Rewrite it safely and keep exactly the same response shape. Allow sorting only by name or email."
          }
        ]
      }
    ],
    "generationConfig": {
      "thinkingConfig": {
        "thinkingLevel": "medium"
      }
    }
  }
}'
```

````
```js
const SORT_COLUMNS = new Map([
  ['name', 'name'],
  ['email', 'email'],
])

app.get('/users', async (req, res, next) => {
  try {
    const name = typeof req.query.name === 'string' ? req.query.name : ''
    const sortColumn = SORT_COLUMNS.get(req.query.sort) ?? 'name'

    const rows = await db.query(
      `SELECT id, name, email FROM users WHERE name LIKE ? ORDER BY ${sortColumn}`,
      [`%${name}%`]
    )

    res.json({ users: rows })
  } catch (err) {
    next(err)
  }
})
```

Key changes:
- **Parameterized `name`**: Passed as a bound parameter (`?`, or `$1` if you're using `pg`) and guarded against missing or non-string query values (e.g. `?name[]=a`).
- **Allowlisted `sort`**: Looked up in a `Map` (avoiding prototype-property pitfalls like `?sort=toString`) and defaulted to `'name'` so user input never enters the SQL string.
- **Error handling**: Wrapped in `try/catch` with `next(err)` so rejected promises don't go unhandled in Express 4.
````

```json
{
  "candidates": [
    {
      "content": {
        "role": "model",
        "parts": [
          {
            "text": "```js\nconst SORT_COLUMNS = new Map([\n  ['name', 'name'],\n  ['email', 'email'],\n])\n\napp.get('/users', async (req, res, next) => {\n  try {\n    const name = typeof req.query.name === 'string' ? req.query.name : ''\n    const sortColumn = SORT_COLUMNS.get(req.query.sort) ?? 'name'\n\n    const rows = await db.query(\n      `SELECT id, name, email FROM users WHERE name LIKE ? ORDER BY ${sortColumn}`,\n      [`%${name}%`]\n    )\n\n    res.json({ users: rows })\n  } catch (err) {\n    next(err)\n  }\n})\n```\n\nKey changes:\n- **Parameterized `name`**: Passed as a bound parameter (`?`, or `$1` if you're using `pg`) and guarded against missing or non-string query values (e.g. `?name[]=a`).\n- **Allowlisted `sort`**: Looked up in a `Map` (avoiding prototype-property pitfalls like `?sort=toString`) and defaulted to `'name'` so user input never enters the SQL string.\n- **Error handling**: Wrapped in `try/catch` with `next(err)` so rejected promises don't go unhandled in Express 4.",
            "thoughtSignature": "AY89a1+QX461FVEHsB63W6PXIS4DwggrAhgdCbZrdju4/XaAgaik2SjnXaKUzsLl20Dq4jifkCwIE9OYoknRixRvJ/aYHHTA688W0HoF0AhVN/HQrSVvMg0JFpUImN9eGTJWqTDtJVu8OcrnOLC2FP7IB/4kIwwMC+TDgMhXZu+X6Gf7O2/aKzV1SNVEJCwW68UeDtP5wp82tCLPLhYuM2FLOgJ28ui7h2RjRQq0sGhNqx23bKaVxTIr3VbQtlm8MrPcajUi+3+lbfMHQroKQuaowGrecD1znELvSBPWfZW+J7UlKoPxhNWA+eU3OsYeCQRV9icBd8uVwezzroB9COCNHBjkOWSilmKjch0B3oD9tJ/0WJI53eGTCbFA3HumwgEZzBsg+Aqc33CusyeqtvH+IfyaIXEDTH3GjppgJO4JQM5zqpehMqMIswm8Df0eqWf9+Lb5kayxeVfQtMo+rH85qTW8WUWsbgPAlH+r3w6m9kALNXYKwpZagRxH7AcA5a0zNtHNwlnB6d7o0g0prIapNzf9UKXEXq/BfJOC19hRevblhseNFfIMO1ToO0yBSr2OHjOWfzRtYpap+N6bN61lwUdN8OiiZnVRrWyKTM39hMUBTcZI1srzOWEHbndrTpamrPPahYyJNDY7kMzAlzK7s7bI8wuaVPtbjbAmZmrPt9rQkfV6UMoAdLY19lwV2/BKE0thAb/+xnS4nOUvjx8IicGEFyqPRwgM1SVdER7fV5uPm/3RTsbwcNp/jk9JOf1rBajU+Lpdu/b4NN3UhWDJkfXFB6ESZozGgp0SMENsHHYkYCmeYARBuFpnIZ/68hMEPlQgU7yxYiePX43yM/algNueODSTOfemED4n+tVqqusSlbl5DegdG5KRnKJmTdeCBsEtKWSoH3JLX3/R/QkpwukGE2Q3sAEbVaQAM63l6TMyLhgddcexITPoTM22VOEx+7ni3lS/BZ8l01JryxhC30zpwRmetYLwhWG7YZmpKmXkt7/lbCeYtpyWQ9ruLhpTGTC+AmcQcnCR01LasnucsI/28iFdQMn1RSFxYJhodfsvdf5nOjrBzLqehf76Rvrni+0SxPnl6EdKwZSwmKPHp1bDd2sgKxSrO41mqszV1zQvRBSKqCSdVNMJyR5FdSZNDCPCsXEjmHIfE72nWpwefXtYfK+higJNOoWP6m2a6cHNxpDeeJvIAD5y91chObGVY/cwO/JqxaGjlH8tdF3KGcSrKlcecQzrjgGWYA8eO4ewYyo3it58BTZR7w/AofcfO34tPhYilDRmiE328GSd6PCkQmMSYDzEsbn8EBtnfGa1QeQavVnp/PaKGqDdqYFx5yoLL3/4bACKqaWYf3feXCyz8Hf9iFHGSAXx1h6GTsxZm6hMecQesRT+V1gnjsCfWo2WhpfCFoQKM959vFAnkwzetBk25YJt22zJOP0XAEMYysZvbbtTR7pwkoucXhW7b9ULev54rDQSNdTZanALGxYYpW1kq/+0OeZOt2+bmsuTH8t52wkM71QZcklUHrgu/t9phrro8cG0JkAwuSx9ABaA/TdqVE0eGRNxcG+naOAKIjjgUGRcAIieGALru1L3K1TUHEF5tsO8Z57t3JVKhQQGaqzmleykppnH3ZOFz8MDvnFvT/Adi03sN7E9Y95uCm5D7+IbhoTcik73j2U3RtZ15a2E7+t543h3bgyhM+lC1DnF93yYDrzfp3vl+rfJJaChdlO6OQNXRwU0mCM7WQityyq8FwwnM6BwVHWc/BpeRVbfGTU+Z9GgdgQW/qq9Qz0PgorJf98oI87zxe+10ZzCKGgJdueqVjI5OQuXpfodhts4b20AJTsu2P0glMyiKMeOu2kjzw+Hb7AF8CUPXQdbQNyxbg5oXAjWgzYqq4ws5tz0cc64SMK/Bnre5iKZgQ7zsrQaEGiGJEyxuO5pm8o6BT6z/5koWdGoG7K7gQm5GaWjggjSWxXEGL9ruiL/PeWrG0QP+bSqoWbT4U/BdUc2JxznfO/itu69vZ748WqwD41U8gn1oOOviaFHHFqpgd6bJHQhvLRss6Cb/MVr7DLhQmZnZTnbm5LpQn633U37L71M3D0TYLBeilZXgXVtQ4TmSXNVS+CS/VfQNMUjyjAe0v4BLL6sjnC2NKvSGdLUnGB233ga+Jq7mrac+aCQXuJQfvo7s17Lk14iUOZcN6QRpuPZ24DPGe+uRsowsgvMNlBHJban2+bWLvdqH5Tmr8ptQyptP2Yl+vfRYtd1kZAkS9KxOmutg+yM6BW+oY4HjNjbcGnD+EBKe1o79qU5k21qaTxiz+hoH/stZnO3GfvdHFULYOLNM+4ffkE1S2K+fOJI4erc6l+ZgKNI3nP/9ZaMxJz0sCBBCho5xyYtj86ALGRg9nlhhiCYHFa16RCxthehcFkKrpepyhB5iSVOihK8Ks+ATQTVAjXEC22AkvPzGy8HeSTVCDLV3ljdjZqb3hfP8bMiAqsA2JJteLgfj67/yF4tkGdUMA8CK8Y8K1ncOAygZ/ns6IKA7IDdoaelOU4pJX/jTzPEwCJrOFcpvGvbw8ntKIP/YPioL482glBMD3TgIc75Ul3I8x7nvv7CIByPqZcdrVgjkOp7Zoh6LfvCNKycVt23oxpF/1RKcw2dsK5KViOhy2iBKOWRaB0yFJ+sp36SHAXQFm0HecnbmxF/TIV58kInYR0pt+/jdEiB2MXx+KNNaCPhg3u4xeFwX71A5kythJjDhmN5SbupeJSpWKjHZd/73d7dwkF3uaoSrkth+gwHcYmQTMXLZlfAwaW2/lCH55K/O8c9xdEGGEvIYNfEhySzrMoHEYo4J9V3RGckv1Zy20I4Oet63exCsR0t8s6nLbWsC/60lZgdLJbRL85TZQO6O0wAe9Mb4COcwZWItu5z91TW+0ww9tq6egMyqAZ6J8ww3wWDd+5Wrf/5QeRVyhbzR/yuLUNfvbnPtfrKj818TU1037KF0xfGOXt58K5fuoLm3RH2JwDmUxDCTF2hhsNgwJi2s3G5Rxlmxpjv12rPIXsQh5boRcYIZEhlzaTJN19tXRP+f9sQBWvgW3PsuHfEdvWYJRH6jfNHEtyAxxrWYzRndCygQZK6XcNHsA1RsisJvuajYruqyXpIbSiCB+blgbXrTck1sTGwNNtCOTQ4z35SJEmpgR0elKZwD4VWChWjIHOD6ZX1mNkhZU/slsufLQR2TQE0pj28ZYAsOiPCh7ANleoVIHW+VRmwcKptJj06h17CMepNNiOb4Nd8tOL4suGFqE3FrbRzsxC+WwG7bgCUbosai6ZFukuyklRPPAKj7Qi5jaFNXc7RqttD6G9yXofhvBFp9//7uF+QVCzwmqg6TilVg6pbNOJaLSdrRVrnwBPv3Lftej7IgjrVA9D8F8WF4/BS4spb+EIMz9IrDfnh30waT2rPStUxY1w0Z5AGRGO/1/zxPFanQBf5P8i+DdD6yUhE3wXsi0vZjSpvt0qojySNnbt62SgxT64hgD3TTroAw7hHizj4taT3qPtxJZJ26YJSG1YoquGmjADHfXYW4oyc4TaYOIU8XkR3v7kQdfW9J1yo3BFrJDq2fp0TG8FSa4CZu9pZmAUTG5s5qHkK6gbOUdPPwCqdbTxzYhPncXWt4GlYp427tAgizQ62g6+8yHqc27uWyu/zn9FnRcdvg5cWFQwam+AxUIY58SmGoF5To4DTLLBlD4j5Iv1BVmBqs9oWl+teCS2v80tUohaXEVgtKWrMJArX2ouImexn6OolC5zEpkGiMJUTm0YnVPARYB4kuEu/kNiED9bZenKP7Z2YnTzjvnUZVMgDWGxWehoY7h34IB1Q4sjapenIWjNKu0R4/cG/OtVfW2PH7VMQxBxdHlgrNOGBCpccWnkCNEUZbMTqmtrNNZ4pMtguegbZXBdWjKoOs3bYyzSWfGfplUD+bJy6qnYs2UaJU0SqR7EYrqsBhKPRjQkIRPP6eml1RRIYKFNIPWeAiOXemLaKo1HTwOSOhtJ2Aly2TxYoG/lI7Z1On6Ec1O9WEBNorJW5Ty+Ym0Oo3i9ryu85JF9oAMkc0FS5gFnopebTyx9GuUjer1yaODBOAXqXHQotB3fQ2yjYizes5ArrbbOTtRQkEBhPTJGu/58aWkZ/M5frQ2KZ7XtamjmB0Nm9Wa5oBJqTddCjIgr2xUZIEbmkxji+obWgvXh6wKH+KMz2AZVyvF/SjoTQ8A3dC6356CNDfHpZnnuv2VbE2t/cfnddUHd9MtS19l4V2swyYH1rZETq0GzhF6rOAuUGT/iKA+5aV3d0NcDeEKNX+4yUBqIDnJkaP2pmvbuEwzOLhn51Kd+VB8Mdm6Iv2KZIR7L/zkhRGoP/rgmoNtQK42+cy714IcG3mu0lt2k4OmbNQNag3OyZgSot4mNOdBLtf+51tyMNlNTX0aFsx2Uv032wP/Vtl4GCWafTb9z4kZsQIA0DEVLWibjFrGJTUSN195ltI62u3EBX1+DYC2DOrmi+1o/Sfxi5RSJbtoBBFRYcPBf0n9YlW05w7OFIl2Or2DcsuOhIaH0uR8N2j1J6Cwchyk2aOU9xh5j8PMfb9vrhHignsWsMccV8Ild+hP6dvHc9Dq74kM3pPxd+s6fWNf/iCQMqQMn6661KbX/724zvip7ngevmvOJjcTxFSOJ74tCyhdiSfdQwNL6/g5+1iMDGPyDLM0qKvbxPwc08HRPgQ7B4TyHIU8kVUb4HigyqeE9Xuq2TVMneKq9LmzZkIZXjEdgoV8nFOFWrdC8pFcEPEDVKhXr3r/FfBrSiz08w+A76iT0CsOsAtyzjKGOuot7+58TTgPULypKlWlfBfuZKglQDQnx1y5CRI67LFDKwkxqA0z30JL8Ouz7Lz5bVeTkM7o+X8cKfe4305+KLAWOu4RFCTRonlY2lnS0OHkwthn97xzpjiQx3Ty0v8R9Z+DFXLTT4mymgnCQk+Vn36vvO+h+leGJ/gEC8S6SH/S7JG6pFh2s2k2hTCRjqeoZRESMN5TQIO8GM6TDEews1W2oHXGgChPUFahA9p/TcmG86Wgi7DCnhddmtOHR3dik="
          }
        ]
      },
      "finishReason": "STOP"
    }
  ],
  "usageMetadata": {
    "promptTokenCount": 200,
    "candidatesTokenCount": 299,
    "totalTokenCount": 1531,
    "trafficType": "ON_DEMAND",
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 200
      }
    ],
    "candidatesTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 299
      }
    ],
    "thoughtsTokenCount": 1032
  },
  "modelVersion": "gemini-4-neon",
  "createTime": "2026-11-18T22:25:48.765336Z",
  "responseId": "7CX-apjbLqGnrb8P-NqcyA8"
}
```

</details>

<details>

<summary>**Fast everyday task** — Low thinking for quick, high-volume work: triage a messy support email.</summary>



```ts
const response = await env.AI.run(
  'google/gemini-4-neon',
  {
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: 'Summarize this customer email in 3 bullets, label the sentiment (positive / neutral / negative / mixed), and draft a polite reply under 80 words.\n\nhi so i ordered the standing desk (order 88213) on the 2nd,,, tracking said delivered tuesday but nothing here\nasked my neighbor too. nothing.\ni already took the day off work to wait for it which im not thrilled about\nalso the confirmation email said 2 boxes but tracking only shows one??\nyour chat bot just kept sending me the same faq link\ni like the desk honestly, my friend has one, i just want it to actually show up\nif its lost can you send another one or refund, either is fine i guess\nbut i need it before the 20th bc i start a new job remote\nthanks\n- Dana\nsent from my phone sorry for typos',
          },
        ],
      },
    ],
    generationConfig: { thinkingConfig: { thinkingLevel: 'low' } },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/gemini-4-neon",
  "input": {
    "contents": [
      {
        "role": "user",
        "parts": [
          {
            "text": "Summarize this customer email in 3 bullets, label the sentiment (positive / neutral / negative / mixed), and draft a polite reply under 80 words.\n\nhi so i ordered the standing desk (order 88213) on the 2nd,,, tracking said delivered tuesday but nothing here\nasked my neighbor too. nothing.\ni already took the day off work to wait for it which im not thrilled about\nalso the confirmation email said 2 boxes but tracking only shows one??\nyour chat bot just kept sending me the same faq link\ni like the desk honestly, my friend has one, i just want it to actually show up\nif its lost can you send another one or refund, either is fine i guess\nbut i need it before the 20th bc i start a new job remote\nthanks\n- Dana\nsent from my phone sorry for typos"
          }
        ]
      }
    ],
    "generationConfig": {
      "thinkingConfig": {
        "thinkingLevel": "low"
      }
    }
  }
}'
```

```
**Summary:**
* Dana’s standing desk (Order #88213) was marked as delivered on Tuesday, but neither she nor her neighbor received it, despite her taking the day off work to wait for it.
* There is a discrepancy between her confirmation email (2 boxes) and the tracking details (1 box), and she was frustrated by the unhelpful support chatbot.
* Although she likes the desk, she is requesting a replacement or a refund and needs the issue resolved before the 20th for a new remote job.

**Sentiment:** Mixed (frustrated with the delivery and chatbot experience, but polite and positive about the product itself).

**Draft Reply:**
Hi Dana,

I’m so sorry for the frustration with your missing desk, the wasted day off, and our chatbot. I am looking into Order #88213 and the missing second box tracking right now.

Congratulations on your new remote job! We will contact the carrier immediately and ensure you receive a replacement or a full refund well before the 20th. I will follow up with an update within 24 hours.

Best regards,
[Your Name]
```

```json
{
  "candidates": [
    {
      "content": {
        "role": "model",
        "parts": [
          {
            "text": "**Summary:**\n* Dana’s standing desk (Order #88213) was marked as delivered on Tuesday, but neither she nor her neighbor received it, despite her taking the day off work to wait for it.\n* There is a discrepancy between her confirmation email (2 boxes) and the tracking details (1 box), and she was frustrated by the unhelpful support chatbot.\n* Although she likes the desk, she is requesting a replacement or a refund and needs the issue resolved before the 20th for a new remote job.\n\n**Sentiment:** Mixed (frustrated with the delivery and chatbot experience, but polite and positive about the product itself).\n\n**Draft Reply:**\nHi Dana,\n\nI’m so sorry for the frustration with your missing desk, the wasted day off, and our chatbot. I am looking into Order #88213 and the missing second box tracking right now. \n\nCongratulations on your new remote job! We will contact the carrier immediately and ensure you receive a replacement or a full refund well before the 20th. I will follow up with an update within 24 hours.\n\nBest regards,\n[Your Name]",
            "thoughtSignature": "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"
          }
        ]
      },
      "finishReason": "STOP"
    }
  ],
  "usageMetadata": {
    "promptTokenCount": 214,
    "candidatesTokenCount": 247,
    "totalTokenCount": 1409,
    "trafficType": "ON_DEMAND",
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 214
      }
    ],
    "candidatesTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 247
      }
    ],
    "thoughtsTokenCount": 948
  },
  "modelVersion": "gemini-4-neon",
  "createTime": "2026-11-18T22:26:01.151127Z",
  "responseId": "-SX-atecCYamrb8PvtH8-Ac"
}
```

</details>

## Parameters

Schema variant

Generate ContentChat Completions

▶contents\[]

`array`required

▶systemInstruction{}

`object`

▶generationConfig{}

`object`

▶safetySettings\[]

`array`

▶tools\[]

`array`

toolConfig

▶messages\[]

`array`required

temperature

`number`minimum: 0maximum: 2

max\_tokens

`number`exclusiveMinimum: 0

max\_completion\_tokens

`number`exclusiveMinimum: 0

top\_p

`number`minimum: 0maximum: 1

frequency\_penalty

`number`minimum: -2maximum: 2

presence\_penalty

`number`minimum: -2maximum: 2

stream

`boolean`

▶stream\_options{}

`object`

▶tools\[]

`array`

tool\_choice

response\_format

▶modalities\[]

`array`

▶audio{}

`object`

reasoning\_effort

`string`Optional reasoning control; availability and accepted values are model-dependent.

▶candidates\[]

`array`

▶usageMetadata{}

`object`

modelVersion

`string`

id

`string`

object

`string`

created

`number`

model

`string`

▶choices\[]

`array`

▶usage{}

`object`

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/google/gemini-4-neon/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/google/gemini-4-neon/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/google/gemini-4-neon/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/google/gemini-4-neon/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/google/gemini-4-neon/#page","headline":"Gemini 4 Neon","description":"Gemini 4 Neon is a Gemini 4 model from Google for reasoning, coding and agentic work.","url":"https://developers.cloudflare.com/ai/models/google/gemini-4-neon/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
