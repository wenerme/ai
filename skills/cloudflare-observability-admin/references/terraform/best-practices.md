---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Recommended directory structure, state management, and workflow practices for Cloudflare Terraform.
title: Best practices
image: https://developers.cloudflare.com/terraform/best-practices/og.png?v=667da80310f1ae7e
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Best practices

Though all Terraform deployments are unique, follow these best practices to set yourself up for success.

## Manage Terraform resources in Terraform

Terraform works best when it manages all changes to and the lifecycle of a resource.

When you apply, Terraform changes Cloudflare to match your configuration. If someone changed a resource outside of Terraform, for example in the Cloudflare dashboard, the next apply reverts that change. To detect these changes, refer to [Spot changes made in the dashboard](https://developers.cloudflare.com/terraform/versioning-with-git/spot-changes-made-in-the-dashboard/).

## Directory structure

Cloudflare recommends using a directory structure that relies on a combination of accounts, zones, and products for isolating changes. This setup lets you have fine-grained owners and scoped Terraform operations to a specific product in a zone. It also more closely aligns owners with Cloudflare's [default roles](https://developers.cloudflare.com/fundamentals/manage-members/roles/), as well as additional tools like AWS or GCP storage by permissioning separate state files.

For products that encompass many responsibilities such as Rulesets, you can extend this even further by partitioning at the phase level (WAF, redirects, origin rules).

```txt
cf-config/
└── demo_account_a                  # per account segregation of resources
    ├── lists                       # account-level products, such as lists, each in their own folder
    ├── users                       # top level directory for account members as they are "zoneless"
    │   ├── provider.tf             # `provider.tf` is for configuring the providers
    │   ├── terraform.tfvars        # values for the variables of this component
    │   ├── users.tf                # `<subject>.tf` (users.tf) is for managing the individual resources
    │   └── vars.tf                 # manage all variables for this component
    ├── demo_zone_a                 # group all zone based features together
    │   ├── dns                     # individual (or grouped, your choice) of products or features to manage together
    │   │   ├── dns.tf              # `<subject>.tf` (dns.tf) is for managing the individual resources
    │   │   ├── provider.tf         # `provider.tf` is for configuring the providers
    │   │   ├── terraform.tfvars    # values for the variables of this component
    │   │   └── vars.tf             # manage all variables for this component
    │   └── page_rules              # ... same as above but for Page Rules
    │       ├── page_rules.tf
    │       ├── provider.tf
    │       ├── terraform.tfvars
    │       └── vars.tf
    └── demo_zone_b
        ├── dns
        │   ├── dns.tf
        │   ├── provider.tf
        │   ├── terraform.tfvars
        │   └── vars.tf
        └── page_rules
            ├── page_rules.tf
            ├── provider.tf
            ├── terraform.tfvars
            └── vars.tf
```

## Avoid modules (or use them sparingly)

Terraform modules are ways of encapsulating multiple resources with logic in an abstracted interface. Consider the example where a module sets up default load balancer with a pool, some DNS entries, and perhaps a page rule. The end user may use it like this:

```hcl
module "an_example_site" {
  source    = "./modules/example"
  domain    = "example.com"
  origin_ip = "192.168.0.1"
}
```

In terms of Terraform resources, however, the above example would be translated to:

```hcl
resource "cloudflare_dns_record" "example_1" {
  zone_id = var.cloudflare_zone_id
  name    = "terraform.example.com"
  content = "198.51.100.11"
  type    = "A"
  ttl     = 3600
}

resource "cloudflare_dns_record" "example_2" {
  zone_id = var.cloudflare_zone_id
  name    = "terraform.example.com"
  content = "198.51.100.12"
  type    = "A"
  ttl     = 3600
}

resource "cloudflare_dns_record" "example_3" {
  zone_id = var.cloudflare_zone_id
  name    = "terraform.example.com"
  content = "198.51.100.13"
  type    = "A"
  ttl     = 3600
}

resource "cloudflare_load_balancer" "example_lb" {
  zone_id         = var.cloudflare_zone_id
  name            = "example-load-balancer.example.com"
  fallback_pool   = cloudflare_load_balancer_pool.example_lb_pool.id
  default_pools   = [cloudflare_load_balancer_pool.example_lb_pool.id]
  description     = "example load balancer using geo-balancing"
  proxied         = true
  steering_policy = "geo"

  pop_pools = {
    LAX = [cloudflare_load_balancer_pool.example_lb_pool.id]
  }

  country_pools = {
    US = [cloudflare_load_balancer_pool.example_lb_pool.id]
  }

  region_pools = {
    WNAM = [cloudflare_load_balancer_pool.example_lb_pool.id]
  }

  rules = [{
    name      = "example rule"
    condition = "http.request.uri.path contains \"testing\""
    fixed_response = {
      message_body = "hello"
      status_code  = 200
      content_type = "html"
      location     = "www.example.com"
    }
  }]
}

resource "cloudflare_load_balancer_pool" "example_lb_pool" {
  account_id = var.cloudflare_account_id
  name       = "example-lb-pool"

  origins = [{
    name    = "example-1"
    address = "198.51.100.1"
    enabled = true
  }]
}

resource "cloudflare_page_rule" "example_page_rule" {
  zone_id  = var.cloudflare_zone_id
  target   = "sub.example.com/page"
  priority = 1

  actions = {
    ssl               = "flexible"
    email_obfuscation = "on"
  }
}
```

While convenient, this setup can cause unanticipated issues. If this module is shared and then changes internally, the module may have resources out of sync or recreated.

Using modules also increases the difficulty of debugging or reproducing issues as you must then factor in potential logic bugs outside of Terraform core and the Cloudflare provider.

Caution

This advice also applies to [Terraform dynamic blocks ↗︎](https://www.terraform.io/language/expressions/dynamic-blocks) that allow you to do logic in your HCL. Since these dynamic blocks are always evaluated, you can get yourself into situations where you have logic bugs in your configuration (and making the end result unreproducible).

## Migrate resources into Terraform

Cloudflare recommends using [`cf-terraforming`](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/) to migrate existing resources into Terraform.

## Manage some resources outside of Terraform

It is perfectly fine to manage some resources inside Terraform and others using a different tool, but make sure you are not [doing both for the same resource](#manage-terraform-resources-in-terraform).

To stop managing a resource with Terraform without deleting it in Cloudflare, replace its resource block with a [`removed` block ↗︎](https://developer.hashicorp.com/terraform/language/block/removed) that sets `destroy = false`. This needs Terraform 1.7 or later.

## Use separate environments

To safely manage separate environments (staging, QA, UAT, production), use separate Cloudflare accounts with separate domains (such as `example.com` and `example-staging.com`).

This is because some products defined at the account level are shared (such as Load Balancer monitors and pools) and you cannot make an isolated change to them if they are in the same account. Using separate accounts is also beneficial if you intend to test things like DNSSEC, which may affect your entire domain if configured incorrectly.

To minimize drift, use Terraform and [a CI/CD pipeline](https://developers.cloudflare.com/terraform/versioning-with-git/recommended-workflow/) that runs across both domains to keep them in sync as needed.

## Store credentials safely

Do not store Cloudflare credentials as plaintext. For more information, refer to [Create API tokens](https://developers.cloudflare.com/terraform/get-started/create-api-tokens/#store-credentials-safely).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/best-practices/#page","headline":"Best practices","description":"Recommended directory structure, state management, and workflow practices for Cloudflare Terraform.","url":"https://developers.cloudflare.com/terraform/best-practices/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/best-practices/og.png?v=667da80310f1ae7e","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
