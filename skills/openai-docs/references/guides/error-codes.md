# Error codes

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

This guide includes an overview on error codes you might see from both the [API](https://developers.openai.com/api/docs/concepts.md) and our [official Python library](https://developers.openai.com/api/docs/libraries.md#install-an-official-sdk).

## API errors

| Code                                                         | Overview                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 400 - Bad request                                            | [Identify the cause](#fix-http-400-errors) before deciding whether to send another request.                                                                                                                                                                                                       |
| 400 - Invalid `service_tier` argument                        | **Cause:** The requested or resolved service tier is not allowed for the project. <br /> **Solution:** Set `service_tier` to a tier allowed for the project, or update the allowed service tiers in [project settings](https://platform.openai.com/settings/).                                    |
| 401 - Invalid Authentication                                 | **Cause:** Invalid Authentication <br /> **Solution:** Ensure the correct [API key](https://platform.openai.com/settings/organization/api-keys) and requesting organization are being used.                                                                                                       |
| 401 - Incorrect API key provided                             | **Cause:** The requesting API key is not correct. <br /> **Solution:** Ensure the API key used is correct, clear your browser cache, or [generate a new one](https://platform.openai.com/settings/organization/api-keys).                                                                         |
| 401 - You must be a member of an organization to use the API | **Cause:** Your account is not part of an organization. <br /> **Solution:** Contact us to get added to a new organization or ask your organization manager to [invite you to an organization](https://platform.openai.com/settings/organization/people).                                         |
| 401 - IP not authorized                                      | **Cause:** Your request IP does not match the configured IP allowlist for your project or organization. <br /> **Solution:** Send the request from the correct IP, or update your [IP allowlist settings](https://platform.openai.com/settings/organization/security/ip-allowlist).               |
| 403 - Country, region, or territory not supported            | **Cause:** You are accessing the API from an unsupported country, region, or territory. <br /> **Solution:** Please see [this page](https://developers.openai.com/api/docs/supported-countries.md) for more information.                                                                                                          |
| 404 - Not found                                              | **Cause:** The requested resource was not found for this request. <br /> **Solution:** Check the requested resource ID. If `error.code` is `model_not_found`, follow the [model availability checks](https://developers.openai.com/api/docs/guides/rate-limits.md#model-availability).                                            |
| 429 - Credit balance exhausted                               | **Code:** `credit_balance_exhausted` <br /> **Cause:** The balance for this request is depleted. <br /> **Solution:** Confirm who pays and which balance the request uses. If you're unsure, ask the project's billing administrator. Add credits only if that balance is prepaid and depleted.   |
| 429 - Rate limit reached for requests                        | **Cause:** You are sending requests too quickly. <br /> **Solution:** Pace your requests and follow the `Retry-After` header when it's present. Read the [Rate limit guide](https://developers.openai.com/api/docs/guides/rate-limits.md).                                                                                        |
| 429 - Slow down                                              | **Type:** `rate_limit_error` <br /> **Code:** `slow_down` <br /> **Cause:** Your request rate increased too quickly. <br /> **Solution:** Follow the `Retry-After` header when it's present, reduce your request rate, and increase it gradually.                                                 |
| 429 - Organization spend limit reached                       | **Code:** `organization_spend_limit_exceeded` <br /> **Cause:** The request's API organization reached its monthly hard spend limit. <br /> **Solution:** Ask its owner to verify the organization ID in the dashboard before reviewing the [spend limit](https://developers.openai.com/api/docs/guides/spend-limits.md).         |
| 429 - Project spend limit reached                            | **Code:** `project_spend_limit_exceeded` <br /> **Cause:** Your project reached its enforced spend limit. <br /> **Solution:** Increase or remove the spend limit in your [project settings](https://platform.openai.com/settings/).                                                              |
| 429 - API key spend limit reached                            | **Code:** `api_key_spend_limit_exceeded` <br /> **Cause:** Your project API key reached its monthly hard spend limit. <br /> **Solution:** Increase or remove the key's limit in [API key settings](https://platform.openai.com/settings/organization/api-keys), or wait for the monthly reset.   |
| 429 - Organization usage limit reached                       | **Code:** `organization_usage_limit_exceeded` <br /> **Cause:** Your organization reached its OpenAI-assigned usage limit. <br /> **Solution:** Request a higher [approved usage limit](https://platform.openai.com/settings/organization/limits) or [contact support](https://help.openai.com/). |
| 500 - The server had an error while processing your request  | **Cause:** Issue on our servers. <br /> **Solution:** Retry your request after a brief wait and contact us if the issue persists. Check the [status page](https://status.openai.com/).                                                                                                            |
| [503 - Model temporarily overloaded](#model-overload)        | **Type:** `service_unavailable_error` <br /> **Code:** `server_is_overloaded` <br /> **Cause:** The model is temporarily overloaded. <br /> **Solution:** Stop retrying on `x-should-retry: false` or at the deadline or attempt limit. After the full delay, retry only requests safe to repeat. |

For billing-related errors, inspect `error.code` to identify the specific cause. The broader `error.type` can still be `insufficient_quota`.

Retrying billing, spend, or quota errors won't restore API access. Resolve the confirmed billing or limit issue before resuming affected requests.

## Fix HTTP 400 errors

Check `error.code` for the reason and `error.param` for the field that failed. Either can be missing or `null`. The type `invalid_request_error` alone doesn't identify the cause. Read `error.message` and check the [endpoint's parameters](https://developers.openai.com/api/reference/overview). Don't retry if the cause is unclear.

In Responses, `invalid_prompt` can mean a policy block or an input error. Check the message before deciding what to do.

If a policy or moderation check blocked the request, stop retries and cancel queued copies of the request. Record the decision with the job. Don't resubmit the same input after a restart or as a new job. Explain the decision to the user when it's safe to do so. If you think the block was a mistake, [contact support](#persistent-errors) without resending the request.

For a confirmed input error, correct the request before retrying.

- **Structured Outputs.** For `invalid_json_schema`, check `error.message` for the cause. In Responses, `error.param` can point to the output schema (`text.format.schema`) or a function schema (`tools[0].parameters`). In [strict mode](https://developers.openai.com/api/docs/guides/structured-outputs.md#supported-schemas), list every property in `required` and set `additionalProperties` to `false` on each object.
- **Model parameters.** For `unsupported_parameter`, check whether the model and endpoint accept the field. If the model doesn't support [reasoning effort](https://developers.openai.com/api/docs/guides/reasoning.md#reasoning-effort), omit `reasoning.effort` in Responses or `reasoning_effort` in Chat Completions.
- **Context length.** For `context_length_exceeded`, shorten the input or use a model with a larger [context window](https://developers.openai.com/api/docs/guides/conversation-state.md#managing-the-context-window). Leave room for the output, including reasoning tokens.
- **Encrypted items.** For `invalid_encrypted_content` in Responses, use `error.param` if present to find the affected item. Check that you passed back the [original item](https://developers.openai.com/api/docs/guides/reasoning.md#preserve-reasoning-without-stored-responses) unchanged, including `encrypted_content`. If the unchanged item still fails, [contact support](#persistent-errors) with the request ID.
- **Compaction compatibility.** If you receive `compaction_model_incompatible`, the selected model cannot use a compaction in this conversation. Continue the conversation with the model that created the compaction item, or use the original conversation history to create a new compaction with the selected model.
- **Responses.** If you receive `saved_prompts_deprecated`, [move the saved prompt into your application](https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object.md). Remove `prompt`, fill in the template variables, and send `model` and `input` explicitly. Preserve the message roles, instructions, tools, and other settings.
- **Embeddings.** If the message identifies an invalid `input` format, check the [accepted input types](https://developers.openai.com/api/reference/resources/embeddings/methods/create). Split strings and token arrays into separate batches. For each batch, save a list of the items' original positions in batch order. Use each result's `index` to look up its original position in that list. Keep the results from successful batches and correct the input only for rejected batches. If the request's `input` array is empty, restore the missing items or skip the request if there's nothing to embed.

Test the correction on one affected job. If the API identifies another invalid field, correct it too. For example, if the API rejects `dimensions`, check whether the embedding model supports that setting and whether the value you requested is valid for that model.

Before resuming other jobs, confirm that you received the expected result. For [streaming Responses](https://developers.openai.com/api/docs/guides/streaming-responses.md#read-the-responses), wait for `response.completed`. For [background Responses](https://developers.openai.com/api/docs/guides/background.md), retrieve the completed response.

## WebSocket mode errors

If you are using [the Responses API WebSocket mode](https://developers.openai.com/api/docs/guides/websocket-mode.md), you may see these additional errors:

- `previous_response_not_found`: The `previous_response_id` cannot be resolved from available state. Retry with full input context and `previous_response_id` set to `null`.
- `websocket_connection_limit_reached`: The connection hit the 60-minute limit. Open a new WebSocket connection and continue.



### 400 - Invalid service_tier argument


The API returns the message "Invalid `service_tier` argument: The requested service tier is not allowed for this project." as an `invalid_request_error` with `error.param` set to `service_tier` when a request selects or resolves to a service tier that is not allowed for the project.

Project restrictions apply to the `default`, `flex`, and `priority` service tiers. The `fast` service tier is evaluated as `priority`. Requests that omit `service_tier` or set it to `auto` can also return this error if they resolve to a disallowed tier. Scale Tier remains outside this project policy.

To resolve this error:

- Check the allowed service tiers in [project settings](https://platform.openai.com/settings/) and [organization settings](https://platform.openai.com/settings/organization/general#service-tiers). Projects cannot enable tiers blocked by the organization.
- Set `service_tier` to a tier allowed for the project.
- If the request uses `auto` or omits `service_tier`, update the project settings so the resolved tier is allowed.







### 401 - Invalid Authentication


This error message indicates that your authentication credentials are invalid. This could happen for several reasons, such as:

- You are using a revoked API key.
- You are using a different API key than the one assigned to the requesting organization or project.
- You are using an API key that does not have the required permissions for the endpoint you are calling.

To resolve this error, please follow these steps:

- Check that you are using the correct API key and organization ID in your request header. You can find your API key and organization ID in [your account settings](https://platform.openai.com/settings/organization/api-keys) or your can find specific project related keys under [General settings](https://platform.openai.com/settings/organization/general) by selecting the desired project.
- If you are unsure whether your API key is valid, you can [generate a new one](https://platform.openai.com/settings/organization/api-keys). Make sure to replace your old API key with the new one in your requests and follow our [best practices guide](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety).







### 401 - Incorrect API key provided


This error message indicates that the API key you are using in your request is not correct. This could happen for several reasons, such as:

- Your API key contains a typo or an extra space.
- You are using an API key that belongs to a different organization or project.
- You are using an API key that has been deleted or deactivated.
- An old, revoked API key might be cached locally.

To resolve this error, please follow these steps:

- Try clearing your browser's cache and cookies, then try again.
- Check that you are using the correct API key in your request header.
- If you are unsure whether your API key is correct, you can [generate a new one](https://platform.openai.com/settings/organization/api-keys). Make sure to replace your old API key in your codebase and follow our [best practices guide](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety).







### 401 - You must be a member of an organization to use the API


This error message indicates that your account is not part of an organization. This could happen for several reasons, such as:

- You have left or been removed from your previous organization.
- You have left or been removed from your previous project.
- Your organization has been deleted.

To resolve this error, please follow these steps:

- If you have left or been removed from your previous organization, you can either request a new organization or get invited to an existing one.
- To request a new organization, reach out to us via help.openai.com
- Existing organization owners can invite you to join their organization via the [Team page](https://platform.openai.com/settings/organization/people) or can create a new project from the [Settings page](https://platform.openai.com/settings/organization/general).
- If you have left or been removed from a previous project, you can ask your organization or project owner to add you to it, or create a new one.







### 429 - Credit balance exhausted


The `credit_balance_exhausted` error doesn't identify who pays for the request. The organization selected in your dashboard may use a different balance from the one used for this request.

1. Check the API key's project and any `OpenAI-Organization` and `OpenAI-Project` headers you sent. If you can't confirm who pays or which funding source the request uses, ask the project's billing administrator before adding credits or pausing other jobs.
2. Pause only jobs that use the depleted balance.
3. If the request uses prepaid credits, select the paying organization in [Billing](https://platform.openai.com/settings/organization/billing). Add credits only if that balance is depleted.
4. Once funding is available, resume one affected job. Confirm that you received the expected result before resuming the others.







### 429 - Rate limit reached for requests


This error message indicates that you have hit your assigned rate limit for the API. This means that you have submitted too many tokens or requests in a short period of time and have exceeded the number of requests allowed. This could happen for several reasons, such as:

- You are using a loop or a script that makes frequent or concurrent requests.
- You are sharing your API key with other users or applications.
- You are using a free plan that has a low rate limit.
- You have reached the defined limit on your project

To resolve this error, please follow these steps:

- Pace your requests and avoid making unnecessary or redundant calls.
- If a `Retry-After` header is present, wait at least as long as it specifies before trying again. If it's missing, use exponential backoff with jitter and limit the number of retries. SDK support for long server delays varies by version and configuration. Read more in our [rate limit guide](https://developers.openai.com/api/docs/guides/rate-limits.md#retrying-with-exponential-backoff).
- Check [which requests share a rate limit](https://developers.openai.com/api/docs/guides/rate-limits.md#how-do-these-rate-limits-work). For model requests, account for traffic from other users in your organization or project. For the Costs API, check other jobs on the same network.
- If you are using a free or low-tier plan, consider upgrading to a pay-as-you-go plan that offers a higher rate limit. You can compare the restrictions of each plan in our [rate limit guide](https://developers.openai.com/api/docs/guides/rate-limits.md).
- Reach out to your organization owner to increase the rate limits on your project







### 429 - Slow down


A `429` response with the `rate_limit_error` type and `slow_down` code indicates that your request rate increased faster than the service can safely handle. It can occur even when your traffic is within its requests-per-minute and tokens-per-minute limits.

As a rule of thumb, once your traffic reaches 1 million input tokens per minute (TPM), increase it by no more than 50% every 15 minutes. The exact point at which the ramp-rate limit applies can vary by model and traffic conditions.

To resolve this error:

- If a `Retry-After` header is present, wait at least as long as it specifies before retrying. If it's missing, increase the delay between retries and add a small random delay.
- Reduce your request rate, then increase it gradually.
- Keep your traffic pattern steady to reduce the chance of another `slow_down` error.

Enterprise customers whose pay-as-you-go traffic routinely hits ramp-rate limits can consider [Scale Tier](https://openai.com/api-scale-tier/) for more predictable capacity on eligible models. For GPT-5.6 and later models, see [Reserved Tier](https://developers.openai.com/api/docs/guides/reserved-tier.md). These capacity options don't replace the recovery steps above: continue to follow `Retry-After` when it's present and ramp traffic gradually.







### 429 - Organization spend limit reached


The `organization_spend_limit_exceeded` error means the request's API organization reached its monthly hard spend limit. The limit applies across all projects in that organization.

Check the API key's project and any `OpenAI-Organization` and `OpenAI-Project` headers you sent. The request's API organization can differ from the one selected in the dashboard or the one paying for the request. If you're unsure which organization the request used, ask the project owner.

Pause only requests that use the affected API organization. Jobs in other organizations can continue. Ask an owner of the affected organization to select it in the dashboard and verify the organization ID before reviewing the [spend limit](https://developers.openai.com/api/docs/guides/spend-limits.md).

If the owner raises or removes the limit, wait for the change to take effect. Otherwise, wait for the monthly reset. Resume one affected job and confirm that you received the expected result before resuming the others.







### 429 - Project spend limit reached


The `project_spend_limit_exceeded` error indicates that your project reached its enforced monthly [spend limit](https://developers.openai.com/api/docs/guides/spend-limits.md). Other projects can continue unless their own limit or the organization limit is also reached.

To restore API access, increase or remove the limit in your [project settings](https://platform.openai.com/settings/). Otherwise, access resumes after the monthly limit resets.







### 429 - API key spend limit reached


The `api_key_spend_limit_exceeded` error indicates that the project API key used for the request reached its monthly hard [spend limit](https://developers.openai.com/api/docs/guides/spend-limits.md). Other API keys can continue unless a project or organization limit is also reached.

To restore API access, increase or remove the key's limit in [API key settings](https://platform.openai.com/settings/organization/api-keys), or ask an organization owner for help. Otherwise, access resumes after the monthly limit resets.







### 429 - Organization usage limit reached


The `organization_usage_limit_exceeded` error indicates that your organization reached its OpenAI-assigned monthly [usage limit](https://developers.openai.com/api/docs/guides/rate-limits.md#usage-tiers). This limit is separate from organization, project, and API key spend limits that you configure.

To restore API access, request a higher [approved usage limit](https://platform.openai.com/settings/organization/limits) or [contact support](https://help.openai.com/).







<a id="model-overload"></a>



### 503 - Model temporarily overloaded


A `503` response with the `service_unavailable_error` type and `server_is_overloaded` code indicates that the requested model does not have enough capacity to process your request at the moment.

1. Retry only if the request is safe to repeat. Stop if the API returns `x-should-retry: false` or the caller cancels. If an attempt may have succeeded, check your job record. Don't retry while the outcome is unknown.
2. Use one retry loop with a deadline and an attempt limit for the job. Count the first send and all retries. If your application schedules retries, [disable SDK retries](https://developers.openai.com/api/docs/guides/rate-limits.md#retrying-with-exponential-backoff) before the first send.
3. Check `Retry-After-Ms` first. It gives the delay in milliseconds. If it's missing or invalid, `Retry-After` gives the wait in seconds or the earliest retry time as an HTTP date. If neither header gives a valid delay, use exponential backoff with jitter. Stop if the next attempt would exceed either limit. Otherwise, wait at least the full delay.

If the error continues, check the [status page](https://status.openai.com/) for an active incident.





## Python library error types

Python raises `RateLimitError` for `429` responses and `InternalServerError` for `503` responses. If your handler previously caught only one of these classes for throttling and overload, handle both and inspect `error.code`. Video overload, for example, now returns `503` where it previously returned `429`. See [migration guidance](https://developers.openai.com/api/docs/guides/rate-limits.md#update-existing-error-handlers) for the endpoint-specific changes.

| Type                     | Overview                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| APIConnectionError       | **Cause:** The SDK couldn't connect or lost the connection. <br /> **Solution:** Check your connection and review any result you received. The server may already have accepted the request.                                                                                                                                                                                                                                                      |
| APITimeoutError          | **Cause:** The SDK timed out. <br /> **Solution:** Retry only if the user still wants the result, time remains, and repeating the request is safe.                                                                                                                                                                                                                                                                                                |
| AuthenticationError      | **Cause:** Your API key or token was invalid, expired, or revoked. <br /> **Solution:** Check your API key or token and make sure it is correct and active. You may need to generate a new one from your account dashboard.                                                                                                                                                                                                                       |
| BadRequestError          | **Cause:** The API rejected the request with HTTP 400. <br /> **Solution:** Check the exception's `code` and `param`. If either is `None`, read the message and check the [endpoint's parameters](https://developers.openai.com/api/reference/overview). [Identify the cause](#fix-http-400-errors) before sending another request. For policy or moderation blocks, stop retries. If the cause is invalid input, correct it and verify that you received the expected result. |
| ConflictError            | **Cause:** The resource was updated by another request. <br /> **Solution:** Try to update the resource again and ensure no other requests are trying to update it.                                                                                                                                                                                                                                                                               |
| InternalServerError      | **Cause:** Issue on our side. <br /> **Solution:** For HTTP `503` with the code `server_is_overloaded`, follow the [model overload steps](#model-overload). For other server errors, retry your request after a brief wait and contact us if the issue persists.                                                                                                                                                                                  |
| NotFoundError            | **Cause:** The API returned HTTP `404`. <br /> **Solution:** Follow the 404 guidance in [API errors](#api-errors).                                                                                                                                                                                                                                                                                                                                |
| PermissionDeniedError    | **Cause:** The API returned HTTP `403`. <br /> **Solution:** Check `error.code`. For `misalignment_policy_violation`, stop further actions for the affected conversation, do not automatically retry, and follow [Handle a stopped request](https://developers.openai.com/api/docs/guides/safety-checks/misalignment-monitoring.md#handle-a-stopped-request). For access errors, check your API key, organization ID, and resource ID.                                            |
| RateLimitError           | **Cause:** The API returned HTTP 429 for throttling, billing, or quota. <br /> **Solution:** Check the exception's `code`. For `credit_balance_exhausted`, [confirm who pays and which balance the request uses](#api-errors). For `organization_spend_limit_exceeded`, [identify the request's API organization](#api-errors). For other causes, [choose the recovery action](https://developers.openai.com/api/docs/guides/rate-limits.md#handle-a-429-after-sdk-retries).      |
| UnprocessableEntityError | **Cause:** Unable to process the request despite the format being correct. <br /> **Solution:** Please try the request again.                                                                                                                                                                                                                                                                                                                     |

Catch `APITimeoutError` before its parent class, `APIConnectionError`. Either error can occur after HTTP `200` while you read a stream. The server may still be processing the request.

- If the user stops a request, record the stop and close the stream. To stop a background response, [cancel it by ID](https://developers.openai.com/api/docs/guides/background.md#cancelling-a-background-response). Never automatically retry a request the user stopped.
- For other interruptions, record timeouts and lost connections separately. If the cause is unclear, record it as unknown. Keep any completed result you received. Partial output alone doesn't confirm completion.
- If the connection drops and you still need the result, you can [resume a streaming background response](https://developers.openai.com/api/docs/guides/background.md#streaming-a-background-response) with its ID and the sequence number of the last response event you processed.



### APIConnectionError


An `APIConnectionError` can occur before the request reaches the server or while the SDK reads the response.

If you encounter an `APIConnectionError`, please try the following steps:

- Check your network settings and make sure you have a stable and fast internet connection. You may need to switch to a different network, use a wired connection, or reduce the number of devices or applications using your bandwidth.
- Check your proxy configuration and make sure it is compatible with our services. You may need to update your proxy settings, use a different proxy, or bypass the proxy altogether.
- Check your SSL certificates and certificate trust configuration. Make sure your runtime trusts the certificate authorities used for the connection, including those used by any proxy configured by your organization. Keep SSL verification enabled.
- Check your firewall rules and make sure they are not blocking or filtering our services. You may need to modify your firewall settings.
- If appropriate, check that your container has the correct permissions to send and receive traffic.
- If the issue persists, check out our persistent errors next steps section.







### APITimeoutError


An `APITimeoutError` means the SDK timed out. It doesn't tell you whether the server finished processing the request.

- Before sending another request, check for a result and account for any retries the SDK has already made. Don't repeat work or replay output the user already received.
- Check your network settings and make sure you have a stable and fast internet connection. You may need to switch to a different network, use a wired connection, or reduce the number of devices or applications using your bandwidth.
- If the issue persists, check out our persistent errors next steps section.







### AuthenticationError


An `AuthenticationError` indicates that your API key or token was invalid, expired, or revoked. This could be due to a typo, a formatting error, or a security breach.

If you encounter an `AuthenticationError`, please try the following steps:

- Check your API key or token and make sure it is correct and active. You may need to generate a new key from the API Key dashboard, ensure there are no extra spaces or characters, or use a different key or token if you have multiple ones.
- Ensure that you have followed the correct formatting.







### BadRequestError



Python raises `BadRequestError` for HTTP 400. If `code` or `param` is `None`, read the message. [Identify the cause](#fix-http-400-errors) before sending another request.







### InternalServerError


An `InternalServerError` indicates that something went wrong on our side when processing your request. This could be due to a temporary error, a bug, or a system outage.

We apologize for any inconvenience and we are working hard to resolve any issues as soon as possible. You can [check our system status page](https://status.openai.com/) for more information.

For HTTP `503` with the code `server_is_overloaded`, follow the [model overload steps](#model-overload). Use the following steps for other server errors.

- Wait a few seconds and retry your request. Sometimes, the issue may be resolved quickly and your request may succeed on the second attempt.
- Check our status page for any ongoing incidents or maintenance that may affect our services. If there is an active incident, please follow the updates and wait until it is resolved before retrying your request.
- If the issue persists, check out our Persistent errors next steps section.

Our support team will investigate the issue and get back to you as soon as possible. Note that our support queue times may be long due to high demand. You can also [post in our Community Forum](https://community.openai.com) but be sure to omit any sensitive information.







### RateLimitError


The Python SDK raises `RateLimitError` for HTTP `429` responses. It may have already retried the request. Check the exception's `code` before deciding what to do next.

- For `credit_balance_exhausted`, [confirm who pays and which balance the request uses](#api-errors). Pause only jobs that use the depleted balance.
- For `organization_spend_limit_exceeded`, [identify the request's API organization](#api-errors) and ask its owner to review the limit.
- For a project or API key spend limit, [review the relevant limit](https://developers.openai.com/api/docs/guides/spend-limits.md) before resuming.
- For `rate_limit_exceeded` or `slow_down`, reduce traffic. If `Retry-After` is present, wait at least that long before trying again.

See [how to configure SDK retries and handle 429 errors](https://developers.openai.com/api/docs/guides/rate-limits.md#retrying-with-exponential-backoff).





### Persistent errors

If the issue persists, [contact support](https://help.openai.com/en/). Include the request ID, endpoint, model, request timestamp and time zone, HTTP status, and error code if available.

Remove API keys, authorization headers, private inputs, and encrypted content from any error message or example you share. Don't try to reproduce a suspected policy or moderation block.

Our support team will investigate the issue and get back to you as soon as possible. Note that our support queue times may be long due to high demand. You can also [post in our Community Forum](https://community.openai.com) but be sure to omit any sensitive information.

### Handling errors

These examples print error details and can exit normally after a failed request. Use synthetic input and check that you received the expected output. Don't log raw exceptions in your application. Messages and field paths can contain private input.

Some examples label all HTTP 429 errors as rate limits. Check the error code.

- For `credit_balance_exhausted`, [confirm who pays and which balance the request uses](#api-errors).
- For `organization_spend_limit_exceeded`, [identify the request's API organization](#api-errors) and ask its owner to review the limit.
- For `api_key_spend_limit_exceeded`, pause only requests that use the affected key and [check how to restore access](#api-errors).
- For other 429 errors, [check the cause after SDK retries](https://developers.openai.com/api/docs/guides/rate-limits.md#handle-a-429-after-sdk-retries).

For `model_not_found`, [check model availability](https://developers.openai.com/api/docs/guides/rate-limits.md#model-availability) with the credentials from the failed request.

```typescript
import OpenAI from "openai";

const client = new OpenAI();

try {
  const response = await client.responses.create({
    model: "gpt-6.3-astra",
    input: "Hello world",
  });
  console.log(response.output_text);
} catch (error) {
  if (error instanceof OpenAI.APIConnectionError) {
    console.error("Failed to connect to the OpenAI API:", error.message);
  } else if (error instanceof OpenAI.RateLimitError) {
    console.error("OpenAI API request exceeded its rate limit:", error.message);
  } else if (error instanceof OpenAI.APIError) {
    console.error("OpenAI API returned an error:", error.status, error.message);
  } else {
    throw error;
  }
}
```

```python
import openai
from openai import OpenAI

client = OpenAI()

try:
    response = client.responses.create(model="gpt-6.3-astra", input="Hello world")
except openai.APIConnectionError as e:
    print(f"Failed to connect to OpenAI API: {e}")
except openai.RateLimitError as e:
    print(f"OpenAI API request exceeded rate limit: {e}")
except openai.APIError as e:
    print(f"OpenAI API returned an API Error: {e}")
else:
    print(response.output_text)
```

```go
package main

import (
	"context"
	"errors"
	"fmt"

	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/responses"
)

func main() {
	client := openai.NewClient()
	response, err := client.Responses.New(context.Background(), responses.ResponseNewParams{
		Model: "gpt-6.3-astra",
		Input: responses.ResponseNewParamsInputUnion{OfString: openai.String("Hello world")},
	})
	if err != nil {
		var apiError *openai.Error
		if errors.As(err, &apiError) {
			fmt.Println("OpenAI API returned an API error:", apiError)
			return
		}
		fmt.Println("Failed to connect to OpenAI API:", err)
		return
	}
	fmt.Println(response.OutputText())
}
```

```java
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.errors.OpenAIServiceException;
import com.openai.models.responses.ResponseCreateParams;

try {
  var response =
      client
          .responses()
          .create(
              ResponseCreateParams.builder().model("gpt-6.3-astra").input("Say hello.").build());

  response.output().stream()
      .flatMap(item -> item.message().stream())
      .flatMap(message -> message.content().stream())
      .flatMap(content -> content.outputText().stream())
      .forEach(text -> System.out.println(text.text()));
} catch (OpenAIServiceException error) {
  System.err.println(error.getMessage());
}
```

```csharp
using System.ClientModel;
using OpenAI.Responses;
#pragma warning disable OPENAI001

string key = Environment.GetEnvironmentVariable("OPENAI_API_KEY")!;
ResponsesClient client = new(key);

try
{
    ResponseResult response = await client.CreateResponseAsync("gpt-6.3-astra", "Hello world");
    Console.WriteLine(response.GetOutputText());
}
catch (ClientResultException error) when (error.Status == 429)
{
    Console.WriteLine($"OpenAI API request exceeded rate limit: {error.Message}");
}
catch (ClientResultException error)
{
    Console.WriteLine($"OpenAI API returned an API error: {error.Message}");
}
catch (HttpRequestException error)
{
    Console.WriteLine($"Failed to connect to OpenAI API: {error.Message}");
}
```

```ruby
require "openai"

client = OpenAI::Client.new
begin
  response = client.responses.create(model: "gpt-6.3-astra", input: "Say hello.")
  puts(response.output_text)
rescue OpenAI::Errors::APIError => error
  warn(error.message)
end
```