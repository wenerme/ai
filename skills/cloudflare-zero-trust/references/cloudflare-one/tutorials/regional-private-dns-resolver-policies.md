---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure Gateway resolver policies to route DNS queries to region-specific private DNS servers, enabling geo-steering for internal resources across multiple locations.
title: Implement regional private DNS servers with Gateway resolver policies
image: https://developers.cloudflare.com/cloudflare-one/tutorials/regional-private-dns-resolver-policies/og.png?v=8a057daf93357048
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Implement regional private DNS servers with Gateway resolver policies

Gateway resolver policies allow you to route DNS queries to custom DNS resolvers based on various criteria. This tutorial demonstrates how to configure region-specific private DNS servers to ensure your users are directed to the closest internal resources based on their geographic location.

This approach is particularly useful for organizations with internal networks spanning multiple locations where DNS routes and manages access to private network resources.

By the end of this tutorial, you will have configured Gateway resolver policies to automatically route DNS queries to region-specific private DNS servers based on user location, providing optimal performance and access to internal resources.

This tutorial uses US and EU region servers as example private DNS servers.

## Prerequisites

Before you begin, make sure you have:

- An Enterprise Zero Trust account
- Private DNS servers deployed in multiple regions (for example, US, EU, and APAC)
- A [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/) connecting your private DNS servers to Cloudflare
- Internal domains that need to be resolved (for example, `internal.example.com`)

## 1. Connect private DNS servers with Cloudflare Tunnel

First, connect your regional private DNS servers to Cloudflare using Cloudflare Tunnel.

For each region where you have a private DNS server, [create a tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel/#1-create-a-tunnel). For each tunnel, [add the private IP addresses](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel/#2-add-private-network-routes) of your DNS servers. For example, `10.0.1.53/32` for the US region and `10.1.1.53/32` for the EU region.

Repeat this process for all regional DNS servers.

## 2. Create Gateway resolver policies for each region

Once your private DNS servers are connected to Cloudflare, configure Gateway resolver policies to route DNS queries to the appropriate regional DNS server based on user location.

### Create resolver policies for each region

For each region where you have a private DNS server:

1. Go to **Traffic controls** > **Resolver policies**.
2. Select **Add a policy**.
3. Name your policy based on the region (for example, `US Internal DNS`).
4. Create an expression to match internal domains and users in that region. For example, to match users in the United States:

   | Selector | Operator | Value | Logic |
   | --- | --- | --- | --- |
   | Domain | in | `internal.example.com` | And |
   | Source Country IP Geolocation | in | *United States* |  |
5. In **Select DNS resolver**, select *Configure custom DNS resolvers*.
6. Enter the private IP address of your regional DNS server (for example, `10.0.1.53` for US or `10.1.1.53` for EU).
7. In the dropdown menu, choose *`<IP-address> - Private`*.
8. (Optional) Select **Add DNS resolver** and enter a secondary IP address to add a backup DNS resolver.
9. Select **Create policy**.
10. Repeat steps 1-9 for each region where you have a private DNS server. For example, to create a policy to match users in the EU region:

| Selector | Operator | Value | Logic |
| --- | --- | --- | --- |
| Domain | in | `internal.example.com` | And |
| Source Country IP Geolocation | in | *Austria*, *Belgium*, *France*, *Germany*, *Netherlands* | |

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Zero Trust Write** permission.

1. Create a resolver policy for the first region with [`cf zero-trust gateway rules create`](https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/#cf-zero-trust-gateway-rules-create). For example, to match users in the United States and send their queries to a primary and a backup DNS server:

   ```sh
   cf zero-trust gateway rules create \
     --name "US Internal DNS" \
     --enabled true \
     --action resolve \
     --filters dns_resolver \
     --traffic 'any(dns.domains[*] in {"internal.example.com"}) and dns.src.geo.country in {"US"}' \
     --rule-settings-dns-resolvers-ipv4 '[{"ip": "10.0.1.53", "route_through_private_network": true}, {"ip": "10.0.1.54", "route_through_private_network": true}]'
   ```

   - `--traffic`: The **Domain** and **Source Country IP Geolocation** conditions. Countries use two-letter ISO country codes.
   - `--rule-settings-dns-resolvers-ipv4`: The custom DNS resolvers. `"route_through_private_network": true` is the *`<IP-address> - Private`* option.
   - `--enabled true`: Turns on the policy. `cf` creates policies turned off unless you pass this flag.
2. Repeat step 1 for each region where you have a private DNS server. For example, to create a policy to match users in the EU region:

   ```sh
   cf zero-trust gateway rules create \
     --name "EU Internal DNS" \
     --enabled true \
     --action resolve \
     --filters dns_resolver \
     --traffic 'any(dns.domains[*] in {"internal.example.com"}) and dns.src.geo.country in {"AT" "BE" "FR" "DE" "NL"}' \
     --rule-settings-dns-resolvers-ipv4 '[{"ip": "10.1.1.53", "route_through_private_network": true}]'
   ```

### Create a fallback resolver policy

Create a catch-all policy for users in regions without a dedicated DNS server, or if no policies match your traffic:

1. Go to **Traffic controls** > **Resolver policies**.
2. Select **Add a policy**.
3. Name your policy (for example, `Internal DNS Fallback`).
4. Create an expression to match internal domains:

   | Selector | Operator | Value |
   | --- | --- | --- |
   | Domain | in | `internal.example.com` |
5. In **Select DNS resolver**, select *Configure custom DNS resolvers*.
6. Enter the private IP address of your primary DNS server.
7. Select **Create policy**.

```sh
cf zero-trust gateway rules create \
  --name "Internal DNS Fallback" \
  --enabled true \
  --action resolve \
  --filters dns_resolver \
  --traffic 'any(dns.domains[*] in {"internal.example.com"})' \
  --rule-settings-dns-resolvers-ipv4 '[{"ip": "<PRIMARY_DNS_SERVER_IP>", "route_through_private_network": true}]'
```

## 3. Configure policy order

Gateway will apply resolver policies based on [order of precedence](https://developers.cloudflare.com/cloudflare-one/traffic-controls/order-of-enforcement/#order-of-precedence). Ensure your policies are ordered from most specific to least specific:

1. Go to **Traffic controls** > **Resolver policies**.
2. Use the drag handle to reorder policies:
   - Resolver policies with regional coverage first
   - Your fallback resolver policy last

Lower `precedence` values are evaluated first. To review the current order, list your resolver policies sorted by precedence:

```sh
cf zero-trust gateway rules list --filter filters:dns_resolver --order-by precedence
```

To move a policy, update it with a new `--precedence` value, for example a higher value than your regional policies for the fallback policy. [`cf zero-trust gateway rules update`](https://developers.cloudflare.com/cloudflare-one/traffic-controls/cli-commands/#cf-zero-trust-gateway-rules-update) replaces the whole policy, so pass the policy's current settings along with `--precedence`:

```sh
cf zero-trust gateway rules update <RULE_ID> \
  --name "Internal DNS Fallback" \
  --enabled true \
  --action resolve \
  --filters dns_resolver \
  --traffic 'any(dns.domains[*] in {"internal.example.com"})' \
  --rule-settings-dns-resolvers-ipv4 '[{"ip": "<PRIMARY_DNS_SERVER_IP>", "route_through_private_network": true}]' \
  --precedence <PRECEDENCE>
```

Gateway will apply the first matching policy. If no policies match your traffic, Gateway will apply the fallback resolver policy. The order between resolver policies with regional coverage does not matter.

## 4. Test your configuration

### Test from different regions

To test your configuration, deploy the Cloudflare One Client on a device in each region where you have a private DNS server and run a DNS query to an internal domain. For example, to test the US region:

1. [Deploy the Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/manual-deployment/) on a device in the US region.
2. From the device, open a terminal and run:

   ```sh
   nslookup internal.example.com
   ```

3. Verify that the DNS query returns the expected IP address for your internal resource. The response should show the IP address that your US DNS server is configured to return for `internal.example.com`.
4. Repeat the test from devices in other regions to confirm they receive responses from their respective regional DNS servers. Each region may return different IP addresses based on your DNS server configuration.

### Verify in Gateway logs

1. Go to **Insights** > **Logs** > **DNS query logs**.
2. Filter for queries to `internal.example.com`.
3. Check the **Resolver IP** field to confirm queries are being routed to the correct regional DNS servers based on user location.

## Best practices

- **Use backup resolvers**: Configure secondary DNS resolvers for each region to ensure high availability.
- **Monitor DNS performance**: Use [Gateway Analytics](https://developers.cloudflare.com/cloudflare-one/insights/analytics/gateway/) to track DNS query performance and identify any issues with regional routing.
- **Implement network policies**: Combine resolver policies with [network policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/) to control access to internal resources based on user identity and device posture.
- **Consider virtual networks**: If you have overlapping IP address spaces across regions, use [virtual networks](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/tunnel-virtual-networks/) to isolate traffic.
- **Test failover scenarios**: Regularly test what happens when a regional DNS server becomes unavailable to ensure your backup resolvers work as expected.

## Related resources

- [Resolver policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/resolver-policies/)
- [Connect private networks](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/)
- [Gateway Analytics](https://developers.cloudflare.com/cloudflare-one/insights/analytics/gateway/)
- [Virtual networks](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/tunnel-virtual-networks/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/tutorials/regional-private-dns-resolver-policies/#page","headline":"Implement regional private DNS servers with Gateway resolver policies","description":"Configure Gateway resolver policies to route DNS queries to region-specific private DNS servers, enabling geo-steering for internal resources across multiple locations.","url":"https://developers.cloudflare.com/cloudflare-one/tutorials/regional-private-dns-resolver-policies/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/tutorials/regional-private-dns-resolver-policies/og.png?v=8a057daf93357048","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["DNS","Geolocation","Private networks"]}
```
