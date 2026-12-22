---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage Browser Run sessions and run browser operations from the command line using the Cloudflare CLI (cf) or Wrangler.
title: CLI commands
image: https://developers.cloudflare.com/browser-run/reference/cli-commands/og.png?v=a948bc21250a5376
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/browser-run/llms.txt
> Use this file to discover all available pages before exploring further.

# CLI commands

Use the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) (`cf browser-run`) or [Wrangler](https://developers.cloudflare.com/workers/wrangler/) (`wrangler browser`) commands to manage Browser Run sessions and run browser operations from the command line.

Note

`cf browser-run` commands call the Cloudflare API directly and do not support `--local`. In `cf`, `--keep-alive` takes milliseconds (for example, `300000` for five minutes), and `devtools browser create` and `devtools browser live-view create` return JSON output with URLs rather than opening a browser tab automatically.

## `browser-run devtools`

Manage remote browser sessions, targets, and Live View URLs.

### `browser-run devtools browser create`

Acquires a browser and returns its session ID and websocket URL. Optionally accepts a JSON body with session guardrails to restrict outbound HTTP/S traffic.

```sh
cf browser-run devtools browser create [options]
```

- `--keep-alive` `number` Keep-alive time in milliseconds.
- `--lab` `boolean` Use experimental browser.
- `--targets` `boolean` Include browser targets in response.
- `--live-view-url-expires-in-ms` `number` How long the live view URL remains valid, in milliseconds (max 60 minutes). Only used when targets is true.
- `--recording` `boolean` Recording
- `--guardrails-allowed-domain-sets` `string` Max 4 entries: curated preset names (common-cdns) and/or https URLs of newline-separated hostname lists.
- `--guardrails-allowed-domains` `string` Hostname patterns, max 50. Supports exact hosts (example.com) or a single \* wildcard anywhere. Prefer \*.example.com (subdomain wildcard) over \*example.com (prefix wildcard) to avoid matching overbroad lookalikes like evilexample.com.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `browser-run devtools browser delete`

Closes an existing browser session.

```sh
cf browser-run devtools browser delete <session-id>
```

- `<SESSION-ID>` `string` required

  Browser session ID to close.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `browser-run devtools browser live-view create`

Generates time-limited URLs to view a remote browser session. Set `guardrails: { mode: 'readonly' }` to create a view-only link.

```sh
cf browser-run devtools browser live-view create <session-id> [options]
```

- `<SESSION-ID>` `string` required

  Browser session ID
- `--expires-in-ms` `number` default: 300000

  How long the live view URLs remain valid, in milliseconds. Default: 5 minutes. Max: 60 minutes.
- `--guardrails-mode` `"readonly"` The guardrails.mode field
- `--view-mode` `"devtools" | "tab" | "full"` default: devtools

  UI mode: 'devtools' (Chrome DevTools), 'tab' (single tab view), 'full' (multi-tab browser)
- `--target-id` `string` Target ID (page) to connect to. If omitted, auto-resolves to the first active page.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `browser-run devtools browser protocol`

Returns the complete Chrome DevTools Protocol schema including all domains, commands, events, and types. This schema describes the entire CDP API surface.

```sh
cf browser-run devtools browser protocol <session-id>
```

- `<SESSION-ID>` `string` required

  Browser session ID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `browser-run devtools browser targets activate`

Activates (brings to front) a specific browser target by its ID.

```sh
cf browser-run devtools browser targets activate <target-id> [options]
```

- `<TARGET-ID>` `string` required

  Target ID to activate.
- `--session-id` `string` required

  Browser session ID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `browser-run devtools browser targets close`

Closes a specific browser target (tab, page, etc.) by its ID. Returns 'Target is closing' on success or an error if the target is not found.

```sh
cf browser-run devtools browser targets close <target-id> [options]
```

- `<TARGET-ID>` `string` required

  Target ID to close.
- `--session-id` `string` required

  Browser session ID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `browser-run devtools browser targets create`

Opens a new tab in the browser. Optionally specify a URL to navigate to.

```sh
cf browser-run devtools browser targets create <session-id> [options]
```

- `<SESSION-ID>` `string` required

  Browser session ID.
- `--url` `string` Url
- `--live-view-url-expires-in-ms` `number` How long the live view URL remains valid, in milliseconds (max 60 minutes)
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `browser-run devtools browser targets get`

Returns the debuggable target with the given ID.

```sh
cf browser-run devtools browser targets get <target-id> [options]
```

- `<TARGET-ID>` `string` required

  Target ID.
- `--session-id` `string` required

  Browser session ID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `browser-run devtools browser targets list`

Returns a list of all debuggable targets including tabs, pages, service workers, and other browser contexts.

```sh
cf browser-run devtools browser targets list [options]
```

- `--session-id` `string` required

  Browser session ID.
- `--live-view-url-expires-in-ms` `number` How long the live view URLs remain valid, in milliseconds (max 60 minutes)
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `browser-run devtools browser version`

Get browser version metadata.

```sh
cf browser-run devtools browser version <session-id>
```

- `<SESSION-ID>` `string` required

  Browser session ID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `browser-run devtools json get`

Returns a list of all debuggable targets including tabs, pages, service workers, and other browser contexts.

```sh
cf browser-run devtools json get <session-id> [options]
```

- `<SESSION-ID>` `string` required

  Browser session ID.
- `--live-view-url-expires-in-ms` `number` How long the live view URLs remain valid, in milliseconds (max 60 minutes)
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `browser-run devtools session get`

Get details for a specific browser session.

```sh
cf browser-run devtools session get <session-id>
```

- `<SESSION-ID>` `string` required

  Session ID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `browser-run devtools session list`

List active browser sessions.

```sh
cf browser-run devtools session list [options]
```

- `--limit` `number` Limit
- `--offset` `number` Offset
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `browser-run quick-action`

Run Browser Run [Quick Actions](https://developers.cloudflare.com/browser-run/quick-actions/) directly from the command line.

### `browser-run quick-action accessibility-tree`

Returns the page's accessibility tree. Use `interestingOnly` to only return semantically meaningful nodes; use `root` to scope the tree to a CSS-selector-anchored subtree. Control page loading with `gotoOptions` and `waitFor*` options.

```sh
cf browser-run quick-action accessibility-tree [options]
```

- `--cache-ttl` `number` Cache TTL default is 5s. Set to 0 to disable.
- `--browser` `"kitesurf"` Rendering backend. Set to `kitesurf` to use Kitesurf (beta).
- `--action-timeout` `number` The maximum duration allowed for the browser action to complete after the page has loaded (such as taking screenshots, extracting content, or generating PDFs). If this time limit is exceeded, the action stops and returns a timeout error.
- `--add-script-tag` `string` Adds a script element into the page with the desired URL or content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "id"?: string, "type"?: string, "url"?: string}]. ? marks optional keys.
- `--add-style-tag` `string` Adds a `&lt;link rel="stylesheet"&gt;` tag into the page with the desired URL or a `&lt;style type="text/css"&gt;` tag with the content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "url"?: string}]. ? marks optional keys.
- `--allow-request-pattern` `string` Only allow requests that match the provided regex patterns, eg. '/^.\*.(css)'. Reject rules are applied first.
- `--allow-resource-types` `string` Only allow requests that match the provided resource types, eg. 'image' or 'script'. Reject rules are applied first.
- `--authenticate-password` `string` The authenticate.password field
- `--authenticate-username` `string` The authenticate.username field
- `--best-attempt` `boolean` Attempt to proceed when 'awaited' events fail or timeout.
- `--cookies` `string` Check [options](https://pptr.dev/api/puppeteer.page.setcookie). Provide as a JSON array of objects. Shape: \[{"name": string, "value": string, "domain"?: string, "expires"?: number, "httpOnly"?: boolean, ...more}]. ? marks optional keys.
- `--emulate-media-type` `string` The emulateMediaType field
- `--goto-options-referer` `string` The gotoOptions.referer field
- `--goto-options-referrer-policy` `string` The gotoOptions.referrerPolicy field
- `--goto-options-timeout` `number` The gotoOptions.timeout field
- `--html` `string` Set the content of the page, eg: `&lt;h1&gt;Hello World!!&lt;/h1&gt;`. Either `html` or `url` must be set. The whole request body must not exceed 32 MiB.
- `--interesting-only` `boolean` The interestingOnly field
- `--reject-request-pattern` `string` Block undesired requests that match the provided regex patterns, eg. '/^.\*.(css)'.
- `--reject-resource-types` `string` Block undesired requests that match the provided resource types, eg. 'image' or 'script'.
- `--root` `string` The root field
- `--set-extra-httpheaders` `string` The setExtraHTTPHeaders field. Provide as a JSON object. Shape: {"\<key>": string}.
- `--set-java-script-enabled` `boolean` The setJavaScriptEnabled field
- `--url` `string` URL to navigate to, eg. `https://example.com`.
- `--user-agent` `string` default: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.0.0 Safari/537.36

  The userAgent field
- `--viewport-device-scale-factor` `number` The viewport.deviceScaleFactor field
- `--viewport-has-touch` `boolean` The viewport.hasTouch field
- `--viewport-height` `number` The viewport.height field
- `--viewport-is-landscape` `boolean` The viewport.isLandscape field
- `--viewport-is-mobile` `boolean` The viewport.isMobile field
- `--viewport-width` `number` The viewport.width field
- `--wait-for-selector-hidden` `boolean` The waitForSelector.hidden field
- `--wait-for-selector-selector` `string` The waitForSelector.selector field
- `--wait-for-selector-timeout` `number` The waitForSelector.timeout field
- `--wait-for-selector-visible` `boolean` The waitForSelector.visible field
- `--wait-for-timeout` `number` Waits for a specified timeout before continuing. Must be less than `actionTimeout`, which is 60000 ms when unset.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `browser-run quick-action content`

Fetches rendered HTML content from provided URL or HTML. Check available options like `gotoOptions` and `waitFor*` to control page load behaviour.

```sh
cf browser-run quick-action content [options]
```

- `--cache-ttl` `number` Cache TTL default is 5s. Set to 0 to disable.
- `--browser` `"kitesurf"` Rendering backend. Set to `kitesurf` to use Kitesurf (beta).
- `--action-timeout` `number` The maximum duration allowed for the browser action to complete after the page has loaded (such as taking screenshots, extracting content, or generating PDFs). If this time limit is exceeded, the action stops and returns a timeout error.
- `--add-script-tag` `string` Adds a script element into the page with the desired URL or content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "id"?: string, "type"?: string, "url"?: string}]. ? marks optional keys.
- `--add-style-tag` `string` Adds a `&lt;link rel="stylesheet"&gt;` tag into the page with the desired URL or a `&lt;style type="text/css"&gt;` tag with the content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "url"?: string}]. ? marks optional keys.
- `--allow-request-pattern` `string` Only allow requests that match the provided regex patterns, eg. '/^.\*.(css)'. Reject rules are applied first.
- `--allow-resource-types` `string` Only allow requests that match the provided resource types, eg. 'image' or 'script'. Reject rules are applied first.
- `--authenticate-password` `string` The authenticate.password field
- `--authenticate-username` `string` The authenticate.username field
- `--best-attempt` `boolean` Attempt to proceed when 'awaited' events fail or timeout.
- `--cookies` `string` Check [options](https://pptr.dev/api/puppeteer.page.setcookie). Provide as a JSON array of objects. Shape: \[{"name": string, "value": string, "domain"?: string, "expires"?: number, "httpOnly"?: boolean, ...more}]. ? marks optional keys.
- `--emulate-media-type` `string` The emulateMediaType field
- `--goto-options-referer` `string` The gotoOptions.referer field
- `--goto-options-referrer-policy` `string` The gotoOptions.referrerPolicy field
- `--goto-options-timeout` `number` The gotoOptions.timeout field
- `--html` `string` Set the content of the page, eg: `&lt;h1&gt;Hello World!!&lt;/h1&gt;`. Either `html` or `url` must be set. The whole request body must not exceed 32 MiB.
- `--reject-request-pattern` `string` Block undesired requests that match the provided regex patterns, eg. '/^.\*.(css)'.
- `--reject-resource-types` `string` Block undesired requests that match the provided resource types, eg. 'image' or 'script'.
- `--set-extra-httpheaders` `string` The setExtraHTTPHeaders field. Provide as a JSON object. Shape: {"\<key>": string}.
- `--set-java-script-enabled` `boolean` The setJavaScriptEnabled field
- `--url` `string` URL to navigate to, eg. `https://example.com`.
- `--user-agent` `string` default: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.0.0 Safari/537.36

  The userAgent field
- `--viewport-device-scale-factor` `number` The viewport.deviceScaleFactor field
- `--viewport-has-touch` `boolean` The viewport.hasTouch field
- `--viewport-height` `number` The viewport.height field
- `--viewport-is-landscape` `boolean` The viewport.isLandscape field
- `--viewport-is-mobile` `boolean` The viewport.isMobile field
- `--viewport-width` `number` The viewport.width field
- `--wait-for-selector-hidden` `boolean` The waitForSelector.hidden field
- `--wait-for-selector-selector` `string` The waitForSelector.selector field
- `--wait-for-selector-timeout` `number` The waitForSelector.timeout field
- `--wait-for-selector-visible` `boolean` The waitForSelector.visible field
- `--wait-for-timeout` `number` Waits for a specified timeout before continuing. Must be less than `actionTimeout`, which is 60000 ms when unset.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `browser-run quick-action json`

Gets json from a webpage from a provided URL or HTML. Pass `prompt` or `schema` in the body. Control page loading with `gotoOptions` and `waitFor*` options.

```sh
cf browser-run quick-action json [options]
```

- `--cache-ttl` `number` Cache TTL default is 5s. Set to 0 to disable.
- `--browser` `"kitesurf"` Rendering backend. Set to `kitesurf` to use Kitesurf (beta).
- `--action-timeout` `number` The maximum duration allowed for the browser action to complete after the page has loaded (such as taking screenshots, extracting content, or generating PDFs). If this time limit is exceeded, the action stops and returns a timeout error.
- `--add-script-tag` `string` Adds a script element into the page with the desired URL or content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "id"?: string, "type"?: string, "url"?: string}]. ? marks optional keys.
- `--add-style-tag` `string` Adds a `&lt;link rel="stylesheet"&gt;` tag into the page with the desired URL or a `&lt;style type="text/css"&gt;` tag with the content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "url"?: string}]. ? marks optional keys.
- `--allow-request-pattern` `string` Only allow requests that match the provided regex patterns, eg. '/^.\*.(css)'. Reject rules are applied first.
- `--allow-resource-types` `string` Only allow requests that match the provided resource types, eg. 'image' or 'script'. Reject rules are applied first.
- `--authenticate-password` `string` The authenticate.password field
- `--authenticate-username` `string` The authenticate.username field
- `--best-attempt` `boolean` Attempt to proceed when 'awaited' events fail or timeout.
- `--cookies` `string` Check [options](https://pptr.dev/api/puppeteer.page.setcookie). Provide as a JSON array of objects. Shape: \[{"name": string, "value": string, "domain"?: string, "expires"?: number, "httpOnly"?: boolean, ...more}]. ? marks optional keys.
- `--custom-ai` `string` Optional list of custom AI models to use for the request. The models will be tried in the order provided, and in case a model returns an error, the next one will be used as fallback. Provide as a JSON array of objects. Shape: \[{"model": string, "authorization"?: string}]. ? marks optional keys.
- `--emulate-media-type` `string` The emulateMediaType field
- `--goto-options-referer` `string` The gotoOptions.referer field
- `--goto-options-referrer-policy` `string` The gotoOptions.referrerPolicy field
- `--goto-options-timeout` `number` The gotoOptions.timeout field
- `--html` `string` Set the content of the page, eg: `&lt;h1&gt;Hello World!!&lt;/h1&gt;`. Either `html` or `url` must be set. The whole request body must not exceed 32 MiB.
- `--prompt` `string` The prompt field
- `--reject-request-pattern` `string` Block undesired requests that match the provided regex patterns, eg. '/^.\*.(css)'.
- `--reject-resource-types` `string` Block undesired requests that match the provided resource types, eg. 'image' or 'script'.
- `--response-format-json-schema` `string` Schema for the response format. More information here: https://developers.cloudflare.com/workers-ai/json-mode/. Provide as a JSON object. Shape: {"\<key>": unknown}.
- `--response-format-type` `string` The response\_format.type field
- `--set-extra-httpheaders` `string` The setExtraHTTPHeaders field. Provide as a JSON object. Shape: {"\<key>": string}.
- `--set-java-script-enabled` `boolean` The setJavaScriptEnabled field
- `--url` `string` URL to navigate to, eg. `https://example.com`.
- `--user-agent` `string` default: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.0.0 Safari/537.36

  The userAgent field
- `--viewport-device-scale-factor` `number` The viewport.deviceScaleFactor field
- `--viewport-has-touch` `boolean` The viewport.hasTouch field
- `--viewport-height` `number` The viewport.height field
- `--viewport-is-landscape` `boolean` The viewport.isLandscape field
- `--viewport-is-mobile` `boolean` The viewport.isMobile field
- `--viewport-width` `number` The viewport.width field
- `--wait-for-selector-hidden` `boolean` The waitForSelector.hidden field
- `--wait-for-selector-selector` `string` The waitForSelector.selector field
- `--wait-for-selector-timeout` `number` The waitForSelector.timeout field
- `--wait-for-selector-visible` `boolean` The waitForSelector.visible field
- `--wait-for-timeout` `number` Waits for a specified timeout before continuing. Must be less than `actionTimeout`, which is 60000 ms when unset.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `browser-run quick-action links`

Get links from a web page.

```sh
cf browser-run quick-action links [options]
```

- `--cache-ttl` `number` Cache TTL default is 5s. Set to 0 to disable.
- `--browser` `"kitesurf"` Rendering backend. Set to `kitesurf` to use Kitesurf (beta).
- `--action-timeout` `number` The maximum duration allowed for the browser action to complete after the page has loaded (such as taking screenshots, extracting content, or generating PDFs). If this time limit is exceeded, the action stops and returns a timeout error.
- `--add-script-tag` `string` Adds a script element into the page with the desired URL or content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "id"?: string, "type"?: string, "url"?: string}]. ? marks optional keys.
- `--add-style-tag` `string` Adds a `&lt;link rel="stylesheet"&gt;` tag into the page with the desired URL or a `&lt;style type="text/css"&gt;` tag with the content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "url"?: string}]. ? marks optional keys.
- `--allow-request-pattern` `string` Only allow requests that match the provided regex patterns, eg. '/^.\*.(css)'. Reject rules are applied first.
- `--allow-resource-types` `string` Only allow requests that match the provided resource types, eg. 'image' or 'script'. Reject rules are applied first.
- `--authenticate-password` `string` The authenticate.password field
- `--authenticate-username` `string` The authenticate.username field
- `--best-attempt` `boolean` Attempt to proceed when 'awaited' events fail or timeout.
- `--cookies` `string` Check [options](https://pptr.dev/api/puppeteer.page.setcookie). Provide as a JSON array of objects. Shape: \[{"name": string, "value": string, "domain"?: string, "expires"?: number, "httpOnly"?: boolean, ...more}]. ? marks optional keys.
- `--emulate-media-type` `string` The emulateMediaType field
- `--exclude-external-links` `boolean` default: false

  The excludeExternalLinks field
- `--goto-options-referer` `string` The gotoOptions.referer field
- `--goto-options-referrer-policy` `string` The gotoOptions.referrerPolicy field
- `--goto-options-timeout` `number` The gotoOptions.timeout field
- `--html` `string` Set the content of the page, eg: `&lt;h1&gt;Hello World!!&lt;/h1&gt;`. Either `html` or `url` must be set. The whole request body must not exceed 32 MiB.
- `--reject-request-pattern` `string` Block undesired requests that match the provided regex patterns, eg. '/^.\*.(css)'.
- `--reject-resource-types` `string` Block undesired requests that match the provided resource types, eg. 'image' or 'script'.
- `--set-extra-httpheaders` `string` The setExtraHTTPHeaders field. Provide as a JSON object. Shape: {"\<key>": string}.
- `--set-java-script-enabled` `boolean` The setJavaScriptEnabled field
- `--url` `string` URL to navigate to, eg. `https://example.com`.
- `--user-agent` `string` default: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.0.0 Safari/537.36

  The userAgent field
- `--viewport-device-scale-factor` `number` The viewport.deviceScaleFactor field
- `--viewport-has-touch` `boolean` The viewport.hasTouch field
- `--viewport-height` `number` The viewport.height field
- `--viewport-is-landscape` `boolean` The viewport.isLandscape field
- `--viewport-is-mobile` `boolean` The viewport.isMobile field
- `--viewport-width` `number` The viewport.width field
- `--visible-links-only` `boolean` default: false

  The visibleLinksOnly field
- `--wait-for-selector-hidden` `boolean` The waitForSelector.hidden field
- `--wait-for-selector-selector` `string` The waitForSelector.selector field
- `--wait-for-selector-timeout` `number` The waitForSelector.timeout field
- `--wait-for-selector-visible` `boolean` The waitForSelector.visible field
- `--wait-for-timeout` `number` Waits for a specified timeout before continuing. Must be less than `actionTimeout`, which is 60000 ms when unset.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `browser-run quick-action markdown`

Gets markdown of a webpage from provided URL or HTML. Control page loading with `gotoOptions` and `waitFor*` options.

```sh
cf browser-run quick-action markdown [options]
```

- `--cache-ttl` `number` Cache TTL default is 5s. Set to 0 to disable.
- `--browser` `"kitesurf"` Rendering backend. Set to `kitesurf` to use Kitesurf (beta).
- `--action-timeout` `number` The maximum duration allowed for the browser action to complete after the page has loaded (such as taking screenshots, extracting content, or generating PDFs). If this time limit is exceeded, the action stops and returns a timeout error.
- `--add-script-tag` `string` Adds a script element into the page with the desired URL or content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "id"?: string, "type"?: string, "url"?: string}]. ? marks optional keys.
- `--add-style-tag` `string` Adds a `&lt;link rel="stylesheet"&gt;` tag into the page with the desired URL or a `&lt;style type="text/css"&gt;` tag with the content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "url"?: string}]. ? marks optional keys.
- `--allow-request-pattern` `string` Only allow requests that match the provided regex patterns, eg. '/^.\*.(css)'. Reject rules are applied first.
- `--allow-resource-types` `string` Only allow requests that match the provided resource types, eg. 'image' or 'script'. Reject rules are applied first.
- `--authenticate-password` `string` The authenticate.password field
- `--authenticate-username` `string` The authenticate.username field
- `--best-attempt` `boolean` Attempt to proceed when 'awaited' events fail or timeout.
- `--cookies` `string` Check [options](https://pptr.dev/api/puppeteer.page.setcookie). Provide as a JSON array of objects. Shape: \[{"name": string, "value": string, "domain"?: string, "expires"?: number, "httpOnly"?: boolean, ...more}]. ? marks optional keys.
- `--emulate-media-type` `string` The emulateMediaType field
- `--goto-options-referer` `string` The gotoOptions.referer field
- `--goto-options-referrer-policy` `string` The gotoOptions.referrerPolicy field
- `--goto-options-timeout` `number` The gotoOptions.timeout field
- `--html` `string` Set the content of the page, eg: `&lt;h1&gt;Hello World!!&lt;/h1&gt;`. Either `html` or `url` must be set. The whole request body must not exceed 32 MiB.
- `--reject-request-pattern` `string` Block undesired requests that match the provided regex patterns, eg. '/^.\*.(css)'.
- `--reject-resource-types` `string` Block undesired requests that match the provided resource types, eg. 'image' or 'script'.
- `--set-extra-httpheaders` `string` The setExtraHTTPHeaders field. Provide as a JSON object. Shape: {"\<key>": string}.
- `--set-java-script-enabled` `boolean` The setJavaScriptEnabled field
- `--url` `string` URL to navigate to, eg. `https://example.com`.
- `--user-agent` `string` default: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.0.0 Safari/537.36

  The userAgent field
- `--viewport-device-scale-factor` `number` The viewport.deviceScaleFactor field
- `--viewport-has-touch` `boolean` The viewport.hasTouch field
- `--viewport-height` `number` The viewport.height field
- `--viewport-is-landscape` `boolean` The viewport.isLandscape field
- `--viewport-is-mobile` `boolean` The viewport.isMobile field
- `--viewport-width` `number` The viewport.width field
- `--wait-for-selector-hidden` `boolean` The waitForSelector.hidden field
- `--wait-for-selector-selector` `string` The waitForSelector.selector field
- `--wait-for-selector-timeout` `number` The waitForSelector.timeout field
- `--wait-for-selector-visible` `boolean` The waitForSelector.visible field
- `--wait-for-timeout` `number` Waits for a specified timeout before continuing. Must be less than `actionTimeout`, which is 60000 ms when unset.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `browser-run quick-action pdf`

Fetches rendered PDF from provided URL or HTML. Check available options like `gotoOptions` and `waitFor*` to control page load behaviour.

```sh
cf browser-run quick-action pdf [options]
```

- `--cache-ttl` `number` Cache TTL default is 5s. Set to 0 to disable.
- `--browser` `"kitesurf"` Rendering backend. Set to `kitesurf` to use Kitesurf (beta).
- `--action-timeout` `number` The maximum duration allowed for the browser action to complete after the page has loaded (such as taking screenshots, extracting content, or generating PDFs). If this time limit is exceeded, the action stops and returns a timeout error.
- `--add-script-tag` `string` Adds a script element into the page with the desired URL or content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "id"?: string, "type"?: string, "url"?: string}]. ? marks optional keys.
- `--add-style-tag` `string` Adds a `&lt;link rel="stylesheet"&gt;` tag into the page with the desired URL or a `&lt;style type="text/css"&gt;` tag with the content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "url"?: string}]. ? marks optional keys.
- `--allow-request-pattern` `string` Only allow requests that match the provided regex patterns, eg. '/^.\*.(css)'. Reject rules are applied first.
- `--allow-resource-types` `string` Only allow requests that match the provided resource types, eg. 'image' or 'script'. Reject rules are applied first.
- `--authenticate-password` `string` The authenticate.password field
- `--authenticate-username` `string` The authenticate.username field
- `--best-attempt` `boolean` Attempt to proceed when 'awaited' events fail or timeout.
- `--cookies` `string` Check [options](https://pptr.dev/api/puppeteer.page.setcookie). Provide as a JSON array of objects. Shape: \[{"name": string, "value": string, "domain"?: string, "expires"?: number, "httpOnly"?: boolean, ...more}]. ? marks optional keys.
- `--emulate-media-type` `string` The emulateMediaType field
- `--goto-options-referer` `string` The gotoOptions.referer field
- `--goto-options-referrer-policy` `string` The gotoOptions.referrerPolicy field
- `--goto-options-timeout` `number` The gotoOptions.timeout field
- `--html` `string` Set the content of the page, eg: `&lt;h1&gt;Hello World!!&lt;/h1&gt;`. Either `html` or `url` must be set. The whole request body must not exceed 32 MiB.
- `--pdf-options-display-header-footer` `boolean` Whether to show the header and footer.
- `--pdf-options-footer-template` `string` HTML template for the print footer.
- `--pdf-options-format` `"letter" | "legal" | "tabloid" | "ledger" | "a0" | "a1" | "a2" | "a3" | "a4" | "a5" | "a6"` Paper format. Takes priority over width and height if set.
- `--pdf-options-header-template` `string` HTML template for the print header.
- `--pdf-options-height` `string` Sets the height of paper. Can be a number or string with unit. Accepts a JSON scalar or plain string.
- `--pdf-options-landscape` `boolean` Whether to print in landscape orientation.
- `--pdf-options-margin-bottom` `string` The pdfOptions.margin.bottom field. Accepts a JSON scalar or plain string.
- `--pdf-options-margin-left` `string` The pdfOptions.margin.left field. Accepts a JSON scalar or plain string.
- `--pdf-options-margin-right` `string` The pdfOptions.margin.right field. Accepts a JSON scalar or plain string.
- `--pdf-options-margin-top` `string` The pdfOptions.margin.top field. Accepts a JSON scalar or plain string.
- `--pdf-options-omit-background` `boolean` Hides default white background and allows generating pdfs with transparency.
- `--pdf-options-outline` `boolean` Generate document outline.
- `--pdf-options-page-ranges` `string` Paper ranges to print, e.g. '1-5, 8, 11-13'.
- `--pdf-options-prefer-csspage-size` `boolean` Give CSS @page size priority over other size declarations.
- `--pdf-options-print-background` `boolean` Set to true to print background graphics.
- `--pdf-options-scale` `number` Scales the rendering of the web page. Amount must be between 0.1 and 2.
- `--pdf-options-tagged` `boolean` Generate tagged (accessible) PDF.
- `--pdf-options-timeout` `number` Timeout in milliseconds.
- `--pdf-options-width` `string` Sets the width of paper. Can be a number or string with unit. Accepts a JSON scalar or plain string.
- `--reject-request-pattern` `string` Block undesired requests that match the provided regex patterns, eg. '/^.\*.(css)'.
- `--reject-resource-types` `string` Block undesired requests that match the provided resource types, eg. 'image' or 'script'.
- `--set-extra-httpheaders` `string` The setExtraHTTPHeaders field. Provide as a JSON object. Shape: {"\<key>": string}.
- `--set-java-script-enabled` `boolean` The setJavaScriptEnabled field
- `--url` `string` URL to navigate to, eg. `https://example.com`.
- `--user-agent` `string` default: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.0.0 Safari/537.36

  The userAgent field
- `--viewport-device-scale-factor` `number` The viewport.deviceScaleFactor field
- `--viewport-has-touch` `boolean` The viewport.hasTouch field
- `--viewport-height` `number` The viewport.height field
- `--viewport-is-landscape` `boolean` The viewport.isLandscape field
- `--viewport-is-mobile` `boolean` The viewport.isMobile field
- `--viewport-width` `number` The viewport.width field
- `--wait-for-selector-hidden` `boolean` The waitForSelector.hidden field
- `--wait-for-selector-selector` `string` The waitForSelector.selector field
- `--wait-for-selector-timeout` `number` The waitForSelector.timeout field
- `--wait-for-selector-visible` `boolean` The waitForSelector.visible field
- `--wait-for-timeout` `number` Waits for a specified timeout before continuing. Must be less than `actionTimeout`, which is 60000 ms when unset.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--text` `boolean` default: false

  Decode the response body as UTF-8 text instead of writing raw bytes

### `browser-run quick-action scrape`

Get meta attributes like height, width, text and others of selected elements.

```sh
cf browser-run quick-action scrape [options]
```

- `--cache-ttl` `number` Cache TTL default is 5s. Set to 0 to disable.
- `--browser` `"kitesurf"` Rendering backend. Set to `kitesurf` to use Kitesurf (beta).
- `--action-timeout` `number` The maximum duration allowed for the browser action to complete after the page has loaded (such as taking screenshots, extracting content, or generating PDFs). If this time limit is exceeded, the action stops and returns a timeout error.
- `--add-script-tag` `string` Adds a script element into the page with the desired URL or content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "id"?: string, "type"?: string, "url"?: string}]. ? marks optional keys.
- `--add-style-tag` `string` Adds a `&lt;link rel="stylesheet"&gt;` tag into the page with the desired URL or a `&lt;style type="text/css"&gt;` tag with the content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "url"?: string}]. ? marks optional keys.
- `--allow-request-pattern` `string` Only allow requests that match the provided regex patterns, eg. '/^.\*.(css)'. Reject rules are applied first.
- `--allow-resource-types` `string` Only allow requests that match the provided resource types, eg. 'image' or 'script'. Reject rules are applied first.
- `--authenticate-password` `string` The authenticate.password field
- `--authenticate-username` `string` The authenticate.username field
- `--best-attempt` `boolean` Attempt to proceed when 'awaited' events fail or timeout.
- `--cookies` `string` Check [options](https://pptr.dev/api/puppeteer.page.setcookie). Provide as a JSON array of objects. Shape: \[{"name": string, "value": string, "domain"?: string, "expires"?: number, "httpOnly"?: boolean, ...more}]. ? marks optional keys.
- `--elements` `string` required

  The elements field. Provide as a JSON array of objects. Shape: \[{"selector": string}].
- `--emulate-media-type` `string` The emulateMediaType field
- `--goto-options-referer` `string` The gotoOptions.referer field
- `--goto-options-referrer-policy` `string` The gotoOptions.referrerPolicy field
- `--goto-options-timeout` `number` The gotoOptions.timeout field
- `--html` `string` Set the content of the page, eg: `&lt;h1&gt;Hello World!!&lt;/h1&gt;`. Either `html` or `url` must be set. The whole request body must not exceed 32 MiB.
- `--reject-request-pattern` `string` Block undesired requests that match the provided regex patterns, eg. '/^.\*.(css)'.
- `--reject-resource-types` `string` Block undesired requests that match the provided resource types, eg. 'image' or 'script'.
- `--set-extra-httpheaders` `string` The setExtraHTTPHeaders field. Provide as a JSON object. Shape: {"\<key>": string}.
- `--set-java-script-enabled` `boolean` The setJavaScriptEnabled field
- `--url` `string` URL to navigate to, eg. `https://example.com`.
- `--user-agent` `string` default: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.0.0 Safari/537.36

  The userAgent field
- `--viewport-device-scale-factor` `number` The viewport.deviceScaleFactor field
- `--viewport-has-touch` `boolean` The viewport.hasTouch field
- `--viewport-height` `number` The viewport.height field
- `--viewport-is-landscape` `boolean` The viewport.isLandscape field
- `--viewport-is-mobile` `boolean` The viewport.isMobile field
- `--viewport-width` `number` The viewport.width field
- `--wait-for-selector-hidden` `boolean` The waitForSelector.hidden field
- `--wait-for-selector-selector` `string` The waitForSelector.selector field
- `--wait-for-selector-timeout` `number` The waitForSelector.timeout field
- `--wait-for-selector-visible` `boolean` The waitForSelector.visible field
- `--wait-for-timeout` `number` Waits for a specified timeout before continuing. Must be less than `actionTimeout`, which is 60000 ms when unset.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `browser-run quick-action screenshot`

Takes a screenshot of a webpage from provided URL or HTML. Control page loading with `gotoOptions` and `waitFor*` options. Customize screenshots with `viewport`, `fullPage`, `clip` and others.

```sh
cf browser-run quick-action screenshot [options]
```

- `--cache-ttl` `number` Cache TTL default is 5s. Set to 0 to disable.
- `--browser` `"kitesurf"` Rendering backend. Set to `kitesurf` to use Kitesurf (beta).
- `--action-timeout` `number` The maximum duration allowed for the browser action to complete after the page has loaded (such as taking screenshots, extracting content, or generating PDFs). If this time limit is exceeded, the action stops and returns a timeout error.
- `--add-script-tag` `string` Adds a script element into the page with the desired URL or content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "id"?: string, "type"?: string, "url"?: string}]. ? marks optional keys.
- `--add-style-tag` `string` Adds a `&lt;link rel="stylesheet"&gt;` tag into the page with the desired URL or a `&lt;style type="text/css"&gt;` tag with the content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "url"?: string}]. ? marks optional keys.
- `--allow-request-pattern` `string` Only allow requests that match the provided regex patterns, eg. '/^.\*.(css)'. Reject rules are applied first.
- `--allow-resource-types` `string` Only allow requests that match the provided resource types, eg. 'image' or 'script'. Reject rules are applied first.
- `--authenticate-password` `string` The authenticate.password field
- `--authenticate-username` `string` The authenticate.username field
- `--best-attempt` `boolean` Attempt to proceed when 'awaited' events fail or timeout.
- `--cookies` `string` Check [options](https://pptr.dev/api/puppeteer.page.setcookie). Provide as a JSON array of objects. Shape: \[{"name": string, "value": string, "domain"?: string, "expires"?: number, "httpOnly"?: boolean, ...more}]. ? marks optional keys.
- `--emulate-media-type` `string` The emulateMediaType field
- `--goto-options-referer` `string` The gotoOptions.referer field
- `--goto-options-referrer-policy` `string` The gotoOptions.referrerPolicy field
- `--goto-options-timeout` `number` The gotoOptions.timeout field
- `--html` `string` Set the content of the page, eg: `&lt;h1&gt;Hello World!!&lt;/h1&gt;`. Either `html` or `url` must be set. The whole request body must not exceed 32 MiB.
- `--reject-request-pattern` `string` Block undesired requests that match the provided regex patterns, eg. '/^.\*.(css)'.
- `--reject-resource-types` `string` Block undesired requests that match the provided resource types, eg. 'image' or 'script'.
- `--screenshot-options-capture-beyond-viewport` `boolean` The screenshotOptions.captureBeyondViewport field
- `--screenshot-options-clip-height` `number` The screenshotOptions.clip.height field
- `--screenshot-options-clip-scale` `number` The screenshotOptions.clip.scale field
- `--screenshot-options-clip-width` `number` The screenshotOptions.clip.width field
- `--screenshot-options-clip-x` `number` The screenshotOptions.clip.x field
- `--screenshot-options-clip-y` `number` The screenshotOptions.clip.y field
- `--screenshot-options-encoding` `"binary" | "base64"` The screenshotOptions.encoding field
- `--screenshot-options-from-surface` `boolean` The screenshotOptions.fromSurface field
- `--screenshot-options-full-page` `boolean` The screenshotOptions.fullPage field
- `--screenshot-options-omit-background` `boolean` The screenshotOptions.omitBackground field
- `--screenshot-options-optimize-for-speed` `boolean` The screenshotOptions.optimizeForSpeed field
- `--screenshot-options-quality` `number` The screenshotOptions.quality field
- `--screenshot-options-type` `"png" | "jpeg" | "webp"` The screenshotOptions.type field
- `--scroll-page` `boolean` The scrollPage field
- `--selector` `string` The selector field
- `--set-extra-httpheaders` `string` The setExtraHTTPHeaders field. Provide as a JSON object. Shape: {"\<key>": string}.
- `--set-java-script-enabled` `boolean` The setJavaScriptEnabled field
- `--url` `string` URL to navigate to, eg. `https://example.com`.
- `--user-agent` `string` default: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.0.0 Safari/537.36

  The userAgent field
- `--viewport-device-scale-factor` `number` The viewport.deviceScaleFactor field
- `--viewport-has-touch` `boolean` The viewport.hasTouch field
- `--viewport-height` `number` The viewport.height field
- `--viewport-is-landscape` `boolean` The viewport.isLandscape field
- `--viewport-is-mobile` `boolean` The viewport.isMobile field
- `--viewport-width` `number` The viewport.width field
- `--wait-for-selector-hidden` `boolean` The waitForSelector.hidden field
- `--wait-for-selector-selector` `string` The waitForSelector.selector field
- `--wait-for-selector-timeout` `number` The waitForSelector.timeout field
- `--wait-for-selector-visible` `boolean` The waitForSelector.visible field
- `--wait-for-timeout` `number` Waits for a specified timeout before continuing. Must be less than `actionTimeout`, which is 60000 ms when unset.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--text` `boolean` default: false

  Decode the response body as UTF-8 text instead of writing raw bytes

### `browser-run quick-action snapshot`

Capture at least two formats from one prepared page: HTML, screenshot, Markdown, accessibility tree, PDF, links, scrape, or JSON. Defaults to HTML and screenshot. Format-specific options use the same fields as standalone actions. Scrape requires elements. JSON snapshots share one actionTimeout budget across navigation, captures, retries, and AI (default 60 seconds, maximum 120 seconds). Other snapshots retain existing timeout behavior. Formats use a fixed capture order, not array order; a live page may change between captures. Any format failure fails the request.

```sh
cf browser-run quick-action snapshot [options]
```

- `--cache-ttl` `number` Cache TTL default is 5s. Set to 0 to disable.
- `--browser` `"kitesurf"` Rendering backend. Set to `kitesurf` to use Kitesurf (beta).
- `--action-timeout` `number` The maximum duration allowed for the browser action to complete after the page has loaded (such as taking screenshots, extracting content, or generating PDFs). If this time limit is exceeded, the action stops and returns a timeout error.
- `--add-script-tag` `string` Adds a script element into the page with the desired URL or content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "id"?: string, "type"?: string, "url"?: string}]. ? marks optional keys.
- `--add-style-tag` `string` Adds a `&lt;link rel="stylesheet"&gt;` tag into the page with the desired URL or a `&lt;style type="text/css"&gt;` tag with the content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "url"?: string}]. ? marks optional keys.
- `--allow-request-pattern` `string` Only allow requests that match the provided regex patterns, eg. '/^.\*.(css)'. Reject rules are applied first.
- `--allow-resource-types` `string` Only allow requests that match the provided resource types, eg. 'image' or 'script'. Reject rules are applied first.
- `--authenticate-password` `string` The authenticate.password field
- `--authenticate-username` `string` The authenticate.username field
- `--best-attempt` `boolean` Attempt to proceed when 'awaited' events fail or timeout.
- `--cookies` `string` Check [options](https://pptr.dev/api/puppeteer.page.setcookie). Provide as a JSON array of objects. Shape: \[{"name": string, "value": string, "domain"?: string, "expires"?: number, "httpOnly"?: boolean, ...more}]. ? marks optional keys.
- `--custom-ai` `string` Optional list of custom AI models to use for the request. The models will be tried in the order provided, and in case a model returns an error, the next one will be used as fallback. Provide as a JSON array of objects. Shape: \[{"model": string, "authorization"?: string}]. ? marks optional keys.
- `--elements` `string` The elements field. Provide as a JSON array of objects. Shape: \[{"selector": string}].
- `--emulate-media-type` `string` The emulateMediaType field
- `--exclude-external-links` `boolean` default: false

  The excludeExternalLinks field
- `--formats` `string` The formats field
- `--goto-options-referer` `string` The gotoOptions.referer field
- `--goto-options-referrer-policy` `string` The gotoOptions.referrerPolicy field
- `--goto-options-timeout` `number` The gotoOptions.timeout field
- `--html` `string` Set the content of the page, eg: `&lt;h1&gt;Hello World!!&lt;/h1&gt;`. Either `html` or `url` must be set. The whole request body must not exceed 32 MiB.
- `--interesting-only` `boolean` The interestingOnly field
- `--pdf-options-display-header-footer` `boolean` Whether to show the header and footer.
- `--pdf-options-footer-template` `string` HTML template for the print footer.
- `--pdf-options-format` `"letter" | "legal" | "tabloid" | "ledger" | "a0" | "a1" | "a2" | "a3" | "a4" | "a5" | "a6"` Paper format. Takes priority over width and height if set.
- `--pdf-options-header-template` `string` HTML template for the print header.
- `--pdf-options-height` `string` Sets the height of paper. Can be a number or string with unit. Accepts a JSON scalar or plain string.
- `--pdf-options-landscape` `boolean` Whether to print in landscape orientation.
- `--pdf-options-margin-bottom` `string` The pdfOptions.margin.bottom field. Accepts a JSON scalar or plain string.
- `--pdf-options-margin-left` `string` The pdfOptions.margin.left field. Accepts a JSON scalar or plain string.
- `--pdf-options-margin-right` `string` The pdfOptions.margin.right field. Accepts a JSON scalar or plain string.
- `--pdf-options-margin-top` `string` The pdfOptions.margin.top field. Accepts a JSON scalar or plain string.
- `--pdf-options-omit-background` `boolean` Hides default white background and allows generating pdfs with transparency.
- `--pdf-options-outline` `boolean` Generate document outline.
- `--pdf-options-page-ranges` `string` Paper ranges to print, e.g. '1-5, 8, 11-13'.
- `--pdf-options-prefer-csspage-size` `boolean` Give CSS @page size priority over other size declarations.
- `--pdf-options-print-background` `boolean` Set to true to print background graphics.
- `--pdf-options-scale` `number` Scales the rendering of the web page. Amount must be between 0.1 and 2.
- `--pdf-options-tagged` `boolean` Generate tagged (accessible) PDF.
- `--pdf-options-timeout` `number` Timeout in milliseconds.
- `--pdf-options-width` `string` Sets the width of paper. Can be a number or string with unit. Accepts a JSON scalar or plain string.
- `--prompt` `string` The prompt field
- `--reject-request-pattern` `string` Block undesired requests that match the provided regex patterns, eg. '/^.\*.(css)'.
- `--reject-resource-types` `string` Block undesired requests that match the provided resource types, eg. 'image' or 'script'.
- `--response-format-json-schema` `string` Schema for the response format. More information here: https://developers.cloudflare.com/workers-ai/json-mode/. Provide as a JSON object. Shape: {"\<key>": unknown}.
- `--response-format-type` `string` The response\_format.type field
- `--root` `string` The root field
- `--screenshot-options-capture-beyond-viewport` `boolean` The screenshotOptions.captureBeyondViewport field
- `--screenshot-options-clip-height` `number` The screenshotOptions.clip.height field
- `--screenshot-options-clip-scale` `number` The screenshotOptions.clip.scale field
- `--screenshot-options-clip-width` `number` The screenshotOptions.clip.width field
- `--screenshot-options-clip-x` `number` The screenshotOptions.clip.x field
- `--screenshot-options-clip-y` `number` The screenshotOptions.clip.y field
- `--screenshot-options-from-surface` `boolean` The screenshotOptions.fromSurface field
- `--screenshot-options-full-page` `boolean` The screenshotOptions.fullPage field
- `--screenshot-options-omit-background` `boolean` The screenshotOptions.omitBackground field
- `--screenshot-options-optimize-for-speed` `boolean` The screenshotOptions.optimizeForSpeed field
- `--screenshot-options-quality` `number` The screenshotOptions.quality field
- `--screenshot-options-type` `"png" | "jpeg" | "webp"` The screenshotOptions.type field
- `--scroll-page` `boolean` The scrollPage field
- `--selector` `string` The selector field
- `--set-extra-httpheaders` `string` The setExtraHTTPHeaders field. Provide as a JSON object. Shape: {"\<key>": string}.
- `--set-java-script-enabled` `boolean` The setJavaScriptEnabled field
- `--url` `string` URL to navigate to, eg. `https://example.com`.
- `--user-agent` `string` default: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.0.0 Safari/537.36

  The userAgent field
- `--viewport-device-scale-factor` `number` The viewport.deviceScaleFactor field
- `--viewport-has-touch` `boolean` The viewport.hasTouch field
- `--viewport-height` `number` The viewport.height field
- `--viewport-is-landscape` `boolean` The viewport.isLandscape field
- `--viewport-is-mobile` `boolean` The viewport.isMobile field
- `--viewport-width` `number` The viewport.width field
- `--visible-links-only` `boolean` default: false

  The visibleLinksOnly field
- `--wait-for-selector-hidden` `boolean` The waitForSelector.hidden field
- `--wait-for-selector-selector` `string` The waitForSelector.selector field
- `--wait-for-selector-timeout` `number` The waitForSelector.timeout field
- `--wait-for-selector-visible` `boolean` The waitForSelector.visible field
- `--wait-for-timeout` `number` Waits for a specified timeout before continuing. Must be less than `actionTimeout`, which is 60000 ms when unset.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

## `browser-run crawl`

Start, inspect, and cancel asynchronous [crawl jobs](https://developers.cloudflare.com/browser-run/quick-actions/crawl-endpoint/).

### `browser-run crawl create`

Starts a crawl job for the provided URL and its children. Check available options like `gotoOptions` and `waitFor*` to control page load behaviour.

```sh
cf browser-run crawl create [options]
```

- `--cache-ttl` `number` Cache TTL default is 5s. Set to 0 to disable.
- `--action-timeout` `number` The maximum duration allowed for the browser action to complete after the page has loaded (such as taking screenshots, extracting content, or generating PDFs). If this time limit is exceeded, the action stops and returns a timeout error.
- `--add-script-tag` `string` Adds a script element into the page with the desired URL or content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "id"?: string, "type"?: string, "url"?: string}]. ? marks optional keys.
- `--add-style-tag` `string` Adds a `&lt;link rel="stylesheet"&gt;` tag into the page with the desired URL or a `&lt;style type="text/css"&gt;` tag with the content. Provide as a JSON array of objects. Shape: \[{"content"?: string, "url"?: string}]. ? marks optional keys.
- `--allow-request-pattern` `string` Only allow requests that match the provided regex patterns, eg. '/^.\*.(css)'. Reject rules are applied first.
- `--allow-resource-types` `string` Only allow requests that match the provided resource types, eg. 'image' or 'script'. Reject rules are applied first.
- `--authenticate-password` `string` The authenticate.password field
- `--authenticate-username` `string` The authenticate.username field
- `--best-attempt` `boolean` Attempt to proceed when 'awaited' events fail or timeout.
- `--browser` `"kitesurf"` Rendering backend for this crawl. Set to `kitesurf` to render pages with Kitesurf (beta). Only valid when `render` is `true`.
- `--content-use` `"reference" | "full"` Intended content use level to respect the `use` Content-Signal directive in robots.txt. Levels (least to most permissive): 'reference', 'full'. A URL is disallowed when the publisher's declared `use` level is lower than this intent. Learn more: https://contentsignals.org/. Default: 'full'.
- `--cookies` `string` Check [options](https://pptr.dev/api/puppeteer.page.setcookie). Provide as a JSON array of objects. Shape: \[{"name": string, "value": string, "domain"?: string, "expires"?: number, "httpOnly"?: boolean, ...more}]. ? marks optional keys.
- `--crawl-purposes` `string` List of crawl purposes to respect Content-Signal directives in robots.txt. Allowed values: 'search', 'ai-input', 'ai-train'. Learn more: https://contentsignals.org/. Default: \['search', 'ai-input', 'ai-train'].
- `--depth` `number` Maximum number of levels deep the crawler will traverse from the starting URL.
- `--emulate-media-type` `string` The emulateMediaType field
- `--formats` `string` Formats to return. Default is `html`.
- `--goto-options-referer` `string` The gotoOptions.referer field
- `--goto-options-referrer-policy` `string` The gotoOptions.referrerPolicy field
- `--goto-options-timeout` `number` The gotoOptions.timeout field
- `--json-options-custom-ai` `string` Optional list of custom AI models to use for the request. The models will be tried in the order provided, and in case a model returns an error, the next one will be used as fallback. Provide as a JSON array of objects. Shape: \[{"model": string, "authorization"?: string}]. ? marks optional keys.
- `--json-options-prompt` `string` The jsonOptions.prompt field
- `--json-options-response-format-json-schema` `string` Schema for the response format. More information here: https://developers.cloudflare.com/workers-ai/json-mode/. Provide as a JSON object. Shape: {"\<key>": unknown}.
- `--json-options-response-format-type` `string` The jsonOptions.response\_format.type field
- `--limit` `number` Maximum number of URLs to crawl.
- `--max-age` `number` Maximum age of a resource that can be returned from cache in seconds. Default is 1 day.
- `--modified-since` `number` Unix timestamp (seconds since epoch) indicating to only crawl pages that were modified since this time. For sitemap URLs with a lastmod field, this is compared directly. For other URLs, the crawler will use If-Modified-Since header when fetching. URLs without modification information (no lastmod in sitemap and no Last-Modified header support) will be crawled. Note: This works in conjunction with maxAge - both filters must pass for a cached resource to be used. Must be within the last year and not in the future.
- `--options-exclude-patterns` `string` Exclude links matching the provided wildcard patterns in the crawl job. Example: ' https://example.com/privacy/\*\*'.
- `--options-include-external-links` `boolean` Include external links in the crawl job. If set to true, includeSubdomains is ignored.
- `--options-include-patterns` `string` Include only links matching the provided wildcard patterns in the crawl job. Include patterns are evaluated before exclude patterns. URLs that match any of the specified include patterns will be included in the crawl job. Example: ' https://example.com/blog/\*\*'.
- `--options-include-subdomains` `boolean` Include links to subdomains in the crawl job. This option is ignored if includeExternalLinks is true.
- `--reject-request-pattern` `string` Block undesired requests that match the provided regex patterns, eg. '/^.\*.(css)'.
- `--reject-resource-types` `string` Block undesired requests that match the provided resource types, eg. 'image' or 'script'.
- `--render` `boolean` Whether to render the page or fetch static content. True by default.
- `--set-extra-httpheaders` `string` The setExtraHTTPHeaders field. Provide as a JSON object. Shape: {"\<key>": string}.
- `--set-java-script-enabled` `boolean` The setJavaScriptEnabled field
- `--source` `"sitemaps" | "links" | "all"` Source of links to crawl. 'sitemaps' - only crawl URLs from sitemaps, 'links' - only crawl URLs scraped from pages, 'all' - crawl both sitemap and scraped links (default).
- `--url` `string` URL to navigate to, eg. `https://example.com`.
- `--viewport-device-scale-factor` `number` The viewport.deviceScaleFactor field
- `--viewport-has-touch` `boolean` The viewport.hasTouch field
- `--viewport-height` `number` The viewport.height field
- `--viewport-is-landscape` `boolean` The viewport.isLandscape field
- `--viewport-is-mobile` `boolean` The viewport.isMobile field
- `--viewport-width` `number` The viewport.width field
- `--wait-for-selector-hidden` `boolean` The waitForSelector.hidden field
- `--wait-for-selector-selector` `string` The waitForSelector.selector field
- `--wait-for-selector-timeout` `number` The waitForSelector.timeout field
- `--wait-for-selector-visible` `boolean` The waitForSelector.visible field
- `--wait-for-timeout` `number` Waits for a specified timeout before continuing. Must be less than `actionTimeout`, which is 60000 ms when unset.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)

### `browser-run crawl delete`

Cancels an ongoing crawl job by setting its status to cancelled and stopping all queued URLs.

```sh
cf browser-run crawl delete <job-id>
```

- `<JOB-ID>` `string` required

  The ID of the crawl job to cancel.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--force` `boolean` default: false

  Skip confirmation (useful in scripts and CI)

### `browser-run crawl get`

Returns the result of a crawl job.

```sh
cf browser-run crawl get <job-id> [options]
```

- `<JOB-ID>` `string` required

  Crawl job ID.
- `--cache-ttl` `number` Cache TTL default is 5s. Set to 0 to disable.
- `--status` `"queued" | "errored" | "completed" | "disallowed" | "skipped" | "cancelled"` Filter by URL status.
- `--cursor` `number` Cursor for pagination.
- `--limit` `number` Limit for pagination.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `browser-run script`

Run [custom Playwright, Puppeteer, or CDP scripts](https://developers.cloudflare.com/browser-run/script/) in a new or existing browser session.

### `browser-run script create`

Acquires a browser session and runs the provided code in it. The session stays open for reuse; close it with `DELETE /devtools/browser/:sessionId` or `browser.close()`, otherwise it ends at the idle timeout.

```sh
cf browser-run script create [options]
```

- `--keep-alive` `number` Keep-alive time in milliseconds
- `--lab` `boolean` Use experimental browser.
- `--recording` `boolean` Record the browser session. Retrieve it with `GET /recording/:session_id`.
- `--browser` `"kitesurf"` Rendering backend for this script. Set to `kitesurf` to run it on Kitesurf (beta), which supports CDP only and rejects `keep_alive`, `lab` and `recording`.
- `--code` `string` required

  A sync or async function expression, not a function body. Its return value is the result, and a returned promise is awaited first. Puppeteer passes { page, browser, request }, Playwright passes { page, context, browser, request }, and CDP passes { send, on, off, sessionId, targetId, request }.
- `--library` `"playwright" | "puppeteer"` Library the script runs with. Defaults to raw CDP when omitted.
- `--timeout` `number` default: 60000

  Maximum script run time in milliseconds.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--text` `boolean` default: false

  Decode the response body as UTF-8 text instead of writing raw bytes

### `browser-run script execute`

Runs the provided code in an existing browser session. The session stays open; close it with `DELETE /devtools/browser/:sessionId` or `browser.close()`, otherwise it ends at the idle timeout.

```sh
cf browser-run script execute <session-id> [options]
```

- `<SESSION-ID>` `string` required

  Browser session ID
- `--code` `string` required

  A sync or async function expression, not a function body. Its return value is the result, and a returned promise is awaited first. Puppeteer passes { page, browser, request }, Playwright passes { page, context, browser, request }, and CDP passes { send, on, off, sessionId, targetId, request }.
- `--library` `"playwright" | "puppeteer"` Library the script runs with. Defaults to raw CDP when omitted.
- `--target-id` `string` Page target the script attaches to. Defaults to the session's first page.
- `--timeout` `number` default: 60000

  Maximum script run time in milliseconds.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing
- `--body` `string` Raw JSON request body (bypasses individual flags)
- `--text` `boolean` default: false

  Decode the response body as UTF-8 text instead of writing raw bytes

## `browser-run recording`

Retrieve [session recordings](https://developers.cloudflare.com/browser-run/features/session-recording/) and captured network activity.

### `browser-run recording get`

Returns the recording data for a given session as a dictionary of events per targetId.

```sh
cf browser-run recording get <session-id>
```

- `<SESSION-ID>` `string` required

  Session ID.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

### `browser-run recording network get`

Returns network recording events for the requested target ID. Use ?format=har for a HAR JSON document.

```sh
cf browser-run recording network get <session-id> [options]
```

- `<SESSION-ID>` `string` required

  Session ID.
- `--format` `string` Set to `har` to return a HAR JSON document.
- `--target` `string` required

  Target ID to include in the response.
- `--dry-run` `boolean` default: false

  Validate and show what would happen without executing

## `browser create`

Create a new Browser Run session

npmyarnpnpm

```
npx wrangler browser create
```

```
yarn wrangler browser create
```

```
pnpm wrangler browser create
```

- `--lab` `boolean` default: false

  Enable lab browser session with experimental Chrome features (e.g., WebMCP)
- `--keep-alive` `number` alias: --k

  Keep-alive duration in seconds (60-600)
- `--json` `boolean` default: false

  Return session info as JSON
- `--open` `boolean` Open DevTools in browser (default: true in interactive mode)

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `browser close`

Close a Browser Run session

npmyarnpnpm

```
npx wrangler browser close <SESSIONID>
```

```
yarn wrangler browser close <SESSIONID>
```

```
pnpm wrangler browser close <SESSIONID>
```

- `<SESSIONID>` `string` required

  The session ID to close
- `--json` `boolean` default: false

  Return result as JSON

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `browser list`

List active Browser Run sessions

npmyarnpnpm

```
npx wrangler browser list
```

```
yarn wrangler browser list
```

```
pnpm wrangler browser list
```

- `--json` `boolean` default: false

  Return output as JSON

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

## `browser view`

View a live browser session

npmyarnpnpm

```
npx wrangler browser view [SESSIONID]
```

```
yarn wrangler browser view [SESSIONID]
```

```
pnpm wrangler browser view [SESSIONID]
```

- `[SESSIONID]` `string` The session ID to inspect (optional if only one session exists)
- `--target` `string` Target selector (matches id exactly, or url/title by substring)
- `--json` `boolean` default: false

  Return live browser session URL(s) as JSON
- `--open` `boolean` Open in browser (default: true in interactive mode)

<details>

<summary>

Global flags

</summary>

- <code>--v</code><code>boolean</code> alias: --version

  Show version number
- <code>--cwd</code><code>string</code>Run as if Wrangler was started in the specified directory instead of the current working directory
- <code>--config</code><code>string</code> alias: --c

  Path to Wrangler configuration file
- <code>--env</code><code>string</code> alias: --e

  Environment to use for operations, and for selecting .env and .dev.vars files
- <code>--env-file</code><code>string</code>Path to an .env file to load - can be specified multiple times - values from earlier files are overridden by values in later files
- <code>--install-skills</code><code>boolean</code> default: false

  Install Cloudflare skills for detected AI coding agents before running the command
- <code>--profile</code><code>string</code>Use a specific auth profile

</details>

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/browser-run/reference/cli-commands/#page","headline":"CLI commands","description":"Manage Browser Run sessions and run browser operations from the command line using the Cloudflare CLI (cf) or Wrangler.","url":"https://developers.cloudflare.com/browser-run/reference/cli-commands/","inLanguage":"en","image":"https://developers.cloudflare.com/browser-run/reference/cli-commands/og.png?v=a948bc21250a5376","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
