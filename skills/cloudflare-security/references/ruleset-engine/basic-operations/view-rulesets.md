---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: View existing rulesets and their rules using the API.
title: View rulesets
image: https://developers.cloudflare.com/ruleset-engine/basic-operations/view-rulesets/og.png?v=8ac41a5e04ad5fd1
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/ruleset-engine/llms.txt
> Use this file to discover all available pages before exploring further.

# View rulesets

This page includes examples of the following API operations:

- [View available rulesets](#view-available-rulesets)
- [Get an entry point ruleset](#get-an-entry-point-ruleset)
- [View the rules included in a ruleset](#view-the-rules-included-in-a-ruleset)

## View available rulesets

You can list the available rulesets for a zone or account.

For a list of API endpoints refer to [List and view rulesets](https://developers.cloudflare.com/ruleset-engine/rulesets-api/view/).

### Example: View available rulesets at the zone level

The response to the [GET request](https://developers.cloudflare.com/api/resources/rulesets/methods/list/) obtaining the list of rulesets at the zone level will include the following rulesets:

- Managed rulesets you can deploy, indicated by `"kind": "managed"`.
- Zone-level phase entry point rulesets, if configured, indicated by `"kind": "zone"`.
- Custom rulesets, if configured, indicated by `"kind": "custom"`.

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Account Custom Error Rules Write</code>
- <code>Account Custom Error Rules Read</code>
- <code>Response Compression Write</code>
- <code>Response Compression Read</code>
- <code>Account Custom Pages Write</code>
- <code>Account Custom Pages Read</code>
- <code>Custom Pages Write</code>
- <code>Custom Pages Read</code>
- <code>Config Settings Write</code>
- <code>Config Settings Read</code>
- <code>Dynamic URL Redirects Write</code>
- <code>Dynamic URL Redirects Read</code>
- <code>Cache Settings Write</code>
- <code>Cache Settings Read</code>
- <code>Custom Errors Write</code>
- <code>Custom Errors Read</code>
- <code>Origin Write</code>
- <code>Origin Read</code>
- <code>Managed headers Write</code>
- <code>Managed headers Read</code>
- <code>Zone Transform Rules Write</code>
- <code>Zone Transform Rules Read</code>
- <code>Mass URL Redirects Write</code>
- <code>Mass URL Redirects Read</code>
- <code>Magic Firewall Write</code>
- <code>Magic Firewall Read</code>
- <code>L4 DDoS Managed Ruleset Write</code>
- <code>L4 DDoS Managed Ruleset Read</code>
- <code>HTTP DDoS Managed Ruleset Write</code>
- <code>HTTP DDoS Managed Ruleset Read</code>
- <code>Sanitize Write</code>
- <code>Sanitize Read</code>
- <code>Transform Rules Write</code>
- <code>Transform Rules Read</code>
- <code>Select Configuration Write</code>
- <code>Select Configuration Read</code>
- <code>Bot Management Write</code>
- <code>Bot Management Read</code>
- <code>Zone WAF Write</code>
- <code>Zone WAF Read</code>
- <code>Account WAF Write</code>
- <code>Account WAF Read</code>
- <code>Account Rulesets Read</code>
- <code>Account Rulesets Write</code>
- <code>Logs Write</code>
- <code>Logs Read</code>
- <code>Logs Write</code>
- <code>Logs Read</code>

</details>

*List zone rulesetsbash*

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/rulesets" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```json
{
	"result": [
		{
			"id": "<ZONE_PHASE_RULESET_ID>",
			"name": "Zone-level Ruleset 1",
			"description": "Ruleset for http_request_firewall_managed phase at the zone level",
			"kind": "zone",
			"version": "2",
			"last_updated": "2021-03-12T14:11:59.754817Z",
			"phase": "http_request_firewall_managed"
		},
		{
			"id": "<CLOUDFLARE_MANAGED_RULESET_ID>",
			"name": "Cloudflare Managed Ruleset",
			"description": "Created by the Cloudflare security team, this ruleset is designed to provide fast and effective protection for all your applications. It is frequently updated to cover new vulnerabilities and reduce false positives",
			"kind": "managed",
			"version": "2",
			"last_updated": "2021-03-18T14:42:40.972022Z",
			"phase": "http_request_firewall_managed"
		},
		{
			"id": "<CLOUDFLARE_OWASP_CORE_RULESET_ID>",
			"name": "Cloudflare OWASP Core Ruleset",
			"description": "Cloudflare's implementation of the Open Web Application Security Project (OWASP) ModSecurity Core Rule Set. We routinely monitor for updates from OWASP based on the latest version available from the official code repository",
			"kind": "managed",
			"version": "3",
			"last_updated": "2021-03-18T14:42:42.993211Z",
			"phase": "http_request_firewall_managed"
		}
	],
	"success": true,
	"errors": [],
	"messages": []
}
```

### Example: View available rulesets at the account level

The response to the [GET request](https://developers.cloudflare.com/api/resources/rulesets/methods/list/) obtaining the list of rulesets at the account level will include the following rulesets:

- Managed rulesets you can deploy, indicated by `"kind": "managed"`.
- Account-level phase entry point rulesets, if configured, indicated by `"kind": "root"`.
- Custom rulesets, if configured, indicated by `"kind": "custom"`.

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Account Custom Error Rules Write</code>
- <code>Account Custom Error Rules Read</code>
- <code>Account Custom Pages Write</code>
- <code>Account Custom Pages Read</code>
- <code>Mass URL Redirects Write</code>
- <code>Mass URL Redirects Read</code>
- <code>Magic Firewall Write</code>
- <code>Magic Firewall Read</code>
- <code>L4 DDoS Managed Ruleset Write</code>
- <code>L4 DDoS Managed Ruleset Read</code>
- <code>Transform Rules Write</code>
- <code>Transform Rules Read</code>
- <code>Select Configuration Write</code>
- <code>Select Configuration Read</code>
- <code>Account WAF Write</code>
- <code>Account WAF Read</code>
- <code>Account Rulesets Read</code>
- <code>Account Rulesets Write</code>
- <code>Logs Write</code>
- <code>Logs Read</code>

</details>

*List account rulesetsbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/rulesets" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```json
{
	"result": [
		{
			"id": "<CUSTOM_RULESET_ID>",
			"name": "Custom Ruleset 1",
			"description": "My custom ruleset",
			"kind": "custom",
			"version": "10",
			"last_updated": "2020-11-23T11:36:24.192361Z",
			"phase": "http_request_firewall_custom"
		},
		{
			"id": "<ACCOUNT_PHASE_RULESET_ID>",
			"name": "Account-level ruleset for http_request_firewall_managed phase",
			"description": "Account-level ruleset for executing one or more Managed Rulesets",
			"kind": "root",
			"version": "2",
			"last_updated": "2021-03-12T14:06:41.323932Z",
			"phase": "http_request_firewall_managed"
		},
		{
			"id": "<CLOUDFLARE_MANAGED_RULESET_ID>",
			"name": "Cloudflare Managed Ruleset",
			"description": "Created by the Cloudflare security team, this ruleset is designed to provide fast and effective protection for all your applications. It is frequently updated to cover new vulnerabilities and reduce false positives",
			"kind": "managed",
			"version": "5",
			"last_updated": "2021-03-18T14:42:40.972022Z",
			"phase": "http_request_firewall_managed"
		},
		{
			"id": "<CLOUDFLARE_OWASP_CORE_RULESET_ID>",
			"name": "Cloudflare OWASP Core Ruleset",
			"description": "Cloudflare's implementation of the Open Web Application Security Project (OWASP) ModSecurity Core Rule Set. We routinely monitor for updates from OWASP based on the latest version available from the official code repository",
			"kind": "managed",
			"version": "3",
			"last_updated": "2021-03-18T14:42:42.993211Z",
			"phase": "http_request_firewall_managed"
		}
	],
	"success": true,
	"errors": [],
	"messages": []
}
```

## Get an entry point ruleset

You can get the definition of the [entry point ruleset](https://developers.cloudflare.com/ruleset-engine/about/rulesets/#entry-point-ruleset) of a given [phase](https://developers.cloudflare.com/ruleset-engine/about/phases/) at the zone or account level.

If the entry point ruleset exists, the API will return a `200 OK` HTTP status code, along with the ruleset definition.

If the entry point ruleset does not exist, the API will return a `404 Not Found` HTTP status code.

### Example: Get an entry point ruleset at the zone level

The following [GET request](https://developers.cloudflare.com/api/resources/rulesets/subresources/phases/methods/get/) obtains the definition of the entry point ruleset for the `http_request_firewall_managed` phase at the zone level. In this case, the entry point ruleset exists and contains one rule.

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Account Custom Error Rules Write</code>
- <code>Account Custom Error Rules Read</code>
- <code>Response Compression Write</code>
- <code>Response Compression Read</code>
- <code>Account Custom Pages Write</code>
- <code>Account Custom Pages Read</code>
- <code>Custom Pages Write</code>
- <code>Custom Pages Read</code>
- <code>Config Settings Write</code>
- <code>Config Settings Read</code>
- <code>Dynamic URL Redirects Write</code>
- <code>Dynamic URL Redirects Read</code>
- <code>Cache Settings Write</code>
- <code>Cache Settings Read</code>
- <code>Custom Errors Write</code>
- <code>Custom Errors Read</code>
- <code>Origin Write</code>
- <code>Origin Read</code>
- <code>Managed headers Write</code>
- <code>Managed headers Read</code>
- <code>Zone Transform Rules Write</code>
- <code>Zone Transform Rules Read</code>
- <code>Mass URL Redirects Write</code>
- <code>Mass URL Redirects Read</code>
- <code>Magic Firewall Write</code>
- <code>Magic Firewall Read</code>
- <code>L4 DDoS Managed Ruleset Write</code>
- <code>L4 DDoS Managed Ruleset Read</code>
- <code>HTTP DDoS Managed Ruleset Write</code>
- <code>HTTP DDoS Managed Ruleset Read</code>
- <code>Sanitize Write</code>
- <code>Sanitize Read</code>
- <code>Transform Rules Write</code>
- <code>Transform Rules Read</code>
- <code>Select Configuration Write</code>
- <code>Select Configuration Read</code>
- <code>Bot Management Write</code>
- <code>Bot Management Read</code>
- <code>Zone WAF Write</code>
- <code>Zone WAF Read</code>
- <code>Account WAF Write</code>
- <code>Account WAF Read</code>
- <code>Account Rulesets Read</code>
- <code>Account Rulesets Write</code>
- <code>Logs Write</code>
- <code>Logs Read</code>
- <code>Logs Write</code>
- <code>Logs Read</code>

</details>

*Get a zone entry point rulesetbash*

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/rulesets/phases/http_request_firewall_managed/entrypoint" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```json
{
	"result": {
		"id": "<RULESET_ID>",
		"name": "Zone-level phase entry point ruleset",
		"description": "This ruleset executes a managed ruleset.",
		"kind": "zone",
		"version": "2",
		"rules": [
			{
				"id": "<RULE_ID>",
				"version": "1",
				"action": "execute",
				"expression": "true",
				"action_parameters": {
					"id": "<MANAGED_RULESET_ID>"
				},
				"last_updated": "2021-03-17T15:42:37.917815Z"
			}
		],
		"last_updated": "2021-03-17T15:42:37.917815Z",
		"phase": "http_request_firewall_managed"
	},
	"success": true,
	"errors": [],
	"messages": []
}
```

### Example: Get an entry point ruleset at the account level

The following [GET request](https://developers.cloudflare.com/api/resources/rulesets/subresources/phases/methods/get/) obtains the definition of the entry point ruleset for the `http_request_firewall_managed` phase at the account level.

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Account Custom Error Rules Write</code>
- <code>Account Custom Error Rules Read</code>
- <code>Account Custom Pages Write</code>
- <code>Account Custom Pages Read</code>
- <code>Mass URL Redirects Write</code>
- <code>Mass URL Redirects Read</code>
- <code>Magic Firewall Write</code>
- <code>Magic Firewall Read</code>
- <code>L4 DDoS Managed Ruleset Write</code>
- <code>L4 DDoS Managed Ruleset Read</code>
- <code>Transform Rules Write</code>
- <code>Transform Rules Read</code>
- <code>Select Configuration Write</code>
- <code>Select Configuration Read</code>
- <code>Account WAF Write</code>
- <code>Account WAF Read</code>
- <code>Account Rulesets Read</code>
- <code>Account Rulesets Write</code>
- <code>Logs Write</code>
- <code>Logs Read</code>

</details>

*Get an account entry point rulesetbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/rulesets/phases/http_request_firewall_managed/entrypoint" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

## View the rules included in a ruleset

You can view all versions of phase entry point rulesets (at the account and zone levels) and custom rulesets, but you can only view the most recent version of managed rulesets.

### Example: View rules in a phase entry point ruleset at the zone level

The following [GET request](https://developers.cloudflare.com/api/resources/rulesets/subresources/phases/subresources/versions/methods/get/) lists the rules in version `2` of the `http_request_firewall_managed` phase entry point ruleset at the zone level.

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Account Custom Error Rules Write</code>
- <code>Account Custom Error Rules Read</code>
- <code>Response Compression Write</code>
- <code>Response Compression Read</code>
- <code>Account Custom Pages Write</code>
- <code>Account Custom Pages Read</code>
- <code>Custom Pages Write</code>
- <code>Custom Pages Read</code>
- <code>Config Settings Write</code>
- <code>Config Settings Read</code>
- <code>Dynamic URL Redirects Write</code>
- <code>Dynamic URL Redirects Read</code>
- <code>Cache Settings Write</code>
- <code>Cache Settings Read</code>
- <code>Custom Errors Write</code>
- <code>Custom Errors Read</code>
- <code>Origin Write</code>
- <code>Origin Read</code>
- <code>Managed headers Write</code>
- <code>Managed headers Read</code>
- <code>Zone Transform Rules Write</code>
- <code>Zone Transform Rules Read</code>
- <code>Mass URL Redirects Write</code>
- <code>Mass URL Redirects Read</code>
- <code>Magic Firewall Write</code>
- <code>Magic Firewall Read</code>
- <code>L4 DDoS Managed Ruleset Write</code>
- <code>L4 DDoS Managed Ruleset Read</code>
- <code>HTTP DDoS Managed Ruleset Write</code>
- <code>HTTP DDoS Managed Ruleset Read</code>
- <code>Sanitize Write</code>
- <code>Sanitize Read</code>
- <code>Transform Rules Write</code>
- <code>Transform Rules Read</code>
- <code>Select Configuration Write</code>
- <code>Select Configuration Read</code>
- <code>Bot Management Write</code>
- <code>Bot Management Read</code>
- <code>Zone WAF Write</code>
- <code>Zone WAF Read</code>
- <code>Account WAF Write</code>
- <code>Account WAF Read</code>
- <code>Account Rulesets Read</code>
- <code>Account Rulesets Write</code>
- <code>Logs Write</code>
- <code>Logs Read</code>
- <code>Logs Write</code>
- <code>Logs Read</code>

</details>

*Get a zone entry point ruleset versionbash*

```bash
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/rulesets/phases/http_request_firewall_managed/entrypoint/versions/2" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```json
{
	"result": {
		"id": "<RULESET_ID>",
		"name": "Zone-level phase entry point ruleset",
		"description": "This ruleset executes a managed ruleset.",
		"kind": "zone",
		"version": "2",
		"rules": [
			{
				"id": "<RULE_ID>",
				"version": "1",
				"action": "execute",
				"expression": "true",
				"action_parameters": {
					"id": "<MANAGED_RULESET_ID>"
				},
				"last_updated": "2021-03-17T15:42:37.917815Z"
			}
		],
		"last_updated": "2021-03-17T15:42:37.917815Z",
		"phase": "http_request_firewall_managed"
	},
	"success": true,
	"errors": [],
	"messages": []
}
```

### Example: View rules in a managed ruleset

The following [GET request](https://developers.cloudflare.com/api/resources/rulesets/subresources/versions/methods/get/) lists the rules in version `2` of a managed ruleset (the most recent version of that ruleset).

Each rule in a managed ruleset can have associated tags or categories, listed in the `categories` field.

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Account Custom Error Rules Write</code>
- <code>Account Custom Error Rules Read</code>
- <code>Account Custom Pages Write</code>
- <code>Account Custom Pages Read</code>
- <code>Mass URL Redirects Write</code>
- <code>Mass URL Redirects Read</code>
- <code>Magic Firewall Write</code>
- <code>Magic Firewall Read</code>
- <code>L4 DDoS Managed Ruleset Write</code>
- <code>L4 DDoS Managed Ruleset Read</code>
- <code>Transform Rules Write</code>
- <code>Transform Rules Read</code>
- <code>Select Configuration Write</code>
- <code>Select Configuration Read</code>
- <code>Account WAF Write</code>
- <code>Account WAF Read</code>
- <code>Account Rulesets Read</code>
- <code>Account Rulesets Write</code>
- <code>Logs Write</code>
- <code>Logs Read</code>

</details>

*Get an account ruleset versionbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/rulesets/$MANAGED_RULESET_ID/versions/2" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```json
{
	"result": {
		"id": "<MANAGED_RULESET_ID>",
		"name": "Cloudflare Managed Ruleset",
		"description": "Created by the Cloudflare security team, this ruleset is designed to provide fast and effective protection for all your applications. It is frequently updated to cover new vulnerabilities and reduce false positives",
		"kind": "managed",
		"version": "2",
		"rules": [
			{
				"id": "<RULE_1_ID>",
				"version": "1",
				"action": "log",
				"categories": [
					"cve-2014-5265",
					"cve-2014-5266",
					"cve-2014-5267",
					"dos",
					"drupal",
					"wordpress"
				],
				"description": "Drupal, Wordpress - DoS - XMLRPC - CVE:CVE-2014-5265, CVE:CVE-2014-5266, CVE:CVE-2014-5267",
				"last_updated": "2021-03-18T14:42:40.972022Z",
				"ref": "<RULE_1_REF>",
				"enabled": true
			},
			{
				"id": "<RULE_2_ID>",
				"version": "1",
				"action": "block",
				"categories": ["broken-access-control", "cve-2018-12895", "wordpress"],
				"description": "Wordpress - Broken Access Control - CVE:CVE-2018-12895",
				"last_updated": "2021-03-18T14:42:40.972022Z",
				"ref": "<RULE_2_REF>",
				"enabled": true
			}
			// (...)
		],
		"last_updated": "2021-03-18T14:42:40.972022Z",
		"phase": "http_request_firewall_managed"
	},
	"success": true,
	"errors": [],
	"messages": []
}
```

## Related resources

For more information on the available API methods for viewing rulesets, refer to [List and view rulesets](https://developers.cloudflare.com/ruleset-engine/rulesets-api/view/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ruleset-engine/basic-operations/view-rulesets/#page","headline":"View rulesets","description":"View existing rulesets and their rules using the API.","url":"https://developers.cloudflare.com/ruleset-engine/basic-operations/view-rulesets/","inLanguage":"en","image":"https://developers.cloudflare.com/ruleset-engine/basic-operations/view-rulesets/og.png?v=8ac41a5e04ad5fd1","dateModified":"2026-04-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
