---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Control domain access for Cloud Workload Security deployments and create or rotate Basic Auth credential secrets.
title: Manage traffic scope
image: https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/manage-traffic-scope/og.png?v=23e090d53d1bde2e
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Manage traffic scope

Domain access control lists (ACLs) control which destinations a deployment can reach. Use the Basic Auth page to manage credentials and their secrets. To understand how these controls relate to request policies, refer to [Request Validation](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/concepts/request-validation/).

You need access to manage Cloud Workload Security in your account.

## Create a domain ACL

A domain ACL contains domain-specific actions and a default action. The default action applies when no domain entry matches.

1. In the Cloudflare dashboard, select your account and go to **Cloud Workload Security** > **Traffic scope** > **Domain ACLs**. [Go to **Domain ACLs** ↗](https://dash.cloudflare.com/?to=/:account/one/cloud-workload-security/domain-acls)
2. Select **Add a domain ACL** and enter a **Name**.
3. Choose **Allow** or **Block** for **Default action**.
4. In **Domains**, select **Add domain**. Enter a **Domain** and choose its **Action**. For example, block `api.example.com` with a default action of **Allow**.
5. Select **Add a domain ACL** to save the list.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloud Workload Security Write** permission.

1. Create the domain ACL with [`cf zero-trust cws domain-acls create`](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/cli-commands/#cf-zero-trust-cws-domain-acls-create):

   ```sh
   cf zero-trust cws domain-acls create \
     --name "block-example-api" \
     --default-action ALLOW \
     --entries '[{"domain":"api.example.com","action":"BLOCK"}]'
   ```

   - `--default-action`: **Default action**. `ALLOW` or `BLOCK`.
   - `--entries`: **Domains**. Each entry has a `domain` and an `action` of `ALLOW` or `BLOCK`. Each domain can appear only once. Required.
2. Note the `id` in the output. You need it to attach the domain ACL to a deployment.

Use `example.com` for an exact domain match. Use `.example.com` to match the parent domain and its subdomains.

### Overlapping entries

Starting in `cws-proxy` 0.4.0, when more than one entry matches a destination, the most specific entry applies, regardless of the order of the entries:

1. An exact domain, such as `api.example.com`, takes precedence over a parent-domain entry, such as `.example.com`.
2. Between entries of the same kind, the longer domain takes precedence. For example, `.prod.example.com` takes precedence over `.example.com`.
3. If equally specific entries have different actions, **Block** applies.

For example, with a default action of **Allow**, an entry that blocks `.example.com` and an entry that allows `api.example.com` let the proxy reach `api.example.com` while blocking `www.example.com`.

Earlier proxy versions apply the first matching entry. Review domain ACLs with overlapping entries before upgrading.

## Attach a domain ACL

1. In the Cloudflare dashboard, go to **Cloud Workload Security** > **Deployments** and open the deployment. [Go to **Deployments** ↗](https://dash.cloudflare.com/?to=/:account/one/cloud-workload-security/deployments)
2. In **Domain ACL**, select from the list and select **Save**.
3. After the proxy refreshes its configuration, test an allowed destination and a blocked destination through it.

[`cf zero-trust cws deployments update`](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/cli-commands/#cf-zero-trust-cws-deployments-update) replaces the whole deployment, so you must pass its current settings along with your changes.

1. Get the current settings of the deployment:

   ```sh
   cf zero-trust cws deployments get <DEPLOYMENT_ID>
   ```

2. Update the deployment with its current values from step 1, and set `--domain-acl-id`:

   ```sh
   cf zero-trust cws deployments update <DEPLOYMENT_ID> \
     --name "<NAME>" \
     --description "<DESCRIPTION>" \
     --policy-set-ids <POLICY_SET_ID> \
     --default-mode <DEFAULT_MODE> \
     --basic-auth-credential-ids <CREDENTIAL_ID> \
     --domain-acl-id <DOMAIN_ACL_ID> \
     --on-error-action <ON_ERROR_ACTION> \
     --rego-raise-error <REGO_RAISE_ERROR> \
     --tags '{"<KEY>":"<VALUE>"}'
   ```

   Omitted `--description` and `--tags` values are cleared, and omitted `--on-error-action` and `--rego-raise-error` values reset to `BLOCK` and `true`. To detach the domain ACL, omit `--domain-acl-id`.
3. After the proxy refreshes its configuration, test an allowed destination and a blocked destination through it.

An ACL allow decision permits the connection. CWS policies can still block API requests on that connection.

To detach the list, select **None** in **Domain ACL** and select **Save**. Detach an ACL from its deployments before deleting it.

## Create a Basic Auth credential

Basic Auth credentials are separate from the Cloudflare API token used in your proxy configuration.

1. In the Cloudflare dashboard, go to **Cloud Workload Security** > **Traffic scope** > **Credentials** > **Basic Auth**. [Go to **Basic Auth credentials** ↗](https://dash.cloudflare.com/?to=/:account/one/cloud-workload-security/credentials/basic-auth)
2. Select **Create credential** and enter a **Username**. Use printable characters without spaces or colons.
3. In **Secrets**, select **Add a secret**. Enter **Password** and **Confirm password**. Optionally, set an **Expiration**.
4. In the dialog, select **Add a secret**, then select **Create credential** to save the credential and its initial secret.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloud Workload Security Write** permission.

1. Create the credential with [`cf zero-trust cws basic-auth-credentials create`](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/cli-commands/#cf-zero-trust-cws-basic-auth-credentials-create):

   ```sh
   cf zero-trust cws basic-auth-credentials create --username ci-runner
   ```

   Use printable characters without spaces or colons. Note the `id` in the output.
2. Save the password to a file named `password.txt` so the value does not appear in your shell history. `cf` sends the file contents exactly, so make sure the file does not end with a newline. Then add the initial secret with [`cf zero-trust cws basic-auth-credentials secrets create`](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/cli-commands/#cf-zero-trust-cws-basic-auth-credentials-secrets-create):

   ```sh
   cf zero-trust cws basic-auth-credentials secrets create <CREDENTIAL_ID> \
     --password="$(cat password.txt)" \
     --expires-at 2027-01-01T00:00:00Z
   rm password.txt
   ```

   - `--password`: The password, up to 72 bytes, read from `password.txt`. The password is stored as a one-way hash and is never returned.
   - `--expires-at`: (Optional) **Expiration**, as an RFC 3339 timestamp.

The username is read-only after creation. Open the credential to manage its secrets.

## Rotate a secret

Use this procedure for a credential your clients already use.

1. In **Basic Auth**, open the credential.
2. In **Secrets**, select **Add a secret**. Enter and confirm the new password, set an optional expiration, and select **Add a secret**.
3. Allow the deployment configuration to refresh before updating clients to use the new password. Verify requests from those clients before deleting the old secret.
4. For the old secret, select **Delete** and confirm the deletion.

1) Save the new password to `password.txt`, then add a new secret to the credential:

   ```sh
   cf zero-trust cws basic-auth-credentials secrets create <CREDENTIAL_ID> \
     --password="$(cat password.txt)"
   rm password.txt
   ```

2) Allow the deployment configuration to refresh before updating clients to use the new password. Verify requests from those clients before deleting the old secret.
3) Find the `id` of the old secret:

   ```sh
   cf zero-trust cws basic-auth-credentials secrets list --credential-id <CREDENTIAL_ID>
   ```

4) Delete the old secret with [`cf zero-trust cws basic-auth-credentials secrets delete`](https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/cli-commands/#cf-zero-trust-cws-basic-auth-credentials-secrets-delete):

   ```sh
   cf zero-trust cws basic-auth-credentials secrets delete <SECRET_ID> --credential-id <CREDENTIAL_ID>
   ```

The secret list displays creation and expiration information. It does not display stored passwords.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/manage-traffic-scope/#page","headline":"Manage traffic scope","description":"Control domain access for Cloud Workload Security deployments and create or rotate Basic Auth credential secrets.","url":"https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/manage-traffic-scope/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/cloud-workload-security/guides/manage-traffic-scope/og.png?v=23e090d53d1bde2e","dateModified":"2026-12-19","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
