---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Detect changes made in the Cloudflare dashboard or API that differ from your Terraform configuration.
title: Spot changes made in the dashboard
image: https://developers.cloudflare.com/terraform/versioning-with-git/spot-changes-made-in-the-dashboard/og.png?v=a325e8c410e8a983
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Spot changes made in the dashboard

Drift is when Cloudflare no longer matches the files in Git, usually because someone changed a managed item in the dashboard or through the API. The next apply in that folder may undo their change without anyone noticing.

The drift job in the [sample pipeline](https://developers.cloudflare.com/terraform/versioning-with-git/recommended-workflow/#4-add-the-pipeline) plans every folder on a schedule. `-detailed-exitcode` makes the plan exit with code 2 when Cloudflare differs from the files, which fails the job.

When the drift job fails:

1. Read the plan in the job log to see what changed.
2. Check [Audit Logs](https://developers.cloudflare.com/fundamentals/account/account-security/review-audit-logs/) to see who changed it and when.
3. Either update the files to match the change in a merge request, or change Cloudflare back: go to **Build** > **Pipelines**, select **New pipeline**, and run it on main.

To avoid drift, decide which items Terraform manages and which stay in the dashboard, and never manage the same item in both. Refer to [Manage some resources outside of Terraform](https://developers.cloudflare.com/terraform/best-practices/#manage-some-resources-outside-of-terraform).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/versioning-with-git/spot-changes-made-in-the-dashboard/#page","headline":"Spot changes made in the dashboard","description":"Detect changes made in the Cloudflare dashboard or API that differ from your Terraform configuration.","url":"https://developers.cloudflare.com/terraform/versioning-with-git/spot-changes-made-in-the-dashboard/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/versioning-with-git/spot-changes-made-in-the-dashboard/og.png?v=a325e8c410e8a983","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
