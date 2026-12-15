---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Save and restore Container filesystems with the Durable Object scheduling policy.
title: Use snapshots
image: https://developers.cloudflare.com/containers/guides/snapshots/og.png?v=74144dfc758483da
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/containers/llms.txt
> Use this file to discover all available pages before exploring further.

# Use snapshots

Snapshots let you save point-in-time filesystem state from a running [Container](https://developers.cloudflare.com/containers/). The examples on this page use the [Durable Object Container API](https://developers.cloudflare.com/containers/api/durable-object-container/).

Container snapshots are in public beta.

Scheduling policy requirement

Snapshots are only supported by Container applications that use the [`durable_object` scheduling policy](https://developers.cloudflare.com/containers/configuration/scheduling-policy/#use-the-durable-object-scheduling-policy). Applications that use the `default` scheduling policy cannot create or restore snapshots.

## Create a container snapshot

Use `snapshotContainer()` to capture the full container filesystem. Snapshots are immutable. If you restore a snapshot and then change files, create a new snapshot to persist those changes.

Snapshot image compatibility

Snapshots capture the Container's complete filesystem state, but not its memory or running processes. A snapshot is tied to the Container image version it was created from and is not portable to a different image. After updating the image, create a new snapshot from a Container running that image.

The returned snapshot handle is a plain data object. You can store it and restore it later, including from another Durable Object:

*src/index.jsjs*

```js
import { DurableObject } from "cloudflare:workers";

export class MyDurableObject extends DurableObject {
	async saveContainer() {
		const containerSnapshot = await this.ctx.container.snapshotContainer({
			name: "before-upgrade",
		});

		await this.ctx.storage.put("containerSnapshot", containerSnapshot);
	}
}
```

*src/index.tsts*

```ts
import { DurableObject } from "cloudflare:workers";

export class MyDurableObject extends DurableObject {
	async saveContainer() {
		const containerSnapshot = await this.ctx.container.snapshotContainer({
			name: "before-upgrade",
		});

		await this.ctx.storage.put("containerSnapshot", containerSnapshot);
	}
}
```

## Restore a container snapshot

Load the saved snapshot handle. Then, pass it to `this.ctx.container.start()` when you start another container:

*src/index.jsjs*

```js
import { DurableObject } from "cloudflare:workers";

export class MyDurableObject extends DurableObject {
	async restoreContainer() {
		const containerSnapshot = await this.ctx.storage.get("containerSnapshot");

		if (!containerSnapshot) {
			return;
		}

		this.ctx.container.start({ containerSnapshot, enableInternet: false });
	}
}
```

*src/index.tsts*

```ts
import { DurableObject } from "cloudflare:workers";

export class MyDurableObject extends DurableObject {
	async restoreContainer() {
		const containerSnapshot =
			await this.ctx.storage.get<ContainerSnapshot>("containerSnapshot");

		if (!containerSnapshot) {
			return;
		}

		this.ctx.container.start({ containerSnapshot, enableInternet: false });
	}
}
```

## Manage snapshots

Use the Cloudflare CLI (`cf`) or the [Cloudflare API](https://developers.cloudflare.com/api/containers/snapshots/) to list, get, and delete the snapshots in your account. The [API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) needs the **Containers Read** permission to list or get snapshots, and the **Containers Write** permission to delete them.

A snapshot is stored in the same managed registry as the Container image it was created from. You cannot choose a different jurisdiction for a snapshot. For more information, refer to [Placement](https://developers.cloudflare.com/containers/concepts/placement/#jurisdiction). If your image is in a regional managed registry, pass `--jurisdiction` in the CLI or the `jurisdiction` query parameter in the API (`eu`, `fedramp`, or `us`). Omit it to use the default managed registry.

### List snapshots

Run [`cf containers snapshots list`](https://developers.cloudflare.com/workers/wrangler/commands/containers/#cf-containers-snapshots-list):

```sh
cf containers snapshots list
```

*List snapshotsbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/containers/snapshots?per_page=100" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

Snapshots are grouped by application, newest first within each application. A new snapshot can take up to a minute to appear in the list, and a deleted snapshot can take up to a minute to disappear. The CLI and API accept these options:

| API parameter | CLI flag | Description |
| --- | --- | --- |
| `application_id` | `--application-id` | Filter results to snapshots created by a single Container application |
| `per_page` | `--per-page` | Maximum number of snapshots to return per page, from `1` to `1000` (defaults to `100`) |
| `page_token` | `--page-token` | Opaque cursor from the `result_info.next_page_token` field of a previous response to get the next page |
| `jurisdiction` | `--jurisdiction` | Managed registry jurisdiction to query (`eu`, `fedramp`, or `us`) |

Each response returns a page of snapshot objects in `result` and pagination metadata in `result_info`:

```json
{
	"success": true,
	"errors": [],
	"messages": [],
	"result": [
		{
			"id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
			"parent_snapshot_id": null,
			"application_id": "f1e2d3c4b5a64987876543210fedcba9",
			"snapshot_type": "rootfs",
			"dir_id": null,
			"image_ref": "registry.cloudflare.com/00000000000000000000000000000000/my-app@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
			"image_digest": "sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
			"blob_size_bytes": 4728,
			"created_at": "2026-01-15T12:00:00Z"
		}
	],
	"result_info": {
		"per_page": 100,
		"next_page_token": "..."
	}
}
```

### Get a snapshot

Run [`cf containers snapshots get`](https://developers.cloudflare.com/workers/wrangler/commands/containers/#cf-containers-snapshots-get) with the snapshot ID:

```sh
cf containers snapshots get <SNAPSHOT_ID>
```

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Workers Containers Write</code>
- <code>Workers Containers Read</code>

</details>

*Get a snapshotbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/containers/snapshots/$SNAPSHOT_ID" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

The response returns the snapshot object in `result`. If no snapshot matches that ID, the API returns `404 Not Found` with `SNAPSHOT_NOT_FOUND`.

### Delete a snapshot

Deletion is permanent

Deleting a snapshot permanently removes its stored filesystem data and cannot be undone. Running Containers that were already started from the snapshot continue to run, but future `ctx.container.start()` calls that reference the deleted snapshot will fail.

Run [`cf containers snapshots delete`](https://developers.cloudflare.com/workers/wrangler/commands/containers/#cf-containers-snapshots-delete) with the snapshot ID. `cf` asks for confirmation before it deletes the snapshot. Pass `--force` to skip the prompt, for example in scripts.

```sh
cf containers snapshots delete <SNAPSHOT_ID>
```

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Workers Containers Write</code>

</details>

*Delete a snapshotbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/containers/snapshots/$SNAPSHOT_ID" \
	--request DELETE \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

A successful deletion returns `200 OK` with the `id` of the deleted snapshot and `bytes_reclaimed` (the bytes removed from the registry):

```json
{
	"success": true,
	"errors": [],
	"messages": [],
	"result": {
		"id": "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
		"bytes_reclaimed": 4728
	}
}
```

Deleting a large snapshot can take longer than one request. In that case, the API returns `202 Accepted` with the same body, and the deletion continues in the background. Repeat the request to check progress. A `404 Not Found` after a `202 Accepted` means the deletion finished.

The API rejects the deletion with `409 Conflict` and leaves the snapshot unchanged in these cases:

- `SNAPSHOT_HAS_CHILDREN`: other snapshots are built on top of this snapshot. The error includes their IDs in `child_ids`. Delete the child snapshots first, then delete the parent snapshot.
- `SNAPSHOT_IN_USE`: a Container is currently loading data from this snapshot. The error includes an `expires_at` time. Retry after that time.

For automatic expiration details, refer to [Understand retention](#understand-retention).

## Understand retention

Snapshots have an implicit [30-day time-to-live](https://developers.cloudflare.com/containers/platform/limits/#snapshot-limits). Each restore refreshes that time-to-live.

You cannot set a custom time-to-live yet.

## Related resources

- [Containers Snapshots API](https://developers.cloudflare.com/api/containers/snapshots/) - Full REST API reference for listing, inspecting, and deleting snapshots
- [Scheduling Policies](https://developers.cloudflare.com/containers/configuration/scheduling-policy/) - Choose how Container instances are configured and updated
- [Durable Object Container API](https://developers.cloudflare.com/containers/api/durable-object-container/) - Full `ctx.container` API reference
- [Lifecycle of a Container](https://developers.cloudflare.com/containers/concepts/architecture/) - Understand startup, sleep, and shutdown behavior

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/containers/guides/snapshots/#page","headline":"Use snapshots","description":"Save and restore Container filesystems with the Durable Object scheduling policy.","url":"https://developers.cloudflare.com/containers/guides/snapshots/","inLanguage":"en","image":"https://developers.cloudflare.com/containers/guides/snapshots/og.png?v=74144dfc758483da","dateModified":"2026-12-11","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
