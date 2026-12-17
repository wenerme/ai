---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.ppio.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Quickstart

> Create a PPIO account and API key, confirm your credit, and send a first chat completions request to deepseek/deepseek-v4.1-flash.

PPIO gives you hosted model APIs and agent sandboxes. Follow the path that matches your task and verify a working result before moving on to the deeper guides. This quickstart covers the first LLM request; for other products, use the [Sandbox guides](https://docs.ppio.ai/sandbox/overview.md).

> [!TIP]
>
> If you have questions, please check our [FAQs](https://docs.ppio.ai/platform/faq.md) first or [reach out to our support team](https://ppio.ai).

## 1. Sign in or create an account

Sign in to [console.ppio.ai](https://console.ppio.ai). You can use Google or GitHub authentication, or [sign up with your email address](https://console.ppio.ai). Keep account setup separate from your application code.

## 2. Create an API key

PPIO authenticates API requests with a Bearer API key. Open [Key Management](https://console.ppio.ai/api-keys) to create or manage a key, then follow [API Keys](https://docs.ppio.ai/platform/api-keys/manage.md) to store it safely. Check that the key is active and that its model and network access policies permit the request you are about to send.

Set the key through an environment variable in the same terminal session that will run the request. Use only one of these commands, and replace the placeholder with your own key:

```bash Bash theme={null}
export PPIO_API_KEY="YOUR_PPIO_API_KEY"
```

```powershell PowerShell theme={null}
$env:PPIO_API_KEY = "YOUR_PPIO_API_KEY"
```

These commands set a session variable. A different terminal, editor, container, or agent process may need its own environment configuration. Never put a real API key in source code, documentation, agent chats, analytics, screenshots, or logs.

## 3. Confirm available credit

Check your available credit on [Billing and Payments](https://console.ppio.ai/billing) and confirm access to the selected model before sending a request. Product credit, account verification, and key policies can affect whether a request succeeds. PPIO does not offer automatic top-up: add credit manually from [Billing Overview](https://console.ppio.ai/billing) before the balance runs out. For how charges are calculated, see the [LLM billing guide](model-api/billing.md).

## 4. Send your first LLM request

Complete the account, API key, and credit steps above before running this example. It uses the OpenAI-compatible chat completions endpoint and the `deepseek/deepseek-v4.1-flash` model; confirm its current entry in the [model catalog](https://console.ppio.ai/models-console/library). Choose one route: Bash, PowerShell, or Python. They send the same request, so you do not need to run every example.

```bash Bash theme={null}
curl "https://api.ppio.com/openai/v1/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${PPIO_API_KEY}" \
  -d '{
    "model": "deepseek/deepseek-v4.1-flash",
    "messages": [
      {
        "role": "user",
        "content": "Say hello in one sentence."
      }
    ],
    "max_tokens": 64
  }'
```

```powershell PowerShell theme={null}
curl.exe "https://api.ppio.com/openai/v1/chat/completions" `
  -H "Content-Type: application/json" `
  -H "Authorization: Bearer $env:PPIO_API_KEY" `
  -d '{
    "model": "deepseek/deepseek-v4.1-flash",
    "messages": [
      {
        "role": "user",
        "content": "Say hello in one sentence."
      }
    ],
    "max_tokens": 64
  }'
```

```python Python theme={null}
import os

from openai import OpenAI

client = OpenAI(
    base_url="https://api.ppio.com/openai/v1",
    api_key=os.environ["PPIO_API_KEY"],
)

response = client.chat.completions.create(
    model="deepseek/deepseek-v4.1-flash",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
    max_tokens=64,
)

print(response.choices[0].message.content)
```

A successful request returns HTTP `200` and a non-empty `choices[0].message.content` value, such as `"Hello!"`. The exact wording can vary by model. Add `--include` to the cURL command to inspect the HTTP status as well as the response body. An HTTP `200` alone does not confirm a valid model response.

### Check the response before sending another request

The response body has a stable shape even when the wording changes. The values below are illustrative only; a real request returns its own IDs, token counts, and content.

```json theme={null}
{
  "id": "chatcmpl-example",
  "object": "chat.completion",
  "created": 1700000000,
  "model": "deepseek/deepseek-v4.1-flash",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "Hello!"
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 12,
    "completion_tokens": 3,
    "total_tokens": 15
  }
}
```

* `choices[0].message.content` holds the visible answer. An empty value is not a successful result; inspect `finish_reason` and `usage` before retrying.
* `finish_reason` reports why generation stopped. `stop` means the model finished; `length` means the response hit the token limit and may be incomplete. A reasoning model can also spend the budget before producing visible text.
* `usage` reports billed input and output tokens for this request. Do not estimate cost from the visible word count; reconcile it with your account's [usage records](https://console.ppio.ai/billing).

To inspect the HTTP exchange as well, add `--include` to cURL or use the `-v` flag. See the [Create chat completion reference](api-reference/model-apis-llm-create-chat-completion.md) for every request and response field.

If the request fails, use the matching guide:

* `401 Unauthorized`: check the key format and [API key configuration](https://docs.ppio.ai/platform/api-keys/manage.md).
* `403 Forbidden`: the PPIO gateway may return `INVALID_API_KEY` for a missing or invalid key; check the key first. For a model access error, check [model access](https://docs.ppio.ai/platform/api-keys/model-access.md) and whether identity verification is required.
* `429 Too Many Requests`: check [rate limits](https://docs.ppio.ai/model-api/rate-limits.md).
* `5xx`: check [common error codes](https://docs.ppio.ai/model-api/error.md) and retry guidance.

## 5. Troubleshooting

If you cannot complete the first request, check these in order:

1. The `PPIO_API_KEY` environment variable is set in the current shell, and the shell is the one that runs the request.
2. The key is active and has access to `deepseek/deepseek-v4.1-flash`.
3. Your account has available credit and has completed any required verification.
4. The endpoint, model ID, and request body match the example, including the `/v1` path and `Content-Type` header.
5. The response status code is covered by [Common Error Codes](https://docs.ppio.ai/model-api/error.md); for a `200` response with empty content, inspect `finish_reason` and `usage` first.

For a complete list of endpoints and parameters, see the [API Reference](https://docs.ppio.ai/api-reference/introduction.md). To continue with streaming, parameters, and other operations, see the [LLM API guide](https://docs.ppio.ai/model-api/text-generation.md).


## Related topics

- [Quickstart](https://docs.ppio.ai/model-api/web-search.md)
- [Exa Contents](https://docs.ppio.ai/api-reference/model-apis-exa-contents.md)
- [Exa Answer](https://docs.ppio.ai/api-reference/model-apis-exa-answer.md)


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
