---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Common Cloudflare CLI (cf) and cloudflared commands for managing tunnels.
title: Useful commands
image: https://developers.cloudflare.com/tunnel/features/locally-managed-tunnels/tunnel-useful-commands/og.png?v=83ef4804881a18d9
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/tunnel/llms.txt
> Use this file to discover all available pages before exploring further.

# Useful commands

The [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) manages tunnels through the Cloudflare API and runs `cloudflared` for you on the local machine. To install `cf` and sign in, refer to [Install and sign in](https://developers.cloudflare.com/cf/get-started/).

To view all options for a command, add `--help`. For example, `cf tunnels create --help`. To preview an API request without sending it, add `--dry-run`.

**Manage tunnels**

| Command | Description |
| --- | --- |
| `cf tunnels list --tun-types cfd_tunnel --is-deleted false` | Lists the Cloudflare Tunnels in your account that are not deleted. Without these filters, the list also includes deleted tunnels and other tunnel types, such as Mesh nodes, IPsec tunnels, and GRE tunnels. To filter further, add `--name` or `--status`. |
| `cf tunnels create --name <TUNNEL_NAME>` | Creates a tunnel. Add `--config-source cloudflare` for a remotely-managed tunnel, or `--config-source local` and `--tunnel-secret` for a locally-managed tunnel. |
| `cf tunnels get <TUNNEL_ID>` | Gets the details of a tunnel, including its status. To list its active connections, use `cf tunnels connections list`. |
| `cf tunnels edit <TUNNEL_ID> --name <TUNNEL_NAME>` | Renames a tunnel. To change the secret of a locally-managed tunnel, use `--tunnel-secret`. |
| `cf tunnels delete <TUNNEL_ID>` | Deletes a tunnel. The tunnel must have no active connections. Add `--force` to skip the confirmation prompt. |
| `cf tunnels token get <TUNNEL_ID>` | Gets the token used to run a remotely-managed or locally-managed tunnel. Treat the token as a secret. |
| `cf tunnels management-token create <TUNNEL_ID> --resources logs` | Creates a short-lived management token for streaming a tunnel's logs. Treat the token as a secret. |

**Run tunnels**

| Command | Description |
| --- | --- |
| `cf tunnels login` | Authorizes `cloudflared` and downloads the `cert.pem` origin certificate that locally-managed tunnels use. |
| `cf tunnels run <TUNNEL_ID or NAME>` | Runs a remotely-managed or locally-managed tunnel. `cf` fetches the tunnel token with your `cf` sign-in. Running this command on more than one host creates [replicas](https://developers.cloudflare.com/tunnel/configuration/#replicas-and-high-availability). |
| `cf tunnels run --token <TUNNEL_TOKEN>` | Runs a tunnel with its token. `cf` does not need to be signed in. |
| `cf tunnels quick-start <URL>` | Exposes a local URL with a temporary `trycloudflare.com` [Quick Tunnel](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/). Add `--allowed-mail` to require email authentication. |

`cf tunnels run` and `cf tunnels quick-start` accept `--log-level` to set the `cloudflared` log level. For a locally-managed tunnel, `cloudflared` still reads its ingress rules from the [configuration file](https://developers.cloudflare.com/tunnel/features/locally-managed-tunnels/configuration-file/). `cf` uses the `cloudflared` binary set in `CLOUDFLARED_PATH`, then the one in your `PATH`. If it finds neither, `cf` offers to download `cloudflared`.

**Configure remotely-managed tunnels**

| Command | Description |
| --- | --- |
| `cf tunnels config get <TUNNEL_ID>` | Gets the configuration of a remotely-managed tunnel, including its ingress rules. |
| `cf tunnels config update <TUNNEL_ID> --tunnel-config-ingress <JSON>` | Replaces the ingress rules and origin request settings of a remotely-managed tunnel. |
| `cf tunnels config delete <TUNNEL_ID>` | Resets a remotely-managed tunnel to an empty configuration. Private network routes are not affected. |

**Monitor and troubleshoot tunnels**

| Command | Description |
| --- | --- |
| `cf tunnels connections list --tunnel-id <TUNNEL_ID>` | Lists the active connections of a tunnel, including connector IDs, `cloudflared` versions, and Cloudflare locations. |
| `cf tunnels connectors get <CONNECTOR_ID> --tunnel-id <TUNNEL_ID>` | Gets the details of a single connector, including its `cloudflared` version and architecture. |
| `cf tunnels connections cleanup <TUNNEL_ID>` | Disconnects all connectors from a tunnel. Add `--client-id <CONNECTOR_ID>` to disconnect a single connector. Run this after you rotate a token. |
| `cf tunnels tail <TUNNEL_ID>` | Streams [logs](https://developers.cloudflare.com/tunnel/observability/#remote-log-streaming) from a running tunnel. Filter with `--connector-id`, `--event`, `--level`, and `--sample`. |
| `cf tunnels diag` | Creates a [diagnostic report](https://developers.cloudflare.com/tunnel/observability/#diagnostic-logs) from a local `cloudflared` instance. |
| `cf tunnels ready --metrics <ADDRESS>` | Checks the `/ready` endpoint of a local `cloudflared` instance. |

To route a published application to a tunnel, create a proxied `CNAME` record that points to `<TUNNEL_ID>.cfargotunnel.com` with `cf dns records create`. For an example, refer to [Create a locally-managed tunnel](https://developers.cloudflare.com/tunnel/features/locally-managed-tunnels/create-local-tunnel/#5-start-routing-traffic).

This page lists the most commonly used commands for managing local tunnels.

To view all CLI commands, refer to the CLI help text in your terminal. For example, to view all options for the `cloudflared tunnel` subcommand, type `cloudflared tunnel help`.

## Manage `cloudflared`

| Command | Description |
| --- | --- |
| `cloudflared update` | Looks for a new version on the official download server. If a new version exists, it updates the agent binary and quits. Otherwise, no action is performed. This command only works if `cloudflared` was installed from GitHub binaries or from source. For more information, refer to the [update instructions](https://developers.cloudflare.com/tunnel/guides/update-cloudflared/). |
| `cloudflared version` | Prints the `cloudflared` version number and build date. |
| `cloudflared help` | Shows a list of all top-level commands for `cloudflared`. |

## Manage tunnels

| Command | Description |
| --- | --- |
| `cloudflared tunnel login` | Prompts a browser window where you can authenticate your tunnel to your Cloudflare account. |
| `cloudflared tunnel list` | Displays all active tunnels, their creation time, and associated connections. Use the `-d` flag to include deleted tunnels. |
| `cloudflared tunnel create <NAME or UUID>` | Creates a tunnel, registers it with the Cloudflare edge and generates a credential file to run this tunnel. |
| `cloudflared tunnel --config path/config.yaml run <NAME or UUID>` | Runs a tunnel, creating highly available connections between your server and the Cloudflare edge. You can provide name or UUID of the tunnel to run either as the last command line argument or in the configuration file using `tunnel: <NAME>`. |
| `cloudflared tunnel info <NAME or UUID>` | Displays details about the active connectors for a given tunnel identified by name of UUID. |
| `cloudflared tunnel cleanup <NAME or UUID>` | Deletes connections for tunnels with the given UUIDs or names. This is useful if you get an error trying to delete or run a tunnel after `cloudflared` is not shut down gracefully (for example, if a `kill` command is issued). |
| `cloudflared tunnel cleanup --connector-id <CONNECTOR-ID> <NAME or UUID>` | Disconnects and deletes a [`cloudflared` replica](https://developers.cloudflare.com/tunnel/configuration/#replicas-and-high-availability) with the given connector ID. You can view all replicas for a tunnel by running `cloudflared tunnel info <NAME or UUID>`. |
| `cloudflared tunnel delete <NAME or UUID>` | Deletes tunnels with the given name or UUID. A tunnel cannot be deleted if it has active connections. To delete the tunnel unconditionally, use the `-f` flag. |
| `cloudflared tail <UUID>` | Start a session to livestream logs from a specific tunnel. For more information, refer to [Tunnel logs](https://developers.cloudflare.com/tunnel/observability/#logs). |

## Manage published applications

| Command | Description |
| --- | --- |
| `cloudflared tunnel route dns` | Creates a DNS CNAME record hostname that points to the tunnel. |
| `cloudflared tunnel route lb <NAME or UUID> <hostname> <load balancer pool>` | Adds a tunnel as an endpoint in a [load balancer pool](https://developers.cloudflare.com/tunnel/concepts/routing/#add-a-tunnel-to-a-load-balancer-pool). A new load balancer and pool will be created if necessary.<ul><li>`<hostname>`: the public-facing hostname of the load balancer, for example `lb.example.com`</li><li>`<load balancer pool>`: the name of the [pool](https://developers.cloudflare.com/load-balancing/pools/create-pool/#create-a-pool) that will contain the tunnel endpoint</li></ul> To load balance traffic to a [published application](https://developers.cloudflare.com/tunnel/features/locally-managed-tunnels/configuration-file/#file-structure-for-published-applications), you will also need to specify the application hostname in the [endpoint host header](https://developers.cloudflare.com/load-balancing/additional-options/override-http-host-headers/) using the dashboard or API. |

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/tunnel/features/locally-managed-tunnels/tunnel-useful-commands/#page","headline":"Useful commands","description":"Common Cloudflare CLI (cf) and cloudflared commands for managing tunnels.","url":"https://developers.cloudflare.com/tunnel/features/locally-managed-tunnels/tunnel-useful-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/tunnel/features/locally-managed-tunnels/tunnel-useful-commands/og.png?v=83ef4804881a18d9","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["CLI"]}
```
