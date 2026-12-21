---
date: "2019-04-05T16:00:00+02:00"
aliases:
  - /en-us/faq
---

# FAQ

See [support options](./support.md).

## Which build should I download?

Download a numbered [release](https://dl.gitea.com/gitea/). For unreleased fixes on [`release/v28`](https://github.com/go-gitea/gitea/tree/release/v28), use `28-nightly`.

## Where is app.ini?

Check the startup logs or **Site Administration → Configuration → Summary → Configuration File Path**.
The default is `custom/conf/app.ini` under Gitea's work directory. For containers, check the volume mappings.

## Where does Gitea store what file

| Location | Settings and defaults in order |
| --- | --- |
| Work directory | `WORK_PATH` in `app.ini`, `--work-path`, `GITEA_WORK_DIR`, build default, binary directory |
| Data directory | `APP_DATA_PATH` under `[server]`, `data` under the work directory |
| Custom files | `--custom-path`, `GITEA_CUSTOM`, build default, `custom` under the work directory |
| Home directory | `HOME` on Unix, `USERPROFILE` or `HOMEDRIVE` + `HOMEPATH` on Windows |
| Repository root | `ROOT` under `[repository]`, `%(APP_DATA_PATH)/gitea-repositories` |
| Configuration file | `--config`, build default, `conf/app.ini` under the custom directory |
| SQLite database | `PATH` under `[database]`, `%(APP_DATA_PATH)/gitea.db` |

## Why is the clone URL wrong or missing?

Check your [reverse proxy](../administration/reverse-proxies.md) and `ROOT_URL` under `[server]` in `app.ini`.

- `DISABLE_HTTP_GIT=true` hides HTTP and HTTPS URLs.
- `DISABLE_SSH=true` hides SSH URLs.
- `SSH_EXPOSE_ANONYMOUS=false` hides SSH URLs from anonymous users.

## Why do uploads fail with 413 Request Entity Too Large?

Raise your reverse proxy's [upload limit](../administration/reverse-proxies.md#nginx).

## Why aren't my custom templates loading?

1. Check **Site Administration → Configuration → Summary → Custom File Root Path** or the [path defaults](#where-does-gitea-store-what-file).
2. Put [custom templates](../administration/customizing-gitea.md) under that directory.

## Can Gitea serve static sites like GitHub Pages?

Gitea has no built-in Pages server. Serve pages on a separate domain to prevent CSRF.
Use a [Pages server](https://codeberg.org/Codeberg/pages-server), a [Caddy plugin](https://github.com/42wim/caddy-gitea) or a reverse proxy for raw file URLs.

## Can I block sign-in for an active account?

Yes. Select **Disable Sign-In**.

## What is Swagger?

[Swagger](https://swagger.io/) provides Gitea's [API documentation](../development/api-usage.md#api-reference).
`ENABLE_SWAGGER=false` under `[api]` hides only the documentation.

## How can I prevent spam?

Configure spam controls under `[service]` in `app.ini`.

- Filter email domains with `EMAIL_DOMAIN_ALLOWLIST` or `EMAIL_DOMAIN_BLOCKLIST`.
- Set `ENABLE_CAPTCHA=true` for an image CAPTCHA.
- Set `DISABLE_REGISTRATION=true` and create users through **Site Administration**, the [CLI](../administration/command-line.md) or the [API](../development/api-usage.md).

Use [Fail2ban](../administration/fail2ban-setup.md) to block automated login attempts.

## How can I limit repository access?

- Set **Maximum Number of Repositories** to `0` to prevent non-admins from creating personal repositories.
- Select **Is Restricted** to grant access only through organizations, teams and collaborations, even for public repositories.

## Which SSH server should I use?

Use `sshd` on Unix. If unavailable, use Gitea's built-in SSH server.

## How can I add or fix a translation?

Submit changes on [Crowdin](https://crowdin.com/project/gitea). Translation updates overwrite direct edits.

## Why don't pushes trigger webhooks or Actions?

1. Run these tasks in **Site Administration**.
   - **Sync missed branches from git data to databases**
   - **Sync tags from git data to database**
   - **Resynchronize git hooks of all repositories**
2. Check that the repository filesystem supports `chmod a+x any-script` and doesn't use `noexec`.

## What if HTTPS works but SSH fails?

Run `ssh git@myremote.example` and check for the Gitea greeting.

```text
Hi there, <username>! You've successfully authenticated with the SSH key named <key name>.
Gitea does not provide shell access. If this is unexpected, please setup Gitea under another SSH user or use container to deploy.
```

If the connection fails, check your local SSH configuration.
If you connect without the greeting, check that Gitea manages the key.

### Permission denied (publickey)

```text
Permission denied (publickey).
fatal: Could not read from remote repository.
```

1. **Keep the private key on the client. Add only the public key to your Gitea account.**
2. Check the remote URL and SSH username before `@`.
3. Check the repository name and permissions on the server.
4. Check the system user's `.ssh` permissions and `.ssh/authorized_keys`. In **Site Administration**, run **Update the '.ssh/authorized_keys' file with Gitea SSH keys**.
5. Check the Gitea and SSH logs.

### SSH succeeds but Git can't read the repository

```text
fatal: Could not read from remote repository.

Please make sure you have the correct access rights
and the repository exists.
```

1. Check the `git` user's shell with `getent passwd git | cut -d: -f7`. Change it with `usermod` or `chsh` if needed.
2. Verify that `gitea serv` in `.ssh/authorized_keys` uses the correct configuration file.

## Why are releases or tags missing after migration?

Select **Releases** during [migration](../usage/repository/migration.md). Gitea imports tags automatically.

- To push local tags, run `git push --tags`.
- To sync missing tags across all repositories, run `gitea admin repo-sync-releases`.

## How can I create users before starting Gitea?

Run `gitea migrate` to initialize the database, then create users with the [admin CLI](../administration/command-line.md#admin).

## How can I change or reset a password?

- Enter your current password under **Settings → Account** to change it.
- Select **Forgot password?** on the sign-in page to reset it. If recovery is disabled, ask an administrator to [configure email](../administration/email-setup.md).
- Administrators can reset passwords under **Site Administration → User Accounts** or with the [admin CLI](../administration/command-line.md#admin). Use [`--config`](../administration/command-line.md#global-options) to select `app.ini`.

## Can I ignore database default warnings at startup?

Yes.

```text
2020/08/02 11:32:29 ...rm/session_schema.go:360:Sync() [W] Table user Column keep_activity_private db default is , struct default is 0
```

To update defaults, **back up the database** before recreating tables.

- For one table, run `gitea doctor recreate-table user`.
- For several tables, run `gitea doctor recreate-table table1 table2 ...`.
- For all tables, run `gitea doctor recreate-table`.

## How do I import repositories from disk?

1. Move the repositories outside Gitea's repository root.
2. Run [Gitea Importer](https://gitea.com/gitea/importer) with `--source-type local`.

## Why won't Gitea start on NFS?

1. Stop Gitea and test the NFS lock.

   ```bash
   flock -n /data-nfs/gitea/queues/common/LOCK echo 'lock acquired'
   ```

2. If the lock fails, check the NFS server logs.
3. To reset locks, run these commands on the NFS server.

   ```bash
   # /etc/init.d/nfs stop
   # rm -rf /var/lib/nfs/sm/*
   # /etc/init.d/nfs start
   ```
