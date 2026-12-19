---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: How AV scanning works in Gateway.
title: AV scanning
image: https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/antivirus-scanning/og.png?v=2446fa6d6b26fb14
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# AV scanning

Cloudflare Gateway can scan files for malware as users upload or download them. Anti-virus (AV) scanning runs inline — Gateway inspects files as they pass through the proxy and blocks any file that contains a known malicious payload.

In addition to AV scanning, Gateway can quarantine previously unseen files into a sandbox to detect zero-day threats not yet in anti-virus databases. For more information, refer to [File sandboxing](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/file-sandboxing/).

## Get started

To turn on AV scanning:

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Traffic controls** > **Traffic settings**.
2. In **Policy settings**, turn on **Scan files for malware**.
3. Choose whether to scan files for malicious payloads during uploads, downloads, or both. You can also block requests containing [non-scannable files](#non-scannable-files).
4. (Optional) Turn on **Display AV block notification for Cloudflare One Client** to send [block notifications](#cloudflare-one-client-block-notifications) to users connected to Gateway with the Cloudflare One Client when AV inspection blocks a file.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Zero Trust Write** permission.

Turn on AV scanning with [`cf zero-trust gateway configurations edit`](https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/#cf-zero-trust-gateway-configurations-edit):

```sh
cf zero-trust gateway configurations edit \
  --settings-antivirus-enabled-download-phase true \
  --settings-antivirus-enabled-upload-phase true \
  --settings-antivirus-fail-closed false \
  --settings-antivirus-notification-settings-enabled true
```

- `--settings-antivirus-enabled-download-phase` and `--settings-antivirus-enabled-upload-phase`: Scan files during downloads and uploads.
- `--settings-antivirus-fail-closed`: Block requests containing [non-scannable files](#non-scannable-files).
- `--settings-antivirus-notification-settings-enabled`: (Optional) The **Display AV block notification for Cloudflare One Client** setting. To customize the notification, use `--settings-antivirus-notification-settings-msg` and `--settings-antivirus-notification-settings-support-url`.

`configurations edit` replaces the whole `antivirus` settings group, so include every AV setting that you want to keep. To review the current values, run `cf zero-trust gateway configurations get`.

When a request is blocked due to the presence of malware, Gateway will log the match as a Block decision in your [HTTP logs](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/gateway-logs/#http-logs).

### Cloudflare One Client block notifications

<details>

<summary>

Feature availability

</summary>

| <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/">Client modes</a> | <a href="https://www.cloudflare.com/plans/zero-trust-services/">Zero Trust plans ↗︎</a> |
| --- | --- |
| <ul><li>Traffic and DNS mode</li><li>Traffic only mode</li></ul> | Enterprise |

| System | Availability | Minimum client version |
| --- | --- | --- |
| Windows | ✅ | 2024.1.159.0 |
| macOS | ✅ | 2024.1.160.0 |
| Linux | ❌ | |
| iOS | ✅ | 1.7 |
| Android | ✅ | 1.4 |
| ChromeOS | ✅ | 1.4 |

</details>

Turn on **Display AV block notification for Cloudflare One Client** to display notifications for Gateway block events. Blocked users will receive an operating system notification from the Cloudflare One Client with a custom message you set. If you do not set a custom message, the Cloudflare One Client will display a default message. Custom messages must be 100 characters or less. The Cloudflare One Client will only display one notification per minute.

Upon selecting the notification, the Cloudflare One Client will direct your users to the [Gateway block page](https://developers.cloudflare.com/cloudflare-one/reusable-components/custom-pages/gateway-block-page/) you have configured. Optionally, you can direct users to a custom URL, such as an internal support form.

When you turn on **Send policy context**, Gateway will append details of the matching request to the redirected URL as a query string. Not every context field will be included. Potential policy context fields include:

<details>

<summary>

Policy context fields

</summary>

| Field | Definition | Example |
| --- | --- | --- |
| User email | Email of the user that made the query. | <code>&amp;cf_user_email=user@example.com</code> |
| Site URL | Full URL of the original HTTP request or domain name in DNS query. | <code>&amp;cf_site_uri=https%3A%2F%2Fmalware.testcategory.com%2F</code> |
| URL category | <a href="https://developers.cloudflare.com/cloudflare-one/traffic-controls/domain-categories/">Domain categories</a> of the URL to be redirected. | <code>&amp;cf_request_categories=New%20Domains,Newly%20Seen%20Domains</code> |
| Original HTTP referer | For HTTP traffic, the original HTTP referer header of the HTTP request. | <code>&amp;cf_referer=https%3A%2F%2Fexample.com%2F</code> |
| Rule ID | ID of the Gateway policy that matched the request. | <code>&amp;cf_rule_id=6d48997c-a1ec-4b16-b42e-d43ab4d071d1</code> |
| Source IP | Source IP address of the device that matched the policy. | <code>&amp;cf_source_ip=203.0.113.5</code> |
| Device ID | UUID of the device that matched the policy. | <code>&amp;cf_device_id=6d48997c-a1ec-4b16-b42e-d43ab4d071d1</code> |
| Application names | Name of the application the redirected domain corresponds to, if any. | <code>&amp;cf_application_name=Salesforce</code> |
| Filter | The traffic type filter that triggered the block. | <code>&amp;cf_filter=http</code>, <code>&amp;cf_filter=dns</code>, <code>&amp;cf_filter=av</code>, or <code>&amp;cf_filter=l4</code> |
| Account ID | <a href="https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/">Cloudflare account ID</a> of the associated Zero Trust account. | <code>&amp;cf_account_id=d57c3de47a013c03ca7e237dd3e61d7d</code> |
| Query ID | ID of the DNS query for which the redirect took effect. | <code>&amp;cf_query_id=f8dc6fd3-a7a5-44dd-8b77-08430bb4fac3</code> |
| Connection ID | ID of the proxy connection for which the redirect took effect. | <code>&amp;cf_connection_id=f8dc6fd3-a7a5-44dd-8b77-08430bb4fac3</code> |
| Request ID | ID of the HTTP request for which the redirect took effect. | <code>&amp;cf_request_id=f8dc6fd3-a7a5-44dd-8b77-08430bb4fac3</code> |

</details>

Ensure that your operating system allows notifications for the Cloudflare One Client. Your device may not display notifications if focus, do not disturb, or screen sharing settings are turned on. To turn on client notifications on macOS devices running DisplayLink software, you may have to allow system notifications when mirroring your display. For more information, refer to the [macOS documentation ↗︎](https://support.apple.com/guide/mac-help/change-notifications-settings-mh40583/mac).

## Logs

Gateway records AV scan results in [HTTP logs](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/gateway-logs/#http-logs):

- **Dashboard**: In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Insights** > **Logs** > **HTTP request logs**. Filter by **AV verdict** or **AV scan status** to find scanned files. For the fields, refer to [AV scan details](https://developers.cloudflare.com/cloudflare-one/insights/logs/dashboard-logs/gateway-logs/#av-scan-details).
- **Logpush**: Add [`AVScans`](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/gateway_http/#avscans) to `output_options.field_names` in a Gateway HTTP Logpush job. Logpush does not send the field unless you list it. Each `AVScans` entry includes `direction`, `scan_status`, `verdict`, `findings`, `scan_conditions`, and `sha256`.

A Clean verdict does not mean Gateway allowed the request. Other policies that run after antivirus evaluation, like continuous body scanning for [DLP profiles](https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/dlp-profiles/), may still later block the request. For more information, refer to [Order of enforcement](https://developers.cloudflare.com/cloudflare-one/traffic-controls/order-of-enforcement/#http-policies).

## File scan criteria

If AV scanning is turned on, Gateway uses the following criteria (in order) to detect and scan files. The first match triggers a scan:

1. The `Content-Disposition` HTTP header is set to `Attachment`.
2. The byte signature of the request or response body matches a known file type:
   - **Executable** (for example, `.exe`, `.bat`, `.dll`, and `.wasm`)
   - **Documents** (for example, `.doc`, `.docx`, `.pdf`, `.ppt`, and `.xls`)
   - **Compressed** (for example, `.7z`, `.gz`, `.zip`, and `.rar`)
3. The file name in the `Content-Disposition` header contains a file extension matching one of the above categories.

If none of these conditions match, Gateway falls back to the origin's `Content-Type` header. Gateway will not scan files it determines to be image, video, or audio files. All other files default to being scanned.

## Opt content out from scanning

When an admin turns on AV scanning for uploads and/or downloads, Gateway will scan every supported file. Admins can selectively choose to disable scanning using HTTP policies. All [HTTP selectors](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/#selectors) can opt HTTP traffic out from AV scanning using the **Do Not Scan** action. When traffic matches a Do Not Scan policy, nothing is scanned, regardless of file size or whether the file type is supported or not. For example, to prevent AV scanning of files uploaded to or downloaded from `example.com`, you can create the following policy:

| Selector | Operator | Value | Action |
| --- | --- | --- | --- |
| Hostname | matches regex | `example.com` | Do Not Scan |

Opting out of AV scanning applies to uploads and/or downloads of files, matching your account's global AV scanning setting. For example, if you have configured Gateway to globally scan uploads only, then opting out of AV scanning will only apply to uploads.

## Compatibility

### Supported compressed file types

In addition to standard object files like PDFs, Zero Trust supports AV scanning for the following archive types:

<details>

<summary>

Supported compressed file types

</summary>

- 7-Zip
- 7-Zip SFX
- ACE
- ACE SFX
- AutoHotkey
- AutoIt
- BASE64
- BZ2
- CHM Help Files
- CPIO SVR4
- Chrome Extension (CRX) Package Format
- eXtensible ARchive format (XAR)
- GZIP compressed files
- ISO 9660
- Inno Setup
- Indigo Rose Setup Factory
- Java ARchive
- LZH/LHA
- MacBinary
- MIME base64
- MSCOMPRESS
- Microsoft CAB
- Microsoft TNEF
- NSIS Nullsoft Installer
- Office Legacy XML
- PGP signed message, document, etc.
- RPM
- RAR
- SAPCar
- Self-extracting ARJ
- Self-extracting CA
- Self-extracting LZH/LHA
- Self-extracting RAR
- Self-extracting ZIP
- Smart Install Maker
- TAR
- UUE and XXE compressed files
- Windows Imaging File (WIM)
- XE compressed files (UUE and XXE)
- XZ file format
- ZIP
- ZOO

</details>

Gateway cannot scan [certain archive files](#non-scannable-files) regardless of file type, such as large or encrypted files.

### Non-scannable files

Gateway cannot scan all files for malware. When Gateway encounters a non-scannable file, you can configure AV scanning to either fail open (allow the file to pass through unscanned) or fail closed (deny the file transfer).

Gateway cannot scan requests containing the following files:

- Files larger than:
  - 15 MB on Free plans
  - 25 MB on Pay-as-you-go plans
  - 100 MB on Enterprise plans
- PGP encrypted files
- Password protected archives
- Archives with more than three recursion levels
- Archives with more than 300 files

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/antivirus-scanning/#page","headline":"AV scanning","description":"How AV scanning works in Gateway.","url":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/antivirus-scanning/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/antivirus-scanning/og.png?v=2446fa6d6b26fb14","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
