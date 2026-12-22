---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Send messages to Cloudflare Queues when objects in your R2 bucket change.
title: Event notifications
image: https://developers.cloudflare.com/r2/buckets/event-notifications/og.png?v=1e5b6563416107fe
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/r2/llms.txt
> Use this file to discover all available pages before exploring further.

# Event notifications

Event notifications send messages to your [queue](https://developers.cloudflare.com/queues/) when data in your R2 bucket changes. You can consume these messages with a [consumer Worker](https://developers.cloudflare.com/queues/reference/how-queues-works/#create-a-consumer-worker) or [pull over HTTP](https://developers.cloudflare.com/queues/configuration/pull-consumers/) from outside of Cloudflare Workers.

## Get started with event notifications

### Prerequisites

Before getting started, you will need:

- An existing R2 bucket. If you do not already have an existing R2 bucket, refer to [Create buckets](https://developers.cloudflare.com/r2/buckets/create-buckets/).
- An existing queue. If you do not already have a queue, refer to [Create a queue](https://developers.cloudflare.com/queues/get-started/#2-create-a-queue).
- A [consumer Worker](https://developers.cloudflare.com/queues/reference/how-queues-works/#create-a-consumer-worker) or [HTTP pull](https://developers.cloudflare.com/queues/configuration/pull-consumers/) enabled on your Queue.

### Enable event notifications via Dashboard

1. In the Cloudflare dashboard, go to the **R2 object storage** page. [Go to **Overview** ↗](https://dash.cloudflare.com/?to=/:account/r2/overview)
2. Select the bucket you'd like to add an event notification rule to.
3. Switch to the **Settings** tab, then scroll down to the **Event notifications** card.
4. Select **Add notification** and choose the queue you'd like to receive notifications and the [type of events](https://developers.cloudflare.com/r2/buckets/event-notifications/#event-types) that will trigger them.
5. Select **Add notification**.

### Enable event notifications via CLI

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

1. [Install the Cloudflare CLI ( `cf`)](https://developers.cloudflare.com/cf/get-started/) and log in to your Cloudflare account:

   ```sh
   cf auth login
   ```

2. Find your queue ID with `cf queues list`, then add [event notification rules](https://developers.cloudflare.com/r2/buckets/event-notifications/#event-notification-rules) with [`cf r2 buckets event-notifications create`](https://developers.cloudflare.com/r2/reference/cli-commands/#cf-r2-buckets-event-notifications-create). Specify trigger actions (such as `PutObject`, `CopyObject`, `CompleteMultipartUpload`, `DeleteObject`, or `LifecycleDeletion`) in `--rules`. For an unfiltered rule, use this command. To filter by prefix or suffix, use one of the examples after this step instead.

   ```sh
   cf r2 buckets event-notifications create <QUEUE_ID> \
     --bucket-name <BUCKET_NAME> \
     --rules '[{"actions":["PutObject","CopyObject","CompleteMultipartUpload"]}]'
   ```

The `create` command adds rules rather than replacing them. If you already added an unfiltered rule for the same queue and actions, R2 rejects a filtered rule that overlaps it. Find the unfiltered rule's ID, then [delete only that rule](https://developers.cloudflare.com/r2/reference/cli-commands/#cf-r2-buckets-event-notifications-delete). Omitting `--rule-ids` deletes all rules for that bucket and queue.

```sh
cf r2 buckets event-notifications get <QUEUE_ID> --bucket-name <BUCKET_NAME>
cf r2 buckets event-notifications delete <QUEUE_ID> --bucket-name <BUCKET_NAME> --rule-ids <RULE_ID>
```

To filter by `prefix` or `suffix`, choose one of these examples or pass the contents of a JSON file with `--rules "$(cat rules.json)"`:

```sh
# Filter using prefix
cf r2 buckets event-notifications create <QUEUE_ID> \
  --bucket-name <BUCKET_NAME> \
  --rules '[{"actions":["PutObject","CopyObject","CompleteMultipartUpload"],"prefix":"<PREFIX_VALUE>"}]'

# Filter using suffix
cf r2 buckets event-notifications create <QUEUE_ID> \
  --bucket-name <BUCKET_NAME> \
  --rules '[{"actions":["PutObject","CopyObject","CompleteMultipartUpload"],"suffix":"<SUFFIX_VALUE>"}]'

# Filter using both prefix and suffix
cf r2 buckets event-notifications create <QUEUE_ID> \
  --bucket-name <BUCKET_NAME> \
  --rules '[{"actions":["PutObject","CopyObject","CompleteMultipartUpload"],"prefix":"<PREFIX_VALUE>","suffix":"<SUFFIX_VALUE>"}]'
```

Wrangler

1. Install [`npm` ↗︎](https://docs.npmjs.com/getting-started) and [Wrangler, the Developer Platform CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/).
2. Log in to Wrangler with the [`wrangler login` command](https://developers.cloudflare.com/workers/wrangler/commands/general/#login).
3. Add an [event notification rule](https://developers.cloudflare.com/r2/buckets/event-notifications/#event-notification-rules) to your bucket by running the [`r2 bucket notification create` command](https://developers.cloudflare.com/workers/wrangler/commands/r2/#r2-bucket-notification-create):

   ```sh
   npx wrangler r2 bucket notification create <BUCKET_NAME> --event-type <EVENT_TYPE> --queue <QUEUE_NAME>
   ```

To add filtering based on `prefix` or `suffix`, use the `--prefix` or `--suffix` flag, respectively:

```sh
# Filter using prefix
npx wrangler r2 bucket notification create <BUCKET_NAME> --event-type <EVENT_TYPE> --queue <QUEUE_NAME> --prefix "<PREFIX_VALUE>"

# Filter using suffix
npx wrangler r2 bucket notification create <BUCKET_NAME> --event-type <EVENT_TYPE> --queue <QUEUE_NAME> --suffix "<SUFFIX_VALUE>"

# Filter using prefix and suffix. Both conditions will be used for filtering
npx wrangler r2 bucket notification create <BUCKET_NAME> --event-type <EVENT_TYPE> --queue <QUEUE_NAME> --prefix "<PREFIX_VALUE>" --suffix "<SUFFIX_VALUE>"
```

For a more complete step-by-step example, refer to the [Log and store upload events in R2 with event notifications](https://developers.cloudflare.com/r2/tutorials/upload-logs-event-notifications/) example.

## Event notification rules

Event notification rules determine the [event types](https://developers.cloudflare.com/r2/buckets/event-notifications/#event-types) that trigger notifications and optionally enable filtering based on object `prefix` and `suffix`. You can have up to 100 event notification rules per R2 bucket.

## Event types

| Event type | Description | Trigger actions |
| --- | --- | --- |
| `object-create` | Triggered when new objects are created or existing objects are overwritten. | <ul><li>`PutObject`</li><li>`CopyObject`</li><li>`CompleteMultipartUpload`</li></ul> |
| `object-delete` | Triggered when an object is explicitly removed from the bucket. | <ul><li>`DeleteObject`</li><li>`LifecycleDeletion`</li></ul> |

## Message format

Queue consumers receive notifications as [Messages](https://developers.cloudflare.com/queues/configuration/javascript-apis/#message). The following is an example of the body of a message that a consumer Worker will receive:

```json
{
	"account": "3f4b7e3dcab231cbfdaa90a6a28bd548",
	"action": "CopyObject",
	"bucket": "my-bucket",
	"object": {
		"key": "my-new-object",
		"size": 65536,
		"eTag": "c846ff7a18f28c2e262116d6e8719ef0"
	},
	"eventTime": "2024-05-24T19:36:44.379Z",
	"copySource": {
		"bucket": "my-bucket",
		"object": "my-original-object"
	}
}
```

### Properties

| Property | Type | Description |
| --- | --- | --- |
| `account` | String | The Cloudflare account ID that the event is associated with. |
| `action` | String | The type of action that triggered the event notification. Example actions include: `PutObject`, `CopyObject`, `CompleteMultipartUpload`, `DeleteObject`. |
| `bucket` | String | The name of the bucket where the event occurred. |
| `object` | Object | A nested object containing details about the object involved in the event. |
| `object.key` | String | The key (or name) of the object within the bucket. |
| `object.size` | Number | The size of the object in bytes. Note: not present for object-delete events. |
| `object.eTag` | String | The entity tag (eTag) of the object. Note: not present for object-delete events. |
| `eventTime` | String | The time when the action that triggered the event occurred. |
| `copySource` | Object | A nested object containing details about the source of a copied object. Note: only present for events triggered by `CopyObject`. |
| `copySource.bucket` | String | The bucket that contained the source object. |
| `copySource.object` | String | The name of the source object. |

## Notes

- Queues [per-queue message throughput](https://developers.cloudflare.com/queues/platform/limits/) is currently 5,000 messages per second. If your workload produces more than 5,000 notifications per second, we recommend splitting notification rules across multiple queues.
- Rules without prefix/suffix apply to all objects in the bucket.
- Overlapping or conflicting rules that could trigger multiple notifications for the same event are not allowed. For example, if you have an `object-create` (or `PutObject` action) rule without a prefix and suffix, then adding another `object-create` (or `PutObject` action) rule with a prefix like `images/` could trigger more than one notification for a single upload, which is invalid.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/r2/buckets/event-notifications/#page","headline":"Event notifications","description":"Send messages to Cloudflare Queues when objects in your R2 bucket change.","url":"https://developers.cloudflare.com/r2/buckets/event-notifications/","inLanguage":"en","image":"https://developers.cloudflare.com/r2/buckets/event-notifications/og.png?v=1e5b6563416107fe","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
