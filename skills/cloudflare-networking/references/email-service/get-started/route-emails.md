---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Forward incoming emails to existing mailboxes or process them with Workers using Email Service.
title: Route emails
image: https://developers.cloudflare.com/email-service/get-started/route-emails/og.png?v=8ea964ad5bdc8e19
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/email-service/llms.txt
> Use this file to discover all available pages before exploring further.

# Route emails

Set up email routing to forward incoming emails to existing mailboxes or process them with Workers.

Route incoming emails sent to your domain to existing mailboxes, Workers for processing, or other destinations.

Note

You must be using Cloudflare DNS to use Email Service.

## Set up your domain

Before using Email Routing, configure your domain.

Note

If your domain already has `MX` records from another email provider, onboarding fails with error `2008` ("Non-Cloudflare MX records exist"). Follow [Move to Email Routing from another provider](https://developers.cloudflare.com/email-service/configuration/domains/#move-to-email-routing-from-another-provider) instead of onboarding directly.

1. In the Cloudflare dashboard, go to **Compute** > **Email Service** > **Email Routing**. [Go to **Email Routing** ↗](https://dash.cloudflare.com/?to=/:account/email-service/routing)
2. Select **Onboard Domain**.
3. Choose a domain from your Cloudflare account. Optionally review the DNS records that Cloudflare will add to your root domain:
   - MX records to route incoming emails to Cloudflare.
   - TXT record for SPF to authorize email routing.
   - TXT record for DKIM to provide authentication for routed emails.
4. Select **Done**.

Note

DNS changes can take up to 24 hours to propagate globally, but usually complete within 5-15 minutes for domains using Cloudflare DNS.

Once your domain is onboarded, you can start routing emails.

## Route your first email

You can route your first email by setting up routing rules in the dashboard, or by processing emails with Workers.

The simplest way to route emails is forwarding them to existing email addresses.

### Add a destination address

Before you can create a routing rule, add and verify the destination address that will receive the forwarded emails. Destination addresses are managed at the account level and can be reused across domains.

1. In the Cloudflare dashboard, go to **Compute** > **Email Service** > **Email Routing** > **Destination Addresses**. [Go to **Email Routing** ↗](https://dash.cloudflare.com/?to=/:account/email-service/routing)
2. Under **Destination addresses**, enter the email address you want to use as a destination in the inline form and submit it.
3. Open the verification email Cloudflare sends to that address and select **Verify email address**.

For full details, refer to [Add a destination address](https://developers.cloudflare.com/email-service/configuration/destination-addresses/#add-a-destination-address).

### Create a routing rule

1. In the Cloudflare dashboard, go to **Compute** > **Email Service** > **Email Routing**. [Go to **Email Routing** ↗](https://dash.cloudflare.com/?to=/:account/email-service/routing)
2. Select the domain you want to create an email address for.
3. Select the **Routing Rules** tab.
4. Select **Create routing rule**.
5. Configure your first rule (for instance, forwarding emails to `support@yourdomain.com` to your personal email address):
   - **Email pattern**: Enter the local part of the email (for example, `support` for `support@yourdomain.com`), and select your domain
   - **Action**: Send to an email
   - **Destination**: Your personal email address (for example, `your-email@gmail.com`)
6. Select **Save**.

### Test your routing rule

Verify that your routing rule is working:

1. Send an email from another email account to your newly created address (for example, `support@yourdomain.com`). Send from an account that is different from the destination address. Some providers discard messages that appear to come from the same account they are being delivered to.
2. Check the destination inbox for the forwarded email.
3. If you do not see the email right away, check your spam folder.

Use Workers to process emails with custom logic before forwarding or responding.

### Prerequisites

Because this Worker calls `message.forward()`, the forwarding address must be a verified destination address on your Cloudflare account. Before you deploy or test the Worker, add and verify the destination address in the Cloudflare dashboard. To add and verify an address, refer to [Add a destination address](https://developers.cloudflare.com/email-service/configuration/destination-addresses/#add-a-destination-address).

### Create an email processing Worker

1. Create a new Worker project:

   ```sh
   npm create cloudflare@latest email-processor
   ```

   When prompted, select **"Hello World" Worker** as the template. Then navigate to the project directory:

   ```sh
   cd email-processor
   ```

2. Install the required package for creating email replies:

   ```sh
   npm install mimetext
   ```

3. Add the `nodejs_compat` compatibility flag to your Wrangler configuration file. This is required for the `mimetext` package:

   ```jsonc
   {
   	"compatibility_flags": ["nodejs_compat"],
   }
   ```

   ```toml
   compatibility_flags = [ "nodejs_compat" ]
   ```

4. Create your email handler in `src/index.ts`:

   ```ts
   import { EmailMessage } from "cloudflare:email";
   import { createMimeMessage } from "mimetext";

   // ============================================
   // Configuration - Update these values
   // ============================================
   const YOUR_DOMAIN = "yourdomain.com"; // Replace with your verified domain
   const FORWARD_TO_EMAIL = "your-team@example.com"; // Replace with a verified destination address on your account

   export default {
   	async email(message, env, ctx): Promise<void> {
   		const sender = message.from;
   		const recipient = message.to;
   		const subject = message.headers.get("subject") || "";

   		console.log(
   			`Processing email from ${sender} to ${recipient} with subject ${subject}`,
   		);

   		// Route based on recipient
   		if (recipient.includes("support@")) {
   			// Send auto-reply when the incoming email has a Message-ID
   			const messageId = message.headers.get("Message-ID");
   			if (messageId) {
   				const msg = createMimeMessage();
   				// Email Service populates References automatically to preserve the full thread chain
   				msg.setHeader("In-Reply-To", messageId);
   				msg.setSender({
   					name: "Support Team",
   					addr: `support@${YOUR_DOMAIN}`,
   				});
   				msg.setRecipient(message.from);
   				msg.setSubject(`Re: ${subject}`);

   				// Add plain text version
   				msg.addMessage({
   					contentType: "text/plain",
   					data: "Thank you for contacting support. Your ticket number is 123.\n\nA member of our support team will get back to you shortly.",
   				});

   				// Add HTML version
   				msg.addMessage({
   					contentType: "text/html",
   					data: "<p>Thank you for contacting support. Your ticket number is <strong>123</strong>.</p><p>A member of our support team will get back to you shortly.</p>",
   				});

   				const replyMessage = new EmailMessage(
   					`support@${YOUR_DOMAIN}`,
   					message.from,
   					msg.asRaw(),
   				);

   				await message.reply(replyMessage);
   			}

   			// Forward to support team
   			await message.forward(FORWARD_TO_EMAIL);
   		} else {
   			// Default: forward to admin
   			await message.forward(FORWARD_TO_EMAIL);
   		}
   	},
   } satisfies ExportedHandler<Env>;
   ```

   Update configuration

   Before deploying, update the constants at the top of the file:
   - `YOUR_DOMAIN`: Your verified domain from the Cloudflare dashboard
   - `FORWARD_TO_EMAIL`: A verified destination address on your Cloudflare account

   Calls to `message.forward()` fail if `FORWARD_TO_EMAIL` is not verified on your account. To add and verify an address, refer to [Add a destination address](https://developers.cloudflare.com/email-service/configuration/destination-addresses/#add-a-destination-address).

   To simulate incoming email before deploying, [test your Email Routing Worker locally](https://developers.cloudflare.com/email-service/observability/local-development/routing/).
5. Deploy your Worker:

   ```sh
   npm run deploy
   ```

### Configure routing to Worker

1. In the Cloudflare dashboard, go to **Compute** > **Email Service** > **Email Routing**. [Go to **Email Routing** ↗](https://dash.cloudflare.com/?to=/:account/email-service/routing)
2. Select the domain you want to configure routing for.
3. Select the **Routing Rules** tab.
4. Select **Create routing rule**.
5. Configure Worker routing:
   - **Email pattern**: Enter the local part of the email (for example, `support` for `support@yourdomain.com`), and select your domain
   - **Action**: Send to a Worker
   - **Worker**: Select your `email-processor` Worker
6. Select **Save**.

### Test your email routing

After configuring the routing rule, test that it works:

1. Send an email from your personal email account to the address you configured (for example, `support@yourdomain.com`).
2. Check your `FORWARD_TO_EMAIL` inbox for the forwarded email.
3. If the recipient email was `support@`, you should also receive an auto-reply at your personal email address.

## Next steps

Now that you can route emails, explore advanced features:

- **[Send outbound emails](https://developers.cloudflare.com/email-service/get-started/send-emails/)** - Send emails from your applications
- **[API reference](https://developers.cloudflare.com/email-service/api/route-emails/)** - Complete routing API documentation
- **[Examples](https://developers.cloudflare.com/email-service/examples/)** - Real-world routing patterns

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/email-service/get-started/route-emails/#page","headline":"Route emails","description":"Forward incoming emails to existing mailboxes or process them with Workers using Email Service.","url":"https://developers.cloudflare.com/email-service/get-started/route-emails/","inLanguage":"en","image":"https://developers.cloudflare.com/email-service/get-started/route-emails/og.png?v=8ea964ad5bdc8e19","dateModified":"2026-12-09","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
