# Flex processing

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

You can continue using Flex processing on [supported models](https://developers.openai.com/api/docs/pricing.md?latest-pricing=flex) as we wind down the beta. Flex is unavailable on GPT-6.2 Astra and GPT-6.2 Sol, and we won’t be adding it to future models. We’ll share the retirement date and migration guidance here once the date is confirmed.

For workloads that can run asynchronously, [background mode in the Responses API](https://developers.openai.com/api/docs/guides/background.md#use-discounted-completion-windows) offers discounted completion windows on supported models. The 2-hour window is 30% below Standard token pricing, and the 8-hour window is 40% below. The discount applies to every eligible request, including follow-ups.

Flex processing provides lower costs for [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) or [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) requests in exchange for slower response times and occasional resource unavailability.

Tokens are [priced](https://developers.openai.com/api/docs/pricing.md) at [Batch API rates](https://developers.openai.com/api/docs/guides/batch.md), with additional discounts from [prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching.md).

## API usage

Set `service_tier` to `flex`.

Some SDK versions retry before a long server delay expires. To [manage retries in your application](#resource-unavailable-errors), turn off SDK retries when you create the client. Set `max_retries` to `0` in Python or `maxRetries` to `0` in TypeScript.


  Flex processing example

```typescript
import OpenAI from "openai";
const client = new OpenAI({
  timeout: 15 * 1000 * 60, // Increase default timeout to 15 minutes
});

const response = await client.responses.create(
  {
    model: "gpt-6.1-sol",
    instructions: "List and describe all the metaphors used in this book.",
    input: "<very long text of book here>",
    service_tier: "flex",
  },
  { timeout: 15 * 1000 * 60 }
);

console.log(response.output_text);
```

```python
from openai import OpenAI

client = OpenAI(
    # increase default timeout to 15 minutes (from 10 minutes)
    timeout=900.0
)

# you can override the max timeout per request as well
response = client.with_options(timeout=900.0).responses.create(
    model="gpt-6.1-sol",
    instructions="List and describe all the metaphors used in this book.",
    input="<very long text of book here>",
    service_tier="flex",
)

print(response.output_text)
```

```go
package main

import (
	"context"
	"fmt"
	"time"

	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/option"
	"github.com/openai/openai-go/v3/responses"
)

func main() {
	client := openai.NewClient(option.WithRequestTimeout(15 * time.Minute))
	response, err := client.Responses.New(context.Background(), responses.ResponseNewParams{
		Model:        "gpt-6.1-sol",
		Instructions: openai.String("List and describe all the metaphors used in this book."),
		Input:        responses.ResponseNewParamsInputUnion{OfString: openai.String("<very long text of book here>")},
		ServiceTier:  responses.ResponseNewParamsServiceTierFlex,
	})
	if err != nil {
		panic(err)
	}
	fmt.Println(response.OutputText())
}
```

```java
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.responses.ResponseCreateParams;
import java.time.Duration;

client = client.withOptions(options -> options.timeout(Duration.ofMinutes(15)));

ResponseCreateParams params =
    ResponseCreateParams.builder()
        .model("gpt-6.1-sol")
        .input("<very long text of book here>")
        .instructions("List and describe all the metaphors used in this book.")
        .serviceTier(ResponseCreateParams.ServiceTier.FLEX)
        .build();

client.responses().create(params).output().stream()
    .flatMap(item -> item.message().stream())
    .flatMap(message -> message.content().stream())
    .flatMap(content -> content.outputText().stream())
    .forEach(text -> System.out.println(text.text()));
```

```csharp
using System.ClientModel;
using OpenAI.Responses;
#pragma warning disable OPENAI001

string key = Environment.GetEnvironmentVariable("OPENAI_API_KEY")!;
ResponsesClientOptions clientOptions = new() { NetworkTimeout = TimeSpan.FromMinutes(15) };
ResponsesClient client = new(new ApiKeyCredential(key), clientOptions);

CreateResponseOptions options = new()
{
    Model = "gpt-6.1-sol",
    Instructions = "List and describe all the metaphors used in this book.",
    ServiceTier = ResponseServiceTier.Flex,
};
options.InputItems.Add(ResponseItem.CreateUserMessageItem("<very long text of book here>"));

using CancellationTokenSource timeout = new(TimeSpan.FromMinutes(15));
ResponseResult response = await client.CreateResponseAsync(options, timeout.Token);
Console.WriteLine(response.GetOutputText());
```

```ruby
require "openai"

client = OpenAI::Client.new(timeout: 900.0)

response = client.responses.create(
  model: "gpt-6.1-sol",
  service_tier: :flex,
  instructions: "List and describe all the metaphors used in this book.",
  input: "<very long text of book here>"
)

puts(response.output_text)
```

```bash
curl https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "${sampleParameters.model}",
    "instructions": "List and describe all the metaphors used in this book.",
    "input": "<very long text of book here>",
    "service_tier": "flex"
  }'
```





#### API request timeouts

Flex requests can take longer to complete. The Python and TypeScript SDKs use a default timeout of 10 minutes and can retry a `408 Request Timeout` twice. Use the `timeout` option shown above if your work needs more time.

## Resource unavailable errors

When Flex lacks capacity, the API returns HTTP 429 with the code `flex_unavailable`. You don't pay for that attempt. [Other 429s](https://developers.openai.com/api/docs/guides/error-codes.md) can require a billing change.

Set a deadline and an attempt limit for the job. If you put it back on a queue, keep its original deadline and attempt count.

For each `flex_unavailable` response, decide whether and when to retry.

1. Stop if `x-should-retry` is `false`, the request is unsafe to repeat, the caller cancels, or you reach the attempt limit.
2. Read the delay in milliseconds from `retry-after-ms`. If that header gives no valid delay, read `Retry-After` as seconds or an HTTP date. If neither header gives a valid delay, use [exponential backoff with jitter](https://developers.openai.com/api/docs/guides/rate-limits.md#retrying-with-exponential-backoff).
3. Stop if the next attempt would miss the deadline. Otherwise, wait at least the full delay before retrying. For example, `Retry-After: 300` means wait at least five minutes.

Retry on Flex to keep its lower price. To use [Standard pricing](https://developers.openai.com/api/docs/pricing.md), get the caller's approval, honor the same delay, and set `service_tier` to `default`. Setting it to `auto` or omitting it uses the project's configured tier.