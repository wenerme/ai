---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Build, deployment, and custom domain limits for Cloudflare Pages by plan type.
title: Limits
image: https://developers.cloudflare.com/pages/platform/limits/og.png?v=5abf313015aa08a9
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/pages/llms.txt
> Use this file to discover all available pages before exploring further.

# Limits

The following limits apply to Cloudflare Pages by plan type. For more details on plans, refer to the [Cloudflare plans ↗︎](https://www.cloudflare.com/plans/) page.

Request a limit increase

Open [Limits in the Cloudflare dashboard ↗︎](https://dash.cloudflare.com/?to=/:account/limits-usage). To find it from your account, go to **Settings** > **Limits** under **Manage account**.

Select **Request increase**, then choose the product and limit. If the product is listed but the limit is missing, select **Other** and describe the limit.

If Cloudflare can increase the limit, we will contact you with next steps.

## Builds

Each time you push new code to your Git repository, Pages builds and deploys your site. Build limits depend on your plan:

|  | Free | Pro | Business |
| --- | --- | --- | --- |
| Builds | 1 build at a time | 5 concurrent builds | 20 concurrent builds |
| Builds per month | 500 | 5,000 | 20,000 |

Builds time out after 20 minutes. Concurrent builds are counted per account. For Enterprise build limits, contact your account team.

## Custom domains

Based on your Cloudflare plan type, a Pages project is limited to a specific number of custom domains. This limit is on a per-project basis.

| Free | Pro | Business | Enterprise |
| --- | --- | --- | --- |
| 100 | 250 | 500 | 500<sup>[1](#user-content-fn-1)</sup> |

## Deployments

| Limit | Value |
| --- | --- |
| Deployment retention | 30 days |
| Deployments always kept | 100 most recent, plus your current production deployment |

Deployments are kept for 30 days. After 30 days, a deployment is deleted unless:

- It is one of the project's 100 most recent deployments. Both production and preview deployments count.
- It is your current production deployment.

For example, a project has 250 deployments. Its 100 most recent deployments are always kept. Of the other 150, deployments created in the last 30 days are kept, and older ones are deleted unless one of them is your current production deployment.

When a deployment is deleted:

- It no longer appears in your project's deployment list in the dashboard or API.
- Its unique preview URL, such as `<hash>.<project>.pages.dev`, stops working.
- You cannot [roll back](https://developers.cloudflare.com/pages/configuration/rollbacks/) to it.

## Files

Pages uploads each file on your site to Cloudflare's globally distributed network to deliver a low latency experience to every user that visits your site. Cloudflare Pages sites can contain up to 20,000 files on the Free plan.

Paid plans (such as Pro, Business, and Enterprise plans) can have up to 100,000 files per site. To enable this increased limit, set the environment variable `PAGES_WRANGLER_MAJOR_VERSION=4` in your Pages project settings.

## File size

The maximum file size for a single Cloudflare Pages site asset is 25 MiB.

Larger Files

To serve larger files, consider uploading them to [R2](https://developers.cloudflare.com/r2/) and utilizing the [public bucket](https://developers.cloudflare.com/r2/buckets/public-buckets/) feature. You can also use [custom domains](https://developers.cloudflare.com/r2/buckets/public-buckets/#connect-a-bucket-to-a-custom-domain), such as `static.example.com`, for serving these files.

## Functions

Requests to [Pages Functions](https://developers.cloudflare.com/pages/functions/) count toward your Workers plan request quota and CPU limits. Subrequests from a Function to bindings such as KV or Durable Objects do not count as additional Workers requests, though each bound service has its own usage quotas and pricing.

Pages supports the [Workers Standard usage model](https://developers.cloudflare.com/workers/platform/pricing/#workers).

## Headers

A `_headers` file can have a maximum of 100 header rules.

Each header line in a `_headers` file can have a maximum of 2,000 characters. For managing larger headers, use [Pages Functions](https://developers.cloudflare.com/pages/functions/).

## Preview deployments

Preview deployments count toward the deployments that Cloudflare keeps for each project. Preview deployments older than 30 days are deleted, unless they are one of the project's 100 most recent deployments. For more information, refer to [Deployments](#deployments).

## Redirects

A `_redirects` file can have a maximum of 2,000 static redirects and 100 dynamic redirects, for a combined total of 2,100 redirects, with a 1,000-character limit per rule. Use [Bulk Redirects](https://developers.cloudflare.com/pages/configuration/redirects/#surpass-_redirects-limits) when you need more rules than `_redirects` supports.

## Users

Your Pages site can be managed by an unlimited number of users via the Cloudflare dashboard. This does not correlate with your Git project — you can manage both public and private repositories, open issues, and accept pull requests without impacting your Pages site.

## Projects

Cloudflare Pages has a limit of 100 projects<sup>[2](#user-content-fn-2)</sup> per account. This limit is not routinely increased.

If you need to host more than 100 sites, use one of these products designed for scale:

- **[Workers for Platforms](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/)** — Deploy sites and applications at scale with no project limit. Supports [static assets](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/configuration/static-assets/).
- **[Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)** — Deploy static sites as individual Workers. Paid plans support up to 500 Workers per account, each serving up to 100,000 static asset files.

Note

The Workers project limit (100 on Free, 500 on paid plans) is separate from the Pages project limit. Refer to [Workers limits](https://developers.cloudflare.com/workers/platform/limits/#number-of-workers) for details.

In order to protect against abuse of the service, Cloudflare limits the number of new Pages projects you can create within your first 48 hours of using the service. If you are temporarily blocked from creating new projects, this restriction will automatically lift once the initial 48-hour window has passed.

## Footnotes

1. If you need more custom domains, contact your account team. [↩](#user-content-fnref-1)
2. If you need a higher project limit, use [Workers for Platforms](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/). [↩](#user-content-fnref-2)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/pages/platform/limits/#page","headline":"Limits","description":"Build, deployment, and custom domain limits for Cloudflare Pages by plan type.","url":"https://developers.cloudflare.com/pages/platform/limits/","inLanguage":"en","image":"https://developers.cloudflare.com/pages/platform/limits/og.png?v=5abf313015aa08a9","dateModified":"2026-11-28","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
