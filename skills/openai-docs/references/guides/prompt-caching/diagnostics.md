# Prompt cache diagnostics

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Prompt cache diagnostics help explain why a request reused fewer tokens than expected. Compare a request with an earlier response to identify changes to the model, tools, settings, or input that prevented reuse.

Diagnostics are available in the Responses API for GPT-5.6 and later supported models. Use them to investigate individual requests, and use the [Prompt Caching Dashboard](https://platform.openai.com/usage?usage_section=prompt-caching) to monitor cache performance across your application.

To receive notifications when the share of cached input tokens falls below a threshold, configure a [prompt cache hit rate alert](https://developers.openai.com/api/docs/guides/health-alerts.md#prompt-cache-hit-rate). Use diagnostics to investigate individual requests after identifying affected traffic.

<a id="compare-with-an-earlier-response"></a>

## How it works

Prompt cache diagnostics compare your current request with an earlier response to help explain why an expected prompt prefix wasn’t reused. A prefix is the content at the beginning of a prompt. Reuse requires an exact prefix match and compatible request settings, including the model, service tier, and tools.

1. **Choose a baseline response.** Use a recent completed response from the same organization whose prefix you expect the current request to reuse, such as the preceding conversation turn.
2. **Request a comparison.** Set `prompt_cache_options.comparison_response_id` to the baseline response’s `id`.
3. **Read the result.** Check `prompt_cache_diagnostics` on the current response. If diagnostics identify a cache miss, the result includes a reason to help you investigate. Use `usage.input_tokens_details.cached_tokens` to measure actual cache reuse.

Setting `comparison_response_id` only requests diagnostics. It does not load the earlier conversation or change caching behavior. The current request can still reuse matching cache entries from other requests.

### Example usage

Both requests put the same support policy in the first `developer` message in `input`. The second request changes the function name from `get_time` to `get_date` and compares cache reuse against the first.

Use your own policy document in `support-policy.txt`. The reusable prefix must meet the model's [minimum cacheable length](https://developers.openai.com/api/docs/guides/prompt-caching.md#summary-of-model-differences), which is 1,024 tokens for GPT-5.6 and later.

Compare prompt cache reuse between responses

```typescript
import { readFile } from "node:fs/promises";
import OpenAI from "openai";

const client = new OpenAI();
const policy = await readFile("support-policy.txt", "utf8"); // At least 1,024 tokens.
const input = [
  { role: "developer" as const, content: policy },
  { role: "user" as const, content: "Reply with exactly OK." },
];
const first = await client.responses.create({
  model: "gpt-6-astra",
  input,
  tools: [
    { type: "function", name: "get_time", parameters: null, strict: null },
  ],
});
const second = await client.responses.create({
  model: "gpt-6-astra",
  input,
  tools: [
    { type: "function", name: "get_date", parameters: null, strict: null },
  ],
  prompt_cache_options: { comparison_response_id: first.id },
});

const diagnostics = second.prompt_cache_diagnostics;
if (diagnostics?.type === "cache_miss") {
  console.log(diagnostics.reason);
  console.log(diagnostics.comparison_reusable_tokens ?? "None");
  console.log(diagnostics.cache_missed_tokens);
}
```

```python
from pathlib import Path

from openai import OpenAI

client = OpenAI()
policy = Path("support-policy.txt").read_text()  # At least 1,024 tokens.

messages = [
    {"role": "developer", "content": policy},
    {"role": "user", "content": "Reply with exactly OK."},
]

first = client.responses.create(
    model="gpt-6-astra",
    input=messages,
    tools=[{"type": "function", "name": "get_time"}],
)

second = client.responses.create(
    model="gpt-6-astra",
    input=messages,
    tools=[{"type": "function", "name": "get_date"}],
    prompt_cache_options={"comparison_response_id": first.id},
)

diagnostics = second.prompt_cache_diagnostics
if diagnostics is not None and diagnostics.type == "cache_miss":
    print(diagnostics.reason)
    print(diagnostics.comparison_reusable_tokens)
    print(diagnostics.cache_missed_tokens)
```

```go
package main

import (
	"context"
	"fmt"
	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/responses"
	"os"
)

func main() {
	policy, err := os.ReadFile("support-policy.txt") // At least 1,024 tokens.
	if err != nil {
		panic(err)
	}
	client := openai.NewClient()
	ctx := context.Background()
	params := responses.ResponseNewParams{
		Model: "gpt-6-astra", Instructions: openai.String(string(policy)),
		Input: responses.ResponseNewParamsInputUnion{OfString: openai.String("Reply with exactly OK.")},
		Tools: []responses.ToolUnionParam{{OfFunction: &responses.FunctionToolParam{Name: "get_time"}}},
	}
	first, err := client.Responses.New(ctx, params)
	if err != nil {
		panic(err)
	}
	if first.Status != "completed" {
		panic("Baseline response did not complete")
	}
	params.Tools = []responses.ToolUnionParam{{OfFunction: &responses.FunctionToolParam{Name: "get_date"}}}
	params.PromptCacheOptions = responses.ResponseNewParamsPromptCacheOptions{ComparisonResponseID: openai.String(first.ID)}
	second, err := client.Responses.New(ctx, params)
	if err != nil {
		panic(err)
	}
	if second.Status != "completed" {
		panic("Comparison response did not complete")
	}
	diagnostic := second.PromptCacheDiagnostics
	if diagnostic.Type == "cache_miss" {
		fmt.Println(diagnostic.Reason)
		if !diagnostic.JSON.ComparisonReusableTokens.Valid() {
			fmt.Println("None")
		} else {
			fmt.Println(diagnostic.ComparisonReusableTokens)
		}
		fmt.Println(diagnostic.CacheMissedTokens)
	}
}
```

```java
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.core.JsonMissing;
import com.openai.models.responses.*;
import java.nio.file.*;

// Use your configured OpenAIClient named client.
String policy = Files.readString(Path.of("support-policy.txt")); // At least 1,024 tokens.
var baseline =
    ResponseCreateParams.builder()
        .model("gpt-6-astra")
        .instructions(policy)
        .input("Reply with exactly OK.");
var first =
    client
        .responses()
        .create(
            baseline
                .addTool(
                    FunctionTool.builder()
                        .name("get_time")
                        .parameters(JsonMissing.of())
                        .strict(JsonMissing.of())
                        .build())
                .build());
var second =
    client
        .responses()
        .create(
            ResponseCreateParams.builder()
                .model("gpt-6-astra")
                .instructions(policy)
                .input("Reply with exactly OK.")
                .addTool(
                    FunctionTool.builder()
                        .name("get_date")
                        .parameters(JsonMissing.of())
                        .strict(JsonMissing.of())
                        .build())
                .promptCacheOptions(
                    ResponseCreateParams.PromptCacheOptions.builder()
                        .comparisonResponseId(first.id())
                        .build())
                .build());
second
    .promptCacheDiagnostics()
    .flatMap(Response.PromptCacheDiagnostics::cacheMiss)
    .ifPresent(
        diagnostics -> {
          System.out.println(diagnostics.reason().asString());
          System.out.println(
              diagnostics.comparisonReusableTokens().map(Object::toString).orElse("None"));
          System.out.println(diagnostics.cacheMissedTokens());
        });
```

```ruby
require "openai"

client = OpenAI::Client.new
policy = File.read("support-policy.txt") # At least 1,024 tokens.

messages = [
  {
    role: :developer,
    content: policy
  },
  {
    role: :user,
    content: "Reply with exactly OK."
  }
]

first = client.responses.create(
  model: "gpt-6-astra",
  input: messages,
  tools: [
    {
      type: :function,
      name: "get_time"
    }
  ]
)

second = client.responses.create(
  model: "gpt-6-astra",
  input: messages,
  tools: [
    {
      type: :function,
      name: "get_date"
    }
  ],
  prompt_cache_options: { comparison_response_id: first.id }
)

diagnostics = second.prompt_cache_diagnostics
if diagnostics.is_a?(OpenAI::Models::Responses::Response::PromptCacheDiagnostics::CacheMiss)
  puts(diagnostics.reason)
  puts(diagnostics.comparison_reusable_tokens)
  puts(diagnostics.cache_missed_tokens)
end
```


If the tool change causes a miss, the result may look like this. Token counts vary with the input.

```json
{
  "prompt_cache_diagnostics": {
    "type": "cache_miss",
    "reason": "tools_changed",
    "comparison_reusable_tokens": 5629,
    "cache_missed_tokens": 5629
  }
}
```

To preserve reuse, keep tool definitions and ordering unchanged between requests. See [Manage tools with append-only updates](https://developers.openai.com/api/docs/guides/prompt-caching.md#manage-tools-with-append-only-updates).

### Multi-turn conversations

To compare consecutive turns, save each completed response's `id` and pass it as `comparison_response_id` in `prompt_cache_options` on the next request. Omit the comparison ID on the first turn.

When testing a fix, keep the comparison ID set to the baseline response.

### Streaming

When `stream=True`, read `prompt_cache_diagnostics` from `event.response` in the [`response.completed` event](https://developers.openai.com/api/reference/resources/responses/streaming-events#response.completed).

## Understand the response

Read `prompt_cache_diagnostics.type` to determine the comparison outcome.




| Type                            | Meaning                                                                                                                                                        | What to do                                                                                        |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `cache_hit`                     | No cache miss was detected for the comparison.                                                                                                                 | Check `usage.input_tokens_details.cached_tokens` to measure actual reuse.                         |
| `cache_miss`                    | A difference prevented reuse of the expected prefix. The result includes `reason` and `cache_missed_tokens`. It may also include `comparison_reusable_tokens`. | Find the reason and suggested fix in [Fix a cache miss](#fix-a-cache-miss).                       |
| `comparison_response_not_found` | No usable diagnostic record is available for the comparison response. It may be missing or expired.                                                            | Select another recent completed response from the same organization.                              |
| `unavailable`                   | The comparison could not produce a conclusive result, or the model does not support diagnostics.                                                               | Confirm model support and try another recent comparison. You can still use the response normally. |




### Interpret token counts

A `cache_hit` means no cache miss was detected for the comparison. New input can still require processing. For example, a request with 2,500 input tokens can report `cache_hit` when it reuses the comparison response’s 2,000-token prefix and processes 500 new tokens.

Models starting with GPT-6.2 can report `cache_hit` when they reuse the eligible prefix and still bill top-level `instructions` at the uncached input rate. Check `usage.input_tokens_details.cached_tokens` for the number of tokens that received the cached-input rate.

For a `cache_miss`:

- `comparison_reusable_tokens`, when present, is the raw token count of the comparison response’s reusable prefix.
- `cache_missed_tokens` estimates how many of those tokens were not reused.

These diagnostic counts can differ from usage counts. Use the current response’s usage fields to measure reported cache reuse and billing.

## Fix a cache miss

Use `prompt_cache_diagnostics.reason` to find the cause of a cache miss and a suggested fix in the following table.

Some changes, such as switching models or compacting a conversation, are intentional. You may choose to keep them even if they reduce cache reuse.




| Reason                     | What changed                                                                                                                                        | How to improve reuse                                                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `model_changed`            | A different model processed the request, for example because routing, an A/B test, or a fallback selected another model.                            | Check model selection for unintended switches. Use the same model for requests intended to share a cached prefix. See [cache-affecting settings](https://developers.openai.com/api/docs/guides/prompt-caching.md#which-settings-affect-the-cached-prefix).                                                                                                                                                                                                 |
| `prompt_cache_key_changed` | The supplied key changed between requests. This can be reported as a cache miss in response `usage` without a physical cache miss.                  | Omit `prompt_cache_key` unless your application needs separate cache accounting for customers or users. If you use keys, keep a stable key within each group. See [Separate cache accounting with keys](https://developers.openai.com/api/docs/guides/prompt-caching.md#separate-prompts-with-cache-keys).                                                                                                                                                 |
| `service_tier_changed`     | The service tier used to process the request changed.                                                                                               | Keep the service tier consistent for requests expected to share a prefix. Check the returned `service_tier`, which can differ from the requested value. See [`service_tier`](https://developers.openai.com/api/reference/resources/responses/methods/create#%28resource%29%20responses%20%3E%20%28method%29%20create%20%3E%20%28params%29%200.non_streaming%20%3E%20%28param%29%20service_tier%20%3E%20%28schema%29) for supported values and behavior. |
| `tools_changed`            | Tools were added, removed, or reordered, or their descriptions, schemas, or configuration changed.                                                  | Keep tool definitions and ordering stable. Use `tool_choice: "none"` to disable tools or `allowed_tools` to restrict which tools can run without changing the supplied tool list. See [Manage tools with append-only updates](https://developers.openai.com/api/docs/guides/prompt-caching.md#manage-tools-with-append-only-updates).                                                                                                                      |
| `text_format_changed`      | The output format or its schema changed.                                                                                                            | On supported GPT-6 and later models, keep the top-level `text.format` stable and [append a format update](https://developers.openai.com/api/docs/guides/structured-outputs.md?api-mode=responses#change-the-response-format-mid-conversation) when you need a different schema.                                                                                                                                                                            |
| `reasoning_effort_changed` | The reasoning effort changed.                                                                                                                       | On supported GPT-6 and later models, append a `configuration_update` input item to [change reasoning effort during a conversation](https://developers.openai.com/api/docs/guides/reasoning.md?api-mode=responses#change-reasoning-mid-conversation) while preserving the earlier cached prefix.<br />On older models, keep `reasoning.effort` consistent across requests intended to share a prefix.                                                       |
| `verbosity_changed`        | The response verbosity changed.                                                                                                                     | Keep `text.verbosity` consistent across requests intended to share a prefix. See [cache-affecting settings](https://developers.openai.com/api/docs/guides/prompt-caching.md#which-settings-affect-the-cached-prefix).                                                                                                                                                                                                                                      |
| `context_compacted`        | Compaction replaced earlier conversation content.                                                                                                   | Preserve stable instructions and let later turns build on the compacted context. Compare total input cost: fewer input tokens can still save money despite lower cache reuse. See [Compaction](https://developers.openai.com/api/docs/guides/compaction.md).                                                                                                                                                                                               |
| `input_changed`            | Earlier input changed, for example because you added a timestamp or request ID to a `developer` message or edited, reordered, or removed old turns. | Move changing content after the reusable prefix and its cache breakpoint. Preserve earlier messages and tool results, and append new turns. See [Preserve conversation history](https://developers.openai.com/api/docs/guides/prompt-caching.md#preserve-conversation-history).                                                                                                                                                                            |




## Confirm the improvement

After making a change:

1. Send another representative request and compare it with the intended baseline.
2. Check the diagnostic result for any remaining difference.
3. Compare `cached_tokens`, `cache_write_tokens`, and total cost across several requests.

See [Monitor cache performance](https://developers.openai.com/api/docs/guides/prompt-caching.md#monitor-cache-performance) for usage metrics and cost calculations.

## Pricing and rate limits

Prompt cache diagnostics have no additional cost and do not count separately toward rate limits. Any extra baseline or retry requests to the Responses API are billed normally and count toward rate limits.

## Zero Data Retention

Prompt cache diagnostics are compatible with Zero Data Retention. OpenAI does not store raw prompts or model outputs for this feature. Diagnostic records contain configuration metadata, token-count estimates, and hashes used to compare cache-sensitive content. These records are scoped to the organization, expire after a short period, and are used only to explain prompt-cache hits or misses.

Setting `comparison_response_id` does not retrieve or persist the earlier response's content. See [Your data](https://developers.openai.com/api/docs/guides/your-data.md) for OpenAI's data controls.

## Limitations

- Diagnostics are available in the Responses API for GPT-5.6 and later supported models.
- Diagnostic records expire after a short period. An expired record returns `comparison_response_not_found`, even if the response is still available through the API.
- Diagnostics report the first classified reason. Address it, then repeat the comparison to check for other causes.
- Diagnostics are best effort and may not classify every miss. An `unavailable` result does not indicate a hit or miss and is returned if the comparison is not ready.
- Diagnostics never block or fail your request or change how the model generates output.