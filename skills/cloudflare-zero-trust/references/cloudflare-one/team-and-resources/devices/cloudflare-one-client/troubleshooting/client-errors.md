---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Reference information for Client errors in Zero Trust.
title: Client errors
image: https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/client-errors/og.png?v=ef947ab86cd3e080
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Client errors

This page lists the error codes that can appear in the Cloudflare One Client (formerly WARP) GUI. If you do not see your error below, refer to [common issues](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/common-issues/) or [contact Cloudflare Support](https://developers.cloudflare.com/support/contacting-cloudflare-support/).

Troubleshoot the Cloudflare One Client

For step-by-step guidance on diagnosing and resolving Cloudflare One Client issues, refer to the [Cloudflare One Client troubleshooting guide](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/troubleshooting-guide/). The guide covers:

- How to collect diagnostic logs via the Cloudflare dashboard or CLI
- How to review key configuration files
- Common misconfigurations and their fixes
- Best practices for filing support tickets

![Example of error message in Cloudflare One Client GUI](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=748,height=421,format=webp/_astro/warp-gui-error.vzmG4-Ab.png)

## CF\_CAPTIVE\_PORTAL\_TIMED\_OUT

### Symptoms

- Unable to login to a captive portal network
- No Internet connectivity

### Cause

[Captive portal detection](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#captive-portal-detection) is turned on and one of the following issues occurred:

- The user did not complete the captive portal login process within the time limit set by the Cloudflare One Client.
- The captive portal redirected the user to a flow that is not yet supported by the captive portal detection feature.

### Resolution

1. Increase the [captive portal timeout](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#captive-portal-detection) to allow users more time to login.
2. If this does not resolve the issue, allow users to manually [disconnect](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#lock-device-client-switch). We recommend setting an [auto connect](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#auto-connect) value so that the client turns itself back on after a few minutes.

## CF\_CONNECTIVITY\_FAILURE\_UNKNOWN

### Symptoms

- Unable to connect the Cloudflare One Client
- No Internet connectivity
- User may be behind a captive portal

### Cause

The initial [connectivity check](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/firewall/#connectivity-checks) failed for an unknown reason. Refer to [Unable to connect the Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/common-issues/#unable-to-connect-warp) for the most common reasons why this error occurs.

### Resolution

1. Retrieve [client diagnostic logs](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/diagnostic-logs/) for the device.
2. Follow the troubleshooting steps in [Unable to connect the Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/common-issues/#unable-to-connect-warp).

## CF\_DNS\_LOOKUP\_FAILURE

### Symptoms

- Unable to connect the Cloudflare One Client
- Unable to browse the Internet
- `nslookup` and `dig` commands fail on the device

### Cause

The Cloudflare One Client was unable to resolve hostnames via its [local DNS proxy](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/client-architecture/#dns-traffic).

### Resolution

1. Verify that the network the user is on has DNS connectivity.
2. Verify that DNS resolution works when the Cloudflare One Client is disabled.
3. Ensure that no third-party tools are interfering with the Cloudflare One Client for control of DNS.
4. Ensure that no third-party tools are [performing TLS decryption](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/common-issues/#a-third-party-security-product-is-interfering-with-gateway) on traffic to the [WARP IP addresses](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/firewall/).

## CF\_DNS\_PROXY\_FAILURE

### Symptoms

- Unable to connect the Cloudflare One Client in a [mode that enables DNS filtering](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/).

### Cause

A third-party process (usually a third-party DNS software) is bound to port `53`, which is used by the Cloudflare One Client's [local DNS proxy](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/client-architecture/#dns-traffic) to perform DNS resolution. The name of third-party process will appear in the GUI error message.

On macOS, you may see `mDNSResponder` instead of the specific application name -- `mDNSResponder` is a macOS system process that handles DNS requests on behalf of other processes. There is no known way to determine which process caused `mDNSResponder` to bind to port `53`, but the most common culprits are virtual machine software (for example, Docker and VMware Workstation) and the macOS Internet Sharing feature.

### Resolution

1. Remove or disable DNS interception in the third-party process.

<details>

<summary>

mDNSResponder

</summary>

Below is a non-exhaustive list of third-party software that are known to cause <code>mDNSResponder</code> to bind to port <code>53</code>. Rather than try to stop <code>mDNSResponder</code>, you should either configure the third-party software so that they no longer use port <code>53</code>, or temporarily disable them before connecting the Cloudflare One Client.

- **Docker**: <a href="https://github.com/docker/for-mac/issues/7008#issuecomment-1746653802">Turn off kernel networking for UDP ↗︎</a> in Docker. Alternatively, uncheck **Start Docker Desktop when you sign in to your computer** under <a href="https://docs.docker.com/desktop/settings-and-maintenance/settings/#general">**Settings** &gt; **General** ↗︎</a>. Disabling the automatic startup process will prevent Docker from binding to port <code>53</code> before the Cloudflare One Client.
- **Internet Sharing feature**: To disable Internet Sharing:
  1. On macOS, go to **System Settings** &gt; **General** &gt; **Sharing**.
  2. Turn off **Internet Sharing**.
- **Certain VM software (such as VMware Workstation or Parallels)**: The presence of VM software does not guarantee that it is the offending program, since compatibility with the Cloudflare One Client is highly dependent on the VM's configuration. To work around the issue, connect the Cloudflare One Client before running any VMs:
  1. Stop/quit all VMs.
  2. Connect the Cloudflare One Client.
  3. Start the VMs again.
- **Apple Container**: <a href="https://github.com/apple/container">Apple Container ↗︎</a> will also bind <code>mDNSResponder</code> to port <code>53</code> if started before the Cloudflare One Client (or while the Client is stopped).
  1. On macOS, run this in the terminal to temporarily stop the container system: <code>container system stop</code>
  2. Cloudflare One Client DNS mode should now start with no errors.
  3. You can then restart the container system (<code>container system start</code>) and pass explicit DNS flags when running containers.

</details>

2. Alternatively, switch the Cloudflare One Client to [Traffic only mode](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/#traffic-only-mode) mode.

## CF\_FAILED\_READ\_SYSTEM\_DNS\_CONFIG

### Symptoms

- Unable to connect the Cloudflare One Client
- Unable to browse the Internet

### Cause

The Cloudflare One Client could not read the system DNS configuration, most likely because it contains an invalid nameserver or search domain.

### Resolution

On macOS and Linux, validate that `/etc/resolv.conf` is [formatted correctly ↗︎](https://man7.org/linux/man-pages/man5/resolv.conf.5.html) and check for [invalid characters](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/common-issues/#maclinux-the-devices-etcresolvconf-file-has-an-invalid-character).

On Windows, validate that the registry entry `HKLM\System\CurrentControlSet\Services\TCPIP\Parameters\SearchList` contains only valid search domains. Examples of invalid entries include IP addresses and domains that start with a period (such as `.local`).

## CF\_FAILED\_TO\_SET\_MTLS

### Symptoms

- Unable to connect the Cloudflare One Client

### Cause

The device failed to present a [valid mTLS certificate](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/device-enrollment/#check-for-mtls-certificate) during device enrollment.

### Resolution

1. Ensure that there are no admin restrictions on certificate installation.
2. Re-install the client certificate on the device.

## CF\_HAPPY\_EYEBALLS\_MITM\_FAILURE

### Symptoms

- Unable to connect the Cloudflare One Client

### Cause

A router, firewall, antivirus software, or other third-party security product is blocking UDP on the WARP ports.

### Resolution

1. Configure the third-party security product to allow the [Cloudflare One Client ingress IPs and ports](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/firewall/#warp-ingress-ip).
2. Ensure that your Internet router is working properly and try rebooting the router.
3. Check that the device is not revoked by going to **Team & Resources** > **Devices**.

## CF\_HOST\_UNREACHABLE\_CHECK

### Symptoms

- Unable to connect the Cloudflare One Client
- No Internet connectivity
- User may be behind a captive portal

### Cause

The [connectivity check](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/firewall/#connectivity-checks) inside of the WARP tunnel has failed.

### Resolution

1. Check for the presence of third-party HTTP filtering software (AV, DLP, or firewall) that could be intercepting traffic to the [WARP IPs](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/firewall).
2. In the third-party software, bypass inspection for all IP traffic going through the Cloudflare One Client. To find out what traffic routes through the WARP tunnel, refer to [Split Tunnels](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/split-tunnels/).

## CF\_INSUFFICIENT\_DISK

### Symptoms

- Unable to connect the Cloudflare One Client
- OS warns that the disk is full

### Cause

The hard drive is full or has incorrect permissions for the Cloudflare One Client to write data.

### Resolution

1. Ensure that your device meets the [HD space requirements](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/) for the Cloudflare One Client.
2. Check for disk permissions that may prevent the Cloudflare One Client from using disk space.
3. Empty trash or remove large files.

## CF\_INSUFFICIENT\_FILE\_DESCRIPTORS

### Symptoms

- Unable to connect the Cloudflare One Client
- Unable to open files on the device

### Cause

The device does not have sufficient file descriptors to create network sockets or open files.

### Resolution

Increase the file descriptor limit in your system settings.

## CF\_INSUFFICIENT\_MEMORY

### Symptoms

- Unable to connect the Cloudflare One Client
- Device is very slow

### Cause

The device does not have enough memory to run the Cloudflare One Client.

### Resolution

1. Ensure that your device meets the [minimum memory requirements](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/) for the Cloudflare One Client.
2. List all running processes to check memory usage.

## CF\_INVALID\_SERVER\_AUTH\_CONFIGURATION

### Symptoms

- Unable to connect the Cloudflare One Client
- The client shows **Invalid server authentication configuration**

### Cause

An MDM file sets the [`server_auth_config` or `regionalization` parameter](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/parameters/#server_auth_config) incorrectly. For example, the file sets `regionalization` without `server_auth_config`, sets `server_auth_config` without `regionalization` on a [regionalized account](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/regionalization/), or contains a malformed value.

### Resolution

1. On the device, run `warp-cli settings`. If the `Server auth config` line starts with `(local policy)` and shows `invalid`, the reason follows in parentheses.
2. In the MDM file, correct or remove the parameter that the reason refers to.
3. If the device does not use an MDM file, or the error continues, retrieve [client diagnostic logs](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/diagnostic-logs/) and [contact Cloudflare Support](https://developers.cloudflare.com/support/contacting-cloudflare-support/).

## CF\_LOCAL\_POLICY\_FILE\_FAILED\_TO\_PARSE

### Symptoms

- Unable to connect the Cloudflare One Client

### Cause

The Cloudflare One Client was deployed on the device using an invalid MDM configuration file.

### Resolution

1. Review the [managed deployment guide](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/) for your operating system.
2. Locate the MDM configuration file on your device.
3. Ensure that the file is formatted correctly and only contains [accepted arguments](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/parameters/).

## CF\_NO\_NETWORK

### Symptoms

- Unable to connect the Cloudflare One Client
- No Internet connectivity

### Cause

The device is not connected to a Wi-Fi network or LAN that has connectivity to the Internet.

### Resolution

1. Launch the network settings panel on your device.
2. Ensure that you are connected to a valid network.
3. Check that your device is retrieving a valid IP address.
4. If this does not resolve the error, try rebooting your device or running your system's network diagnostics tool.

## CF\_PACKET\_TUNNEL\_AWAITING\_SYSTEM

### Symptoms

- Unable to connect the Cloudflare One Client on macOS
- The client shows **Restart required**

### Cause

The device uses the [macOS Network Extension](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/macos-network-extension/) tunnel provider. After a client update, macOS keeps the previous version of the system extension running until it can replace it, typically at the next restart.

### Resolution

Restart the Mac.

## CF\_PACKET\_TUNNEL\_SETUP\_REQUIRED

### Symptoms

- Unable to connect the Cloudflare One Client on macOS
- The client shows **Setup required**

### Cause

The device uses the [macOS Network Extension](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/macos-network-extension/) tunnel provider, and the system extension or VPN configuration is not approved. The error code ends with one of these reasons:

- `(SystemExtensionApproval)`: The system extension is not installed or not approved.
- `(VpnConfigurationApproval)`: The user has not allowed the VPN configuration.
- `(BlockedBySystemPolicy)`: An MDM profile prevents the system extension from loading.

### Resolution

1. For `(SystemExtensionApproval)` or `(VpnConfigurationApproval)`, ask the user to open the Cloudflare One Client and approve the macOS prompts, or deploy the [MDM configuration profiles](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/macos-network-extension/#turn-on-the-network-extension-tunnel-provider) that pre-approve them.
2. For `(BlockedBySystemPolicy)`, allow team identifier `68WVV388M8` and bundle identifier `com.cloudflare.warp.PacketTunnel` in your System Extensions payload.

## CF\_PACKET\_TUNNEL\_UNAVAILABLE

### Symptoms

- Unable to connect the Cloudflare One Client on macOS
- The client shows **Couldn't connect**

### Cause

The device uses the [macOS Network Extension](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/macos-network-extension/) tunnel provider, and the packet tunnel provider failed to start or did not start connecting in time. The client retries automatically.

### Resolution

1. Wait for the client to retry.
2. If the error continues, restart the Mac.
3. If this does not resolve the error, retrieve [client diagnostic logs](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/diagnostic-logs/) for the device.

## CF\_REGIONAL\_CONFIGURATION\_REJECTED

### Symptoms

- Unable to connect the Cloudflare One Client
- The client shows **Regional configuration rejected**

### Cause

The Cloudflare server did not accept the device's regional configuration. One of the following occurred:

- The server reported that the device's configuration does not match the account's region. This can happen to any account, for example shortly after the account's [processing region](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/regionalization/#switch-regions) changes.
- On a [regionalized account](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/regionalization/), the client could not verify the server's certificate, or the server ended the TLS handshake.

The client fetches the latest configuration and retries automatically. The wait between retries starts at a few seconds and increases to a maximum of five minutes.

### Resolution

1. Wait for the client to retry. After a region switch, the client usually connects once it receives the new configuration.
2. If the error continues, run `warp-cli settings` on the device. If the `Regionalization` or `Server auth config` line starts with `(local policy)`, an MDM file pins the device to a region. Update or remove the [`regionalization` and `server_auth_config` parameters](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/parameters/#regionalization) so that they match the account's active processing region.
3. Ensure that no third-party security product performs TLS decryption on traffic to the [Cloudflare One Client ingress IPs](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/firewall/#warp-ingress-ip).
4. If this does not resolve the error, retrieve [client diagnostic logs](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/diagnostic-logs/) and [contact Cloudflare Support](https://developers.cloudflare.com/support/contacting-cloudflare-support/).

## CF\_REGIONAL\_TRANSPORT\_UNSUPPORTED

### Symptoms

- Unable to connect the Cloudflare One Client
- The client shows **Unsupported tunnel protocol for your region**

### Cause

The account is [regionalized](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/regionalization/), which requires the MASQUE [device tunnel protocol](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#device-tunnel-protocol) over HTTP/3. The device is configured to use WireGuard.

### Resolution

1. In the device profile, set **Device tunnel protocol** to **MASQUE**.
2. If the device uses an MDM file, set [`warp_tunnel_protocol`](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/parameters/#warp_tunnel_protocol) to `masque`, or remove the parameter.

## CF\_REGISTRATION\_MISSING

### Symptoms

- Unable to connect the Cloudflare One Client

### Cause

The device is not authenticated to an [organization](https://developers.cloudflare.com/cloudflare-one/setup/#2-create-a-zero-trust-organization) because:

- The device was revoked in Zero Trust.
- The registration was corrupted or deleted for an unknown reason.

### Resolution

1. Launch the Cloudflare One Client.
2. Go to **Profile** > **Account information**.
3. Select **Re-Authenticate**.
4. Complete the authentication steps required by your organization.
5. If this does not resolve the error, select **Logout** and then [re-enroll your device](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/manual-deployment/). Logging out is only possible if [Allow device to leave organization](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#allow-device-to-leave-organization) is enabled for your device.
6. If the issue persists, contact your administrator for assistance.

7) Launch the Cloudflare One Client.
8) Select the gear icon and go to **Preferences** > **Account**.
9) Select **Re-Authenticate Session**.
10) Complete the authentication steps required by your organization.
11) If this does not resolve the error, select **Logout from Cloudflare Zero Trust** and then log back in. Logging out is only possible if [Allow device to leave organization](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#allow-device-to-leave-organization) is enabled for your device.
12) If the issue persists, contact your administrator for assistance.

### CF\_REGISTRATION\_MISSING (Revoked)

#### Cause

Your device was unenrolled from your company's [organization](https://developers.cloudflare.com/cloudflare-one/setup/#2-create-a-zero-trust-organization) by an administrator on your account.

#### Resolution

Contact your company or team administrator for assistance.

## CF\_SERVICE\_CONNECTION\_LOST

### Symptoms

- The Cloudflare One Client GUI shows **Reconnecting to service**
- Unable to view or change the client status from the GUI

### Cause

The Cloudflare One Client GUI lost its connection to the Cloudflare One Client service on the device. This is usually temporary, for example while the service restarts.

### Resolution

The GUI reconnects automatically. No action is needed if the error clears on its own.

If the GUI cannot reconnect, it shows one of the following errors instead. Follow the resolution for that error.

- [CF\_SERVICE\_NOT\_ACCEPTING](#cf_service_not_accepting)
- [CF\_SERVICE\_NOT\_RESPONDING](#cf_service_not_responding)
- [CF\_SERVICE\_NOT\_RUNNING](#cf_service_not_running)

## CF\_SERVICE\_NOT\_ACCEPTING

### Symptoms

- The Cloudflare One Client GUI shows **Service not accepting connections**
- Unable to view or change the client status from the GUI

### Cause

The Cloudflare One Client service is running, but it is not accepting connections from the GUI. This can happen for a short time while the service starts.

### Resolution

1. Wait one minute. The GUI keeps trying to connect to the service.
2. If the error does not clear, [restart the client service](#restart-the-client-service).
3. If this does not resolve the error, restart your device.

## CF\_SERVICE\_NOT\_RESPONDING

### Symptoms

- The Cloudflare One Client GUI shows **Service not responding**
- Unable to view or change the client status from the GUI

### Cause

The Cloudflare One Client GUI connected to the Cloudflare One Client service, but the service did not respond in time.

### Resolution

1. [Restart the client service](#restart-the-client-service).
2. If this does not resolve the error, restart your device.

## CF\_SERVICE\_NOT\_RUNNING

### Symptoms

- The Cloudflare One Client GUI shows **Service not running**
- Unable to view or change the client status from the GUI

### Cause

The Cloudflare One Client service is not running on the device. For example, the service was stopped or failed to start.

### Resolution

1. [Start the client service](#restart-the-client-service).
2. If the service does not start, restart your device.
3. If this does not resolve the error, [reinstall the Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/).

## CF\_TLS\_INTERCEPTION\_BLOCKING\_DOH

### Symptoms

- DNS requests fail to resolve when the Cloudflare One Client is connected.

### Cause

A third-party application or service is intercepting DNS over HTTPS traffic from the Cloudflare One Client.

### Resolution

Configure the third-party application to exempt the [WARP DoH IPs](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/firewall/#doh-ip).

## CF\_TLS\_INTERCEPTION\_CHECK

### Symptoms

- Unable to connect the Cloudflare One Client

### Cause

A third-party security product on the device or network is performing TLS decryption on HTTPS traffic. For more information, refer to the [Troubleshooting guide](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/common-issues/#a-third-party-security-product-is-interfering-with-gateway).

### Resolution

In the third-party security product, disable HTTPS inspection and TLS decryption for the [WARP IP addresses](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/firewall/).

## Admin directed disconnect

### Symptoms

- Unable to connect the Cloudflare One Client

### Cause

The account administrator has disconnected the Cloudflare One Client for all devices registered to the account.

### Resolution

The account administrator must turn off both of the following features: - [Disconnect the Cloudflare One Client on all devices](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#disconnect-the-cloudflare-one-client-on-all-devices) - [Manage device connection using an external signal](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/#manage-device-connection-using-an-external-signal)

## Restart the client service

To restart the Cloudflare One Client service, run the command for your operating system as an administrator. The command also starts the service if it is stopped.

```sh
sudo launchctl kickstart -k system/com.cloudflare.1dot1dot1dot1.macos.warp.daemon
```

If the command returns `Could not find service`, load the service instead. The service starts when it loads.

```sh
sudo launchctl enable system/com.cloudflare.1dot1dot1dot1.macos.warp.daemon
sudo launchctl bootstrap system /Library/LaunchDaemons/com.cloudflare.1dot1dot1dot1.macos.warp.daemon.plist
```

In an elevated PowerShell window, run:

```powershell
Restart-Service -Name CloudflareWARP
```

Alternatively, restart the **Cloudflare One Client** service in the Windows **Services** app.

If [uninstall protection](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/settings/uninstall-protection/) is on, you cannot stop or restart the service. Restart your device instead.

```sh
sudo systemctl restart warp-svc
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/client-errors/#page","headline":"Client errors","description":"Reference information for Client errors in Zero Trust.","url":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/client-errors/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/client-errors/og.png?v=ef947ab86cd3e080","dateModified":"2026-12-21","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Debugging"]}
```
