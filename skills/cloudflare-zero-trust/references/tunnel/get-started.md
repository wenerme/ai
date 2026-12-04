---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Create your first Cloudflare Tunnel and publish an application in under 5 minutes.
title: Get started
image: https://developers.cloudflare.com/tunnel/get-started/og.png?v=d2faec8e7bce325e
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/tunnel/llms.txt
> Use this file to discover all available pages before exploring further.

# Get started

Create a Cloudflare Tunnel and publish your first application in under 5 minutes.

## Prerequisites

- A [Cloudflare account ↗︎](https://dash.cloudflare.com/sign-up)
- A [domain on Cloudflare](https://developers.cloudflare.com/fundamentals/manage-domains/add-site/) (required to publish applications)
- A server or VM with internet access where you will install `cloudflared`

Tip

If your server is behind a restrictive firewall, verify it can reach Cloudflare on port `7844` before proceeding. Refer to [Connection errors](https://developers.cloudflare.com/tunnel/troubleshooting/#connection-errors).

## Create a tunnel

To create a new Cloudflare Tunnel:

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Networking** > **Tunnels**. [Go to **Tunnels** ↗](https://dash.cloudflare.com/?to=/:account/tunnels)
2. Select **Create Tunnel**.
3. Enter a name for your tunnel (for example, `production-web` or `staging-api`).
4. Select **Create Tunnel**.
5. Under **Setup Environment**, select the operating system and architecture of your server.
6. Copy the install commands shown under **Install and Run** and run them in a terminal on your server.
7. Once the tunnel connects, select **Continue**.

Your tunnel should appear on the **Tunnels** page with a `Healthy` [status](https://developers.cloudflare.com/tunnel/observability/#tunnel-health).

1. [Install the Cloudflare CLI ( `cf`) and sign in](https://developers.cloudflare.com/cf/get-started/). If you sign in to `cf` with an API token, the token needs the **Cloudflare Tunnel Edit** permission, and **DNS Edit** to create the DNS record in [Publish an application](#publish-an-application).
2. Create a tunnel and save its ID:

   ```sh
   TUNNEL_ID=$(cf tunnels create --name production-web --config-source cloudflare | jq -r '.id')
   ```

   This command uses `jq` to read the `id` value from the output. Install `jq` before you run it. You will need the tunnel ID to configure and run the tunnel.
3. Get the tunnel token:

   ```sh
   cf tunnels token get "$TUNNEL_ID" | jq -r '.'
   ```

1) [Create an API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) with the following permissions:

   | Type | Item | Permission |
   | --- | --- | --- |
   | Account | Cloudflare Tunnel | Edit |
   | Zone | DNS | Edit |
2) Create a tunnel:<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>Cloudflare One Connectors Write</code>
   - <code>Cloudflare One Connector: cloudflared Write</code>
   - <code>Cloudflare Tunnel Write</code></details>

   *Create a Cloudflare Tunnelbash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/cfd_tunnel" \
   	--request POST \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
   	--json '{
   		"name": "api-tunnel",
   		"config_src": "cloudflare"
   	}'
   ```

3) Copy the `id` and `token` values from the response. You will need them to configure and run the tunnel.

## Publish an application

To make an application accessible from the Internet, add a published application route to your tunnel. The tunnel route maps a public hostname to a local service.

If your origin already serves HTTPS or redirects HTTP to HTTPS, refer to [Troubleshoot HTTPS origins](https://developers.cloudflare.com/tunnel/troubleshooting/https-origins/) to choose the **Service URL** and origin settings.

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Networking** > **Tunnels** and select your tunnel. [Go to **Tunnels** ↗](https://dash.cloudflare.com/?to=/:account/tunnels)
2. Under **Routes**, select **Add route**.
3. Select **Published application**.
4. Under **Hostname**, enter a subdomain and select a domain from the drop-down menu.
5. For **Service URL**, enter the local address and port of your application.

   For example, if your web server runs on the same machine as `cloudflared`:
   - HTTP on port `80`: `http://localhost:80`
   - HTTPS on port `443`: `https://localhost:443`

   If your web server runs on a different machine: `http://192.0.2.1:80`

   If the origin certificate covers the public hostname rather than the service address, set **Origin Server Name** to the certificate hostname and keep **Disable TLS certificate verification** turned off. Refer to [Troubleshoot HTTPS origins](https://developers.cloudflare.com/tunnel/troubleshooting/https-origins/) for the complete configuration.
6. Select **Add route**.

1) Configure your tunnel's ingress rules:

   ```sh
   cf tunnels config update <TUNNEL_ID> \
     --tunnel-config-ingress '[{"hostname": "app.example.com", "service": "http://localhost:80"}, {"service": "http_status:404"}]'
   ```

   Your ingress rules must include a catch-all rule at the end. In this example, `cloudflared` will respond with a 404 status code when the request does not match any hostname.

   To check the configuration, run `cf tunnels config get <TUNNEL_ID>`.
2) Create a DNS record for your application:

   ```sh
   cf dns records create --zone example.com \
     --body '{"type": "CNAME", "name": "app.example.com", "content": "<TUNNEL_ID>.cfargotunnel.com", "proxied": true}'
   ```

3) Run the tunnel on your server with the token from [Create a tunnel](https://developers.cloudflare.com/tunnel/get-started/#create-a-tunnel):

   ```sh
   cf tunnels run --token <TUNNEL_TOKEN>
   ```

   `cf` uses the `cloudflared` binary set in `CLOUDFLARED_PATH`, then the one in your `PATH`. If it finds neither, `cf` offers to download `cloudflared`.

   To run `cloudflared` as a system service instead, [install `cloudflared`](https://developers.cloudflare.com/tunnel/downloads/) on your server, then run:

   ```sh
   sudo cloudflared service install <TUNNEL_TOKEN>
   ```

1. Configure your tunnel's ingress rules:<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>Cloudflare One Connectors Write</code>
   - <code>Cloudflare One Connector: cloudflared Write</code>
   - <code>Cloudflare Tunnel Write</code></details>

   *Update Tunnel configurationbash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/cfd_tunnel/$TUNNEL_ID/configurations" \
   	--request PUT \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
   	--json '{
   		"config": {
   				"ingress": [
   						{
   								"hostname": "app.example.com",
   								"service": "http://localhost:80",
   								"originRequest": {}
   						},
   						{
   								"service": "http_status:404"
   						}
   				]
   		}
   	}'
   ```

   Your ingress rules must include a catch-all rule at the end. In this example, `cloudflared` will respond with a 404 status code when the request does not match any hostname.
2. Create a DNS record for your application:<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>DNS Write</code></details>

   *Create DNS Recordbash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/dns_records" \
   	--request POST \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
   	--json '{
   		"type": "CNAME",
   		"proxied": true,
   		"name": "app.example.com",
   		"content": "<TUNNEL_ID>.cfargotunnel.com"
   	}'
   ```

3. Install `cloudflared` on your server and run the tunnel using the `token` obtained in [Create a tunnel](https://developers.cloudflare.com/tunnel/get-started/#create-a-tunnel):
   1. [Download and install ↗︎](https://pkg.cloudflare.com/index.html) `cloudflared`.
   2. Run the following command:

      ```sh
      sudo cloudflared service install <TUNNEL_TOKEN>
      ```

   1) [Download and install](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/#windows) `cloudflared`.
   2) Open Command Prompt as administrator.
   3) Run the following command:

      ```txt
      cloudflared.exe service install <TUNNEL_TOKEN>
      ```

   1. [Download and install](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/#macos) `cloudflared`.
   2. Open a terminal window and run the following command:

      ```sh
      sudo cloudflared service install <TUNNEL_TOKEN>
      ```

   1) Open a terminal window.
   2) Run the following command:

      ```sh
      docker run cloudflare/cloudflared:latest tunnel --no-autoupdate run --token <TUNNEL_TOKEN>
      ```

Your application is now live at the hostname you configured. Cloudflare automatically proxies traffic through its network, applying CDN caching, WAF, and DDoS protection.

Note

Non-HTTP services (SSH, TCP, RDP) require `cloudflared` on the client side. Refer to the [protocols reference](https://developers.cloudflare.com/tunnel/concepts/routing/#supported-protocols) for details.

## Quick Tunnels (development)

Quick Tunnels expose a local HTTP service through a temporary `trycloudflare.com` URL. You can create a public URL or restrict access by email without a Cloudflare account.

To share a local service, refer to [Quick Tunnels](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/).

## Next steps

- [Routing](https://developers.cloudflare.com/tunnel/concepts/routing/) — Configure DNS records, load balancers, and protocol support.
- [Configuration](https://developers.cloudflare.com/tunnel/configuration/) — Deploy replicas, manage tokens, and tune performance.
- [Guides](https://developers.cloudflare.com/tunnel/guides/) — Deploy on Kubernetes, AWS, GCP, Terraform, and more.
- [Troubleshooting](https://developers.cloudflare.com/tunnel/troubleshooting/) — Resolve common errors and connectivity issues.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/tunnel/get-started/#page","headline":"Get started","description":"Create your first Cloudflare Tunnel and publish an application in under 5 minutes.","url":"https://developers.cloudflare.com/tunnel/get-started/","inLanguage":"en","image":"https://developers.cloudflare.com/tunnel/get-started/og.png?v=d2faec8e7bce325e","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
