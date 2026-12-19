---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Connect to RDP in a browser in Zero Trust networking.
title: Connect to RDP in a browser
image: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/rdp/rdp-browser/og.png?v=52bfd47b6dec6e4c
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Connect to RDP in a browser

Users can connect to an RDP server without installing an RDP client or the [Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/) on their device. Browser-based RDP leverages [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/), which creates a secure, outbound-only connection from your RDP server to Cloudflare's global network. Setup involves running the `cloudflared` daemon on the RDP server (or any other host machine within the private network) and routing RDP traffic over a public hostname.

There are two ways for users to [reach the RDP server in their browser](#6-connect-as-a-user):

- **App Launcher (recommended)**: Users can log in to the [Access App Launcher](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/app-launcher/) with their Cloudflare Access credentials and then initiate an RDP connection within the browser to their Windows machine. Users will authenticate to the Windows machine using their pre-configured Windows username and password. Cloudflare does not manage any credentials on the Windows server.
- **Direct URL**: A user can also go directly to the Windows server at `https://<app-domain>/rdp/<vnet-id>/<target-ip>/<port>`, where `vnet-id` is the virtual network assigned to the Cloudflare Tunnel route. For a [hostname target](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/infrastructure-apps/#hostname-targets), the URL is `https://<app-domain>/rdp/hostname/<target-hostname>/<port>`.

  The authentication flow is the same as for the App Launcher. Users first log in to Cloudflare Access, then use their Windows credentials to authenticate to the Windows machine.

Browser-based RDP can be used in conjunction with [the Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/rdp/rdp-device-client/) so that there are multiple ways to connect to the server. You can reuse the same Cloudflare Tunnel when configuring each connection method.

## Prerequisites

- An [active domain on Cloudflare](https://developers.cloudflare.com/fundamentals/manage-domains/add-site/).
- The domain uses either a [full setup](https://developers.cloudflare.com/dns/zone-setups/full-setup/) or a [partial ( `CNAME`) setup](https://developers.cloudflare.com/dns/zone-setups/partial-setup/).
- An RDP server running a supported [Windows operating system](#rdp-server-operating-systems).
- The RDP server's [security layer](#known-limitations) allows TLS (set to **Negotiate** or **SSL**, not the legacy **RDP** option).

## 1. Connect the server to Cloudflare

1. In the Cloudflare dashboard, go to **Networking** > **Tunnels**. [Go to **Tunnels** ↗](https://dash.cloudflare.com/?to=/:account/tunnels)
2. [Create a new tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel/) or edit an existing `cloudflared` tunnel.

3) (IP targets only) Add a Tunnel CIDR route for the server. If you use hostname targets, skip steps 3 and 4.

   In the Cloudflare dashboard, go to **Networking** > **Routes**. [Go to **Routes** ↗](https://dash.cloudflare.com/?to=/:account/magic-networks/routes)
4) (IP targets only) Select **Create route** > **Tunnel CIDR**. Select the tunnel you just created, enter the IP or CIDR address of your server (typically a private IP, but public IPs are also allowed), and select **Create route**.

## 2. Add a target

Create a target for each Windows machine that requires RDP access.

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

If you create a hostname target, `cloudflared` must be able to resolve its hostname to the private IP of the Windows machine. To set this up, refer to [Configure DNS resolution](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/connect-private-hostname/#2-configure-dns-resolution).

## 3. Create a DNS record

To make your RDP targets (that is, your Windows machines) available through the browser, you will need a [Cloudflare DNS record](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/) for the domain and subdomain that users will connect to. This domain will be used to access any targets that are available to users through your Access application (see Step 4).

For example, if want users to connect to targets on `rdp.example.com`, [create a DNS record](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/#create-dns-records) for `rdp.example.com`. You can create either an `A`, `AAAA`, or `CNAME` record:

<details>

<summary>

A record

</summary>

The following DNS record points your public subdomain (<code>rdp</code>) to an IPv4 address in the <a href="https://datatracker.ietf.org/doc/html/rfc5735">Class E address space ↗︎</a>.

- **Type**: *A*
- **Name**: <code>rdp</code>
- **IPv4 address**: <code>240.0.0.0</code>
- **Proxy status**: On

</details>

<details>

<summary>

AAAA record

</summary>

The following DNS record points your public subdomain (<code>rdp</code>) to the IPv6 <a href="https://www.rfc-editor.org/rfc/rfc6666.html">discard address range ↗︎</a>:

- **Type**: *AAAA*
- **Name**: <code>rdp</code>
- **IPv6 address**: <code>100::</code>
- **Proxy status**: On

</details>

<details>

<summary>

CNAME record

</summary>

The following <code>CNAME</code> record points your public subdomain (<code>rdp</code>) to a fully qualified domain name.

- **Type**: *CNAME*
- **Name**: <code>rdp</code>
- **Target**: <code>www.rdp.example.com</code>
- **Proxy status**: On

The CNAME **Target** field is unrelated to the RDP targets configured in Step 2.

</details>

The DNS record does not need to point to an active destination IP address or hostname; the DNS record just needs to be valid. Cloudflare's RDP proxy will handle the routing to the correct RDP target.

## 4. Create an Access application

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Applications**.
2. Select **Create new application**.
3. Select **Self-hosted and private**.
4. Select **Add public hostname**.

   Note

   Browser-based RDP is only compatible with public hostnames. If you add a private hostname or IP, RDP functionality will not be available in this application.
5. In the **Domain** dropdown, select the domain that will represent the application. Domains must belong to an active zone in your Cloudflare account. You can use [wildcards](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/app-paths/) to protect multiple parts of an application that share a root path.

   Alternatively, to use a [Cloudflare for SaaS custom hostname](https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/security/secure-with-access/), select **Switch to custom input** and enter your custom hostname.

   Note

   You can only enable browser-based RDP on domains and subdomains, not for specific paths. The selected domain and subdomain must also have a corresponding DNS record (refer to [Step 3](#3-create-a-dns-record)).
6. Turn on **Allow access through browser-based RDP, SSH, or VNC sessions**, then select *RDP* from the dropdown menu.
7. In **Target criteria**, select the [target hostname(s)](#2-add-a-target) that define your RDP servers. The application definition will apply to all targets that share the selected target hostname, including any targets added in the future.
8. In **Port**, enter the [RDP listening port ↗︎](https://docs.microsoft.com/en-us/windows-server/remote/remote-desktop-services/clients/change-listening-port) of your server. It will likely be port `3389`.
9. (Optional) If you run RDP on more than one port, select **Add new target criteria** and reconfigure the same target hostname(s) with the different port number.
10. Under **Access policies**, add an existing policy or [create a new policy](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/policy-management/) to control who can connect to your application. All Access applications are deny by default -- a user must match an Allow policy before they are granted access.

    Note

    Ensure that only **Allow** or **Block** policies are present. **Bypass** and **Service Auth** are not supported for browser-rendered applications.
11. (Optional) In your Access policy, configure [connection settings](#connection-settings) to restrict clipboard and file transfer actions between the user's local machine and the browser-based RDP session.
12. Configure how users will authenticate:
    1. Select the [identity providers](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/) you want to enable for your application.
    2. (Recommended) If you plan to only allow access via a single IdP, turn on **Apply instant authentication**. End users will not be shown the [Cloudflare Access login page](https://developers.cloudflare.com/cloudflare-one/reusable-components/custom-pages/access-login-page/). Instead, Cloudflare will redirect users directly to your SSO login event.
    3. **Authenticate with Cloudflare One Client** is not supported for browser-based RDP and should remain turned off.
13. In **Session Duration**, choose how often the user's [application token](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/application-token/) should expire.

    Cloudflare checks every HTTP request to your application for a valid application token. If the user's application token (and global token) has expired, they will be prompted to reauthenticate with the IdP. For more information, refer to [Session management](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/).
14. (Optional) Go to the **Additional settings** tab to customize the application experience:
    - **App Launcher customization**: The [App Launcher](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/app-launcher/) allows users to view the Windows servers that they can access using browser-based RDP. Cloudflare recommends keeping **Show application in App Launcher** turned on. Without the App Launcher, users will need to know each target's direct URL.

      Note

      Ensure that users match an Allow rule in your [App Launcher policies](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/app-launcher/#enable-the-app-launcher).
    - **Custom block pages**: Choose what users will see when they are denied access to the application.
      - **Cloudflare default**: Reload the [login page](https://developers.cloudflare.com/cloudflare-one/reusable-components/custom-pages/access-login-page/) and display a block message below the Cloudflare Access logo. The default message is `That account does not have access`, or you can enter a custom message.
      - **Redirect URL**: Redirect to the specified website.
      - **Custom page template**: Display a [custom block page](https://developers.cloudflare.com/cloudflare-one/reusable-components/custom-pages/access-block-page/) hosted in Cloudflare One.
    * [**Cross-Origin Resource Sharing (CORS) settings**](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/cors/)
    * [**Cookie settings**](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/#cookie-settings)
    * **401 Response for Service Auth policies**: Return a `401` response code when a user (or machine) makes a request to the application without the correct [service token](https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/).
15. Select **Create**.

## 5. (Recommended) Modify order of precedence in Gateway

By default, Cloudflare will evaluate Access application policies after evaluating all [Gateway network policies](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/). To evaluate Access applications before or after specific Gateway policies:

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Traffic controls** > **Firewall policies**. In **Network**, [create a Network policy](https://developers.cloudflare.com/cloudflare-one/traffic-controls/network-policies/) with the following configuration:

   | Selector | Operator | Value | Action |
   | --- | --- | --- | --- |
   | Access Infrastructure Target | is | *Present* | Allow |
2. Ensure that **Enforce Cloudflare One Client session duration** is turned off, otherwise users will be blocked from accessing RDP targets.
3. Update the policy's [order of precedence](https://developers.cloudflare.com/cloudflare-one/traffic-controls/order-of-enforcement/#order-of-precedence) using the dashboard or API.

This Gateway policy will apply to all Access for Infrastructure targets, including RDP and SSH.

Note

Users must pass the policies in your Access application before they are granted access. The Gateway Allow policy is strictly for routing and connectivity purposes.

## 6. Connect as a user

To connect to a Windows machine over RDP:

1. Open a browser and go to your App Launcher URL:

   ```text
   https://<your-team-name>.cloudflareaccess.com
   ```

   Replace `<your-team-name>` with your Zero Trust team name.
2. Follow the prompts to log in to your identity provider.

   After you authenticate, the App Launcher displays tiles for the applications that you are authorized to use. Windows servers (targets) available through browser-based RDP, including hostname targets, also appear as tiles.

   If a target is reachable through multiple Access applications, the target has a tile per Access application.
3. Select the target you want to connect to.

   For an IP target, the App Launcher tile launches a URL of the form `https://<app-domain>/rdp/<vnet-id>/<target-ip>/<port>`. You can also go directly to this URL.

   For a hostname target, the tile launches `https://<app-domain>/rdp/hostname/<target-hostname>/<port>`. Use this URL to open the target directly from a bookmark or link.

   Virtual network ID

   `vnet-id` refers to the [virtual network](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/private-net/cloudflared/tunnel-virtual-networks/) (VNET) that the RDP target is assigned to in your Cloudflare Tunnel configuration. If you did not specify a VNET when routing the target through Cloudflare Tunnel, the target is automatically added to the default VNET.

   To fetch a list of all VNETs and their IDs, make a `GET` request to the [List Virtual Networks](https://developers.cloudflare.com/api/resources/zero_trust/subresources/networks/subresources/virtual_networks/methods/list/) endpoint. The default VNET will have the parameter `"is_default_network": true`.
4. Select the port that you want to connect to. The port selection screen only appears if the Access application allows RDP traffic on multiple ports (for example, port `3389` and port `65321`).
5. (Optional) In your browser settings, allow the Access application to access the clipboard. Clipboard access is subject to [policy restrictions](#configure-connection-settings) configured by your administrator.

   Note

   Automatic clipboard sharing only works by default in Chromium-based browsers; Firefox requires additional configuration. Refer to [Known limitations](#known-limitations) for details.
6. Enter your Windows username and password. For more information on how to format your username, refer to [User identifier formats](#user-identifier-formats).

You now have access to the remote Windows desktop.

## Connection settings

Connection settings restrict data transfer between the user's local machine and the browser-based RDP session. You can control text (copy and paste) and file transfers. Text controls manage clipboard content. File controls Beta manage file uploads and downloads. These controls are configured per policy, so you can grant different permissions to different groups of users.

### Default behavior

For new policies, both text controls and file controls are denied by default. You must explicitly allow each action. Existing applications retain full text clipboard access for backward compatibility. File controls are denied unless explicitly enabled.

### Available settings

Text controls and file controls use the same directional options:

| Setting | Description |
| --- | --- |
| *Client to remote RDP session allowed* | Users can transfer data from their local client into the browser-based RDP session. |
| *Remote RDP session to client allowed* | Users can transfer data from the browser-based RDP session to their local client. |
| *Both directions allowed* | Users can transfer data in both directions. |
| *Disable copying/pasting* | Users are not allowed to transfer data between the browser-based RDP session and their local client. |

For example, you can allow text copy and paste in both directions while restricting file transfers to uploads only.

When a user attempts a restricted clipboard action, the clipboard content is replaced with a message informing them that the action is not allowed. When file transfer is restricted, upload methods are disabled and download buttons do not appear in the control panel.

### Configure connection settings

1. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Access controls** > **Applications**.
2. Locate your browser-based RDP application and select **Configure**.
3. Select the **Policies** tab.
4. Create a new policy or select an existing policy to edit.
5. Expand **Connection context**.
6. Under **Connection settings**, configure the following settings:
   - **Text controls** — Select a directional setting for text copy and paste.
   - **File controls** — Select a directional setting for file uploads and downloads.
7. Select **Save policy**.

When [creating or updating an Access policy](https://developers.cloudflare.com/api/resources/zero_trust/subresources/access/subresources/policies/) for an RDP application, configure the allowed formats in each direction. Use `text` for text clipboard and `file` for file transfer. For example, the following policy allows text clipboard in both directions but only allows file uploads (local to remote).

<details>

<summary>

Required API token permissions

</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:

- <code>Access: Policies Write</code>
- <code>Zero Trust Write</code>
- <code>Access: Apps and Policies Write</code>

</details>

*Create an Access reusable policybash*

```bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/access/policies" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"name": "Allow engineers with clipboard and upload",
		"decision": "allow",
		"include": [
				{
						"email_domain": {
								"domain": "example.com"
						}
				}
		],
		"connection_rules": {
				"rdp": {
						"allowed_clipboard_local_to_remote_formats": [
								"text",
								"file"
						],
						"allowed_clipboard_remote_to_local_formats": [
								"text"
						]
				}
		}
	}'
```

Using the `connection_rules` attribute within a [`cloudflare_zero_trust_access_policy` ↗︎](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/zero_trust_access_policy) resource, configure the allowed formats in each direction. Use `text` for text clipboard and `file` for file transfer. For example, the following policy allows text clipboard in both directions but only allows file uploads (local to remote).

```tf
resource "cloudflare_zero_trust_access_policy" "rdp-policy" {
	account_id = var.cloudflare_account_id
	name       = "Allow engineers with clipboard and upload"
	decision   = "allow"

	include = [
		{
			email_domain = {
				domain = "example.com"
			}
		}
	]

	connection_rules = {
		rdp = {
			allowed_clipboard_local_to_remote_formats = ["text", "file"]
			allowed_clipboard_remote_to_local_formats = ["text"]
		}
	}
}
```

### Transfer files Beta

To manage transfers, select the settings gear icon on the left side of the RDP session. You can drag this icon along the left edge to reposition it.

File transfer has the following limits:

- **Maximum file size:** 2 GB per file (upload and download)
- **Maximum files per upload:** 1,000 files

#### Upload files (local to remote)

To transfer files from your local machine to the remote Windows session, drag files onto the browser window or use the control panel. Drag and drop supports individual files and folders (including subfolders, up to 1,000 total entries). The control panel file picker selects individual files only. Files land on the active element of the remote desktop. For example, if you have a folder open in File Explorer, the file lands in that folder.

#### Download files (remote to local)

To transfer files from the remote Windows session to your local machine:

1. In the remote Windows session, copy the file you want to download. Right-click the file and select **Copy**, or select the file and press **Ctrl+C**.
2. The control panel icon does a small hop to indicate that a file is available. Open the control panel to view the file.
3. Select one of the following options:
   - **Download**: Download the file to your local machine.
   - **Download zip**: Download multiple files at once as a zipped folder to your local machine.
   - **Print**: [Print PDF files](#print-pdfs) to a local printer on your network.

#### Print PDFs

You can print PDF files from the clipboard panel to a local printer. To print a single file, select the print icon next to the PDF. To print multiple files at once, copy the files together into the clipboard on the remote machine, then select **Print all PDFs** in the clipboard panel. The files are combined into a single PDF and sent to your browser as one print job.

Note

Printing to a local printer is available for PDF files in Chromium-based browsers and Firefox. In Safari, download the PDF and print from your system viewer.

#### Limitations

- Transfer history is discarded when the RDP session ends.
- The remote Windows server must support file transfer via the RDP clipboard virtual channel. Windows Server 2012 and later support this by default.
- If the remote server does not support file transfer, text clipboard continues to work normally.

## Compatibility

### RDP server operating systems

Browser-based RDP supports connecting to Windows machines that run the following operating systems:

- Windows 11 Pro
- Windows 11 Enterprise
- Windows 10 Pro
- Windows 10 Enterprise
- Windows Server 2025
- Windows Server 2022
- Windows Server 2019
- Windows Server 2016

### Browsers

| Browser | Compatibility |
| --- | --- |
| Google Chrome | ✅ |
| Mozilla Firefox | ✅ |
| Safari | ✅ |
| Microsoft Edge (Chromium-based) | ✅ |
| Other Chromium-based browsers (Opera, Brave) | ✅ |
| Internet Explorer 11 and below | ❌ |

### Powershell

Run Powershell 7 or higher to mitigate a prior Microsoft issue where keystrokes are not recorded.

### User identifier formats

Browser-based RDP supports connecting to Windows machines using the following login credentials:

#### Security Account Manager (SAM)

SAM-formatted user identifiers are supported with and without spaces.

Examples:

- `DOMAIN\username`
- `DOMAIN\username with spaces`
- `.\username`
- `.\username with spaces`
- `username`
- `username with spaces`

<details>

<summary>

Character limits

</summary>

Identifiers which specify a domain, such as <code>DOMAIN\username</code>, can have a maximum of 20 characters for the domain and 15 characters for the username.

Identifiers without a domain, such as <code>.\username</code>, will use the default domain. The username can have a maximum of 20 characters.

</details>

#### User Principal Name (UPN)

UPN-formatted user identifiers are supported with spaces, with and without quotes.

Examples:

- `"username with spaces"@domain.org`
- `username with spaces@domain.org`
- `username@domain.org`

Note

Cloudflare will not configure user identifiers on the RDP target. Any user identifier used to authenticate must be pre-configured on the server.

#### Microsoft Entra ID

User identifiers that are bound to Microsoft Entra ID domains must enter their username as `AzureAD\user@example.com` or `AzureAD\user`. The `AzureAD\` prefix is case-insensitive. The login flow differs slightly when using an Microsoft Entra ID-bound username:

1. Enter your username in one of the formats outlined above.
2. Once the username is entered, the password box will disappear and the RDP connection will initiate.
3. The RDP server will then prompt for the password before granting access to the RDP server.

### Cloudflare products

When using Access self-hosted applications, the majority of Cloudflare products will be compatible with your application.

However, the following products are not supported:

- [Automatic Platform Optimization](https://developers.cloudflare.com/automatic-platform-optimization)
- [Zaraz](https://developers.cloudflare.com/zaraz)
- [Google tag gateway for advertisers](https://developers.cloudflare.com/google-tag-gateway)

You can disable Zaraz for a specific application - instead of across your entire zone - using a [Configuration Rule](https://developers.cloudflare.com/rules/configuration-rules/) scoped to the application domain.

Google tag gateway is configured at the zone level and cannot be scoped to specific hostnames. To use Access binding cookie on a hostname, disable Google tag gateway for the entire zone.

## Known limitations

- **TLS certificate verification**: Cloudflare uses TLS to connect to the RDP target but does not verify the origin TLS certificate.
- **Device authentication identity**: Since browser-based RDP traffic does not go through the Cloudflare One Client, users cannot use their [Cloudflare One Client session identity](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/client-sessions/#configure-warp-sessions-in-access) to authenticate.
- **Audio over RDP**: Users cannot use their microphone and speaker to interact with the remote machine.
- **Clipboard size limit**: Data copied between the local machine and the browser-based RDP session may not exceed 500 KB.
- **Clipboard data types**: Text clipboard controls only support text data. Image clipboard transfers are not supported.
- **File transfer availability**: File transfer is in beta. Refer to [Transfer files](#transfer-files) for supported functionality and limitations.
- **Print to local printer**: Local printing from a browser-based RDP session is only supported for PDF files through the [file transfer control panel](#print-pdfs).
- **Network Level Authentication for Entra-joined accounts**: Browser-based RDP does not support PKU2U authentication which is required for [Network Level Authentication (NLA) ↗︎](https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-access#why-allow-connections-only-with-network-level-authentication) with Entra-joined accounts. Connecting to Entra-joined accounts requires disabling enforcement of NLA on the remote Windows machine. You can disable NLA from **Settings** > **System** > **Remote Desktop**, or use the Local Group Policy Editor to disable **Require user authentication for remote connections by using Network Level Authentication**. When disabling NLA, only turn off NLA itself — do not switch the security layer to the legacy **RDP** option, because browser-based RDP still requires TLS (refer to the **RDP security layer must allow TLS** limitation).
- **RDP security layer must allow TLS**: Browser-based RDP connects to the remote machine over TLS, so the machine's RDP security layer must be set to at least **Negotiate** (or **SSL**). If the server is set to use the legacy **RDP** security layer, connections will fail. You can configure this in the Local Group Policy Editor by setting **Require use of specific security layer for remote (RDP) connections** to **Negotiate** or **SSL**.
- **Clipboard browser compatibility**: Automatic clipboard sharing between the local and remote machine is only available in Chromium-based browsers by default (Google Chrome, Microsoft Edge, Opera, Brave). To enable this functionality in Firefox:
  1. Type `about:config` into the browser address bar and press **Enter**.
  2. Accept the warning prompt if displayed.
  3. Search for `dom.events.testing.asyncClipboard` and set it to `true`.
  4. Search for `dom.events.asyncClipboard.clipboardItem` and set it to `true`.
  5. Search for `dom.events.asyncClipboard.readText` and set it to `true`.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/rdp/rdp-browser/#page","headline":"Connect to RDP in a browser","description":"Connect to RDP in a browser in Zero Trust networking.","url":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/rdp/rdp-browser/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/rdp/rdp-browser/og.png?v=52bfd47b6dec6e4c","dateModified":"2026-12-18","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["RDP"]}
```
