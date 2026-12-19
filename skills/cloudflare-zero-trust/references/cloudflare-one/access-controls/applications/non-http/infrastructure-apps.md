---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Add an infrastructure application in Access.
title: Add an infrastructure application
image: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/og.png?v=831ab85e6f501eb2
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Add an infrastructure application

<details>

<summary>

Feature availability

</summary>

| <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/">Client modes</a> | <a href="https://www.cloudflare.com/teams-pricing/">Zero Trust plans ↗︎</a> |
| --- | --- |
| <ul><li>Traffic and DNS mode</li><li>Traffic only mode</li></ul> | All plans |

| System | Availability |
| --- | --- |
| Windows | ✅ |
| macOS | ✅ |
| Linux | ✅ |
| iOS | ✅ |
| Android | ✅ |
| ChromeOS | ✅ |

</details>

Access for Infrastructure gives you granular control over how users access individual servers, clusters, or databases. You can configure how users authenticate to the resource and control the ports, protocols, and usernames they can use.

Users can connect to each target by its IP address or by its hostname. For the differences, refer to [Target types](#target-types). You can organize targets with tags and define applications that match targets by hostname, tag, or both. Access logs and command logs help you audit access and support compliance workflows.

Note

Access for Infrastructure currently supports [SSH](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-infrastructure-access/). To connect using other protocols, [add a self-hosted private application](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/self-hosted-private-app/). For browser-based SSH, RDP, or VNC, refer to [browser-rendered terminal](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/browser-rendering/).

## Prerequisites

- [Connect your infrastructure](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/) to Cloudflare using `cloudflared` or Cloudflare Mesh.
- [Deploy the Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/) on user devices in Traffic and DNS mode.

## 1. Add a target

A target represents a single resource in your infrastructure (such as a server, Kubernetes cluster, database, or container) that users connect to through Cloudflare.

Users can connect to a target by its IP address or by its hostname. To choose between them, refer to [Target types](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/#target-types).

Targets are protocol-agnostic, meaning that you do not need to define a new target for each protocol that runs on the server. To create a new target:

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Targets**.
2. Select **Add target**.
3. Choose the target type:
   - **Hostname** (beta): Users connect to the server by name, such as `ssh.internal.local`. The target keeps working when the server's IP address changes.
   - **IP**: Users connect to the server by its IP address.
4. In **Hostname**, enter the name of the target:
   - For a hostname target, enter the exact hostname that users connect to, for example `ssh.internal.local`. The hostname must be in [standard form](https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#standard-hostname-form) and unique among the hostname targets in your account.
   - For an IP target, enter a label that Access applications use to select the target. We recommend the server's hostname, for example `production-server`. The label does not need to be unique and is not used for DNS resolution.<details><summary>

     Hostname format restrictions for IP targets</summary>

     - Case insensitive
     - Contain no more than 253 characters
     - Contain only alphanumeric characters, <code>-</code>, or <code>.</code> (no spaces allowed)
     - Start and end with an alphanumeric character</details>

5. Configure routing or IP addresses:
   - For a hostname target, choose the hostname route that carries its traffic. If a route already covers the hostname, the dashboard selects it. To give the hostname its own route instead, select **Create an exact route** and choose a Cloudflare Tunnel or Mesh node. If no route covers the hostname, you must create an exact route.
   - For an IP target, enter the IPv4 or IPv6 address, or both, in **IP addresses**. The dropdown menu populates after you type the full IP address. Select the IP address and the [virtual network](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/tunnel-virtual-networks/) where the resource is located. No other target can use the same IP address and virtual network pair.

     If the IP address does not appear in the dropdown, go to **Networking** > **Routes** and confirm that a route covers it.
6. (Optional) In **Tags**, add key-value tags to organize your target. For example, use `environment`, `team`, or `region` to group targets and match them later in [target criteria](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/#target-criteria). Each tag key can only appear once on a target. For example, a single target can have `environment:production` or `environment:staging`, but not both.
7. Select **Add target**.

If Cloudflare saves the target but cannot create the exact route, the dashboard shows the error. Select **Retry route** to try again.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Zero Trust Write** permission.

`cf` cannot create hostname targets yet. To create a hostname target, use the dashboard or the API.

Create an IP target with [`cf zero-trust access targets create`](https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#cf-zero-trust-access-targets-create):

```sh
cf zero-trust access targets create \
  --hostname infra-access-target \
  --ip-ipv4-ip-addr 198.51.100.10 \
  --ip-ipv4-virtual-network-id <VIRTUAL_NETWORK_ID> \
  --tags '{"environment":"production","team":"platform"}'
```

- `--hostname`: The label for the IP target. It does not need to be unique and is not used for DNS resolution.
- `--ip-ipv4-ip-addr` and `--ip-ipv6-ip-addr`: The IPv4 and IPv6 addresses of the target. Pass at least one.
- `--ip-ipv4-virtual-network-id` and `--ip-ipv6-virtual-network-id`: (Optional) The [virtual network](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/tunnel-virtual-networks/) where the resource is located. If you omit these options, the target uses your default virtual network.
- `--tags`: (Optional) Key-value tags for the target. Each key can only appear once on a target.

To add many targets at once, pass a JSON array of targets to `cf zero-trust access targets bulk-create --body "$(cat targets.json)"`.

Make a `POST` request to the [Infrastructure Access Targets](https://developers.cloudflare.com/api/resources/zero_trust/subresources/access/subresources/infrastructure/subresources/targets/methods/create/) endpoint.

To create an IP target:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zero Trust Write</code>

</details>

*Create new targetbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/infrastructure/targets" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"hostname": "infra-access-target",
		"ip": {
				"ipv4": {
						"ip_addr": "187.26.29.249",
						"virtual_network_id": "c77b744e-acc8-428f-9257-6878c046ed55"
				},
				"ipv6": {
						"ip_addr": "64c0:64e8:f0b4:8dbf:7104:72b0:ec8f:f5e0",
						"virtual_network_id": "c77b744e-acc8-428f-9257-6878c046ed55"
				}
		},
		"tags": {
				"environment": "production",
				"team": "platform"
		}
	}'
```

To create a hostname target, set `target_type` to `hostname` and send `hostname` without an `ip` field. If you omit `target_type`, it defaults to `ip`.

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/infrastructure/targets" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"target_type": "hostname",
		"hostname": "ssh.internal.local",
		"tags": {
				"environment": "production"
		}
	}'
```

Creating a hostname target does not create a route. If no route covers the hostname, [create an exact hostname route](https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#create-a-hostname-route) for it so that you do not unintentionally expose subdomains under the hostname.

The `tags` field is optional. Use [Resource Tagging](https://developers.cloudflare.com/resource-tagging/) to manage tags. Each key can only appear once per target.

Provider versions

The following example requires Cloudflare provider version `>=4.45.0`.

1. Add the following permission to your [`cloudflare_api_token` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/4.45.0/docs/resources/api_token):
   - `Zero Trust Write`
2. Configure the [`cloudflare_zero_trust_infrastructure_access_target` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/4.45.0/docs/resources/zero_trust_infrastructure_access_target) resource:

   ```tf
   resource "cloudflare_zero_trust_infrastructure_access_target" "infra-ssh-target" {
   	account_id = var.cloudflare_account_id
   		hostname   = "infra-access-target"
   		ip = {
   			ipv4 = {
   				ip_addr = "187.26.29.249"
   				virtual_network_id = "c77b744e-acc8-428f-9257-6878c046ed55"
   			}
   			ipv6 = {
   				ip_addr = "64c0:64e8:f0b4:8dbf:7104:72b0:ec8f:f5e0"
   				virtual_network_id = "c77b744e-acc8-428f-9257-6878c046ed55"
   			}
   		}
   }
   ```

   To manage tags with Terraform, use the [`cloudflare_resource_tag` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/resource_tag) resource.

Next, create an Access application to secure the target.

### Tag targets

You can attach key-value [resource tags](https://developers.cloudflare.com/resource-tagging/) to infrastructure targets. Use them to organize targets by environment, team, region, or other metadata.

You can then define infrastructure applications that automatically cover any target with matching values.

You can manage tags inline when you create or edit a target or through the [Resource Tagging API](https://developers.cloudflare.com/resource-tagging/how-to/manage-tags/).

Each tag key can only appear once on a target. For example, a target can have `environment:production` or `environment:staging`, but not both.

### Filter and sort targets by tag

You can filter and sort targets by tag values.

In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Targets**. Use the filter and sort controls to narrow the list by tag key or value.

To filter targets by tag, add one or more `--tag` options to [`cf zero-trust access targets list`](https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#cf-zero-trust-access-targets-list):

```sh
cf zero-trust access targets list --tag environment:production --tag team:platform
```

Use `:` between the tag key and value in each filter. If you add multiple `--tag` options, Cloudflare applies AND logic.

`cf` does not yet support sorting targets by tag. To sort by hostname or creation date, add `--order hostname` or `--order created_at` and `--direction asc` or `--direction desc`.

To filter targets by tag, add one or more `tag` query parameters:

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/infrastructure/targets?tag=environment:production&tag=team:platform" \
  -H "Authorization: Bearer $API_TOKEN"
```

Use `:` between the tag key and value in each filter. If you add multiple `tag` parameters, Cloudflare applies AND logic.

To sort by tag key, use the `order` and `direction` parameters:

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/infrastructure/targets?order=tag:environment&direction=asc" \
  -H "Authorization: Bearer $API_TOKEN"
```

The sort parameter also uses `:` in `order=tag:<key>` because it identifies the tag field to sort by.

## 2. Add an infrastructure application

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Applications**.
2. Select **Create new application**.
3. Select **Infrastructure**.
4. Enter any name for the application.
5. (Optional) Select a **Session duration** from the dropdown menu. This sets the maximum time an infrastructure connection can remain open before it is automatically closed. Defaults to 24 hours.
6. In **Target criteria**, choose which targets this application covers. Match targets by hostname, tag, or both. Use `include` to match any value. Use `require` to match all values. Use `exclude` to reject matching targets.
7. Enter the **Protocol** and **Port** that will be used to connect to the server.
8. (Optional) If a protocol runs on more than one port, select **Add new target criteria** and reconfigure the same target criteria and protocol with a different port number.

   Note

   Access for Infrastructure only supports assigning one protocol per port. You can reuse a port/protocol pairing across infrastructure applications, but the port cannot be reassigned to another protocol.
9. Select **Next**.
10. To secure your targets, configure a policy that defines who can connect and how they can connect:
11. Enter any name for your policy.
12. Create a rule that matches the users who are allowed to reach the targets. For more information, refer to [Access policies](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/) and review the list of [infrastructure policy selectors](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/#infrastructure-policy-selectors).
13. In **Connection context**, configure the following settings:
    - **SSH user**: Enter the UNIX usernames that users can log in as (for example, `root` or `ec2-user`).
    - **Allow users to log in as their email alias**: (Optional) When selected, users who match your policy definition will be able to access the target using their lowercased email address prefix. For example, `Jdoe@company.com` could log in as `jdoe`.
    - **Allowed SSH actions**: Choose what users can do after they connect: **Interactive shell**, **Remote command execution**, **SFTP**, and **Port forwarding**. For details, refer to [Allowed SSH actions](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-infrastructure-access/#allowed-ssh-actions).

    Note

    Cloudflare will not create new users on the target. UNIX users must already be present on the server.
14. Select **Add application**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Access: Apps and Policies Write** permission.

1. Create a JSON file that describes the application and its policy. Infrastructure applications do not support reusable policies, so define the policy inline in the `policies` array:

   *infra-app.jsonjson*



   ```json
   {
   	"name": "Example infrastructure app",
   	"type": "infrastructure",
   	"session_duration": "24h",
   	"target_criteria": [
   		{
   			"port": 22,
   			"protocol": "SSH",
   			"include": {
   				"target_attributes": { "hostname": ["infra-access-target"] },
   				"tags": { "environment": ["production", "staging"] }
   			},
   			"require": {
   				"tags": { "team": ["platform"] }
   			}
   		}
   	],
   	"policies": [
   		{
   			"name": "Allow a specific email",
   			"decision": "allow",
   			"include": [{ "email": { "email": "jdoe@example.com" } }],
   			"connection_rules": {
   				"ssh": {
   					"usernames": ["root", "ec2-user"],
   					"allow_email_alias": false,
   					"capabilities": {
   						"shell": true,
   						"exec": true,
   						"sftp": false,
   						"local_port_forwarding": false
   					}
   				}
   			}
   		}
   	]
   }
   ```

   - `target_criteria`: The targets that the application covers, and the **Protocol** and **Port** used to connect. Match targets by hostname, tag, or both with `include`, `require`, and `exclude`. To cover more than one port, add another entry. For details, refer to [Target criteria](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/#target-criteria).
   - `connection_rules.ssh.usernames`: The **SSH user** names that users can log in as.
   - `connection_rules.ssh.allow_email_alias`: Corresponds to **Allow users to log in as their email alias**.
   - `connection_rules.ssh.capabilities`: Corresponds to **Allowed SSH actions**. For details, refer to [Allowed SSH actions](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-infrastructure-access/#allowed-ssh-actions).
2. Create the application with [`cf zero-trust access applications create`](https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#cf-zero-trust-access-applications-create):

   ```sh
   cf zero-trust access applications create --body "$(cat infra-app.json)"
   ```

Make a `POST` request to the [Access applications](https://developers.cloudflare.com/api/resources/zero_trust/subresources/access/subresources/applications/methods/create/) endpoint:

The following example uses the operator-based target criteria format with `include`, `require`, and `exclude`:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Access: Apps Write</code>
- <code>Zero Trust Write</code>
- <code>Access: Apps and Policies Write</code>

</details>

*Add an Access applicationbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/access/apps" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"name": "Example infrastructure app",
		"type": "infrastructure",
		"session_duration": "24h",
		"target_criteria": [
				{
						"port": 22,
						"protocol": "SSH",
						"include": {
								"target_attributes": {
										"hostname": [
												"infra-access-target"
										]
								},
								"tags": {
										"environment": [
												"production",
												"staging"
										]
								}
						},
						"require": {
								"tags": {
										"team": [
												"platform"
										]
								}
						},
						"exclude": {
								"tags": {
										"lifecycle": [
												"decommissioned"
										]
								}
						}
				}
		],
		"policies": [
				{
						"name": "Allow a specific email",
						"decision": "allow",
						"include": [
								{
										"email": {
												"email": "jdoe@company.com"
										}
								}
						],
						"connection_rules": {
								"ssh": {
										"usernames": [
												"root",
												"ec2-user"
										],
										"capabilities": {
												"shell": true,
												"exec": true,
												"sftp": false,
												"local_port_forwarding": false
										}
								}
						}
				}
		]
	}'
```

For more information about target criteria formats, refer to [Target criteria](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/#target-criteria).

Provider versions

The following example requires Cloudflare provider version `>=4.45.0`.

1. Add the following permission to your [`cloudflare_api_token` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/4.45.0/docs/resources/api_token):
   - `Access: Apps and Policies Write`
2. Use the [`cloudflare_zero_trust_access_application` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/4.45.0/docs/resources/zero_trust_access_application) resource to create an infrastructure application:

   ```tf
   resource "cloudflare_zero_trust_access_application" "infra-app" {
   	account_id       = var.cloudflare_account_id
   	name             = "Example infrastructure app"
   	type             = "infrastructure"
   	session_duration = "24h"

   	target_criteria {
   		port     = 22
   		protocol = "SSH"
   		target_attributes {
   			name = "hostname"
   			values = ["infra-access-target"]
   		}
   	}
   }
   ```

   To match targets by tag, define `include`, `require`, or `exclude` blocks with `tags` selectors.
3. Use the [`cloudflare_zero_trust_access_policy` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/4.45.0/docs/resources/zero_trust_access_policy) resource to add an infrastructure policy to the application:

   ```tf
   resource "cloudflare_zero_trust_access_policy" "infra-app-policy" {
   	application_id = cloudflare_zero_trust_access_application.infra-app.id
   	account_id = var.cloudflare_account_id
   	name       = "Allow a specific email"
   	decision   = "allow"
   	precedence = 1

   	include {
   		email = ["jdoe@company.com"]
   	}

   	connection_rules {
   		ssh {
   			usernames = ["root", "ec2-user"]
   		}
   	}
   }
   ```

The targets in this application are now secured by your infrastructure policies.

## 3. (Recommended) Modify order of precedence in Gateway

By default, Cloudflare will evaluate Access application policies after evaluating all [Gateway network policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/). To evaluate Access applications before or after specific Gateway policies:

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Traffic controls** > **Firewall policies**. In **Network**, [create a Network policy](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/) with the following configuration:

   | Selector | Operator | Value | Action |
   | --- | --- | --- | --- |
   | Access Infrastructure Target | is | *Present* | Allow |
2. Update the policy's [order of precedence](https://developers.cloudflare.com/cloudflare-one/traffic-controls/order-of-enforcement/#order-of-precedence) using the dashboard or API.

This Gateway policy will apply to all Access for Infrastructure targets, including RDP and SSH.

Note

Users must pass the policies in your Access application before they are granted access. The Gateway Allow policy is strictly for routing and connectivity purposes.

## 4. (Optional) Require independent MFA

You can require independent MFA before users connect with SSH. The application configuration selects the supported infrastructure authenticators: PIV key (`piv_key`), FIDO2 key (`ssh_fido2_key`), or both.

Application-level settings define the default authenticators and [session duration](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-infrastructure-access/#session-duration). A policy can define custom settings for specific users or usernames.

For setup instructions, refer to [Enforce MFA for infrastructure applications](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/mfa-requirements/#infrastructure-applications).

## 5. Configure the server

Certain protocols require configuring the server to trust connections through Access for Infrastructure. For more information, refer to the protocol-specific tutorial:

- [SSH](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-infrastructure-access/#7-configure-ssh-server)

For SSH, this includes trusting the Cloudflare SSH CA and, if your server restricts certificate principals, [authorizing the SSH usernames](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-infrastructure-access/#confirm-the-account-authorizes-the-certificate-principal) you configured on the target.

## 6. Connect as a user

Users connect to targets with their preferred client software while logged in to the Cloudflare One Client. No other system configuration is required.

- For an IP target, users connect to the target's IP address.
- For a hostname target, users connect to the target's hostname. For example:

  ```sh
  ssh alice@ssh.internal.local
  ```

When a connection matches a target that is covered by an application's target criteria, the user must pass that application's policies, or Access denies the connection.

For browser-based RDP, users connect without the Cloudflare One Client. Refer to [Connect as a user](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/rdp/rdp-browser/#6-connect-as-a-user) in the RDP guide.

### Connect to different VNET

To connect to targets that are in different VNETS, users will need to [switch their connected virtual network](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/tunnel-virtual-networks/#connect-to-a-virtual-network) in the Cloudflare One Client.

Note

If a user is connected to a target in VNET-A and needs to connect to a target in VNET-B, switching their VNET will not break any existing connections to targets within VNET-A. At present, connections are maintained between VNETs.

### Display available targets

<details>

<summary>

Feature availability

</summary>

| System | Availability | Minimum client version |
| --- | --- | --- |
| Windows | ✅ | 2024.9.346.0 |
| macOS | ✅ | 2024.9.346.0 |
| Linux | ✅ | 2024.9.346.0 |
| iOS | ❌ | |
| Android | ❌ | |
| ChromeOS | ❌ | |

</details>

Users can use `warp-cli` to display a list of targets they can access. On the device, open a terminal and run the following command:

```sh
warp-cli target list
```

```sh
╭──────────────────────────────────────┬────────────────────┬──────────┬──────┬───────────┬──────────────────────┬────────────┬──────────────────╮
│ Target ID                            │ Hostname           │ Protocol │ Port │ Tags      │ IP (Virtual Network) │ Usernames  │ Temporary Access │
├──────────────────────────────────────┼────────────────────┼──────────┼──────┼───────────┼──────────────────────┼────────────┼──────────────────┤
│ 0193f22a-9df3-78e3-b5bb-7ab631903306 │ do-target          │ SSH      │ 22   │           │ 10.116.0.3 (a1net)   │ alice      │ False            │
├──────────────────────────────────────┼────────────────────┼──────────┼──────┼───────────┼──────────────────────┼────────────┼──────────────────┤
│ 0193f22a-9df3-78e3-b5bb-7ab631903306 │ do-target          │ SSH      │ 23   │           │ 10.116.0.3 (a1net)   │ root       │ False            │
├──────────────────────────────────────┼────────────────────┼──────────┼──────┼───────────┼──────────────────────┼────────────┼──────────────────┤
│ 01943cff-6130-7989-8bff-cbc02b59a2b1 │ az-target          │ SSH      │ 80   │           │ 172.16.0.0 (b1net)   │ alice, bob │ False            │
├──────────────────────────────────────┼────────────────────┼──────────┼──────┼───────────┼──────────────────────┼────────────┼──────────────────┤
│ 5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b │ ssh.internal.local │ SSH      │ 22   │ env: prod │                      │ alice      │ False            │
╰──────────────────────────────────────┴────────────────────┴──────────┴──────┴───────────┴──────────────────────┴────────────┴──────────────────╯
```

For a hostname target, such as `ssh.internal.local` in the example, the **Hostname** column shows the hostname users connect to and the **IP (Virtual Network)** column is empty.

You can optionally add flags to filter the output. For example:

```sh
warp-cli target list --hostname do-target --username root
```

To view all available filters, type `warp-cli target list --help`.

## Revoke a user's session

To revoke a user's access to all infrastructure targets, you can either [revoke the user from Zero Trust](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/#per-user) or revoke their device. Cloudflare does not currently support revoking a user's session for a specific target.

## Target types

Each target is either an IP target or a hostname target. The type decides how users connect to the target and how Cloudflare reaches it:

|  | IP target | Hostname target (beta) |
| --- | --- | --- |
| Users connect to | The target's IP address | The target's hostname, such as `ssh.internal.local` |
| **Hostname** field | A label that applications use to select targets. Not used for DNS. | The hostname users connect to |
| **Hostname** must be unique | No | Yes, among hostname targets in your account |
| Reached through | A CIDR route that covers the IP address | A hostname route that covers the hostname |
| When the IP address changes | Update the target | No change to the target |

Applications select both types the same way, by the **Hostname** field, by tag, or both. For details, refer to [Target criteria](#target-criteria).

### Supported connection methods

| Connection method | Target types | Cloudflare One Client required | Client mode (when required) |
| --- | --- | --- | --- |
| [SSH with Access for Infrastructure](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-infrastructure-access/) | IP, Hostname (beta) | Yes | Traffic and DNS mode (or Traffic only mode for IP targets) |
| [Browser-based RDP](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/rdp/rdp-browser/) | IP, Hostname (beta) | No | Not applicable |

### IP targets

An IP target identifies a server by its IPv4 address, IPv6 address, or both, paired with a [virtual network](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/tunnel-virtual-networks/). Each IP address and virtual network pair can belong to only one target. IP targets fit servers with stable IP addresses, reached through a [CIDR route](https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#add-a-cidr-route).

### Hostname targets Beta

A hostname target fits infrastructure that changes often, such as autoscaling groups or servers that are regularly replaced or re-provisioned. When the server's IP address changes, update its DNS record instead of the target.

#### How hostname targets work

A hostname target works together with a hostname route:

- The **target** decides which Access applications and policies apply to a connection.
- The [**hostname route**](https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#add-a-hostname-route) makes the hostname reachable and picks the Cloudflare Tunnel or Mesh node that carries its traffic.

A hostname target does not contain a route, and creating one does not create a route, in the same way that an IP target relies on a separate CIDR route.

When a user connects, Gateway answers the device's DNS query with an initial resolved IP. Cloudflare then resolves the hostname to the server's current private IP address through the DNS resolver on the host running `cloudflared` or the Mesh node, or through a Gateway resolver policy. For setup, refer to [Configure DNS resolution](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/connect-private-hostname/#2-configure-dns-resolution).

#### Routes and hostname targets

Any hostname route that covers the target's hostname can carry its traffic. For example, suppose you have a suffix route on `internal.local` and a hostname target for `ssh.internal.local`:

- Connections to `ssh.internal.local` use the suffix route, and the target's application policies apply. You do not need a separate route.
- Connections to `db.internal.local` also use the suffix route, but the `ssh.internal.local` target does not match them.

To route only the target's hostname, use an [exact route](https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#match-types).

If no route covers the hostname, Cloudflare still saves the target, and applications can select it in target criteria. Users cannot reach it until you add a route.

To see which route reaches a target, check the **Route** and **Connector** columns on the **Targets** page. For a hostname target, **Route** shows the covering route and its match type, such as `exact: ssh.internal.local` or `suffix: internal.local`. If no route covers the target, **Route** shows **No matching route**. To add one, open the target and select **Create exact route**.

#### Other paths to the server

Caution

Access applies a hostname target only to connections made by its exact hostname. Connections to the server's IP address never match a hostname target.

If the server's IP address is also reachable, for example through a CIDR route, a connection to that IP address is regular private network traffic. Gateway evaluates it against your network policies and allows it unless a policy blocks it. The **Access Infrastructure Target** policy from [step 3](#3-recommended-modify-order-of-precedence-in-gateway) does not match it. The same happens when a device resolves the hostname outside Gateway, for example through [Local Domain Fallback](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/local-domains/).

To control this path, do one of the following:

- Create an IP target for the server, so that application policies also apply to connections by IP address.
- Remove the CIDR route, if nothing else needs it.

Avoid using a Gateway [network policy](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/) to block the server's IP address. Gateway evaluates network policies against the private IP address even for connections by hostname, so the policy also blocks users who connect by hostname.

#### Hostname format

A hostname target must be in [standard form](https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/#standard-hostname-form). Cloudflare rejects a hostname that is not in standard form, and the dashboard suggests a corrected version.

### Manage targets

Changes to a target apply to new connections only. Existing connections continue until they close.

- **Change a target's type**: You cannot change the type of an existing target. To convert an IP target, create the hostname target first, then delete the IP target. Applications keep matching the server the whole time.
- **Rename a target**: Renaming a target does not update existing application [target criteria](#target-criteria). Applications that matched the old hostname stop matching the target until you update their target criteria to include the new hostname. Routes do not change.
- **Delete a target**: Deleting a target does not delete or change routes, because one route can serve several targets. To delete a route, use the [**Routes** page](https://developers.cloudflare.com/cloudflare-one/networks/routes/add-routes/), the tunnel's **Routes** tab, or the Mesh node detail page.

## Tag targets

Attach key-value [resource tags](https://developers.cloudflare.com/resource-tagging/) to targets to organize and filter them or build [target criteria](#target-criteria) for your applications.

To tag a target, you need an API token with the `Zero Trust Write` [permission](https://developers.cloudflare.com/fundamentals/api/reference/permissions/). No additional tag-specific permissions are required.

Update the target with [`cf zero-trust access targets update`](https://developers.cloudflare.com/cloudflare-one/access-controls/cli-commands/#cf-zero-trust-access-targets-update). The update replaces the target, so pass its current hostname and IP addresses along with the tags. `--tags` replaces all existing tags on the target.

```sh
cf zero-trust access targets update <TARGET_ID> \
  --hostname infra-target-example \
  --ip-ipv4-ip-addr 198.51.100.10 \
  --ip-ipv4-virtual-network-id <VIRTUAL_NETWORK_ID> \
  --tags '{"environment":"production","team":"platform"}'
```

To get the current values, run `cf zero-trust access targets get <TARGET_ID>`. To replace the tags on many targets at once, use `cf zero-trust access targets bulk-replace-tags`.

To add tags to a target, make a `PUT` request to the [Infrastructure Access Targets](https://developers.cloudflare.com/api/resources/zero_trust/subresources/access/subresources/infrastructure/subresources/targets/methods/update/) endpoint. Include a `tags` object:

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Zero Trust Write</code>

</details>

*Update targetbash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/infrastructure/targets/$TARGET_ID" \
	--request PUT \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"hostname": "infra-target-example",
		"ip": {
				"ipv4": {
						"ip_addr": "198.51.100.10",
						"virtual_network_id": "c77b744e-acc8-428f-9257-6878c046ed55"
				}
		},
		"tags": {
				"environment": "production",
				"team": "platform"
		}
	}'
```

To update a hostname target, include `target_type: "hostname"` and `hostname`, and leave out `ip`.

Each target supports one value per tag key. For more information on managing tags, refer to [Resource Tagging](https://developers.cloudflare.com/resource-tagging/how-to/manage-tags/).

## Granular target permissions

Infrastructure Access supports granular read permissions through [Cloudflare's role-based access control](https://developers.cloudflare.com/fundamentals/manage-members/roles/). Administrators can assign read-only roles scoped to specific targets instead of granting account-wide access. When a user with a scoped role calls the targets list API, the response is automatically filtered to only include the targets they have permission to view.

This is useful for organizations that want to give teams visibility into their own infrastructure targets without exposing the full target inventory.

## Target criteria

Use target criteria to define which targets an infrastructure application (or a self-hosted application that uses target criteria) covers. Each entry includes a protocol, a port, and selectors that match IP and hostname targets by hostname, tag, or both. Existing target criteria match hostname targets without changes.

The `target_attributes` selector only supports `hostname` in both the legacy and operator-based formats. Cloudflare rejects any other `target_attributes` key.

A target can only store one value for each tag key. This limit does not apply to target criteria. For example, an application can match both `environment:production` and `environment:staging` in `include`, `require`, or `exclude`.

### Operators

| Operator | Logic | Description |
| --- | --- | --- |
| `include` | OR | Target must match at least one included selector. |
| `require` | AND | Target must match all required selectors. |
| `exclude` | NOT(OR) | Target is rejected if it matches any excluded selector. |

Combined evaluation: **(any include) AND (all requires) AND NOT (any excludes)**.

### Legacy format

You can continue to use the flat `target_attributes` format for existing hostname-only applications. This only matters if you manage applications through the API or Terraform. For each target criteria entry, choose one format: either flat `target_attributes` or operator-based `include`, `require`, and `exclude`.

## Infrastructure policy selectors

The following [Access policy selectors](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/#selectors) are available for securing infrastructure applications:

- Email
- Emails ending in
- SAML group
- Country
- Authentication method
- Device posture
- Entra group, GitHub organization, Google Workspace group, Okta group

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/#page","headline":"Add an infrastructure application","description":"Add an infrastructure application in Access.","url":"https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/og.png?v=831ab85e6f501eb2","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["SSH","Authentication"]}
```
