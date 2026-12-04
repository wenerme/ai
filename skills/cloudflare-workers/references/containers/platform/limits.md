---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Available Container instance types and limits for memory, vCPU, disk, image storage, and snapshots.
title: Limits and Instance Types
image: https://developers.cloudflare.com/containers/platform/limits/og.png?v=976edb39343c58ee
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/containers/llms.txt
> Use this file to discover all available pages before exploring further.

# Limits and Instance Types

Note

All instance size maximums and account limits on this page are defaults and can be increased. To request higher limits, contact your account team or [Cloudflare Support](https://developers.cloudflare.com/support/contacting-cloudflare-support/).

## Instance Types

The memory, vCPU, and disk space for Containers are set through instance types. You can use one of six predefined instance types or configure a [custom instance type](#custom-instance-types).

| Instance Type | vCPU | Memory | Disk |
| --- | --- | --- | --- |
| lite | 1/16 | 256 MiB | 2 GB |
| basic | 1/4 | 1 GiB | 4 GB |
| standard-1 | 1/2 | 4 GiB | 8 GB |
| standard-2 | 1 | 6 GiB | 12 GB |
| standard-3 | 2 | 8 GiB | 16 GB |
| standard-4 | 4 | 12 GiB | 20 GB |

For an application that uses the [`default` scheduling policy](https://developers.cloudflare.com/containers/configuration/scheduling-policy/), specify the size with `instanceType` in [`cloudflare.config.ts`](https://developers.cloudflare.com/cf/projects/cloudflare-config/#attach-a-container) or [`instance_type`](https://developers.cloudflare.com/workers/wrangler/configuration/#containers) in your Wrangler configuration file. For the `durable_object` policy, pass the named size to `ctx.container.start()` with the runtime `instance` property.

Note

The `dev` and `standard` instance types are preserved for backward compatibility and are aliases for `lite` and `standard-1`, respectively.

### Custom Instance Types

In addition to the predefined instance types, you can configure custom instance types. Field names depend on where you configure the size. `cloudflare.config.ts` (`instanceType`) and `ctx.container.start()` (`instance`) both use `vcpu`, `memoryMib`, and `diskMb`. Wrangler configuration for the `default` policy uses `vcpu`, `memory_mib`, and `disk_mb`.

Refer to [Programmatic configuration (`cloudflare.config.ts`)](https://developers.cloudflare.com/cf/projects/cloudflare-config/#attach-a-container), the [Wrangler configuration documentation](https://developers.cloudflare.com/workers/wrangler/configuration/#custom-instance-types), or the [scheduling policy documentation](https://developers.cloudflare.com/containers/configuration/scheduling-policy/#choose-an-instance-size-at-runtime) for examples.

Custom instance types using the `durable_object` scheduling policy have the following minimums:

| Resource | Minimum |
| --- | --- |
| vCPU | 1/16 (`0.0625`) |
| Memory | 256 MiB |
| Disk | 2 GB (`2000` MB) |

Maximum resources per instance are subject to your [account limits](#account-limits).

If you encounter different constraints, your application may be using the legacy `default` scheduling policy. [Migrate to the `durable_object` scheduling policy](https://developers.cloudflare.com/containers/guides/migrate-to-durable-object-scheduling-policy/) to use these minimums.

## Account limits

The following limits apply per account:

| Resource | Limit |
| --- | --- |
| vCPU per instance | 4 |
| Memory per instance | 12 GiB |
| Disk per instance | 20 GB |
| Concurrent memory | 60 TiB |
| Concurrent vCPU | 15,000 |
| Concurrent disk | 300 TB |
| Image size | Same as [instance disk space](#instance-types) |
| Total image storage per account | 50 GB <sup>[1](#user-content-fn-1)</sup> |

## Environment variable limits

The following limits apply to variables you pass in the `env` option of [`ctx.container.start()`](https://developers.cloudflare.com/containers/api/durable-object-container/#start):

| Scope | Limit |
| --- | --- |
| Each environment variable | 16,000 bytes |
| All environment variables | 640,000 bytes |

To calculate a variable's size, add the UTF-8 byte lengths of its name and value. Do not count the `=` separator. The total is the sum of those sizes.

For larger payloads, pass an identifier in `env`. Send the payload to the running container through [standard input with `exec()`](https://developers.cloudflare.com/containers/guides/execute-commands/#send-standard-input).

## Outbound HTTP request body size

Cloudflare limits each HTTP request body forwarded from a Container to an external service through an [outbound handler](https://developers.cloudflare.com/containers/configuration/outbound-traffic/) to **100 MiB by default**.

| Limit | Default |
| --- | --- |
| Outbound HTTP request body size | 100 MiB (104,857,600 bytes) |

This limit applies to each request body, including encoding and multipart form fields. It does not limit the total size of a file uploaded through separate requests. The destination service can impose additional limits.

The **Maximum Upload Size** setting for your application's custom domain does not control this limit. A larger upload accepted by your domain can still be rejected when your Container or Durable Object sends it to another service.

For larger uploads, use the destination's multipart or resumable upload API. Keep each request body below the limit. If you already use multipart uploads, reduce the part size. Streaming, HTTP chunked transfer encoding, and `multipart/form-data` do not bypass the limit on a single request body.

To request a higher outbound limit, contact your account team or [Cloudflare Support](https://developers.cloudflare.com/support/contacting-cloudflare-support/). Specify that the request concerns outbound HTTP uploads from Containers or Durable Objects. Increases are subject to review.

Include the following information:

- The account ID and Worker name for the affected workload.
- The Container instance ID or Durable Object namespace and ID.
- The destination hostname.
- The failing request body size in bytes and the requested limit.
- The failure timestamp, relevant error logs, and a minimal reproduction.

For upload failures, refer to [Troubleshoot outbound uploads](https://developers.cloudflare.com/containers/configuration/outbound-traffic/#troubleshoot-outbound-uploads).

## Snapshot limits

The following limits apply to [Container snapshots](https://developers.cloudflare.com/containers/guides/snapshots/):

| Resource | Limit |
| --- | --- |
| Maximum snapshot size | 20 GB |
| Snapshot retention | 30 days from creation or the most recent restore |

Restoring a snapshot refreshes its 30-day time-to-live.

## Footnotes

1. Delete a tagged container image with [`cf containers images delete <IMAGE>:<TAG>`](https://developers.cloudflare.com/workers/wrangler/commands/containers/#cf-containers-images-delete) (or `wrangler containers images delete <IMAGE>:<TAG>`) to free up space. If you delete a container image and then [roll back](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) your Worker to a previous version, this version may no longer work. [↩](#user-content-fnref-1)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/containers/platform/limits/#page","headline":"Limits and Instance Types","description":"Available Container instance types and limits for memory, vCPU, disk, image storage, and snapshots.","url":"https://developers.cloudflare.com/containers/platform/limits/","inLanguage":"en","image":"https://developers.cloudflare.com/containers/platform/limits/og.png?v=976edb39343c58ee","dateModified":"2026-12-03","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
