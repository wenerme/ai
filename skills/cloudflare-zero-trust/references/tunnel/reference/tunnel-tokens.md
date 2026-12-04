---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage tunnel authentication tokens for remote and local tunnels.
title: Tunnel tokens
image: https://developers.cloudflare.com/tunnel/reference/tunnel-tokens/og.png?v=59eed121404bf998
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/tunnel/llms.txt
> Use this file to discover all available pages before exploring further.

# Tunnel tokens

A remotely-managed tunnel only requires a token to run. Anyone with the token can run the tunnel.

## Get the token

To get the token for a remotely-managed tunnel:

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Networking** > **Tunnels**. [Go to **Tunnels** ↗](https://dash.cloudflare.com/?to=/:account/tunnels)
2. Select your tunnel.
3. On the **Overview** tab, go to the **Tunnel token** card. The token is masked by default.
4. Copy the token. You can also reveal it to view the `eyJ...` string.

```sh
cf tunnels token get <TUNNEL_ID> | jq -r '.'
```

To find the tunnel ID, run `cf tunnels list --tun-types cfd_tunnel --is-deleted false`.

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Cloudflare One Connectors Write</code>
- <code>Cloudflare One Connector: cloudflared Write</code>
- <code>Cloudflare Tunnel Write</code>

</details>

*Get a Cloudflare Tunnel tokenbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/cfd_tunnel/$TUNNEL_ID/token" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

## Rotate a token

Rotate tokens regularly to reduce the risk of compromise. For tunnels with multiple [replicas](https://developers.cloudflare.com/tunnel/configuration/#replicas-and-high-availability), rotate outside working hours and update replicas in batches.

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Networking** > **Tunnels**. [Go to **Tunnels** ↗](https://dash.cloudflare.com/?to=/:account/tunnels)
2. Select your tunnel.
3. On the **Overview** tab, in the **Tunnel token** card, select **Rotate token**.
4. Select **Rotate token** to confirm, then copy the new token from the dialog.

   After rotating the token, `cloudflared` cannot establish new connections with the old token. Replicas that are already connected stay active until they restart or are disconnected.
5. On each replica, reinstall the `cloudflared` service using the new token:

   ```sh
   sudo cloudflared service uninstall
   sudo cloudflared service install <NEW_TOKEN>
   ```

<details>

<summary>

Rotate a compromised token

</summary>

If your tunnel token is compromised, rotate the token and disconnect every replica at the same time. Traffic through the tunnel stops until you reinstall your replicas with the new token.

1. In the <a href="https://dash.cloudflare.com/">Cloudflare dashboard ↗︎</a>, go to **Networking** &gt; **Tunnels**.<a href="https://dash.cloudflare.com/?to=/:account/tunnels">Go to **Tunnels** ↗</a>
2. Select your tunnel.
3. On the **Overview** tab, in the **Tunnel token** card, select **Rotate token**.
4. Select **Also disconnect existing replicas**, then select **Rotate token** to confirm.
5. Copy the new token from the dialog, and reinstall the <code>cloudflared</code> service on all replicas using the new token.

To do the same with the Cloudflare CLI or the API:

1. Rotate the token by setting a new tunnel secret:

   ```sh
   cf tunnels edit <TUNNEL_ID> --tunnel-secret "$(openssl rand -base64 32)"
   ```

2. Disconnect every replica:

   ```sh
   cf tunnels connections cleanup <TUNNEL_ID>
   ```

   To disconnect a single replica, add <code>--client-id &lt;CONNECTOR_ID&gt;</code>.
3. Get the new token, and reinstall the <code>cloudflared</code> service on all replicas using the new token:

   ```sh
   cf tunnels token get <TUNNEL_ID> | jq -r '.'
   ```

<a href="https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/remote-tunnel-permissions/#rotate-a-token-without-service-disruption">Rotate the token</a>, then disconnect every replica:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Cloudflare One Connectors Write</code>
- <code>Cloudflare One Connector: cloudflared Write</code>
- <code>Cloudflare Tunnel Write</code>

</details>

*Clean up Cloudflare Tunnel connectionsbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/cfd_tunnel/$TUNNEL_ID/connections" \
	--request DELETE \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

To disconnect replicas without rotating the token, refer to <a href="https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/remote-tunnel-permissions/#disconnect-replicas">Disconnect replicas</a>.

</details>

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/tunnel/reference/tunnel-tokens/#page","headline":"Tunnel tokens","description":"Manage tunnel authentication tokens for remote and local tunnels.","url":"https://developers.cloudflare.com/tunnel/reference/tunnel-tokens/","inLanguage":"en","image":"https://developers.cloudflare.com/tunnel/reference/tunnel-tokens/og.png?v=59eed121404bf998","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Authentication"]}
```
