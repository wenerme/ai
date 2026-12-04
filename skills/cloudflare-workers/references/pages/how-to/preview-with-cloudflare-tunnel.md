---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use Cloudflare Tunnel to share locally running Pages projects over a public URL.
title: Preview local projects with Cloudflare Tunnel
image: https://developers.cloudflare.com/pages/how-to/preview-with-cloudflare-tunnel/og.png?v=fe414613420283c4
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/pages/llms.txt
> Use this file to discover all available pages before exploring further.

# Preview local projects with Cloudflare Tunnel

[Cloudflare Tunnel](https://developers.cloudflare.com/tunnel/) runs a lightweight daemon (`cloudflared`) in your infrastructure that establishes outbound connections between your origin web server and the Cloudflare global network. You can use a [Quick Tunnel](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/) to provide temporary access to services running on your local machine.

Cloudflare Pages provides unique [deploy preview URLs](https://developers.cloudflare.com/pages/configuration/preview-deployments/) for new branches and commits. To share a locally running application during development, install `cloudflared` and start a Quick Tunnel. You do not need a Cloudflare account.

## Installing Cloudflare Tunnel

Cloudflare Tunnel can be installed on Windows, Linux, and macOS. To learn about installing Cloudflare Tunnel, refer to the [Install cloudflared](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/) page in the Cloudflare One documentation.

Confirm that `cloudflared` is installed correctly by running `cloudflared --version` in your command line:

```sh
cloudflared --version
```

```txt
cloudflared version 2025.2.0 (built 2025-02-04-1420 UTC)
```

## Run a local service

The easiest way to get up and running with Cloudflare Tunnel is to have an application running locally, such as a [React](https://developers.cloudflare.com/pages/framework-guides/deploy-a-react-site/) or [SvelteKit](https://developers.cloudflare.com/pages/framework-guides/deploy-a-svelte-kit-site/) site. When developing an application with these frameworks, they typically provide a script such as `npm run dev` that mounts the application on a `localhost` port. For example, Vite runs your in-development application on port `5173`, making it accessible at `http://localhost:5173`.

## Start a Cloudflare Tunnel

With a local development server running, start a new Quick Tunnel by running `cloudflared tunnel` in a new terminal window, passing the `--url` flag with your `localhost` URL and port. `cloudflared` outputs logs to your terminal, including a banner with your tunnel URL:

```sh
cloudflared tunnel --url http://localhost:5173
```

```txt
INF Thank you for trying Cloudflare Tunnel. Doing so, without a Cloudflare account, is a quick way to experiment and try it out. However, be aware that these account-less Tunnels have no uptime guarantee.
INF Requesting new quick Tunnel on trycloudflare.com...
INF +--------------------------------------------------------------------------------------------+
INF |  Your quick Tunnel has been created! Visit it at (it may take some time to be reachable):  |
INF |  https://seasonal-deck-organisms-sf.trycloudflare.com                                        |
INF +--------------------------------------------------------------------------------------------+
```

In this example, the randomly generated URL `https://seasonal-deck-organisms-sf.trycloudflare.com` has been created and assigned to your tunnel instance. Visiting this URL in a browser displays your running application, with requests securely forwarded through Cloudflare's global network to `localhost:5173`:

![Cloudflare Tunnel example rendering a randomly-generated URL](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=2078,height=1699,format=webp/_astro/tunnel.DK_OjmvC.png)

## Next steps

Cloudflare Tunnel can be configured in a variety of ways and can be used beyond providing access to your in-development applications. For example, you can provide `cloudflared` with a [configuration file](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/configuration-file/) to add more complex routing and tunnel setups beyond a simple `--url` flag. You can also [attach a Cloudflare DNS record](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/routing-to-tunnel/dns/) to a domain or subdomain for an easily accessible, long-lived tunnel to your local machine.

Finally, by incorporating Cloudflare Access, you can provide [secure access to your tunnels](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/) without exposing your entire server or compromising on security. Refer to the [Cloudflare One documentation](https://developers.cloudflare.com/cloudflare-one/) to learn more about Cloudflare's Zero Trust tools.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/pages/how-to/preview-with-cloudflare-tunnel/#page","headline":"Preview local projects with Cloudflare Tunnel","description":"Use Cloudflare Tunnel to share locally running Pages projects over a public URL.","url":"https://developers.cloudflare.com/pages/how-to/preview-with-cloudflare-tunnel/","inLanguage":"en","image":"https://developers.cloudflare.com/pages/how-to/preview-with-cloudflare-tunnel/og.png?v=fe414613420283c4","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
