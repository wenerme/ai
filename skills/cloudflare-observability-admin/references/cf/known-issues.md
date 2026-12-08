---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Find workarounds for passing local file contents and uploads to Cloudflare CLI commands.
title: Known issues
image: https://developers.cloudflare.com/cf/known-issues/og.png?v=aa146c70e2e93ea7
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cf/llms.txt
> Use this file to discover all available pages before exploring further.

# Known issues

## Commands that used `@file` to read local files

During the beta, some Cloudflare CLI arguments accepted `@filename` as shorthand for reading a local file. A leading `@` can also occur in literal values, including Workers AI model names. Cloudflare removed the shorthand to avoid interpreting those values as file paths.

### Text and JSON arguments

In Bash, use `"$(< ./filename)"` to pass the contents of a file as one argument. In this example, `--certificates` receives the PEM contents.

```bash
cf ssl mtls-certificates create --ca true --certificates="$(< ./cert.pem)"
```

The same syntax works for JSON flags such as `--body` and `--filters`.

```bash
cf observability tail --worker my-worker --filters "$(< ./filters.json)"
```

In a POSIX shell, use `"$(cat ./filename)"` to read the file. Both forms remove trailing newlines. Expanded values become command-line arguments and can be visible to other processes with permission to inspect them.

On `cf workflows instances create`, `--params` sends a string, even when the value is valid JSON. To send a JSON object, pass it under `params` in `--body`.

```sh
cf workflows instances create my-workflow --body '{"params":{"key":"value"}}'
```

### Binary file uploads

Pass plain paths to binary multipart fields. To upload multiple files, pass their paths to `--files`.

```sh
cf ai to-markdown --files ./first.html ./second.pdf
```

A leading `@` in a path is part of the filename. If a command exposes `--file`, use it to send the primary payload directly from disk.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cf/known-issues/#page","headline":"Known issues","description":"Find workarounds for passing local file contents and uploads to Cloudflare CLI commands.","url":"https://developers.cloudflare.com/cf/known-issues/","inLanguage":"en","image":"https://developers.cloudflare.com/cf/known-issues/og.png?v=aa146c70e2e93ea7","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
