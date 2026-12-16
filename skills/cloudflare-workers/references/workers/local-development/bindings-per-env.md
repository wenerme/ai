---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Supported bindings per development mode
title: Supported bindings per development mode
image: https://developers.cloudflare.com/workers/local-development/bindings-per-env/og.png?v=2340d9abe6ad6ebf
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Supported bindings per development mode

## Local development

**Local support**: During local development, your Worker code runs locally. Bindings use local resources by default where they support them. You can use local bindings in [`wrangler dev`](https://developers.cloudflare.com/workers/wrangler/commands/general/#dev) and the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).

**Remote binding connections**: Allows you to connect to remote resources on a [per-binding basis](https://developers.cloudflare.com/workers/local-development/#remote-bindings). This is supported in [`wrangler dev`](https://developers.cloudflare.com/workers/wrangler/commands/general/#dev) and the [Cloudflare Vite plugin](https://developers.cloudflare.com/workers/vite-plugin/).

| Binding | Local support | Remote binding connections |
| --- | --- | --- |
| **AI** | ❌ | ✅ |
| **Assets** | ✅ | ❌ |
| **Analytics Engine** | ✅ | ✅ |
| **Browser Run** | ✅ <sup>[1](#user-content-fn-1)</sup> | ✅ |
| **D1** | ✅ | ✅ |
| **Durable Objects** | ✅ | ❌ <sup>[2](#user-content-fn-2)</sup> |
| **Containers** | ✅ | ❌ |
| **Email Bindings** | ✅ <sup>[3](#user-content-fn-3)</sup> | ✅ |
| **Federated credentials** | ❌ <sup>[4](#user-content-fn-8)</sup> | Version-dependent <sup>[4](#user-content-fn-8)</sup> |
| **Flagship** | ✅ | ✅ |
| **Hyperdrive** | ✅ <sup>[5](#user-content-fn-5)</sup> | ✅ |
| **Images** | ✅ <sup>[6](#user-content-fn-4)</sup> | ✅ |
| **KV** | ✅ | ✅ |
| **Media Transformations** | ❌ | ✅ |
| **mTLS** | ❌ | ✅ |
| **OIDC tokens** | ❌ <sup>[4](#user-content-fn-8)</sup> | Version-dependent <sup>[4](#user-content-fn-8)</sup> |
| **Queues** | ✅ | ❌ <sup>[7](#user-content-fn-6)</sup> |
| **R2** | ✅ | ✅ |
| **Rate Limiting** | ✅ | ❌ |
| **Service Bindings (multiple Workers)** | ✅ | ✅ |
| **Stream** | ✅ <sup>[8](#user-content-fn-7)</sup> | ✅ |
| **Vectorize** | ❌ | ✅ |
| **Workflows** | ✅ | ❌ <sup>[2](#user-content-fn-2)</sup> |

For automated tests that need to run offline without Cloudflare credentials, refer to [Offline and local binding support](https://developers.cloudflare.com/workers/testing/vitest-integration/#offline-and-local-binding-support).

## Remote development

During remote development, all of your Worker code is uploaded and executed on Cloudflare's infrastructure, and bindings always connect to remote resources. **We recommend using local development with remote binding connections instead** for faster iteration and debugging.

Supported only in [`wrangler dev --remote`](https://developers.cloudflare.com/workers/wrangler/commands/general/#dev) - there is **no Vite plugin equivalent**.

| Binding | Remote development |
| --- | --- |
| **AI** | ✅ |
| **Assets** | ✅ |
| **Analytics Engine** | ✅ |
| **Browser Run** | ✅ |
| **D1** | ✅ |
| **Durable Objects** | ✅ |
| **Containers** | ❌ |
| **Email Bindings** | ✅ |
| **Federated credentials** | ❌ |
| **Flagship** | ✅ |
| **Hyperdrive** | ✅ |
| **Images** | ✅ |
| **KV** | ✅ |
| **Media Transformations** | ✅ |
| **mTLS** | ✅ |
| **OIDC tokens** | ❌ |
| **Queues** | ❌ |
| **R2** | ✅ |
| **Rate Limiting** | ✅ |
| **Service Bindings (multiple Workers)** | ✅ |
| **Stream** | ✅ |
| **Vectorize** | ✅ |
| **Workflows** | ❌ |

## Footnotes

1. Local development runs Puppeteer, Playwright, Chrome DevTools Protocol (CDP), and `.quickAction()` calls against local Chrome with [limited feature support](https://developers.cloudflare.com/browser-run/faq/#does-local-development-support-all-browser-run-features). Wrangler downloads Chrome on first use if it is not already cached. Set `remote: true` to use Cloudflare's managed Browser Run service. [↩](#user-content-fnref-1)
2. Refer to [Using remote resources with Durable Objects and Workflows](https://developers.cloudflare.com/workers/local-development/#using-remote-resources-with-durable-objects-and-workflows) for recommended workarounds. [↩](#user-content-fnref-2) [↩<sup>2</sup>](#user-content-fnref-2-2)
3. Local simulation logs outgoing emails and saves message content and attachments to local files without delivering them. Refer to [Test email sending locally](https://developers.cloudflare.com/email-service/observability/local-development/sending/). [↩](#user-content-fnref-3)
4. [Federated credentials](https://developers.cloudflare.com/workers/configuration/federated-credentials/) and [OIDC tokens](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-tokens/) have no local signer. Wrangler 4.173.1 and the Cloudflare Vite plugin 2.0.3 do not support remote connections for these bindings. Full remote development ( `wrangler dev --remote`) is separate and does not provide a deployed Worker identity. Refer to [Local development and testing](https://developers.cloudflare.com/workers/configuration/federated-credentials/oidc-identity/#local-development-and-testing) for offline tests and Previews. [↩](#user-content-fnref-8) [↩<sup>2</sup>](#user-content-fnref-8-2) [↩<sup>3</sup>](#user-content-fnref-8-3) [↩<sup>4</sup>](#user-content-fnref-8-4)
5. Set `localConnectionString` to connect directly to a database without Hyperdrive. Set `remote: true` to use your deployed configuration. Refer to [Hyperdrive local development](https://developers.cloudflare.com/hyperdrive/configuration/local-development/). [↩](#user-content-fnref-5)
6. Local simulation supports [image metadata and a subset of transformations](https://developers.cloudflare.com/images/optimization/binding/#interact-with-your-images-binding-locally). Set `remote: true` for the full Images API. [↩](#user-content-fnref-4)
7. `remote: true` does not make Queue producer bindings send to deployed queues in local development. Messages stay in the [local Queues environment](https://developers.cloudflare.com/queues/configuration/local-development/). [↩](#user-content-fnref-6)
8. Local simulation stores videos without transcoding them and does not support `createDirectUpload()`. Refer to [Stream binding local development](https://developers.cloudflare.com/stream/manage-video-library/bindings/#local-development) for other limitations. [↩](#user-content-fnref-7)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"WebPage","@id":"https://developers.cloudflare.com/workers/local-development/bindings-per-env/#page","headline":"Supported bindings per development mode","description":"Supported bindings per development mode","url":"https://developers.cloudflare.com/workers/local-development/bindings-per-env/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/local-development/bindings-per-env/og.png?v=2340d9abe6ad6ebf","dateModified":"2026-11-28","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
