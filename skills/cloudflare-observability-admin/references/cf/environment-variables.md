---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Reference the environment variables that control Cloudflare CLI authentication, targeting, output, and telemetry.
title: Environment variables
image: https://developers.cloudflare.com/cf/environment-variables/og.png?v=c831fa19535da6e6
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cf/llms.txt
> Use this file to discover all available pages before exploring further.

# Environment variables

Set these variables in the environment that runs `cf`. They configure the CLI, not the environment variables or secrets available to a deployed Worker. If a variable is unset, `cf` uses the behavior in the Default column.

## Supported variables

The following variables control `cf` behavior:

| Variable | Default | Effect |
| --- | --- | --- |
| `CF_FORCE_OSC_PROGRESS` | Unset; only recognized terminals show progress outside the terminal buffer. | Set to `1` to enable terminal progress in an unrecognized compatible terminal. Requires a terminal on standard error. |
| `CF_NO_OSC_PROGRESS` | Unset; supported terminals show progress. | Set to `1` to turn off progress in the terminal tab title or taskbar. |
| `CF_QUIET` | Unset; interactive progress is shown. | Set to `1` to suppress animated API progress and terminal progress. It does not suppress command results. |
| `CF_SEND_TELEMETRY` | Unset; a saved preference or the default applies. | Set to `true` or `1` to enable anonymous CLI usage telemetry, or `false` or `0` to disable it. Takes precedence over `WRANGLER_SEND_METRICS`, but not `DO_NOT_TRACK`. |
| `CI` | Unset; `cf` also detects CI providers and the absence of a terminal. | Set to `true` in CI to avoid interactive prompts. Prompts use defaults or fail when an answer is required. |
| `CLOUDFLARE_ACCESS_CLIENT_ID` | Unset; no Access service-token client ID is supplied. | Identifies the service token used to connect to Access-protected Workers. Set it with `CLOUDFLARE_ACCESS_CLIENT_SECRET`. |
| `CLOUDFLARE_ACCESS_CLIENT_SECRET` | Unset; no Access service-token secret is supplied. | Supplies the secret for the Access service token. Set it with `CLOUDFLARE_ACCESS_CLIENT_ID`. |
| `CLOUDFLARE_ACCOUNT_ID` | Unset; `cf` uses project configuration or an accessible account. | Selects the account for account-scoped commands and overrides `accountId` in `cloudflare.config.ts`. For Build Output deploys (`cf deploy`, `cf previews deploy`, `cf workers versions create`, `cf workers triggers deploy`), setting a value that differs from the `accountId` recorded in Build Output fails with an error. |
| `CLOUDFLARE_API_BASE_URL` | The Cloudflare API endpoint for the selected compliance region. | Overrides the API endpoint. Only point it at an endpoint you trust because API requests carry credentials. |
| `CLOUDFLARE_API_HEADERS` | Unset; no custom headers are added. | A JSON object of [custom HTTP headers](#custom-api-headers) for Cloudflare API requests. Configured values override existing request headers. |
| `CLOUDFLARE_API_TOKEN` | Unset; `cf` uses the selected OAuth profile. | Authenticates API commands with this token instead of a saved profile. Use it for CI and other automation. |
| `CLOUDFLARE_AUTH_PROFILE` | Unset; `cf` uses the profile bound to the directory, or the default profile. | Selects a [named profile](https://developers.cloudflare.com/cf/get-started/#use-named-profiles). `--profile` takes precedence. `cf dev --profile` sets it for the development server. |
| `CLOUDFLARE_COMPLIANCE_REGION` | `public`, unless set in `cloudflare.config.ts`. | Selects the API compliance region (`public`, `fedramp_high`, or `fedramp-high`) and overrides `complianceRegion` in `cloudflare.config.ts`. For Build Output deploys, setting a value that differs from the `complianceRegion` recorded in Build Output fails with an error. |
| `CLOUDFLARE_DEPENDENCIES_INSTRUMENTATION` | Unset; deployments include npm package dependency metadata. | Set to `false` to omit npm package dependency metadata from Worker deployments and version uploads. |
| `CLOUDFLARE_DEV_REGISTRY_PATH` | The `dev-registry/v5` directory in the `cf` configuration directory. | Sets the local development registry that lets Workers running locally in separate processes call each other. Set the same value for `cf`, Wrangler, and Vite processes that need to share it. |
| `CLOUDFLARE_ZONE_ID` | Unset; zone-scoped commands need a zone. | Supplies a default zone ID or domain name. The `--zone` or `-z` option takes precedence. |
| `DEBUG` | Unset; normal diagnostics are shown. | Set to a nonempty value to show additional diagnostics, including error stack traces and delegated command details. |
| `DO_NOT_TRACK` | Unset; telemetry follows the other settings. | Set to `1` to disable CLI telemetry, even if `CF_SEND_TELEMETRY` enables it. |
| `FORCE_COLOR` | Unset; color is used when standard output is a terminal. | Set to a value other than `0` to enable styled output without a terminal. `NO_COLOR` takes precedence. |
| `NO_COLOR` | Unset; color is used when standard output is a terminal. | Set to any value to disable styled output and animated API progress. |
| `TUNNEL_MANAGEMENT_TOKEN` | Unset; `cf tunnels tail` requests a token for the specified tunnel ID. | Supplies an existing management token to `cf tunnels tail`. Do not pass a tunnel ID when this is set. |
| `WRANGLER_LOG_SANITIZE` | `true`. | Omits sensitive deployment debug sections by default. Set to `false` with `DEBUG` enabled to include headers, request options, query strings, and request/response bodies. Header values outside the diagnostic allowlist remain redacted, regardless of this setting. |
| `WRANGLER_SEND_METRICS` | Unset; `cf` uses its saved telemetry preference or enables telemetry. | Sets CLI telemetry when `CF_SEND_TELEMETRY` is not set. Accepts `true`, `false`, `1`, or `0`. |

`cf` loads only selected authentication and context variables from project `.env` files. Other variables in this table must be set in the process environment. For the supported file variables, precedence, and security guidance, refer to [Load credentials from a .env file](https://developers.cloudflare.com/cf/get-started/#load-credentials-from-a-env-file).

For more on API tokens and account selection, refer to [Install and sign in](https://developers.cloudflare.com/cf/get-started/). For telemetry settings in CI, refer to [Use cf in CI](https://developers.cloudflare.com/cf/ci/#turn-off-telemetry).

## Custom API headers

Set `CLOUDFLARE_API_HEADERS` to a JSON object of HTTP header names and string values. For example, to send `X-Custom-Header: value` with Cloudflare API requests, set this variable in your shell or CI environment:

```sh
export CLOUDFLARE_API_HEADERS='{"X-Custom-Header":"value"}'
```

In PowerShell, use:

```powershell
$env:CLOUDFLARE_API_HEADERS = '{"X-Custom-Header":"value"}'
```

Then run your Wrangler or `cf` command. These headers apply to Cloudflare API requests. They do not apply to local emulation or OAuth requests.

Configured values override existing request headers, including authentication headers. Header names are case-insensitive. The following headers are protected and cannot be set through this variable: `Host`, `Content-Type`, `Content-Encoding`, `Content-Length`, `Connection`, `Transfer-Encoding`, `Upgrade`, `TE`, and `Trailer`.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cf/environment-variables/#page","headline":"Environment variables","description":"Reference the environment variables that control Cloudflare CLI authentication, targeting, output, and telemetry.","url":"https://developers.cloudflare.com/cf/environment-variables/","inLanguage":"en","image":"https://developers.cloudflare.com/cf/environment-variables/og.png?v=c831fa19535da6e6","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
