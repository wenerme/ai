---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Install and update the Cloudflare One Client on Linux from the APT or DNF package repository.
title: Install from the Linux package repository
image: https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/linux-package-repository/og.png?v=f0082d1c63ffaf53
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Install from the Linux package repository

Cloudflare publishes the Cloudflare One Client for Linux to APT and DNF package repositories at `pkg.cloudflareclient.com`. When you install from the repository, your package manager verifies each package, installs its dependencies, and delivers new releases with your regular system updates.

The client is available as two packages:

- `cloudflare-warp` includes the daemon, command-line tools, and graphical interface.
- `cloudflare-mesh` includes the daemon and command-line tools without the graphical interface or its dependencies. It is available in version 2026.9 and later.

You cannot install both packages on the same device. The commands on this page install `cloudflare-warp`. To install the headless package, replace `cloudflare-warp` with `cloudflare-mesh`.

## Requirements

| **OS version** | RHEL 9 <sup>[1](#user-content-fn-1)</sup>, RHEL 10, Debian 12, Debian 13, Fedora 43, Fedora 44, Ubuntu 22.04 LTS, Ubuntu 24.04 LTS, Ubuntu 26.04 LTS |
| --- | --- |
| **Processor** | AMD64 / x86-64 or ARM64 / AArch64 |
| **vCPU** | 3 minimum, 4 recommended |
| **RAM without a desktop** | 1 GB minimum, 2 GB recommended (for example, Ubuntu Server) |
| **RAM with a desktop** | 4 GB minimum, 8 GB recommended (for example, Ubuntu GNOME) |
| **Disk space** | 250 MiB minimum, 500 MiB recommended |
| **Network interface type** | Wi-Fi or LAN |
| **MTU** | 1381 bytes recommended <sup>[2](#user-content-fn-2)</sup> |

## Footnotes

1. On RHEL 9 and later, enable the [Extra Packages for Enterprise Linux (EPEL) ↗︎](https://docs.fedoraproject.org/en-US/epel/) repository before installing `cloudflare-warp`. EPEL provides dependencies required by the client UI. For the RHEL commands, refer to [Getting started with EPEL ↗︎](https://docs.fedoraproject.org/en-US/epel/getting-started/). The `cloudflare-mesh` package has no graphical interface and does not require EPEL. [↩](#user-content-fnref-1)
2. Minimum 1281 bytes with [Path MTU Discovery](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/path-mtu-discovery/) [↩](#user-content-fnref-2)

## Install the client

The following commands configure the stable (GA) release channel. To receive beta releases instead, [switch release channels](#switch-release-channels) after you add the repository.

1. Add the Cloudflare GPG key:

   ```sh
   curl -fsSL https://pkg.cloudflareclient.com/pubkey.gpg | sudo gpg --yes --dearmor --output /usr/share/keyrings/cloudflare-warp-archive-keyring.gpg
   ```

2. Add the repository to your APT sources:

   ```sh
   echo "deb [signed-by=/usr/share/keyrings/cloudflare-warp-archive-keyring.gpg] https://pkg.cloudflareclient.com/ $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/cloudflare-client.list
   ```

3. Install the client:

   ```sh
   sudo apt-get update && sudo apt-get install cloudflare-warp
   ```

1) On RHEL, enable the [Extra Packages for Enterprise Linux (EPEL) ↗︎](https://docs.fedoraproject.org/en-US/epel/getting-started/) repository if you are installing `cloudflare-warp`. EPEL provides the dependencies for the tray icon and captive portal window. `cloudflare-mesh` does not require EPEL.
2) Add the repository:

   ```sh
   repo_file="$(mktemp)"
   curl -fsSL https://pkg.cloudflareclient.com/cloudflare-warp-ascii.repo --output "$repo_file" \
       && sudo install -m 0644 "$repo_file" /etc/yum.repos.d/cloudflare-warp.repo
   rm -f "$repo_file"
   ```

3) Install the client:

   ```sh
   sudo dnf update && sudo dnf install cloudflare-warp
   ```

## Switch release channels

The repository has two release channels:

- **GA** is recommended for production use. It uses the APT component `main` and the DNF repository path `/rpm`.
- **Beta** contains release candidates for evaluation. It uses the APT component `beta` and the DNF repository path `/rpm-beta`.

1. Change the final component in `/etc/apt/sources.list.d/cloudflare-client.list`:

   ```sh
   # Switch to beta
   sudo sed -i -E 's/ (main|beta)$/ beta/' /etc/apt/sources.list.d/cloudflare-client.list

   # Or return to GA
   sudo sed -i -E 's/ (main|beta)$/ main/' /etc/apt/sources.list.d/cloudflare-client.list
   ```

2. Upgrade the installed package:

   ```sh
   sudo apt-get update && sudo apt-get install --only-upgrade cloudflare-warp
   ```

1) Replace the repository file:

   ```sh
   # Switch to beta
   curl -fsSL https://pkg.cloudflareclient.com/cloudflare-warp-beta.repo | sudo tee /etc/yum.repos.d/cloudflare-warp.repo

   # Or return to GA
   curl -fsSL https://pkg.cloudflareclient.com/cloudflare-warp.repo | sudo tee /etc/yum.repos.d/cloudflare-warp.repo
   ```

2) Upgrade the installed package:

   ```sh
   sudo dnf clean all && sudo dnf --refresh upgrade cloudflare-warp
   ```

Note

Switching from beta to GA does not downgrade a newer installed version. After you return to the GA channel, install an available GA version with APT's `--allow-downgrades` option, or run `dnf distro-sync`.

## Switch packages

To move a device between `cloudflare-warp` and `cloudflare-mesh`, install the other package. Registration and other client state are not guaranteed to be preserved when you switch, so you may need to enroll the device again. Upgrades within the same package preserve state.

```sh
# Full to headless
sudo apt-get install cloudflare-mesh

# Headless to full
sudo apt-get install cloudflare-warp
```

```sh
# Full to headless
sudo dnf swap cloudflare-warp cloudflare-mesh

# Headless to full
sudo dnf swap cloudflare-mesh cloudflare-warp
```

## View package changelogs

```sh
apt changelog cloudflare-warp
```

```sh
dnf repoquery --changelogs cloudflare-warp
```

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/linux-package-repository/#page","headline":"Install from the Linux package repository","description":"Install and update the Cloudflare One Client on Linux from the APT or DNF package repository.","url":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/linux-package-repository/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/linux-package-repository/og.png?v=f0082d1c63ffaf53","dateModified":"2026-12-04","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
