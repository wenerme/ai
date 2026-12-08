---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Create your first Workers VPC Service and connect a Worker to your private network.
title: Get started
image: https://developers.cloudflare.com/workers-vpc/get-started/og.png?v=055a5339e10fe636
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers-vpc/llms.txt
> Use this file to discover all available pages before exploring further.

# Get started

This guide will walk you through creating your first Workers VPC Service, allowing your Worker to access resources in your private network.

You will create a Workers application, create a Tunnel in your private network to connect it to Cloudflare, and then configure VPC Services for the services on your private network you want to access from Workers.

Note

Workers VPC is currently in beta. Features and APIs may change before general availability. While in beta, Workers VPC is available for free to all Workers plans.

## Prerequisites

Before you begin, ensure you have completed the following:

1. Sign up for a [Cloudflare account ↗︎](https://dash.cloudflare.com/sign-up/workers-and-pages).
2. Install [`Node.js` ↗︎](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm).

<details>

<summary>

Node.js version manager

</summary>

Use <a href="https://viteplus.dev/guide/env">Vite+ (<code>vp env</code>) ↗︎</a> to install and manage Node.js versions.

For supported Node.js versions, refer to the <a href="https://developers.cloudflare.com/workers/wrangler/install-and-update/#install-wrangler">Wrangler system requirements</a>.

</details>

Additionally, you will need:

- Access to a private network (your local network, AWS VPC, Azure VNet, GCP VPC, or on-premise networks)
- The **Connectivity Directory Bind** role to bind to existing VPC Services from Workers.
- Or, the **Connectivity Directory Admin** role to create VPC Services, and bind to them from Workers.

## 1. Create a new Worker project

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Create a new Worker project using [`cf`](https://developers.cloudflare.com/cf/get-started/):

```sh
cf init workers-vpc-app
```

Wrangler

Create a new Worker project using Wrangler:

npmyarnpnpm

```
npm create cloudflare@latest -- workers-vpc-app
```

```
yarn create cloudflare workers-vpc-app
```

```
pnpm create cloudflare@latest workers-vpc-app
```

For setup, select the following options:

- For *What would you like to start with?*, choose `Hello World example`.
- For *Which template would you like to use?*, choose `Worker only`.
- For *Which language do you want to use?*, choose `TypeScript`.
- For *Do you want to use git for version control?*, choose `Yes`.
- For *Do you want to add an AGENTS.md file to help AI coding tools understand Cloudflare APIs?*, choose `Yes`.
- For *Do you want to deploy your application?*, choose `No` (we will be making some changes before deploying).

Navigate to your project directory:

```sh
cd workers-vpc-app
```

## 2. Set up Cloudflare Tunnel

A Cloudflare Tunnel creates a secure connection from your private network to Cloudflare. This tunnel will allow Workers to securely access your private resources. You can create the tunnel on a virtual machine or container in your external cloud, or even on your local desktop for the sake of this tutorial.

1. Navigate to the [Workers VPC dashboard ↗︎](https://dash.cloudflare.com/?to=/:account/workers/vpc/tunnels) and select the **Tunnels** tab.
2. Select **Create** to create a new tunnel.
3. Enter a name for your tunnel (for example, `workers-vpc-tunnel`) and select **Save tunnel**.
4. Choose your operating system and architecture. The dashboard will provide specific installation instructions for your environment.
5. Follow the provided commands to download and install `cloudflared`, and execute the service installation command with your unique token.

The dashboard will confirm when your tunnel is successfully connected.

[Install the Cloudflare CLI (`cf`) and sign in](https://developers.cloudflare.com/cf/get-started/). Then create a remotely-managed tunnel and get its token:

```sh
TUNNEL_ID=$(cf tunnels create --name workers-vpc-tunnel --config-source cloudflare | jq -r '.id')
cf tunnels token get "$TUNNEL_ID" | jq -r '.'
```

On the machine that can reach your private services, run the tunnel with the token:

```sh
cf tunnels run --token <TUNNEL_TOKEN>
```

`cf tunnels run` keeps the tunnel running in your terminal and offers to download `cloudflared` if it is not installed. To run the tunnel as a system service instead, [install `cloudflared`](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/) and run `sudo cloudflared service install <TUNNEL_TOKEN>`.

To confirm that the tunnel is connected, run `cf tunnels connections list --tunnel-id "$TUNNEL_ID"`. Note the tunnel ID for the next step.

### Configuring your private network for Cloudflare Tunnel

Once your tunnel is connected, you will need to ensure it can access the services that you want your Workers to have access to. The tunnel should be installed on a machine that can reach the internal resources you want to expose to Workers VPC. In external clouds, this may mean configuring Access-Control-Lists, Security Groups, or VPC Firewall Rules to ensure that the tunnel can access the desired services.

Note

This guide provides a quick setup for Workers VPC.

For comprehensive tunnel configuration, monitoring, and management, refer to the [full Cloudflare Tunnel documentation](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/).

## 3. Create a VPC Service

Now that your tunnel is running, create a VPC Service that Workers can use to access your internal resources:

1. Navigate to the [Workers VPC dashboard ↗︎](https://dash.cloudflare.com/?to=/:account/workers/vpc) and select the **VPC Services** tab.
2. Select **Create** to create a new VPC Service.
3. Enter a **Service name** for your VPC Service (for example, `my-private-api`).
4. Select your tunnel from the **Tunnel** dropdown, or select **Create Tunnel** if you need to create a new one.
5. Enter the **Host or IP address** of your internal service (for example, `localhost`, `internal-api.company.local`, or `10.0.1.50`).
6. Configure **Ports**. Select either:
   - **Use default ports** for standard HTTP (80) and HTTPS (443)
   - **Provide port values** to specify custom HTTP and HTTPS ports
7. Configure **DNS Resolver**. Select either:
   - **Use tunnel as resolver** to use the tunnel's built-in DNS resolution
   - **Custom resolver** and enter your DNS resolver IP (for example, `8.8.8.8`)
8. Select **Create service** to create your VPC Service.

The dashboard will display your new VPC Service with a unique Service ID. Save this Service ID for the next step.

For an HTTP service:

```sh
cf workers-vpc services create \
  --name my-private-api \
  --type http \
  --host-hostname <YOUR_HOSTNAME> \
  --host-resolver-network-tunnel-id <YOUR_TUNNEL_ID>
```

For a TCP service (for example, a PostgreSQL database):

```sh
cf workers-vpc services create \
  --name my-database \
  --type tcp \
  --tcp-port 5432 \
  --app-protocol postgresql \
  --host-ipv4 <YOUR_IPV4_ADDRESS> \
  --host-network-tunnel-id <YOUR_TUNNEL_ID>
```

Replace:

- `<YOUR_TUNNEL_ID>` with your tunnel ID from step 2
- `<YOUR_HOSTNAME>` with your internal service hostname (for example, `internal-api.company.local`)
- `<YOUR_IPV4_ADDRESS>` with the private IP address of your service (for example, `10.0.1.50`)

A service that uses a hostname resolves it through the tunnel set with `--host-resolver-network-tunnel-id`. A service that uses an IP address connects through the tunnel set with `--host-network-tunnel-id`.

You can also:

- Create services using IP addresses with `--host-ipv4 <YOUR_IPV4_ADDRESS>`, `--host-ipv6 <YOUR_IPV6_ADDRESS>`, or both for dual-stack configuration
- Specify custom ports for HTTP services by adding `--http-port <PORT>` and/or `--https-port <PORT>` (for example, `--http-port 8080 --https-port 8443`)
- Set the TLS certificate verification mode with `--tls-settings-cert-verification-mode` ( `verify_full`, `verify_ca`, or `disabled`)
- Trust a private certificate authority or present a client certificate for mTLS with `--tls-settings-certificate-authority` and `--tls-settings-client-certificate`. Refer to [Custom CA and client certificates](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/#custom-ca-and-client-certificates).

The command returns the new service as JSON. Save its `id` for the next step.

For an HTTP service:

```sh
npx wrangler vpc service create my-private-api \
  --type http \
  --tunnel-id <YOUR_TUNNEL_ID> \
  --hostname <YOUR_HOSTNAME>
```

For a TCP service (for example, a PostgreSQL database):

```sh
npx wrangler vpc service create my-database \
  --type tcp \
  --tcp-port 5432 \
  --app-protocol postgresql \
  --tunnel-id <YOUR_TUNNEL_ID> \
  --ipv4 <YOUR_IPV4_ADDRESS>
```

Replace:

- `<YOUR_TUNNEL_ID>` with your tunnel ID from step 2
- `<YOUR_HOSTNAME>` with your internal service hostname (for example, `internal-api.company.local`)
- `<YOUR_IPV4_ADDRESS>` with the private IP address of your service (for example, `10.0.1.50`)

You can also:

- Create services using IP addresses by replacing `--hostname <YOUR_HOSTNAME>` with `--ipv4 <YOUR_IPV4_ADDRESS>`, `--ipv6 <YOUR_IPV6_ADDRESS>`, or both for dual-stack configuration
- Specify custom ports for HTTP services by adding `--http-port <PORT>` and/or `--https-port <PORT>` (for example, `--http-port 8080 --https-port 8443`)
- Set the TLS certificate verification mode with `--cert-verification-mode` ( `verify_full`, `verify_ca`, or `disabled`)
- Trust a private certificate authority or present a client certificate for mTLS with `--certificate-authority` and `--client-certificate`. Refer to [Custom CA and client certificates](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/#custom-ca-and-client-certificates).

The command will return a service ID. Save this for the next step.

If you encounter permission errors, refer to [Required roles](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/#required-roles).

## 4. Configure your Worker

Add the VPC Service binding to your Worker configuration file:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "workers-vpc-app",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-08",
  	env: {
  		VPC_SERVICE: bindings.vpcService({
  			id: "<YOUR_SERVICE_ID>",
  			dev: { remote: true },
  		}),
  	},
  },
});
```

Wrangler

```jsonc
{
	"$schema": "./node_modules/wrangler/config-schema.json",
	"name": "workers-vpc-app",
	"main": "src/index.ts",
	"upload_source_maps": true,
	// Set this to today's date
	"compatibility_date": "2026-12-08",
	"vpc_services": [
		{
			"binding": "VPC_SERVICE",
			"service_id": "<YOUR_SERVICE_ID>",
			"remote": true
		}
	]
}
```

```toml
"$schema" = "./node_modules/wrangler/config-schema.json"
name = "workers-vpc-app"
main = "src/index.ts"
upload_source_maps = true
# Set this to today's date
compatibility_date = "2026-12-08"

[[vpc_services]]
binding = "VPC_SERVICE"
service_id = "<YOUR_SERVICE_ID>"
remote = true
```

Replace `<YOUR_SERVICE_ID>` with the service ID from step 3.

## 5. Write your Worker code

Update your Worker to use the VPC Service binding. The following example:

```ts
export default {
	async fetch(request, env, ctx): Promise<Response> {
		const url = new URL(request.url);

		// This is a simple proxy scenario.
		// In this case, you will need to replace the URL with the proper protocol (http vs. https), hostname and port of the service.
		// For example, this could be "http://localhost:1111", "http://192.0.0.1:3000", "https://my-internal-api.example.com"
		const targetUrl = new URL(
			`http://<ENTER_SERVICE_HOST>:<ENTER_SERVICE_PORT>${url.pathname}${url.search}`,
		);

		// Create new request with the target URL but preserve all other properties
		const proxyRequest = new Request(targetUrl, {
			method: request.method,
			headers: request.headers,
			body: request.body,
		});

		const response = await env.VPC_SERVICE.fetch(proxyRequest);

		return response;
	},
} satisfies ExportedHandler<Env>;
```

## 6. Test locally

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Test your Worker locally with [remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings). The `dev: { remote: true }` setting in step 4 connects `VPC_SERVICE` to your configured VPC Service during local development:

```sh
cf dev
```

Open the local URL that `cf dev` prints (by default `http://localhost:5173`) to test your Worker's connection to your private network.

Wrangler

Test your Worker locally with [remote bindings](https://developers.cloudflare.com/workers/local-development/#remote-bindings). The `remote: true` setting in step 4 connects `VPC_SERVICE` to your configured VPC Service during local development:

npmyarnpnpm

```
npx wrangler dev
```

```
yarn wrangler dev
```

```
pnpm wrangler dev
```

Visit `http://localhost:8787` to test your Worker's connection to your private network.

## 7. Deploy your Worker

Once testing is complete, deploy your Worker:

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

```sh
cf deploy
```

Wrangler

npmyarnpnpm

```
npx wrangler deploy
```

```
yarn wrangler deploy
```

```
pnpm wrangler deploy
```

Your Worker is now deployed and can access your private network resources securely through the Cloudflare Tunnel. If you encounter permission errors, refer to [Required roles](https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/#required-roles).

## Next steps

- Explore [configuration options](https://developers.cloudflare.com/workers-vpc/configuration/) for advanced setups
- Set up [high availability tunnels](https://developers.cloudflare.com/workers-vpc/configuration/tunnel/hardware-requirements/) for production
- View [platform-specific guides](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/deployment-guides/) for AWS, Azure, GCP, and Kubernetes
- Check out [examples](https://developers.cloudflare.com/workers-vpc/examples/) for common use cases

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers-vpc/get-started/#page","headline":"Get started","description":"Create your first Workers VPC Service and connect a Worker to your private network.","url":"https://developers.cloudflare.com/workers-vpc/get-started/","inLanguage":"en","image":"https://developers.cloudflare.com/workers-vpc/get-started/og.png?v=055a5339e10fe636","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
