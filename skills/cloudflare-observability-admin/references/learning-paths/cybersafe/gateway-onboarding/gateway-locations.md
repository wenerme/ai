---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Set up Gateway DNS locations.
title: Gateway locations
image: https://developers.cloudflare.com/learning-paths/cybersafe/gateway-onboarding/gateway-locations/og.png?v=be7c774d0ef3c727
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/learning-paths/llms.txt
> Use this file to discover all available pages before exploring further.

# Gateway locations

DNS locations are a collection of DNS endpoints which can be mapped to physical entities such as offices, homes, or data centers.

The fastest way to start filtering DNS queries from a location is by changing the DNS resolvers at the router.

## Add a DNS location

To add a DNS location to Gateway:

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Traffic controls** > **Resolver endpoints**.
2. Select **Add a location**.
3. Choose a name for your DNS location.
4. Choose at least one [DNS endpoint](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-endpoints/#dns-endpoints) to resolve your organization's DNS queries.
5. (Optional) Toggle the following settings:
   - **Enable EDNS client subnet** sends a user's IP geolocation to authoritative DNS nameservers. [EDNS Client Subnet (ECS)](https://developers.cloudflare.com/cloudflare-one/glossary/?term=ecs) helps reduce latency by routing the user to the closest origin server. Cloudflare enables EDNS in a privacy preserving way by not sending the user's exact IP address but rather the first `/24` range of the larger range that contains their IP address. This `/24` range will share the same geographic location as the user's exact IP address.
   - **Set as Default DNS Location** sets this location as the default DoH endpoint for DNS queries.
   - **Enable DNS64** requests [DNS64](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-endpoints/dns64/) synthesis for queries that match this location. Use this setting for an IPv6-only network with network address translation from IPv6 to IPv4 (NAT64).
6. Select **Continue**.
7. (Optional) Turn on source IP filtering for your configured endpoints, then add any source IPv4/IPv6 addresses to validate.
   - Endpoint authentication is required for standard IPv4 addresses and optional for dedicated IPv4 addresses.
   - **DoH endpoint filtering & authentication** lets you restrict DNS resolution to only valid identities or user tokens in addition to IPv4/IPv6 addresses.
8. Select **Continue**.
9. Review the settings for your DNS location, then choose **Done**.
10. Change the DNS resolvers on your router, browser, or OS by following the setup instructions in the UI.
11. Select **Go to DNS Location**. Your location will appear in your list of locations.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Zero Trust Write** permission.

1. Create the DNS location with [`cf zero-trust gateway locations create`](https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/#cf-zero-trust-gateway-locations-create):

   ```sh
   cf zero-trust gateway locations create \
     --name "Office network" \
     --endpoints-ipv4-enabled true \
     --networks '[{"network": "<PUBLIC_IPV4_ADDRESS>/32"}]' \
     --endpoints-ipv6-enabled true \
     --endpoints-doh-enabled true \
     --endpoints-dot-enabled true \
     --ecs-support true
   ```

   - `--endpoints-ipv4-enabled`, `--endpoints-ipv6-enabled`, `--endpoints-doh-enabled`, and `--endpoints-dot-enabled`: The [DNS endpoints](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-endpoints/#dns-endpoints) that resolve your organization's DNS queries.
   - `--networks`: The source IPv4 addresses of the network. Required for the IPv4 endpoint unless you use a [dedicated DNS resolver IP](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-endpoints/dns-resolver-ips/#dns-resolver-ip).
   - `--endpoints-doh-networks`, `--endpoints-dot-networks`, and `--endpoints-ipv6-networks`: (Optional) Source IP filtering for each endpoint, as a JSON array, for example `'[{"network": "2001:db8::/32"}]'`.
   - `--endpoints-doh-require-token`: (Optional) Requires a valid user identity or token for DNS over HTTPS queries.
   - `--ecs-support`: The **Enable EDNS client subnet** setting.
   - `--client-default`: The **Set as Default DNS Location** setting.
   - `--dns64-enabled`: The **Enable DNS64** setting.
2. Change the DNS resolvers on your router, browser, or OS. The output of the previous command includes the values to use:
   - `ipv4_destination` and `ipv4_destination_backup`: The IPv4 DNS resolver addresses.
   - `ip`: The IPv6 DNS resolver address.
   - `doh_subdomain`: The unique subdomain of your DNS over HTTPS and DNS over TLS hostnames, `<DOH_SUBDOMAIN>.cloudflare-gateway.com`.

   To get these values later, run `cf zero-trust gateway locations list`.

Captive portal limitation

Deploying Gateway DNS filtering using static IP addresses may prevent users from connecting to public Wi-Fi networks through captive portals. If users are experiencing connectivity issues related to captive portals, they should:

1. Remove the static IP addresses from the device.
2. Connect to the Wi-Fi network.
3. Once the connection has been established, add the static IP addresses back.

To avoid this issue, use the [Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/) to connect your devices to Cloudflare One.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/learning-paths/cybersafe/gateway-onboarding/gateway-locations/#page","headline":"Gateway locations","description":"Set up Gateway DNS locations.","url":"https://developers.cloudflare.com/learning-paths/cybersafe/gateway-onboarding/gateway-locations/","inLanguage":"en","image":"https://developers.cloudflare.com/learning-paths/cybersafe/gateway-onboarding/gateway-locations/og.png?v=be7c774d0ef3c727","dateModified":"2026-04-23","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
