---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Make a change to your Cloudflare configuration through a merge request, review it, and undo it.
title: Make, review and undo a change
image: https://developers.cloudflare.com/terraform/versioning-with-git/make-review-and-undo-a-change/og.png?v=1eec6d4d51378bb4
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/terraform/llms.txt
> Use this file to discover all available pages before exploring further.

# Make, review and undo a change

## Make a change

This example changes the browser cache TTL to four hours.

1. Create a branch:

   ```sh
   git switch main && git pull
   git switch -c browser-cache-ttl-4h
   ```

2. In `demo_account_a/demo_zone_a/zone_settings/zone_settings.tf`, set `value` to `14400` in the `browser_cache_ttl` resource. If the file has no such resource, add it:

   ```hcl
   resource "cloudflare_zone_setting" "browser_cache_ttl" {
     setting_id = "browser_cache_ttl"
     value      = 14400
     zone_id    = var.cloudflare_zone_id
   }
   ```

3. Commit, push and open a merge request:

   ```sh
   git commit -am "Set browser cache TTL to 4 hours"
   git push -u origin browser-cache-ttl-4h
   ```

4. Read the plan in the plan job for `zone_settings`. It shows exactly what will change:

   ```txt
   Plan: 0 to add, 1 to change, 0 to destroy.

     # cloudflare_zone_setting.browser_cache_ttl will be updated in-place
         ~ value          = 7200 -> 14400
   ```

   If you added the resource, the plan shows `1 to add` and `will be created`.
5. A teammate reviews the plan and approves. Merge. The apply job makes the change.

**If the apply fails**, fix the cause, for example a missing token permission, and retry the apply job. If a newer change has been merged since, run a new pipeline on main instead, because a retry applies the older commit. If the fix needs a change to the files, merge it and the next apply includes it. Until then, the folder may be partly applied, and the drift check reports any difference.

Keep each merge request to one product folder where you can, so a failed apply affects only that folder. Avoid modules and dynamic blocks: they hide what each resource is set to and make plans harder to review.

To add a rule to a ruleset, add an entry to its `rules` list with a `ref` that is unique in that ruleset. Keep the `ref` of existing rules unchanged. Refer to [Rule IDs change when I modify a ruleset](https://developers.cloudflare.com/terraform/troubleshooting/rule-id-changes/).

## Undo a change

1. Open the merged merge request and select **Revert**. GitLab creates a new merge request that reverses it.
2. Read the plan. It shows the change being reversed.
3. Get a review and merge. The apply job puts the previous configuration back.

If the change added a resource that cannot be destroyed, such as a zone setting, undoing it only removes the resource from Terraform. Cloudflare keeps the new value. To restore the old value, change the value instead.

If the change deleted something, undoing it creates it again with a new ID. Anything that refers to the old ID, such as a rule that skips another rule by ID, needs updating.

Undoing restores configuration, not its effects. For example, it does not restore cached content that a change caused to expire.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/terraform/versioning-with-git/make-review-and-undo-a-change/#page","headline":"Make, review and undo a change","description":"Make a change to your Cloudflare configuration through a merge request, review it, and undo it.","url":"https://developers.cloudflare.com/terraform/versioning-with-git/make-review-and-undo-a-change/","inLanguage":"en","image":"https://developers.cloudflare.com/terraform/versioning-with-git/make-review-and-undo-a-change/og.png?v=1eec6d4d51378bb4","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
