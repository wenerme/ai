---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Create reusable Rego modules, JSON metadata, and tenant structures for Cloud Workload Security policies.
title: Manage policy reference resources
image: https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/policy-reference/og.png?v=0f427c51826a0cb4
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Manage policy reference resources

Use **Policy reference** resources to share code and data between policies. You need access to manage Cloud Workload Security in your account.

## Create a Rego module

Rego modules hold reusable library code under `lib.`. Write each policy's `policy.` package and `valid` rule in the policy editor.

1. In the Cloudflare dashboard, select your account and go to **Cloud Workload Security** > **Policy reference** > **Rego modules**. [Go to **Rego modules** ↗](https://dash.cloudflare.com/?to=/:account/one/cloud-workload-security/rego-modules)
2. Select **Add Rego module** and enter a **Module name**.
3. In **Rego source**, enter library code. This example checks whether a request turns off public access:

   *Library moduletxt*



   ```txt
   package lib.bucket_rules

   private if {
     input.http.request.body.enabled == false
   }
   ```

   **Package path** is derived from the source and is read-only.
4. Select **Add Rego module** to save the module.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloud Workload Security Write** permission.

1. Save the library code to a file:

   *bucket-rules.regotxt*



   ```txt
   package lib.bucket_rules

   private if {
     input.http.request.body.enabled == false
   }
   ```

2. Create the module with [`cf zero-trust cws rego-modules create`](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/cli-commands/#cf-zero-trust-cws-rego-modules-create):

   ```sh
   cf zero-trust cws rego-modules create \
     --name "bucket-rules" \
     --rego-source="$(cat bucket-rules.rego)"
   ```

   CWS derives the package path from the source.

To call the library from a policy, import it and reference its rule:

*Policy sourcetxt*

```txt
package policy.private_bucket

import data.lib.bucket_rules

default valid := false

valid if {
  bucket_rules.private
}
```

The policy also requires a filter to select the intended operation. Refer to [Configure policies](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/configure-policies/).

## Create Rego metadata

Metadata stores reusable JSON values. An import path such as `metadata.bucket_rules` exposes the value as `data.metadata.bucket_rules` in Rego.

1. In the Cloudflare dashboard, go to **Cloud Workload Security** > **Policy reference** > **Rego metadata**. [Go to **Rego metadata** ↗](https://dash.cloudflare.com/?to=/:account/one/cloud-workload-security/rego-metadata)
2. Select **Add Rego metadata**. Enter a **Name** and an **Import path** in the format `metadata.<NAME>`.
3. In **Data**, enter valid JSON. For example:

   ```json
   {
     "require_private_buckets": true
   }
   ```

4. Select **Add Rego metadata** to save the value.

`cf zero-trust cws rego-metadata create` does not have an option for the JSON data, so pass the whole request in `--body`:

1. Create a JSON file with the name, import path, and data:

   *bucket-rules-metadata.jsonjson*



   ```json
   {
   	"name": "bucket-rules",
   	"import_path": "metadata.bucket_rules",
   	"data": {
   		"require_private_buckets": true
   	}
   }
   ```

2. Create the metadata with [`cf zero-trust cws rego-metadata create`](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/cli-commands/#cf-zero-trust-cws-rego-metadata-create):

   ```sh
   cf zero-trust cws rego-metadata create --body "$(cat bucket-rules-metadata.json)"
   ```

For this example, a policy can read `data.metadata.bucket_rules.require_private_buckets`. Update the metadata to change the shared value without editing each policy.

## Create a tenant structure

Tenant structures describe an AWS or Cloudflare resource hierarchy. An optional **Package path** exposes the hierarchy to Rego, such as `data.tenant.aws.production`.

1. In the Cloudflare dashboard, go to **Cloud Workload Security** > **Policy reference** > **Tenant structures**. [Go to **Tenant structures** ↗](https://dash.cloudflare.com/?to=/:account/one/cloud-workload-security/tenant-structures)
2. Select **Add tenant structure**. Enter a **Name** and select **AWS** or **Cloudflare** for **Application**.
3. (Optional) Enter a **Package path** using `tenant.aws.<NAME>` or `tenant.cloudflare.<NAME>`, matching your selected application.
4. In **Nodes**, select **Import nodes** and choose a `.json` file. Review the imported nodes in **Table view** or **JSON view**.
5. Select **Add tenant structure** to save the structure and nodes.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloud Workload Security Write** permission.

1. Create the tenant structure with [`cf zero-trust cws tenant-structures create`](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/cli-commands/#cf-zero-trust-cws-tenant-structures-create):

   ```sh
   cf zero-trust cws tenant-structures create \
     --name "production" \
     --application aws \
     --import-path tenant.aws.production
   ```

   - `--application`: **Application**. `aws` or `cloudflare`. You cannot change it after creation.
   - `--import-path`: (Optional) **Package path**, in the format `tenant.<APPLICATION>.<NAME>`.

   Note the `id` in the output.
2. Create a JSON file with the nodes. Unlike the dashboard import format, `cf` takes an array, and each node includes its `native_id`:

   *nodes.jsonjson*



   ```json
   [
   	{ "native_id": "r-example", "node_kind": "root", "name": "Example organization" },
   	{
   		"native_id": "123456789012",
   		"node_kind": "account",
   		"name": "Production account",
   		"parent": "r-example"
   	}
   ]
   ```

3. Add the nodes with [`cf zero-trust cws tenant-structures nodes bulk-apply`](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/cli-commands/#cf-zero-trust-cws-tenant-structures-nodes-bulk-apply). Pass empty arrays for `--updates` and `--deletes`:

   ```sh
   cf zero-trust cws tenant-structures nodes bulk-apply \
     --structure-id <STRUCTURE_ID> \
     --creates "$(cat nodes.json)" \
     --updates '[]' \
     --deletes '[]'
   ```

### Node import format

Use a JSON object keyed by each node's native resource ID. Each value contains `node_kind`, an optional `name`, and `parent` for a child node. Do not add a `native_id` field inside the value.

This AWS example places an account under a root. Replace the example IDs with your resource IDs:

*nodes.jsonjson*

```json
{
	"r-example": {
		"node_kind": "root",
		"name": "Example organization"
	},
	"123456789012": {
		"node_kind": "account",
		"name": "Production account",
		"parent": "r-example"
	}
}
```

AWS supports `root`, `ou`, and `account` nodes. Cloudflare supports `org`, `account`, and `zone` nodes. Native IDs must be unique, and each parent must exist in the structure.

### Edit nodes

Open an existing tenant structure to add, edit, or delete nodes in **Table view**. Select **Save** to apply the changes. **JSON view** is read-only.

Policies read mounted nodes by native ID. For example, `data.tenant.aws.production.nodes["123456789012"]` returns the example account node.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/policy-reference/#page","headline":"Manage policy reference resources","description":"Create reusable Rego modules, JSON metadata, and tenant structures for Cloud Workload Security policies.","url":"https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/policy-reference/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/policy-reference/og.png?v=0f427c51826a0cb4","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
