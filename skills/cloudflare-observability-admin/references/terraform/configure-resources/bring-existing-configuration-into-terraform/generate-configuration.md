---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Generate Terraform resource blocks and import blocks for your existing Cloudflare configuration with cf-terraforming.
title: Generate configuration
image: https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/generate-configuration/og.png?v=3ca5cb1108b0bd23
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Generate configuration

This page uses the configuration from the [Start from scratch](https://developers.cloudflare.com/terraform/configure-resources/start-from-scratch/) tutorials as its example. It assumes that the DNS records, load balancer, and Page Rules from those tutorials were created in the dashboard, and that Terraform does not manage them yet.

To import a resource, Terraform needs two things:

- A **resource block** that describes the resource.
- An [**import block** ↗︎](https://developer.hashicorp.com/terraform/language/import) that tells Terraform which existing resource in Cloudflare the resource block refers to.

For most resources, `cf-terraforming` generates both blocks. For resources it does not support, you write the import block yourself, and Terraform generates the resource block from it.

On this page, the only Terraform command you run is `terraform plan`. You do not run `terraform apply` until [Import and verify](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/import-and-verify/).

## Generate configuration with cf-terraforming

`cf-terraforming` reads your existing resources from the Cloudflare API and outputs them as Terraform configuration. Each command takes a resource type (`--resource-type`), and either a zone (`--zone $ZONE_ID`) or an account (`--account $ACCOUNT_ID`), depending on whether the resource type is zone-level or account-level.

### DNS records

1. Generate the resource blocks for your DNS records:

   ```sh
   cf-terraforming generate --zone $ZONE_ID --resource-type cloudflare_dns_record > dns.tf
   ```

   *dns.tfhcl*



   ```hcl
   resource "cloudflare_dns_record" "terraform_managed_resource_<DNS_RECORD_ID_1>_0" {
     comment  = "Domain verification record"
     content  = "203.0.113.10"
     name     = "www.example.com"
     proxied  = true
     tags     = []
     ttl      = 1
     type     = "A"
     zone_id  = "<ZONE_ID>"
     settings = {}
   }

   resource "cloudflare_dns_record" "terraform_managed_resource_<DNS_RECORD_ID_2>_1" {
     comment  = "Asia origin server"
     content  = "198.51.100.15"
     name     = "www.example.com"
     proxied  = true
     tags     = []
     ttl      = 1
     type     = "A"
     zone_id  = "<ZONE_ID>"
     settings = {}
   }
   ```

2. Generate the import blocks for the same resource type, and add them to `imports.tf`:

   ```sh
   cf-terraforming import --zone $ZONE_ID --resource-type cloudflare_dns_record --modern-import-block >> imports.tf
   ```

   *imports.tfhcl*



   ```hcl
   import {
     to = cloudflare_dns_record.terraform_managed_resource_<DNS_RECORD_ID_1>_0
     id = "<ZONE_ID>/<DNS_RECORD_ID_1>"
   }

   import {
     to = cloudflare_dns_record.terraform_managed_resource_<DNS_RECORD_ID_2>_1
     id = "<ZONE_ID>/<DNS_RECORD_ID_2>"
   }
   ```

`cf-terraforming` generates every resource of that type in the zone. If you do not want Terraform to manage one of them, delete its resource block and its import block.

### Load balancer

Run both commands again with the `cloudflare_load_balancer` resource type:

```sh
cf-terraforming generate --zone $ZONE_ID --resource-type cloudflare_load_balancer > load_balancing.tf

cf-terraforming import --zone $ZONE_ID --resource-type cloudflare_load_balancer --modern-import-block >> imports.tf
```

*load\_balancing.tfhcl*

```hcl
resource "cloudflare_load_balancer" "terraform_managed_resource_<LOAD_BALANCER_ID>_0" {
  default_pools = ["<POOL_ID>"]
  description   = "Load balancer for www.example.com"
  enabled       = true
  fallback_pool = "<POOL_ID>"
  name          = "www.example.com"
  proxied       = true
  zone_id       = "<ZONE_ID>"
}
```

The load balancer refers to its pool by ID. Pools and monitors are account-level, so this command does not generate them. Refer to [Account-level resources](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/handle-special-cases/#account-level-resources).

### Page Rules

Run both commands again with the `cloudflare_page_rule` resource type:

```sh
cf-terraforming generate --zone $ZONE_ID --resource-type cloudflare_page_rule > page_rules.tf

cf-terraforming import --zone $ZONE_ID --resource-type cloudflare_page_rule --modern-import-block >> imports.tf
```

*page\_rules.tfhcl*

```hcl
resource "cloudflare_page_rule" "terraform_managed_resource_<PAGE_RULE_ID_1>_0" {
  priority = 2
  status   = "active"
  target   = "www.example.com/old-location.php"
  zone_id  = "<ZONE_ID>"
  actions = {
    forwarding_url = {
      status_code = 301
      url         = "https://www.example.com/expensive-db-call"
    }
  }
}

resource "cloudflare_page_rule" "terraform_managed_resource_<PAGE_RULE_ID_2>_1" {
  priority = 1
  status   = "active"
  target   = "www.example.com/expensive-db-call"
  zone_id  = "<ZONE_ID>"
  actions = {
    security_level = "under_attack"
  }
}
```

`imports.tf` now contains five import blocks.

## Check the generated configuration

Run `terraform plan` to check that Terraform can match each resource block to a resource in Cloudflare:

```sh
terraform plan
```

```txt
Plan: 5 to import, 0 to add, 0 to change, 0 to destroy.
```

`terraform plan` does not import anything. If the plan adds, changes, or destroys a resource, refer to [Fix a plan that shows changes](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/import-and-verify/#fix-a-plan-that-shows-changes).

## Other resource types

To import your own configuration, repeat both commands for each resource type that your zone uses. Run `cf-terraforming import` with one resource type at a time. For the full list of resource types, refer to [supported resources ↗︎](https://github.com/cloudflare/cf-terraforming#supported-resources) in the `cf-terraforming` README.

If a generated file is empty, your zone has no resources of that type, the resource type is account-level, or `cf-terraforming` does not support it.

## Next steps

Some resources, such as zone settings and rulesets, need extra steps. Continue to [Handle special cases](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/handle-special-cases/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/generate-configuration/#page","headline":"Generate configuration","description":"Generate Terraform resource blocks and import blocks for your existing Cloudflare configuration with cf-terraforming.","url":"https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/generate-configuration/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/generate-configuration/og.png?v=3ca5cb1108b0bd23","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
