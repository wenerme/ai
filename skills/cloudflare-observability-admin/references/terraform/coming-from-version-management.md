---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Move a zone from Version Management to Terraform and Git.
title: Coming from Version Management
image: https://developers.cloudflare.com/terraform/coming-from-version-management/og.png?v=575a57a6ef6342bf
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Coming from Version Management

If you use [Version Management](https://developers.cloudflare.com/version-management/) to version, test, and roll back your zone configuration, you can do the same with Terraform and Git:

- **Terraform**: you describe your zone configuration in files, and Terraform changes Cloudflare to match them.
- **Git**: keeps every version of those files. You make each change in a merge request, where a teammate reviews it. To roll back, you revert the merge request.
- **A pipeline**: connects the two. It runs `terraform plan` on each merge request to show what the change does in Cloudflare, and runs `terraform apply` after you merge.

## Move a zone to Terraform

Note

You cannot use Version Management and Terraform on the same zone. Refer to [Terraform is not supported](https://developers.cloudflare.com/version-management/troubleshooting/#terraform-is-not-supported).

1. [Disable Version Management](https://developers.cloudflare.com/version-management/how-to/enable/#disable-version-management). When you disable it, your zone configuration reverts to Version Zero, so first make sure that Version Zero matches your Production version.
2. [Bring existing configuration into Terraform](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/).
3. Set up [versioning with Git](https://developers.cloudflare.com/terraform/versioning-with-git/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/coming-from-version-management/#page","headline":"Coming from Version Management","description":"Move a zone from Version Management to Terraform and Git.","url":"https://developers.cloudflare.com/terraform/coming-from-version-management/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/coming-from-version-management/og.png?v=575a57a6ef6342bf","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
