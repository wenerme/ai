---
date: "2016-12-01T16:00:00+02:00"
aliases:
  - /en-us/install-from-package
---

# Installation from packages

## Official packages

### macOS

Use [Homebrew](https://brew.sh/).

```sh
brew install gitea
```

## Unofficial packages

### Alpine Linux

Install the [community package](https://pkgs.alpinelinux.org/packages?name=gitea&branch=edge).

```sh
apk add gitea
```

### Arch Linux

Use [extra](https://www.archlinux.org/packages/extra/x86_64/gitea/) or the Arch Linux ARM packages for [aarch64](https://archlinuxarm.org/packages/aarch64/gitea) and [armv7h](https://archlinuxarm.org/packages/armv7h/gitea).

```sh
pacman -S gitea
```

### Gentoo Linux

Install [www-apps/gitea](https://packages.gentoo.org/packages/www-apps/gitea).

```sh
emerge gitea -va
```

### Canonical Snap

Install the [Gitea snap](https://snapcraft.io/gitea) on amd64 or arm64.

```sh
snap install gitea
```

### SUSE and openSUSE

On openSUSE Tumbleweed, add the [`devel:tools:scm` repository](https://download.opensuse.org/repositories/devel:/tools:/scm/openSUSE_Tumbleweed/).

```sh
zypper addrepo https://download.opensuse.org/repositories/devel:/tools:/scm/openSUSE_Tumbleweed/devel:tools:scm.repo
zypper refresh
zypper install gitea
```

### Windows

Use [Chocolatey](https://community.chocolatey.org/packages/gitea).

```sh
choco install gitea
```

### FreeBSD

1. Install the binary package.

   ```sh
   pkg install gitea
   ```

   For custom options, [build the port](https://docs.freebsd.org/en/books/handbook/ports/#ports-using).

   ```sh
   su -
   cd /usr/ports/www/gitea
   make install clean
   ```

2. Enable and start the service.

   ```sh
   sysrc gitea_enable=YES
   service gitea start
   ```

Find the configuration in `/usr/local/etc/gitea`.

### Others

[Browse other packages](https://gitea.com/gitea/awesome-gitea/src/branch/main/README.md#user-content-packages).
