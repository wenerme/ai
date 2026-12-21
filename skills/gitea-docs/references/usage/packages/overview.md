---
date: "2021-07-20T00:00:00+00:00"
---

# Overview

## Supported package managers

| Name | Language | Package client |
| ---- | -------- | -------------- |
| [Alpine](usage/packages/alpine.md) | - | `apk` |
| [Arch](usage/packages/arch.md) | - | `pacman` |
| [Cargo](usage/packages/cargo.md) | Rust | `cargo` |
| [Chef](usage/packages/chef.md) | - | `knife` |
| [Composer](usage/packages/composer.md) | PHP | `composer` |
| [Conan](usage/packages/conan.md) | C++ | `conan` |
| [Conda](usage/packages/conda.md) | - | `conda` |
| [Container](usage/packages/container.md) | - | OCI client |
| [CRAN](usage/packages/cran.md) | R | - |
| [Debian](usage/packages/debian.md) | - | `apt` |
| [Generic](usage/packages/generic.md) | - | HTTP client |
| [Go](usage/packages/go.md) | Go | `go` |
| [Helm](usage/packages/helm.md) | - | HTTP client, `cm-push` |
| [Maven](usage/packages/maven.md) | Java | `mvn`, `gradle` |
| [npm](usage/packages/npm.md) | JavaScript | `npm`, `yarn`, `pnpm` |
| [NuGet](usage/packages/nuget.md) | .NET | `nuget` |
| [Pub](usage/packages/pub.md) | Dart | `dart`, `flutter` |
| [PyPI](usage/packages/pypi.md) | Python | `pip`, `twine` |
| [RPM](usage/packages/rpm.md) | - | `yum`, `dnf`, `zypper` |
| [RubyGems](usage/packages/rubygems.md) | Ruby | `gem`, `Bundler` |
| [Swift](usage/packages/swift.md) | Swift | `swift` |
| [Terraform State](usage/packages/terraform.md) | - | `terraform`, `tofu` |
| [Terraform Module](usage/packages/terraform-module.md) | - | `terraform`, `terragrunt` |
| [Vagrant](usage/packages/vagrant.md) | - | `vagrant` |

## Access Restrictions

The owner's visibility controls read access except for [Terraform states](usage/packages/terraform.md#state-permissions).

| Access | User-owned packages | Organization-owned packages |
| --- | --- | --- |
| Read (public) | Anyone | Anyone |
| Read (limited) | Owner and unrestricted signed-in users | Members and unrestricted signed-in users |
| Read (private) | Owner | Members |
| Write | Owner | Teams with package write access |

Team permissions apply to all organization packages.

Give [personal access tokens](development/api-usage.md#authentication) `read:package` to download or `write:package` to publish.
Public-only tokens cannot access packages of limited or private owners.

## Link a package to a repository

In the package's **Settings**, select a repository and click **Update Repository Link**.
The link covers all versions.

## View, download or delete a package

Open **Packages** in the repository and select a package.

- To download a file, select it under **Assets**.
- To delete this version, click **Delete version**.
- To delete all versions, click **Settings → Delete package**.

Deletion is permanent.

## Disable the registry for a repository

In repository **Settings**, clear **Enable Repository Packages Registry**. This keeps existing packages.
