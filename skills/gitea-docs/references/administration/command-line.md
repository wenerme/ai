---
date: "2017-01-01T16:00:00+02:00"
aliases:
  - /en-us/command-line
---

# Gitea Command Line

## Usage

`gitea [global options] command [command or global options] [arguments...]`

Gitea defaults to `web`.

## Global options

| Option | Effect |
| --- | --- |
| `--help`, `-h` | Show help |
| `--version`, `-v` | Print the version with `gitea --version` (no subcommand) |
| `--work-path path`, `-w path` | Work directory (default `$GITEA_WORK_DIR` or the executable's directory) |
| `--custom-path path`, `-C path` | Custom directory (default `$GITEA_CUSTOM` or `{WorkPath}/custom`) |
| `--config path`, `-c path` | Configuration file (default `{CustomPath}/conf/app.ini`) |

## Commands

### web

Start the server.

| Option | Effect |
| --- | --- |
| `--port number`, `-p number` | Override `HTTP_PORT` (default `3000`) and update `LOCAL_ROOT_URL` in `app.ini` |
| `--install-port number` | Installation page port (default `3000`) |
| `--pid path`, `-P path` | Write a PID file |
| `--quiet`, `-q` | Show only fatal errors until logging starts |
| `--verbose` | Show trace logs until logging starts |

- `gitea web`
- `gitea web --port 80`
- `gitea web --config /etc/gitea.ini --pid /some/custom/gitea.pid`

For ports below 1024 on Linux, run `sudo setcap 'cap_net_bind_service=+ep' /path/to/gitea` after installation and each upgrade. Avoid running Gitea as root.

### admin

#### admin user list

Add `--admin` to `gitea admin user list` to list only administrators.

#### admin user delete

Select the user by `--id`, `--username` (`-u`) or `--email` (`-e`).

**`--purge` also deletes the user's repositories, regular comments, packages, organization memberships and any organization where the user is the last owner.**

```sh
gitea admin user delete --id 1
```

#### admin user create

For `User`, supply one of `--password`, `--password-file` or `--random-password`.
For `Bot`, omit password options, `--must-change-password` and `--admin`.

| Option | Value or effect |
| --- | --- |
| `--username value` | Username (required, `--name` is deprecated) |
| `--email value` | Email address (required) |
| `--password value` | Initial password |
| `--password-file path` | Password file or `-` for stdin |
| `--random-password` | Generate and print a password |
| `--random-password-length value` | Generated password length (default `12`) |
| `--user-type value` | `User` (default) or `Bot` |
| `--fullname value` | Full name |
| `--admin` | Grant admin rights |
| `--restricted` | Restrict the account |
| `--must-change-password` | Require a password change at first sign-in (default except for the first user). Use `--must-change-password=false` to skip it |
| `--access-token` | Create an access token |
| `--access-token-name value` | Token name (default `gitea-admin`, requires `--access-token`) |
| `--access-token-scopes value` | Comma-separated scopes (default `all`, requires `--access-token`) |

```sh
gitea admin user create --username myname --password asecurepassword --email me@example.com
```

#### admin user change-password

Supply `--username value` (`-u value`) and `--password value` (`-p value`).
Use `--must-change-password=false` to skip the required password change at next sign-in.

```sh
gitea admin user change-password --username myname --password asecurepassword
```

#### admin user must-change-password

Require a password change for `[username...]` or `--all` (`-A`).

- Repeat `--exclude username` (`-e username`) to exclude users.
- Use `--unset` to lift the requirement.

#### admin user generate-access-token

| Option | Value or effect |
| --- | --- |
| `--username value`, `-u value` | Username (required) |
| `--token-name value`, `-t value` | Token name (default `gitea-admin`) |
| `--scopes value` | Comma-separated [scopes](../development/oauth2-provider.md#scopes), e.g. `all` (default), `public-only,read:issue` or `write:repository,write:user` |
| `--raw` | Print only the token |

- `gitea admin user generate-access-token --username myname --token-name mytoken`
- `gitea admin user generate-access-token --help`

#### admin user disable-2fa

Disable two-factor authentication by `--username value` (`-u value`) or `--id value`.

```sh
gitea admin user disable-2fa --username myname
```

#### admin user change-type

Convert a local non-admin account with `--username value` (`-u value`) and `--user-type value` (`User` or `Bot`).

```sh
gitea admin user change-type --username myname --user-type Bot
```

#### admin repo-sync-releases

Sync releases with tags in all repositories.

#### admin sendmail

Queue mail for active users with email addresses. Gitea must be running with mail enabled.

| Option | Value or effect |
| --- | --- |
| `--title value` | Subject (required) |
| `--content value` | Message body |
| `--force`, `-f` | Skip confirmation |

#### admin regenerate

- `gitea admin regenerate hooks` regenerates Git hooks for all repositories.
- `gitea admin regenerate keys` regenerates `authorized_keys`.

#### admin auth list

`gitea admin auth list` lists external authentication sources.

| Option | Table format |
| --- | --- |
| `--min-width value` | Minimum cell width including padding (default `0`) |
| `--tab-width value` | Tab width (default `8`) |
| `--padding value` | Cell padding (default `1`) |
| `--pad-char value` | ASCII padding character (default tab) |
| `--vertical-bars` | Separate columns with vertical bars |

#### admin auth delete

Delete a source by `--id`.

```sh
gitea admin auth delete --id 1
```

#### admin auth add-oauth and update-oauth

`update-oauth` requires the [OAuth2 source](authentication.md#oauth2-and-openid-connect) ID (`--id`).

| Option | Value or effect |
| --- | --- |
| `--name` | Source name |
| `--provider` | OAuth2 provider |
| `--key` | Client ID |
| `--secret` | Client secret |
| `--secret-file` | Client secret file or `-` for stdin |
| `--auto-discover-url` | Discovery URL (required when adding OpenID Connect or AWS Cognito) |
| `--use-custom-urls=true` | Enable custom URLs and tenant ID |
| `--custom-tenant-id` | Azure AD v2 tenant ID |
| `--custom-auth-url` | Authorization URL for GitLab, GitHub, Gitea or Nextcloud, or Mastodon's base URL |
| `--custom-token-url` | Token URL for GitLab, GitHub, Gitea or Nextcloud |
| `--custom-profile-url` | Profile URL for GitLab, GitHub, Gitea or Nextcloud |
| `--custom-email-url` | Email URL for GitHub |
| `--icon-url` | Sign-in button icon URL |
| `--skip-local-2fa` | Skip Gitea two-factor authentication |
| `--scopes` | Requested scopes |
| `--ssh-public-key-claim-name` | SSH public key claim |
| `--full-name-claim-name` | Full name claim |
| `--required-claim-name` | Claim required for sign-in |
| `--required-claim-value` | Required claim value |
| `--group-claim-name` | Group name claim |
| `--admin-group` | Admin group |
| `--restricted-group` | Restricted group |
| `--group-team-map` | JSON mapping of groups to organization teams |
| `--group-team-map-removal` | Remove users from teams when they leave mapped groups |

- `gitea admin auth add-oauth --name external-github --provider github --key OBTAIN_FROM_SOURCE --secret OBTAIN_FROM_SOURCE`
- `gitea admin auth update-oauth --id 1 --name external-github-updated`

#### admin auth add-smtp and update-smtp

`add-smtp` requires `--name`, `--host` and `--port`. `update-smtp` requires `--id`.

| Option | Value or effect |
| --- | --- |
| `--name` | Source name |
| `--auth-type` | `PLAIN` (default), `LOGIN` or `CRAM-MD5` |
| `--host` | SMTP host |
| `--port` | SMTP port |
| `--force-smtps` | Force SMTPS (automatic on `465`) |
| `--skip-verify` | Skip TLS certificate verification |
| `--helo-hostname` | EHLO or HELO hostname (default system hostname) |
| `--disable-helo` | Use `localhost` for EHLO or HELO |
| `--allowed-domains` | Comma-separated domains (empty allows all) |
| `--skip-local-2fa` | Skip Gitea two-factor authentication |
| `--active` | Enable the source (default on creation) |

Use `--option` or `--option=true` to enable a flag and `--option=false` to disable it.

- `gitea admin auth add-smtp --name smtp --host smtp.mydomain.org --port 587 --skip-verify --active`
- `gitea admin auth update-smtp --id 1 --host smtp.mydomain.org --port 587 --skip-verify=false`
- `gitea admin auth update-smtp --id 1 --active=false`

#### admin auth add-ldap and update-ldap

Use `add-ldap` and `update-ldap` for [BindDN](authentication.md#ldap-via-binddn).
Use `add-ldap-simple` and `update-ldap-simple` for [simple auth](authentication.md#ldap-using-simple-auth).

| Option | Both LDAP modes |
| --- | --- |
| `--id value` | Source ID (required for updates) |
| `--name value` | Source name (required on creation) |
| `--not-active` | Deactivate the source |
| `--active` | Activate the source |
| `--security-protocol value` | `unencrypted`, `LDAPS` or `StartTLS` (required on creation) |
| `--skip-tls-verify` | Skip TLS certificate verification |
| `--allow-deactivate-all` | Allow an empty search to deactivate all synced users from this source (BindDN with `UPDATE_EXISTING=true` only) |
| `--skip-local-2fa` | Skip Gitea two-factor authentication |
| `--host value` | Comma-separated hosts or `ldap://`, `ldaps://` or `ldap+starttls://` URLs (required on creation) |
| `--port value` | Port for plain hostnames (required on creation) |
| `--user-search-base value` | User base DN (required for `add-ldap`) |
| `--user-filter value` | User lookup filter (required on creation) |
| `--admin-filter value` | Grant admin rights to matching users |
| `--restricted-filter value` | Restrict matching users |
| `--username-attribute value` | Username attribute |
| `--firstname-attribute value` | First name attribute |
| `--surname-attribute value` | Surname attribute |
| `--email-attribute value` | Email attribute (required on creation) |
| `--public-ssh-key-attribute value` | SSH public key attribute |
| `--public-gpg-key-attribute value` | ASCII-armored GPG public key attribute |
| `--ssh-keys-are-verified` | Mark newly imported SSH keys as verified |
| `--avatar-attribute value` | Avatar attribute |

| Option | BindDN only |
| --- | --- |
| `--bind-dn value` | DN for user searches |
| `--bind-password value` | Bind DN password |
| `--attributes-in-bind` | Read user attributes as the bind account |
| `--synchronize-users` | Enable user synchronization |
| `--disable-synchronize-users` | Disable user synchronization |
| `--page-size value` | Search page size |
| `--enable-groups` | Enable LDAP groups |
| `--group-search-base-dn value` | Base DN for groups |
| `--group-member-attribute value` | Group attribute listing members |
| `--group-user-attribute value` | User attribute listed in groups |
| `--group-filter value` | Require membership in a matching group |
| `--group-team-map value` | Map LDAP groups to organization teams |
| `--group-team-map-removal` | Remove users from teams when they leave mapped groups |

- `gitea admin auth add-ldap --name ldap --security-protocol unencrypted --host mydomain.org --port 389 --user-search-base "ou=Users,dc=mydomain,dc=org" --user-filter "(&(objectClass=posixAccount)(|(uid=%[1]s)(mail=%[1]s)))" --email-attribute mail`
- `gitea admin auth update-ldap --id 1 --name "my ldap auth source"`
- `gitea admin auth update-ldap --id 1 --username-attribute uid --firstname-attribute givenName --surname-attribute sn`

#### admin auth add-ldap-simple and update-ldap-simple

Use the [shared LDAP options](#admin-auth-add-ldap-and-update-ldap) and `--user-dn value` for the user's DN (required on creation).

- `gitea admin auth add-ldap-simple --name ldap --security-protocol unencrypted --host mydomain.org --port 389 --user-dn "cn=%s,ou=Users,dc=mydomain,dc=org" --user-filter "(&(objectClass=posixAccount)(cn=%s))" --email-attribute mail`
- `gitea admin auth update-ldap-simple --id 1 --name "my ldap auth source"`
- `gitea admin auth update-ldap-simple --id 1 --username-attribute uid --firstname-attribute givenName --surname-attribute sn`

### cert

Generate a self-signed TLS certificate. **Gitea overwrites the certificate and key files.**

| Option | Value or effect |
| --- | --- |
| `--host value` | Comma-separated hostnames, wildcards or IP addresses (required) |
| `--ecdsa-curve value` | `P224`, `P256`, `P384` or `P521` |
| `--rsa-bits value` | RSA key size (default `3072`, ignored with `--ecdsa-curve`) |
| `--start-date value` | Start of validity, e.g. `Jan 1 15:04:05 2011` |
| `--duration value` | Validity period (default `8760h0m0s`) |
| `--ca` | Make the certificate its own CA |
| `--out path` | Certificate file (default `./cert.pem`) |
| `--keyout path` | Private key file (default `./key.pem`) |

```sh
gitea cert --host git.example.com,example.com,www.example.com --ca
```

### dump

Archive Gitea files and the database. The default output is `gitea-dump-[timestamp].zip` in the current directory.

| Option | Value or effect |
| --- | --- |
| `--file name`, `-f name` | Output filename or `-` for stdout |
| `--tempdir path`, `-t path` | Temporary directory (system default) |
| `--skip-repository`, `-R` | Omit repositories |
| `--skip-custom-dir` | Omit the custom directory |
| `--skip-lfs-data` | Omit LFS data |
| `--skip-attachment-data` | Omit attachments |
| `--skip-package-data` | Omit packages |
| `--skip-log`, `-L` | Omit logs |
| `--skip-index` | Omit Bleve indexes |
| `--skip-db` | Omit the database |
| `--database`, `-d` | SQL dialect (`sqlite3`, `mysql`, `mssql` or `postgres`) |
| `--verbose`, `-V` | Show details |
| `--quiet`, `-q` | Show only warnings and errors |
| `--type` | Archive format (`zip`, `tar`, `tar.sz`, `tar.gz`, `tar.xz`, `tar.bz2`, `tar.br`, `tar.lz4` or `tar.zst`) |

`--type` defaults to the `--file` extension if supported, otherwise `zip`.

- `gitea dump`
- `gitea dump --verbose`

### generate

| Command | Output |
| --- | --- |
| `gitea generate secret INTERNAL_TOKEN` | Internal API token |
| `gitea generate secret JWT_SECRET` | JWT secret for LFS or OAuth2 (alias `LFS_JWT_SECRET`) |
| `gitea generate secret SECRET_KEY` | Global secret key |

`gitea generate ssh key` creates an SSH key pair.

| Option | Value |
| --- | --- |
| `--file path`, `-f path` | Private key path (required) |
| `--type value`, `-t value` | Key type, e.g. `ed25519` (default), `ecdsa` or `rsa` |
| `--bits value`, `-b value` | RSA or ECDSA key size in bits |

```sh
gitea generate ssh key --file /path/to/key
```

`gitea generate ssh host-keys` creates missing keys for the built-in SSH server. Specify `--dir path` (`-d path`).

### keys

Use `gitea keys` as OpenSSH's `AuthorizedKeysCommand`.

1. In `sshd_config`, set `AuthorizedKeysCommandUser` and `-e` to the account running Gitea.

   ```ini
   AuthorizedKeysCommandUser git
   AuthorizedKeysCommand /path/to/gitea keys -e git -u %u -t %t -k %k
   ```

1. Set `SSH_CREATE_AUTHORIZED_KEYS_FILE=false` under `[server]` in `app.ini`.

> **note**: Gitea must be running. Use an absolute path to the root-owned executable. Only root may write to it.

### migrate

Initialize the database before running `gitea admin user create` on a new installation.

1. Configure the database and set `INSTALL_LOCK = true` under `[security]`.
1. Run `gitea migrate`.

### doctor check

`gitea doctor check` runs the default checks.

| Command | Effect |
| --- | --- |
| `gitea doctor check --list` | List available checks |
| `gitea doctor check --all` | Run all checks |
| `gitea doctor check --default` | Run the default checks |
| `gitea doctor check --run [check(s),]...` | Run named checks. Add `--default` to include defaults |

- Use `--fix` for automatic repairs.
- Write logs with `--log-file=...` or `--log-file=-` for stdout.
- Use `--color` or `-H` for colored output.

### doctor recreate-table

**Back up the database first.** Rebuild tables to fix stale columns or defaults after migration.

| Command | Tables to rebuild |
| --- | --- |
| `gitea doctor recreate-table user` | `user` |
| `gitea doctor recreate-table table1 table2 ...` | Named tables |
| `gitea doctor recreate-table` | All tables |

Use `--debug` to print SQL statements.

### doctor convert

Convert MySQL from `utf8` to `utf8mb4` or MSSQL from `varchar` to `nvarchar`.

### manager

Manage a running server. Add `--debug` for debug logs.

| Subcommand | Effect |
| --- | --- |
| `shutdown` | Shut down gracefully |
| `restart` | Restart gracefully (unavailable on Windows) |
| `reload-templates` | Reload templates |
| `flush-queues` | Flush queues |
| `logging pause` | Buffer logs and send overflow to stderr |
| `logging resume` | Resume logging |
| `logging release-and-reopen` | Reopen log files |
| `logging log-sql` | Log SQL statements. Use `--off` to stop |
| `processes` | Show processes and goroutines |

`flush-queues` accepts `--timeout value` (default `1m0s`). Use `--non-blocking` to return immediately.

| `processes` option | Effect |
| --- | --- |
| `--flat` | Show a flat table |
| `--no-system` | Hide system processes |
| `--stacktraces` | Show goroutine stack traces |
| `--json` | Print JSON |
| `--cancel PID` | Cancel a non-system process |

### embedded

[List, view or extract embedded resources](cmd-embedded.md).

### migrate-storage

Copy files from the configured storage. The originals and `app.ini` stay unchanged.

| Option | Value |
| --- | --- |
| `--type value`, `-t value` | `attachments`, `lfs`, `avatars`, `repo-avatars`, `packages`, `actions-log` or `actions-artifacts` (required) |
| `--storage value`, `-s value` | `local` (default), `s3` or `azureblob` |
| `--path path`, `-p path` | Destination directory (required for `local`) |

- `s3` accepts `--s3-endpoint`, `--s3-access-key-id`, `--s3-secret-access-key`, `--s3-bucket`, `--s3-location`, `--s3-base-path`, `--s3-use-ssl`, `--s3-insecure-skip-verify`, `--s3-checksum-algorithm` and `--s3-bucket-lookup-type`.
- `azureblob` accepts `--azureblob-endpoint`, `--azureblob-account-name`, `--azureblob-account-key`, `--azureblob-container` and `--azureblob-base-path`.

`--storage minio` and `--minio-*` aliases for `--s3-*` are deprecated.

```sh
gitea migrate-storage --type avatars --storage local --path /mnt/gitea/avatars
```

### config edit-ini

Edit `app.ini` with `--config` and either `--in-place` or `--out`.

| Option | Effect |
| --- | --- |
| `--apply-env` | Apply `GITEA__section_name__KEY_NAME` environment variables |
| `--config-keep-keys path` | Keep only keys listed in this INI file |
| `--in-place` | Update the input file |
| `--out path` | Write to this file |

```sh
gitea config edit-ini --config app.ini --apply-env --in-place
```

### docs

Print Markdown docs for visible commands to stdout.

- Use `--man` for man pages.
- Use `--output path` (`-o path`) to write a file, overwriting any existing file.

### completion

Print a shell completion script for `bash`, `zsh`, `fish` or `pwsh`.

```bash
gitea completion bash
```

### dump-repo

Export a repository to a new or empty directory.
Specify `--git_service` unless `--clone_addr` starts with `https://github.com/`, `https://gitlab.com/`, `https://gitea.com/` or `https://codeberg.org/`.

| Option | Value |
| --- | --- |
| `--git_service service` | `git`, `github`, `gitea`, `forgejo`, `gitlab`, `gogs`, `onedev`, `gitbucket`, `codebase`, `codecommit`, `bitbucket` or `bitbucketserver` |
| `--repo_dir dir`, `-r dir` | Output directory (default `./data`) |
| `--clone_addr addr` | HTTP or HTTPS clone URL, e.g. `https://github.com/lunny/tango.git` |
| `--auth_username lunny` | Source username |
| `--auth_password <password>` | Source password |
| `--auth_token <token>` | Personal access token |
| `--owner_name lunny` | Optional owner subdirectory |
| `--repo_name tango` | Optional repository subdirectory |
| `--units <units>` | Comma-separated units to export (default all) |

`dump-repo` and `restore-repo` accept `wiki`, `issues`, `labels`, `releases`, `release_assets`, `milestones`, `pull_requests` and `comments`.

### restore-repo

Restore a repository on a running Gitea server.

| Option | Value or effect |
| --- | --- |
| `--repo_dir dir`, `-r dir` | Server directory containing `repo.yml` (default `./data`) |
| `--owner_name lunny` | Existing destination owner (required) |
| `--repo_name tango` | Destination repository name (required) |
| `--units <units>` | Comma-separated [units](#dump-repo) to restore (default all) |
| `--validation` | Validate `milestone.yml` and `issue.yml` against their schemas |

### actions generate-runner-token

Print the active runner registration token, creating one if needed.
Gitea must be running. `grt` is an alias for `generate-runner-token`.

Limit registration with `--scope {owner}[/{repo}]` (`-s {owner}[/{repo}]`).

| Scope | Command |
| --- | --- |
| All repositories | `gitea actions generate-runner-token` |
| Organization | `gitea actions generate-runner-token -s org` |
| Repository | `gitea actions generate-runner-token -s username/test-repo` |
