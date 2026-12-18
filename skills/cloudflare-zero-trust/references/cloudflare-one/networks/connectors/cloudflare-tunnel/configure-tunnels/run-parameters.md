---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: "Modify tunnel service parameters to control how `cloudflared` runs on your system, including logging, connection settings, and protocol options.\n"
title: Tunnel run parameters
image: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/og.png?v=6162f9d7cd064c35
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Tunnel run parameters

This page lists the configuration flags for the `cloudflared tunnel run` command. For a remotely-managed tunnel, add these flags to the [tunnel service](#add-run-parameters-to-tunnel-service). If you are using a locally-managed tunnel, add these flags to your [configuration file](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/configuration-file/) as key/value pairs.

## Add run parameters to tunnel service

Remotely-managed tunnels run as a service on your OS. To add run parameters to the tunnel service file:

On Linux, Cloudflare Tunnel installs itself as a system service using `systemctl`. By default, the service will be named `cloudflared.service`. To configure your tunnel on Linux:

1. Open `cloudflared.service`.

   ```sh
   sudo systemctl edit --full cloudflared.service
   ```

2. Modify the `cloudflared tunnel run` command with the desired configuration flag. For example,

   ```txt
   [Unit]
   Description=Cloudflare Tunnel
   After=network.target

   [Service]
   TimeoutStartSec=0
   Type=notify
   ExecStart=/usr/local/bin/cloudflared tunnel --loglevel info --logfile /var/log/cloudflared/cloudflared.log run --token <TOKEN VALUE>
   Restart=on-failure
   RestartSec=5s

   [Install]
   WantedBy=multi-user.target
   ```

3. Restart `cloudflared.service`:

   ```sh
   sudo systemctl restart cloudflared
   ```

4. To verify the new configuration, check the service status:

   ```sh
   sudo systemctl status cloudflared
   ```

   ```sh
   ● cloudflared.service - cloudflared
     Loaded: loaded (/etc/systemd/system/cloudflared.service; enabled; preset: enabled)
     Active: active (running) since Wed 2024-10-09 20:02:59 UTC; 2s ago
   Main PID: 2157 (cloudflared)
      Tasks: 8 (limit: 1136)
     Memory: 16.3M
        CPU: 136ms
     CGroup: /system.slice/cloudflared.service
             └─2157 /usr/bin/cloudflared tunnel --loglevel info --logfile /var/log/cloudflared/cloudflared.log run --token eyJhIjoi...
   ```

On macOS, Cloudflare Tunnel installs itself as a launch agent using `launchctl`. By default, the agent will be called `com.cloudflare.cloudflared`. To configure your tunnel on macOS:

1. Stop the `cloudflared` service.

   ```sh
   sudo launchctl stop com.cloudflare.cloudflared
   ```

2. Unload the configuration file.

   ```sh
   sudo launchctl unload /Library/LaunchDaemons/com.cloudflare.cloudflared.plist
   ```

3. Open `/Library/LaunchDaemons/com.cloudflare.cloudflared.plist` in a text editor.
4. Modify the `ProgramArguments` key with the desired configuration flag. For example,

   ```txt
   <plist version="1.0">
       <dict>
           <key>Label</key>
           <string>com.cloudflare.cloudflared</string>
           <key>ProgramArguments</key>
           <array>
               <string>/opt/homebrew/bin/cloudflared</string>
               <string>tunnel</string>
               <string>--logfile</string>
               <string><PATH></string>
               <string>--loglevel</string>
               <string>debug</string>
               <string>run</string>
               <string>--token</string>
               <string><TOKEN VALUE> </string>
           </array>
   ```

5. Load the updated configuration file.

   ```sh
   sudo launchctl load /Library/LaunchDaemons/com.cloudflare.cloudflared.plist
   ```

6. Start the `cloudflared` service.

   ```sh
   sudo launchctl start com.cloudflare.cloudflared
   ```

On Windows, Cloudflare Tunnel installs itself as a system service using the Registry Editor. By default, the service will be named `cloudflared`. To configure your tunnel on Windows:

1. Open the Registry Editor.
2. Go to **HKEY\_LOCAL\_MACHINE** > **SYSTEM** > **CurrentControlSet** > **Services** > **cloudflared**.
3. Double-click **ImagePath**.
4. Modify **Value data** with the desired configuration flag. For example,

   ```txt
   C:\Program Files (x86)\cloudflared\.\cloudflared.exe tunnel --loglevel info --logfile <PATH> run --token <TOKEN VALUE>
   ```

![Modify cloudflared service in the Registry Editor](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1180,height=1050,format=webp/_astro/remote-management-windows.BFUIIr2f.png)

## Parameters

### `autoupdate-freq`

| Syntax | Default |
| --- | --- |
| `cloudflared tunnel --autoupdate-freq <FREQ> run <UUID or NAME>` | `24h` |

Configures the frequency of `cloudflared` updates.

Built-in automatic updates are enabled when `cloudflared` is installed as a standalone binary and runs as a service. They are not available on Windows, for package-manager installations, or when `cloudflared` runs interactively in a terminal. When an update is available, `cloudflared` restarts to use the new version. The updater does not wait for the replacement process to connect to Cloudflare before shutting down the old process. Active connections may be interrupted. To control when updates occur, use [`no-autoupdate`](#no-autoupdate).

### `config`

Note

For locally-managed tunnels only.

| Syntax | Default |
| --- | --- |
| `cloudflared tunnel --config <PATH> run <UUID or NAME>` | `~/.cloudflared/config.yml` |

Specifies the path to a [configuration file](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/configuration-file/) in YAML format.

### `disable-path-normalization`

Note

Requires `cloudflared` version `2026.10.0` or later.

| Syntax | Default | Environment Variable |
| --- | --- | --- |
| `cloudflared tunnel --disable-path-normalization=<BOOLEAN> run <UUID or NAME>` | `true` | `TUNNEL_DISABLE_PATH_NORMALIZATION` |

When `false`, normalizes URLs before matching ingress rules for tunnels requiring [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/access-controls/) validation. The URL path sent to your origin stays the same. Set `--disable-path-normalization=false` to turn on normalization.

Version `2026.11.0` and later also handles semicolon-delimited path parameters during normalization.

The default is `true`. For the planned default change, refer to the [URL normalization changelog](https://developers.cloudflare.com/changelog/post/2026-10-22-cloudflared-path-normalization/).

### `dns-resolver-addrs`

Note

Requires `cloudflared` version 2025.7.0 or later.

| Syntax | Environment Variable |
| --- | --- |
| `cloudflared tunnel run --dns-resolver-addrs <IP:PORT> <UUID or NAME>` | `TUNNEL_DNS_RESOLVER_ADDRS` |

Specifies custom DNS resolver addresses for `cloudflared` to use instead of the host machine's default resolvers. Each address must be in `ip:port` format — providing an IP address without a port will cause `cloudflared` to fail to start. You can specify multiple resolvers by repeating the flag. For example,

```sh
cloudflared tunnel run --dns-resolver-addrs 1.1.1.1:53 --dns-resolver-addrs 1.0.0.1:53 <UUID or NAME>
```

When multiple resolvers are specified, `cloudflared` randomly selects one for each DNS request. A maximum of 10 resolver addresses are allowed.

### `edge-bind-address`

| Syntax | Environment Variable |
| --- | --- |
| `cloudflared tunnel --edge-bind-address <IP> run <UUID or NAME>` | `TUNNEL_EDGE_BIND_ADDRESS` |

Specifies the outgoing IP address used to establish a connection between `cloudflared` and the Cloudflare global network.

By default, `cloudflared` lets the operating system decide which IP address to use. This option is useful if you have multiple network interfaces available and want to prefer a specific interface.

The IP version of `edge-bind-address` will override [`edge-ip-version`](#edge-ip-version) (if provided). For example, if you enter an IPv6 source address, `cloudflared` will always connect to an IPv6 destination.

### `edge-ip-version`

| Syntax | Default | Environment Variable |
| --- | --- | --- |
| `cloudflared tunnel --edge-ip-version <VERSION> run <UUID or NAME>` | `4` | `TUNNEL_EDGE_IP_VERSION` |

Specifies the IP address version (IPv4 or IPv6) used to establish a connection between `cloudflared` and the Cloudflare global network. Available values are `auto`, `4`, and `6`.

The value `auto` relies on the host operating system to determine which IP version to select. The first IP version returned from the DNS resolution of the region lookup will be used as the primary set. In dual IPv6 and IPv4 network setups, `cloudflared` will separate the IP versions into two address sets that will be used to fallback in connectivity failure scenarios.

### `grace-period`

| Syntax | Default | Environment Variable |
| --- | --- | --- |
| `cloudflared tunnel --grace-period <PERIOD> run <UUID or NAME>` | `30s` | `TUNNEL_GRACE_PERIOD` |

When `cloudflared` receives SIGINT/SIGTERM it will stop accepting new requests, wait for in-progress requests to terminate, then shut down. Waiting for in-progress requests will timeout after this grace period, or when a second SIGTERM/SIGINT is received.

### `log-directory`

| Syntax | Environment Variable |
| --- | --- |
| `cloudflared tunnel --log-directory <PATH> run <UUID or NAME>` | `TUNNEL_LOGDIRECTORY` |

Writes logs to a file named `cloudflared.log` in the specified directory. When the file reaches 1 MB, `cloudflared` rotates it and keeps up to five backup files. Rotation is based on file size; there is no age-based retention.

Use `log-directory` for routine persistent logging. If you also specify [`logfile`](#logfile), `logfile` takes precedence.

### `logfile`

| Syntax | Environment Variable |
| --- | --- |
| `cloudflared tunnel --logfile <PATH> run <UUID or NAME>` | `TUNNEL_LOGFILE` |

Saves the application log to this file. `cloudflared` does not rotate this file. Use `logfile` for short troubleshooting sessions or when another tool manages log rotation. If you also specify [`log-directory`](#log-directory), `logfile` takes precedence. For more details on what information you need when contacting Cloudflare support, refer to [this guide](https://developers.cloudflare.com/cloudflare-one/faq/cloudflare-tunnels-faq/).

### `loglevel`

| Syntax | Default | Environment Variable |
| --- | --- | --- |
| `cloudflared tunnel --loglevel <VALUE> run <UUID or NAME>` | `info` | `TUNNEL_LOGLEVEL` |

Specifies the verbosity of logging for the local `cloudflared` instance. Available values are `debug`, `info` (default), `warn`, `error`, and `fatal`. At the `debug` level, `cloudflared` will log and display the request URL, method, protocol, content length, as well as all request and response headers. However, note that this can expose sensitive information in your logs.

### `metrics`

| Syntax | Default | Environment Variable |
| --- | --- | --- |
| `cloudflared tunnel --metrics <IP:PORT> run <UUID or NAME>` | Refer to [Tunnel metrics](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/monitor-tunnels/metrics/) | `TUNNEL_METRICS` |

Exposes a Prometheus endpoint on the specified IP address and port, which you can then query for [usage metrics](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/monitor-tunnels/metrics/).

### `no-autoupdate`

Note

This parameter does not apply when `cloudflared` runs on Windows, was installed by a package manager, or runs interactively in a terminal. Automatic updates are not available in these environments.

You can check if `cloudflared` was installed by a package manager by running `ls -la /usr/local/etc/cloudflared/` and looking for `.installedFromPackageManager` in the output.

| Syntax | Environment Variable |
| --- | --- |
| `cloudflared tunnel --no-autoupdate run <UUID or NAME>` | `NO_AUTOUPDATE` |

Disables automatic `cloudflared` updates. To change the automatic update interval instead, refer to [`autoupdate-freq`](#autoupdate-freq). For manual update methods and options to minimize downtime, refer to [Update `cloudflared`](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/update-cloudflared/).

### `output`

Note

Requires `cloudflared` version 2025.6.1 or later.

| Syntax | Default | Environment variables |
| --- | --- | --- |
| `cloudflared tunnel --output <FORMAT> run <UUID or NAME>` | `default` | `TUNNEL_LOG_OUTPUT`<br>`TUNNEL_MANAGEMENT_OUTPUT` |

Specifies the console log format. Available values are `default` and `json`.

The `json` value formats each log line as a JSON object. This format is useful for Kubernetes deployments and log collection systems that consume JSON.

### `origincert`

Note

For locally-managed tunnels only.

| Syntax | Default | Environment Variable |
| --- | --- | --- |
| `cloudflared tunnel --origincert <PATH> run <UUID or NAME>` | `~/.cloudflared/cert.pem` | `TUNNEL_ORIGIN_CERT` |

Specifies the [account certificate](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/tunnel-permissions/) for one of your zones, authorizing the client to serve as an origin for that zone. You can obtain a certificate by using the `cloudflared tunnel login` command or by visiting `https://dash.cloudflare.com/argotunnel`.

### `pidfile`

| Syntax | Environment Variable |
| --- | --- |
| `cloudflared tunnel --pidfile <PATH> run <UUID or NAME>` | `TUNNEL_PIDFILE` |

Writes the application's process identifier (PID) to this file after the first successful connection. Mainly useful for scripting and service integration.

### `post-quantum`

| Syntax | Environment Variable |
| --- | --- |
| `cloudflared tunnel run --post-quantum <UUID or NAME>` | `TUNNEL_POST_QUANTUM` |

By default, all Cloudflare Tunnel connections (over both [`quic`](#protocol) and [`http2`](#protocol)) prefer [X25519MLKEM768](https://developers.cloudflare.com/ssl/post-quantum-cryptography/#hybrid-key-agreement) post-quantum key agreement and fall back to classical encryption if a connection issue occurs. Starting with [`cloudflared` version 2026.12.2 ↗︎](https://github.com/cloudflare/cloudflared/releases/tag/2026.12.2), `--post-quantum` (or `--pq`) also activates [ML-DSA-44 certificate authentication](https://developers.cloudflare.com/tunnel/configuration/#post-quantum-authentication-beta) in beta.

When the flag is active, `cloudflared` requires post-quantum key agreement without classical fallback and authenticates Cloudflare tunnel endpoints using certificates signed by Cloudflare's private [ML-DSA-44 ↗︎](https://csrc.nist.gov/pubs/fips/204/final) certificate authority.

Starting in `cloudflared` version 2026.5.0, post-quantum key agreements are supported over both the `quic` and `http2` [protocols](#protocol). In earlier versions, post-quantum key agreements are only supported over `quic`, and the `--post-quantum` flag forces `cloudflared` to use `quic`.

### `protocol`

| Syntax | Default | Environment Variable |
| --- | --- | --- |
| `cloudflared tunnel --protocol <VALUE> run <UUID or NAME>` | `auto` | `TUNNEL_TRANSPORT_PROTOCOL` |

Specifies the protocol used to establish a connection between `cloudflared` and the Cloudflare global network. Available values are `auto`, `http2`, and `quic`.

The `auto` value will automatically configure the `quic` protocol. If `cloudflared` is unable to establish UDP connections, it will fallback to using the `http2` protocol.

Protocol selection and performance

Cloudflare applies the same request concurrency and rate limits to tunnels regardless of whether `cloudflared` connects over `quic` or `http2`. Throughput differences between the two protocols stem from transport behavior (such as TCP head-of-line blocking under packet loss on `http2` versus independent streams on `quic`) and network path conditions rather than Cloudflare throttling.

To inspect connection-level transport metrics, refer to [Tunnel metrics](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/monitor-tunnels/metrics/).

### `region`

| Syntax | Environment Variable |
| --- | --- |
| `cloudflared tunnel --region <VALUE> run <UUID or NAME>` | `TUNNEL_REGION` |

Allows you to choose the regions to which connections are established. Currently the only available value is `us`, which routes all connections through data centers in the United States. Omit or leave empty to connect to the global region.

When the region is set to `us`, `cloudflared` uses different US-specific hostnames and IPs. Refer to [Tunnel with firewall](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/tunnel-with-firewall/#region-us) for details.

Note

For [FedRAMP High ↗︎](https://www.cloudflare.com/cloudflare-for-government/) environments, the tunnel token determines routing to FedRAMP data centers automatically — no `--region` flag is required. Refer to [Tunnel with firewall](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/tunnel-with-firewall/#region-us#region-fedramp-high) for the FedRAMP-specific endpoints your firewall must allow.

### `retries`

| Syntax | Default | Environment Variable |
| --- | --- | --- |
| `cloudflared tunnel --retries <VALUE> run <UUID or NAME>` | `5` | `TUNNEL_RETRIES` |

Specifies the maximum number of retries for connection/protocol errors. Retries use exponential backoff (retrying at 1, 2, 4, 8, 16 seconds by default), so it is not recommended that you increase this value significantly.

### `tag`

| Syntax | Environment Variable |
| --- | --- |
| `cloudflared tunnel --tag <KEY=VAL> run <UUID or NAME>` | `TUNNEL_TAG` |

Specifies custom tags used to identify this tunnel. Multiple tags may be specified by adding additional `--tag <KEY=VAL>` flags to the command. If entering multiple tags into a configuration file, delimit with commas: `tag: {KEY1=VALUE1, KEY2=VALUE2}`.

### `token`

Note

For remotely-managed tunnels only.

| Syntax | Environment Variable |
| --- | --- |
| `cloudflared tunnel run --token <TUNNEL_TOKEN>` | `TUNNEL_TOKEN` |

Associates the `cloudflared` instance with a specific tunnel. The tunnel's token is shown in the dashboard when you first [create the tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel/). You can also retrieve the token using the [API](https://developers.cloudflare.com/api/resources/zero_trust/subresources/tunnels/subresources/cloudflared/subresources/token/methods/get/).

### `token-file`

Note

For remotely-managed tunnels only. Requires `2025.4.0` or later.

| Syntax | Environment Variable |
| --- | --- |
| `cloudflared tunnel run --token-file <PATH>` | `TUNNEL_TOKEN_FILE` |

Associates the `cloudflared` instance with a specific tunnel using a file which contains the token.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/#page","headline":"Tunnel run parameters","description":"Modify tunnel service parameters to control how cloudflared runs on your system, including logging, connection settings, and protocol options.","url":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/og.png?v=6162f9d7cd064c35","dateModified":"2026-04-17","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["CLI"]}
```
