---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use WebMCP to let AI agents discover and execute structured tools exposed by websites, replacing fragile screenshot-analyze-click loops with direct function calls.
title: WebMCP
image: https://developers.cloudflare.com/browser-run/features/webmcp/og.png?v=d513442cad1afd0c
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/browser-run/llms.txt
> Use this file to discover all available pages before exploring further.

# WebMCP

[WebMCP ↗︎](https://developer.chrome.com/blog/webmcp-epp) (Web Model Context Protocol) is a browser API that lets websites expose structured tools for AI agents to discover and execute directly. Instead of slow screenshot-analyze-click loops, agents can call website functions like `searchFlights()` or `bookTicket()` with typed parameters, making browser automation faster, more reliable, and less fragile.

Browser Run supports WebMCP through two browser backends:

- **Chrome Lab**: Start a [lab session](https://developers.cloudflare.com/browser-run/features/lab/) with `lab=true`, `cf browser-run devtools browser create --lab`, `wrangler browser create --lab`, or `lab: true` in the `launch()` options of `@cloudflare/puppeteer` or `@cloudflare/playwright`.
- **[Kitesurf](https://developers.cloudflare.com/browser-run/kitesurf/)**: Add `browser=kitesurf` to the CDP WebSocket URL.

Pages register tools with `document.modelContext`, as defined in the [WebMCP Community Group draft ↗︎](https://webmachinelearning.github.io/webmcp/). Both backends support the `WebMCP` CDP domain, which CDP clients and [Chrome DevTools MCP](#using-an-ai-agent) use to list and run page tools. You can also run tools from the **Application** > **WebMCP** panel in Chrome DevTools, in the live view of a Lab session or in the [Kitesurf playground ↗︎](https://kitesurf.dev/).

## Get started

### Manual testing with DevTools

#### 1. Start a Lab session and open DevTools

WebMCP is an experimental Chrome feature, so it requires a lab session. Browser Run has an experimental pool with browser instances that enable experimental Chrome features so you can test new browser features before they reach stable Chrome. Your production workloads on the [standard pool](https://developers.cloudflare.com/browser-run/#key-features) remain on a stable version of Chrome.

Lab sessions are experimental and should not be used for production workloads.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Use `cf browser-run devtools browser create` to acquire a lab browser session with a 5-minute keep-alive (`--keep-alive` is in milliseconds):

```sh
cf browser-run devtools browser create --lab --keep-alive 300000 --targets
```

Copy `targets[0].devtoolsFrontendUrl` from the JSON response and open it in your browser to view the session.

Wrangler

Use the new `wrangler browser` command to acquire a lab browser session:

```sh
# create a lab browser session with 5 minute keep-alive
wrangler browser create --lab --keep-alive 300
```

It will open a live view of your browser session.

#### 2. Interact with the page

You can now interact with the page as you would in a regular browser.

1. Go to one of the sites listed in the [WebMCP documentation ↗︎](https://github.com/GoogleChromeLabs/webmcp-tools/?tab=readme-ov-file#demos). The following instructions are based on the [L'Atelier Hotel Chain ↗︎](https://github.com/GoogleChromeLabs/webmcp-tools/tree/main/demos/hotel-chain) demo.
2. Open the [hotel chain demo URL ↗︎](https://googlechromelabs.github.io/webmcp-tools/demos/hotel-chain/) and then, in Chrome DevTools, select **Application** > **WebMCP**.

The **Available Tools** list shows the tools registered by the page: `lookup_amenity`, `search_location`, and `view_hotel`. To run a tool, select it, enter its input, and select **Run tool**. The **Tool Activity** list shows each call's status, input, and output. For details, refer to [Debug WebMCP tools in Chrome DevTools ↗︎](https://developer.chrome.com/docs/devtools/application/webmcp/).

The list of tools changes depending on the website you are visiting and the actions you have performed on the page.

For instance, on the hotel chain website, after executing the `search_location` tool with this input:

```json
{ "query": "Paris" }
```

The page redirects to the search results, and a new tool `filter_search_results` becomes available.

You can call it to filter by amenities. For example, if you want to eat a good croissant in the morning:

```json
{ "amenities": ["breakfast"] }
```

You will get a list of filtered results, where you can pick the best option for your needs. Once you select a hotel, you can use the `start_booking` tool with an empty input:

```json
{}
```

Then, you can complete the booking with `complete_booking`:

```json
{
	"firstName": "James",
	"lastName": "Bond",
	"email": "james.bond@mi6.gov.uk"
}
```

Note that the `complete_booking` tool requires human confirmation. The tool waits until you select the **Confirm Reservation** button in the browser. This is an example of human-in-the-loop (HITL): WebMCP tools can pause execution and wait for user interaction before completing sensitive actions.

After you select **Confirm Reservation**, you will get a confirmation message and the booking is complete.

### Using an AI Agent

#### 1. Configure Chrome DevTools MCP

[Chrome DevTools MCP ↗︎](https://github.com/ChromeDevTools/chrome-devtools-mcp) allows AI agents to control a browser via CDP. Configure your MCP client (such as Claude Desktop, Claude Code, Cursor, or OpenCode) with the following settings. For more details on MCP client configuration, refer to [Using with MCP clients](https://developers.cloudflare.com/browser-run/cdp/mcp-clients/).

```json
{
	"browser-rendering-cdp": {
		"command": [
			"npx",
			"-y",
			"chrome-devtools-mcp@latest",
			"--wsEndpoint=wss://api.cloudflare.com/client/v4/accounts/<ACCOUNT_ID>/browser-run/devtools/browser?keep_alive=600000&lab=true",
			"--wsHeaders={\"Authorization\":\"Bearer <CLOUDFLARE_API_TOKEN>\"}",
			"--category-experimental-webmcp"
		]
	}
}
```

Replace `<ACCOUNT_ID>` with your Cloudflare account ID and `<CLOUDFLARE_API_TOKEN>` with your API token. The `lab=true` parameter ensures the agent connects to a lab session with WebMCP enabled. To use Kitesurf instead, replace `keep_alive=600000&lab=true` with `browser=kitesurf`. Kitesurf does not accept `keep_alive`.

The `--category-experimental-webmcp` flag adds the `list_webmcp_tools` and `execute_webmcp_tool` tools to Chrome DevTools MCP.

#### 2. Interact with WebMCP sites

Once configured, your AI agent can navigate to WebMCP-enabled sites and use WebMCP tools. Here is an example conversation:

**You:** Go to [https://googlechromelabs.github.io/webmcp-tools/demos/hotel-chain/ ↗︎](https://googlechromelabs.github.io/webmcp-tools/demos/hotel-chain/) and find me a hotel in Paris with breakfast. Use WebMCP tools when available.

*Agent navigates to the site, lists WebMCP tools, executes `search_location` with "Paris", then `filter_search_results` with breakfast amenity, and presents the results.*

**You:** Pick the first one and book it for Bond, James Bond ([james.bond@mi6.gov.uk](mailto:james.bond@mi6.gov.uk)).

*Agent clicks the hotel, executes `start_booking`, then `complete_booking` with the provided guest details.*

#### 3. (Optional) Open DevTools to watch the agent

Some WebMCP tools require human confirmation before completing sensitive actions. For example, `complete_booking` waits for you to select **Confirm Reservation** before finalizing a reservation. To interact with these human-in-the-loop (HITL) prompts, you need to open the browser's live view.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Once the agent has started a session, list active sessions to get the session ID:

```sh
cf browser-run devtools session list
```

Then, generate a Live View URL for that session:

```sh
cf browser-run devtools browser live-view create <SESSION_ID> --view-mode devtools
```

Copy `devtoolsFrontendUrl` from the JSON response and open it in your browser.

Wrangler

Once the agent has started a session, list active sessions to get the session ID:

```sh
wrangler browser list
```

Then, use the session ID from the previous response to open the browser's live view:

```sh
wrangler browser view $SESSION_ID
```

You can now view the live browser session and interact with it.

## Use WebMCP with Kitesurf

Kitesurf has its own WebMCP implementation and does not need a lab session. To connect a CDP client, use this WebSocket URL:

```txt
wss://api.cloudflare.com/client/v4/accounts/<ACCOUNT_ID>/browser-run/devtools/browser?browser=kitesurf
```

Kitesurf also supports declarative form tools, which use the `toolname` and `tooldescription` form attributes.

## Limitations

- Lab sessions use experimental Chrome features, which may have stability issues.
- Kitesurf does not implement the WebMCP `tools` permissions policy or origin-based tool filtering.
- Kitesurf does not expose tools registered in iframe or popup pages through CDP.
- Kitesurf sessions do not appear in `cf browser-run devtools session list` or `wrangler browser list` and have no live view. When an agent uses Chrome DevTools MCP with Kitesurf, you cannot confirm tools that wait for user interaction, such as `complete_booking`. To confirm these tools, run them manually from the DevTools **WebMCP** panel in the [Kitesurf playground ↗︎](https://kitesurf.dev/).
- Lab sessions count against your regular [rate limits](https://developers.cloudflare.com/browser-run/limits/) and [pricing](https://developers.cloudflare.com/browser-run/pricing/).

## More resources

- [Chrome WebMCP blog post ↗︎](https://developer.chrome.com/blog/webmcp-epp)
- [WebMCP specification ↗︎](https://github.com/webmachinelearning/webmcp)

## Troubleshooting

If you have questions or encounter an error, see the [Browser Run FAQ and troubleshooting guide](https://developers.cloudflare.com/browser-run/faq/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/browser-run/features/webmcp/#page","headline":"WebMCP","description":"Use WebMCP to let AI agents discover and execute structured tools exposed by websites, replacing fragile screenshot-analyze-click loops with direct function calls.","url":"https://developers.cloudflare.com/browser-run/features/webmcp/","inLanguage":"en","image":"https://developers.cloudflare.com/browser-run/features/webmcp/og.png?v=d513442cad1afd0c","dateModified":"2026-12-14","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
