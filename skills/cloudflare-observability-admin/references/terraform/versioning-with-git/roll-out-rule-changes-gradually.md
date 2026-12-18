---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Apply a new ruleset rule to a small percentage of requests with Terraform, check the impact, and then increase the percentage.
title: Roll out rule changes gradually
image: https://developers.cloudflare.com/terraform/versioning-with-git/roll-out-rule-changes-gradually/og.png?v=15cdbe315e56b5c8
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Roll out rule changes gradually

Apply a new rule to a small percentage of matching requests, check the impact, and then increase the percentage. You review, deploy, and roll back each step with Terraform and Git.

`10%` → validate → `50%` → validate → `100%`

Note

This approach only works for rules in rulesets (`cloudflare_ruleset`), such as Transform Rules, WAF custom rules, or redirect rules. It does not apply to other resources, such as DNS records, zone settings, or Page Rules.

## How it works

Use the [`hash_in_range()`](https://developers.cloudflare.com/ruleset-engine/rules-language/functions/#hash_in_range) function in a rule expression to select a percentage of requests. For example, this expression matches approximately 10% of requests:

```txt
hash_in_range(0, 100, cf.random_seed) < 10
```

The [`cf.random_seed`](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/cf.random_seed/) field provides a random value for each request. The function converts that value into an integer from 0 to 99. A threshold of `10` selects values from 0 to 9. Change the threshold to `50` to match about half of requests, or to `100` to match all of them.

## 1. Configure a gradual rollout

This example adds the response header `x-rollout-version: v2` to approximately 10% of responses for requests to `/products`. You need a proxied hostname, and an API token with the **Transform Rules: Edit** permission for your zone.

1. In your `rulesets` folder, add the rollout percentage to `vars.tf`:

   *vars.tfhcl*



   ```hcl
   variable "rollout_percentage" {
     description = "Percentage of matching requests that the rule applies to"
     type        = number
     default     = 10

     validation {
       condition     = var.rollout_percentage >= 0 && var.rollout_percentage <= 100 && floor(var.rollout_percentage) == var.rollout_percentage
       error_message = "Use a whole number from 0 to 100."
     }
   }
   ```

2. In `rulesets.tf`, combine the path condition with the rollout percentage:

   *rulesets.tfhcl*



   ```hcl
   resource "cloudflare_ruleset" "response_headers" {
     zone_id = var.cloudflare_zone_id
     name    = "Response header transformations"
     kind    = "zone"
     phase   = "http_response_headers_transform"
     rules = [
       {
         ref         = "gradual_rollout_header"
         description = "Gradually introduce a new response header"
         enabled     = true
         action      = "rewrite"
         expression  = "(http.request.uri.path eq \"/products\") and (hash_in_range(0, 100, cf.random_seed) < ${var.rollout_percentage})"
         action_parameters = {
           headers = {
             "x-rollout-version" = {
               operation = "set"
               value     = "v2"
             }
           }
         }
       }
     ]
   }
   ```

   If you already have Response Header Transform Rules, add the rule to the existing ruleset instead. If that ruleset is not in Terraform yet, [bring it into Terraform](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/) first. Keep every existing rule in the `rules` list. Terraform deletes any rule that is not in the list.

## 2. Deploy and validate

Review and deploy the change as described in [Make, review and undo a change](https://developers.cloudflare.com/terraform/versioning-with-git/make-review-and-undo-a-change/).

After the change takes effect, run the following command several times. Replace `www.example.com` with your proxied hostname.

```sh
curl -I https://www.example.com/products
```

Look for this header in the response:

```txt
x-rollout-version: v2
```

Over many requests to `/products`, about 10% of responses include the header. Small samples can vary a lot. Check that responses for other paths never include the header.

## 3. Increase the rollout percentage

In `vars.tf`, change the default value from `10` to `50`:

*vars.tfhcl*

```hcl
 default     = 10
  default     = 50
```

Commit the change, review the plan, and apply it. Validate the impact before you increase the percentage again.

Repeat until you reach `100`. You can then remove the `hash_in_range()` condition. Keep the path condition, so that the rule still only applies to `/products`.

## Roll back a change

To reduce exposure, lower the percentage and apply the change. While the percentage condition is in place, a value of `0` stops the rule from matching any request.

You can also [revert the change in Git](https://developers.cloudflare.com/terraform/versioning-with-git/make-review-and-undo-a-change/#undo-a-change) and apply the previous configuration.

## Considerations

- Each request is selected independently. The same visitor may see different behavior on different requests.
- Gradual rollouts use live traffic. They are not an isolated staging environment.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/versioning-with-git/roll-out-rule-changes-gradually/#page","headline":"Roll out rule changes gradually","description":"Apply a new ruleset rule to a small percentage of requests with Terraform, check the impact, and then increase the percentage.","url":"https://developers.cloudflare.com/terraform/versioning-with-git/roll-out-rule-changes-gradually/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/versioning-with-git/roll-out-rule-changes-gradually/og.png?v=15cdbe315e56b5c8","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
