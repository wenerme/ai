---
date: "2017-04-08T11:34:00+02:00"
aliases:
  - /en-us/environment-variables
---

# Environment variables

```sh
GITEA_CUSTOM=/home/gitea/custom ./gitea web
```

## Gitea configuration

| Variable | Purpose |
| --- | --- |
| `GITEA_WORK_DIR` | Absolute working directory. |
| `GITEA_CUSTOM` | Absolute custom directory (default `{AppWorkPath}/custom`). |
| `GITEA_RUN_MODE` | Override `RUN_MODE` in `app.ini`. |
| `GITEA_RUNNER_REGISTRATION_TOKEN` | Instance runner registration token (at least 32 bytes). |
| `GITEA_RUNNER_REGISTRATION_TOKEN_FILE` | File containing the registration token. |

Set only one token variable. With Actions enabled, changing the token at startup permanently revokes the old one.

Apply [`GITEA__<section>__<KEY>` settings](./config-cheat-sheet.md#configure-gitea-with-environment-variables) before startup.

```sh
gitea config edit-ini --config /path/to/app.ini --in-place --apply-env
```

## Operating system variables

| Variable | Purpose |
| --- | --- |
| `USER` | Default `RUN_USER` if the OS username is unavailable. |
| `USERNAME` | Fallback if `USER` is empty. |
| `HOME` | Home directory outside Windows. |
| `USERPROFILE` | Windows home directory (default `HOMEDRIVE` + `HOMEPATH`). |
| `HOMEDRIVE` | Windows home drive, e.g. `C:`. |
| `HOMEPATH` | Home directory relative to `HOMEDRIVE`. |
| `SKIP_MINWINSVC` | Set to `1` to skip Windows service mode. |

See [Go runtime variables](https://pkg.go.dev/runtime#hdr-Environment_Variables) for `GOMEMLIMIT`, `GOGC`, `GOMAXPROCS` and `GODEBUG`.
