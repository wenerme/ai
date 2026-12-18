---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Page Rules let you override zone settings for specific URL patterns. Redirects old URLs with a 301 permanent redirect.
title: 4 – Add exceptions with Page Rules
image: https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/add-page-rules/og.png?v=2ae74f324fa4971c
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# 4 – Add exceptions with Page Rules

In the [Configure HTTPS settings](https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/configure-https-settings/) tutorial, you configured zone settings that apply to all incoming requests for `example.com`. In this tutorial, you will add an exception to these settings using [Page Rules](https://developers.cloudflare.com/rules/page-rules/).

Specifically, you will increase the security level for a URL known to be expensive to render and cannot be cached: `https://www.example.com/expensive-db-call`. Additionally, you will add a redirect from the previous URL used to host this page.

## Prerequisites

- Completed [Tutorial 1](https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/initialize-terraform/)
- Your API token also needs the **Page Rules: Edit** permission for your zone.

## 1. Create Page Rules configuration

From the `dns` folder, create a folder for your Page Rules, copy the shared files into it, and initialize Terraform:

```sh
mkdir ../page_rules
cp provider.tf vars.tf terraform.tfvars ../page_rules/
cd ../page_rules
terraform init
```

Page Rules let you override zone settings for specific URL patterns. Create a file named `page_rules.tf` with two Page Rules:

*page\_rules.tfhcl*

```hcl
# Increase security for expensive database operations
resource "cloudflare_page_rule" "expensive_endpoint_security" {
  zone_id  = var.cloudflare_zone_id
  target   = "www.${var.domain}/expensive-db-call"
  priority = 1
  status   = "active"

  actions = {
    security_level = "under_attack"
  }
}

# Redirect old URLs to new location
resource "cloudflare_page_rule" "legacy_redirect" {
  zone_id  = var.cloudflare_zone_id
  target   = "www.${var.domain}/old-location.php"
  priority = 2
  status   = "active"

  actions = {
    forwarding_url = {
      url         = "https://www.${var.domain}/expensive-db-call"
      status_code = 301
    }
  }
}
```

The first rule increases security to "Under Attack" mode for your database endpoint. The second rule redirects old URLs with a 301 permanent redirect.

## 2. Preview and apply the changes

```sh
terraform plan
terraform apply
```

## 3. Verify changes

Test the redirect functionality:

```bash
curl -I https://www.example.com/old-location.php
```

Expected output:

```bash
HTTP/1.1 301 Moved Permanently
Location: https://www.example.com/expensive-db-call
```

Test the increased security (Under Attack mode returns a challenge page):

```bash
curl -I https://www.example.com/expensive-db-call
```

Expected output:

```bash
HTTP/2 403
cf-mitigated: challenge
```

The `cf-mitigated: challenge` header indicates the Under Attack mode is active, presenting visitors with a challenge page before allowing access to protect against DDoS attacks.

The call works as expected. In the first case, the Cloudflare global network responds with a `301` redirecting the browser to the new location. In the second case, the Cloudflare global network responds with a `403` and a challenge page, which is consistent with the Under Attack mode.

## Next steps

To track and review changes to your configuration, refer to [Versioning with Git](https://developers.cloudflare.com/terraform/versioning-with-git/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/add-page-rules/#page","headline":"4 – Add exceptions with Page Rules","description":"Page Rules let you override zone settings for specific URL patterns. Redirects old URLs with a 301 permanent redirect.","url":"https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/add-page-rules/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/add-page-rules/og.png?v=2ae74f324fa4971c","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
