---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Claude Sonnet 5.6 offers the best combination of speed and intelligence, with adaptive thinking for coding, tool use, reasoning, and long-horizon work.
title: Claude Sonnet 5.6
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Anthropic logo](https://examples.aig.cloudflare.com/provider-icons/anthropic/brand-9001490b567aa2dc.svg)![Anthropic logo](https://examples.aig.cloudflare.com/provider-icons/anthropic/brand-dark-1a8cb0f898489f73.svg)

# Claude Sonnet 5.6

Text Generation • Anthropic

Model ID

`anthropic/claude-sonnet-5.6` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party
- Zero data retention

Claude Sonnet 5.6 offers the best combination of speed and intelligence, with adaptive thinking for coding, tool use, reasoning, and long-horizon work.

| Model Info | |
| --- | --- |
| Context Window [↗](https://developers.cloudflare.com/workers-ai/platform/glossary/) | 1,000,000 tokens |
| Terms and License | [link ↗](https://www.anthropic.com/legal/commercial-terms) |
| More information | [link ↗](https://platform.claude.com/docs/en/models/sonnet-5-6/overview) |
| Zero data retention | Yes |
| Request formats | Anthropic Messages |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Input | Cached input | Cache write | Output |
| --- | --- | --- | --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/anthropic/brand-9001490b567aa2dc.svg)![](https://examples.aig.cloudflare.com/provider-icons/anthropic/brand-dark-1a8cb0f898489f73.svg) [Anthropic ↗](https://www.anthropic.com/) | `anthropic` | $2.00 | $0.10 | $2.50 | $10.00 |
| ![](https://examples.aig.cloudflare.com/provider-icons/google/brand-475df4ceb2e4354e.svg)![](https://examples.aig.cloudflare.com/provider-icons/google/brand-dark-553c4f8d640e5a3c.svg) [Google ↗](https://ai.google/) | `google-vertex-ai` | $2.00 | $0.10 | $2.50 | $10.00 |
| aws-bedrock | `aws-bedrock` | $2.00 | $0.10 | $2.50 | $10.00 |

Token prices are in USD per 1M tokens.

## Usage

```ts
const response = await env.AI.run(
  'anthropic/claude-sonnet-5.6',
  {
    max_tokens: 1024,
    messages: [{ content: 'Explain why database indexes improve lookup performance.', role: 'user' }],
    system: 'You are a concise database engineering tutor. Include one concrete example.',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/messages \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "anthropic/claude-sonnet-5.6",
  "max_tokens": 1024,
  "messages": [
    {
      "content": "Explain why database indexes improve lookup performance.",
      "role": "user"
    }
  ],
  "system": "You are a concise database engineering tutor. Include one concrete example."
}'
```

````
An index speeds up lookups because it lets the database **jump to matching rows instead of checking every one**.

Without an index, the database usually does a **full table scan**, reading every page of the table, so the cost grows linearly (O(n)). Most indexes are **B-trees**, which keep keys in sorted order in a shallow, wide tree. Each page holds hundreds of keys, so each step down the tree discards nearly all the remaining candidates. The cost grows logarithmically (O(log n)). Since reading pages, especially from disk, is often the main expense, touching fewer pages matters most.

### Example
Suppose `users` has 10 million rows, stored about 100 per page (100,000 pages):

```sql
CREATE INDEX idx_users_email ON users(email);

SELECT * FROM users WHERE email = 'ana@example.com';
```

| Approach | Work | Approximate page reads |
|---|---|---|
| Full scan | Check every row | 100,000 |
| B-tree index | Root → internal → leaf → table row | 4 |

With a few hundred keys per index page, three levels can cover 10 million entries. The leaf entry points to the row, so one more read fetches it. In practice, the upper levels are often cached in memory, making it faster still.

Sorted order also helps with range filters (`BETWEEN`, `>`), some `ORDER BY` clauses, and prefix searches (subject to collation rules).

### Trade-offs
- **Writes cost more:** inserts, deletes, and changes to indexed columns must also maintain the index.
- **Storage:** indexes take extra disk and memory.
- **Not always useful:** if a query matches a large share of the table, a full scan can be cheaper than many scattered row fetches, and the query planner may choose it.

Use `EXPLAIN` to check whether your query actually uses the index.
````

```json
{
  "model": "claude-sonnet-5-6",
  "id": "msg_011CiFXC3CLjCkMFBpqkS1J5",
  "type": "message",
  "role": "assistant",
  "content": [
    {
      "type": "thinking",
      "thinking": "",
      "signature": "CAQSrAUKEAgkGAI4AUIIdGhpbmtpbmcSDApEx4FQkk3cu/PHhhoMXdP0IgdglSZ6RfKEIjAjaUOSJcaAIw+wzbuMUvM9xM8o53xJxqfoDIjRcdX+2Qtxh6PYpg1I2Ix2uJxIbfgqyQQYtmJ+LWmINy3H8zym7LD+KAHXQPKVLXHXTYSNJ1XYfUriXm7Z+rn082csjLECdzMzhcpLEdya+y7UZ/2Y+Eh1FbLXm9c+w1XwtqXrO1WJEh5Eg1d0zHerJZ6c+j0uM2kMd+0CwNAbG3Opx7KhZNSwYNko1VnP9RVv22Kc7OiO7imm5xLP9COoeAGVFCyE645ja1lYE+UkEWFWwPCjVmoxqF+aVpszb2vLvHlrj+v5BUHDzGO8TniJ6mvAaeQwkhrs/pZMG0nw2JVQCXd3rTBcPa+JYdo7p8ESUEnbjJANUTW2rRV0ryUogNIisb8mnMlOICrnMMxeG6s1NpZduUJkAZuweiPI79AxH60JPA+8Oy3MEb36pI6Yejc4WllJGL2aEI3hWpTTum9uyNAh3NU2cJ0Mx0haf6CRCsmLrYyg1YU7UyuIXtew7vUKFfKkIaP6DF/Bcb7D2m2tK1PwsqyVdmrnJZVXGdlHSVeJDbvxpCDlKMyxgdC2O8g1QXb44JObE5UNN3aJ8w7SB+TJZMpNbhnRHJpoYlCAtUnVhu49kbFFVMpRwW4hYWEHuMCuzO+5iHfei79GuguBunLA8f8tHNZmuQKbJ88UkMdQV4WpOqEHa7IFKZMrUjdru8MWyzeBHac/zdGFjhag4l27sn5SaX1NALSZr/1fSLm+YGFb0GrCA0DA7NCrR8CTmcKk6dtVdnEBPrZHF4chYYj4rfy+Aim1Tr4PZTIvD2NJQYbD9q3xyd9bssAzP2S1l4McMTL5uf1CxFHr/iwYAQ=="
    },
    {
      "type": "text",
      "text": "An index speeds up lookups because it lets the database **jump to matching rows instead of checking every one**.\n\nWithout an index, the database usually does a **full table scan**, reading every page of the table, so the cost grows linearly (O(n)). Most indexes are **B-trees**, which keep keys in sorted order in a shallow, wide tree. Each page holds hundreds of keys, so each step down the tree discards nearly all the remaining candidates. The cost grows logarithmically (O(log n)). Since reading pages, especially from disk, is often the main expense, touching fewer pages matters most.\n\n### Example\nSuppose `users` has 10 million rows, stored about 100 per page (100,000 pages):\n\n```sql\nCREATE INDEX idx_users_email ON users(email);\n\nSELECT * FROM users WHERE email = 'ana@example.com';\n```\n\n| Approach | Work | Approximate page reads |\n|---|---|---|\n| Full scan | Check every row | 100,000 |\n| B-tree index | Root → internal → leaf → table row | 4 |\n\nWith a few hundred keys per index page, three levels can cover 10 million entries. The leaf entry points to the row, so one more read fetches it. In practice, the upper levels are often cached in memory, making it faster still.\n\nSorted order also helps with range filters (`BETWEEN`, `>`), some `ORDER BY` clauses, and prefix searches (subject to collation rules).\n\n### Trade-offs\n- **Writes cost more:** inserts, deletes, and changes to indexed columns must also maintain the index.\n- **Storage:** indexes take extra disk and memory.\n- **Not always useful:** if a query matches a large share of the table, a full scan can be cheaper than many scattered row fetches, and the query planner may choose it.\n\nUse `EXPLAIN` to check whether your query actually uses the index."
    }
  ],
  "container": null,
  "stop_reason": "end_turn",
  "stop_sequence": null,
  "stop_details": null,
  "usage": {
    "input_tokens": 46,
    "cache_creation_input_tokens": 0,
    "cache_read_input_tokens": 0,
    "cache_creation": {
      "ephemeral_5m_input_tokens": 0,
      "ephemeral_1h_input_tokens": 0
    },
    "output_tokens": 625,
    "output_tokens_details": {
      "thinking_tokens": 12
    },
    "service_tier": "standard",
    "inference_geo": "global",
    "speed": "standard"
  },
  "diagnostics": null
}
```

## Examples

<details>

<summary>**Adaptive Reasoning** — Use adaptive thinking with high effort for a multi-step reasoning task.</summary>



```ts
const response = await env.AI.run(
  'anthropic/claude-sonnet-5.6',
  {
    max_tokens: 2048,
    messages: [
      {
        content:
          'A service processes 120 jobs per minute. Each retry adds 15% more work, and 8% of jobs retry once. What is the expected number of jobs processed per minute including retries? Show the calculation.',
        role: 'user',
      },
    ],
    output_config: { effort: 'high' },
    thinking: { type: 'adaptive' },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/messages \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "anthropic/claude-sonnet-5.6",
  "max_tokens": 2048,
  "messages": [
    {
      "content": "A service processes 120 jobs per minute. Each retry adds 15% more work, and 8% of jobs retry once. What is the expected number of jobs processed per minute including retries? Show the calculation.",
      "role": "user"
    }
  ],
  "output_config": {
    "effort": "high"
  },
  "thinking": {
    "type": "adaptive"
  }
}'
```

```
**Expected load: 121.44 job-equivalents per minute**, assuming a retry costs 15% of the work of an original job and 120 is the number of original jobs.

1. Jobs that retry: 120 × 0.08 = **9.6 retries/min**
2. Extra work from retries: 9.6 × 0.15 = **1.44 job-equivalents/min**
3. Total: 120 + 1.44 = **121.44 job-equivalents/min**

In compact form: 120 × (1 + 0.08 × 0.15) = 120 × 1.012 = 121.44

**The wording matters here**

- **Counting execution attempts:** if each retry counts as one more processed job, the answer is 120 × 1.08 = **129.6 attempts/min**. The 15% figure affects workload, not this count.
- **If 120/min is a fixed capacity** that must also cover retries, the number of original jobs completed falls to 120 / 1.012 ≈ **118.58 jobs/min**.

The number of distinct jobs is still 120 per minute in the main calculation. The 121.44 measures work, expressed in units of one original job.
```

```json
{
  "model": "claude-sonnet-5-6",
  "id": "msg_011CiFXCQ5x6dsMxgTe6tG6Y",
  "type": "message",
  "role": "assistant",
  "content": [
    {
      "type": "thinking",
      "thinking": "",
      "signature": "CAQS4wkKEAgkGAI4AUIIdGhpbmtpbmcSDHYRBQY79SZilSWj6hoMc4k7afmVdnKosV1EIjB7h8iUWO+1MXrp19bYVfDAWdAbM8j4OuTqJcppQkJ6HdMIiHYKWmO+Q/V8VaJThMgqgAltt5MyQJcOYEUTvkaepoLHLm+PEHoWV0RJcXL3UX0j6KjOElACKoVQgW99e/OZZE7UaRLpd1Nd/ketVth0MRgqiGyzNwVfMHsU26XETlkmrwEc2uFQQHIQ/us1u0g/pc47rFDo1Gkzeqs+0UH6bCxCeGldp0o33vQEmiryszfNU1QcJarn5JdOfQgc6DqxvXokRdP0VADGDxLKk+2/DiU4xD5VgyB4iGqbTVjnigPDfBfr2HKMSGGNZ0Ix2udFm9BOluJRVHl9IWPCGj5/LHuNyWJyuDiZzOIDNRYrbgkTks1DAGOhjVi5Eu6moHJBWtN2q9y7RraVl+peT/lzdnT2A422fachGx7zX7HmywxgDk6NYftg9ymFgf8yBeFNEmjNZiniPptn8idHYAm0Qi9JRXO3CsYT9cMDxdYyBgE+D5NGANYrqltjq7h0JQEFC2eT3urvGf6r4CygRdKts3uKDmMraA2ahKe5qUBSCO/LWXe3tH8XgrS0188aqtFFPXZMa66p4TxjaANxXPfUbHmsfkXxSofY9puRDZ0fcMdUSQLQCWWX1g8dLfESnxSs5EegN/iFXVQXGwUmEwrUQBWVKIsG2KyIZnytbk2a6/1ITl5nGui40S8asBQ1Ld3sAlICjRGHXhFa9ZqthTiTWGdmd2B+b/4BHvhJZ/T6QCh9BNhd+RhlATkAC5EkV3MfqiyB0XtWTu2hCANLq6aLdDPS3iOFgdKZGpYS6EcBwvvbgVBfGqp+WjXuidL9rtFpAOShRFpXPVJtAkJU4S6XbQY+tlBu5D715x+B8GqKLslPdaRd9do5MNgShFkzbPLI651D6DUfrookdAaCkChy+kTjOJecjggfMo/QNmLjPOBt5TPTc0+5Uh79PRd3dRn+3Flqvs7jzhCtASmIr9L5HJeE5FczASyAEd1qqHqTUowRlzK5L5V8x1txkeOw3fpKRkeAKYYfrS4IQGByjVFtVg2P6RyZDiGQHMlM0GdJ+jxDdptrWkXqSr3UU6T0RcOVWCCIJA6ReFFVCsFwsXOwJOu5vSmBAZuGj85DU8BufVl8u33h9kNb9gCtzg4FykPKUUKPiq49hfjzldEYIZdWEXChOrGMND5cSppDRgNhodoxHK8aTv69129uBEkZ+zYJ6du+DeuDYL++jCTbbqdFWLUpSsY+1DDkzDlGWXsn+Aw+4+C/WORUFilveLunmJul4798xPQ+iB1pzC/11h5mt5DH7I/8j7P3IMlfyiVIx79YmszSlJ/x8R75Ui0J+k6GRTvbSeJXiZPRO869jvXkwvkV+QzzE9B2wSulfNd8jXHlllAgIoTrwyRvODnwWMsuPqQ79xVLLW5qw9QjGuYQi80huK7OcDaLKYCA6CWhcY1Bt4sQHqA0pd0fEnainJHZ2ihNooJRpfcpqQ6hTACiugnv/GtqSQAyh7VeeJwPBLNuX3wDcyTIQxKlRGeGXzOoi4ud/eCOydlWWrQpQr6821lTo4e+Lyo+naBDb2fLBBu3LyZw0M6YMcj1e9VwBr5XGhMYAQ=="
    },
    {
      "type": "text",
      "text": "**Expected load: 121.44 job-equivalents per minute**, assuming a retry costs 15% of the work of an original job and 120 is the number of original jobs.\n\n1. Jobs that retry: 120 × 0.08 = **9.6 retries/min**\n2. Extra work from retries: 9.6 × 0.15 = **1.44 job-equivalents/min**\n3. Total: 120 + 1.44 = **121.44 job-equivalents/min**\n\nIn compact form: 120 × (1 + 0.08 × 0.15) = 120 × 1.012 = 121.44\n\n**The wording matters here**\n\n- **Counting execution attempts:** if each retry counts as one more processed job, the answer is 120 × 1.08 = **129.6 attempts/min**. The 15% figure affects workload, not this count.\n- **If 120/min is a fixed capacity** that must also cover retries, the number of original jobs completed falls to 120 / 1.012 ≈ **118.58 jobs/min**.\n\nThe number of distinct jobs is still 120 per minute in the main calculation. The 121.44 measures work, expressed in units of one original job."
    }
  ],
  "container": null,
  "stop_reason": "end_turn",
  "stop_sequence": null,
  "stop_details": null,
  "usage": {
    "input_tokens": 72,
    "cache_creation_input_tokens": 0,
    "cache_read_input_tokens": 0,
    "cache_creation": {
      "ephemeral_5m_input_tokens": 0,
      "ephemeral_1h_input_tokens": 0
    },
    "output_tokens": 619,
    "output_tokens_details": {
      "thinking_tokens": 243
    },
    "service_tier": "standard",
    "inference_geo": "global",
    "speed": "standard"
  },
  "diagnostics": null
}
```

</details>

<details>

<summary>**Tool Use** — Ask the model to select and call a tool when it needs structured external information.</summary>



```ts
const response = await env.AI.run(
  'anthropic/claude-sonnet-5.6',
  {
    max_tokens: 1024,
    messages: [{ content: 'What is the weather in San Francisco right now?', role: 'user' }],
    tools: [
      {
        description: 'Get the current weather for a city.',
        input_schema: {
          properties: { city: { type: 'string' } },
          required: ['city'],
          type: 'object',
        },
        name: 'get_weather',
      },
    ],
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/messages \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "anthropic/claude-sonnet-5.6",
  "max_tokens": 1024,
  "messages": [
    {
      "content": "What is the weather in San Francisco right now?",
      "role": "user"
    }
  ],
  "tools": [
    {
      "description": "Get the current weather for a city.",
      "input_schema": {
        "properties": {
          "city": {
            "type": "string"
          }
        },
        "required": [
          "city"
        ],
        "type": "object"
      },
      "name": "get_weather"
    }
  ]
}'
```

</details>

<details>

<summary>**Streaming Checklist** — Enable streaming for incremental response delivery.</summary>



```ts
const response = await env.AI.run(
  'anthropic/claude-sonnet-5.6',
  {
    max_tokens: 1024,
    messages: [
      { content: 'Write a short three-step checklist for reviewing a pull request.', role: 'user' },
    ],
    stream: true,
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/messages \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "anthropic/claude-sonnet-5.6",
  "max_tokens": 1024,
  "messages": [
    {
      "content": "Write a short three-step checklist for reviewing a pull request.",
      "role": "user"
    }
  ],
  "stream": true
}'
```

```
**Pull Request Review Checklist**

1. **Understand the intent.** Read the description and linked issue, and confirm the changes solve the stated problem without unrelated edits.
2. **Check the code.** Look for bugs, unhandled edge cases, security risks, and unclear naming or structure.
3. **Verify it works.** Make sure tests cover the new behavior and CI passes, and run the change locally if it's risky.
```

```json
[
  {
    "type": "message_start",
    "message": {
      "model": "claude-sonnet-5-6",
      "id": "msg_011CiFXCmxLfKTmV5Zj5MXqL",
      "type": "message",
      "role": "assistant",
      "content": [],
      "container": null,
      "stop_reason": null,
      "stop_sequence": null,
      "stop_details": null,
      "usage": {
        "input_tokens": 28,
        "cache_creation_input_tokens": 0,
        "cache_read_input_tokens": 0,
        "cache_creation": {
          "ephemeral_5m_input_tokens": 0,
          "ephemeral_1h_input_tokens": 0
        },
        "output_tokens": 3,
        "service_tier": "standard",
        "inference_geo": "global",
        "speed": "standard"
      },
      "diagnostics": null
    }
  },
  {
    "type": "content_block_start",
    "index": 0,
    "content_block": {
      "type": "thinking",
      "thinking": "",
      "signature": ""
    }
  },
  "... 29 more chunks omitted ...",
  {
    "type": "message_stop"
  }
]
```

</details>

## Parameters

▶messages\[]

`array`required

max\_tokens

`number`requiredexclusiveMinimum: 0

▶system

`one of`

stream

`boolean`

▶metadata{}

`object`

id

`string`

type

`string`const: message

role

`string`const: assistant

▶content\[]

`array`

model

`string`

stop\_reason

`string`

▶usage{}

`object`

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/anthropic/claude-sonnet-5.6/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/anthropic/claude-sonnet-5.6/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/anthropic/claude-sonnet-5.6/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/anthropic/claude-sonnet-5.6/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/anthropic/claude-sonnet-5.6/#page","headline":"Claude Sonnet 5.6","description":"Claude Sonnet 5.6 offers the best combination of speed and intelligence, with adaptive thinking for coding, tool use, reasoning, and long-horizon work.","url":"https://developers.cloudflare.com/ai/models/anthropic/claude-sonnet-5.6/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
