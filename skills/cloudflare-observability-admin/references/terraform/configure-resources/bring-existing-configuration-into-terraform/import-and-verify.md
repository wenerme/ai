---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Import your existing Cloudflare resources into the Terraform state, and confirm that nothing changes in Cloudflare.
title: Import and verify
image: https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/import-and-verify/og.png?v=337666be098d0ec4
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Import and verify

When you apply a configuration that contains import blocks, Terraform adds the existing resources to its state. Before you apply, check that the plan only imports. A plan that adds, changes, or destroys a resource would change your configuration in Cloudflare.

## Import your resources

1. Review the plan:

   ```sh
   terraform plan
   ```

   The last line of the output summarizes the plan. It must show `0 to add, 0 to change, 0 to destroy`, except for [resources that cannot be imported](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/handle-special-cases/#resources-that-cannot-be-imported):

   ```txt
   Plan: 45 to import, 0 to add, 0 to change, 0 to destroy.
   ```

   If it shows any other number, do not continue. Refer to [Fix a plan that shows changes](#fix-a-plan-that-shows-changes).
2. Apply the configuration in each product folder:

   ```sh
   terraform apply
   ```

   Terraform shows the plan again. Check the summary line, then type `yes`.

   ```txt
   Apply complete! Resources: 45 imported, 0 added, 0 changed, 0 destroyed.
   ```

3. Confirm that Terraform and Cloudflare match:

   ```sh
   terraform plan
   ```

   ```txt
   No changes. Your infrastructure matches the configuration.
   ```

4. Delete `imports.tf`. Terraform does not need the import blocks after the resources are in the state.

## Fix a plan that shows changes

In the plan output, find the resources that are not marked `will be imported`. Fix the configuration, and run `terraform plan` again.

| The plan shows | Cause | Fix |
| --- | --- | --- |
| A resource `will be created` | The resource has no import block. | Add an import block for the resource. |
| A ruleset `will be updated in-place`, and its rules are removed | Your API token could not read the rules when you generated the configuration. | Add the Read permission for that product to your token, and generate the ruleset again. |
| A list `will be updated in-place`, and its `items` change to `null` | The resource block does not contain the items of the list. | Generate the list from an import block. Refer to [Lists](https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/handle-special-cases/#lists). |
| `cloudflare_managed_transforms` `will be updated in-place`, and adds headers | The resource block lists headers that are turned off. | Remove the headers with `enabled = false`. |
| `cloudflare_zone_dns_settings` `will be created` | This resource cannot be imported. | Check that every value matches the current value in Cloudflare. If so, this is the one resource you can apply as `1 to add`. |

## After you import

Terraform now manages your configuration. Make every change in your Terraform files, and apply it with Terraform.

- To track and review changes, refer to [Versioning with Git](https://developers.cloudflare.com/terraform/versioning-with-git/).
- To add configuration, refer to [Examples by product](https://developers.cloudflare.com/terraform/examples-by-product/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/import-and-verify/#page","headline":"Import and verify","description":"Import your existing Cloudflare resources into the Terraform state, and confirm that nothing changes in Cloudflare.","url":"https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/import-and-verify/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/configure-resources/bring-existing-configuration-into-terraform/import-and-verify/og.png?v=337666be098d0ec4","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
