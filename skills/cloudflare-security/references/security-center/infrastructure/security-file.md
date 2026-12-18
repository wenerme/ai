---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Create and manage your security.txt file through the Cloudflare dashboard, CLI, API, or Terraform.
title: Set up your security.txt file
image: https://developers.cloudflare.com/security-center/infrastructure/security-file/og.png?v=8f2a97b47365cd93
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/security-center/llms.txt
> Use this file to discover all available pages before exploring further.

# Set up your security.txt file

A [security.txt ↗︎](https://www.rfc-editor.org/rfc/rfc9116.html) file tells security researchers how to report vulnerabilities to your organization. Cloudflare stores one `security.txt` configuration per zone. You can manage it through the dashboard, Cloudflare CLI (`cf`), API, or Terraform.

When you turn on **Security.txt**, Cloudflare serves your file at `/.well-known/security.txt`. Turning it off preserves your configuration and sends requests for the file to your origin server. Deleting the file removes the configuration saved in Cloudflare.

## Before you begin

### Cloudflare CLI (cf)

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Zone Settings Write** permission for your zone. **Zone Settings Read** permission is sufficient to retrieve the configuration.

Replace `<ZONE_ID>` in the commands with your [zone ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).

### API

Use an [API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) with **Zone Settings Write** permission to create, update, or delete the configuration. **Zone Settings Read** permission is sufficient to retrieve it. Scope the token to the zone you want to manage.

Replace `$ZONE_ID` with your [zone ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/) and use your token as `$CLOUDFLARE_API_TOKEN` in these requests.

### Terraform

[Set up the Cloudflare Terraform provider](https://developers.cloudflare.com/terraform/get-started/set-up-the-provider/) with an API token that has **Zone Settings Write** permission for your zone.

## Create or update your security.txt file

1. In the Cloudflare dashboard, go to **Security** > **Settings**. [Go to **Settings** ↗](https://dash.cloudflare.com/?to=/:account/:zone/security/settings)
2. Filter by **Web application exploits**.
3. Under **Security.txt** > **Configurations**, select the edit icon.
4. Complete the required **Contact** and **Expires** fields and any [optional fields](#file-fields). Select **Add more** to add multiple contacts or links.
5. Select **Save**.
6. To publish the file, turn on the **Security.txt** toggle.

In the Cloudflare dashboard, under **Security.txt** > **Configurations**, select the download icon to download your `security.txt` file. You can also select **Download Security.txt** in the edit dialog.

Retrieve your current configuration as JSON with `cf security-txt get`. The response contains the field values, not the published `security.txt` file:

```sh
cf security-txt get --zone "<ZONE_ID>"
```

Create or replace the configuration with `cf security-txt update`:

```sh
cf security-txt update \
  --zone "<ZONE_ID>" \
  --enabled true \
  --contact "mailto:security@example.com" \
  --expires "2027-06-01T00:00:00Z" \
  --policy "https://example.com/security-policy" \
  --preferred-languages "en, de"
```

Replace the example values with your own [field values](#file-fields) and use a future expiration date. Repeat options such as `--contact` or `--policy` to supply multiple values. Include all fields you want to keep in each update. Omitted optional fields are cleared.

The `--enabled` option controls whether Cloudflare serves your `security.txt` file.

Use the [Retrieve security.txt](https://developers.cloudflare.com/api/resources/security_txt/methods/get/) endpoint to retrieve your configuration as JSON. The response contains the field values, not the published `security.txt` file.

*Retrieves security.txtbash*

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/security-center/securitytxt" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

Use the [Update security.txt](https://developers.cloudflare.com/api/resources/security_txt/methods/update/) endpoint to create or replace the configuration. Send structured JSON fields, not raw `security.txt` text:

*Updates security.txtbash*

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/security-center/securitytxt" \
	--request PUT \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"enabled": true,
		"contact": [
				"mailto:security@example.com"
		],
		"expires": "2027-06-01T00:00:00Z",
		"policy": [
				"https://example.com/security-policy"
		],
		"preferred_languages": "en, de"
	}'
```

Replace the example values with your own [field values](#file-fields) and use a future expiration date. Include all fields you want to keep in each `PUT` request. Omitted optional fields are cleared.

The `enabled` field controls whether Cloudflare serves your `security.txt` file.

1. Add a [`cloudflare_security_txt` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/security_txt) resource to your Terraform configuration. Replace `<ZONE_ID>` with your [zone ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/) and enter your [security.txt field values](#file-fields). Use a future expiration date.

   ```hcl
   resource "cloudflare_security_txt" "example" {
     zone_id = "<ZONE_ID>"
     enabled = true
     contact = ["mailto:security@example.com"]
     expires = "2027-06-01T00:00:00Z"

     policy              = ["https://example.com/security-policy"]
     preferred_languages = "en, de"
   }
   ```

2. (Optional) If your zone already has a `security.txt` configuration in Cloudflare, match the resource arguments to its current values and import it before applying changes. Use your zone ID as the import identifier:

   ```sh
   terraform import cloudflare_security_txt.example '<ZONE_ID>'
   ```

3. Review and apply your changes:

   ```sh
   terraform plan
   terraform apply
   ```

To update your `security.txt` file, edit the resource arguments and run `terraform plan` and `terraform apply` again. Terraform uses individual field values rather than the contents of a `security.txt` file. The required `enabled` argument controls whether Cloudflare serves the file.

After turning on **Security.txt**, visit `https://<YOUR_DOMAIN>/.well-known/security.txt`. Check that your `security.txt` file contains the correct contact information and expiration date.

## Stop serving or delete your security.txt file

To stop serving the file without deleting its configuration:

1. In the Cloudflare dashboard, go to **Security** > **Settings**. [Go to **Settings** ↗](https://dash.cloudflare.com/?to=/:account/:zone/security/settings)
2. Filter by **Web application exploits**.
3. Turn off the **Security.txt** toggle.

To delete the saved configuration:

1. In the Cloudflare dashboard, go to **Security** > **Settings**. [Go to **Settings** ↗](https://dash.cloudflare.com/?to=/:account/:zone/security/settings)
2. Filter by **Web application exploits**.
3. Under **Security.txt** > **Configurations**, select the edit icon.
4. Select **Delete**, then confirm by selecting **Delete** again.

To stop serving the file without deleting its configuration, run `cf security-txt update` with `--enabled false`. Include all existing field values to preserve them. Use `cf security-txt get --zone "<ZONE_ID>"` to retrieve the current configuration first.

To remove the saved configuration and stop serving the file through Cloudflare, run:

```sh
cf security-txt delete --zone "<ZONE_ID>"
```

To stop serving the file without deleting its configuration, send the complete configuration to the [Update security.txt](https://developers.cloudflare.com/api/resources/security_txt/methods/update/) endpoint with `enabled` set to `false`.

Use the [Delete security.txt](https://developers.cloudflare.com/api/resources/security_txt/methods/delete/) endpoint to remove the saved configuration and stop serving the file through Cloudflare:

*Deletes security.txtbash*

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/security-center/securitytxt" \
	--request DELETE \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

To stop serving the file while retaining its configuration, set `enabled = false` and apply the change.

To delete the saved configuration, remove the resource block and run `terraform plan` and `terraform apply`. Destroying the resource deletes the configuration from Cloudflare rather than just turning off `security.txt`.

## File fields

Use these fields to tell researchers how to report security issues. In the API and Terraform, contact methods and links are lists of strings. The `expires` and `preferred_languages` fields each accept a single string.

| Dashboard field | API / Terraform field | Description |
| --- | --- | --- |
| **Contact** (required) | `contact` | One or more contact methods. Use `mailto:` for email addresses (for example, `mailto:security@example.com`), `tel:` for phone numbers (for example, `tel:+1-201-555-0123`), or `https://` for URLs. |
| **Expires** (required) | `expires` | The date and time after which the file is considered stale. Use a future date and renew the file before it expires. For the API and Terraform, use RFC 3339 format, such as `2027-06-01T00:00:00Z`. A date less than one year in the future is recommended. |
| **Encryption** | `encryption` | Links to encryption keys that researchers can use for secure communication. Do not include the key itself. |
| **Acknowledgements** | `acknowledgments` | Links to pages recognizing researchers who report vulnerabilities. |
| **Canonical** | `canonical` | Canonical URLs for your `security.txt` file. |
| **Hiring** | `hiring` | Links to security-related job openings. |
| **Policy** | `policy` | Links to your vulnerability disclosure policy, describing how researchers should search for or report security issues. |
| **Preferred-Languages** | `preferred_languages` | A comma-separated string of language codes, such as `en, de`, for languages your security team uses. |

The configuration request body cannot exceed 2,048 bytes.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/security-center/infrastructure/security-file/#page","headline":"Set up your security.txt file","description":"Create and manage your security.txt file through the Cloudflare dashboard, CLI, API, or Terraform.","url":"https://developers.cloudflare.com/security-center/infrastructure/security-file/","inLanguage":"en","image":"https://developers.cloudflare.com/security-center/infrastructure/security-file/og.png?v=8f2a97b47365cd93","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
