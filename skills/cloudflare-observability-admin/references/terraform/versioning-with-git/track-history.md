---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Learn how to track history with Cloudflare Terraform.
title: Track your history
image: https://developers.cloudflare.com/terraform/versioning-with-git/track-history/og.png?v=1dc00fda6cdd3f41
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Track your history

After you create or import your configuration, store it in version control for tracking, peer review, and rollback capabilities.

While you can ultimately organize your repository however you like, the examples in this section use a `cf-config` folder with a folder for each account, zone, and product, such as `cf-config/demo_account_a/demo_zone_a/dns`. For the structure Cloudflare recommends, refer to [Directory structure](https://developers.cloudflare.com/terraform/best-practices/#directory-structure).

## Store credentials safely

Do not commit API tokens or other secrets to your repository. In [Create API tokens](https://developers.cloudflare.com/terraform/get-started/create-api-tokens/), you set your API token in the `CLOUDFLARE_API_TOKEN` environment variable, so it is not in your files. Terraform state files and saved plans can also contain sensitive values. The `.gitignore` file in the next section keeps them out of Git.

For more information, refer to [Store credentials safely](https://developers.cloudflare.com/terraform/get-started/create-api-tokens/#store-credentials-safely).

## Store configuration in GitLab

In the `cf-config` folder, create a `.gitignore` file with these contents:

```text
.terraform/
*.tfstate*
tfplan
plan.txt
```

Commit the `.terraform.lock.hcl` file of each folder. The lock file pins the provider version so every plan uses the same one.

Initialize Git and commit your configuration:

```sh
git init
git add .
git commit -m "Initial Terraform configuration"
```

In GitLab, create a blank, private project, for example `cf-config`, and push:

```sh
git branch -M main
git remote add origin https://gitlab.com/<YOUR_NAMESPACE>/cf-config.git
git push -u origin main
```

Your Terraform configuration is now version controlled and ready for team collaboration.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/versioning-with-git/track-history/#page","headline":"Track your history","description":"Learn how to track history with Cloudflare Terraform.","url":"https://developers.cloudflare.com/terraform/versioning-with-git/track-history/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/versioning-with-git/track-history/og.png?v=1dc00fda6cdd3f41","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
