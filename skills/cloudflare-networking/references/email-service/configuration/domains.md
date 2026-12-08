---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure and verify DNS records for Email Service sending and routing on your domain.
title: Domain configuration
image: https://developers.cloudflare.com/email-service/configuration/domains/og.png?v=4871d876f74d072f
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/email-service/llms.txt
> Use this file to discover all available pages before exploring further.

# Domain configuration

Configure domains for Cloudflare Email Service, manage DNS records, and verify domain setup for both email sending and routing.

Configure your domains to work with Cloudflare Email Service. This includes DNS record management, domain verification, and advanced domain settings.

## Automatic DNS configuration

Cloudflare can configure all required DNS records for you when you onboard a domain onto Email Sending or Email Routing.

Before using Email Sending, configure your domain.

1. In the Cloudflare dashboard, go to **Compute** > **Email Service** > **Email Sending**. [Go to **Email Sending** ↗](https://dash.cloudflare.com/?to=/:account/email-service/sending)
2. Select **Onboard Domain**.
3. Choose a domain from your Cloudflare account. Optionally review the DNS records that Cloudflare adds for your sending domain ( `<DOMAIN>`):
   - `MX` records on `cf-bounce.<DOMAIN>` to route bounce emails to Cloudflare.
   - `TXT` record for SPF on `cf-bounce.<DOMAIN>` to authorize sending emails.
   - `TXT` record for DKIM on `cf-bounce._domainkey.<DOMAIN>` to authenticate emails sent from your domain.
   - `TXT` record for DMARC on `_dmarc.<DOMAIN>` ( `v=DMARC1; p=reject;`). Cloudflare adds this record only if no DMARC record already exists, and leaves existing DMARC records unchanged.
4. Select **Done**.

Note

DNS changes can take up to 24 hours to propagate globally, but usually complete within 5-15 minutes for domains using Cloudflare DNS.

Once your domain is onboarded, you can start sending emails.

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

## DNS record configuration details

Cloudflare automatically configures required DNS records for both email sending and routing when you onboard a domain onto Email Service. Here are the specific details of the DNS records configured:

### Sending records

These records authenticate your outbound emails. Email Sending creates DNS records on a `cf-bounce.` subdomain of your domain to handle bounce processing. These are separate from the records used by Email Routing.

**Purpose**: Route bounce emails back to Cloudflare for processing.

```txt
MX cf-bounce.yourdomain.com route1.mx.cloudflare.net
MX cf-bounce.yourdomain.com route2.mx.cloudflare.net
MX cf-bounce.yourdomain.com route3.mx.cloudflare.net
```

**Configuration:**

- **Type**: MX
- **Name**: `cf-bounce` (subdomain)
- **Mail server**: Cloudflare MX servers
- **Priority**: Assigned automatically by Cloudflare

**Purpose**: Authorizes Cloudflare to send emails on behalf of your domain.

```txt
TXT cf-bounce.yourdomain.com "v=spf1 include:_spf.mx.cloudflare.net ~all"
```

**Configuration:**

- **Type**: TXT
- **Name**: `cf-bounce` (subdomain)
- **Value**: `v=spf1 include:_spf.mx.cloudflare.net ~all`
- **TTL**: Auto

**Purpose**: Provides cryptographic authentication for your emails.

```txt
TXT cf-bounce._domainkey.yourdomain.com "v=DKIM1; h=sha256; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA..."
```

**Configuration:**

- **Type**: TXT
- **Name**: `cf-bounce._domainkey` (selector managed by Cloudflare)
- **Value**: DKIM public key (provided by Cloudflare)
- **TTL**: Auto

**Purpose**: Sets policy for email authentication failures.

```txt
TXT _dmarc.yourdomain.com "v=DMARC1; p=reject;"
```

**Configuration:**

- **Type**: TXT
- **Name**: `_dmarc`
- **Value**: DMARC policy
- **TTL**: Auto

Cloudflare adds this record only if the domain has no DMARC record. If a DMARC record already exists, Cloudflare keeps it unchanged.

The DMARC record is not locked, so you can edit or delete it in **DNS** > **Records**. Cloudflare does not overwrite your changes.

**Policy options:**

- `p=none` - Monitor only
- `p=quarantine` - Quarantine suspicious emails
- `p=reject` - Reject unauthenticated emails

**Choose a policy:**

- If Email Service is the only service that sends email for the domain, keep the default `p=reject` policy.
- If other services also send email for the domain, change the policy to `p=none` until their mail passes SPF or DKIM alignment. Then move to `p=quarantine` and `p=reject`. Refer to [DMARC deployment strategy](https://developers.cloudflare.com/email-service/concepts/email-authentication/#dmarc-domain-based-message-authentication-reporting--conformance).

### Routing records

These records route incoming emails to Cloudflare and authenticate forwarded emails. Email Routing DNS records are configured on the root domain.

**Purpose**: Route incoming emails to Cloudflare's mail servers.

```txt
MX yourdomain.com route1.mx.cloudflare.net
MX yourdomain.com route2.mx.cloudflare.net
MX yourdomain.com route3.mx.cloudflare.net
```

**Configuration:**

- **Type**: MX
- **Name**: `@` (root domain)
- **Mail server**: Cloudflare routing MX servers
- **Priority**: Assigned automatically by Cloudflare

**Purpose**: Authorizes Cloudflare to forward emails on behalf of your domain.

```txt
TXT yourdomain.com "v=spf1 include:_spf.mx.cloudflare.net ~all"
```

**Configuration:**

- **Type**: TXT
- **Name**: `@` (root domain)
- **Value**: `v=spf1 include:_spf.mx.cloudflare.net ~all`
- **TTL**: Auto

Existing SPF records

If you have existing SPF records, merge them: `v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all`.

SPF records are limited to 10 DNS lookups total. If merging pushes you over the limit, consider flattening the record or removing non-essential `include:` entries.

**Purpose**: Provides cryptographic authentication for forwarded emails.

```txt
TXT cf2024-1._domainkey.yourdomain.com "v=DKIM1; h=sha256; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA..."
```

**Configuration:**

- **Type**: TXT
- **Name**: `cf2024-1._domainkey` (selector provided by Cloudflare)
- **Value**: DKIM public key (provided by Cloudflare)
- **TTL**: Auto

**Separate from sending DKIM** - Email Routing uses its own DKIM selector (`cf2024-1._domainkey`) and keys, distinct from the sending DKIM selector (`cf-bounce._domainkey`).

## Domain verification

Email Sending and Email Routing have separate DNS records and separate settings pages where you can verify their status.

### Verify Email Sending records

1. Go to **Compute** > **Email Service** > **Email Sending** > **Settings**.
2. The **DNS records** section shows all sending-related records:
   - **MX records** on `cf-bounce.yourdomain.com`
   - **SPF record** on `cf-bounce.yourdomain.com`
   - **DKIM record** on `cf-bounce._domainkey.yourdomain.com`
   - **DMARC record** on `_dmarc.yourdomain.com`
3. Each record shows either a **Locked** or **Unlocked** status. Both states indicate the record is configured correctly; the status reflects whether Email Service is managing the record. Refer to [Locked DNS records](#locked-dns-records) for more information.

### Verify Email Routing records

1. Go to **Compute** > **Email Service** > **Email Routing** > **Settings**.
2. The **DNS records** section shows all routing-related records:
   - **MX records** on `yourdomain.com`
   - **SPF record** on `yourdomain.com`
   - **DKIM record** on `cf2024-1._domainkey.yourdomain.com`
3. Each record shows either a **Locked** or **Unlocked** status. Both states indicate the record is configured correctly; the status reflects whether Email Service is managing the record. Refer to [Locked DNS records](#locked-dns-records) for more information.

### If records are not configured

- Wait 5-15 minutes for DNS propagation.
- Check DNS configuration in your domain's **DNS** > **Records** settings.

### Locked DNS records

When Email Service onboarding succeeds, the DNS records it manages are locked to prevent accidental changes that would break mail flow. Locked records show a **Locked** status in the dashboard and cannot be edited or deleted from **DNS** > **Records** until they are unlocked.

Only Email Routing records on the root domain (MX, SPF, and DKIM) support unlocking. Email Sending records on the `cf-bounce` subdomain stay managed by Email Service for the lifetime of the domain configuration.

To unlock an Email Routing record:

1. Go to **Compute** > **Email Service** > **Email Routing**. [Go to **Email Routing** ↗](https://dash.cloudflare.com/?to=/:account/email-service/routing)
2. Select the domain, then open **Settings**.
3. Locate the record in the **DNS records** section and select **Unlock**.

If you want to migrate to a different email provider without interrupting mail delivery, unlock the routing records first, add the new provider's records alongside them, and verify the new setup. Then remove Cloudflare's unlocked `MX` records and wait at least their TTL (5 minutes when left at `Auto`, or longer if customized) while Email Routing stays enabled so senders with cached records can still deliver mail. Once that TTL expires, disable Email Routing to remove the remaining managed records and stop inbound processing.

### `_dc-mx` DNS responses

This section applies only if your MX records point to hostnames that are proxied through Cloudflare.

When an MX record on your domain points to a hostname that is proxied through Cloudflare, mail delivery to that hostname would normally fail because the Cloudflare proxy does not handle SMTP. To avoid this, Cloudflare automatically inserts a `_dc-mx.<hash>.example.com` record that resolves directly to the origin IP. Sending mail servers follow this record to bypass the proxy and reach the origin.

For more information, refer to [DNS troubleshooting: `_dc-mx` and `dc-` subdomains](https://developers.cloudflare.com/dns/manage-dns-records/troubleshooting/unexpected-dns-records/#_dc-mx-and-dc--subdomains).

### Verification troubleshooting

**Issue**: Records show as "Not Found" immediately after adding.

**Solution**:

- Wait 5-15 minutes for DNS propagation
- Check propagation status: `dig TXT yourdomain.com`
- Cloudflare domains propagate faster than external domains

**Check propagation globally:**

```bash
# Check sending SPF record
dig TXT cf-bounce.yourdomain.com | grep spf

# Check routing SPF record
dig TXT yourdomain.com | grep spf

# Check sending DKIM record
dig TXT cf-bounce._domainkey.yourdomain.com

# Check routing DKIM record
dig TXT cf2024-1._domainkey.yourdomain.com

# Check routing MX records
dig MX yourdomain.com

# Check sending MX records (bounce handling)
dig MX cf-bounce.yourdomain.com
```

**Issue**: Existing DNS records conflict with Email Service.

**SPF conflicts:**

- Merge existing SPF records
- Remove duplicate `v=spf1` entries
- Ensure only one SPF record exists

**MX conflicts:**

- Email Routing requires Cloudflare MX records
- Remove or update existing MX records
- Cannot use Email Routing with external mail servers

**DKIM conflicts:**

- Use different selectors for different services
- `cf-bounce._domainkey` for Email Sending
- `cf2024-1._domainkey` for Email Routing
- `google._domainkey` for Google Workspace

## Domain management

Email Sending and Email Routing are managed separately. Removing one does not affect the other.

### Remove a domain from Email Sending

1. Go to **Compute** > **Email Service** > **Email Sending**. [Go to **Email Sending** ↗](https://dash.cloudflare.com/?to=/:account/email-service/sending)
2. Select the domain to remove, then open **Settings**.
3. Select **Remove Domain** and confirm the action.

Removing a domain from Email Sending deletes the managed `MX` and SPF records on `cf-bounce.<DOMAIN>` and the DKIM record on `cf-bounce._domainkey.<DOMAIN>`, and stops all outbound email sending from the domain. Email Service leaves any DMARC record on `_dmarc.<DOMAIN>` intact.

### Remove a domain from Email Routing

MTA-STS prerequisite

If your domain enforces [MTA-STS](https://developers.cloudflare.com/email-service/configuration/mta-sts/#change-mx-providers-with-mta-sts-enabled) (`mode: enforce`), update your policy to authorize both providers' `MX` hosts (or switch to `mode: testing`), update the `_mta-sts` policy `id`, and wait for cached policies (`max_age`) to refresh before changing `MX` records.

1. Go to **Compute** > **Email Service** > **Email Routing**. [Go to **Email Routing** ↗](https://dash.cloudflare.com/?to=/:account/email-service/routing)
2. Select the domain to remove, then open **Settings**.
3. Select **Disable Email Routing** and confirm the action.

Disabling Email Routing on a domain stops processing incoming emails and removes every routing-related DNS record (`MX`, SPF, DKIM) that Email Service added to the root domain.

If you plan to switch to a different email provider without interrupting mail flow:

1. [Unlock the routing records](#locked-dns-records) and add the new provider's DNS records alongside them.
2. Verify the new setup, then remove Cloudflare's unlocked `MX` records.
3. Wait at least the Cloudflare `MX` record TTL (5 minutes if left at `Auto`, or longer if customized) while Email Routing remains enabled so senders with cached records continue delivering mail.
4. In **Email Routing** > **Settings**, select **Disable Email Routing** to remove the remaining managed SPF and DKIM records and stop inbound processing.

Note

Unlocking an Email Service-created record and editing it to point to another provider does not remove its association with Email Service. The record will still be treated as managed by Email Service and will be deleted when you disable Email Routing.

### Move to Email Routing from another provider

If your domain has `MX` records from another provider, Email Routing onboarding fails with error 2008, "Non-Cloudflare MX records exist". Follow these steps to switch.

MTA-STS prerequisite

If your domain enforces [MTA-STS](https://developers.cloudflare.com/email-service/configuration/mta-sts/#change-mx-providers-with-mta-sts-enabled) (`mode: enforce`), update your policy to authorize both providers' `MX` hosts (or switch to `mode: testing`), update the `_mta-sts` policy `id`, and wait for cached policies (`max_age`) to refresh before changing `MX` records.

1. Add and verify your destination addresses. Destination addresses belong to the account and can be added before onboarding. Refer to [Route emails](https://developers.cloudflare.com/email-service/get-started/route-emails/) for details. [Go to **Email Routing** ↗](https://dash.cloudflare.com/?to=/:account/email-service/routing)
2. In the Cloudflare dashboard, go to **DNS** > **Records** and delete your provider's `MX` records. Complete step 3 immediately after — there is a brief window where no `MX` records exist. Most senders retry delivery and succeed once Cloudflare's records propagate, typically within minutes. DNS resolvers cache the absence of `MX` records for the zone's SOA negative-cache TTL (30 minutes with Cloudflare's default [SOA settings](https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types/#soa), or up to 60 minutes on Enterprise zones with custom SOA values); sending mail servers pick up the new `MX` records on their next delivery retry after that cache expires.

   If you no longer send through your current provider, you can also remove its SPF `include:` entry and DKIM records at this point. If you continue to send through it, keep its SPF `include:` and leave its DKIM records in place. DKIM selectors use different names and do not conflict.
3. Enable Email Routing for your domain. Cloudflare adds the required `MX` records and a DKIM record at `cf2024-1._domainkey.<yourdomain>`. If no SPF record exists, Cloudflare also adds one. If you already have an SPF record, add the Cloudflare `include:` manually — refer to [Routing records](#routing-records) for the correct value.
4. Create your routing rules immediately. When the `MX` records point to Cloudflare, mail to an address with no matching rule is rejected with "Address does not exist", and the sender does not retry.

Keep your previous email provider account open until at least the old `MX` records' TTL has elapsed after you delete them. Sending mail servers with cached `MX` records continue delivering to the previous provider until those cached records expire, so keeping the account open ensures those messages arrive in your previous mailbox instead of being lost.

### Transfer domain ownership

1. The domain must remain in the same Cloudflare account.
2. DNS records are tied to the account, not to specific users.
3. Use Cloudflare account-level permissions to manage access.

## Drop suppressed recipients

**Drop suppressed recipients** controls suppression handling for one sending domain. The setting is off by default.

When the setting is off, a message containing any [suppressed recipient](https://developers.cloudflare.com/email-service/concepts/suppressions/) fails. The REST API returns `400`, the Workers binding throws `E_RECIPIENT_SUPPRESSED`, and SMTP rejects the message.

When the setting is on, Email Service removes suppressed recipients and processes the remaining recipients.

To turn on the setting:

1. In the Cloudflare dashboard, go to **Compute** > **Email Service** > **Email Sending**. [Go to **Email Sending** ↗](https://dash.cloudflare.com/?to=/:account/email-service/sending)
2. Select the sending domain, then open **Settings**.
3. Turn on **Drop suppressed recipients**.

## Email preview

Turn on **Email preview** to store sent messages so you can inspect their content in the [Activity log](https://developers.cloudflare.com/email-service/observability/logs/#message-preview). Previews cover messages sent while the setting is turned on and are retained for about seven days.

New sending domains have **Email preview** turned on automatically. To change the setting for a domain:

1. Go to **Compute** > **Email Service** > **Email Sending**. [Go to **Email Sending** ↗](https://dash.cloudflare.com/?to=/:account/email-service/sending)
2. Select the domain, then open **Settings**.
3. Toggle **Enable email preview**.

## Next steps

- **[Send emails API](https://developers.cloudflare.com/email-service/api/send-emails/)**: Workers binding and REST API reference
- **[Domain authentication (DKIM and SPF)](https://developers.cloudflare.com/email-service/concepts/email-authentication/)**: Learn about SPF, DKIM, and DMARC
- **[Deliverability](https://developers.cloudflare.com/email-service/concepts/deliverability/)**: Optimize email delivery

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/email-service/configuration/domains/#page","headline":"Domain configuration","description":"Configure and verify DNS records for Email Service sending and routing on your domain.","url":"https://developers.cloudflare.com/email-service/configuration/domains/","inLanguage":"en","image":"https://developers.cloudflare.com/email-service/configuration/domains/og.png?v=4871d876f74d072f","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
