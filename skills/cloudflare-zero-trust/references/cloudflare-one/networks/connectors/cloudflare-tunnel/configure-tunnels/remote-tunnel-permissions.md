---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: "Manage tunnel tokens and control who can run your remotely-managed tunnels.\n"
title: Tunnel permissions
image: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/remote-tunnel-permissions/og.png?v=fe433415af9ca7aa
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Tunnel permissions

A remotely-managed tunnel only requires the tunnel token to run. Anyone with access to the token will be able to run the tunnel.

## Get the tunnel token

To get the token for a remotely-managed tunnel:

1. In the Cloudflare dashboard, go to **Networking** > **Tunnels**. [Go to **Tunnels** ↗](https://dash.cloudflare.com/?to=/:account/tunnels)
2. Select a tunnel to open its detail page.
3. On the **Overview** tab, go to the **Tunnel token** card. The token is masked by default.
4. Copy the token. You can also reveal it to view the `eyJ...` string.

Make a `GET` request to the [Cloudflare Tunnel token](https://developers.cloudflare.com/api/resources/zero_trust/subresources/tunnels/subresources/cloudflared/subresources/token/methods/get/) endpoint:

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

```sh
{
  "success": true,
  "errors": [],
  "messages": [],
  "result": "eyJhIjoiNWFiNGU5Z..."
}
```

The token value can be found in the `result`.

```tf
data "cloudflare_zero_trust_tunnel_cloudflared_token" "tunnel_token" {
	account_id = var.cloudflare_account_id
	tunnel_id = cloudflare_zero_trust_tunnel_cloudflared.example_tunnel.id
}
```

If your host machine is not managed in Terraform or you want to install the tunnel manually, you can output the token value to the CLI.

<details>

<summary>

Example: Output to CLI

</summary>

1. Output the tunnel token to the Terraform state file:

   ```tf
   output "tunnel_token" {
   	value       = data.cloudflare_zero_trust_tunnel_cloudflared_token.tunnel_token.token
   	sensitive   = true
   }
   ```

2. Apply the configuration:

   ```sh
   terraform apply
   ```

3. Read the tunnel token:

   ```sh
   terraform output -raw tunnel_token
   ```

   ```sh
   eyJhIj...
   ```

</details>

Alternatively, pass `data.cloudflare_zero_trust_tunnel_cloudflared_token.tunnel_token.token` directly into your host's Terraform configuration or store the token in your secret management tool.

<details>

<summary>

Example: Store in HashiCorp Vault

</summary>

```tf
resource "vault_generic_secret" "tunnel_token" {
	path         = "kv/cloudflare/tunnel_token"

	data_json = jsonencode({
		"TUNNEL_TOKEN" = data.cloudflare_zero_trust_tunnel_cloudflared_token.tunnel_token.token
	})
}
```

</details>

## Rotate a token without service disruption

Cloudflare recommends rotating the tunnel token at a regular cadence to reduce the risk of token compromise. You can rotate a token with minimal disruption to users as long as the tunnel is served by at least two [`cloudflared` replicas](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/tunnel-availability/). To ensure service availability, we recommend performing token rotations outside of working hours or in a maintenance window.

To rotate a tunnel token:

1. Rotate the token on Cloudflare:
   1. In the Cloudflare dashboard, go to **Networking** > **Tunnels**. [Go to **Tunnels** ↗](https://dash.cloudflare.com/?to=/:account/tunnels)
   2. Select a tunnel to open its detail page.
   3. On the **Overview** tab, in the **Tunnel token** card, select **Rotate token**.
   4. Select **Rotate token** to confirm.
   5. Copy the new token from the dialog. The new token also replaces the old one in the **Tunnel token** card.
   1) Generate a random base64 string (minimum size 32 bytes) to use as a tunnel secret:

      ```sh
      openssl rand -base64 32
      ```

      ```sh
      AQIDBAUGBwgBAgMEBQYHCAECAwQFBgcIAQIDBAUGBwg=
      ```

   2) Make a `PATCH` request to the [Cloudflare Tunnel](https://developers.cloudflare.com/api/resources/zero_trust/subresources/tunnels/methods/edit/) endpoint:<details><summary>

      Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
      - <code>Cloudflare One Connectors Write</code>
      - <code>Cloudflare One Connector: cloudflared Write</code>
      - <code>Cloudflare Tunnel Write</code></details>

      *Update a Cloudflare Tunnelbash*



      ```bash
      curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/cfd_tunnel/$TUNNEL_ID" \
      	--request PATCH \
      	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
      	--json '{
      		"name": "Example tunnel",
      		"tunnel_secret": "AQIDBAUGBwgBAgMEBQYHCAECAwQFBgcIAQIDBAUGBwg="
      	}'
      ```

      ```sh
      {
      	"success": true,
      	"errors": [],
      	"messages": [],
      	"result": {
      		"id": "f70ff985-a4ef-4643-bbbc-4a0ed4fc8415",
      		"account_tag": "699d98642c564d2e855e9661899b7252",
      		"created_at": "2024-12-04T22:03:26.291225Z",
      		"deleted_at": null,
      		"name": "Example tunnel",
      		"connections": [],
      		"conns_active_at": null,
      		"conns_inactive_at": "2024-12-04T22:03:26.291225Z",
      		"tun_type": "cfd_tunnel",
      		"metadata": {},
      		"status": "inactive",
      		"remote_config": true,
      		"token": "eyJhIjoiNWFiNGU5Z..."
      	}
      }
      ```

   3) Copy the `token` value shown in the output.

   After you rotate the token, `cloudflared` can no longer establish new connections to Cloudflare using the old token. However, replicas that are already connected stay active, and the tunnel continues to serve traffic.
2. On half of your `cloudflared` replicas, reinstall the `cloudflared` service with the new token. For example, on a Linux host:

   ```sh
     sudo cloudflared service uninstall
   sudo cloudflared service install <NEW_TOKEN>
   ```

3. Confirm that the service started correctly:

   ```sh
   sudo systemctl status cloudflared
   ```

   While these replicas are connecting to Cloudflare with the new token, traffic will automatically route through the other replicas.
4. Wait 10 minutes for traffic to route through the new connectors.
5. Repeat steps 2, 3, and 4 for the second half of the replicas.

The tunnel token is now fully rotated. The old token is no longer in use.

## Rotate a compromised token

If your tunnel token is compromised, rotate the token and disconnect every replica. Rotating stops the old token from opening new connections, and disconnecting removes connections that are already open, including unauthorized ones. Because the old token no longer works, disconnected replicas cannot reconnect until you reinstall them with the new token.

Traffic through the tunnel stops until you reinstall your replicas, so have the new token ready to deploy.

1. Rotate the token and disconnect all replicas:
   1. In the Cloudflare dashboard, go to **Networking** > **Tunnels**. [Go to **Tunnels** ↗](https://dash.cloudflare.com/?to=/:account/tunnels)
   2. Select a tunnel to open its detail page.
   3. On the **Overview** tab, in the **Tunnel token** card, select **Rotate token**.
   4. Select **Also disconnect existing replicas**.
   5. Select **Rotate token** to confirm. The token is rotated first, and then every replica is disconnected.
   6. Copy the new token from the dialog.
   1) Rotate the token. Refer to Step 1 of [Rotate a token without service disruption](#rotate-a-token-without-service-disruption).
   2) [Delete all connections](https://developers.cloudflare.com/api/resources/zero_trust/subresources/tunnels/subresources/cloudflared/subresources/connections/methods/delete/) between `cloudflared` and Cloudflare:<details><summary>

      Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
      - <code>Cloudflare One Connectors Write</code>
      - <code>Cloudflare One Connector: cloudflared Write</code>
      - <code>Cloudflare Tunnel Write</code></details>

      *Clean up Cloudflare Tunnel connectionsbash*



      ```bash
      curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/cfd_tunnel/$TUNNEL_ID/connections" \
      	--request DELETE \
      	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
      ```

2. On each `cloudflared` replica, update `cloudflared` to use the new token. For example, on a Linux host:

   ```sh
   sudo cloudflared service uninstall
   sudo cloudflared service install <NEW_TOKEN>
   ```

3. Confirm that the service started correctly:

   ```sh
   sudo systemctl status cloudflared
   ```

The tunnel token is now fully rotated. The old token is no longer in use.

## Disconnect replicas

You can disconnect one `cloudflared` replica, or every replica of a tunnel, without rotating the token. For example, you can disconnect a replica that you no longer recognize.

A disconnected replica that still has the current token reconnects automatically. To keep a replica from reconnecting, [rotate a compromised token](#rotate-a-compromised-token) instead.

1. In the Cloudflare dashboard, go to **Networking** > **Tunnels**. [Go to **Tunnels** ↗](https://dash.cloudflare.com/?to=/:account/tunnels)
2. Select a tunnel to open its detail page.
3. On the **Overview** tab, go to **Replicas**.
4. Choose what to disconnect:
   - To disconnect every replica, select **Disconnect all**.
   - To disconnect one replica, select the disconnect button in its row.
5. Select **Disconnect all** or **Disconnect** to confirm.

Make a `DELETE` request to the [Cloudflare Tunnel connections](https://developers.cloudflare.com/api/resources/zero_trust/subresources/tunnels/subresources/cloudflared/subresources/connections/methods/delete/) endpoint. To disconnect one replica, set `client_id` to its connector ID. Without `client_id`, every replica is disconnected.

The connector ID is the **Replica ID** in the dashboard, or the `id` of each replica returned by the [Cloudflare Tunnel connections](https://developers.cloudflare.com/api/resources/zero_trust/subresources/tunnels/subresources/cloudflared/subresources/connections/methods/get/) `GET` endpoint.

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
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/cfd_tunnel/$TUNNEL_ID/connections?client_id=1bedc50d-42b3-473c-b108-ff3d10c0d925" \
	--request DELETE \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

Disconnecting a replica requires the same permissions as rotating the tunnel token.

## Account-scoped roles

Minimum permissions needed to create, delete, and configure tunnels for an account:

- [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/roles-permissions/)

Additional permissions needed to [route traffic to a public hostname](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/routing-to-tunnel/) and to be able to perform `cloudflared login`:

- [DNS](https://developers.cloudflare.com/fundamentals/manage-members/roles/)
- [Load Balancer](https://developers.cloudflare.com/fundamentals/manage-members/roles/)

## Resource-scoped permissions

You can also scope permissions to individual [Cloudflare Tunnel](https://developers.cloudflare.com/tunnel/) instances instead of granting account-wide access. Refer to [Granular permissions for Tunnels and Mesh nodes](https://developers.cloudflare.com/cloudflare-one/networks/connectors/granular-permissions/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/remote-tunnel-permissions/#page","headline":"Tunnel permissions","description":"Manage tunnel tokens and control who can run your remotely-managed tunnels.","url":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/remote-tunnel-permissions/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/remote-tunnel-permissions/og.png?v=fe433415af9ca7aa","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["CLI","Terraform"]}
```
