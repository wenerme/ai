---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure HTTP policies in Gateway.
title: HTTP policies
image: https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/og.png?v=09272ecf64fa8fc1
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# HTTP policies

Note

To use HTTP policies, install a [Cloudflare root certificate](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/user-side-certificates/) or a [custom certificate](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/user-side-certificates/custom-certificate/).

HTTP policies allow you to filter all HTTP and HTTPS requests based on URLs, hostnames, HTTP methods, file types, and other request attributes. Unlike [network policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/) which operate at Layer 4 (TCP/UDP), HTTP policies operate at Layer 7 and can inspect the full content of web traffic.

By default, Gateway inspects HTTP traffic on port `80` and, with [TLS decryption](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/tls-decryption/) turned on, HTTPS traffic on port `443`. You can also configure Gateway to [inspect HTTP/HTTPS traffic on all ports](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/protocol-detection/#inspect-on-all-ports). Gateway supports HTTP/3 inspection with the [UDP proxy](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/http3/) turned on.

An HTTP policy consists of an **Action** and a logical expression that determines the scope of the policy. To build an expression, choose a **Selector** and an **Operator**, then enter a value or range of values in the **Value** field. You can use **And** and **Or** logical operators to evaluate multiple conditions.

- [Actions](#actions)
- [Selectors](#selectors)
- [Comparison operators](#comparison-operators)
- [Value](#value)
- [Logical operators](#logical-operators)

If a condition in an expression joins a query attribute (such as *Source IP*) and a response attribute (such as *Resolved IP*), then the condition will be evaluated when the response is received.

Terraform provider v4 precedence limitation

To avoid conflicts, version 4 of the Terraform Cloudflare provider applies a hash calculation to policy precedence. For example, a precedence of `1000` may become `1000901`. This can cause errors when reordering policies. To avoid this issue, manually set the precedence of policies created with Terraform using the [Update a Zero Trust Gateway rule](https://developers.cloudflare.com/api/resources/zero_trust/subresources/gateway/subresources/rules/methods/update/) endpoint.

To ensure your precedence is set correctly, Cloudflare recommends [upgrading your Terraform provider to version 5 ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/guides/version-5-upgrade).

## Actions

Actions in HTTP policies allow you to choose what to do with a given set of elements (domains, IP addresses, file types, and so on). You can assign one action per policy.

### Allow

API value: `allow`

<details>

<summary>

Available selectors

</summary>

**Traffic**

- <a href="#access-infrastructure-target">Access Infrastructure Target</a>
- <a href="#access-private-app">Access Private App</a>
- <a href="#application">Application</a>
- <a href="#browser-isolation">Browser Isolation</a>
- <a href="#content-categories">Content Categories</a>
- <a href="#destination-continent">Destination Continent IP Geolocation</a>
- <a href="#destination-country">Destination Country IP Geolocation</a>
- <a href="#destination-ip">Destination IP</a>
- <a href="#dlp-profile">DLP Profile</a>
- <a href="#domain">Domain</a>
- <a href="#download-and-upload-file-types">Download File Types</a>
- <a href="#download-and-upload-mime-type">Download Mime Type</a>
- <a href="#is-mcp">Is MCP</a>
- <a href="#host">Host</a>
- <a href="#http-method">HTTP Method</a>
- <a href="#http-response">HTTP Response</a>
- <a href="#package-ecosystem">Package Ecosystem</a>
- <a href="#package-name">Package Name</a>
- <a href="#package-namespace">Package Namespace</a>
- <a href="#package-url-purl">Package URL (PURL)</a>
- <a href="#package-version">Package Version</a>
- <a href="#proxy-endpoint">Proxy Endpoint</a>
- <a href="#security-risks">Security Categories</a>
- <a href="#source-continent">Source Continent IP Geolocation</a>
- <a href="#source-country">Source Country IP Geolocation</a>
- <a href="#source-internal-ip">Source Internal IP</a>
- <a href="#source-ip">Source IP</a>
- <a href="#traffic-destination">Traffic Destination</a>
- <a href="#traffic-source">Traffic Source</a>
- <a href="#download-and-upload-file-types">Upload File Types</a>
- <a href="#download-and-upload-mime-type">Upload Mime Type</a>
- <a href="#url">URL</a>
- <a href="#url-path">URL Path</a>
- <a href="#url-path-and-query">URL Path &amp; Query</a>
- <a href="#url-query">URL Query</a>
- <a href="#virtual-network">Virtual Network</a>

**Identity**

- <a href="#users">SAML Attributes</a>
- <a href="#users">User Email</a>
- <a href="#users">User Group Emails</a>
- <a href="#users">User Group IDs</a>
- <a href="#users">User Group Names</a>
- <a href="#users">User Name</a>

**Device Posture**

- <a href="#device-posture">Passed Device Posture Checks</a>

**Device attributes**

- <a href="#device-attributes">Device OS</a>
- <a href="#device-attributes">Device Name</a>
- <a href="#device-attributes">Device Serial Number</a>
- <a href="#device-attributes">Device ID</a>
- <a href="#device-attributes">Device Manufacturer</a>
- <a href="#device-attributes">Device Model</a>
- <a href="#device-attributes">Device Client Version</a>
- <a href="#device-attributes">Device Tag</a>

</details>

The Allow action allows outbound traffic to reach destinations you specify within the [Selectors](#selectors) and [Value](#value) fields. For example, the following configuration allows traffic to reach all websites we categorize as belonging to the Education content category:

| Selector | Operator | Value | Action |
| --- | --- | --- | --- |
| Content Categories | in | *Education* | Allow |

#### Untrusted certificates

The **Untrusted certificate action** determines how to handle insecure requests.

| Option | Action |
| --- | --- |
| Error | Display Gateway error page. Matches the default behavior when no action is configured. |
| Block | Display [block page](https://developers.cloudflare.com/cloudflare-one/reusable-components/custom-pages/gateway-block-page/) as set in the Cloudflare dashboard. |
| Pass through | Bypass insecure connection warnings and seamlessly connect to the upstream. For more information on what statuses are bypassed, refer to [Troubleshooting Gateway](https://developers.cloudflare.com/cloudflare-one/traffic-controls/troubleshooting/#error-526-invalid-ssl-certificate). |

#### Custom headers

Allow policies can modify HTTP request headers before forwarding traffic to the destination. You can add, overwrite, or delete headers, and use dynamic variables to inject identity, device, and network context into header values.

For more information, refer to [Custom headers](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/tenant-control/).

### Block

API value: `block`

<details>

<summary>

Available selectors

</summary>

**Traffic**

- <a href="#access-infrastructure-target">Access Infrastructure Target</a>
- <a href="#access-private-app">Access Private App</a>
- <a href="#application">Application</a>
- <a href="#browser-isolation">Browser Isolation</a>
- <a href="#content-categories">Content Categories</a>
- <a href="#destination-continent">Destination Continent IP Geolocation</a>
- <a href="#destination-country">Destination Country IP Geolocation</a>
- <a href="#destination-ip">Destination IP</a>
- <a href="#dlp-profile">DLP Profile</a>
- <a href="#domain">Domain</a>
- <a href="#download-and-upload-file-types">Download File Types</a>
- <a href="#download-and-upload-mime-type">Download Mime Type</a>
- <a href="#is-mcp">Is MCP</a>
- <a href="#host">Host</a>
- <a href="#http-method">HTTP Method</a>
- <a href="#http-response">HTTP Response</a>
- <a href="#package-ecosystem">Package Ecosystem</a>
- <a href="#package-name">Package Name</a>
- <a href="#package-namespace">Package Namespace</a>
- <a href="#package-url-purl">Package URL (PURL)</a>
- <a href="#package-version">Package Version</a>
- <a href="#proxy-endpoint">Proxy Endpoint</a>
- <a href="#security-risks">Security Categories</a>
- <a href="#source-continent">Source Continent IP Geolocation</a>
- <a href="#source-country">Source Country IP Geolocation</a>
- <a href="#source-internal-ip">Source Internal IP</a>
- <a href="#source-ip">Source IP</a>
- <a href="#traffic-destination">Traffic Destination</a>
- <a href="#traffic-source">Traffic Source</a>
- <a href="#download-and-upload-file-types">Upload File Types</a>
- <a href="#download-and-upload-mime-type">Upload Mime Type</a>
- <a href="#url">URL</a>
- <a href="#url-path">URL Path</a>
- <a href="#url-path-and-query">URL Path &amp; Query</a>
- <a href="#url-query">URL Query</a>
- <a href="#virtual-network">Virtual Network</a>

**Identity**

- <a href="#users">SAML Attributes</a>
- <a href="#users">User Email</a>
- <a href="#users">User Group Emails</a>
- <a href="#users">User Group IDs</a>
- <a href="#users">User Group Names</a>
- <a href="#users">User Name</a>

**Device Posture**

- <a href="#device-posture">Passed Device Posture Checks</a>

**Device attributes**

- <a href="#device-attributes">Device OS</a>
- <a href="#device-attributes">Device Name</a>
- <a href="#device-attributes">Device Serial Number</a>
- <a href="#device-attributes">Device ID</a>
- <a href="#device-attributes">Device Manufacturer</a>
- <a href="#device-attributes">Device Model</a>
- <a href="#device-attributes">Device Client Version</a>
- <a href="#device-attributes">Device Tag</a>

</details>

The Block action blocks outbound traffic from reaching destinations you specify within the [Selectors](#selectors) and [Value](#value) fields. For example, the following configuration blocks users from being able to upload any file type to Google Drive:

| Selector | Operator | Value | Logic | Action |
| --- | --- | --- | --- | --- |
| Application | in | `Google Drive` | And | Block |
| Upload Mime Type | matches regex | `.*` |  | |

When an HTTP policy blocks a WebSocket upgrade request, Gateway returns `403 Forbidden` instead of a `302 Found` redirect to the [block page](https://developers.cloudflare.com/cloudflare-one/reusable-components/custom-pages/gateway-block-page/).

#### Cloudflare One Client block notifications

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

Turn on **Display block notification for Cloudflare One Client** to display notifications for Gateway block events. Blocked users will receive an operating system notification from the Cloudflare One Client with a custom message you set. If you do not set a custom message, the Cloudflare One Client will display a default message. Custom messages must be 100 characters or less. The Cloudflare One Client will only display one notification per minute.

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

### Redirect

API value: `redirect`

<details>

<summary>

Available selectors

</summary>

**Traffic**

- <a href="#access-infrastructure-target">Access Infrastructure Target</a>
- <a href="#application">Application</a>
- <a href="#content-categories">Content Categories</a>
- <a href="#destination-continent">Destination Continent IP Geolocation</a>
- <a href="#destination-country">Destination Country IP Geolocation</a>
- <a href="#destination-ip">Destination IP</a>
- <a href="#domain">Domain</a>
- <a href="#host">Host</a>
- <a href="#http-method">HTTP Method</a>
- <a href="#proxy-endpoint">Proxy Endpoint</a>
- <a href="#security-risks">Security Risks</a>
- <a href="#source-continent">Source Continent IP Geolocation</a>
- <a href="#source-country">Source Country IP Geolocation</a>
- <a href="#source-internal-ip">Source Internal IP</a>
- <a href="#source-ip">Source IP</a>
- <a href="#url">URL</a>
- <a href="#url-path">URL Path</a>
- <a href="#url-path-and-query">URL Path &amp; Query</a>
- <a href="#url-query">URL Query</a>
- <a href="#virtual-network">Virtual Network</a>

**Identity**

- <a href="#users">SAML Attributes</a>
- <a href="#users">User Email</a>
- <a href="#users">User Group Emails</a>
- <a href="#users">User Group IDs</a>
- <a href="#users">User Group Names</a>
- <a href="#users">User Name</a>

**Device Posture**

- <a href="#device-posture">Passed Device Posture Checks</a>

**Device attributes**

- <a href="#device-attributes">Device OS</a>
- <a href="#device-attributes">Device Name</a>
- <a href="#device-attributes">Device Serial Number</a>
- <a href="#device-attributes">Device ID</a>
- <a href="#device-attributes">Device Manufacturer</a>
- <a href="#device-attributes">Device Model</a>
- <a href="#device-attributes">Device Client Version</a>
- <a href="#device-attributes">Device Tag</a>

</details>

The Redirect action allows you to redirect matched HTTP requests to a different URL you specify. For example, if your users browse to the public web page of a SaaS app, you can redirect them to your own self-hosted instance, a single sign-on page, or an internal policy page.

To redirect URLs with a Block action and the block page, refer to [Redirect to a block page](https://developers.cloudflare.com/cloudflare-one/reusable-components/custom-pages/gateway-block-page/#redirect-to-a-block-page).

#### Policy settings

In **Policy URL redirect**, you can define what URL to redirect matched requests to. The redirect URL can contain paths and queries. For example, you can redirect `example.com` to `cloudflare.com/path/to/page?querystring=x`.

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

When you turn on **Preserve original path and query string**, Gateway will append the original path and query string to the redirected URL. Paths and queries in the redirect URL take precedence over the original URL. For example, if the original URL is `example.com/path/to/page?querystring=X` and the redirect URL is `cloudflare.com/redirect-path?querystring=Y`, Gateway will redirect requests to:

```txt
cloudflare.com/redirect-path/path/to/page?querystring=Y
```

When you turn on both options, Gateway will preserve the original path and query string, then append policy context to the end of the redirect URL. For example, if the original URL is `example.com/path/to/page?querystring=X&k=1` and the redirect URL is `cloudflare.com/redirect-path?querystring=Y`, Gateway will redirect requests to:

```txt
cloudflare.com/redirect-path/path/to/page?querystring=Y&k=1&cf_user_email=user@example.com
```

### Forward Beta

API value: `forward`

Public beta

The Gateway Forward action is available in public beta on all Zero Trust plans. Workers usage is subject to [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/).

Forward invokes a Worker on permitted HTTP traffic. The Worker can modify a request before sending it to its original destination, transform the response, return a synthetic response, or run background work.

Forward policies run in a separate phase after HTTP request policies and before body policies and inspection. Gateway invokes the Worker selected by the first matching Forward policy in order of precedence.

Gateway inspects the original body before delivering it to the Worker. A body-inspection Block decision can interrupt the Worker.

An Allow decision does not skip the Forward phase. A Forward policy does not override a Block decision.

Use request metadata selectors, identity, and device posture conditions to select traffic. Body inspection results, DLP matches, and response selectors cannot select a Worker.

HTTPS traffic requires TLS decryption. Do Not Inspect traffic bypasses Forward. Gateway does not invoke a Worker for CONNECT tunnels, protocol upgrades, or trailers. WebSocket traffic connects directly to the original upstream service and bypasses the Worker. Refer to [Known limitations](https://developers.cloudflare.com/cloudflare-one/traffic-controls/integrate-workers/forward-traffic/#known-limitations) for protocol restrictions and other constraints.

Refer to [Forward traffic](https://developers.cloudflare.com/cloudflare-one/traffic-controls/integrate-workers/forward-traffic/) for setup, the Worker entrypoint, and inspection order. Start with a [Worker template](https://developers.cloudflare.com/cloudflare-one/traffic-controls/integrate-workers/worker-templates/) for notifications, capture, or transformation.

### Isolate

API value: `isolate`

<details>

<summary>

Available selectors

</summary>

**Traffic**

- <a href="#application">Application</a>
- <a href="#content-categories">Content Categories</a>
- <a href="#domain">Domain</a>
- <a href="#host">Host</a>
- <a href="#http-method">HTTP Method</a>
- <a href="#security-risks">Security Risks</a>
- <a href="#source-continent">Source Continent IP Geolocation</a>
- <a href="#source-country">Source Country IP Geolocation</a>
- <a href="#url">URL</a>
- <a href="#url-path">URL Path</a>
- <a href="#url-path-and-query">URL Path &amp; Query</a>
- <a href="#url-query">URL Query</a>

**Identity**

- <a href="#users">SAML Attributes</a>
- <a href="#users">User Email</a>
- <a href="#users">User Group Emails</a>
- <a href="#users">User Group IDs</a>
- <a href="#users">User Group Names</a>
- <a href="#users">User Name</a>

**Device Posture**

- <a href="#device-posture">Passed Device Posture Checks</a>

**Device attributes**

- <a href="#device-attributes">Device OS</a>
- <a href="#device-attributes">Device Name</a>
- <a href="#device-attributes">Device Serial Number</a>
- <a href="#device-attributes">Device ID</a>
- <a href="#device-attributes">Device Manufacturer</a>
- <a href="#device-attributes">Device Model</a>
- <a href="#device-attributes">Device Client Version</a>
- <a href="#device-attributes">Device Tag</a>

</details>

The Isolate action serves matched traffic to users via [Cloudflare Browser Isolation](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/). For more information on this action, refer to [Isolation policies](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#isolate).

### Do Not Inspect

API value: `off`

<details>

<summary>

Available selectors

</summary>

**Traffic**

- <a href="#application">Application</a>
- <a href="#content-categories">Content Categories</a>
- <a href="#destination-continent">Destination Continent IP Geolocation</a>
- <a href="#destination-country">Destination Country IP Geolocation</a>
- <a href="#destination-ip">Destination IP</a>
- <a href="#domain">Domain</a>
- <a href="#host">Host</a>
- <a href="#proxy-endpoint">Proxy Endpoint</a>
- <a href="#security-risks">Security Risks</a>
- <a href="#source-continent">Source Continent IP Geolocation</a>
- <a href="#source-country">Source Country IP Geolocation</a>
- <a href="#source-internal-ip">Source Internal IP</a>
- <a href="#source-ip">Source IP</a>
- <a href="#virtual-network">Virtual Network</a>

**Identity**

- <a href="#users">SAML Attributes</a>
- <a href="#users">User Email</a>
- <a href="#users">User Group Emails</a>
- <a href="#users">User Group IDs</a>
- <a href="#users">User Group Names</a>
- <a href="#users">User Name</a>

**Device Posture**

- <a href="#device-posture">Passed Device Posture Checks</a>

**Device attributes**

- <a href="#device-attributes">Device OS</a>
- <a href="#device-attributes">Device Name</a>
- <a href="#device-attributes">Device Serial Number</a>
- <a href="#device-attributes">Device ID</a>
- <a href="#device-attributes">Device Manufacturer</a>
- <a href="#device-attributes">Device Model</a>
- <a href="#device-attributes">Device Client Version</a>
- <a href="#device-attributes">Device Tag</a>

</details>

Visibility limitation

When you create a Do Not Inspect policy for a given hostname, application, or app type, you will lose the ability to log or block HTTP requests, apply DLP policies, and perform AV scanning.

Information contained within HTTPS encryption, such as the full requested URL, will not be visible if it bypasses Gateway inspection. However, you can still apply [network policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/) to this traffic. For more information, refer to [TLS decryption](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/tls-decryption/).

Do Not Inspect lets you bypass certain elements from inspection. To prevent Gateway from decrypting and inspecting HTTPS traffic, your policy must match against the Server Name Indication (SNI) in the TLS header. When accessing a Do Not Inspect site in the browser, your browser may display a **Your connection is not private** warning, which you can proceed through to connect. For more information about applications which may require a Do Not Inspect policy, refer to [TLS decryption limitations](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/tls-decryption/#inspection-limitations).

Note

All Do Not Inspect policies are evaluated before any Allow or Block policies, regardless of their position in the policy list. For more information, refer to [Order of enforcement](https://developers.cloudflare.com/cloudflare-one/traffic-controls/order-of-enforcement/#http-policies).

### Do Not Isolate

API value: `noisolate`

<details>

<summary>

Available selectors

</summary>

**Traffic**

- <a href="#application">Application</a>
- <a href="#content-categories">Content Categories</a>
- <a href="#domain">Domain</a>
- <a href="#host">Host</a>
- <a href="#http-method">HTTP Method</a>
- <a href="#security-risks">Security Risks</a>
- <a href="#source-continent">Source Continent IP Geolocation</a>
- <a href="#source-country">Source Country IP Geolocation</a>
- <a href="#url">URL</a>
- <a href="#url-path">URL Path</a>
- <a href="#url-path-and-query">URL Path &amp; Query</a>
- <a href="#url-query">URL Query</a>

**Identity**

- <a href="#users">SAML Attributes</a>
- <a href="#users">User Email</a>
- <a href="#users">User Group Emails</a>
- <a href="#users">User Group IDs</a>
- <a href="#users">User Group Names</a>
- <a href="#users">User Name</a>

**Device Posture**

- <a href="#device-posture">Passed Device Posture Checks</a>

**Device attributes**

- <a href="#device-attributes">Device OS</a>
- <a href="#device-attributes">Device Name</a>
- <a href="#device-attributes">Device Serial Number</a>
- <a href="#device-attributes">Device ID</a>
- <a href="#device-attributes">Device Manufacturer</a>
- <a href="#device-attributes">Device Model</a>
- <a href="#device-attributes">Device Client Version</a>
- <a href="#device-attributes">Device Tag</a>

</details>

The Do Not Isolate action turns off browser isolation for matched traffic. For more information on this action, refer to [Isolation policies](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#do-not-isolate).

### Do Not Scan

API value: `noscan`

<details>

<summary>

Available selectors

</summary>

**Traffic**

- <a href="#application">Application</a>
- <a href="#content-categories">Content Categories</a>
- <a href="#destination-continent">Destination Continent IP Geolocation</a>
- <a href="#destination-country">Destination Country IP Geolocation</a>
- <a href="#destination-ip">Destination IP</a>
- <a href="#domain">Domain</a>
- <a href="#host">Host</a>
- <a href="#http-method">HTTP Method</a>
- <a href="#proxy-endpoint">Proxy Endpoint</a>
- <a href="#security-risks">Security Risks</a>
- <a href="#source-continent">Source Continent IP Geolocation</a>
- <a href="#source-country">Source Country IP Geolocation</a>
- <a href="#source-internal-ip">Source Internal IP</a>
- <a href="#source-ip">Source IP</a>
- <a href="#url">URL</a>
- <a href="#url-path">URL Path</a>
- <a href="#url-path-and-query">URL Path &amp; Query</a>
- <a href="#url-query">URL Query</a>
- <a href="#virtual-network">Virtual Network</a>

**Identity**

- <a href="#users">SAML Attributes</a>
- <a href="#users">User Email</a>
- <a href="#users">User Group Emails</a>
- <a href="#users">User Group IDs</a>
- <a href="#users">User Group Names</a>
- <a href="#users">User Name</a>

**Device Posture**

- <a href="#device-posture">Passed Device Posture Checks</a>

**Device attributes**

- <a href="#device-attributes">Device OS</a>
- <a href="#device-attributes">Device Name</a>
- <a href="#device-attributes">Device Serial Number</a>
- <a href="#device-attributes">Device ID</a>
- <a href="#device-attributes">Device Manufacturer</a>
- <a href="#device-attributes">Device Model</a>
- <a href="#device-attributes">Device Client Version</a>
- <a href="#device-attributes">Device Tag</a>

</details>

When an admin enables AV scanning for uploads and/or downloads, Gateway will scan every supported file. Admins can selectively choose to disable scanning by leveraging the HTTP rules. For example, to prevent AV scanning of files uploaded to or downloaded from `example.com`, an admin would configure the following rule:

| Selector | Operator | Value | Action |
| --- | --- | --- | --- |
| Hostname | matches regex | `.*example.com` | Do Not Scan |

When a Do Not Scan rule matches, nothing is scanned, regardless of file size or whether the file type is supported or not.

### Quarantine

API value: `quarantine`

<details>

<summary>

Available selectors

</summary>

**Traffic**

- <a href="#application">Application</a>
- <a href="#content-categories">Content Categories</a>
- <a href="#destination-continent">Destination Continent IP Geolocation</a>
- <a href="#destination-country">Destination Country IP Geolocation</a>
- <a href="#destination-ip">Destination IP</a>
- <a href="#domain">Domain</a>
- <a href="#host">Host</a>
- <a href="#http-method">HTTP Method</a>
- <a href="#proxy-endpoint">Proxy Endpoint</a>
- <a href="#security-risks">Security Risks</a>
- <a href="#source-continent">Source Continent IP Geolocation</a>
- <a href="#source-country">Source Country IP Geolocation</a>
- <a href="#source-internal-ip">Source Internal IP</a>
- <a href="#source-ip">Source IP</a>
- <a href="#url">URL</a>
- <a href="#url-path">URL Path</a>
- <a href="#url-path-and-query">URL Path &amp; Query</a>
- <a href="#url-query">URL Query</a>
- <a href="#virtual-network">Virtual Network</a>

**Identity**

- <a href="#users">SAML Attributes</a>
- <a href="#users">User Email</a>
- <a href="#users">User Group Emails</a>
- <a href="#users">User Group IDs</a>
- <a href="#users">User Group Names</a>
- <a href="#users">User Name</a>

**Device Posture**

- <a href="#device-posture">Passed Device Posture Checks</a>

**Device attributes**

- <a href="#device-attributes">Device OS</a>
- <a href="#device-attributes">Device Name</a>
- <a href="#device-attributes">Device Serial Number</a>
- <a href="#device-attributes">Device ID</a>
- <a href="#device-attributes">Device Manufacturer</a>
- <a href="#device-attributes">Device Model</a>
- <a href="#device-attributes">Device Client Version</a>
- <a href="#device-attributes">Device Tag</a>

</details>

The Quarantine action sends files in matching requests to a file sandbox to scan for malware. Gateway will only quarantine files not previously seen in the file sandbox. For more information on this action, refer to [File sandboxing](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/file-sandboxing/).

#### Sandbox file types

In **Sandbox file types**, you can select which file types to quarantine with your policy. You must select at least one file type.

File sandboxing supports scanning the following file types:

<details>

<summary>

Supported sandboxing file types

</summary>

- <code>.exe</code>
- <code>.pdf</code>
- <code>.doc</code>
- <code>.docm</code>
- <code>.docx</code>
- <code>.rtf</code>
- <code>.ppt</code>
- <code>.pptx</code>
- <code>.xls</code>
- <code>.xlsm</code>
- <code>.xlsx</code>
- <code>.zip</code>
- <code>.rar</code>

</details>

## Selectors

Use the [shared selector names](https://developers.cloudflare.com/cloudflare-one/traffic-controls/expression-syntax/#selector-names) when creating or updating expressions. Existing expressions using legacy names remain supported.

Use [traffic profiles](https://developers.cloudflare.com/cloudflare-one/traffic-controls/traffic-profiles/) to reuse conditions from this policy section. A profile must support the policy type and match the section where you reference it.

Note

Policies created using the URL selector are case-sensitive.

Gateway matches HTTP traffic against the following selectors, or criteria:

### Access Infrastructure Target

All [targets](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/#1-add-a-target) secured by an [Access infrastructure application](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/).

| UI name | API example |
| --- | --- |
| Access Infrastructure Target | `access.target` |

### Access Private App

All destination IPs and hostnames secured by an [Access self-hosted private application](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/self-hosted-private-app/).

| UI name | API example |
| --- | --- |
| Self-hosted Access App with Private Address | `access.private_app` |

### Application Approval Status

The review approval status of an application from [Shadow IT Discovery](https://developers.cloudflare.com/cloudflare-one/insights/analytics/shadow-it-discovery/) or the [Application Library](https://developers.cloudflare.com/cloudflare-one/team-and-resources/app-library/). For more information, refer to [Review applications](https://developers.cloudflare.com/cloudflare-one/team-and-resources/app-library/#review-applications).

| UI name | API example |
| --- | --- |
| Application Status | `any(app.statuses[*] == "approved")` |

### Application

You can apply HTTP policies to Cloudflare-managed applications and [custom applications](https://developers.cloudflare.com/cloudflare-one/team-and-resources/app-library/custom-applications/) created in your account with the same Application selector. Refer to [Applications and app types](https://developers.cloudflare.com/cloudflare-one/traffic-controls/application-app-types/) for more information.

| UI name | API example |
| --- | --- |
| Application | `any(app.ids[*] in {505})` |

For custom applications, a hostname or destination IP must match the application's definition. Configured ports and protocols further restrict the match. Refer to [custom application matching](https://developers.cloudflare.com/cloudflare-one/traffic-controls/application-app-types/#custom-application-matching).

Multiple API selectors required for Terraform

When using Terraform to create a policy with the [Do Not Inspect](#do-not-inspect) action, you must use the `app.hosts_ids` and `app.supports_ids` selectors. For example, to create a Do Not Inspect policy for Google Cloud Platform traffic, create a policy with both `any(app.hosts_ids[*] in {1245})` and `any(app.supports_ids[*] in {1245})`.

#### Granular controls

When using the *is* operator with the *Application* selector, you can use Application Granular Controls to choose specific actions and operations to match application traffic. For example, you can block file uploads to ChatGPT without blocking all ChatGPT traffic:

| Selector | Operator | Value | Controls | Action |
| --- | --- | --- | --- | --- |
| Application | is | *ChatGPT* | *Upload* | Block |

You can match traffic based on **Application Controls**, which group multiple user actions together, or **Operations**, which allow for granular control of supported API-level actions for an application.

For more information, refer to [Application Granular Controls](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/granular-controls/).

### Body Phase

The phase of an HTTP request. You can use this selector to specify whether to scan either the data sent in an HTTP request to your user's device or from your user's device to a destination. Policies without this selector will scan both the HTTP request and response bodies.

| UI name | API example |
| --- | --- |
| Body Phase | `http.body_phase == \"download\"` |

Body phase mismatch

When combining this selector with the [Download and Upload File Types selectors](#download-and-upload-file-types), ensure you use the matching phase together. For example, use the `download` body phase with the Download File Types selector. If body phase and file type selector logic do not match, the policy may not filter traffic as intended.

### Browser Isolation Beta

Whether the current session is running inside [Remote Browser Isolation](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/). Use this selector to apply different policy behavior to isolated and non-isolated traffic.

| UI name | API example |
| --- | --- |
| Browser Isolation | `is_isolated == true` |

### Content Categories

Applications within a specific [security category](https://developers.cloudflare.com/cloudflare-one/traffic-controls/domain-categories/#content-categories) as categorized by [Cloudflare Radar](https://developers.cloudflare.com/radar/glossary/#content-categories).

| UI name | API example |
| --- | --- |
| Content Categories | `any(content_categories[*] in {1})` |

### Destination Continent

Note

Only applies to traffic sent through the [Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/set-up/#traffic-and-dns-mode-default).

The continent where the request is destined. Geolocation is determined from the target IP address. To specify a continent, enter its two-letter code into the **Value** field:

| Continent | Code |
| --- | --- |
| Africa | `AF` |
| Antarctica | `AN` |
| Asia | `AS` |
| Europe | `EU` |
| North America | `NA` |
| Oceania | `OC` |
| South America | `SA` |

| UI name | API example |
| --- | --- |
| Destination Continent IP Geolocation | `ip.dst.continent == "EU"` |

### Destination Country

Note

Only applies to traffic sent through the [Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/set-up/#traffic-and-dns-mode-default).

The country that the request is destined for. Geolocation is determined from the target IP address. To specify a country, enter its [ISO 3166-1 Alpha 2 code ↗︎](https://www.iso.org/obp/ui/#search/code/) in the **Value** field.

| UI name | API example |
| --- | --- |
| Destination Country IP Geolocation | `ip.dst.country == "RU"` |

### Destination IP

Note

Only applies to traffic sent through the [Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/set-up/#traffic-and-dns-mode-default).

The IP address of the request's target.

| UI name | API example |
| --- | --- |
| Destination IP | `ip.dst in {198.51.100.0/24}` |

### Device attributes

Use device attributes to target devices directly, without creating a posture check. These selectors match information about enrolled Cloudflare One Clients, including administrator-assigned tags.

The **Device attributes** group includes the following selectors:

| UI name | API example |
| --- | --- |
| Device OS | `device.os.type == "windows"` |
| Device Name | `device.name == "kiosk-01"` |
| Device Serial Number | `device.serial_number in {"ABC123" "DEF456"}` |
| Device ID | `device.id == "6d48997c-a1ec-4b16-b42e-d43ab4d071d1"` |
| Device Manufacturer | `device.manufacturer == "Acme"` |
| Device Model | `device.model == "Model One"` |
| Device Client Version | `device.client_version >= "2026.1.0"` |
| Device Tag | `device.tags["device-type"] == "kiosk"` |

You can [tag devices](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/#tag-devices) with key-value pairs and use **Device Tag** to apply policies to those groups.

To match an OS version, select one **Device OS** and select **Add version**. For supported operators, OS-specific version fields, and matching behavior, refer to [Device attributes](https://developers.cloudflare.com/cloudflare-one/traffic-controls/device-attributes/).

When using the API or Terraform, put device attribute expressions in `identity`.

### Device Posture

With the Device Posture selector, admins can use signals from end-user devices to secure access to their internal and external resources. For example, a security admin can choose to limit all access to internal applications based on whether specific software is installed on a device and/or if the device or software are configured in a particular way.

To match OS, hostname, serial number, physical-device ID, hardware, or client version without a posture check, use [device attribute selectors](https://developers.cloudflare.com/cloudflare-one/traffic-controls/device-attributes/). Continue to use posture checks for device health requirements.

For more information on device posture checks, refer to [Device posture](https://developers.cloudflare.com/cloudflare-one/reusable-components/posture-checks/).

| UI name | API example |
| --- | --- |
| Passed Device Posture Checks | `any(device_posture.checks.failed[*] in {"1308749e-fcfb-4ebc-b051-fe022b632644"})`, `any(device_posture.checks.passed[*] in {"1308749e-fcfb-4ebc-b051-fe022b632644"})"` |

### Domain

Use this selector to match against a domain and all subdomains. For example, you can match `example.com` and its subdomains, such as `www.example.com`.

| UI name | API example |
| --- | --- |
| Domain | `any(domains[*] == "example.com")` |

Gateway policies do not support domains with non-Latin characters directly. To use a domain with non-Latin characters, add it to a [list](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/).

### Download and Upload File Size

Use these selectors to limit the file size of upload or download transactions. File sizes are measured in mebibytes (MiB).

| UI name | API example |
| --- | --- |
| Download File Size (MiB) | `http.download.file.size >= 10` |

| UI name | API example |
| --- | --- |
| Upload File Size (MiB) | `http.upload.file.size < 10` |

### Download and Upload File Types

Deprecated selectors

The *Download File Types* and *Upload File Types* selectors supersede the *Download File Type* and *Upload File Type* selectors. Gateway will still evaluate policies with the previous selectors. However, Cloudflare recommends migrating any policies with deprecated selectors to the new corresponding selectors.

These selectors will scan file signatures in the HTTP body. You can select from file categories or [specific file types](#supported-file-types), such as executables, archives and compressed files, unscannable files, Microsoft 365/Office documents, and Adobe files.

| UI name | API example |
| --- | --- |
| Download File Types | `any(http.download.file.types[*] in {"docx" "7z"})` |

| UI name | API example |
| --- | --- |
| Upload File Types | `any(http.upload.file.types[*] in {"compressed"})` |

#### Supported file types

Gateway supports the following file types for use with the *Download File Types* and *Upload File Types* selectors:

<details>

<summary>

Compressed

</summary>

- 7-Zip archive (<code>.7z</code>)
- <code>bzip2</code> archive (<code>.bz2</code>)
- GNU Gzip archive (<code>.gz</code>)
- Microsoft Cabinet file (<code>.cab</code>)
- Microsoft Compiled HTML Help file (<code>.chm</code>)
- RAR archive (<code>.rar</code>)
- <code>xz</code> archive (<code>.xz</code>)
- ZIP archive (<code>.zip</code>)

</details>

<details>

<summary>

Documents

</summary>

- Microsoft Office/365 files
  - Word document (<code>.doc</code>, <code>.docx</code>, <code>.docm</code>)
  - Excel spreadsheet (<code>.xls</code>, <code>.xlsx</code>, <code>.xlsm</code>)
  - PowerPoint presentation (<code>.ppt</code>, <code>.pptx</code>, <code>.pptm</code>)
- PDF document (<code>.pdf</code>)

</details>

<details>

<summary>

Executable

</summary>

- Apple Software Package (<code>.pkg</code>)
- Dynamic-link library (DLL) file (<code>.dll</code>)
- Executable and Linkable Format (ELF) file (<code>.elf</code>)
- Java archive (JAR) package (<code>.jar</code>)
- Java class file (<code>.class</code>)
- Mach object (Mach-O) file (<code>.macho</code>)
- Microsoft Windows installer (<code>.msi</code>)
- Microsoft Software Installer (<code>.msix</code>, <code>.appx</code>)
- Microsoft Windows executable (<code>.exe</code>)

</details>

<details>

<summary>

Image

</summary>

- Adobe Photoshop document (<code>.psd</code>)
- Bitmap image (<code>.bmp</code>)
- GIF image (<code>.gif</code>)
- Icon file (<code>.ico</code>)
- JPEG image (<code>.jpg</code>, <code>.jpeg</code>)
- PNG image (<code>.png</code>)
- WebP image (<code>.webp</code>)

</details>

<details>

<summary>

Other

</summary>

- BitTorrent file (<code>.torrent</code>)

</details>

<details>

<summary>

System

</summary>

- Apple Disk Image (<code>.dmg</code>)

</details>

<details>

<summary>

Unscannable

</summary>

- Password-protected Microsoft Office document
- Password-protected PDF
- Password-protected ZIP archive
- Unscannable ZIP archive

</details>

### Download and Upload Mime Type

These selectors depend on the `Content-Type` header being present in the request (for uploads) or response (for downloads). The MIME type value must match the format used in the `Content-Type` header (for example, `image/png`, `application/pdf`).

| UI name | API example |
| --- | --- |
| Download Mime Type | `http.download.mime == "image/png"` |

| UI name | API example |
| --- | --- |
| Upload Mime Type | `http.upload.mime == "image/png"` |

### DLP Profile

Use [Cloudflare Data Loss Prevention (DLP)](https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/) to scan HTTP traffic for the presence of sensitive data such as personally identifiable information (PII) or source code. You must configure a [DLP profile](https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/dlp-profiles/) before you can use this selector in a policy.

| UI name | API example |
| --- | --- |
| DLP Profile | `any(dlp.profiles[*] in {\"a0cabf16-7491-4c9a-ac02-f64cabc66394\"})` |

### Is MCP Beta

Whether the HTTP request was identified as [Model Context Protocol (MCP) ↗︎](https://www.cloudflare.com/learning/ai/what-is-model-context-protocol-mcp/) traffic. Gateway detects MCP traffic by inspecting protocol-specific headers and payload characteristics. Use this selector to build policies that allow, block, or isolate MCP traffic across your network.

| UI name | API example |
| --- | --- |
| Is MCP | `experimental.is_mcp == true` |

For example, the following policy blocks MCP traffic that does not arrive through an [MCP portal](https://developers.cloudflare.com/cloudflare-one/access-controls/ai-controls/mcp-portals/):

| Selector | Operator | Value | Logic | Action |
| --- | --- | --- | --- | --- |
| Is MCP | is | *True* | And | Block |
| Traffic Source | is not | *MCP portal* |  | |

### Host

Use this selector to match against only the hostname specified. For example, you can match `test.example.com` but not `example.com` or `www.test.example.com`.

| UI name | API example |
| --- | --- |
| Host | `host == "example.com"` |

Gateway policies do not support hostnames with non-Latin characters directly. To use a hostname with non-Latin characters, add it to a [list](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/).

Note

Some hostnames (`example.com`) will invisibly redirect to the www subdomain (`www.example.com`). To match this type of website, use the [Domain](#domain) selector instead of the Host selector.

### HTTP Method

The HTTP request method used in the traffic.

| UI name | API example |
| --- | --- |
| HTTP Method | `http.request.method == "GET"` |

### HTTP Response

The HTTP response status code received by the traffic.

| UI name | API example |
| --- | --- |
| URL | `http.response.status_code == "200"` |

### Package Ecosystem

The package registry ecosystem detected from the HTTP request URL. For more information, refer to [Package registry security](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/package-registry-security/).

| UI name | API example |
| --- | --- |
| Package Ecosystem | `pkg.ecosystem == "npm"` |

### Package Name

The name of the package detected from the HTTP request URL.

| UI name | API example |
| --- | --- |
| Package Name | `pkg.name == "lodash"` |

### Package Namespace

The namespace of the package, when the ecosystem supports one. For npm, this is the scope. For Maven, this is the group ID. For Go, this is the module path.

| UI name | API example |
| --- | --- |
| Package Namespace | `pkg.namespace == "@babel"` |

### Package URL (PURL)

The [Package URL ↗︎](https://github.com/package-url/purl-spec) derived from the detected package coordinates.

| UI name | API example |
| --- | --- |
| Package URL | `pkg.purl == "pkg:npm/lodash@4.17.21"` |

### Package Version

The version of the package detected from the HTTP request URL. Supports exact match and ecosystem-aware version comparison operators. For more information on version comparison semantics, refer to [Package registry security](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/package-registry-security/#version-comparison-operators).

| UI name | API example |
| --- | --- |
| Package Version | `pkg.version == "4.17.21"` |

### Proxy Endpoint

The [proxy server](https://developers.cloudflare.com/cloudflare-one/traffic-controls/proxy-endpoints/) where your browser forwards HTTP traffic.

| UI name | API example |
| --- | --- |
| Proxy Endpoint | `proxy.endpoint == "3ele0ss56t.proxy.cloudflare-gateway.com"` |

### Security Risks

Applications within a specific [security category](https://developers.cloudflare.com/cloudflare-one/traffic-controls/domain-categories/#security-categories) as categorized by [Cloudflare Radar](https://developers.cloudflare.com/radar/glossary/#content-categories).

| UI name | API example |
| --- | --- |
| Security Categories | `any(security_categories[*] in {1})` |

### Source Continent

The continent of the user making the request.

Geolocation is determined from the device's public IP address (typically assigned by the user's ISP). To specify a continent, enter its two-letter code into the **Value** field:

| Continent | Code |
| --- | --- |
| Africa | `AF` |
| Antarctica | `AN` |
| Asia | `AS` |
| Europe | `EU` |
| North America | `NA` |
| Oceania | `OC` |
| South America | `SA` |

| UI name | API example |
| --- | --- |
| Source Continent IP Geolocation | `ip.src.continent == "North America"` |

### Source Country

The country of the user making the request.

Geolocation is determined from the device's public IP address (typically assigned by the user's ISP). To specify a country, enter its [ISO 3166-1 Alpha-2 code ↗︎](https://www.iso.org/obp/ui/#search/code/) in the **Value** field.

| UI name | API example |
| --- | --- |
| Source Country IP Geolocation | `ip.src.country == "RU"` |

### Source Internal IP

Use this selector to apply HTTP policies to a private IP address, assigned by a user's local network, that requests arrive to Gateway from.

| UI name | API example |
| --- | --- |
| Source Internal IP | `ip.src_internal == "192.168.86.0/27"` |

### Source IP

The originating IP address or addresses of a device proxied by Gateway.

| UI name | API example |
| --- | --- |
| Source IP | `ip.src[*] in {10.0.0.0/8}` |

### Traffic Destination Beta

The method used to off-ramp traffic from Cloudflare. Use this selector to apply policies based on how traffic leaves Gateway.

| UI name | API example |
| --- | --- |
| Traffic Destination | `offramp.type == "internet"` |

Available values: `internet` (Internet), `cloudflare_wan` (Cloudflare WAN), `cloudflare_tunnel` (Cloudflare Tunnel), `device_client` (Cloudflare One Client), `mesh` (Mesh).

### Traffic Source Beta

The method used to on-ramp traffic to Cloudflare. Use this selector to apply policies based on how traffic reaches Gateway.

| UI name | API example |
| --- | --- |
| Traffic Source | `onramp.type == "device_client"` |

Available values: `device_client` (Device client), `mesh` (Mesh), `cloudflare_wan` (Cloudflare WAN), `clientless_rdp` (Clientless RDP), `proxy_endpoint` (Proxy endpoint), `agentless_biso` (Clientless Browser Isolation), `mcp_portal` (MCP portal).

### URL

Gateway ignores trailing forward slashes (`/`) in URLs. For example, `https://example.com` and `https://example.com/` will count as the same URL and may return a duplicate error.

| UI name | API example |
| --- | --- |
| URL | `http.request.uri matches "/r/gaming"` |

### URL Path

The pathname of a webpage's URL.

| UI name | API example |
| --- | --- |
| URL Path | `http.request.uri.path == \"/foo/bar\"` |

### URL Path and Query

The pathname and query of a webpage's URL.

| UI name | API example |
| --- | --- |
| URL Path and Query | `http.request.uri.path_and_query == \"/foo/bar?ab%242=%2A342\"` |

### URL Query

The query of a webpage's URL.

| UI name | API example |
| --- | --- |
| URL Query | `http.request.uri.query == "ab%242=%2A342"` |

### Users

Use these selectors to match against identity attributes.

| UI name | API example |
| --- | --- |
| User Email | `identity.email == "user@example.com"` |
| User Name | `identity.name == "Test User"` |
| User Group IDs | `any(identity.groups[*].id in {"group_id"})` |
| User Group Names | `any(identity.groups[*].name in {"group_name"})` |
| User Group Emails | `any(identity.groups[*].email in {"group@example.com"})` |
| SAML Attributes | `any(identity.saml_attributes["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"] in {"Test User"})` |

### Virtual Network

Use this selector to match all traffic routed through a specific [Virtual Network](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/tunnel-virtual-networks/) via the Cloudflare One Client.

| UI name | API example |
| --- | --- |
| Virtual Network | `vnet.id == "957fc748-591a-e96s-a15d-1j90204a7923"` |

### WebSocket Upgrade

Whether the client requested a WebSocket upgrade, regardless of whether it succeeded. Use this Boolean selector in HTTP Allow and Block policies.

| UI name | API example |
| --- | --- |
| WebSocket Upgrade | `ws.upgrade` |

Use `not ws.upgrade` to match requests without a WebSocket upgrade. For a policy example and logging details, refer to [Filter WebSocket traffic](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/common-policies/#filter-websocket-traffic).

## Comparison operators

Comparison operators are the way Gateway matches traffic to a selector. When you choose a **Selector** in the dashboard policy builder, the **Operator** dropdown menu will display the available options for that selector.

| Operator | Meaning |
| --- | --- |
| is | equals the defined value |
| is not | does not equal the defined value |
| in | matches at least one of the defined values |
| not in | does not match any of the defined values |
| in list | in a pre-defined [list](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/) of values |
| not in list | not in a pre-defined [list](https://developers.cloudflare.com/cloudflare-one/reusable-components/lists/) of values |
| matches regex | regex evaluates to true |
| does not match regex | regex evaluates to false |
| greater than | exceeds the defined number |
| greater than or equal to | exceeds or equals the defined number |
| less than | below the defined number |
| less than or equal to | below or equals the defined number |

## Value

In the **Value** field, you can input a single value when using an equality comparison operator (such as *is*) or multiple values when using a containment comparison operator (such as *in*). Additionally, you can use [regular expressions](#regular-expressions) (or regex) to specify a range of values for supported selectors.

### Regular expressions

Regular expressions are evaluated using Rust. The Rust implementation is slightly different than regex libraries used elsewhere. For more information, refer to our guide for [Wildcards](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/app-paths/#wildcards). To evaluate if your regex matches, you can use [Rustexp ↗︎](https://rustexp.lpil.uk/).

Gateway evaluates regular expressions with Unicode support turned off, so a pattern with non-ASCII characters, such as Cyrillic letters, returns an error. To turn Unicode on, add the `u` flag: `(?u)` at the start applies it to the whole expression, and `(?u:...)` applies it to part of it. Domain names with non-ASCII characters reach Gateway in their punycode form, which starts with `xn--`. To match such a domain, write the regular expression against its punycode form.

If you want to match multiple values, you can use the pipe symbol (`|`) as an OR operator. You do not need to use an escape character (`\`) before the pipe symbol. For example, the following expression evaluates to true when the hostname matches either `.*whispersystems.org` or `.*signal.org`:

| Selector | Operator | Value |
| --- | --- | --- |
| Host | matches regex | `.*whispersystems.org\|.*signal.org` |

In addition to regular expressions, you can use [logical operators](#logical-operators) to match multiple values.

## Logical operators

To evaluate multiple conditions in an expression, select the **And** logical operator. These expressions can be compared further with the **Or** logical operator.

| Operator | Meaning |
| --- | --- |
| And | match all of the conditions in the expression |
| Or | match any of the conditions in the expression |

The **Or** operator will only work with conditions in the same expression group. For example, you cannot compare conditions in **Traffic** with conditions in **Identity** or **Device Posture**.

If a condition in an expression joins a request attribute (such as *Source IP*) and a response attribute (such as *a DLP Profile*), then the condition will be evaluated when the response is received.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/#page","headline":"HTTP policies","description":"Configure HTTP policies in Gateway.","url":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/og.png?v=09272ecf64fa8fc1","dateModified":"2026-12-16","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["TLS","SAML"]}
```
