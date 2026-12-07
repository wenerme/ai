---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: This tutorial explains how to deploy the Cloudflare One Client on headless Linux devices using a service token and an installation script.
title: Deploy the Cloudflare One Client on headless Linux machines
image: https://developers.cloudflare.com/cloudflare-one/tutorials/deploy-client-headless-linux/og.png?v=d28d8095b38b7468
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Deploy the Cloudflare One Client on headless Linux machines

This tutorial explains how to deploy the [Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/) on Linux devices using a service token and an installation script. This deployment workflow is designed for headless servers - that is, servers which do not have access to a browser for identity provider logins - and for situations where you want to fully automate the onboarding process. Because devices will not register through an identity provider, [identity-based policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/identity-selectors/) and logging will be unavailable.

Note

This tutorial focuses on deploying the Cloudflare One Client as an endpoint device agent. If you are looking to deploy the Cloudflare One Client as a gateway to a private network, refer to the [Cloudflare Mesh documentation](https://developers.cloudflare.com/mesh/).

## Prerequisites

- [Cloudflare Zero Trust account](https://developers.cloudflare.com/cloudflare-one/setup/#2-create-a-zero-trust-organization)
- Root or `sudo` access on a supported Linux device
- Zero Trust team name
- Service token Client ID and Client Secret

## 1. Create a service token

Fully automated deployments rely on a service token to enroll the Cloudflare One Client in your Zero Trust organization. You can use the same token to enroll multiple devices, or generate a unique token per device if they require different [device profile settings](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/device-profiles/).

To create a service token:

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

## 2. Configure device enrollment permissions

Device enrollment permissions determine the users and devices that can register WARP with your Zero Trust organization.

To allow devices to enroll using a service token:

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Team & Resources** > **Devices**. Select the **Management** tab.
2. In **Device enrollment permissions**, select **Manage**.
3. In the **Policies** tab, select **Create new policy**. A new tab will open with the policy creation page.
4. For **Action**, select *Service Auth*.
5. For the **Selector** field, you have two options: you can either allow all service tokens ( `Any Access Service Token`) or specific service tokens ( `Service Token`). For example:

   | Rule Action | Rule type | Selector | Value |
   | --- | --- | --- | --- |
   | Service Auth | Include | Service Token | `<TOKEN-NAME>` |
6. Save the policy.
7. Go back to **Device enrollment permissions** and add the newly created policy to your permissions.
8. Select **Save**.

To configure service-token enrollment with Terraform, refer to [Check for a service token](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/device-enrollment/#check-for-service-token).

## 3. Create an installation script

You can use a shell script to automate WARP installation and registration. The following example shows how to deploy the Cloudflare One Client on Ubuntu 24.04.

1. In a terminal, create a new `.sh` file using a text editor. For example:

   ```sh
   umask 077
   vim install_warp.sh
   ```

2. Press `i` to enter insert mode and add the following lines:

   ```bash
   #!/bin/bash
   set -e

   # Download and install the Cloudflare One Client
   function warp() {
   		curl -fsSL https://pkg.cloudflareclient.com/pubkey.gpg | sudo gpg --yes --dearmor --output /usr/share/keyrings/cloudflare-warp-archive-keyring.gpg
   		echo "deb [signed-by=/usr/share/keyrings/cloudflare-warp-archive-keyring.gpg] https://pkg.cloudflareclient.com/ $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/cloudflare-client.list
   		sudo apt-get update --assume-yes
   		sudo apt-get install --assume-yes cloudflare-mesh
   }

   # Create an MDM file with your Cloudflare One Client deployment parameters
   function mdm() {
           sudo install -m 600 /dev/null /var/lib/cloudflare-warp/mdm.xml
           sudo tee /var/lib/cloudflare-warp/mdm.xml > /dev/null << "EOF"
   <dict>
           <key>auth_client_id</key>
           <string>YOUR_CLIENT_ID</string>
           <key>auth_client_secret</key>
           <string>YOUR_CLIENT_SECRET</string>
   		<key>auto_connect</key>
   		<integer>1</integer>
   		<key>onboarding</key>
   		<false/>
   		<key>organization</key>
   		<string>your-team-name</string>
   		<key>service_mode</key>
   		<string>warp</string>
   </dict>
   EOF
   }

   #main program
   warp
   mdm
   sudo systemctl restart warp-svc
   ```

3. If you are using Debian or RHEL / CentOS, modify the `warp()` function so that it installs the correct [package ↗︎](https://pkg.cloudflareclient.com/) for your OS. The script installs the `cloudflare-mesh` package, which contains the Cloudflare One Client daemon and command-line tools without the graphical user interface (GUI). It is available in version 2026.9 and later. If the device has a desktop environment and you need the GUI, install the `cloudflare-warp` package instead.
4. Modify the values in the `mdm()` function:
   1. For `auth_client_id` and `auth_client_secret`, replace the string values with the Client ID and Client Secret of your [service token](https://developers.cloudflare.com/cloudflare-one/tutorials/deploy-client-headless-linux/#1-create-a-service-token).
   2. For `organization`, replace `your-team-name` with your Zero Trust team name.
   3. (Optional) Add or modify other [Cloudflare One Client deployment parameters](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/parameters/) according to your preferences.
5. Press `esc`, then type `:x` and press `Enter` to save and exit.

## 4. Install WARP

To install the Cloudflare One Client using the example script:

1. Make the script executable:

   ```sh
   chmod 700 install_warp.sh
   ```

2. Run the script:

   ```sh
   sudo ./install_warp.sh
   ```

3. Delete the script because it contains the service token secret:

   ```sh
   rm install_warp.sh
   ```

The Cloudflare One Client is now deployed with the configuration parameters stored in the root-only `/var/lib/cloudflare-warp/mdm.xml`. Assuming [`auto_connect`](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/parameters/#auto_connect) is configured, the Cloudflare One Client will automatically connect to your Zero Trust organization.

Verify registration and connection:

```sh
sudo warp-cli --accept-tos registration show
sudo warp-cli --accept-tos status
```

Successful enrollment creates a device in **Zero Trust** > **Team & Resources** > **Devices** with the email `non_identity@<team-name>.cloudflareaccess.com`. Verify that `status` reports `Connected`. A command completion or HTTP redirect alone does not prove registration or connectivity.

The registration and status commands verify enrollment and the connection to Cloudflare. To verify end-to-end traffic, connect to an included destination using the protocol you intend to use. For Cloudflare Mesh, follow [Verify connectivity](https://developers.cloudflare.com/mesh/guides/connect-client-devices/#verify-connectivity).

If the client reports `Registration Missing due to: Does not exist in API`, or the `warp-svc` logs show an HTTP `400` enrollment response, enrollment failed. Confirm that the service token policy uses the *Service Auth* action, the policy is attached to device enrollment permissions, and the MDM team name and token values are correct. After correcting or confirming the configuration, restart the service and repeat both verification commands:

```sh
sudo systemctl restart warp-svc
sudo warp-cli --accept-tos registration show
sudo warp-cli --accept-tos status
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/tutorials/deploy-client-headless-linux/#page","headline":"Deploy the Cloudflare One Client on headless Linux machines","description":"This tutorial explains how to deploy the Cloudflare One Client on headless Linux devices using a service token and an installation script.","url":"https://developers.cloudflare.com/cloudflare-one/tutorials/deploy-client-headless-linux/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/tutorials/deploy-client-headless-linux/og.png?v=d28d8095b38b7468","dateModified":"2026-12-01","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Linux"]}
```
