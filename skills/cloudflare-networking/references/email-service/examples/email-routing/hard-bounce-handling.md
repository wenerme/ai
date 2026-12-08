---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Detect hard bounce notifications and store recipients in Workers KV.
title: Hard bounce handling
image: https://developers.cloudflare.com/email-service/examples/email-routing/hard-bounce-handling/og.png?v=f99a6c6d7fdb1fa0
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/email-service/llms.txt
> Use this file to discover all available pages before exploring further.

# Hard bounce handling

Detect and handle hard bounce emails to maintain sender reputation and manage undeliverable addresses

This example detects hard bounce notifications and stores recipient addresses in Workers KV.

## Identify hard bounces

Hard bounces occur when an email cannot be delivered due to permanent reasons:

- Invalid email address: The email address does not exist
- Domain does not exist: The domain name is invalid or expired
- Email blocked: The recipient's server permanently rejects emails

Temporary delivery failures (soft bounces) — such as a full mailbox (`452 4.2.2`), a temporarily unavailable server, or rate limiting — should be retried rather than permanently suppressed. Refer to [Email deliverability](https://developers.cloudflare.com/email-service/concepts/deliverability/#bounces) and [Suppressions](https://developers.cloudflare.com/email-service/concepts/suppressions/#soft-bounces) for details.

## Configure bindings

Configure your worker to handle bounce notifications:

```jsonc
{
	"name": "bounce-handler",
	// Set this to today's date
	"compatibility_date": "2026-12-07",
	"send_email": [{ "name": "EMAIL" }],
	"kv_namespaces": [
		{
			"binding": "SUPPRESSION_LIST",
			"id": "your-kv-namespace-id",
		},
	],
}
```

```toml
name = "bounce-handler"
# Set this to today's date
compatibility_date = "2026-12-07"

[[send_email]]
name = "EMAIL"

[[kv_namespaces]]
binding = "SUPPRESSION_LIST"
id = "your-kv-namespace-id"
```

## Detect hard bounces

```javascript
import * as PostalMime from "postal-mime";

export default {
	async email(message, env, ctx) {
		// Parse the raw email message
		const parser = new PostalMime.default();
		const rawEmail = new Response(message.raw);
		const email = await parser.parse(await rawEmail.arrayBuffer());

		// Check if this is a bounce notification
		if (isBounceNotification(email)) {
			const bounceInfo = await parseBounceInfo(email);

			if (bounceInfo.type === "hard") {
				await handleHardBounce(bounceInfo, env);
				console.log(
					`Hard bounce processed for: ${bounceInfo.originalRecipient}`,
				);
				return;
			}
		}

		// Forward non-bounce emails normally
		await message.forward("admin@yourdomain.com");
	},
};

function isBounceNotification(email) {
	// Check common bounce indicators
	const subject = email.subject?.toLowerCase() || "";
	const fromAddress = email.from?.address?.toLowerCase() || "";

	// Common bounce indicators
	const bounceSubjects = [
		"mail delivery failed",
		"undelivered mail returned to sender",
		"delivery status notification",
		"returned mail",
		"mail system error",
	];

	const bounceFromPatterns = [
		"mailer-daemon",
		"mail-daemon",
		"postmaster",
		"noreply",
		"bounce",
	];

	return (
		bounceSubjects.some((phrase) => subject.includes(phrase)) ||
		bounceFromPatterns.some((pattern) => fromAddress.includes(pattern))
	);
}

async function parseBounceInfo(email) {
	const text = email.text || "";
	const html = email.html || "";
	const content = text + " " + html;

	// Extract original recipient email
	const recipientMatch =
		content.match(/(?:to|for|recipient):\s*([^\s<]+@[^\s>]+)/i) ||
		content.match(/([^\s<]+@[^\s>]+)/);

	const originalRecipient = recipientMatch ? recipientMatch[1] : null;

	// Determine bounce type based on content
	const hardBounceIndicators = [
		"user unknown",
		"no such user",
		"invalid recipient",
		"recipient address rejected",
		"mailbox unavailable",
		"domain not found",
		"5.1.1", // SMTP error code for bad destination mailbox
		"5.1.2", // SMTP error code for bad destination system
		"5.4.1", // SMTP error code for no answer from host
	];

	const isHardBounce = hardBounceIndicators.some((indicator) =>
		content.toLowerCase().includes(indicator.toLowerCase()),
	);

	return {
		type: isHardBounce ? "hard" : "soft",
		originalRecipient,
		reason: extractBounceReason(content),
		timestamp: new Date().toISOString(),
	};
}

function extractBounceReason(content) {
	// Extract the specific error message
	const reasonPatterns = [
		/diagnostic[- ]code:\s*(.+)/i,
		/reason:\s*(.+)/i,
		/error:\s*(.+)/i,
		/(5\.\d+\.\d+[^.\n]*)/i,
	];

	for (const pattern of reasonPatterns) {
		const match = content.match(pattern);
		if (match) {
			return match[1].trim().split("\n")[0]; // Take first line only
		}
	}

	return "Unknown bounce reason";
}

async function handleHardBounce(bounceInfo, env) {
	if (!bounceInfo.originalRecipient) {
		console.log("Could not extract original recipient from bounce");
		return;
	}

	// Add to suppression list in KV
	await env.SUPPRESSION_LIST.put(
		bounceInfo.originalRecipient,
		JSON.stringify({
			type: "hard_bounce",
			reason: bounceInfo.reason,
			timestamp: bounceInfo.timestamp,
			status: "suppressed",
		}),
		{
			metadata: {
				bounceType: "hard",
				addedDate: bounceInfo.timestamp,
			},
		},
	);

	console.log(
		`Added ${bounceInfo.originalRecipient} to suppression list: ${bounceInfo.reason}`,
	);
}
```

## Test the handler

Create a test bounce notification:

```bash
curl --request POST 'http://localhost:8787/cdn-cgi/local/email' \
  --url-query 'from=mailer-daemon@example.com' \
  --url-query 'to=bounce-handler@yourdomain.com' \
  --header 'Content-Type: application/json' \
  --data-raw 'From: Mail Delivery Subsystem <mailer-daemon@example.com>
To: bounce-handler@yourdomain.com
Subject: Mail delivery failed: returning message to sender
Date: Wed, 28 Aug 2024 10:30:00 +0000
Message-ID: <bounce123@example.com>

This message was created automatically by mail delivery software.

A message that you sent could not be delivered to one or more of its
recipients. This is a permanent error. The following address(es) failed:

  nonexistent@example.com
    SMTP error from remote mail server after RCPT TO:<nonexistent@example.com>:
    host mx.example.com [192.168.1.1]: 550 5.1.1 User unknown

------ This is a copy of the message, including all the headers. ------

Return-path: <sender@yourdomain.com>
From: sender@yourdomain.com
To: nonexistent@example.com
Subject: Welcome to our service
Message-ID: <original123@yourdomain.com>

Welcome! Thanks for signing up.'
```

## Check the suppression list

Add a utility function to check if an email is suppressed before sending:

```javascript
async function isEmailSuppressed(email, env) {
	const suppressionEntry = await env.SUPPRESSION_LIST.get(email);

	if (suppressionEntry) {
		const data = JSON.parse(suppressionEntry);
		console.log(`Email ${email} is suppressed: ${data.reason}`);
		return true;
	}

	return false;
}

// Use before sending emails
export async function sendEmail(recipient, subject, content, env) {
	if (await isEmailSuppressed(recipient, env)) {
		console.log(`Skipping email to suppressed address: ${recipient}`);
		return { success: false, reason: "suppressed" };
	}

	// Proceed with email sending
	// ... your email sending logic
}
```

## Best practices

1. **Monitor bounce rates**: Track bounce rates to maintain good sender reputation
2. **Automatic cleanup**: Regularly review and clean suppression lists
3. **Double opt-in**: Use double opt-in to reduce invalid addresses
4. **Retry logic**: Implement appropriate retry logic for soft bounces
5. **Logging**: Log all bounce handling for debugging and analytics

## Next steps

- Review [email authentication](https://developers.cloudflare.com/email-service/concepts/email-authentication/) to improve deliverability
- Set up [metrics and analytics](https://developers.cloudflare.com/email-service/observability/metrics-analytics/) to monitor bounce rates
- Implement [spam filtering](https://developers.cloudflare.com/email-service/examples/email-routing/spam-filtering/) for incoming emails

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/email-service/examples/email-routing/hard-bounce-handling/#page","headline":"Hard bounce handling","description":"Detect hard bounce notifications and store recipients in Workers KV.","url":"https://developers.cloudflare.com/email-service/examples/email-routing/hard-bounce-handling/","inLanguage":"en","image":"https://developers.cloudflare.com/email-service/examples/email-routing/hard-bounce-handling/og.png?v=f99a6c6d7fdb1fa0","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
