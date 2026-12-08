---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Reference information for Common policies in Cloudflare One.
title: Common policies
image: https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/dlp-policies/common-policies/og.png?v=db862f7c011c0758
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Common policies

The following DLP policies are commonly used to secure sensitive data in uploaded and downloaded files. They are built as [Gateway HTTP policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/) using the [DLP Profile](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/#dlp-profile) selector.

Before using these policies, complete the [prerequisites for scanning HTTP traffic](https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/dlp-policies/#prerequisites).

## Log uploads/downloads

When you want to monitor where sensitive data is going before enforcing blocks, use the **Allow** action. In a Gateway HTTP policy, all matches — including Allow — are recorded in your [HTTP request logs](https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/dlp-policies/#4-view-dlp-logs). This gives you visibility into sensitive data transfers without disrupting users.

The following example logs any upload or download that matches your enabled [Financial Information](https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/dlp-profiles/predefined-profiles/#financial-information) DLP profile entries when users interact with file sharing applications.

| Selector | Operator | Value | Logic | Action |
| --- | --- | --- | --- | --- |
| DLP Profile | in | *Financial Information* | And | Allow |
| Content Categories | in | *File Sharing* |  | |

Use `cf zero-trust gateway rules create` to create a Gateway rule. The exact DLP Profile and Content Categories selector expression for this example still needs live verification; do not copy an untested expression into a production account. See [Gateway HTTP policy commands](https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/cli-commands/#gateway-http-policies).

## Block file types

Block the upload or download of files based on their type.

| Selector | Operator | Value | Logic | Action |
| --- | --- | --- | --- | --- |
| Upload File Types | in | *Microsoft Office Word Document (docx)* | And | Block |
| Download File Types | in | *PDF (pdf)* |  | |

Create the policy with [`cf zero-trust gateway rules create`](https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/#cf-zero-trust-gateway-rules-create):

```sh
cf zero-trust gateway rules create \
  --name "Block file types" \
  --description "Block the upload or download of files based on their type" \
  --enabled true \
  --action block \
  --filters http \
  --traffic 'any(http.upload.file.types[*] in {"docx"}) and any(http.download.file.types[*] in {"pdf"})'
```

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zero Trust Write</code>

</details>

*Create a Zero Trust Gateway rulebash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/gateway/rules" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"name": "Block file types",
		"description": "Block the upload or download of files based on their type",
		"enabled": true,
		"action": "block",
		"filters": [
				"http"
		],
		"traffic": "any(http.upload.file.types[*] in {\"docx\"}) and any(http.download.file.types[*] in {\"pdf\"})",
		"identity": "",
		"device_posture": ""
	}'
```

Use `cf zero-trust gateway rules create` to create a Gateway rule. Confirm the file-type selector syntax and DLP Profile condition with the Gateway rule command help and test in a non-production account before using the rule. See [Gateway HTTP policy commands](https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/cli-commands/#gateway-http-policies).

For more information on what file formats DLP can scan, refer to [Supported file types](https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/#supported-file-types).

## Block uploads/downloads for specific users

You can configure access on a per-user or group basis by adding [identity-based conditions](https://developers.cloudflare.com/cloudflare-one/traffic-controls/identity-selectors/) to your policies. These selectors match against user attributes from your configured identity provider.

The following example blocks only contractors from uploading/downloading Financial Information to file sharing apps. Users who are not in the *Contractors* group are not affected by this policy.

| Selector | Operator | Value | Logic | Action |
| --- | --- | --- | --- | --- |
| DLP Profile | in | *Financial Information* | And | Block |
| Content Categories | in | *File Sharing* | And | |
| User Group Names | in | *Contractors* |  | |

Use `cf zero-trust gateway rules create` to create a Gateway rule. Verify the DLP profile, content-category, and identity selector expressions in a test account first. See [Gateway HTTP policy commands](https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/cli-commands/#gateway-http-policies).

## Exclude Android applications

Many Android applications (such as Google Drive) use [certificate pinning](https://developers.cloudflare.com/ssl/reference/certificate-pinning/), which is incompatible with Gateway TLS decryption. These applications verify they are connecting directly to their own servers and will reject Gateway's inspection certificate. If needed, you can create a [Do Not Inspect policy](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/#do-not-inspect) so that the app can continue to function on Android:

1. Set up an [OS version device posture check](https://developers.cloudflare.com/cloudflare-one/reusable-components/posture-checks/client-checks/os-version/) that checks for the Android operating system.
2. Create the following HTTP policy in Gateway:

   | Selector | Operator | Value | Logic | Action |
   | --- | --- | --- | --- | --- |
   | Application | in | *Google Drive* | And | Do Not Inspect |
   | Passed Device Posture Checks | in | *OS Version Android* |  |  |

Use `cf zero-trust gateway rules create` to manage Gateway rules. The DLP CLI command reference does not verify the expression syntax for this Do Not Inspect policy; confirm the posture-check and application selector expressions in a test account before applying the rule.

Android users can now use the app, but the app traffic will bypass Gateway inspection entirely — including DLP scanning, HTTP logging, and antivirus scanning.

## Exclude specific sites

In your [DLP logs](https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/dlp-policies/#4-view-dlp-logs), you may find that certain sites routinely trigger DLP detections that do not represent actual data loss (false positives). To exempt these sites from DLP scanning:

1. [Create a list](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/) of hostnames or URLs.
2. Exclude the list from your DLP policy using the `not in list` operator, which references the list you created in step 1:

   | Selector | Operator | Value | Logic | Action |
   | --- | --- | --- | --- | --- |
   | DLP Profile | in | *Financial Information* | And | Block |
   | Application | in | *Google Drive* | And |  |
   | Domain | not in list | *Do not DLP - SSN* |  |  |

Use `cf zero-trust gateway rules create` to manage Gateway rules. Confirm the list and DLP selector expressions using CLI help and a test account before deploying this policy. See [Gateway HTTP policy commands](https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/cli-commands/#gateway-http-policies).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/dlp-policies/common-policies/#page","headline":"Common policies","description":"Reference information for Common policies in Cloudflare One.","url":"https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/dlp-policies/common-policies/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/dlp-policies/common-policies/og.png?v=db862f7c011c0758","dateModified":"2026-12-04","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Compliance","Logging"]}
```
