---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Feature documentation for Cloudflare One client packet captures.
title: Client packet capture
image: https://developers.cloudflare.com/cloudflare-one/insights/dex/diagnostics/client-packet-capture/og.png?v=0f7a8b805101ff57
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Client packet capture

<details>

<summary>

Feature availability

</summary>

| <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/">Client modes</a> | <a href="https://www.cloudflare.com/teams-pricing/">Zero Trust plans ↗︎</a> |
| --- | --- |
| <ul><li>Traffic and DNS mode</li><li>Traffic only mode</li></ul> | All plans |

| System | Availability | Minimum client version |
| --- | --- | --- |
| Windows | ✅ | 2024.12.492.0 |
| macOS | ✅ | 2024.12.492.0 |
| Linux | ✅ | 2024.12.492.0 |
| iOS | ❌ | |
| Android | ❌ | |
| ChromeOS | ❌ | |

</details>

Remote captures allow administrators to collect packet captures (PCAPs) and Cloudflare One Client diagnostic logs directly from end user devices. A packet capture is a recording of network traffic at the packet level. This data can be used to troubleshoot network problems, investigate security incidents, and identify performance bottlenecks.

## Start a remote capture

Devices must be actively connected to the Internet for remote captures to run.

To capture data from a remote device:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **DEX** > **Remote captures**.
2. Select up to 10 devices that you want to run a capture on. Devices must be [registered](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/) in your Zero Trust organization.
3. Configure the types of captures to run.
   - **Packet captures (PCAP)**: Performs packet captures for traffic outside of the WARP tunnel (default network interface) and traffic inside of the WARP tunnel ([virtual interface](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/client-architecture/#ip-traffic)).
   - **Device diagnostic logs**: Generates a [Cloudflare One Client diagnostic log](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/diagnostic-logs/#warp-diag-logs) of the past 96 hours. To include a routing test for all IPs and domains in your [Split Tunnel configuration](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/split-tunnels/), select **Test all routes**. Note

     **Test all routes** will extend the time for diagnostics to run and may temporarily impact device performance during the test.
4. Select **Run diagnostics**.

DEX will now send capture requests to the configured devices. If the Cloudflare One Client is disconnected, the capture will time out after 10 minutes.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Cloudflare DEX Write** permission.

Devices must be actively connected to the Internet for remote captures to run.

1. Find the device ID and user email of each device that you want to run a capture on, and confirm that `eligible` is `true`:

   ```sh
   cf zero-trust dex commands eligible-devices list --page 1 --per-page 50 --search "<DEVICE_NAME>"
   ```

2. Create a JSON file that lists the captures to run. Each entry targets one device. The following example runs a packet capture and a diagnostic log on the same device:

   *commands.jsonjson*



   ```json
   [
   	{
   		"device_id": "<DEVICE_ID>",
   		"user_email": "<USER_EMAIL>",
   		"type": "pcap",
   		"args": { "time-limit-min": 5, "max-file-size-mb": 50 }
   	},
   	{
   		"device_id": "<DEVICE_ID>",
   		"user_email": "<USER_EMAIL>",
   		"type": "warp-diag",
   		"args": { "test-all-routes": false }
   	}
   ]
   ```

   Set `type` and its optional `args` for each capture:
   - `pcap`: Packet captures for traffic outside of the WARP tunnel (default network interface) and inside of the WARP tunnel ([virtual interface](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/client-architecture/#ip-traffic)).
     - `time-limit-min`: Capture duration in minutes.
     - `max-file-size-mb`: Maximum capture size in MB. Captures larger than this value are not uploaded.
     - `packet-size-bytes`: Number of bytes saved per packet. Defaults to `160`.
   - `warp-diag`: A [Cloudflare One Client diagnostic log](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/diagnostic-logs/#warp-diag-logs) of the past 96 hours.
     - `test-all-routes`: Set to `true` to include a routing test for all IPs and domains in your [Split Tunnel configuration](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/split-tunnels/). This extends the time for diagnostics to run and may temporarily impact device performance.

   For capture limits, refer to [Limitations](#limitations).
3. Start the captures with [`cf zero-trust dex commands create`](https://developers.cloudflare.com/cloudflare-one/insights/dex/cli-commands/#cf-zero-trust-dex-commands-create):

   ```sh
   cf zero-trust dex commands create --commands "$(cat commands.json)"
   ```

   The output lists one command `id` per capture, each with a `status` of `PENDING_EXEC`.

DEX sends capture requests to the configured devices. If the Cloudflare One Client is disconnected, the capture times out after 10 minutes. To check how many captures your account can still run, use `cf zero-trust dex commands quota get`.

## Check remote capture status

To view a list of captures, go to **Insights** > **Digital experience** > **Diagnostics**. The **Status** column displays one of the following options:

- **Success**: The capture is complete and ready for download. Any partially successful captures will still upload to Cloudflare. For example, there could be a scenario where the PCAP succeeds on the primary network interface but fails on the WARP tunnel interface. You can [review PCAP results](https://developers.cloudflare.com/cloudflare-one/insights/dex/diagnostics/client-packet-capture/#download-remote-captures) to determine which PCAPs succeeded or failed.
- **Running**: The capture is in progress on the device.
- **Pending Upload**: The capture is complete but not yet ready for download.
- **Failed**: The capture has either timed out or encountered an error. To retry the capture, check the Cloudflare One Client version and [connectivity status](https://developers.cloudflare.com/cloudflare-one/insights/dex/monitoring/#fleet-status), then start a [new capture](https://developers.cloudflare.com/cloudflare-one/insights/dex/diagnostics/client-packet-capture/#start-a-remote-capture).

List recent captures and review the `status` of each command:

```sh
cf zero-trust dex commands list --page 1 --per-page 20
```

To filter the list, add `--device-id <DEVICE_ID>` or `--command-type` (`pcap` or `warp-diag`). The `status` field displays one of the following values:

- `SUCCESS`: The capture is complete and ready for [download](#download-remote-captures).
- `PENDING_EXEC`: The capture has been sent to the device and has not finished running.
- `PENDING_UPLOAD`: The capture is complete but not yet ready for download.
- `FAILED`: The capture has either timed out or encountered an error. To retry the capture, check the Cloudflare One Client version and [connectivity status](https://developers.cloudflare.com/cloudflare-one/insights/dex/monitoring/#fleet-status), then start a [new capture](#start-a-remote-capture).

## Download remote captures

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **DEX** > **Remote captures**.
2. Find a successful capture.
3. Select the three-dot menu and select **Download**.

This will download a ZIP file to your local machine called `<capture-id>.zip`. DEX will store capture data according to our [log retention policy](https://developers.cloudflare.com/cloudflare-one/insights/logs/#log-retention).

Note

`cf` does not yet support downloading remote captures. Download captures from the dashboard.

### Device PCAP contents

The downloaded PCAP folder contains three files:

- `capture-default.pcap`: Packet captures for the primary network interface.
- `capture-tunnel.pcap`: Packet captures for traffic inside of the WARP tunnel.
- `results.json`: Reports successful and failed packet captures.

You can analyze `.pcap` files using Wireshark or another third-party packet capture tool.

### Diagnostic log files

Refer to [Cloudflare One Client diagnostic logs](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/diagnostic-logs/#warp-diag-logs) for a description of each file.

## Diagnostics analyzer (beta)

The diagnostics analyzer highlights what Cloudflare determines to be the most important detection events in a `warp-diag` log. You can use the detection report to help parse your [log files](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/troubleshooting/diagnostic-logs/#warp-diag-logs) and identify the root cause of client issues. The diagnostics analyzer is only available for logs [collected via the dashboard](#collect-logs-via-the-dashboard).

To access the diagnostics analyzer:

1. In [Cloudflare One ↗︎](https://one.dash.cloudflare.com/), go to **DEX** > **Remote captures**.
2. Locate an existing `warp-diag` log from the list or select **Run diagnostics** to generate a new `warp-diag` log.
3. Select the three dots for the `warp-diag` log that you want to analyze, then select **View Device Diag**.

   The **Overview** tab will display an [AI-generated summary](https://developers.cloudflare.com/fundamentals/reference/cloudy-ai-agent/) of the results, a list of detection events, and basic device information.<details><summary>

   Explanation of the fields</summary>

   | Field | Description |
   | --- | --- |
   | Detection type | A common Cloudflare One Client issue that can appear in the diagnostic logs. |
   | Occurrences | Number of times an issue was detected in the logs. |
   | Severity level | Indicates the impact of the issue on Cloudflare One Client functionality. The severity levels are:<ul><li>**Critical**: Issue causes complete loss of functionality.</li><li>**Warning**: Issue causes degraded functionality but core features should still work.</li><li>**No detection**: Issue was not detected in the logs.</li></ul> |
   | Operating system | OS and OS version of the device. |
   | Cloudflare One Client version | <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/">Cloudflare One Client release version</a> |
   | Profile ID | <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/device-profiles/">device profile</a> UUID |
   | Service mode | <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/">Client mode</a> |
   | Configuration name | Name of the <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/switch-organizations/">Zero Trust organization</a> that the Cloudflare One Client is connected to. |
   | Device ID | ID generated by the Cloudflare One Client. |</details>

4. Select a detection type for more information about the event and recommended next steps.

Cloudflare DEX will store the `warp-diag` log and its detection report per our [log retention policy](https://developers.cloudflare.com/cloudflare-one/insights/logs/#log-retention). To save a copy onto your local machine, [download the log file](#download-remote-captures) and go to the **JSON file** tab to copy the report in JSON format.

## Limitations

- Packet captures are subject to the following limits:

  | Limit Type | Maximum Value |
  | --- | --- |
  | Time limit | 600 seconds |
  | File size | 50 MB |
  | Packet size | 1500 bytes |
- Cloudflare One Client diagnostic logs have no file size limit, but files larger than 100 MB cannot be uploaded to Cloudflare and must be shared directly with the admin.
- Windows devices do not support concurrent remote captures. If you start a remote capture while another is in progress, the second capture will fail immediately.
- PCAPs will fail on Windows if you have another third-party packet capture tool (such as, Packet Monitor `pktmon`) running.
- On Windows, packet captures may fail on devices configured with a non-English language due to limitations with the underlying `PktMon` tool.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/insights/dex/diagnostics/client-packet-capture/#page","headline":"Client packet capture","description":"Feature documentation for Cloudflare One client packet captures.","url":"https://developers.cloudflare.com/cloudflare-one/insights/dex/diagnostics/client-packet-capture/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/insights/dex/diagnostics/client-packet-capture/og.png?v=0f7a8b805101ff57","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Debugging"]}
```
