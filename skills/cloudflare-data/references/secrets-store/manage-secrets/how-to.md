---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Create, update, duplicate, and delete secrets using the dashboard, CLI, or API.
title: How to
image: https://developers.cloudflare.com/secrets-store/manage-secrets/how-to/og.png?v=3aba431a8a421018
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/secrets-store/llms.txt
> Use this file to discover all available pages before exploring further.

# How to

Refer to the sections below to learn about common actions you might want to take when managing your data in Secrets Store.

You must have a [Super Administrator or Secrets Store Admin role](https://developers.cloudflare.com/secrets-store/access-control/) within your Cloudflare account.

## Manage via CLI

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

The [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) manages remote Secrets Store secrets from the command line by default (no `--remote` flag required). Sign in with `cf auth login`, list your account stores with `cf secrets-store stores list` to get your `<STORE_ID>`, and list secrets with `cf secrets-store secrets list --store-id <STORE_ID>` to get a `<SECRET_ID>`. Refer to [CLI commands](https://developers.cloudflare.com/secrets-store/cli-commands/) for the full command list.

Wrangler

[Wrangler](https://developers.cloudflare.com/workers/wrangler/) is a command-line interface (CLI) that allows you to manage [Cloudflare Workers](https://developers.cloudflare.com/workers/) projects. By default, Wrangler targets local development state; append `--remote` to manage production secrets. Refer to [CLI commands](https://developers.cloudflare.com/secrets-store/cli-commands/#secrets-store-secret) for guidance on how to use it with Secrets Store.

## Create a secret

1. In the Cloudflare dashboard, go to the **Secrets Store** page. [Go to **Secrets Store** ↗](https://dash.cloudflare.com/?to=/:account/secrets-store)
2. Select **Create secret**.
3. Fill in the required fields. Note that, once the secret is saved, the secret value will no longer be available for viewing.
4. (Optional) Select **Add additional secret** to create more than one secret at a time.
5. Select **Save** to confirm.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Find your store ID in the [Secrets Store page ↗︎](https://dash.cloudflare.com/?to=/:account/secrets-store) or run `cf secrets-store stores list`. A secret `name` cannot contain spaces.

Pass a JSON array of secret objects (`name`, `value`, `scopes`, and optional `comment`) via `--body` using a temporary file so secret values do not appear in shell history (refer to [CLI commands](https://developers.cloudflare.com/secrets-store/cli-commands/#cf-secrets-store-secrets-create) for the full `secrets.json` format and cleanup steps):

```sh
cf secrets-store secrets create <STORE_ID> --body "$(cat secrets.json)"
```

Add more objects to the JSON array to create multiple secrets in a single request.

Wrangler

Find your store ID in the [Secrets Store page ↗︎](https://dash.cloudflare.com/?to=/:account/secrets-store) or run `npx wrangler secrets-store store list --remote`. A secret `name` cannot contain spaces.

npmyarnpnpm

```
npx wrangler secrets-store secret create <STORE_ID> --name <MY_SECRET_NAME> --scopes workers --remote
```

```
yarn wrangler secrets-store secret create <STORE_ID> --name <MY_SECRET_NAME> --scopes workers --remote
```

```
pnpm wrangler secrets-store secret create <STORE_ID> --name <MY_SECRET_NAME> --scopes workers --remote
```

Wrangler prompts for the secret value interactively so the value does not appear in shell history. Omit `--remote` to create a local development secret.

Note

A secret `name` cannot contain spaces. Refer to [Secrets Store API](https://developers.cloudflare.com/api/resources/secrets_store/) for the full API documentation.

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Secrets Store Write</code>

</details>

*Create a secretbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/secrets_store/stores/$STORE_ID/secrets" \
	--request POST \
	--header "X-Auth-Email: $CLOUDFLARE_EMAIL" \
	--header "X-Auth-Key: $CLOUDFLARE_API_KEY" \
	--json '[
		{
				"name": "<MY_SECRET_NAME>",
				"value": "<SECRET_VALUE>",
				"scopes": [
						"workers"
				],
				"comment": ""
		},
		{
				"name": "<MY_SECRET_NAME_2>",
				"value": "<SECRET_VALUE>",
				"scopes": [
						"workers"
				],
				"comment": ""
		}
	]'
```

## Duplicate a secret

Duplicate a secret to keep the same secret value but change name, scope, or comments.

1. In the Cloudflare dashboard, go to the **Secrets Store** page. [Go to **Secrets Store** ↗](https://dash.cloudflare.com/?to=/:account/secrets-store)
2. Search for the secret you would like to duplicate within the existing secrets list.
3. Select the three dots next to the secret and choose **Duplicate**.
4. Edit the **Secret name**, **Permission scope**, or **Comment**, according to your needs.
5. Select **Save** to confirm.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Find your store ID with `cf secrets-store stores list` and your secret ID with `cf secrets-store secrets list --store-id <STORE_ID>`. A secret `name` cannot contain spaces.

```sh
cf secrets-store secrets duplicate <SECRET_ID> --store-id <STORE_ID> --name <NEW_DUPLICATE_NAME> --scopes workers --comment "<COMMENT>"
```

Pass `--scopes` with at least one valid scope, and repeat `--scopes` to grant multiple scopes (for example, `--scopes workers --scopes ai_gateway`).

Wrangler

Find your store ID with `npx wrangler secrets-store store list --remote` and your secret ID with `npx wrangler secrets-store secret list <STORE_ID> --remote`. A secret `name` cannot contain spaces.

npmyarnpnpm

```
npx wrangler secrets-store secret duplicate <STORE_ID> --secret-id <SECRET_ID> --name <NEW_DUPLICATE_NAME> --scopes workers --comment "<COMMENT>" --remote
```

```
yarn wrangler secrets-store secret duplicate <STORE_ID> --secret-id <SECRET_ID> --name <NEW_DUPLICATE_NAME> --scopes workers --comment "<COMMENT>" --remote
```

```
pnpm wrangler secrets-store secret duplicate <STORE_ID> --secret-id <SECRET_ID> --name <NEW_DUPLICATE_NAME> --scopes workers --comment "<COMMENT>" --remote
```

Note

A secret `name` cannot contain spaces. Refer to [Secrets Store API](https://developers.cloudflare.com/api/resources/secrets_store/) for the full API documentation.

```bash
curl https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/secrets_store/stores/$STORE_ID/secrets/$SECRET_ID/duplicate \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--header "Content-Type: application/json" \
--data '{
    "name":"<NEW_DUPLICATE_NAME>",
    "scopes":["workers"],
    "comment":""
}'
```

## Edit a secret

Edit a secret to replace an existing value with a new one.

Caution

This action will cause the replacement in all services using the secret.

You can also edit the secret **Permission scope** and **Comment**.

1. In the Cloudflare dashboard, go to the **Secrets Store** page. [Go to **Secrets Store** ↗](https://dash.cloudflare.com/?to=/:account/secrets-store)
2. Search for the secret you would like to edit within the existing secrets list.
3. Select the three dots next to the secret and choose **Edit**.
4. Edit the available fields according to your needs and select **Save** to confirm.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

`cf secrets-store secrets edit` sends a `PATCH` request, so fields you omit remain unchanged.

To update the secret value without placing it in shell history, write the updated fields to a temporary JSON file, pass `--body "$(cat secret-update.json)"`, and remove the file:

*secret-update.jsonjson*

```json
{
	"value": "<NEW_SECRET_VALUE>",
	"scopes": ["workers"],
	"comment": "<NEW_COMMENT>"
}
```

```sh
cf secrets-store secrets edit <SECRET_ID> --store-id <STORE_ID> --body "$(cat secret-update.json)"
rm secret-update.json
```

To update only non-sensitive metadata such as scopes or comments, pass flags directly (repeat `--scopes` for multiple scopes):

```sh
cf secrets-store secrets edit <SECRET_ID> --store-id <STORE_ID> --scopes workers --comment "<NEW_COMMENT>"
```

Wrangler

Find your store ID with `npx wrangler secrets-store store list --remote` and your secret ID with `npx wrangler secrets-store secret list <STORE_ID> --remote`. Omit `--value` to enter the updated secret value at the interactive prompt instead of passing it on the command line:

npmyarnpnpm

```
npx wrangler secrets-store secret update <STORE_ID> --secret-id <SECRET_ID> --scopes workers --comment "<NEW_COMMENT>" --remote
```

```
yarn wrangler secrets-store secret update <STORE_ID> --secret-id <SECRET_ID> --scopes workers --comment "<NEW_COMMENT>" --remote
```

```
pnpm wrangler secrets-store secret update <STORE_ID> --secret-id <SECRET_ID> --scopes workers --comment "<NEW_COMMENT>" --remote
```

Refer to [Secrets Store API](https://developers.cloudflare.com/api/resources/secrets_store/) for the full API documentation.

```bash
curl --request PATCH \
https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/secrets_store/stores/$STORE_ID/secrets/$SECRET_ID \
--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
--header "Content-Type: application/json" \
--data '{
    "comment":"<NEW_COMMENT>",
    "value":"<NEW_SECRET_VALUE>",
    "scopes":["workers"]
}'
```

## Delete a secret

Caution

Before deleting a secret, make sure it is not deployed in your [Workers applications ↗︎](https://dash.cloudflare.com/?to=/:account/workers-and-pages/) or [AI gateways ↗︎](https://dash.cloudflare.com/?to=/:account/ai/ai-gateway).

1. In the Cloudflare dashboard, go to the **Secrets Store** page. [Go to **Secrets Store** ↗](https://dash.cloudflare.com/?to=/:account/secrets-store)
2. Search for the secret you would like to delete within the existing secrets list.
3. Select the three dots next to the secret and choose **Delete**.
4. Type in the secret name and select **Delete** to confirm.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

To delete a single secret, run:

```sh
cf secrets-store secrets delete <SECRET_ID> --store-id <STORE_ID>
```

To delete multiple secrets in one request, use `cf secrets-store secrets bulk-delete` and repeat `--ids`:

```sh
cf secrets-store secrets bulk-delete --store-id <STORE_ID> --ids <SECRET_ID_1> --ids <SECRET_ID_2>
```

Pass `-f` (`--force`) to either command to skip the confirmation prompt in scripts or CI.

Wrangler

To delete a secret, run:

npmyarnpnpm

```
npx wrangler secrets-store secret delete <STORE_ID> --secret-id <SECRET_ID> --remote
```

```
yarn wrangler secrets-store secret delete <STORE_ID> --secret-id <SECRET_ID> --remote
```

```
pnpm wrangler secrets-store secret delete <STORE_ID> --secret-id <SECRET_ID> --remote
```

Refer to [Secrets Store API](https://developers.cloudflare.com/api/resources/secrets_store/) for the full API documentation.

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Secrets Store Write</code>

</details>

*Delete a secretbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/secrets_store/stores/$STORE_ID/secrets/$SECRET_ID" \
	--request DELETE \
	--header "X-Auth-Email: $CLOUDFLARE_EMAIL" \
	--header "X-Auth-Key: $CLOUDFLARE_API_KEY"
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/secrets-store/manage-secrets/how-to/#page","headline":"How to","description":"Create, update, duplicate, and delete secrets using the dashboard, CLI, or API.","url":"https://developers.cloudflare.com/secrets-store/manage-secrets/how-to/","inLanguage":"en","image":"https://developers.cloudflare.com/secrets-store/manage-secrets/how-to/og.png?v=3aba431a8a421018","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
