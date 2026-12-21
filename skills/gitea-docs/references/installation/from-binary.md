---
date: "2017-06-19T12:00:00+02:00"
aliases:
  - /en-us/install-from-binary
---

# Installation from binary

## Download

Choose your version and platform on the [downloads page](https://dl.gitea.com/gitea/).

| Platform | File suffix |
| --- | --- |
| Linux | `linux-amd64` for 64-bit Intel/AMD, `linux-arm64`, `linux-arm-6` for ARMv6 or ARMv7, `linux-arm-5` or `linux-riscv64` |
| Windows | `windows-amd64.exe` or `windows-arm64.exe` |
| macOS | `darwin-arm64` for Apple silicon or `darwin-amd64` for Intel |
| FreeBSD | `freebsd-amd64` for 64-bit Intel/AMD |

Download Gitea @version@ for Linux AMD64 with `wget`.

```sh
wget https://dl.gitea.com/gitea/@version@/gitea-@version@-linux-amd64
```

## Verify signature

Keep the original filename. Verify with Sigstore or GPG.

### Sigstore

Download the [Sigstore](https://sigstore.dev/) bundle (`.sigstore.json`) and run [Cosign](https://docs.sigstore.dev/cosign/system_config/installation/).

```sh
cosign verify-blob gitea-@version@-linux-amd64 --bundle gitea-@version@-linux-amd64.sigstore.json --certificate-oidc-issuer=https://token.actions.githubusercontent.com --certificate-identity-regexp="https://github.com/go-gitea/gitea/.github/workflows/release-.*"
```

> **note**: Look for `Verified OK`.

### GPG

Download the matching `.asc` file and verify it with [Gitea's GPG key](https://keys.openpgp.org/search?q=teabot%40gitea.io).

```sh
gpg --keyserver hkps://keys.openpgp.org --recv 7C9E68152594688862D62AF62D9AE806EC1592E2
gpg --verify gitea-@version@-linux-amd64.asc gitea-@version@-linux-amd64
```

Look for `Good signature from "Teabot <teabot@gitea.io>"`.

## Recommended server configuration

> **note**: Change the default directories with [environment variables](../administration/environment-variables.md).

1. Check for Git 2.43.0 or later.

   ```sh
   git --version
   ```

2. Create a dedicated `git` account.

   **Ubuntu or Debian**

   ```sh
   adduser \
      --system \
      --shell /bin/bash \
      --gecos 'Git Version Control' \
      --group \
      --disabled-password \
      --home /home/git \
      git
   ```

   **Fedora, RHEL or CentOS**

   ```sh
   groupadd --system git
   adduser \
      --system \
      --shell /bin/bash \
      --comment 'Git Version Control' \
      --gid git \
      --home-dir /home/git \
      --create-home \
      git
   ```

3. Create the directories and let `git` write to `/etc/gitea` during setup.

   ```sh
   mkdir -p /var/lib/gitea/{custom,data,log}
   chown -R git:git /var/lib/gitea/
   chmod -R 750 /var/lib/gitea/
   mkdir /etc/gitea
   chown root:git /etc/gitea
   chmod 770 /etc/gitea
   ```

4. Set the working directory.

   ```sh
   export GITEA_WORK_DIR=/var/lib/gitea/
   ```

   :::note
   Keep `GITEA_WORK_DIR` set across restarts unless you use the supplied systemd service.
   :::

5. Install the verified binary.

   ```sh
   mv gitea-@version@-linux-amd64 gitea
   chmod +x gitea
   cp gitea /usr/local/bin/gitea
   ```

### Adding shell autocompletion

Use `bash`, `fish`, `pwsh` or `zsh` for `<shell>`.

```sh
gitea completion <shell>
```

## Running Gitea

> **note**: If SELinux is enforcing, [label the binary and data directory](selinux.md) and check the requirements for ports below 1024.

To skip the web installer, edit `/etc/gitea/app.ini` before startup.

1. Configure the database.
2. Generate the required secrets with [`gitea generate secret`](../administration/command-line.md#generate).
3. Set `INSTALL_LOCK = true`, `SECRET_KEY` and `INTERNAL_TOKEN` under `[security]`.

Run Gitea as a [Linux service](run-as-service-in-ubuntu.md) or start it as `git`.

```sh
GITEA_WORK_DIR=/var/lib/gitea/ /usr/local/bin/gitea web -c /etc/gitea/app.ini
```

> **note**: After setup, make `app.ini` read-only for `git`.

```sh
chmod 750 /etc/gitea
chown root:git /etc/gitea/app.ini
chmod 640 /etc/gitea/app.ini
```

## Upgrading

[Back up Gitea](../administration/backup-and-restore.md) and [upgrade the binary](upgrade-from-gitea.md#upgrade-from-binary).
Keep the binary at `/usr/local/bin/gitea` to preserve repository hooks.

- With systemd, run `systemctl restart gitea`.
- Without systemd, run `kill -1 $GITEA_PID` or `killall -1 gitea` to restart.
- To stop gracefully, run `kill $GITEA_PID` or `killall gitea`.

> **note**: Avoid `SIGKILL` (`-9`).

## Troubleshooting

### Port already in use

For `bind: address already in use`, check for another instance.
Choose a free `HTTP_PORT` under `[server]` in `app.ini` and update `ROOT_URL` as needed.
For HTTP, use `./gitea web -p $PORT` only if Gitea can write `app.ini`.

### Pushes fail after an upgrade

Moving or renaming the binary can break Git hooks.

```text
remote: ./hooks/pre-receive.d/gitea: line 2: [...]: No such file or directory
```

Resynchronizing overwrites edits to `hooks/<name>` and `hooks/<name>.d/gitea`.

1. In **Site Administration**, run **Resynchronize git hooks of all repositories (pre-receive, update, post-receive, proc-receive, ...)**.
2. For external SSH, run **Update the '.ssh/authorized_keys' file with Gitea SSH keys**.
