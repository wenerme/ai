---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Set up Browser Isolation in Browser Isolation.
title: Set up Browser Isolation
image: https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/setup/og.png?v=cce0f6cefea1cd39
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Set up Browser Isolation

Browser Isolation is enabled through [Secure Web Gateway HTTP policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/). By default, no traffic is isolated until you have added an Isolate policy to your HTTP policies.

## 1. Connect devices to Cloudflare

Setup instructions vary depending on how you want to connect your devices to Cloudflare. Refer to the links below to view the setup guide for each deployment option.

| Connection | Mode | Description |
| --- | --- | --- |
| [Traffic and DNS mode](https://developers.cloudflare.com/cloudflare-one/traffic-controls/get-started/http/) | In-line | Apply identity-based HTTP policies to traffic proxied through the Cloudflare One Client. |
| [Access](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/isolate-application/) | In-line | Apply identity-based HTTP policies to Access applications that are rendered in a remote browser. |
| [Gateway proxy endpoint (source IP)](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/setup/non-identity/) | In-line | Apply non-identity HTTP policies to traffic forwarded to a [source IP proxy endpoint](https://developers.cloudflare.com/cloudflare-one/traffic-controls/proxy-endpoints/#source-ip-endpoint). |
| [Gateway proxy endpoint (authorization)](https://developers.cloudflare.com/cloudflare-one/traffic-controls/proxy-endpoints/#authorization-endpoint) | In-line | Apply identity-based HTTP policies to traffic forwarded to an [authorization proxy endpoint](https://developers.cloudflare.com/cloudflare-one/traffic-controls/proxy-endpoints/#authorization-endpoint). |
| [Cloudflare WAN](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/setup/non-identity/) | In-line | Apply non-identity HTTP policies to traffic connected through a GRE or IPsec tunnel (site-to-site encrypted connections to Cloudflare's network). |
| [Clientless remote browser](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/setup/clientless-browser-isolation/) | Prefixed URL | Render web pages in a remote browser when users go to `https://<your-team-name>.cloudflareaccess.com/browser/<URL>`. |

**In-line** mode means traffic is inspected as it flows through Gateway — users browse to websites using normal URLs, not a special Cloudflare prefix. Some in-line methods require device or network configuration, such as installing the Cloudflare One Client or configuring a PAC file. **Prefixed URL** mode requires users to visit a Cloudflare-hosted URL that wraps the target website.

## 2. Build an Isolation policy

To configure Browser Isolation policies:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com), go to **Traffic controls** > **Firewall policies** > **HTTP**.
2. Select **Add a policy** and enter a name for the policy.
3. Use the HTTP policy [selectors](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/#selectors) and [operators](https://developers.cloudflare.com/cloudflare-one/traffic-controls/http-policies/#comparison-operators) to specify the websites or content you want to isolate.
4. For **Action**, choose either [*Isolate*](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#isolate) or [*Do not Isolate*](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#do-not-isolate).
5. (Optional) Configure [settings](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#policy-settings) for an Isolate policy.
6. Select **Create policy**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Zero Trust Write** permission.

Create an HTTP policy with the `isolate` or `noisolate` action using [`cf zero-trust gateway rules create`](https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/#cf-zero-trust-gateway-rules-create). For example, the following policy isolates all security threats and prevents users from downloading files:

```sh
cf zero-trust gateway rules create \
  --name "Isolate all security threats" \
  --enabled true \
  --action isolate \
  --filters http \
  --traffic 'any(http.request.uri.security_category[*] in {68 178 80 83 176 175 117 131 134 151 153})' \
  --rule-settings-biso-admin-controls-version v2 \
  --rule-settings-biso-admin-controls-download disabled
```

- `--action`: `isolate` for *Isolate* or `noisolate` for *Do not Isolate*.
- `--rule-settings-biso-admin-controls-*`: (Optional) The [policy settings](https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/isolation-policies/#policy-settings) for an Isolate policy.
- `--enabled true`: Turns on the policy. `cf` creates policies turned off unless you pass this flag.

Next, [verify that your policy is working](#3-check-if-a-web-page-is-isolated).

## 3. Check if a web page is isolated

Users can see if a webpage is isolated by using one of the following methods:

- Select the padlock in the address bar and check for the presence of a Cloudflare Root CA.
- Right-click the web page and view the context menu options.

### Normal browsing

- A non-Cloudflare root certificate indicates that Cloudflare did not proxy this web page. The root certificate is the certificate authority (CA) that your browser trusts to verify the site's identity.![Website does not present a Cloudflare root certificate](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1330,height=760,format=webp/_astro/non-cloudflare-root-ca.DUtGDw33.png)
- The right-click context menu will have all of the normal options.![Normal right-click menu in browser](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=801,height=521,format=webp/_astro/non-isolated-browser.B9h2hRe6.png)

### Isolated browsing

- A Cloudflare root certificate indicates traffic was proxied through Cloudflare Gateway.![Website presents a Cloudflare root certificate](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1330,height=760,format=webp/_astro/cloudflare-gateway-root-ca.DLxxnVYn.png)
- The right-click context menu will be simplified.![Simplified right-click menu in browser](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=860,height=580,format=webp/_astro/isolated-browser.CBtYLGGn.png)

#### Disconnect Browser Isolation

Cloudflare One Client users can temporarily disable remote browsing by [disconnecting the Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#lock-device-client-switch). Once the Cloudflare One Client is disconnected, a refresh will return the non-isolated page.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/setup/#page","headline":"Set up Browser Isolation","description":"Set up Browser Isolation in Browser Isolation.","url":"https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/setup/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/setup/og.png?v=cce0f6cefea1cd39","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
