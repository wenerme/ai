---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Connect the Cloudflare One Client before Windows login in Zero Trust.
title: Connect the Cloudflare One Client before Windows login
image: https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/windows-prelogin/og.png?v=be8ffc2055eed9dd
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Connect the Cloudflare One Client before Windows login

<details>

<summary>

Feature availability

</summary>

| <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/">Client modes</a> | <a href="https://www.cloudflare.com/teams-pricing/">Zero Trust plans ↗︎</a> |
| --- | --- |
| <ul><li>Traffic and DNS mode</li><li>DNS only mode</li><li>Traffic only mode</li><li>Local proxy mode</li></ul> | All plans |

| System | Availability | Minimum WARP version |
| --- | --- | --- |
| Windows | ✅ | 2025.6.1400.0 |
| macOS | ❌ | |
| Linux | ❌ | |
| iOS | ❌ | |
| Android | ❌ | |
| ChromeOS | ❌ | |

</details>

With Cloudflare Zero Trust, you can use an on-premise Active Directory (or similar) server to validate a remote user's Windows login credentials. Before the user enters their Windows login information for the first time, the Cloudflare One Client (formerly WARP) establishes a connection using a service token. This initial connection is not associated with a user identity. Once the user completes the Windows login, the Cloudflare One Client switches to an identity-based session and applies the user registration to all future logins.

## Prerequisites

- Active Directory resources are [connected to Cloudflare](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/).

## 1. Create a service token

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Service credentials** > **Service Tokens**.
2. Select **Create Service Token**.
3. Name the service token. The name allows you to easily identify events related to the token in the logs and to revoke the token individually.
4. Choose a **Service Token Duration**. This sets the expiration date for the token.
5. (Optional) In **Tags**, select **Add tag** and enter a key-value pair, such as `environment: production`. You can add up to five tags.
6. Select **Generate token**. You will see the generated Client ID and Client Secret for the service token, as well as their respective request headers.
7. Copy the Client Secret.

   Caution

   This is the only time Cloudflare Access will display the Client Secret. If you lose the Client Secret, you must generate a new service token.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Service Tokens Write** permission.

1. Create the service token with [`cf zero-trust access service-tokens create`](https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#cf-zero-trust-access-service-tokens-create):

   ```sh
   cf zero-trust access service-tokens create \
     --name "CI/CD token" \
     --duration 8760h \
     --tags '{"environment":"production"}'
   ```

   - `--duration`: The **Service Token Duration**, in hours, for example `8760h` for one year. Use `forever` for a token that does not expire. Defaults to `8760h`.
   - `--tags`: (Optional) Up to five key-value tags.
2. Copy the `client_id` and `client_secret` values in the output.

   Caution

   This is the only time Cloudflare Access will display the Client Secret. If you lose the Client Secret, you must generate a new service token.

1) Make a `POST` request to the [Access Service Tokens](https://developers.cloudflare.com/api/resources/zero_trust/subresources/access/subresources/service_tokens/methods/create/) endpoint:

   ```bash
   curl "https://api.cloudflare.com/client/v4/accounts/%7Baccount_id%7D/access/service_tokens" \
   	--request POST \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
   	--json '{
   		"name": "CI/CD token",
   		"duration": "8760h",
   		"tags": {
   				"environment": "production"
   		}
   	}'
   ```

2) Copy the `client_id` and `client_secret` values returned in the response.

   *Responsejson*



   ```json
   "result": {
   	"client_id": "88bf3b6d86161464f6509f7219099e57.access",
   	"client_secret": "bdd31cbc4dec990953e39163fbbb194c93313ca9f0a6e420346af9d326b1d2a5",
   	"created_at": "2025-09-25T22:26:26Z",
   	"expires_at": "2026-09-25T22:26:26Z",
   	"id": "3537a672-e4d8-4d89-aab9-26cb622918a1",
   	"name": "CI/CD token",
   	"updated_at": "2025-09-25T22:26:26Z",
   	"duration": "8760h",
   	"client_secret_version": 1
   }
   ```

   Caution

   This is the only time Cloudflare Access will display the Client Secret. If you lose the Client Secret, you must generate a new service token.

1. Add the following permission to your [`cloudflare_api_token` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/api_token):
   - `Access: Service Tokens Write`
2. Configure the [`cloudflare_zero_trust_access_service_token` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/zero_trust_access_service_token) resource:

   ```tf
   resource "cloudflare_zero_trust_access_service_token" "example_service_token" {
   	account_id = var.cloudflare_account_id
   	name       = "Example service token"
   	duration  = "8760h"

   	lifecycle {
   		create_before_destroy = true
   	}
   }
   ```

3. Get the Client ID and Client Secret of the service token:<details><summary>

   Example: Output to CLI</summary>

   1. Output the Client ID and Client Secret to the Terraform state file:

      ```tf
      output "example_service_token_client_id" {
      	value     = cloudflare_zero_trust_access_service_token.example_service_token.client_id
      }

      output "example_service_token_client_secret" {
      	value     = cloudflare_zero_trust_access_service_token.example_service_token.client_secret
      	sensitive = true
      }
      ```

   2. Apply the configuration:

      ```sh
      terraform apply
      ```

   3. Read the Client ID and Client Secret:

      ```sh
      terraform output -raw example_service_token_client_id
      ```

      ```sh
      terraform output -raw example_service_token_client_secret
      ```

      </details>

<details><summary>

   Example: Store in HashiCorp Vault</summary>

   ```tf
   	resource "vault_generic_secret" "example_service_token" {
   		path         = "kv/cloudflare/example_service_token"

   		data_json = jsonencode({
   			"CLIENT_ID"     = cloudflare_access_service_token.example_service_token.client_id
   			"CLIENT_SECRET" = cloudflare_access_service_token.example_service_token.client_secret
   		})
   	}
   ```

   </details>

## 2. Create a device enrollment policy

In your [device enrollment permissions](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/device-enrollment/#set-device-enrollment-permissions), create the following policy:

| Rule Action | Rule type | Selector | Value |
| --- | --- | --- | --- |
| Service Auth | Include | Service Token | `<TOKEN-NAME>` |

## 2. (Optional) Restrict access during pre-login

Devices enrolled via a service token are identified by the email address `non_identity@<team-name>.cloudflareaccess.com`. Using this email address, you can apply specific [device profile settings](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/device-profiles/) and [Gateway network policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/) during the pre-login state. For example, you could provide access to only those resources necessary to complete the Windows login and/or device management activities.

<details>

<summary>

Example device profile rule

</summary>

| Selector | Operator | Value | Logic |
| --- | --- | --- | --- |
| User email | in | <code>non_identity@&lt;team-name&gt;.cloudflareaccess.com</code> | And |
| Operating system | is | Windows | |

</details>

<details>

<summary>

Example Gateway network policy

</summary>

| Selector | Operator | Value | Logic |
| --- | --- | --- | --- |
| Destination IP | in list | <code>Active Directory servers</code> | And |
| User email | in | <code>non_identity@&lt;team-name&gt;.cloudflareaccess.com</code> | And |
| Device OS | is | *Windows*, version <code>&gt;= 10.0</code> | |

To add the OS version condition, select **Device OS**, choose *Windows*, and select **Add version** with the <code>&gt;=</code> operator. <a href="https://developers.cloudflare.com/cloudflare-one/traffic-controls/device-attributes/">Device attributes</a> do not require a separate posture check.

| Action |
| --- |
| Allow |

</details>

## 3. Configure the MDM file

To enable the Windows pre-login feature, an MDM file in the following format must be [deployed](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/#windows) on the device. In the following example, the `pre_login` key allows the device to connect using the service token, while `configs` contains your default Zero Trust configuration.

```xml
<dict>
  <key>pre_login</key>
  <dict>
    <key>organization</key>
    <string>mycompany</string>
    <key>auth_client_id</key>
    <string>TOKEN-ID</string>
    <key>auth_client_secret</key>
    <string>TOKEN-SECRET</string>
  </dict>
  <key>configs</key>
  <array>
    <dict>
      <key>organization</key>
      <string>mycompany</string>
      <key>display_name</key>
      <string>Default</string>
    </dict>
  </array>
</dict>
```

The Cloudflare One Client will apply the pre-login configuration when no other Cloudflare One Client registration exists and the user has not yet logged into Windows. When the pre-login configuration is in effect, the device will appear on **Team & Resources** > **Devices** with the email `non_identity@<team-name>.cloudflareaccess.com`.

After the user logs into Windows, the Cloudflare One Client will automatically switch to the default MDM configuration and prompt the user to authenticate with the IdP. Once authenticated, the Cloudflare One Client registers and connects with the user identity. The **Team & Resources** > **Devices** page will now show a new device associated with the user's email.

If [multi-user mode](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/windows-multiuser/) is turned off, this user registration will be used for any subsequent connections, including before the next Windows user login. Deleting the user registration would cause the Cloudflare One Client to switch back to the pre-login configuration as soon as the user logs out of Windows.

To learn how the pre-login configuration works with [multi-user mode](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/windows-multiuser/), refer to the [Cloudflare One Client registration flowchart](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/windows-multiuser/#cloudflare-one-client-registration-logic).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/windows-prelogin/#page","headline":"Connect the Cloudflare One Client before Windows login","description":"Connect the Cloudflare One Client before Windows login in Zero Trust.","url":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/windows-prelogin/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/windows-prelogin/og.png?v=be8ffc2055eed9dd","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Windows"]}
```
