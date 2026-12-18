---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Review a Terraform plan to see which Cloudflare resources and rules a change removes.
title: See what a change removes
image: https://developers.cloudflare.com/terraform/versioning-with-git/see-what-a-change-removes/og.png?v=53f71dd944ca32ef
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# See what a change removes

Removing something by mistake is the most damaging change Terraform can make. It can happen when a file is deleted, a resource is renamed or a rule is dropped from a ruleset.

Deleted and replaced resources appear in the plan as `will be destroyed` or `must be replaced`. The sample pipeline lists them at the end of each plan job.

**A rule dropped from a ruleset does not appear as a deletion.** Terraform shows it as a change to the ruleset, so it is easy to miss.

To list the rules a plan removes from rulesets, run this in a product folder after planning:

```sh
terraform plan -lock=false -out=tfplan

terraform show -json tfplan | jq -r '
  .resource_changes[]
  | select(.type == "cloudflare_ruleset" and (.change.actions | index("update")))
  | .address as $a
  | ((.change.after.rules // []) | map(.ref // .description)) as $kept
  | (.change.before.rules // [])[]
  | select((.ref // .description) | IN($kept[]) | not)
  | "\($a): \(.description // .ref) removed"'
```

Before approving, check that every removal is intended. Common causes of unintended removals are renaming a resource (add a `moved` block instead), changing a rule's `ref` (put it back) and deleting a block by mistake.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/versioning-with-git/see-what-a-change-removes/#page","headline":"See what a change removes","description":"Review a Terraform plan to see which Cloudflare resources and rules a change removes.","url":"https://developers.cloudflare.com/terraform/versioning-with-git/see-what-a-change-removes/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/versioning-with-git/see-what-a-change-removes/og.png?v=53f71dd944ca32ef","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
