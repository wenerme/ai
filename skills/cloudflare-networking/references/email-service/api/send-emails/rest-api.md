---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Email Sending REST API requests, responses, authentication, and errors.
title: REST API
image: https://developers.cloudflare.com/email-service/api/send-emails/rest-api/og.png?v=a3dd3c9e3f6f70ef
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/email-service/llms.txt
> Use this file to discover all available pages before exploring further.

# REST API

The REST API allows you to send emails from any application using a standard HTTP request to `POST /accounts/{account_id}/email/sending/send`. Use it from any backend, serverless function, or CI/CD pipeline — no Cloudflare Workers binding is required.

For the full OpenAPI specification, refer to the [Email Sending API reference](https://developers.cloudflare.com/api/resources/email_sending/methods/send/).

Cloudflare also provides official SDKs for the REST API: [Node](https://developers.cloudflare.com/api/node/), [Python](https://developers.cloudflare.com/api/python/), and [Go](https://developers.cloudflare.com/api/go/).

## Authentication

Authenticate with a [Cloudflare API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) that has permission to send emails. Include it in the `Authorization` header:

```txt
Authorization: Bearer <API_TOKEN>
```

## Request example

```bash
curl "https://api.cloudflare.com/client/v4/accounts/{account_id}/email/sending/send" \
  --header "Authorization: Bearer <API_TOKEN>" \
  --header "Content-Type: application/json" \
  --data '{
    "to": "recipient@example.com",
    "from": "welcome@yourdomain.com",
    "subject": "Welcome to our service!",
    "html": "<h1>Welcome!</h1><p>Thanks for signing up.</p>",
    "text": "Welcome! Thanks for signing up."
  }'
```

For multiple recipients, CC/BCC, and named addresses, refer to [Specify recipients](https://developers.cloudflare.com/email-service/examples/email-sending/recipients/).

## Attachments

Send files by including base64-encoded content in the `attachments` array. The total message size must not exceed **25 MiB** (including attachments).

Replace `<BASE64_FILE_CONTENT>` with the complete base64 encoding of your file. For example, run `base64 -w 0 invoice.pdf` on Linux or `base64 -i invoice.pdf` on macOS.

```bash
curl "https://api.cloudflare.com/client/v4/accounts/{account_id}/email/sending/send" \
  --header "Authorization: Bearer <API_TOKEN>" \
  --header "Content-Type: application/json" \
  --data '{
    "to": "customer@example.com",
    "from": "invoices@yourdomain.com",
    "subject": "Your Invoice",
    "html": "<h1>Invoice attached</h1><p>Please find your invoice attached.</p>",
    "attachments": [
      {
        "content": "<BASE64_FILE_CONTENT>",
        "filename": "invoice-12345.pdf",
        "type": "application/pdf",
        "disposition": "attachment"
      }
    ]
  }'
```

For inline images and file uploads, refer to [Email attachments](https://developers.cloudflare.com/email-service/examples/email-sending/email-attachments/).

## Custom headers

Set custom headers for threading or tracking. Refer to the [email headers reference](https://developers.cloudflare.com/email-service/reference/headers/) for the full list of allowed headers.

```bash
curl "https://api.cloudflare.com/client/v4/accounts/{account_id}/email/sending/send" \
  --header "Authorization: Bearer <API_TOKEN>" \
  --header "Content-Type: application/json" \
  --data '{
    "to": "customer@example.com",
    "from": "support@yourdomain.com",
    "subject": "Re: Support request #12345",
    "html": "<p>Your support request has been updated.</p>",
    "headers": {
      "In-Reply-To": "<original-message-id@yourdomain.com>",
      "References": "<original-message-id@yourdomain.com>",
      "X-Case-ID": "12345"
    }
  }'
```

## Response

A successful response returns the message ID and the delivery status for each recipient:

```json
{
	"success": true,
	"errors": [],
	"messages": [],
	"result": {
		"message_id": "<aB3xK9mP2qR5sT8uV0wX1yZ4cD6fG7hJ9kL0@example.com>",
		"delivered": ["recipient@example.com"],
		"permanent_bounces": [],
		"queued": [],
		"suppressed_recipients": []
	}
}
```

- `message_id` - Message ID assigned by Email Sending. Email Sending does not preserve a `Message-ID` from your message headers. Use this value to refer to the message.
- `delivered` - Email addresses to which the message was delivered immediately
- `permanent_bounces` - Email addresses that permanently bounced
- `queued` - Email addresses for which delivery was queued for later
- `suppressed_recipients` - Email addresses dropped because they are on the [suppression list](https://developers.cloudflare.com/email-service/concepts/suppressions/). This list is populated only when [**Drop suppressed recipients**](https://developers.cloudflare.com/email-service/configuration/domains/#drop-suppressed-recipients) is on. When the setting is off, a request with a suppressed recipient fails instead.

An HTTP `200` response means Email Sending accepted the request. It does not guarantee delivery to the recipient. Email Sending can still reject an accepted message as spam without returning an error to the API caller. The [Activity log](https://developers.cloudflare.com/email-service/observability/logs/) records the final outcome as **Spam rejected**.

Workers binding vs REST API responses

Both APIs return the message ID of the sent email. The REST API returns it as `message_id` together with recipient-grouped delivery status. The [Workers binding](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/) returns only `messageId` from each `send()` call.

## Error responses

The REST API returns standard Cloudflare API error responses. A failed request returns an `errors` array with numeric error codes and machine-readable messages:

```json
{
	"success": false,
	"errors": [
		{
			"code": 10001,
			"message": "email.sending.error.invalid_request_schema"
		}
	],
	"messages": [],
	"result": null
}
```

The REST API returns the following error codes:

| HTTP status | Code | Message | Description |
| --- | --- | --- | --- |
| 400 | 10001 | `email.sending.error.invalid_request_schema` | Invalid request format |
| 400 | 10200 | `email.sending.error.email.too_big` | Email exceeds size limit |
| 400 | 10201 | `email.sending.error.email.no_content_length` | Missing content length |
| 400 | 10202 | `email.sending.error.email.invalid` | Invalid email content |
| 400 | 10205 | `email.sending.error.email.recipient_suppressed` | Suppressed recipient (when **Drop suppressed recipients** is off, or all recipients are suppressed) or suppressed sender |
| 401 | 10101 | `email.sending.error.authentication.unauthorized` | Missing or invalid API token |
| 401 | 10103 | `email.sending.error.authentication.bad_token_type` | Wrong token type for this endpoint |
| 403 | 10102 | `email.sending.error.authentication.forbidden` | Token lacks permission to send |
| 403 | 10105 | `email.sending.error.authentication.not_entitled` | Account not entitled to use Email Sending |
| 403 | 10203 | `email.sending.error.email.sending_disabled` | Sending disabled for this zone or account |
| 403 | 10204 | `email.sending.error.email.sender_not_configured` | Sender domain is not configured for Email Sending |
| 403 | 10207 | `email.sending.error.email.account_suspended` | Email Sending is paused for the account |
| 403 | 10208 | `email.sending.error.email.recipient_plan_restricted` | Account plan allows only verified destination addresses |
| 404 | 10000 | `email.sending.error.not_found` | Resource not found |
| 409 | 10206 | `email.sending.error.email.sending_not_ready` | Email Sending setup is still in progress. No email was sent. Retry later. |
| 429 | 10004 | `email.sending.error.throttled` | Rate limit exceeded |
| 500 | 10002 | `email.sending.error.internal_server` | Internal server error |
| 500 | 10003 | `email.sending.error.not_implemented` | Operation not implemented |
| 503 | 10100 | `email.sending.error.authentication.upstream` | Authentication service temporarily unavailable |

If a request returns HTTP `409` (`email.sending.error.email.sending_not_ready`), Email Sending setup for the domain is still in progress. No email was sent, so retry the request after setup completes.

Workers binding vs REST API errors

The REST API returns standard Cloudflare API numeric error codes, while the [Workers binding](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/) throws errors with string codes (for example, `E_SENDER_NOT_VERIFIED`). Refer to the [Workers API error codes table](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/#error-codes) for the string error codes.

## Related resources

- Refer to the [Email Sending API reference](https://developers.cloudflare.com/api/resources/email_sending/methods/send/) for the full request and response schemas.
- Refer to the [Email Sending Workers API](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/) for sending emails directly from Cloudflare Workers using bindings.
- Refer to [SMTP](https://developers.cloudflare.com/email-service/api/send-emails/smtp/) for sending from any SMTP-capable application or mail client.
- Review [email headers](https://developers.cloudflare.com/email-service/reference/headers/) for threading, list management, and custom tracking headers.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/email-service/api/send-emails/rest-api/#page","headline":"REST API","description":"Email Sending REST API requests, responses, authentication, and errors.","url":"https://developers.cloudflare.com/email-service/api/send-emails/rest-api/","inLanguage":"en","image":"https://developers.cloudflare.com/email-service/api/send-emails/rest-api/og.png?v=a3dd3c9e3f6f70ef","dateModified":"2026-12-14","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
