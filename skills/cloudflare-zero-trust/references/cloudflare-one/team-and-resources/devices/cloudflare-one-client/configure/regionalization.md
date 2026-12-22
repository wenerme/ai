---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: How the Cloudflare One Client keeps its connection to Cloudflare inside your account's processing region.
title: Regionalization
image: https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/regionalization/og.png?v=f50ec41f006100f4
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Regionalization

<details>

<summary>

Feature availability

</summary>

| <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/">Client modes</a> | <a href="https://www.cloudflare.com/teams-pricing/">Zero Trust plans ↗︎</a> |
| --- | --- |
| <ul><li>Traffic and DNS mode</li><li>Traffic only mode</li><li>Local proxy mode</li></ul> | Enterprise plans with <a href="https://developers.cloudflare.com/data-localization/regional-services/">Regional Services</a> |

| System | Availability | Minimum client version |
| --- | --- | --- |
| Windows | ✅ | 2026.10.2792.1 |
| macOS | ✅ | 2026.10.2792.1 |
| Linux | ✅ | 2026.10.2792.1 |
| iOS | ❌ | |
| Android | ❌ | |
| ChromeOS | ❌ | |

</details>

When regionalization is enabled for your account, the Cloudflare One Client (formerly WARP) connects to Cloudflare only in your account's active processing region. You select the processing region in [Cloudflare One ↗︎](https://dash.cloudflare.com/?to=/:account/one/settings) under **Settings** > **Processing region**. The client's connection terminates in a Cloudflare data center inside the region instead of the nearest data center worldwide.

Beta

Client regionalization is in beta and is not yet fully supported. Cloudflare is enabling it for accounts gradually. Selecting a processing region does not by itself enable client regionalization for your account. Contact your account team to request access.

## How it works

When regionalization is enabled for your account and a processing region other than **Earth (default)** is active, Cloudflare sends each device a regional configuration as part of its device profile. The client uses it to connect to a Cloudflare data center in the region and to verify that the server holds a certificate for the region.

If the client cannot reach a server in the region or cannot verify the server's certificate, it does not connect. It never falls back to a connection outside the region.

## Requirements

- Client regionalization must be enabled for your account. Contact your account team.
- Regional Services must be configured for Cloudflare One on your account, with a processing region other than **Earth (default)** selected. Refer to [Switch the processing region](https://developers.cloudflare.com/data-localization/how-to/gateway-regional-services/#switch-the-processing-region).
- Devices must run Windows, macOS, or Linux.
- Devices in Traffic and DNS mode or Traffic only mode must use the MASQUE [device tunnel protocol](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#device-tunnel-protocol) over HTTP/3, and must reach the [MASQUE ingress IPs](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/firewall/#masque) over UDP. WireGuard and HTTP/2 are not supported.

## Behavior by client mode

| Client mode | Behavior |
| --- | --- |
| Traffic and DNS mode, Traffic only mode | The tunnel connects in the region over MASQUE and HTTP/3. If the device uses WireGuard, the client shows [`CF_REGIONAL_TRANSPORT_UNSUPPORTED`](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/client-errors/#cf_regional_transport_unsupported). |
| Local proxy mode | The proxy connects in the region. Local proxy mode always uses MASQUE over HTTP/3. |
| DNS only mode, Device information only mode | Not affected. These modes do not open a tunnel to Cloudflare. |

A regionalized client does not fall back to HTTP/2.

## Switch regions

When you [switch the processing region](https://developers.cloudflare.com/data-localization/how-to/gateway-regional-services/#switch-the-processing-region) or return to **Earth (default)**, Cloudflare sends devices the new configuration. Each device disconnects and reconnects using the new configuration. Expect a short interruption on every connected device.

A device that has not yet received the new configuration may briefly show [`CF_REGIONAL_CONFIGURATION_REJECTED`](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/client-errors/#cf_regional_configuration_rejected). The client fetches the latest configuration and retries on its own.

## Verify the region on a device

### Via the client GUI

In the Cloudflare One Client, go to **Settings**. The **Region** row shows the key of the region that the client connects to. The row does not appear when the account is not regionalized.

### Via the CLI

Run the following command:

```sh
warp-cli settings
```

A regionalized device shows lines similar to the following:

```txt
(network policy)	Server auth config: ca_bundle(sha256)=<HASH> tunnel_sni=<TUNNEL_SNI> proxy_sni=<PROXY_SNI>
(network policy)	Regionalization: region_key=<REGION_KEY> region_short_id=<REGION_ID>
```

- `(network policy)` means the device received the value from your device profile. `(local policy)` means an MDM file sets it.
- `Regionalization: not set` means the account is not regionalized.
- `invalid (<reason>)` means the configuration cannot be used. Refer to [`CF_INVALID_SERVER_AUTH_CONFIGURATION`](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/client-errors/#cf_invalid_server_auth_configuration).

The same lines appear in `warp-settings.txt` in the [client diagnostic logs](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/diagnostic-logs/).

## Pin the region with MDM

On Windows, macOS, and Linux, you can pin a device to a region with the [`regionalization` and `server_auth_config` MDM parameters](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/parameters/#regionalization). The pinned values replace the regional configuration from the device profile. Set both parameters. If the MDM file sets only one of them, the client does not connect.

Caution

A pinned region does not change when you switch regions. Update or remove it before you switch, or pinned devices may fail to connect.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/regionalization/#page","headline":"Regionalization","description":"How the Cloudflare One Client keeps its connection to Cloudflare inside your account's processing region.","url":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/regionalization/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/regionalization/og.png?v=f50ec41f006100f4","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
