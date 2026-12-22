# Rate limits

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Rate limits are restrictions that our API imposes on the number of times a user or client can
access our services within a specified period of time.

## Why do we have rate limits?

Rate limits are a common practice for APIs, and they're put in place for a few different reasons:

- **They help protect against abuse or misuse of the API.** For example, a malicious actor could flood the API with requests in an attempt to overload it or cause disruptions in service. By setting rate limits, OpenAI can prevent this kind of activity.
- **Rate limits help ensure that everyone has fair access to the API.** If one person or organization makes an excessive number of requests, it could bog down the API for everyone else. By throttling the number of requests that a single user can make, OpenAI ensures that the most number of people have an opportunity to use the API without experiencing slowdowns.
- **Rate limits can help OpenAI manage the aggregate load on its infrastructure.** If requests to the API increase dramatically, it could tax the servers and cause performance issues. By setting rate limits, OpenAI can help maintain a smooth and consistent experience for all users.

Please work through this document in its entirety to better understand how
  OpenAI’s rate limit system works. We include code examples and possible
  solutions to handle common issues. We also include details around how your
  rate limits are automatically increased in the usage tiers section below.

## How do these rate limits work?

Rate limits use metrics such as **RPM** (requests per minute), **RPD** (requests per day), **TPM** (tokens per minute), **TPD** (tokens per day), **IPM** (images per minute), and audio minutes per minute for some streaming audio models. Rate limits can be hit across any of the options depending on what occurs first. For example, you might send 20 requests with only 100 tokens to the ChatCompletions endpoint and that would fill your limit (if your RPM was 20), even if you didn't send 150k tokens (if your TPM limit was 150k) within those 20 requests.

The **Batch/Background Rate Limit** caps the total input tokens queued for a model. It applies to [Batch API](https://developers.openai.com/api/docs/guides/batch.md) jobs and [Background mode](https://developers.openai.com/api/docs/guides/background.md) requests with `2h` or `8h` completion windows. The API counts input tokens at submission. Once a batch job completes, its tokens no longer count toward the limit. Background requests with the default `soonest` window use the regular request and token limits.

Other important things worth noting:

- Model rate limits apply to [organizations](https://developers.openai.com/api/docs/guides/production-best-practices.md) and projects. Limits vary by [model](https://developers.openai.com/api/docs/models).
- Requests to the [Costs API](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/usage/methods/costs) from the same network can share a rate limit across organizations.
- For long context models like GPT-5.5, there is a separate rate limit for long context requests. You can view these rate limits in [developer console](https://platform.openai.com/settings/organization/limits).
- OpenAI sets an approved monthly usage limit for each organization. This is separate from the [spend limits](https://developers.openai.com/api/docs/guides/spend-limits.md) that you can configure for an organization or project.
- Some model families have shared rate limits. Any models listed under a "shared limit" in your [organizations limit page](https://platform.openai.com/settings/organization/limits) share a rate limit between them. For example, if the listed shared TPM is 3.5M, all calls to any model in the given "shared limit" list will count towards that 3.5M.
- Vector store ingestion is also rate limited per vector store ID. `/vector_stores/{vector_store_id}/files` and `/vector_stores/{vector_store_id}/file_batches` share a limit of 300 requests per minute for each vector store. For larger ingests, prefer `/vector_stores/{vector_store_id}/file_batches`.

To receive notifications about sustained utilization near a request or token limit, configure an [approaching rate limit alert](https://developers.openai.com/api/docs/guides/health-alerts.md#approaching-rate-limit). These alerts monitor the enforced quota, including usage shared by multiple models.

## Usage tiers

The three paid usage tiers are **Build**, **Launch**, and **Grow**. Your organization's usage tier upgrades automatically as its total credit purchases reach each threshold. Higher tiers generally provide higher rate limits across models.

Usage tiers describe rate limits. A model's rate-limit entry does not confirm
  access for your organization, project, or API key. If a model is missing,
  [check model availability](#model-availability).

| Tier   | Qualification                                                         | Usage limits     |
| ------ | --------------------------------------------------------------------- | ---------------- |
| Free   | User must be in an [allowed geography](https://developers.openai.com/api/docs/supported-countries.md) | $100 / month     |
| Build  | $5 in total credit purchases                                          | $500 / month     |
| Launch | $100 in total credit purchases                                        | $5,000 / month   |
| Grow   | $500 in total credit purchases                                        | $200,000 / month |

### Standard rate limits

To view the limits for each model at your usage tier, go to [Settings > Organization > Limits](https://platform.openai.com/settings/organization/limits) and review **Rate limits**. To upgrade your usage tier, select **Upgrade tier** in the **Usage Tiers** section.

These Standard rate limits differ from [Ultrafast rate limits](https://developers.openai.com/api/docs/guides/ultrafast-mode.md#availability).

<table className="[&_th]:border-b [&_th]:border-[var(--tw-prose-th-borders)] [&_th]:py-3 [&_th]:pl-0 [&_th]:pr-4 [&_th]:text-left [&_td]:border-b [&_td]:border-[var(--tw-prose-td-borders)] [&_td]:py-2 [&_td]:pl-0 [&_td]:pr-4 [&_td]:text-left [&_td]:align-top">
  <thead>
    <tr>
      <th scope="col">Tier</th>
      <th scope="col">Model</th>
      <th scope="col">RPM</th>
      <th scope="col">TPM</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan="2">Build</td>
      <td>Astra, Sol, Terra</td>
      <td>5,000</td>
      <td>1,000,000</td>
    </tr>
    <tr>
      <td>Luna</td>
      <td>5,000</td>
      <td>2,000,000</td>
    </tr>
    <tr>
      <td rowSpan="2">Launch</td>
      <td>Astra, Sol, Terra</td>
      <td>10,000</td>
      <td>4,000,000</td>
    </tr>
    <tr>
      <td>Luna</td>
      <td>10,000</td>
      <td>10,000,000</td>
    </tr>
    <tr>
      <td rowSpan="2">Grow</td>
      <td>Astra, Sol, Terra</td>
      <td>15,000</td>
      <td>40,000,000</td>
    </tr>
    <tr>
      <td>Luna</td>
      <td>30,000</td>
      <td>180,000,000</td>
    </tr>
  </tbody>
</table>

### Spend limits

Consider setting [**spend limits**](https://developers.openai.com/api/docs/guides/spend-limits.md) for your organization or projects to control monthly API spend. These controls are separate from the monthly usage limits above.

| Control                                                                          | What happens at the configured amount       | Use it when you want to                       |
| -------------------------------------------------------------------------------- | ------------------------------------------- | --------------------------------------------- |
| [Spend alert](https://developers.openai.com/api/docs/guides/spend-limits.md#spend-alerts)                        | Sends a notification; API traffic continues | Track spend without interrupting traffic      |
| [Hard spend limit](https://developers.openai.com/api/docs/guides/spend-limits.md#understand-hard-limit-behavior) | Affected API requests return a `429` error  | Enforce a monthly organization or project cap |

### Rate limits in headers

In addition to seeing your rate limit on your [account page](https://platform.openai.com/settings/organization/limits), you can also view important information about your rate limits such as the remaining requests, tokens, and other metadata in the headers of the HTTP response.

Responses can include the following header fields:

| Field                                | Sample Value | Description                                                                                     |
| ------------------------------------ | ------------ | ----------------------------------------------------------------------------------------------- |
| x-should-retry                       | false        | If the value is `false`, stop retrying even if the response includes a delay.                   |
| retry-after-ms                       | 56000        | How long to wait before retrying, in milliseconds.                                              |
| Retry-After                          | 56           | When to retry, expressed as a delay in seconds or an HTTP date.                                 |
| x-ratelimit-limit-requests           | 60           | The maximum number of requests that are permitted before exhausting the rate limit.             |
| x-ratelimit-limit-tokens             | 150000       | The maximum number of tokens that are permitted before exhausting the rate limit.               |
| x-ratelimit-remaining-requests       | 59           | The remaining number of requests that are permitted before exhausting the rate limit.           |
| x-ratelimit-remaining-tokens         | 149984       | The remaining number of tokens that are permitted before exhausting the rate limit.             |
| x-ratelimit-reset-requests           | 1s           | The time until the rate limit (based on requests) resets to its initial state.                  |
| x-ratelimit-reset-tokens             | 6m0s         | The time until the rate limit (based on tokens) resets to its initial state.                    |
| x-ratelimit-limit-project-tokens     | 60000        | The token limit for the project.                                                                |
| x-ratelimit-remaining-project-tokens | 57000        | The remaining number of tokens permitted before exhausting the project-scoped token rate limit. |
| x-ratelimit-reset-project-tokens     | 3s           | The time until the project-scoped token rate limit resets to its initial state.                 |

Project-token headers may be present when a project-scoped token limit applies. `Retry-After` may be present on `429` responses caused by a temporary rate limit and `503` responses caused by temporary model overload. It does not mean that quota, billing, or other errors that require user action can be resolved by retrying.

### Fine-tuning rate limits

The fine-tuning rate limits for your organization can be [found in the dashboard as well](https://platform.openai.com/settings/organization/limits), and can also be retrieved via API:

```bash
curl https://api.openai.com/v1/fine_tuning/model_limits \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```


## Model availability

Model access and rate limits are separate. Meeting a usage-tier threshold doesn't grant access to every model. If a documented model is missing from Playground or `GET /v1/models`, or a request returns `model_not_found`:

1. **Check the model ID and endpoint.** Use the exact ID from the [model documentation](https://developers.openai.com/api/docs/models), confirm that it supports your endpoint, and check for retirement or availability notices.
2. **Compare the organization, project, and credentials.** Select the intended organization and project in Playground. Call [List models](https://developers.openai.com/api/reference/resources/models/methods/list) with the same API key and any `OpenAI-Organization` and `OpenAI-Project` headers used by the failed request. A model visible in your dashboard session may still be unavailable to a different API key.

   If `GET /v1/models` returns `403` because `api.model.read` is missing, you may still have access to the model. For a user-owned project key, [check the permissions](https://developers.openai.com/api/docs/guides/rbac.md#how-user-access-is-evaluated) on the key and your project roles. The key and at least one role must grant `api.model.read` to list models. If you can't list models, continue to step 3.

3. **Review project restrictions and model requirements.** Ask someone who can manage the project to check its model permissions and data-retention settings. Follow any model-specific access requirements and review any rollout notices in the model documentation. A missing model alone does not identify the cause.
4. **Refresh and check again.** After changing access settings, refresh the model list or Playground. If the model is still unavailable, contact support with the model ID, organization and project IDs, request time, error message, and the `x-request-id` response header, if available. Don't share your API key.

## Error mitigation

The [official OpenAI SDKs](https://developers.openai.com/api/docs/libraries.md#install-an-official-sdk) automatically retry requests after temporary failures, using exponential backoff. For most applications, you can [use the SDK defaults](#retrying-with-exponential-backoff) without installing a retry library. If a request still fails, check the error code before sending it again.

### Handle rapid traffic increases and model overload

The API can return `slow_down` when your request rate increases too quickly, or `server_is_overloaded` when the requested model is temporarily overloaded. Check the HTTP status and `error.code` to tell these conditions apart:

| HTTP status | Error type                  | Error code             | What it means                                  | What to do                                                                                                             |
| ----------- | --------------------------- | ---------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `429`       | `rate_limit_error`          | `slow_down`            | Your request rate increased too quickly.       | Follow the [retry guidance for 429 errors](#when-to-manage-retries-yourself) and reduce your request rate.             |
| `503`       | `service_unavailable_error` | `server_is_overloaded` | The requested model is temporarily overloaded. | Follow `Retry-After` when it's present, then retry. If the error continues, increase the delay between retry attempts. |

If a temporary error has no valid retry delay, increase the delay between retries and add a small random delay.

A `slow_down` error can occur even when your traffic is within its requests-per-minute and tokens-per-minute limits. It reflects how quickly traffic increased, not whether you exhausted those limits.

As a rule of thumb, once your traffic reaches 1 million input tokens per minute (TPM) or 100 concurrent sessions for the Live API, increase it by no more than 50% every 15 minutes. The exact point at which the ramp-rate limit applies can vary by model and traffic conditions.

Enterprise customers whose pay-as-you-go traffic routinely hits ramp-rate limits can consider [Scale Tier](https://openai.com/api-scale-tier/) for more predictable capacity on eligible models. For GPT-5.6 and later models, see [Reserved Tier](https://developers.openai.com/api/docs/guides/reserved-tier.md). With any capacity tier, follow the retry guidance for `slow_down`, reduce traffic, and then increase it gradually.

#### Update existing error handlers

If your application handled earlier throttling and overload responses, check both the HTTP status and `error.code`:

- On endpoints that previously returned `503` with the `slow_down` code for both conditions, rapid traffic increases now return `429` with `slow_down`. Model overload remains `503` but uses `server_is_overloaded`.
- Video requests rejected before creating a job previously returned `429` with the `invalid_request_error` type and `rate_limit_exceeded` code for these conditions. Rapid traffic increases now return `429` with `rate_limit_error` and `slow_down`; model overload returns `503` with `service_unavailable_error` and `server_is_overloaded`. Errors reported in a video job's status are a separate case.

Handle both `429` and `503` in your SDK error handlers. For example, Python, TypeScript, and Ruby use `RateLimitError` for `429` and `InternalServerError` for `503`; Java uses `RateLimitException` and `InternalServerException`. Keep support for earlier response codes while your application can still receive them. Other errors can use the same HTTP statuses, so inspect the error body before choosing a recovery action.

For streaming requests, these HTTP error responses apply before the stream starts. An error after streaming begins can arrive as a stream event; don't automatically replay a request after consuming output.

### What are some steps I can take to mitigate this?

Consider limiting programmatic access, bulk processing, and automated social media posting to trusted customers.

To protect against automated and high-volume misuse, set a usage limit for individual users within a specified time frame (daily, weekly, or monthly). Consider implementing a hard cap or a manual review process for users who exceed the limit.

#### Retrying with exponential backoff

The SDK increases the delay between attempts when it retries a request after a temporary error, such as a rate limit (HTTP `429`) or model overload (HTTP `503`). Two retries allow up to three attempts, including the original request. Each unsuccessful request can count toward your per-minute limit.

| SDK                                                                           | Default retries | Client setting          |
| ----------------------------------------------------------------------------- | --------------- | ----------------------- |
| [Python](https://github.com/openai/openai-python#retries)                     | 2               | `max_retries`           |
| [TypeScript](https://github.com/openai/openai-node#retries)                   | 2               | `maxRetries`            |
| [Go](https://github.com/openai/openai-go#retries)                             | 2               | `option.WithMaxRetries` |
| [Java](https://github.com/openai/openai-java#retries)                         | 2               | `maxRetries`            |
| [Ruby](https://github.com/openai/openai-ruby#retries)                         | 2               | `max_retries`           |
| [.NET](https://github.com/openai/openai-dotnet#automatically-retrying-errors) | 3               | `ClientRetryPolicy`     |

A `429` can include `x-should-retry: false`. An SDK that honors the stop header returns the error and request ID for that attempt, even if the response includes a delay. Don't assume every billing error includes this header.

The listed versions of the Python, TypeScript, Go, Java, and Ruby SDKs honor this header. The default retry policy in .NET 2.15.0 doesn't. Delay limits also vary by version. For example, with `Retry-After: 90`, TypeScript 7.80.0 can retry in less than a second. Java 5.10.0 and Ruby 1.18.0 can retry after 8 seconds. By default, Python 3.74.1 and Go 4.15.0 return the error if the wait exceeds two minutes. If your SDK can't honor the wait or your deadline, [disable SDK retries and schedule them yourself](#when-to-manage-retries-yourself).

##### See how long the SDK waited

Use the retry callback to display the planned wait. Use the completion callback to count actual sends and measure the time spent waiting, even when the call succeeds. The examples connect both callbacks using a local call ID.

| SDK and example                                                                                                                           | First version with both callbacks | Before each wait     | Once per call               |
| ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | -------------------- | --------------------------- |
| [Python](https://github.com/openai/openai-python/blob/v3.69.0/examples/retries.py)                                                        | 3.69.0                            | `on_retry`           | `on_call_finished`          |
| [TypeScript](https://github.com/openai/openai-node/blob/v7.74.0/examples/client/retries.ts)                                               | 7.74.0                            | `onRetry`            | `onCallFinished`            |
| [Go](https://github.com/openai/openai-go/blob/v4.7.0/examples/retries/main.go)                                                            | 4.7.0                             | `option.WithOnRetry` | `option.WithOnCallFinished` |
| [Java](https://github.com/openai/openai-java/blob/v5.3.0/openai-java-example/src/main/java/com/openai/example/RetryObserversExample.java) | 5.3.0                             | `onRetry`            | `onCallFinished`            |
| [Ruby](https://github.com/openai/openai-ruby/blob/v1.12.0/examples/retries.rb)                                                            | 1.12.0                            | `on_retry`           | `on_call_finished`          |

For example, a temporary `429` followed by success produces one retry callback and a completion callback with two sends. In TypeScript, if you cancel during the wait, the completion callback reports one send and the time already spent waiting. Each HTTP attempt can have its own request ID.

For a stream, the SDK reports success when it hands you the stream. Check the terminal event before counting the work as complete. Record only the fields you need. Ruby's retry callback can include raw response headers or a connection error.

##### Handle a 429 after SDK retries

Check `error.code` even if the SDK raises a rate limit exception. The API also returns `429` for billing errors. The error type `insufficient_quota` alone can't tell you whether to add credits or change a spend limit.

| Error code                          | What to do                                                                                                                                                               |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `rate_limit_exceeded`               | If one request exceeds the full limit, reduce its input or output token limit. Otherwise, slow down and follow the retry delay.                                          |
| `slow_down`                         | Reduce traffic and [increase it gradually](#handle-rapid-traffic-increases-and-model-overload).                                                                          |
| `flex_unavailable`                  | Follow the [Flex processing guidance](https://developers.openai.com/api/docs/guides/flex-processing.md#resource-unavailable-errors) for temporary capacity limits.                                       |
| `billing_not_active`                | Ask the paying organization's owner to review its [billing settings](https://platform.openai.com/settings/organization/billing/overview).                                |
| `credit_balance_exhausted`          | Check the paying organization's [balance](https://platform.openai.com/settings/organization/billing/overview). Add credits if needed and wait for the balance to update. |
| `api_key_spend_limit_exceeded`      | Ask the key owner or an administrator to review the limit for that [API key](https://platform.openai.com/api-keys).                                                      |
| `project_spend_limit_exceeded`      | Review the [project's spend limit](https://developers.openai.com/api/docs/guides/spend-limits.md) or wait for it to reset.                                                                               |
| `organization_spend_limit_exceeded` | Review the [organization's spend limit](https://platform.openai.com/settings/organization/limits) or wait for it to reset.                                               |
| `organization_usage_limit_exceeded` | Request a higher [usage limit](https://platform.openai.com/settings/organization/limits). Changing a spend limit won't raise it.                                         |

Billing links open the organization selected in your dashboard. Confirm who pays for the request before making changes. After funding or a limit change takes effect, resume only work you know hasn't already completed.

This example allows one SDK retry and passes the original error back to the caller. By the time your handler runs, the SDK may already have retried the request after a billing error. Avoid submitting the same request again until you've resolved the [billing or quota issue](https://developers.openai.com/api/docs/guides/error-codes.md#api-errors).

Limit retries and handle the final error

```typescript
import OpenAI from "openai";

const client = new OpenAI({ maxRetries: 1 });

try {
  const response = await client.responses.create({
    model: "gpt-6-luna",
    input: "Say hello in one sentence.",
    reasoning: { effort: "low" },
    max_output_tokens: 2048,
  });
  console.log(response.output_text);
} catch (error) {
  if (error instanceof OpenAI.RateLimitError) {
    if (error.code === "credit_balance_exhausted") {
      console.error("Add credits before resuming requests.");
    } else if (
      error.code === "rate_limit_exceeded" ||
      error.code === "slow_down"
    ) {
      console.error("Reduce the request rate.");
    }
  }
  throw error;
}
```

```python
import sys

from openai import OpenAI, RateLimitError

client = OpenAI(max_retries=1)

try:
    response = client.responses.create(
        model="gpt-6-luna",
        input="Say hello in one sentence.",
        reasoning={"effort": "low"},
        max_output_tokens=2048,
    )
except RateLimitError as error:
    if error.code == "credit_balance_exhausted":
        print("Add credits before resuming requests.", file=sys.stderr)
    elif error.code in ("rate_limit_exceeded", "slow_down"):
        print("Reduce the request rate.", file=sys.stderr)
    raise

print(response.output_text)
```

```go
package main

import (
	"context"
	"errors"
	"fmt"
	"log"
	"net/http"

	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/option"
	"github.com/openai/openai-go/v3/responses"
	"github.com/openai/openai-go/v3/shared"
)

func createResponse(ctx context.Context) (*responses.Response, error) {
	client := openai.NewClient(option.WithMaxRetries(1))
	return client.Responses.New(ctx, responses.ResponseNewParams{
		Model:           "gpt-6-luna",
		Input:           responses.ResponseNewParamsInputUnion{OfString: openai.String("Say hello in one sentence.")},
		Reasoning:       shared.ReasoningParam{Effort: shared.ReasoningEffortLow},
		MaxOutputTokens: openai.Int(2048),
	})
}

func main() {
	response, err := createResponse(context.Background())
	if err != nil {
		var apiError *openai.Error
		if errors.As(err, &apiError) && apiError.StatusCode == http.StatusTooManyRequests {
			switch apiError.Code {
			case "credit_balance_exhausted":
				log.Print("Add credits before resuming requests.")
			case "project_spend_limit_exceeded":
				log.Print("Review the project spend limit before resuming requests.")
			case "organization_spend_limit_exceeded":
				log.Print("Review the organization spend limit before resuming requests.")
			case "rate_limit_exceeded", "slow_down":
				log.Print("Reduce the request rate.")
			}
		}
		log.Fatal(err)
	}
	fmt.Println(response.OutputText())
}
```

```java
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.errors.RateLimitException;
import com.openai.models.Reasoning;
import com.openai.models.ReasoningEffort;
import com.openai.models.responses.ResponseCreateParams;

var client = OpenAIOkHttpClient.builder().fromEnv().maxRetries(1).build();
var params =
    ResponseCreateParams.builder()
        .model("gpt-6-luna")
        .input("Say hello in one sentence.")
        .reasoning(Reasoning.builder().effort(ReasoningEffort.LOW).build())
        .maxOutputTokens(2048)
        .build();
try {
  var response = client.responses().create(params);
  response.output().stream()
      .flatMap(item -> item.message().stream())
      .flatMap(message -> message.content().stream())
      .flatMap(content -> content.outputText().stream())
      .forEach(text -> System.out.println(text.text()));
} catch (RateLimitException error) {
  switch (error.code().orElse("")) {
    case "credit_balance_exhausted" ->
        System.err.println("Add credits before resuming requests.");
    case "rate_limit_exceeded", "slow_down" -> System.err.println("Reduce the request rate.");
  }
  throw error;
}
```

```csharp
using System.ClientModel;
using System.ClientModel.Primitives;
using System.Text.Json.Nodes;
using OpenAI.Responses;
#pragma warning disable OPENAI001

string key = Environment.GetEnvironmentVariable("OPENAI_API_KEY")!;
ResponsesClientOptions clientOptions = new() { RetryPolicy = new ClientRetryPolicy(maxRetries: 1) };
ResponsesClient client = new(new ApiKeyCredential(key), clientOptions);

CreateResponseOptions options = new("gpt-6-luna", [ResponseItem.CreateUserMessageItem("Say hello in one sentence.")])
{
    ReasoningOptions = new() { ReasoningEffortLevel = ResponseReasoningEffortLevel.Low },
    MaxOutputTokenCount = 2048
};
try
{
    ResponseResult response = await client.CreateResponseAsync(options);
    Console.WriteLine(response.GetOutputText());
}
catch (ClientResultException error) when (error.Status == 429
    && error.GetRawResponse()?.Content is BinaryData content
    && JsonNode.Parse(content.ToString())?["error"]?["code"] is JsonValue code)
{
    switch (code.ToString())
    {
        case "credit_balance_exhausted":
            Console.Error.WriteLine("Add credits before resuming requests.");
            break;
        case "rate_limit_exceeded":
        case "slow_down":
            Console.Error.WriteLine("Reduce the request rate.");
            break;
    }
    throw;
}
```

```ruby
require "openai"

client = OpenAI::Client.new(max_retries: 1)

begin
  response = client.responses.create(
    model: "gpt-6-luna",
    input: "Say hello in one sentence.",
    reasoning: { effort: :low },
    max_output_tokens: 2048
  )
  puts(response.output_text)
rescue OpenAI::Errors::RateLimitError => error
  case error.code
  when "credit_balance_exhausted"
    warn("Add credits before resuming requests.")
  when "rate_limit_exceeded", "slow_down"
    warn("Reduce the request rate.")
  end
  raise
end
```


##### When to manage retries yourself

If you use a raw HTTP client or coordinate a queue across workers, you may need to schedule retries yourself. If your worker manages retries, disable SDK retries so the two layers don't multiply attempts. For example, three attempts in a worker with two SDK retries each can send nine requests.

Set the SDK retry count to `0` first. In Python, use `client.with_options(max_retries=0)`. In TypeScript, pass `{ maxRetries: 0 }` as the second argument to `responses.create`. In .NET, set `RetryPolicy` to `new ClientRetryPolicy(maxRetries: 0)`.

Apply these rules in order for each HTTP `429`.

1. Stop if the caller cancels, you reach the attempt limit, or you can't safely replay the request. Never replay a stream you've already started reading.
2. Stop on `x-should-retry: false`, even with a delay. Return the error and request ID. A value of `true` doesn't override cancellation, replay safety, or your limits.
3. For a temporary failure, prefer a valid `retry-after-ms` in milliseconds, then `Retry-After` in seconds or as an HTTP date. If neither is valid, use bounded exponential backoff with jitter. A missing delay alone doesn't rule out a retry. Don't use `x-ratelimit-reset-*` to schedule a retry. These headers describe when limits reset.
4. If the wait would reach or pass your deadline, return the error or defer the work. For example, if you have 10 seconds left and the server asks you to wait 90 seconds, don't retry early. A per-attempt timeout doesn't bound the whole operation.

Pace requests across workers so their combined usage stays within your [request and token limits](#rate-limits-in-headers). For workers sharing one queue in a single process, try the offline Python examples for [Responses](https://github.com/openai/openai-python/blob/main/examples/README.md#pace-responses-workers-offline) or [Embeddings](https://github.com/openai/openai-python/blob/main/examples/README.md#queue-embeddings-offline). Use the [Batch API](https://developers.openai.com/api/docs/guides/batch.md) for work that can wait.

<a id="reduce-the-max_tokens-to-match-the-size-of-your-completions"></a>

#### Match the output token limit to your expected response size

An output limit that's too high can cause rate limit errors. Use [`max_output_tokens`](https://developers.openai.com/api/reference/resources/responses/methods/create) for Responses, [`max_completion_tokens`](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) for Chat Completions, or [`max_tokens`](https://developers.openai.com/api/reference/resources/completions/methods/create) for legacy Completions. For reasoning models, allow for [reasoning tokens as well as visible output](https://developers.openai.com/api/docs/guides/token-counting.md#understand-output-token-counts).

#### Batching requests

If your use case does not require immediate responses, you can use the [Batch API](https://developers.openai.com/api/docs/guides/batch.md) to submit and execute large collections of requests without impacting your synchronous request rate limits.

For use cases that _do_ requires synchronous responses, the OpenAI API has separate limits for **requests per minute** and **tokens per minute**.

If you're hitting the limit on requests per minute but have available capacity on tokens per minute, you can increase your throughput by batching multiple tasks into each request. This will allow you to process more tokens per minute, especially with our smaller models.

Sending in a batch of prompts works exactly the same as a normal API call, except you pass in a list of strings to the prompt parameter instead of a single string. [Learn more in the Batch API guide](https://developers.openai.com/api/docs/guides/batch.md).