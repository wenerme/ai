---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Lists in Zero Trust.
title: Lists
image: https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/og.png?v=e9d6147d05c883ef
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Lists

With Cloudflare One, you can create lists of URLs, hostnames, or other entries to reference when creating [Gateway policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/) or [Access policies](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/). This allows you to quickly create rules that match and take actions against several items at once.

Before creating a list, make note of the [limitations](#limitations).

Note

The lists described in this page are not the same as [custom lists](https://developers.cloudflare.com/waf/tools/lists/custom-lists/) defined at the account level. The two types of lists support different data types and have different validation rules.

To reuse a complete Gateway condition, including its selector and operator, use a [traffic profile](https://developers.cloudflare.com/cloudflare-one/traffic-controls/traffic-profiles/). Profiles can also reference lists.

## List types

Lists can contain a single type of data each. Supported data types include:

- URLs
- Hostnames or domains
- Serial numbers
- User email addresses
- IP addresses
- Device ID numbers
- AAGUIDs (used by [Access independent MFA](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/independent-mfa/#restrict-authenticators-by-aaguid) to restrict the WebAuthn authenticators users can enroll)

## Create a list from a CSV file

To test uploading CSV lists, you can download a [sample CSV file](https://developers.cloudflare.com/cloudflare-one/static/list-test.csv) of IP address ranges or copy the following into a file:

*list-test.csvcsv*

```csv
value,description
192.0.2.0/24,This is an IP address range in CIDR format
198.51.100.0/24,This is also an IP address range
203.0.113.0/24,This is the third IP address range
```

When you format a CSV file for upload:

- Each line should be a single entry that includes a value and an optional description.
- A header row must be present for Zero Trust to recognize descriptions.
- Trailing whitespace characters are not allowed.
- CRLF (Windows) and LF (Unix) line endings are valid.

To upload the list to the Cloudflare dashboard:

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Reusable components** > **Lists**.
2. Select **Upload CSV**.
3. Next, specify a **List name**, enter an optional description, and choose a **List type**.
4. Drag and drop a file into the **CSV file** window, or select a file.
5. Select **Create**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Zero Trust Write** permission.

`cf` takes list items as JSON instead of CSV.

1. Convert the CSV file to a JSON array of items. For example, with [`jq` ↗︎](https://jqlang.org/):

   ```sh
   jq -Rn '[inputs | select(length > 0) | split(",") | {value: .[0]} + (if (.[1] // "") != "" then {description: .[1]} else {} end)] | .[1:]' list-test.csv > list-test.json
   ```

   This command skips the header row, adds a description only for entries that have one, and assumes that descriptions do not contain commas.
2. Create the list with [`cf zero-trust gateway lists create`](https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/#cf-zero-trust-gateway-lists-create):

   ```sh
   cf zero-trust gateway lists create \
     --name "IPs imported from CSV" \
     --description "Imported from list-test.csv" \
     --type IP \
     --items "$(cat list-test.json)"
   ```

   - `--type`: The **List type**, for example `IP`, `DOMAIN`, `URL`, `EMAIL`, or `SERIAL`.
   - `--items`: The list entries, as a JSON array of objects with a `value` and an optional `description`.

1) Add the following permission to your [`cloudflare_api_token` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/api_token):
   - `Zero Trust Write`
2) Decode the contents of the CSV file and store it as a local value:

   ```tf
   locals {
   	ip_list = csvdecode(file("${path.module}/list-test.csv"))
   }
   ```

3) Create a list using the [`cloudflare_zero_trust_list` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/zero_trust_list) resource:

   ```tf
   resource "cloudflare_zero_trust_list" "ips_from_csv" {
   	account_id  = var.cloudflare_account_id
   	name        = "IPs imported from CSV"
   	description = "Managed by Terraform"
   	type        = "IP"
   	items 			= local.ip_list
   }
   ```

You can now use this list in the policy builder by choosing the *in list* operator.

## Create a list manually

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Reusable components** > **Lists**.
2. Select **Create manual list**.
3. Next, specify a **List name**, enter an optional description, and choose a **List type**.
4. Enter your list element manually into the **Add entry** field and select **Add**.
5. Select **Save**.

1) Create the list with [`cf zero-trust gateway lists create`](https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/#cf-zero-trust-gateway-lists-create):

   ```sh
   cf zero-trust gateway lists create \
     --name "Corporate IP list" \
     --description "Private application IPs" \
     --type IP \
     --items '[{"value": "10.226.0.177/32"}, {"value": "10.226.1.177/32"}]'
   ```

   The output includes the list `id`. To reference the list in a policy expression, use `$<LIST_ID>`, for example `net.dst.ip in $<LIST_ID>`.
2) To add or remove entries later, use [`cf zero-trust gateway lists edit`](https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/#cf-zero-trust-gateway-lists-edit):

   ```sh
   cf zero-trust gateway lists edit <LIST_ID> \
     --append '[{"value": "10.226.2.177/32", "description": "New application server"}]' \
     --remove 10.226.0.177/32
   ```

   `--remove` takes one or more item values separated by spaces. To replace all entries in the list, use `cf zero-trust gateway lists update <LIST_ID> --name "<LIST_NAME>" --items '<JSON_ARRAY>'` instead.
3) To review the entries in a list, run:

   ```sh
   cf zero-trust gateway lists items list --list-id <LIST_ID>
   ```

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zero Trust Write</code>

</details>

*Create Zero Trust listbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/gateway/lists" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"description": "Private application IPs",
		"items": [
				{
						"value": "10.226.0.177/32"
				},
				{
						"value": "10.226.1.177/32"
				}
		],
		"name": "Corporate IP list",
		"type": "IP"
	}'
```

1. Add the following permission to your [`cloudflare_api_token` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/api_token):
   - `Zero Trust Write`
2. Create a list using the [`cloudflare_zero_trust_list` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/zero_trust_list) resource.

   Example list of IPs:

   ```tf
   resource "cloudflare_zero_trust_list" "wiki_IPs" {
   	account_id  = var.cloudflare_account_id
   	name        = "Company Wiki IP addresses"
   	description = "Managed by Terraform"
   	type        = "IP"
   	items = [
   		{
   			description = "Example IP address range"
   			value = "192.0.2.0/24",
   		},
   		{
   			value = "198.51.100.0/24"
   		}
   	]
   }
   ```

   Example list of domains:

   ```tf
   resource "cloudflare_zero_trust_list" "wiki_domains" {
   	account_id  = var.cloudflare_account_id
   	name        = "Company Wiki Domains"
   	description = "Managed by Terraform"
   	type        = "DOMAIN"
   	items = [
   		{
   			value = "wiki.example.com"
   		},
   		{
   			value = "wiki2.example.com"
   		}]
   }
   ```

You can now use this list in the policy builder by choosing the *in list* operator.

## Edit a list

1. In the **Lists** page, locate the list you want to edit.
2. Select **Edit**. This will allow you to:
   - Edit list name and description by selecting on the three-dots menu to the right of your list's name.
   - Delete the list by selecting the three-dots menu to the right of your list's name.
   - Delete individual entries.
   - Manually add entries to your list.
3. Once you have edited your list, select **Save**.

## Limitations

### List size

Your lists can include up to 1,000 entries for Standard plans and 5,000 for Enterprise plans. An uploaded CSV file must be smaller than 2 MB.

### Wildcard entries

Hostname lists do not support wildcard entries (`*.example.com`). You will need to add domains as exact matches. Adding a wildcard to lists comprised of hostnames will return an error when you save.

### Non-Latin characters

Gateway supports non-Latin characters by converting all domains and hostnames to [Punycode ↗︎](https://www.rfc-editor.org/rfc/rfc3492.txt). Once you save a list with non-Latin characters, Gateway will display the entry as Punycode.

### Duplicate entries

Lists cannot have duplicate entries. Because domains and hostnames are converted to [Punycode](#non-latin-characters), multiple list entries that convert to the same string will count as duplicates. For example, `éxàmple.com` converts to `xn—xmple-rqa5d.com`, so including both `éxàmple.com` and `xn—xmple-rqa5d.com` in a list will result in a duplicate error.

### URL slashes

Gateway ignores trailing forward slashes (`/`) in URLs. For example, `https://example.com` and `https://example.com/` will count as the same URL and may return a duplicate error.

### Extended email addresses

Extended email addresses (also known as plus addresses) are variants of an existing email address with `+` or `.` modifiers. Many email providers, such as Gmail and Outlook, deliver emails intended for an extended address to its original address. For example, providers will deliver emails sent to `contact+123@example.com` or `con.tact@example.com` to `contact@example.com`.

By default, Gateway will either filter only exact matches or all extended variants depending on the type of policy and action used:

<details>

<summary>

DNS policies

</summary>

| Action | Behavior |
| --- | --- |
| Allow | Match exact address only |
| Block | Match exact address and all variants |
| Override | Match exact address and all variants |
| Safe Search | Match exact address and all variants |
| YouTube Restricted | Match exact address and all variants |

</details>

<details>

<summary>

Network policies

</summary>

| Action | Behavior |
| --- | --- |
| Allow | Match exact address only |
| Block | Match exact address and all variants |
| Network Override | Match exact address only |

</details>

<details>

<summary>

HTTP policies

</summary>

| Action | Behavior |
| --- | --- |
| Allow | Match exact address only |
| Block | Match exact address and all variants |
| Do Not Inspect | Match exact address only |
| Do Not Isolate | Match exact address only |
| Do Not Scan | Match exact address only |
| Isolate | Match exact address and all variants |

</details>

<details>

<summary>

Other policies

</summary>

| Policy type | Behavior |
| --- | --- |
| Egress policy | Match exact address only |
| Resolver policy | Match exact address only |

</details>

To force Gateway to match all email address variants, go to **Traffic controls** > **Traffic settings** > **Policy settings** and turn on **Match extended email addresses**. This setting applies to all firewall, egress, and resolver policies. With the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/), run `cf zero-trust gateway configurations edit --settings-extended-email-matching-enabled true`.

### API rate limit

You can send 600 requests to the [Gateway Lists](https://developers.cloudflare.com/api/resources/zero_trust/subresources/gateway/subresources/lists/) endpoint per minute. If you exceed the rate limit, Cloudflare will block subsequent requests for 120 seconds.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/#page","headline":"Lists","description":"Lists in Zero Trust.","url":"https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/og.png?v=e9d6147d05c883ef","dateModified":"2026-12-09","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
