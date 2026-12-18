---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: How Security Insights scans your account and produces security findings.
title: How it works
image: https://developers.cloudflare.com/security/security-insights/how-it-works/og.png?v=462a8fa79eefbebc
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/security/llms.txt
> Use this file to discover all available pages before exploring further.

# How it works

Cloudflare runs regular security scans on your account. These scans check your Cloudflare account settings, DNS record configurations, and product configurations — such as SSL/TLS, WAF, and Access — across all domains in your account.

Each scan compares your current configuration against a set of ideal product configurations that indicate a strong security posture. When your configuration does not match an ideal configuration for one or more checks, the scan produces a **Security Insight** — a finding that represents a potential risk.

The [list of insights](https://developers.cloudflare.com/security/security-insights/) may include potential security threats, vulnerabilities, compliance risks, insecure configurations, or any other identified risks.

Note

Security Insights also checks [non-proxied (DNS-only) hostnames](https://developers.cloudflare.com/dns/proxy-status/#dns-only-records). Because these records are not routed through Cloudflare, they do not benefit from Cloudflare's application security features.

## Scan properties

Each insight has the following properties:

- **Severity**: The security risk of the insight. The severity values are: *Low*, *Moderate*, and *Critical*. The higher the severity level, the higher the risk of threat to your environment.
- **Insight**: The insight description detailing the current configuration that is causing the risk or vulnerability.
- **Risk**: A description of the risk associated with not addressing the issue.
- **Type**: The insight category.

For a full list of insight types and their descriptions, refer to [Security Insights](https://developers.cloudflare.com/security/security-insights/).

## Scan frequency

Cloudflare performs scans automatically for all accounts and zones by default. On-demand scans are available on all plans:

| Plan | Scan Frequency | On-Demand |
| --- | --- | --- |
| Free | Every 7 days | Yes |
| Pro and Business | Every 3 days | Yes |
| Enterprise | Daily | Yes |

Caution

Automated scans for Free accounts may be paused due to account inactivity. To ensure scans continue to run, regularly review Security Insights in the Cloudflare dashboard or through the [API](https://developers.cloudflare.com/api/resources/security_center/).

## Enable or disable scans

Automatic Security Insights scans are enabled by default. This setting applies to the entire account, including all its zones. Turning scans on resumes automatic scanning. It does not start an on-demand scan.

To change this setting, you need permission to manage scan settings. Refer to [Roles and permissions](https://developers.cloudflare.com/security/security-insights/roles-and-permissions/).

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com), go to the **Security Insights** page. [Go to **Security insights** ↗](https://dash.cloudflare.com/?to=/:account/security-center)
2. Change the scan setting:
   - To turn off automatic scans, under **Disable Security Center scans**, select **Disable scans**.
   - To turn on automatic scans, under **Enable Security Center scans**, select **Enable scans**.
3. Confirm the setting changed. When scans are enabled, the page offers **Disable scans**. When scans are disabled, it offers **Enable scans**.

Use an [API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) with **Account Security Center Insights Edit** permission scoped to your account. A zone-scoped token cannot change this account-level setting.

1. To check the current setting, send a `GET` request:<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>Account Security Center Insights Write</code>
   - <code>Account Security Center Insights Read</code></details>

   *Retrieves Account Statebash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/security-center/state" \
   	--request GET \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
   ```

2. To turn on automatic scans, send a `PUT` request with `scans_enabled` set to `true`:<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>Account Security Center Insights Write</code></details>

   *Updates Account Statebash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/security-center/state" \
   	--request PUT \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
   	--json '{
   		"scans_enabled": true
   	}'
   ```

   To turn off automatic scans, use the same endpoint with `scans_enabled` set to `false`:<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>Account Security Center Insights Write</code></details>

   *Updates Account Statebash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/security-center/state" \
   	--request PUT \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
   	--json '{
   		"scans_enabled": false
   	}'
   ```

3. Confirm that the response returns the intended value in `result.scans_enabled`. Both `GET` and `PUT` return the account's scan state. The `scans_enabled` boolean is required in every `PUT` request.

[Install and sign in to the Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/). If you use an API token, it must have **Account Security Center Insights Edit** permission scoped to your account. A zone-scoped token cannot change this account-level setting.

1. Select the account to manage:

   ```sh
   export CLOUDFLARE_ACCOUNT_ID=<ACCOUNT_ID>
   ```

2. Check the current setting:

   ```sh
   cf security-insights state get
   ```

3. To turn on automatic scans, set `--scans-enabled` to `true`:

   ```sh
   cf security-insights state update --scans-enabled true
   ```

   To turn off automatic scans, set `--scans-enabled` to `false`:

   ```sh
   cf security-insights state update --scans-enabled false
   ```

4. Confirm that `scans_enabled` in the returned JSON matches the intended setting. You can also run `cf security-insights state get` again to check.

1) [Set up the Cloudflare Terraform provider](https://developers.cloudflare.com/terraform/get-started/set-up-the-provider/). Authenticate with an API token that has **Account Security Center Insights Edit** permission scoped to your account.
2) Add the following account-level resource to your Terraform configuration:

   ```hcl
   resource "cloudflare_security_insights_configuration" "account" {
     account_id    = "<ACCOUNT_ID>"
     scans_enabled = true
   }
   ```

   To turn off automatic scans, set `scans_enabled = false`. To turn them on, set `scans_enabled = true`.
3) Review and apply the change:

   ```sh
   terraform plan
   terraform apply
   ```

4) In the dashboard, confirm that the available action changes to **Disable scans** when enabled, or **Enable scans** when disabled. You can also check `result.scans_enabled` with the `GET` request in the API tab.

Removing this resource or running `terraform destroy` only removes it from Terraform state. It does not turn off scans. To turn off scans, apply `scans_enabled = false` before removing the resource.

## Start a new scan

Accounts on all plans can start on-demand scans, subject to [Roles and permissions](https://developers.cloudflare.com/security/security-insights/roles-and-permissions/). Each account can start up to five on-demand scans in a rolling 24-hour window. Account-wide and zone-scoped scans share this quota.

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com), go to the **Security Insights** page. [Go to **Security insights** ↗](https://dash.cloudflare.com/?to=/:account/security-center)
2. Select **Scan now** > **Full scan** to scan the account. To narrow the scan, select **By insight** or **By insight type**, then select an option.
3. [Review Security Insights](https://developers.cloudflare.com/security/security-insights/review-insights/) for the account.

To start a full account scan through the API, send a `POST` request with an empty JSON object. Use an API token with **Account Security Center Insights Edit** permission scoped to the account:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Account Security Center Insights Write</code>

</details>

*Start On-Demand Account Scanbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/security-center/insights/scans" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '	{}'
```

The response returns the new scan ID in `result.scan_id`.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/security/security-insights/how-it-works/#page","headline":"How it works","description":"How Security Insights scans your account and produces security findings.","url":"https://developers.cloudflare.com/security/security-insights/how-it-works/","inLanguage":"en","image":"https://developers.cloudflare.com/security/security-insights/how-it-works/og.png?v=462a8fa79eefbebc","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
