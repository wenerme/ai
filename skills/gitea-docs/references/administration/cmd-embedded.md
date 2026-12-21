---
date: "2020-01-25T21:00:00-03:00"
aliases:
  - /en-us/cmd-embedded
---

# Embedded data extraction tool

To [customize Gitea](customizing-gitea.md), copy embedded files to matching paths under `custom`.

## Listing resources

```sh
gitea embedded list [--include-vendored] [patterns...]
```

Quote [glob patterns](https://github.com/gobwas/glob). Omit them to list all files.

| Pattern | Matches |
| --- | --- |
| `**.tmpl` | All templates |
| `templates/mail/**.tmpl` | Mail templates |
| `public/assets/img/**` | Files under `public/assets/img` |

Add `--include-vendored` for files under `public/vendor`.

```sh
$ gitea embedded list '**openid**'
public/assets/img/svg/gitea-openid.svg
```

## Viewing a resource

Match exactly one file to print it to stdout.

```sh
gitea embedded view [--include-vendored] {pattern}
```

## Extracting resources

Use at least one pattern and an existing destination directory.

```sh
gitea [--config {file}] [--custom-path {dir}] embedded extract [--destination {dir}|--custom] [--overwrite|--rename] [--include-vendored] {patterns...}
```

| Option | Effect |
| --- | --- |
| `--destination {dir}` | Output directory (defaults to the current directory) |
| `--custom` | Use `--custom-path`, `GITEA_CUSTOM` or `custom` under the work path, in that order |
| `--config {file}` | Use this `app.ini` for `WORK_PATH` when resolving `--custom` |
| `--overwrite` | Replace existing files |
| `--rename` | Rename existing files to `filename.bak`, replacing previous backups |

**Extract only files you customize. Upgrades leave overrides in place.**

### Extracting mail templates

```sh
mkdir tempdir
gitea embedded extract --destination tempdir 'templates/mail/**.tmpl'
```
