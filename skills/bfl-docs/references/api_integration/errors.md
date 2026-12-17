---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bfl.ml/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Errors

> Reference for HTTP status codes and response types returned by the FLUX API, including error handling guidance.

## HTTP Errors

Our API uses standard HTTP status codes to indicate the success or failure of your requests:

**400 - `Bad Request`**
There was an issue with the format or content of your request. Check your request parameters and ensure all required fields are properly formatted.

**402 - `Payment Required`**
Your account has insufficient credits or your payment method needs to be updated. Add credits to your account to continue using the API.

**403 - `Forbidden`**
Your API key does not have permission to access the specified resource.

**422 - `Unprocessable Entity`**
The request you sent contains invalid request body or parameters.

**429 - `Too Many Requests`**
You've exceeded the rate limits for your account.

**500 - `Internal Server Error`**
An unexpected error occurred on our servers.

**503 - `Service Unavailable`**
Our service is temporarily unavailable, typically due to maintenance or high load. Try again in a few moments.

## Response Types

When checking the status of your generation requests using `get_result`, you'll receive one of these response types:

**`Ready`**
Your generation is complete and the result is available for download.

**`Pending`**
Your request is still being processed. Check back in a few moments.

**`Request Moderated`**
Your input (prompt or image) was flagged by our content moderation system before processing began.

**`Content Moderated`**
The generated output was flagged by our content moderation system after processing completed.

**`Task not found`**
The specified task ID does not exist or has expired.

**`Error`**
An error occurred during processing. Check the error details for more information.

## Moderation Responses

The moderation system can flag content at two stages, each with its own status:

| Status | Stage | What it means |
| - | - | - |
| `Request Moderated` | Before processing | Your input (prompt or image) was flagged at submission time, so the request was rejected. |
| `Content Moderated` | After processing | The generated output was flagged, so the result can't be delivered. |

In both cases `result` is `null` and the `details` field includes a `Moderation Reasons` array naming the categories that triggered the filter (for example `Violence`, `Sexual Content`, or `Self Harm`). Use these reasons to adjust the request or to show a message to your users.

```json theme={null}
{
  "id": "your-task-id",
  "status": "Request Moderated",
  "result": null,
  "progress": null,
  "details": {
    "Moderation Reasons": [
      "Violence",
      "Sexual Content",
      "Self Harm"
    ]
  },
  "preview": null
}
```

A `Content Moderated` response has the same shape, with `"status": "Content Moderated"`.

### Adjusting moderation sensitivity

You can control the moderation sensitivity using the `safety_tolerance` parameter when submitting generation requests. `0` is the strictest setting, and the accepted maximum depends on the model generation:

| Range | Applies to |
| - | - |
| 0–4 | FLUX 3 Video (all modes), FLUX 3 Image, FLUX 3.1 Image, and FLUX 3.1 Video |
| 0–5 | FLUX.2 endpoints, plus Erase, Deblur, Outpainting, and Virtual Try-On |
| 0–6 | FLUX.1-generation endpoints |

The default value is `2` everywhere. Lower values result in more aggressive content filtering, while higher values allow more content through. Sending a value above the endpoint's maximum returns a `422` validation error.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
