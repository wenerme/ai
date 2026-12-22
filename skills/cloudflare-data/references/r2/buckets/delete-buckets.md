---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Empty all objects from an R2 bucket and permanently delete it.
title: Delete buckets
image: https://developers.cloudflare.com/r2/buckets/delete-buckets/og.png?v=8521b26ac883fa76
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/r2/llms.txt
> Use this file to discover all available pages before exploring further.

# Delete buckets

To delete an R2 bucket, you must first remove all objects from it. Once the bucket is empty, you can delete it.

## Empty a bucket

Emptying a bucket deletes the objects inside it without deleting the bucket itself.

Objects removed during this process cannot be recovered. If your bucket has [bucket lock rules](https://developers.cloudflare.com/r2/buckets/bucket-locks/), you must remove them before emptying the bucket.

You can empty a bucket in various ways.

### Dashboard

The dashboard provides an **Empty Bucket** action that handles this for you, regardless of how many objects the bucket contains. For large buckets, the operation runs in the background and the dashboard displays progress until all objects have been removed.

1. In the Cloudflare dashboard, go to the **R2 object storage** page. [Go to **Overview** ↗](https://dash.cloudflare.com/?to=/:account/r2/overview)
2. Select the bucket you want to empty.
3. Go to the **Settings** tab.
4. Scroll to the **Empty Bucket** section.
5. Select **Empty**.
6. Confirm the action in the dialog that appears.

Caution

Emptying a bucket is irreversible. All objects in the bucket are permanently deleted.

### Object lifecycle rules

You can configure an [object lifecycle rule](https://developers.cloudflare.com/r2/buckets/object-lifecycles/) that expires all objects in the bucket.

1. Add a lifecycle rule with no prefix filter and an expiration of 1 day.
2. Wait for the rule to take effect. Objects are typically removed within 24 hours, but large buckets may take longer.
3. After the bucket is empty, remove the lifecycle rule.

Note

Objects uploaded while the lifecycle rule is active are also subject to expiration. Remove the rule as soon as the bucket is empty to avoid deleting new objects.

#### CLI

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

[`cf r2 buckets lifecycle replace`](https://developers.cloudflare.com/r2/reference/cli-commands/#cf-r2-buckets-lifecycle-replace) replaces the entire ruleset. To keep your existing rules, including the default rule that aborts incomplete multipart uploads, start by saving the current rules to a file:

```sh
cf r2 buckets lifecycle get <BUCKET_NAME> > lifecycle.json
```

Add the following rule to the `rules` array in `lifecycle.json` without removing any existing rules. If `expire-all` is already in use, choose a different ID.

```json
{
  "id": "expire-all",
  "enabled": true,
  "conditions": { "prefix": "" },
  "deleteObjectsTransition": {
    "condition": { "type": "Age", "maxAge": 86400 }
  }
}
```

Apply the complete ruleset:

```sh
cf r2 buckets lifecycle replace <BUCKET_NAME> --body "$(cat lifecycle.json)"
```

After the bucket is empty, fetch the current rules again. Remove only the temporary rule from the file, then run the `replace` command again with all remaining rules.

Wrangler

Add a lifecycle rule that expires all objects after 1 day:

```sh
npx wrangler r2 bucket lifecycle add <BUCKET_NAME> --expire-days 1
```

After the bucket is empty, remove the rule:

```sh
npx wrangler r2 bucket lifecycle remove <BUCKET_NAME> --id <RULE_ID>
```

For the full list of lifecycle commands, refer to [R2 CLI commands](https://developers.cloudflare.com/r2/reference/cli-commands/). You can also configure lifecycle rules using the S3 API or the dashboard. For more information, refer to [Object lifecycles](https://developers.cloudflare.com/r2/buckets/object-lifecycles/).

### Background delete job

You can submit a background delete job with the Cloudflare CLI (`cf`), but not with Wrangler. If the bucket has [event notifications](https://developers.cloudflare.com/r2/buckets/event-notifications/) configured, the job fails with HTTP `409` (error code `10083`). To keep the notification rules, [delete the objects in batches](#other-approaches) instead.

Before starting the job, stop writes to the bucket and abort any in-progress [multipart uploads](https://developers.cloudflare.com/r2/objects/upload-objects/#multipart-upload). A job that completes synchronously does not abort them. Do not resume writes or start new uploads while the job is running.

Submit the job with [`cf r2 buckets jobs create`](https://developers.cloudflare.com/r2/reference/cli-commands/#cf-r2-buckets-jobs-create):

```sh
cf r2 buckets jobs create <BUCKET_NAME> --job-type prefixDelete --prefix ""
```

Use the returned job ID to check its status with [`cf r2 buckets jobs get`](https://developers.cloudflare.com/r2/reference/cli-commands/#cf-r2-buckets-jobs-get):

```sh
cf r2 buckets jobs get <JOB_ID> --bucket-name <BUCKET_NAME>
```

Wait for the job to complete successfully before deleting the bucket.

### Other approaches

You can also write a script that lists and deletes objects in batches using the [S3 API](https://developers.cloudflare.com/r2/api/s3/api/) or [Workers API](https://developers.cloudflare.com/r2/api/workers/workers-api-usage/), or use [rclone](https://developers.cloudflare.com/r2/examples/rclone/) to remove objects from the command line.

## Delete a bucket

Once a bucket is empty, you can permanently delete it. Deleting a bucket removes the bucket and all of its configuration, including lifecycle rules, CORS settings, event notifications, and custom domains.

You can delete a bucket in various ways.

### Dashboard

1. In the Cloudflare dashboard, go to the **R2 object storage** page. [Go to **Overview** ↗](https://dash.cloudflare.com/?to=/:account/r2/overview)
2. Select the bucket you want to delete.
3. Go to the **Settings** tab.
4. Scroll to the **Delete Bucket** section. If the bucket is not empty, select **Empty Bucket** first to clear all objects.
5. Select **Delete**.
6. Confirm the action in the dialog that appears.

### CLI

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Use the [`cf r2 buckets delete`](https://developers.cloudflare.com/r2/reference/cli-commands/#cf-r2-buckets-delete) command to delete an empty bucket:

```sh
cf r2 buckets delete <BUCKET_NAME>
```

Wrangler

Use the [`r2 bucket delete`](https://developers.cloudflare.com/workers/wrangler/commands/r2/#r2-bucket-delete) command to delete an empty bucket:

```sh
npx wrangler r2 bucket delete <BUCKET_NAME>
```

The command fails if the bucket still contains objects. Empty the bucket before running this command.

### API

Use the [delete bucket API endpoint](https://developers.cloudflare.com/api/resources/r2/subresources/buckets/methods/delete/) to delete an empty bucket:

```sh
curl -X DELETE "https://api.cloudflare.com/client/v4/accounts/<ACCOUNT_ID>/r2/buckets/<BUCKET_NAME>" \
  -H "Authorization: Bearer <API_TOKEN>"
```

If the bucket is in a [jurisdiction](https://developers.cloudflare.com/r2/reference/data-location/#jurisdictional-restrictions), include the `cf-r2-jurisdiction` header:

```sh
curl -X DELETE "https://api.cloudflare.com/client/v4/accounts/<ACCOUNT_ID>/r2/buckets/<BUCKET_NAME>" \
  -H "Authorization: Bearer <API_TOKEN>" \
  -H "cf-r2-jurisdiction: eu"
```

## Behavior

- A bucket must be completely empty before it can be deleted. Attempting to delete a bucket that contains objects returns an error.
- You cannot empty a bucket that has [bucket lock rules](https://developers.cloudflare.com/r2/buckets/bucket-locks/). Remove all lock rules before emptying the bucket.
- [Event notifications](https://developers.cloudflare.com/r2/buckets/event-notifications/) configured on the bucket are removed when the bucket is deleted.
- If you use a [custom domain](https://developers.cloudflare.com/r2/buckets/public-buckets/#custom-domains) with the bucket, remove the domain association before or after deletion to avoid dangling DNS records.

## Related resources

### [Delete objects](https://developers.cloudflare.com/r2/objects/delete-objects/)

Delete individual objects or folders from an R2 bucket.

### [Bucket locks](https://developers.cloudflare.com/r2/buckets/bucket-locks/)

Prevent accidental deletion by setting retention policies on objects.

### [Object lifecycles](https://developers.cloudflare.com/r2/buckets/object-lifecycles/)

Automatically expire objects after a specified period instead of emptying manually.

### [Create buckets](https://developers.cloudflare.com/r2/buckets/create-buckets/)

Create a new R2 bucket after deleting an existing one.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/r2/buckets/delete-buckets/#page","headline":"Delete buckets","description":"Empty all objects from an R2 bucket and permanently delete it.","url":"https://developers.cloudflare.com/r2/buckets/delete-buckets/","inLanguage":"en","image":"https://developers.cloudflare.com/r2/buckets/delete-buckets/og.png?v=8521b26ac883fa76","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
