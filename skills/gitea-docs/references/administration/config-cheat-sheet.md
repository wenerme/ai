---
date: "2025-10-26T00:00:00+00:00"
aliases:
  - /en-us/config-cheat-sheet
---

# Configuration Cheat Sheet

Edit `custom/conf/app.ini` (usually `/etc/gitea/app.ini` for distribution packages).
See [app.example.ini](https://github.com/go-gitea/gitea/blob/@sourceBranch@/custom/conf/app.example.ini) for your version.

Enclose values containing `#` or `;` in double quotes or backticks.

- `[section].FOO_BAR` and `[section]FOO_BAR` name a setting in `[section]`.
- `FooBar` denotes a value Gitea sets at startup.
- `$FOO_BAR` denotes an environment variable. You can't use it directly in `app.ini`.
- `{FOO_BAR}/something` and `{FooBar}/something` show default paths.

> **info**: Restart Gitea fully to apply changes.

## Configure Gitea with environment variables

1. Set `GITEA__<section>__<KEY>` for each setting.
2. Write the settings to `app.ini` before startup. Official Docker images do this automatically.

   ```sh
   gitea config edit-ini --config /path/to/app.ini --in-place --apply-env
   ```

> **info**: Replace `.` with `_0X2E_` and `-` with `_0X2D_` in section names and keys.

For example, set these PostgreSQL variables.

```
GITEA__database__DB_TYPE=postgres
GITEA__database__HOST=127.0.0.1:5432
GITEA__database__NAME=gitea
GITEA__database__USER=gitea
GITEA__database__PASSWD=secret
```

Gitea writes this section to `app.ini`.

```ini
[database]
DB_TYPE = postgres
HOST = 127.0.0.1:5432
NAME = gitea
USER = gitea
PASSWD = secret
```

Append `__FILE` to read a value from a file, e.g. a Docker secret.

```
GITEA__database__PASSWD__FILE=/run/secrets/db_password
```

## Default paths

Run `gitea help` or check the startup log for the paths in use.

| Path | Sources in order of precedence |
| --- | --- |
| `AppPath` | Absolute path to the executable |
| `AppWorkPath` | `WORK_PATH` in `app.ini`, `--work-path`, `$GITEA_WORK_DIR`, build setting, executable directory |
| `CustomPath` | `--custom-path`, `$GITEA_CUSTOM`, build setting, `{AppWorkPath}/custom` |
| `CustomConf` | `--config`, build setting, `{CustomPath}/conf/app.ini` |
| `StaticRootPath` | Build setting, `AppWorkPath` |

Gitea requires absolute paths for `WORK_PATH`, `--work-path`, `$GITEA_WORK_DIR` and `$GITEA_CUSTOM`.
Relative `--custom-path` values use `AppWorkPath`. Relative `--config` paths use the current directory.

## Overall (`DEFAULT`)

| Setting | Default | Description |
| --- | --- | --- |
| `APP_NAME` | Gitea: Git with a cup of tea | Name in page titles. |
| `RUN_USER` | Current OS user, then `$USER` or `$USERNAME` | System user for Gitea. A mismatch can prevent startup. |
| `RUN_MODE` | prod | Use `dev` for debugging. |
| `WORK_PATH` | `AppWorkPath` | Absolute working directory. |

## Repository (`repository`)

| Setting | Default | Description |
| --- | --- | --- |
| `ROOT` | `{APP_DATA_PATH}/gitea-repositories` | Repository directory. Relative paths use `{AppWorkPath}/{ROOT}`. |
| `SCRIPT_TYPE` | bash | Script shell, e.g. `bash` or `sh`. |
| `DEFAULT_OBJECT_FORMAT` | sha1 | Object format for new repositories, `sha1` or `sha256`. |
| `DETECTED_CHARSETS_ORDER` | UTF-8, UTF-16BE, UTF-16LE, UTF-32BE, UTF-32LE, ISO-8859-1, windows-1252, ISO-8859-2, windows-1250, ISO-8859-5, ISO-8859-6, ISO-8859-7, windows-1253, ISO-8859-8-I, windows-1255, ISO-8859-8, windows-1251, windows-1256, KOI8-R, ISO-8859-9, windows-1254, Shift_JIS, GB18030, EUC-JP, EUC-KR, Big5, ISO-2022-JP, ISO-2022-KR, ISO-2022-CN | Charset priority on ties. `defaults` adds the remaining charsets. |
| `ANSI_CHARSET` | _empty_ | Override ANSI detection for non-UTF-8 files. |
| `FORCE_PRIVATE` | false | Make all new repositories private. |
| `DEFAULT_PRIVATE` | last | Visibility for new repositories, `last`, `private` or `public`. |
| `DEFAULT_PUSH_CREATE_PRIVATE` | true | Make repositories created by a push private by default. |
| `MAX_CREATION_LIMIT` | -1 | Default repository limit per user or organization (`-1` for unlimited). |
| `USER_MAX_CREATION_LIMIT` | -1 | Per-user override of `MAX_CREATION_LIMIT` (`-1` for unlimited). |
| `ORG_MAX_CREATION_LIMIT` | -1 | Per-organization override of `MAX_CREATION_LIMIT` (`-1` for unlimited). |
| `PREFERRED_LICENSES` | Apache License 2.0,MIT License | List these licenses first. Use filenames from `options/license` or `custom/options/license`. |
| `DISABLE_HTTP_GIT` | false | Disable Git over HTTP(S). |
| `USE_COMPAT_SSH_URI` | false | Use `ssh://` clone URLs on the default SSH port. |
| `GO_GET_CLONE_URL_PROTOCOL` | _empty_ | Use `ssh` to force SSH for `go get`. |
| `ACCESS_CONTROL_ALLOW_ORIGIN` | _empty_ | Set the `Access-Control-Allow-Origin` header. |

> **warning**: Set `ACCESS_CONTROL_ALLOW_ORIGIN` only for origins you trust.

| Setting | Default | Description |
| --- | --- | --- |
| `DEFAULT_CLOSE_ISSUES_VIA_COMMITS_IN_ANY_BRANCH` | false | Close issues from commits on any branch. |
| `ENABLE_PUSH_CREATE_USER` | false | Create user repositories on push. |
| `ENABLE_PUSH_CREATE_ORG` | false | Create organization repositories on push. |
| `DISABLED_REPO_UNITS` | _empty_ | Globally disable `repo.issues`, `repo.ext_issues`, `repo.pulls`, `repo.wiki`, `repo.ext_wiki`, `repo.projects`, `repo.packages` or `repo.actions`. |
| `DEFAULT_REPO_UNITS` | repo.code, repo.releases, repo.issues, repo.pulls, repo.wiki, repo.projects, repo.packages, repo.actions | Comma-separated units for new repositories. Always include `repo.code` and `repo.releases`. |
| `DEFAULT_FORK_REPO_UNITS` | repo.code,repo.pulls | Default units for forks. |
| `DEFAULT_MIRROR_REPO_UNITS` | repo.code, repo.releases, repo.issues, repo.wiki, repo.projects, repo.packages | Default units for mirrors. |
| `DEFAULT_TEMPLATE_REPO_UNITS` | repo.code, repo.releases, repo.issues, repo.pulls, repo.wiki, repo.projects, repo.packages | Default units for templates. |
| `PREFIX_ARCHIVE_FILES` | true | Group archived files under the repository name. |
| `DISABLE_MIGRATIONS` | false | Disable repository migrations. |
| `DISABLE_STARS` | false | Disable stars. |
| `DEFAULT_BRANCH` | main | Default branch name. |
| `DISABLE_DOWNLOAD_SOURCE_ARCHIVES` | false | Hide source archive downloads in the web interface. |
| `ALLOW_FORK_WITHOUT_MAXIMUM_LIMIT` | true | Allow forks beyond repository limits. |
| `ALLOW_FORK_INTO_SAME_OWNER` | false | Allow forks under the same owner. |

### Repository - Editor (`repository.editor`)

| Setting | Default | Description |
| --- | --- | --- |
| `LINE_WRAP_EXTENSIONS` | .txt, .md, .markdown, .mdown, .mkd, .livemd, | Wrap lines for these extensions. A trailing comma includes extensionless files. |

### Repository - Pull Request (`repository.pull-request`)

| Setting | Default | Description |
| --- | --- | --- |
| `WORK_IN_PROGRESS_PREFIXES` | WIP:,\[WIP\] | Case-insensitive title prefixes for work in progress. |
| `CLOSE_KEYWORDS` | close, closes, closed, fix, fixes, fixed, resolve, resolves, resolved | Keywords in pull request comments that close linked issues. |
| `REOPEN_KEYWORDS` | reopen, reopens, reopened | Keywords in pull request comments that reopen linked issues. |
| `DEFAULT_MERGE_STYLE` | merge | Merge method for new repositories, `merge`, `rebase`, `rebase-merge`, `squash` or `fast-forward-only`. |
| `DEFAULT_MERGE_MESSAGE_COMMITS_LIMIT` | 50 | Maximum commits in a squash message (`-1` for all). |
| `DEFAULT_MERGE_MESSAGE_SIZE` | 5120 | Byte limit for merge templates and `COMMIT_MESSAGES` squash bodies (`-1` for unlimited). |
| `DEFAULT_MERGE_MESSAGE_ALL_AUTHORS` | false | Include co-authors from all commits. |
| `DEFAULT_MERGE_MESSAGE_MAX_APPROVERS` | 10 | Maximum `Reviewed-by:` entries per merge message (`-1` for all). |
| `DEFAULT_MERGE_MESSAGE_OFFICIAL_APPROVERS_ONLY` | true | List only authorized reviewers in merge messages. |
| `DEFAULT_SQUASH_MERGE_MESSAGE` | PR_BODY | Squash message body, `PR_BODY` (description), `COMMIT_MESSAGES` or `BLANK`. |
| `ADD_CO_COMMITTER_TRAILERS` | true | Add `Co-authored-by` and `Co-committed-by` trailers when the committer and author differ. |
| `RETARGET_CHILDREN_ON_MERGE` | true | Retarget child pull requests to the parent's base branch after a same-repository merge. |
| `DEFAULT_DELETE_BRANCH_AFTER_MERGE` | true | Delete merged branches by default in new repositories. |
| `DEFAULT_TITLE_SOURCE` | auto | Use the oldest commit summary (`first-commit`) or branch name (`branch-name`). `auto` uses the summary for one commit and a formatted branch name otherwise. |
| `DELAY_CHECK_FOR_INACTIVE_DAYS` | 7 | Days of inactivity before deferring merge checks on base updates (`-1` always checks, `0` always defers). |
| `MERGE_QUEUE_BRANCH_PREFIX` | gitea-merge-queue/ | Branch prefix for testing queued merges. |

### Repository - Issue (`repository.issue`)

| Setting | Default | Description |
| --- | --- | --- |
| `LOCK_REASONS` | Too heated, Off-topic, Spam, Resolved | Reasons to lock issues or pull requests. |
| `MAX_PINNED` | 3 | Pinned issues per repository (`0` disables pinning). |

### Repository - Upload (`repository.upload`)

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLED` | true | Allow repository uploads. |
| `ALLOWED_TYPES` | _empty_ | Comma-separated extensions (`.zip`), MIME types (`text/plain`) or wildcards (`image/*`, `audio/*`, `video/*`). Empty or `*/*` allows all. |
| `FILE_MAX_SIZE` | 50 | Maximum MB per file. |
| `MAX_FILES` | 5 | Maximum files per upload. |

### Repository - Release (`repository.release`)

| Setting | Default | Description |
| --- | --- | --- |
| `ALLOWED_TYPES` | _empty_ | Same format as [upload types](#repository---upload-repositoryupload). Empty or `*/*` allows all. |
| `DEFAULT_PAGING_NUM` | 10 | Releases per page. |
| `FILE_MAX_SIZE` | 2048 | Maximum MB per attachment. |
| `MAX_FILES` | 5 | Maximum attachments per upload. |

See [attachment settings](#issue-pull-request-and-release-attachments-attachment).

### Repository - Signing (`repository.signing`)

For SSH, set `SIGNING_FORMAT = ssh` and point `SIGNING_KEY` to the `.pub` file. Use `ssh-agent` or put the private key beside it without the `.pub` suffix.

| Setting | Default | Description |
| --- | --- | --- |
| `SIGNING_KEY` | default | Git's key and format (`default`), a GPG key ID, an SSH public key path or `none` to disable signing. |
| `SIGNING_FORMAT` | openpgp | Explicit key format, `openpgp` or `ssh`. |
| `TRUSTED_SSH_KEYS` | _empty_ | Comma-separated SSH public keys for `SIGNING_NAME` and `SIGNING_EMAIL`. |
| `TRUSTED_X509_CA` | _empty_ | PEM file of CAs trusted to verify X.509 (S/MIME) signed commits, relative to `CustomPath`. Empty disables X.509 verification. CRLs in the file revoke the certificates they list. |
| `SIGNING_NAME` and `SIGNING_EMAIL` | _empty_ | Published signer name and email for an explicit key. |
| `INITIAL_COMMIT` | always | Sign the initial commit with `always`, `never`, `pubkey` (user has a public key) or `twofa` (user signed in with 2FA). |
| `DEFAULT_TRUST_MODEL` | collaborator | Require a collaborator's key (`collaborator`), a signer matching the committer (`committer`) or both (`collaboratorcommitter`). |
| `WIKI` | never | Sign wiki commits using `INITIAL_COMMIT` conditions or `parentsigned` (signed parent). |
| `CRUD_ACTIONS` | pubkey, twofa, parentsigned | Sign file changes using `WIKI` conditions. |
| `MERGES` | pubkey, twofa, basesigned, commitssigned | Sign merges using `INITIAL_COMMIT` conditions or the ones below. |

Separate conditions with commas. Use `always` or `never` alone.

| Merge condition | Requirement |
| --- | --- |
| `approved` | Approval for a protected branch |
| `basesigned` | Signed base commit |
| `headsigned` | Signed head commit |
| `commitssigned` | All commits signed from the head back to the merge base |

## Repository - MIME type mapping (`repository.mimetype_mapping`)

Map file extensions to the `Content-Type` header for downloads.

```ini
.apk=application/vnd.android.package-archive
```

## CORS (`cors`)

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLED` | false | Enable CORS headers. |
| `ALLOW_DOMAIN` | \* | Allowed origins, such as `https://*.example.com`. |
| `METHODS` | GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS | Allowed HTTP methods. |
| `MAX_AGE` | 10m | Maximum response cache time. |
| `ALLOW_CREDENTIALS` | false | Allow requests with credentials. |
| `HEADERS` | Content-Type,User-Agent | Additional allowed request headers. |

## UI (`ui`)

| Setting | Default | Description |
| --- | --- | --- |
| `EXPLORE_PAGING_NUM` | 20 | Repositories per Explore page. |
| `ISSUE_PAGING_NUM` | 20 | Issues per page in issue, milestone and project lists. |
| `MEMBERS_PAGING_NUM` | 20 | Members per organization page. |
| `FEED_MAX_COMMIT_NUM` | 5 | Maximum commits per feed entry. |
| `FEED_PAGING_NUM` | 20 | Items per home feed page. |
| `SITEMAP_PAGING_NUM` | 20 | Items per subsitemap. |
| `PACKAGES_PAGING_NUM` | 20 | Packages per page. |
| `REPO_SEARCH_PAGING_NUM` | 20 | Code search results per page. |
| `GRAPH_MAX_COMMIT_NUM` | 100 | Maximum commits in the graph. |
| `CODE_COMMENT_LINES` | 4 | Lines of code per comment. |
| `DEFAULT_THEME` | gitea-auto | Default site theme. |
| `SHOW_USER_EMAIL` | true | Show email addresses on Explore Users. |
| `THEMES` | _empty_ | Selectable themes. Empty allows all themes in `{CustomPath}/public/assets/css/theme-*.css`. |
| `FILE_ICON_THEME` | material | File icons, `basic` or `material`. |
| `FOLDER_ICON_THEME` | basic | Folder icons, `basic` or `material`. |
| `MAX_DISPLAY_FILE_SIZE` | 8388608 | Maximum bytes per displayed file (8 MiB). |
| `AMBIGUOUS_UNICODE_DETECTION` | true | Warn about ambiguous Unicode characters in files. |
| `REACTIONS` | _built-in_ | Emoji aliases (`:smile:`) or Unicode emoji for issues, pull requests and comments. |
| `RELEASE_REACTIONS` | +1, laugh, hooray, heart, rocket, eyes | Release reactions in `REACTIONS` format. |
| `REACTION_MAX_USER_NUM` | 10 | Maximum users in a reaction tooltip. |
| `CUSTOM_EMOJIS` | git, gitea, codeberg, gitlab, github, gogs | Custom emoji names. |
| `ENABLED_EMOJIS` | _empty_ | Comma-separated emoji names, e.g. `smile, thumbsup, thumbsdown`. Empty enables all. |
| `DEFAULT_SHOW_FULL_NAME` | false | Prefer full names to usernames. |
| `SEARCH_REPO_DESCRIPTION` | true | Search repository descriptions on Explore. |
| `ONLY_SHOW_RELEVANT_REPOS` | false | With default sorting and no search, hide forks and repositories that lack a description, icon and topics. |
| `EXPLORE_PAGING_DEFAULT_SORT` | recentupdate | Sort Explore pages by `recentupdate`, `alphabetically`, `reverselastlogin`, `newest` or `oldest`. |
| `PREFERRED_TIMESTAMP_TENSE` | mixed | Show `absolute` times or mostly relative times (`mixed`). |

Save square reaction images as `public/assets/img/emoji/reaction_name.png`.
Save custom emoji as `public/assets/img/emoji/emoji_name.png` and list them in `CUSTOM_EMOJIS`.

### UI - Admin (`ui.admin`)

| Setting | Default | Description |
| --- | --- | --- |
| `USER_PAGING_NUM` | 50 | Users per page. |
| `REPO_PAGING_NUM` | 50 | Repositories per page. |
| `NOTICE_PAGING_NUM` | 25 | Notices per page. |
| `ORG_PAGING_NUM` | 50 | Organizations per page. |

### UI - User (`ui.user`)

| Setting | Default | Description |
| --- | --- | --- |
| `REPO_PAGING_NUM` | 15 | Repositories per profile page. |
| `ORG_PAGING_NUM` | 15 | Organizations per profile page. |

### UI - Metadata (`ui.meta`)

| Setting | Default | Description |
| --- | --- | --- |
| `AUTHOR` | Gitea - Git with a cup of tea | Homepage author. |
| `DESCRIPTION` | Gitea (Git with a cup of tea) is a painless self-hosted Git service written in Go | Homepage description. |
| `KEYWORDS` | go,git,self-hosted,gitea | Homepage keywords. |

### UI - Notification (`ui.notification`)

| Setting | Default | Description |
| --- | --- | --- |
| `MIN_TIMEOUT` | 10s | Initial polling interval without live notifications (`-1` disables polling). |
| `MAX_TIMEOUT` | 60s | Maximum polling interval. |
| `TIMEOUT_STEP` | 10s | Interval increase when the count stays the same. |

### UI - SVG Images (`ui.svg`)

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLE_RENDER` | true | Render SVG images. |

### UI - CSV Files (`ui.csv`)

| Setting | Default | Description |
| --- | --- | --- |
| `MAX_FILE_SIZE` | 524288 | Maximum bytes per CSV table (`0` for unlimited). |
| `MAX_ROWS` | 2500 | Maximum CSV rows (`0` for unlimited). |

## Markdown (`markdown`)

Separate options with commas. `short-issue-pattern` links `#123`. `new-line-hard-break` preserves single line breaks. `none` disables the defaults.

| Setting | Default | Description |
| --- | --- | --- |
| `RENDER_OPTIONS_COMMENT` | short-issue-pattern, new-line-hard-break | Comment rendering options. |
| `RENDER_OPTIONS_WIKI` | short-issue-pattern | Wiki rendering options. |
| `RENDER_OPTIONS_REPO_FILE` | _empty_ | Repository file rendering options. |
| `CUSTOM_URL_SCHEMES` | _empty_ | Additional link schemes, e.g. `ftp,git,svn`. Empty allows all. |
| `FILE_EXTENSIONS` | .md, .markdown, .mdown, .mkd, .livemd | Comma-separated Markdown extensions. A trailing comma includes extensionless files. |
| `ENABLE_MATH` | true | Render math delimited by `$...$`, `$$...$$` or `` $`...`$ ``. |
| `MATH_CODE_BLOCK_DETECTION` | inline-dollar,block-dollar | Comma-separated `inline-dollar`, `inline-parentheses`, `block-dollar` or `block-square-brackets`. Use `none` to disable. |

## Server (`server`)

| Setting | Default | Description |
| --- | --- | --- |
| `PROTOCOL` | http | `http`, `https`, `fcgi`, `http+unix` or `fcgi+unix` (lowercase). |
| `USE_PROXY_PROTOCOL` | false | Expect PROXY protocol headers. |
| `PROXY_PROTOCOL_TLS_BRIDGING` | false | Expect PROXY headers after the HTTPS handshake. |
| `PROXY_PROTOCOL_HEADER_TIMEOUT` | 5s | PROXY header timeout (`0` for none). |
| `PROXY_PROTOCOL_ACCEPT_UNKNOWN` | false | Accept `UNKNOWN` PROXY headers. |
| `ROOT_URL` | `{PROTOCOL}://localhost:{HTTP_PORT}/` | Public URL, including any reverse proxy path. |
| `PUBLIC_URL_DETECTION` | `auto` | `auto` uses `Host` and optional `X-Forwarded-Proto`, falling back to `ROOT_URL`. `legacy` needs both headers. `never` uses `ROOT_URL`. |
| `STATIC_URL_PREFIX` | _empty_ | Serve CSS, images, JavaScript and fonts from another path or domain. |

Use `/static` for `{ROOT_URL}/static/assets/css/index.css` or `https://cdn.example.com` for `https://cdn.example.com/assets/css/index.css`.
Proxy requests to Gitea or copy the assets from `$GITEA_BUILD/public`.

> **note**: With a separate static domain, browsers [poll for notifications](#ui---notification-uinotification).

| Setting | Default | Description |
| --- | --- | --- |
| `HTTP_ADDR` | 0.0.0.0 | HTTP or FastCGI listen address or Unix socket path relative to `AppWorkPath`. |
| `HTTP_PORT` | 3000 | HTTP or FastCGI listen port. |
| `UNIX_SOCKET_PERMISSION` | 666 | Unix socket permissions. |
| `LOCAL_ROOT_URL` | `{PROTOCOL}://{HTTP_ADDR}:{HTTP_PORT}/` | Internal URL for workers. Uses `localhost` when listening on `0.0.0.0`. |
| `LOCAL_USE_PROXY_PROTOCOL` | `{USE_PROXY_PROTOCOL}` | Send PROXY headers on local connections. |
| `PER_WRITE_TIMEOUT` | 30s | Write timeout (`-1` to disable). |
| `PER_WRITE_PER_KB_TIMEOUT` | 10s | Extra write timeout per KB. |
| `DISABLE_SSH` | false | Disable SSH. |
| `START_SSH_SERVER` | false | Start the built-in SSH server. |
| `SSH_SERVER_USE_PROXY_PROTOCOL` | false | Expect PROXY headers on the built-in SSH server. |
| `BUILTIN_SSH_SERVER_USER` | `{RUN_USER}` | Built-in SSH server username. |
| `SSH_USER` | `{BUILTIN_SSH_SERVER_USER}` | SSH clone username. `(DOER_USERNAME)` uses the signed-in user's name. |
| `SSH_DOMAIN` | _empty_ | SSH clone host (default host from `ROOT_URL`). |
| `SSH_PORT` | 22 | SSH port in clone URLs. |
| `SSH_LISTEN_HOST` | _empty_ | Built-in SSH listen address (default all interfaces). |
| `SSH_LISTEN_PORT` | `{SSH_PORT}` | Built-in SSH listen port. |
| `SSH_ROOT_PATH` | _empty_ | System SSH directory (default `.ssh` in the home directory of `RUN_USER`). |
| `SSH_CREATE_AUTHORIZED_KEYS_FILE` | true | Manage `authorized_keys` for system SSH. Disable for `AuthorizedKeysCommand`. |
| `SSH_AUTHORIZED_KEYS_BACKUP` | false | Back up `authorized_keys` before rewriting it. |
| `SSH_TRUSTED_USER_CA_KEYS` | _empty_ | Comma-separated CA public keys, e.g. `ssh-<algorithm> <key1>, ssh-<algorithm> <key2>`. |
| `SSH_TRUSTED_USER_CA_KEYS_FILENAME` | `.ssh/gitea-trusted-user-ca-keys.pem` in the home of `RUN_USER` | Absolute CA file path. Outside the official Docker image, set `TrustedUserCAKeys` in `sshd_config` to this path. |
| `SSH_AUTHORIZED_PRINCIPALS_ALLOW` | `off` without CA keys, otherwise `username, email` | Allow `username`, `email` or `anything` (unchecked). Use `off` to disable. |
| `SSH_CREATE_AUTHORIZED_PRINCIPALS_FILE` | `true` if principals are enabled, otherwise `false` | Manage `authorized_principals` for system SSH. |
| `SSH_AUTHORIZED_PRINCIPALS_BACKUP` | `true` if principals are enabled, otherwise `false` | Back up `authorized_principals` before rewriting it. |
| `SSH_AUTHORIZED_KEYS_COMMAND_TEMPLATE` | `{{.AppPath}} --config={{.CustomConf}} serv key-{{.Key.ID}}` | Command template for `authorized_keys`. |
| `SSH_SERVER_CIPHERS` | _empty_ | Built-in SSH ciphers. Empty uses Go defaults. |
| `SSH_SERVER_KEY_EXCHANGES` | _empty_ | Built-in SSH key exchange algorithms. Empty uses Go defaults. |
| `SSH_SERVER_MACS` | _empty_ | Built-in SSH MAC algorithms. Empty uses Go defaults. |
| `SSH_SERVER_HOST_KEYS` | ssh/gitea.rsa, ssh/gitea.ed25519, ssh/gitea.ecdsa, ssh/gitea.mldsa44-ed25519, ssh/gogs.rsa | Built-in SSH private key paths relative to `APP_DATA_PATH`. Missing `gitea.*` default keys are created on startup. |
| `SSH_EXPOSE_ANONYMOUS` | false | Show SSH clone URLs to anonymous visitors. |
| `SSH_PER_WRITE_TIMEOUT` | `{PER_WRITE_TIMEOUT}` | SSH write timeout (`-1` to disable). |
| `SSH_PER_WRITE_PER_KB_TIMEOUT` | `{PER_WRITE_PER_KB_TIMEOUT}` | Extra SSH write timeout per KB. |
| `MINIMUM_KEY_SIZE_CHECK` | true | Enforce minimum key sizes by algorithm. |

Place each public host key beside its private key with the `.pub` suffix.

| Setting | Default | Description |
| --- | --- | --- |
| `CERT_FILE` | _empty_ | HTTPS certificate relative to `CustomPath`. Put the server certificate before intermediates. |
| `KEY_FILE` | _empty_ | HTTPS private key relative to `CustomPath`. |
| `STATIC_ROOT_PATH` | _`StaticRootPath`_ | Root for templates and static files. |
| `APP_DATA_PATH` | `{AppWorkPath}/data` | Data directory relative to `AppWorkPath`. Docker defaults to `/data/gitea` (rootful) or `/var/lib/gitea` (rootless). |
| `APP_TEMP_PATH` | _empty_ | Existing temporary directory relative to `APP_DATA_PATH` (default `{APP_DATA_PATH}/tmp`). |
| `STATIC_CACHE_TIME` | 6h | Browser cache time for `custom/`, `public/` and uploaded avatars. |
| `ENABLE_GZIP` | false | Compress dynamic content with gzip. |
| `ENABLE_PPROF` | false | Profile CPU and memory. `web` listens on `localhost:6060`. |
| `PPROF_DATA_PATH` | _`AppWorkPath`_/data/tmp/pprof | Profile directory. |
| `LANDING_PAGE` | home | Show signed-out visitors `home`, `explore`, `organizations`, `login` or a custom URL like `/org/repo` or `https://anotherwebsite.com`. |
| `LFS_START_SERVER` | false | Enable Git LFS. |
| `LFS_ALLOW_PURE_SSH` | false | Enable [Git LFS over pure SSH](./git-lfs-support.md). |
| `LFS_CONTENT_PATH` | `{APP_DATA_PATH}/lfs` | Deprecated local LFS path. Use `[lfs].PATH`. |
| `LFS_JWT_SECRET` | _empty_ | [Generate](./command-line.md#generate) a unique LFS authentication secret. |
| `LFS_JWT_SECRET_URI` | _empty_ | Secret file URI, e.g. `file:/etc/gitea/lfs_jwt_secret`. |
| `LFS_HTTP_AUTH_EXPIRY` | 24h | LFS authentication lifetime. |
| `LFS_MAX_FILE_SIZE` | 0 | Maximum bytes per LFS file (`0` for unlimited). |
| `LFS_LOCKS_PAGING_NUM` | 50 | LFS locks per page. |
| `LFS_MAX_BATCH_SIZE` | 0 | Maximum pointers per LFS batch (`0` for unlimited). |
| `REDIRECT_OTHER_PORT` | false | Redirect HTTP on `PORT_TO_REDIRECT` to HTTPS when `PROTOCOL=https`. |
| `REDIRECTOR_USE_PROXY_PROTOCOL` | `{USE_PROXY_PROTOCOL}` | Expect PROXY headers on the HTTPS redirector. |
| `PORT_TO_REDIRECT` | 80 | HTTP port for `REDIRECT_OTHER_PORT`. |
| `SSL_MIN_VERSION` | _empty_ | Minimum TLS version, `TLSv1.0` to `TLSv1.3`. Empty uses Go's default. |
| `SSL_MAX_VERSION` | _empty_ | Maximum TLS version, `TLSv1.0` to `TLSv1.3`. Empty uses Go's default. |
| `SSL_CURVE_PREFERENCES` | _empty_ | Comma-separated curves in preference order (Go defaults). |
| `SSL_CIPHER_SUITES` | _empty_ | Comma-separated cipher suites (Go defaults). |
| `ENABLE_ACME` | false | Manage certificates automatically. Requires `PROTOCOL=https` and `ACME_ACCEPTTOS=true`. |
| `ACME_URL` | _empty_ | CA directory URL (default Let's Encrypt production), e.g. `https://ca.example.com/acme/acme/directory` for [smallstep](https://github.com/smallstep/certificates). |
| `ACME_ACCEPTTOS` | false | Accept the CA's terms of service, e.g. [Let's Encrypt's terms](https://letsencrypt.org/repository/). |
| `ACME_DIRECTORY` | https | [Persistent directory](https-support.md#using-acme-default-lets-encrypt) for certificates and private keys, relative to the working directory. |
| `ACME_EMAIL` | _empty_ | ACME registration and notification email. |
| `ACME_CA_ROOT` | _empty_ | CA root certificate (default system roots). |
| `ACME_PROFILE` | _empty_ | Certificate profile, e.g. `shortlived` for IP addresses. |
| `ACME_EAB_KID` | _empty_ | External Account Binding key ID for new accounts. |
| `ACME_EAB_HMAC` | _empty_ | Base64url-encoded MAC key. Set with `ACME_EAB_KID`. |
| `ACME_EAB_HMAC_URI` | _empty_ | MAC key file URI, e.g. `file:/etc/gitea/acme_eab_hmac`. |
| `ALLOW_GRACEFUL_RESTARTS` | true | Restart gracefully on SIGHUP. |
| `GRACEFUL_HAMMER_TIME` | 60s | Time for active requests to finish before forced shutdown. |
| `STARTUP_TIMEOUT` | 0 | Startup timeout for HTTP, HTTPS and SSH listeners. |

For ACME, point the `ROOT_URL` domain at Gitea. Forward port `80` to `PORT_TO_REDIRECT` or `443` to `HTTP_PORT`.

## Database (`database`)

| Setting | Default | Description |
| --- | --- | --- |
| `DB_TYPE` | _empty_ | `mysql`, `postgres`, `mssql` or `sqlite3`. |
| `HOST` | _empty_ | Host and port or absolute MySQL or PostgreSQL socket path, e.g. `/var/run/mysqld/mysqld.sock`. |
| `NAME` | _empty_ | Database name. |
| `USER` | _empty_ | Database username. |
| `PASSWD` | _empty_ | Quote special characters with backticks (`` `your password` ``) or triple quotes (`"""your password"""`). |
| `CHARSET_COLLATION` | _empty_ | Case-sensitive MySQL or MSSQL collation. |
| `SCHEMA` | _empty_ | Existing PostgreSQL schema other than `public`. |
| `SSL_MODE` | disable | TLS mode for MySQL or PostgreSQL. |

Grant the PostgreSQL user creation privileges on the schema. Put the schema first with `ALTER USER user SET SEARCH_PATH = schema_name,"$user",public;`.

| `SSL_MODE` | MySQL | PostgreSQL |
| --- | --- | --- |
| `disable` | Disable TLS (`false` also works). | Disable TLS. |
| `true` | Verify the server certificate. Install the root CA on both servers. | |
| `skip-verify` | Use TLS without verification. | |
| `prefer` | Fall back to an unencrypted connection. | |
| `require` | | Use TLS without verification. |
| `verify-ca` | | Verify the certificate against its root CA. |
| `verify-full` | | Also verify the server name. |

| Setting | Default | Description |
| --- | --- | --- |
| `SQLITE_TIMEOUT` | 20000 | SQLite lock timeout in milliseconds. |
| `SQLITE_JOURNAL_MODE` | _empty_ | [SQLite journal mode](https://www.sqlite.org/pragma.html#pragma_journal_mode). Use [WAL](https://www.sqlite.org/wal.html) for write congestion. |
| `ITERATE_BUFFER_SIZE` | 50 | Iteration buffer size. |
| `PATH` | `{APP_DATA_PATH}/gitea.db` | SQLite database file. |
| `LOG_SQL` | false | Log SQL statements. |
| `DB_RETRIES` | 10 | Database connection attempts at startup. |
| `DB_RETRY_BACKOFF` | 3s | Delay between attempts. |
| `MAX_OPEN_CONNS` | 0 | Maximum open connections (`0` for unlimited). |
| `MAX_IDLE_CONNS` | 2 | Maximum idle connections. |
| `CONN_MAX_LIFETIME` | 3s for MySQL, otherwise 0 | Maximum connection reuse time (`0` for unlimited). |
| `AUTO_MIGRATION` | true | Run database migrations automatically. |
| `SLOW_QUERY_THRESHOLD` | 5s | Warn when a query takes longer than this. |

## Indexer (`indexer`)

| Setting | Default | Description |
| --- | --- | --- |
| `ISSUE_INDEXER_TYPE` | bleve | Issue search, `bleve`, `db`, `elasticsearch` (also OpenSearch) or `meilisearch`. |
| `ISSUE_INDEXER_CONN_STR` | _empty_ | Elasticsearch (`http://elastic:password@localhost:9200`) or Meilisearch (`http://:apikey@localhost:7700`) URL. |
| `ISSUE_INDEXER_NAME` | gitea_issues | Elasticsearch or Meilisearch index name. |
| `ISSUE_INDEXER_PATH` | `{APP_DATA_PATH}/indexers/issues.bleve` | Bleve issue index relative to `AppWorkPath`. |
| `REPO_INDEXER_ENABLED` | false | Index code for global search. Allow about six times the repository size on disk. |
| `REPO_INDEXER_REPO_TYPES` | sources,forks,mirrors,templates | Comma-separated repository types to index. Empty includes all. |
| `REPO_INDEXER_TYPE` | bleve | Code search, `bleve` or `elasticsearch` (also OpenSearch). |
| `REPO_INDEXER_PATH` | `{APP_DATA_PATH}/indexers/repos.bleve` | Bleve code index path. |
| `REPO_INDEXER_CONN_STR` | _empty_ | Elasticsearch URL, such as `http://elastic:password@localhost:9200`. |
| `REPO_INDEXER_NAME` | gitea_codes | Elasticsearch code index name. |
| `REPO_INDEXER_INCLUDE` | _empty_ | Comma-separated [globs](https://github.com/gobwas/glob) to index, e.g. `**.txt`. Empty includes all files. |
| `REPO_INDEXER_EXCLUDE` | _empty_ | Comma-separated globs to exclude. Exclusions take precedence. |
| `REPO_INDEXER_EXCLUDE_VENDORED` | true | Omit vendored files. |
| `MAX_FILE_SIZE` | 1048576 | Maximum bytes per indexed file. |
| `TYPE_BLEVE_MAX_FUZZINESS` | 0 | Bleve fuzziness for issues and pull requests, `0` (off) to `2`. |
| `STARTUP_TIMEOUT` | 30s | Indexer startup timeout (`-1` for unlimited). |

## Redis (`redis`)

| Setting | Default | Description |
| --- | --- | --- |
| `CONN_STR` | _empty_ | Default Redis connection for `[cache]`, `[session]`, `[queue]` and `[global_lock]`. |

## Global Lock (`global_lock`)

| Setting | Default | Description |
| --- | --- | --- |
| `SERVICE_TYPE` | memory | `memory` for one instance or `redis` for several. |
| `SERVICE_CONN_STR` | _empty_ | For `redis`, set this connection string or [`[redis].CONN_STR`](#redis-redis) before startup. |

## Queue (`queue` and `queue.*`)

Override `[queue]` defaults in `[queue.name]`.

| Setting | Default | Description |
| --- | --- | --- |
| `TYPE` | level | `level`, `channel`, `redis` or `dummy`. |
| `DATADIR` | queues/common | LevelDB queue directory relative to `APP_DATA_PATH`. |
| `LENGTH` | 100000 | Channel capacity before writes block. |
| `BATCH_LENGTH` | 20 | Items per batch. |
| `CONN_STR` | redis://127.0.0.1:6379/0 | Redis connection (defaults to [`[redis].CONN_STR`](#redis-redis), then localhost) or LevelDB URL overriding `DATADIR`. |
| `QUEUE_NAME` | `_queue` | Redis and disk queue name suffix, or full name in `[queue.name]`. |
| `SET_NAME` | `_unique` | Unique set name suffix, or full name in `[queue.name]`. |
| `MAX_WORKERS` | Half the CPU count, between 1 and 10 | Maximum workers per queue. |

For Redis Cluster, set `TYPE = redis` and use `redis+cluster://127.0.0.1:6379/0`.
For LevelDB, use `leveldb://relative/path?option=value` or `leveldb:///absolute/path?option=value`.

| Queue type | Names |
| --- | --- |
| Non-unique | `notification-service`, `task`, `mail`, `push_update` |
| Unique | `code_indexer`, `issue_indexer`, `repo_stats_update`, `mirror`, `pr_patch_checker`, `pr_auto_merge`, `merge_queue`, `webhook_sender`, `branch_sync`, `tag_sync`, `repo_license_updater`, `actions_ready_job` |

## Admin (`admin`)

| Setting | Default | Description |
| --- | --- | --- |
| `DEFAULT_EMAIL_NOTIFICATIONS` | enabled | Default email notifications, `enabled`, `onmention` or `disabled`. |
| `DISABLE_REGULAR_ORG_CREATION` | false | Restrict organization creation to administrators. |
| `USER_DISABLED_FEATURES` | _empty_ | Comma-separated features to disable for all users. |
| `EXTERNAL_USER_DISABLE_FEATURES` | _empty_ | Additional comma-separated features to disable for external accounts. |

| Feature | Action to disable |
| --- | --- |
| `deletion` | Delete your own account. |
| `manage_ssh_keys` | Manage SSH keys. |
| `manage_gpg_keys` | Manage GPG keys. |
| `manage_mfa` | Manage MFA devices. |
| `manage_credentials` | Change email addresses or passwords. |
| `change_username` | Change username. |
| `change_full_name` | Change full name. |

## Security (`security`)

| Setting | Default | Description |
| --- | --- | --- |
| `INSTALL_LOCK` | false | Block access to the installation page. |
| `SECRET_KEY` | Random at installation | Back up this key to preserve encrypted data, including two-factor authentication secrets. |
| `SECRET_KEY_URI` | _empty_ | Key file URI, e.g. `file:/etc/gitea/secret_key`. |
| `LOGIN_REMEMBER_DAYS` | 31 | Days to remember a sign-in. |
| `LOGIN_REMEMBER_ME` | checked | "Remember me" checkbox: checked, unchecked, always (hidden, always remember) or never (hidden, never remember). |
| `COOKIE_REMEMBER_NAME` | `gitea_remember` | Remember-me cookie name. |
| `REVERSE_PROXY_LOGOUT_REDIRECT` | _empty_ | Logout URL or path for reverse proxy or SSO authentication, e.g. `/my-sso/logout?return=/my-sso/home`. |
| `REVERSE_PROXY_AUTHENTICATION_USER` | X-WEBAUTH-USER | Reverse proxy username header. |
| `REVERSE_PROXY_AUTHENTICATION_EMAIL` | X-WEBAUTH-EMAIL | Reverse proxy email header. |
| `REVERSE_PROXY_AUTHENTICATION_FULL_NAME` | X-WEBAUTH-FULLNAME | Reverse proxy full name header. |
| `REVERSE_PROXY_LIMIT` | 1 | Number of trusted proxies (`0` ignores client headers). |
| `REVERSE_PROXY_TRUSTED_PROXIES` | 127.0.0.0/8,::1/128 | Comma-separated proxy addresses and networks (`*` trusts all). |
| `X_FRAME_OPTIONS` | SAMEORIGIN | `X-Frame-Options` header (`unset` to omit). |
| `X_CONTENT_TYPE_OPTIONS` | nosniff | `X-Content-Type-Options` header (`unset` to omit). |
| `CONTENT_SECURITY_POLICY_GENERAL` | _empty_ | Content Security Policy for most pages. Leave empty for the default or use `unset` to disable. |
| `DISABLE_GIT_HOOKS` | true | Block new custom Git hooks. Existing hooks remain active. |

> **warning**: Custom hooks run as the Gitea system user and can change the database or grant admin access.

| Setting | Default | Description |
| --- | --- | --- |
| `DISABLE_WEBHOOKS` | false | Disable webhooks. |
| `ONLY_ALLOW_PUSH_IF_GITEA_ENVIRONMENT_SET` | true | Require the Gitea environment for local pushes. |
| `INTERNAL_TOKEN` | Random at installation unless a URI is set | Authenticate internal Gitea requests. |
| `INTERNAL_TOKEN_URI` | _empty_ | Token file URI, e.g. `file:/etc/gitea/internal_token`. |
| `PASSWORD_HASH_ALGO` | pbkdf2 | Password hash algorithm. |

| Algorithm | Default parameters | Custom format |
| --- | --- | --- |
| `argon2` | `argon2$2$65536$8$50` | `argon2$<time>$<memory>$<threads>$<key-length>` |
| `bcrypt` | `bcrypt$10` | `bcrypt$<cost>` |
| `pbkdf2` | `pbkdf2$50000$50` | `pbkdf2$<iterations>$<key-length>` |
| `pbkdf2_v1` (discouraged) | `pbkdf2$10000$50` | |
| `pbkdf2_v2` | `pbkdf2$50000$50` | |
| `pbkdf2_hi` | `pbkdf2$320000$50` | |
| `scrypt` | `scrypt$65536$16$2$50` | `scrypt$<n>$<r>$<p>$<key-length>` |

| Setting | Default | Description |
| --- | --- | --- |
| `MIN_PASSWORD_LENGTH` | 8 | Minimum password length for new users. |
| `PASSWORD_COMPLEXITY` | off | Require a character from each comma-separated class (`lower`, `upper`, `digit`, `spec`). Use `off` to disable. |
| `PASSWORD_CHECK_PWN` | false | Check passwords against [Have I Been Pwned](https://haveibeenpwned.com/Passwords). |
| `DISABLE_QUERY_AUTH_TOKEN` | true | Ignore `token` and `access_token` in URLs. Setting `false` is deprecated. |
| `TWO_FACTOR_AUTH` | _empty_ | Set `enforced` to require two-factor authentication. |
| `RECORD_USER_SIGNUP_METADATA` | false | Record the IP address and user agent at signup. |

Configure outgoing requests in [`[egress]`](#egress-egress). `EGRESS_MODE` and `ALLOWED_HOST_LIST` in this section are deprecated.

## Egress (`egress`)

Policy for outgoing requests of webhooks, migrations, mirrors and OAuth2 clients.

| Setting | Default | Description |
| --- | --- | --- |
| `MODE` | lax | `lax` allows public addresses on all ports. `strict` requires an allow rule for every target. |
| `PRERESOLVE` | true | Resolve hostnames before checking them. Set to `false` if the local resolver does not answer, e.g. behind a proxy. `CIDRS` rules then no longer apply to proxied hostnames, and allow rules with `RESOLVE_CIDRS` do not match them. |

Private, loopback, link-local and CGNAT addresses need an allow rule in both modes. Reserved addresses such as multicast are always denied.
Gitea also checks proxied targets, but the proxy resolves the name again and must itself protect against DNS rebinding.

### Deny and allow rules (`egress.deny.<name>`, `egress.allow.<name>`)

Deny rules take precedence over allow rules. Each rule has its own section, and its name must not contain a dot. An invalid rule stops startup.

| Setting | Default | Description |
| --- | --- | --- |
| `DOMAINS` | _empty_ | `example.com` matches only that host, `*.example.com` one subdomain level and `**.example.com` subdomains at any depth. Use punycode for IDN names. |
| `CIDRS` | _empty_ | CIDRs, `loopback` (`127.0.0.0/8` and `::1/128`) or `private` (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `fc00::/7` and `100.64.0.0/10`). `/0` and CIDRs with host bits set are invalid. |
| `RESOLVE_CIDRS` | _empty_ | Also require hosts matched by `DOMAINS` to resolve to one of these CIDRs. Ignored in deny rules. |
| `PORTS` | _empty_ | Ports, ranges (`3000-3010`) or `*` for all. Empty covers all ports, but only 80 and 443 for allow rules in `strict` mode. |

Lists are comma-separated. A rule needs `DOMAINS` or `CIDRS` and matches if either does.
`DOMAINS` alone never allows a non-public address, so such an allow rule has no effect in `lax` mode. Add `CIDRS` or `RESOLVE_CIDRS`.

```ini
[egress.deny.metadata]
DOMAINS = metadata.google.internal
CIDRS = 169.254.169.254/32, fd00:ec2::254/128

[egress.allow.partners]
DOMAINS = *.partner.com, oauth.provider.com
RESOLVE_CIDRS = 203.0.113.0/24
PORTS = 443
```

### Scopes (`egress.scopes.<name>`)

The `webhook` and `migrations` scopes inherit the global mode and rules. They can override `MODE` and add their own rules.

```ini
[egress.scopes.webhook]
MODE = strict

[egress.scopes.webhook.allow.hooks]
DOMAINS = hooks.example.com
PORTS = 443
```

### Deprecated settings

Without an `[egress]` `MODE`, rule or scope, Gitea still reads `EGRESS_MODE` and `ALLOWED_HOST_LIST` in `[security]`, `ALLOWED_HOST_LIST` in `[webhook]`, and `EGRESS_MODE`, `ALLOWED_HOST_LIST` and `BLOCKED_HOST_LIST` in `[migrations]`. Combining them stops startup.
In these lists, `example.com` includes all subdomains, while `*.example.com` and `.example.com` match only subdomains at any depth.

## Audit (`audit`)

| Setting | Default | Description |
| --- | --- | --- |
| `RECORD_OUTPUT` | disabled | Use `database` to record [audit events](audit-logging.md). |
| `RETENTION_DAYS` | 30 | Days to keep events (`0` keeps all). |

## Camo (`camo`)

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLED` | false | Proxy images through Camo. |
| `SERVER_URL` | _empty_ | Required Camo server URL. |
| `HMAC_KEY` | _empty_ | Required HMAC key for signing URLs. |
| `ALWAYS` | false | Proxy HTTPS images too. |

## OAuth2 Client (`oauth2_client`)

| Setting | Default | Description |
| --- | --- | --- |
| `REGISTER_EMAIL_CONFIRM` | `[service].REGISTER_EMAIL_CONFIRM` | Override email confirmation for new OAuth2 accounts. |
| `OPENID_CONNECT_SCOPES` | _empty_ | Additional OpenID Connect scopes. Gitea always includes `openid`. |
| `OPENID_CONNECT_LOGOUT` | true | Also sign out of the OpenID Connect provider, if supported. |
| `ENABLE_AUTO_REGISTRATION` | false | Create accounts for new OAuth2 users. |
| `USERNAME` | nickname | Username source, `userid` (user ID or `sub`), `nickname`, `preferred_username` or `email` (part before `@`). |
| `UPDATE_AVATAR` | false | Refresh the avatar from the provider at sign-in. |
| `ACCOUNT_LINKING` | login | On a username or email match, require sign-in (`login`), show an error (`disabled`) or link automatically (`auto`). |

Use `auto` only if you trust the provider to identify users by username or email alone.

## Service (`service`)

| Setting | Default | Description |
| --- | --- | --- |
| `ACTIVE_CODE_LIVE_MINUTES` | 180 | Minutes to confirm an account or email address. |
| `RESET_PASSWD_CODE_LIVE_MINUTES` | 180 | Minutes to confirm a password reset. |
| `REGISTER_EMAIL_CONFIRM` | false | Require email confirmation. Enable the mailer first. |
| `REGISTER_MANUAL_CONFIRM` | false | Require manual approval. Disable `REGISTER_EMAIL_CONFIRM` first. |
| `DISABLE_REGISTRATION` | true | Limit account creation to administrators. |
| `REQUIRE_EXTERNAL_REGISTRATION_PASSWORD` | false | Require a password for external accounts. |

> **warning**: Requiring passwords for external accounts weakens account security.

| Setting | Default | Description |
| --- | --- | --- |
| `REQUIRE_SIGNIN_VIEW` | false | Require sign-in for all pages and the API, or use `expensive` (experimental) for resource-intensive pages only. |
| `ENABLE_NOTIFY_MAIL` | false | Email repository watchers. Requires the mailer. |
| `ENABLE_BASIC_AUTHENTICATION` | true | Allow HTTP Basic passwords, including for the tokens API. |
| `ENABLE_PASSWORD_SIGNIN_FORM` | true | Show the password sign-in form. To disable passwords entirely, also disable `ENABLE_BASIC_AUTHENTICATION`. |
| `ENABLE_PASSKEY_AUTHENTICATION` | true | Allow passkey sign-in. |
| `ENABLE_REVERSE_PROXY_AUTHENTICATION` | false | Enable [proxy authentication](authentication.md#reverse-proxy) for web, Git over HTTP, Git LFS and packages. Allow access only through the proxy. |
| `ENABLE_REVERSE_PROXY_AUTHENTICATION_API` | false | Use proxy authentication for `/api/v1`. |
| `ENABLE_REVERSE_PROXY_AUTO_REGISTRATION` | false | Create accounts for users the proxy authenticates. |
| `ENABLE_REVERSE_PROXY_EMAIL` | false | Use the proxy's email address during registration. |
| `ENABLE_REVERSE_PROXY_FULL_NAME` | false | Use the proxy's full name during registration. |
| `ENABLE_CAPTCHA` | false | Require a CAPTCHA at registration. |
| `REQUIRE_CAPTCHA_FOR_LOGIN` | false | Require a login CAPTCHA (`ENABLE_CAPTCHA` must be on). |
| `REQUIRE_EXTERNAL_REGISTRATION_CAPTCHA` | `{ENABLE_CAPTCHA}` | Require a CAPTCHA for external sign-ups (`ENABLE_CAPTCHA` must be on). |
| `CAPTCHA_TYPE` | image | Use `image`, `recaptcha`, `hcaptcha`, `mcaptcha` or `cfturnstile`. |
| `RECAPTCHA_SECRET` | _empty_ | [reCAPTCHA secret](https://www.google.com/recaptcha/admin). |
| `RECAPTCHA_SITEKEY` | _empty_ | [reCAPTCHA site key](https://www.google.com/recaptcha/admin). |
| `RECAPTCHA_URL` | https://www.google.com/recaptcha/ | reCAPTCHA URL. |
| `HCAPTCHA_SECRET` | _empty_ | [hCaptcha secret](https://www.hcaptcha.com/). |
| `HCAPTCHA_SITEKEY` | _empty_ | [hCaptcha site key](https://www.hcaptcha.com/). |
| `MCAPTCHA_SECRET` | _empty_ | mCaptcha secret. |
| `MCAPTCHA_SITEKEY` | _empty_ | mCaptcha site key. |
| `MCAPTCHA_URL` | https://demo.mcaptcha.org/ | mCaptcha URL. |
| `CF_TURNSTILE_SECRET` | _empty_ | [Cloudflare Turnstile secret](https://dash.cloudflare.com/?to=/:account/turnstile). |
| `CF_TURNSTILE_SITEKEY` | _empty_ | [Cloudflare Turnstile site key](https://dash.cloudflare.com/?to=/:account/turnstile). |
| `DEFAULT_KEEP_EMAIL_PRIVATE` | false | Hide email addresses by default. |
| `FORCE_USER_ACTIVITY_VISIBILITY` | _empty_ | Override **Hide Activity** for all users with `public` or `private`. |
| `DEFAULT_ALLOW_CREATE_ORGANIZATION` | true | Allow new users to create organizations. |
| `DEFAULT_USER_IS_RESTRICTED` | false | Restrict new users by default. |
| `DEFAULT_ENABLE_DEPENDENCIES` | true | Enable issue dependencies by default. |
| `ALLOW_CROSS_REPOSITORY_DEPENDENCIES` | true | Allow issue dependencies across accessible repositories. |
| `USER_LOCATION_MAP_URL` | _empty_ | Map URL. Gitea appends the URL-encoded location. |
| `ENABLE_USER_HEATMAP` | true | Show activity heatmaps on profiles. |
| `ENABLE_TIMETRACKING` | true | Enable time tracking. |
| `DEFAULT_ENABLE_TIMETRACKING` | true | Enable time tracking in new repositories. |
| `DEFAULT_ALLOW_ONLY_CONTRIBUTORS_TO_TRACK_TIME` | true | Restrict time tracking to users with write access. |
| `EMAIL_DOMAIN_ALLOWLIST` | _empty_ | Comma-separated email domains allowed at registration. Supports wildcards. |
| `EMAIL_DOMAIN_BLOCKLIST` | _empty_ | Comma-separated email domains blocked at registration. Supports wildcards. |
| `SHOW_REGISTRATION_BUTTON` | false | Show the registration button. Defaults to `true` if `DISABLE_REGISTRATION` and `ALLOW_ONLY_EXTERNAL_REGISTRATION` are both `false`. |
| `SHOW_MILESTONES_DASHBOARD_PAGE` | true | Show the user's milestones dashboard. |
| `AUTO_WATCH_NEW_REPOS` | true | Subscribe organization members to new repositories. |
| `AUTO_WATCH_ON_CHANGES` | false | Watch a repository after the user's first commit. |
| `DEFAULT_USER_VISIBILITY` | public | User visibility, `public`, `limited` or `private`. |
| `ALLOWED_USER_VISIBILITY_MODES` | public,limited,private | Visibility options users can select. |
| `DEFAULT_ORG_VISIBILITY` | public | Organization visibility, `public`, `limited` or `private`. |
| `DEFAULT_ORG_MEMBER_VISIBLE` | false | Show new organization memberships publicly. |
| `DEFAULT_TEAM_VISIBILITY` | private | New team visibility, `public`, `limited` or `private`. |
| `ALLOW_ONLY_INTERNAL_REGISTRATION` | false | Allow registration only through Gitea. |
| `ALLOW_ONLY_EXTERNAL_REGISTRATION` | false | Allow registration only through external services. |
| `NO_REPLY_ADDRESS` | _empty_ | Domain for private Git addresses (`ID+lowercase_username@NO_REPLY_ADDRESS`). Defaults to `noreply.` plus the `ROOT_URL` host. |
| `USER_DELETE_WITH_COMMENTS_MAX_TIME` | 0 | Minimum account age to keep comments after deletion. |
| `VALID_SITE_URL_SCHEMES` | http, https | Allowed URL schemes for profile websites. |

### Service - Explore (`service.explore`)

| Setting | Default | Description |
| --- | --- | --- |
| `REQUIRE_SIGNIN_VIEW` | false | Require sign-in to view Explore. |
| `DISABLE_USERS_PAGE` | false | Hide Explore Users. |
| `DISABLE_ORGANIZATIONS_PAGE` | false | Hide Explore Organizations. |
| `DISABLE_CODE_PAGE` | false | Hide Explore Code. |

### Request Quality of Service (`qos`)

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLED` | false | Enable request limits and overload protection. |
| `MAX_INFLIGHT` | CPU count × 4 | Concurrent requests before queuing. |
| `MAX_WAITING` | 100 | Maximum queued requests before dropping new ones. |
| `TARGET_WAIT_TIME` | 250ms | Target queue time. Gitea drops some requests that wait longer. |

## SSH Minimum Key Sizes (`ssh.minimum_key_sizes`)

Use `-1` to disable an algorithm.

| Algorithm | Minimum bits |
| --- | --- |
| `ED25519` | 256 |
| `ED25519-SK` | 256 |
| `ECDSA` | 256 |
| `ECDSA-SK` | 256 |
| `MLDSA44-ED25519` | 512 |
| `RSA` | 3071 |

## Webhook (`webhook`)

| Setting | Default | Description |
| --- | --- | --- |
| `DELIVER_TIMEOUT` | 5 | Delivery timeout in seconds. |
| `SKIP_TLS_VERIFY` | false | Skip TLS certificate verification. |
| `PAGING_NUM` | 10 | Delivery history entries per page. |
| `PROXY_URL` | _empty_ | Webhook proxy URL (`http://`, `https://` or `socks5://`). Empty uses global proxy settings. |
| `PROXY_HOSTS` | _empty_ | Comma-separated host globs for `PROXY_URL` (`**` for all). |

Restrict webhook destinations in [`[egress]`](#egress-egress), or only for webhooks in `[egress.scopes.webhook]`.

## Mailer (`mailer`)

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLED` | false | Enable outgoing email. |
| `PROTOCOL` | _empty_ | `smtp` (`25`), `smtps` (`465`), `smtp+starttls` (`587`), `smtp+unix`, `sendmail` (system command) or `dummy` (log only). |
| `SMTP_ADDR` | _empty_ | SMTP host, e.g. `smtp.gmail.com`, or socket path for `smtp+unix`. |
| `SMTP_PORT` | _empty_ | Gitea infers a missing port or protocol from the other. TCP defaults to `smtps` on `465`. |
| `USE_CLIENT_CERT` | false | Authenticate with a TLS client certificate. |
| `CLIENT_CERT_FILE` | _empty_ | Client certificate file. |
| `CLIENT_KEY_FILE` | _empty_ | Client private key file. |
| `FORCE_TRUST_SERVER_CERT` | false | Skip server certificate verification (unsafe). |
| `USER` | _empty_ | SMTP username, usually the sender's email. |
| `PASSWD` | _empty_ | SMTP password. Quote special characters with backticks (`` `your password` ``). |

Use [`smtps`](email-setup.md) to require TLS. With `smtp` or `smtp+starttls`, PLAIN and LOGIN can expose credentials.

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLE_HELO` | true | Send the configured hostname in the greeting. |
| `HELO_HOSTNAME` | System hostname | SMTP greeting hostname. |
| `FROM` | `{USER}` | RFC 5322 sender address, optionally `"Name" <email@example.com>`. |
| `ENVELOPE_FROM` | _empty_ | SMTP envelope sender. Use `<>` for an empty address. |
| `FROM_DISPLAY_NAME_FORMAT` | `{{ .DisplayName }}` | Sender name template using `.DisplayName`, `.AppName` and `.Domain`, e.g. `{{ .DisplayName }} (by {{ .AppName }})`. |
| `SUBJECT_PREFIX` | _empty_ | Prefix for email subjects. |
| `SENDMAIL_PATH` | sendmail | Sendmail command or full path. |
| `SENDMAIL_ARGS` | _empty_ | Extra Sendmail arguments. End options with `--`. |
| `SENDMAIL_TIMEOUT` | 5m | Sendmail timeout. |
| `SENDMAIL_CONVERT_CRLF` | true | Convert CRLF to LF. |
| `SEND_AS_PLAIN_TEXT` | false | Send only plain text. |
| `EMBED_ATTACHMENT_IMAGES` | false | Embed images as Base64 in HTML email. |

## Override Email Headers (`mailer.override_header`)

> **warning**: Leave this section empty unless you need custom headers.
```ini
[mailer.override_header]
Reply-To = test@example.com, test2@example.com
Content-Type = text/html; charset=utf-8
In-Reply-To =
```

## Incoming Email (`email.incoming`)

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLED` | false | Process incoming email. |
| `REPLY_TO_ADDRESS` | _empty_ | Place `%{token}` before `@`, e.g. `incoming+%{token}@example.com`. |
| `HOST` | _empty_ | IMAP server. |
| `PORT` | _empty_ | IMAP port. |
| `USERNAME` | _empty_ | Receiving account username. |
| `PASSWORD` | _empty_ | Receiving account password. |
| `USE_TLS` | false | Use TLS for IMAP. |
| `SKIP_TLS_VERIFY` | false | Skip server certificate verification (unsafe). |
| `MAILBOX` | INBOX | Mailbox to monitor. |
| `DELETE_HANDLED_MESSAGE` | true | Delete processed messages. |
| `MAXIMUM_MESSAGE_SIZE` | 10485760 | Maximum message size in bytes (`0` for unlimited). |

## Cache (`cache`)

| Setting | Default | Description |
| --- | --- | --- |
| `ADAPTER` | memory | `memory`, `redis`, `memcache` or `twoqueue`. |
| `INTERVAL` | 60 | Seconds between cleanups for `memory` and `twoqueue`. |
| `HOST` | _empty_ | Redis or Memcache connection string or TwoQueue settings. Redis defaults to [`[redis].CONN_STR`](#redis-redis). |
| `ITEM_TTL` | 16h | Expiry for unused items (`-1` disables caching). |

| Cache | Example `HOST` |
| --- | --- |
| [Redis](#queue-queue-and-queue) | `redis://:macaron@127.0.0.1:6379/0?pool_size=100&idle_timeout=180s` |
| Redis Cluster | `redis+cluster://:macaron@127.0.0.1:6379/0?pool_size=100&idle_timeout=180s` |
| Redis Sentinel | `redis+sentinel://:macaron@sentinel0:26379,sentinel1:26379,sentinel2:26379/0?pool_size=100&idle_timeout=180s&master_name=mymaster` |
| Memcache | `127.0.0.1:11211` or `127.0.0.1:9090;127.0.0.1:9091` |
| TwoQueue LRU | `{"size":50000,"recent_ratio":0.25,"ghost_ratio":0.5}` or an object limit such as `50000` |

### Last commit cache (`cache.last_commit`)

| Setting | Default | Description |
| --- | --- | --- |
| `ITEM_TTL` | 8760h | Expiry for unused items (`-1` disables caching). |

## Session (`session`)

| Setting | Default | Description |
| --- | --- | --- |
| `PROVIDER` | file | `memory`, `file`, `redis` or `db` (uses `[database]`). |
| `PROVIDER_CONFIG` | `{APP_DATA_PATH}/sessions` | Directory relative to `AppWorkPath` or connection string. Leave empty for `db`. Redis defaults to [`[redis].CONN_STR`](#redis-redis). |
| `COOKIE_SECURE` | _empty_ | Require HTTPS for sessions (default for HTTPS `ROOT_URL`). |
| `COOKIE_NAME` | `gitea_session` | Session cookie name. |
| `GC_INTERVAL_TIME` | 86400 | Seconds between cleanups. |
| `SESSION_LIFE_TIME` | 86400 | Session lifetime in seconds. |
| `DOMAIN` | _empty_ | Session cookie domain. |
| `SAME_SITE` | lax | Cookie `SameSite` policy, `strict`, `lax` or `none`. |

## Picture (`picture`)

| Setting | Default | Description |
| --- | --- | --- |
| `GRAVATAR_SOURCE` | gravatar | `gravatar`, `libravatar` or a compatible URL, e.g. `https://cn.gravatar.com/avatar/`. |
| `DISABLE_GRAVATAR` | true | Deprecated. Select local avatars only in the admin panel. |
| `ENABLE_FEDERATED_AVATAR` | false | Deprecated. Enable [federated avatars](http://www.libravatar.org) in the admin panel. |

Configure avatar storage in `[storage.<name>]`, e.g. `[storage.s3]`.
Relative upload paths use the store's `PATH` or `APP_DATA_PATH`.

| Setting | Default | Description |
| --- | --- | --- |
| `AVATAR_STORAGE_TYPE` | _empty_ | User avatar storage section (default `[storage.avatars]`). |
| `AVATAR_UPLOAD_PATH` | avatars | Local user avatar directory. |
| `AVATAR_MAX_WIDTH` | 4096 | Maximum width in pixels. |
| `AVATAR_MAX_HEIGHT` | 4096 | Maximum height in pixels. |
| `AVATAR_MAX_FILE_SIZE` | 1048576 | Maximum upload size in bytes. |
| `AVATAR_MAX_ORIGIN_SIZE` | 262144 | Keep images up to this size in bytes without resizing or conversion. |
| `AVATAR_RENDERED_SIZE_FACTOR` | 2 | Increase for sharper avatars on high-resolution screens. |
| `REPOSITORY_AVATAR_STORAGE_TYPE` | _empty_ | Repository avatar storage section (default `[storage.repo-avatars]`). |
| `REPOSITORY_AVATAR_UPLOAD_PATH` | repo-avatars | Local repository avatar directory. |
| `REPOSITORY_AVATAR_FALLBACK` | none | Show no avatar (`none`), a generated avatar (`random`) or the fallback image (`image`). |
| `REPOSITORY_AVATAR_FALLBACK_IMAGE` | _empty_ | Fallback image including any `ROOT_URL` subpath (default built-in avatar). |

## Project (`project`)

| Setting | Default | Description |
| --- | --- | --- |
| `PROJECT_BOARD_BASIC_KANBAN_TYPE` | To Do, In Progress, Done | Basic Kanban columns. |
| `PROJECT_BOARD_BUG_TRIAGE_TYPE` | Needs Triage, High Priority, Low Priority, Closed | Bug triage columns. |

## WebSocket (`websocket`)

| Setting | Default | Description |
| --- | --- | --- |
| `PUBSUB_TYPE` | memory | `memory` for one process or `redis` for several. |
| `PUBSUB_CONN_STR` | _empty_ | Redis URL, e.g. `redis://127.0.0.1:6379/0`. Defaults to `[redis].CONN_STR`. |

## Issue, pull-request and release attachments (`attachment`)

Upload limits here apply to issues and pull requests. Set release limits in [`[repository.release]`](#repository---release-repositoryrelease).

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLED` | true | Allow issue, pull request and release attachments. |
| `ALLOWED_TYPES` | .avif, .cpuprofile, .csv, .dmp, .docx, .fodg, .fodp, .fods, .fodt, .gif, .gz, .jpeg, .jpg, .json, .jsonc, .jxl, .log, .md, .mov, .mp4, .odf, .odg, .odp, .ods, .odt, .patch, .pdf, .png, .pptx, .svg, .tgz, .txt, .webm, .webp, .xls, .xlsx, .zip | Same format as [upload types](#repository---upload-repositoryupload). Empty restores defaults. `*/*` allows all. |
| `MAX_SIZE` | 100 | Maximum MB per file. |
| `MAX_FILES` | 5 | Maximum files per upload. |
| `STORAGE_TYPE` | local | `local`, `s3`, `azureblob` or a [storage](#storage-storage) section name. Empty inherits `[storage]`. |
| `PATH` | attachments | Local directory relative to the storage path or `APP_DATA_PATH`. |
| `S3_BASE_PATH` | attachments/ | [S3](#s3-storage-configuration-storages3) bucket prefix. |

## Log (`log`)

| Setting | Default | Description |
| --- | --- | --- |
| `ROOT_PATH` | `{AppWorkPath}/log` | Log directory. |
| `MODE` | console | Comma-separated writers. Configure each in `[log.<writer-mode-name>]`. |
| `LEVEL` | Info | `Trace`, `Debug`, `Info`, `Warn`, `Error`, `Fatal` or `None`. |
| `STACKTRACE_LEVEL` | None | Minimum level for stack traces. Same values as `LEVEL`. |
| `ENABLE_SSH_LOG` | false | Write SSH logs to a file. |
| `logger.access.MODE` | _empty_ | Access log writers. |
| `logger.router.MODE` | , | Router log writers. A comma inherits `MODE`. |
| `logger.xorm.MODE` | , | SQL log writers. A comma inherits `MODE`. |

### Access Log (`log`)

| Setting | Default | Description |
| --- | --- | --- |
| `ACCESS_LOG_TEMPLATE` | See below | Access log format. |
| `REQUEST_ID_HEADERS` | _empty_ | Log the first matching value from these comma-separated headers. |

```text
{{.Ctx.RemoteHost}} - {{.Identity}} {{.Start.Format "[02/Jan/2006:15:04:05 -0700]" }} "{{.Ctx.Req.Method}} {{.Ctx.Req.URL.RequestURI}} {{.Ctx.Req.Proto}}" {{.ResponseWriter.Status}} {{.ResponseWriter.Size}} "{{.Ctx.Req.Referer}}" "{{.Ctx.Req.UserAgent}}"
```

| Variable | Value |
| --- | --- |
| `Ctx` | Request context |
| `Identity` | Signed-in username or `-` |
| `Start` | Request start time |
| `ResponseWriter` | HTTP response writer |
| `RequestID` | First matching request ID or `-` |

`REQUEST_ID_HEADERS = X-Request-ID` selects `test-id-123` from `X-Request-ID: test-id-123`.

### Log subsections (`log.<writer-mode-name>`)

| Setting | Default | Description |
| --- | --- | --- |
| `MODE` | Subsection name | Writer mode. |
| `LEVEL` | `[log].LEVEL` | Writer log level. |
| `STACKTRACE_LEVEL` | `[log].STACKTRACE_LEVEL` | Minimum level for stack traces. |
| `EXPRESSION` | _empty_ | Match the function name, file or message against this regular expression. |
| `FLAGS` | stdflags | Comma-separated [log flags](logging-config.md). Use `none` for no prefix. |
| `PREFIX` | _empty_ | Extra prefix for each line. |
| `COLORIZE` | false | Color log lines. |

### Console log mode (`log.console`, or `MODE=console`)

`COLORIZE` defaults to `true` except on Windows terminals without color support.

| Setting | Default | Description |
| --- | --- | --- |
| `STDERR` | false | Write to stderr. |

### File log mode (`log.file`, or `MODE=file`)

| Setting | Default | Description |
| --- | --- | --- |
| `FILE_NAME` | `gitea.log` or `access.log` for access logs | Filename relative to `ROOT_PATH`. |
| `LOG_ROTATE` | true | Rotate log files. |
| `MAX_SIZE_SHIFT` | 28 | Maximum file size in bytes as a power of two (`28` means 256 MiB). |
| `DAILY_ROTATE` | true | Rotate daily. |
| `MAX_DAYS` | 7 | Days to keep log files. |
| `COMPRESS` | true | Compress rotated files with gzip. |
| `COMPRESSION_LEVEL` | -1 | Compression level. |

### Conn log mode (`log.conn`, or `MODE=conn`)

| Setting | Default | Description |
| --- | --- | --- |
| `RECONNECT_ON_MSG` | false | Reconnect for each message. |
| `RECONNECT` | false | Reconnect after connection loss. |
| `PROTOCOL` | tcp | Use `tcp`, `unix` or `udp`. |
| `ADDR` | :7020 | Destination address. |

## Cron (`cron`)

Configure tasks in `[cron.<name>]`. The tables show defaults.

- `ENABLED` schedules the task.
- `RUN_AT_START` also runs enabled tasks at startup.
- `NOTICE_ON_SUCCESS` sends success notices (default `false`).
- `SCHEDULE` takes a [cron expression](https://pkg.go.dev/github.com/gogs/cron@v0.0.0-20171120032916-9f6c956d3e14), e.g. `* * * * * ?`, `@midnight`, `@every 1h`, `@every 1h30m` or `@every 3h`.

### Basic cron tasks

| Section | `ENABLED` | `RUN_AT_START` | `SCHEDULE` | Task |
| --- | --- | --- | --- | --- |
| `cron.check_merge_queues` | true | false | `@every 1m` | Enforce merge queue timeouts and minimum group waits. |
| `cron.update_mirrors` | true | false | `@every 10m` | Update mirrors. `PULL_LIMIT` and `PUSH_LIMIT` each default to `50` per run (`0` disables, negative for unlimited). |
| `cron.repo_health_check` | true | false | `@midnight` | Run [`git fsck`](http://git-scm.com/docs/git-fsck) with `TIMEOUT` (default `60s`) and optional `ARGS`, e.g. `--unreachable --tags`. |
| `cron.repo_maintenance` | true | false | `@hourly` | Run Git maintenance on all repositories. |
| `cron.check_repo_stats` | true | true | `@midnight` | Check repository statistics. |
| `cron.cleanup_hook_task_table` | true | false | `@midnight` | Set `CLEANUP_TYPE` to `OlderThan` (default) to delete deliveries older than `OLDER_THAN` (`168h`), or `PerWebhook` to keep the latest `NUMBER_TO_KEEP` (`10`) per webhook. |
| `cron.cleanup_packages` | true | true | `@midnight` | Delete unreferenced package data. |
| `cron.update_migration_poster_id` | true | true | `@midnight` | Update issue and comment authors after migration. |
| `cron.sync_external_users` | true | false | `@midnight` | Sync LDAP users. |
| `cron.deleted_branches_cleanup` | true | true | `@midnight` | Clean up branches deleted over `OLDER_THAN` ago (default `24h`). |
| `cron.sync_repo_licenses` | false | false | `@annually` | Sync repository licenses. |

#### Cron - Cleanup expired packages (`cron.cleanup_packages`)

Delete unreferenced package data older than `OLDER_THAN` (default `24h`).

#### Cron - Sync External Users (`cron.sync_external_users`)

By default, Gitea creates and updates accounts and disables users missing from LDAP.
Set `UPDATE_EXISTING = false` to create accounts only.

### Extended cron tasks

| Section | `ENABLED` | `RUN_AT_START` | `SCHEDULE` | Task |
| --- | --- | --- | --- | --- |
| `cron.delete_inactive_accounts` | false | false | `@annually` | Delete inactive accounts. |
| `cron.resync_all_sshkeys` | false | false | `@every 72h` | Rewrite `.ssh/authorized_keys` with Gitea SSH keys. |
| `cron.resync_all_sshprincipals` | false | false | `@every 72h` | Rewrite `.ssh/authorized_principals`. |
| `cron.resync_all_hooks` | false | false | `@every 72h` | Sync pre-receive, update and post-receive hooks. |
| `cron.reinit_missing_repos` | false | false | `@every 72h` | Reinitialize missing Git repositories with existing records. |
| `cron.delete_missing_repos` | false | false | `@every 72h` | Delete repositories missing their Git files. |
| `cron.delete_generated_repository_avatars` | false | false | `@every 72h` | Delete generated repository avatars. |
| `cron.delete_old_actions` | false | false | `@every 168h` | Delete activity older than `OLDER_THAN` (default `8760h`). |
| `cron.delete_old_audit_events` | true | false | `@every 24h` | Delete [audit events](audit-logging.md) older than `OLDER_THAN` (default `[audit].RETENTION_DAYS`, `720h`). Requires audit logging and positive retention. |
| `cron.update_checker` | true | false | `@every 168h` | Check `HTTP_ENDPOINT` (default `https://dl.gitea.com/gitea/version.json`) for Gitea updates. |
| `cron.delete_old_system_notices` | false | false | `@every 168h` | Delete system notices older than `OLDER_THAN` (default `8760h`). |
| `cron.gc_lfs` | false | false | `@every 24h` | Collect unused LFS pointers. |
| `cron.rebuild_issue_indexer` | false | false | `@annually` | Rebuild the issue index. |

#### Cron - Delete inactive accounts (`cron.delete_inactive_accounts`)

`OLDER_THAN` measures account age and defaults to `[service].ACTIVE_CODE_LIVE_MINUTES` (`3h`).
**The next run can delete an old account you deactivated today.**

#### Cron - Collect unused LFS pointers (`cron.gc_lfs`)

Enable LFS with `[server].LFS_START_SERVER = true`.
`OLDER_THAN` sets the minimum age (`168h`). `LAST_UPDATED_MORE_THAN_AGO` sets the minimum interval between attempts (`72h`).

### Actions cron tasks

These tasks require `[actions].ENABLED = true`.

| Section | `ENABLED` | `RUN_AT_START` | `SCHEDULE` | Task |
| --- | --- | --- | --- | --- |
| `cron.cleanup_actions` | true | false | `@midnight` | Delete expired Actions assets. |
| `cron.cleanup_action_runs` | true | false | `@midnight` | Delete runs older than `RUN_RETENTION_DAYS` (`0` keeps all). |
| `cron.stop_zombie_tasks` | true | true | `@every 5m` | Stop tasks that no longer send updates. |
| `cron.stop_endless_tasks` | true | true | `@every 30m` | Stop tasks that exceed their time limit. |
| `cron.cancel_abandoned_jobs` | true | true | `@every 6h` | Cancel jobs that wait too long for a runner. |
| `cron.start_schedule_tasks` | true | false | `@every 1m` | Start scheduled workflows. |

## Git (`git`)

| Setting | Default | Description |
| --- | --- | --- |
| `PATH` | _empty_ | Git executable. Leave empty to search `PATH`. |
| `HOME_PATH` | `{APP_DATA_PATH}/home` | Git home for `.gitconfig` and `.gnupg`. |
| `DISABLE_DIFF_HIGHLIGHT` | false | Disable highlighting for additions and deletions. |
| `MAX_GIT_DIFF_LINES` | 1000 | Maximum lines per file in a diff. |
| `MAX_GIT_DIFF_LINE_CHARACTERS` | 5000 | Maximum characters to highlight per diff line. |
| `MAX_GIT_DIFF_FILES` | 100 | Maximum files per diff. |
| `COMMITS_RANGE_SIZE` | 50 | Commits per page and maximum `?limit=`. |
| `BRANCHES_RANGE_SIZE` | 20 | Branches per page. |
| `GC_ARGS` | _empty_ | [`git gc`](http://git-scm.com/docs/git-gc/) arguments, such as `--aggressive`. |
| `PULL_REQUEST_PUSH_MESSAGE` | true | Show a pull request link after pushing a non-default branch when pull requests are enabled. |
| `VERBOSE_PUSH` | true | Show push progress. |
| `VERBOSE_PUSH_DELAY` | 5s | Delay before showing push progress. |
| `DISABLE_CORE_PROTECT_NTFS` | false | Force `core.protectNTFS=false`. |
| `DISABLE_PARTIAL_CLONE` | false | Disable partial clones. |
| `ENABLE_PARTIAL_CLONE_SPARSE_OID` | false | Allow the `sparse:oid` partial clone filter. |
| `DIFF_RENAME_SIMILARITY_THRESHOLD` | 50% | Whole percentage for `--find-renames=<threshold>`, from `0%` to `100%`. |

### Git - Timeout settings (`git.timeout`)

| Setting | Default | Description |
| --- | --- | --- |
| `MIGRATE` | 600 | Migration timeout in seconds. |
| `MIRROR` | 300 | Mirror timeout in seconds. |
| `GC` | 60 | Garbage collection timeout in seconds. |

### Git - Config options (`git.config`)

Override defaults with `some.configKey = value`.

| Key | Default |
| --- | --- |
| `diff.algorithm` | histogram |
| `core.logAllRefUpdates` | true |
| `maintenance.auto` | false |
| `receive.autogc` | false |

## Metrics (`metrics`)

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLED` | false | Expose `/metrics` for Prometheus. |
| `ENABLED_ISSUE_BY_LABEL` | false | Count issues by label. |
| `ENABLED_ISSUE_BY_REPOSITORY` | false | Count issues by repository. |
| `TOKEN` | _empty_ | Bearer token matching Prometheus `bearer_token` or `bearer_token_file`. |

## API (`api`)

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLE_SWAGGER` | true | Serve API documentation at `/api/swagger` and `/api/v1/swagger`. |
| `MAX_RESPONSE_ITEMS` | 50 | Maximum items per page. |
| `DEFAULT_PAGING_NUM` | 30 | Default items per page. |
| `DEFAULT_GIT_TREES_PER_PAGE` | 1000 | Default and maximum Git tree entries per page. |
| `DEFAULT_MAX_BLOB_SIZE` | 10485760 | Maximum bytes per blob. |
| `DEFAULT_MAX_RESPONSE_SIZE` | 104857600 | Maximum total size of Base64-encoded file content in bytes. |

## OAuth2 (`oauth2`)

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLED` | true | Enable the OAuth2 provider. |
| `ACCESS_TOKEN_EXPIRATION_TIME` | 3600 | Access token lifetime in seconds. |
| `REFRESH_TOKEN_EXPIRATION_TIME` | 730 | Refresh token lifetime in hours. |
| `ENABLE_DEVICE_FLOW` | true | Allow device authorization. |
| `DEVICE_FLOW_EXPIRATION_TIME` | 600 | Seconds to enter the code and approve a device. |
| `INVALIDATE_REFRESH_TOKENS` | false | Check for refresh token reuse. |
| `JWT_SIGNING_ALGORITHM` | RS256 | Sign tokens with `HS256`, `HS384`, `HS512`, `RS256`, `RS384`, `RS512`, `ES256`, `ES384`, `ES512` or `EdDSA`. |
| `JWT_SECRET` | _empty_ | Unique HMAC secret. For a read-only `app.ini`, keep the generated secret or set `JWT_SECRET_URI` before startup, regardless of algorithm. |
| `JWT_SECRET_URI` | _empty_ | Secret file URI, e.g. `file:/etc/gitea/oauth2_jwt_secret`. |
| `JWT_SIGNING_PRIVATE_KEY_FILE` | jwt/private.pem | PKCS#8 RSA, ECDSA or Ed25519 key relative to `APP_DATA_PATH` for non-HMAC algorithms. |
| `JWT_CLAIM_ISSUER` | _empty_ | Token issuer (`iss`), defaulting to `ROOT_URL` without the trailing slash. |
| `MAX_TOKEN_LENGTH` | 32767 | Maximum OAuth2 token or cookie length. |
| `DEFAULT_APPLICATIONS` | git-credential-oauth, git-credential-manager, gitea-cli, gitea-app, gitea-vscode | [Applications](../development/oauth2-provider.md) to register at startup. |
| `CUSTOM_SCHEMES` | _empty_ | Comma-separated redirect schemes beyond HTTP and HTTPS, e.g. `my-scheme, com.example.app`. |

## i18n (`i18n`)

| Setting | Default | Description |
| --- | --- | --- |
| `LANGS` | en-US, zh-CN, zh-HK, zh-TW, de-DE, fr-FR, ga-IE, nl-NL, lv-LV, ru-RU, uk-UA, ja-JP, es-ES, pt-BR, pt-PT, pl-PL, bg-BG, it-IT, fi-FI, tr-TR, cs-CZ, sv-SE, ko-KR, el-GR, fa-IR, hu-HU, id-ID, ml-IN | Available locales. The first is the fallback. |
| `NAMES` | English, 简体中文, 繁體中文（香港）, 繁體中文（台灣）, Deutsch, Français, Gaeilge, Nederlands, Latviešu, Русский, Українська, 日本語, Español, Português do Brasil, Português de Portugal, Polski, Български, Italiano, Suomi, Türkçe, Čeština, Svenska, 한국어, Ελληνικά, فارسی, Magyar nyelv, Bahasa Indonesia, മലയാളം | Display names in `LANGS` order. |

## Markup (`markup`)

| Setting | Default | Description |
| --- | --- | --- |
| `MERMAID_MAX_SOURCE_CHARACTERS` | 50000 | Maximum Mermaid source length in characters (`-1` for unlimited). |

## External markup renderers (`markup.external-render-name`)

Configure one renderer per format.

```ini
[markup.asciidoc]
ENABLED = true
NEED_POST_PROCESS = true
FILE_EXTENSIONS = .adoc,.asciidoc
RENDER_COMMAND = "asciidoctor --embedded --safe-mode=secure --out-file=- -"
IS_INPUT_FILE = false
```

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLED` | false | Enable the renderer. |
| `FILE_EXTENSIONS` | _empty_ | Comma-separated extensions to render. |
| `RENDER_COMMAND` | _empty_ | Renderer command. Disable arbitrary file imports. |
| `IS_INPUT_FILE` | false | Pass a filename instead of stdin. |
| `RENDER_CONTENT_MODE` | sanitized | Filter HTML (`sanitized`), embed unfiltered HTML (`no-sanitizer`) or use a sandboxed `iframe`. |
| `RENDER_CONTENT_SANDBOX` | `allow-scripts allow-forms allow-modals allow-popups allow-downloads` | Sandbox for the iframe and Content Security Policy. Use `disabled` for PDFs. |
| `NEED_POST_PROCESS` | `true` for `sanitized`, otherwise `false` | Resolve links, images, references, mentions, permalinks and emoji. Escape invisible characters. |

**`no-sanitizer` or disabling the sandbox for HTML can expose users to cross-site scripting.**

In the render command, prefix links with `GITEA_PREFIX_SRC` and image paths with `GITEA_PREFIX_RAW`.

Allow extra HTML in `sanitized` mode with `[markup.sanitizer.*]`, e.g. for KaTeX output from Pandoc.

```ini
[markup.sanitizer.TeX]
ELEMENT = span
ALLOW_ATTR = class
REGEXP = ^\s*((math(\s+|$)|inline(\s+|$)|display(\s+|$)))+$
ALLOW_DATA_URI_IMAGES = true
```

| Setting | Requirement |
| --- | --- |
| `ELEMENT` | HTML element. |
| `ALLOW_ATTR` | HTML attribute. |
| `REGEXP` | Pattern for attribute values. Empty allows any value. |
| `ALLOW_DATA_URI_IMAGES` | Allow `` (default `false`). |

Use a separate section per rule, e.g. `[markup.sanitizer.TeX-2]`.
For a renderer-specific rule, put its section after the renderer, e.g. `[markup.sanitizer.asciidoc.rule-1]`.

## Highlight Mappings (`highlight.mapping`)

Map extensions to languages, e.g. `.toml = ini`.

## Time (`time`)

Set `DEFAULT_UI_LOCATION` to the display time zone, e.g. `Asia/Shanghai`.

## Migrations (`migrations`)

| Setting | Default | Description |
| --- | --- | --- |
| `MAX_ATTEMPTS` | 3 | Maximum attempts per HTTP(S) migration request. |
| `RETRY_BACKOFF` | 3 | Seconds between retries. |
| `SKIP_TLS_VERIFY` | false | Skip TLS certificate verification. |
| `SSH_HOST_KEY_CHECKING` | accept-new | Accept new SSH keys and reject changes (`accept-new`), require known keys (`yes`) or skip verification (`no`, unsafe). |
| `SSH_COMMAND` | _empty_ | SSH executable for mirrors and migrations (default `ssh` on `PATH`). |

Restrict migration and mirror sources in [`[egress]`](#egress-egress), or only for migrations and mirrors in `[egress.scopes.migrations]`.

## Packages (`packages`)

Use `-1` for unlimited counts, sizes and ratios. Enter sizes in bytes or with units, e.g. `1000`, `1 MB` or `1 GiB`.

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLED` | true | Enable the package registry. |
| `DEFAULT_RPM_SIGN_ENABLED` | false | Sign uploaded RPMs by default, replacing existing signatures. |
| `LIMIT_TOTAL_OWNER_COUNT` | -1 | Maximum package versions per owner. |
| `LIMIT_TOTAL_OWNER_SIZE` | -1 | Maximum total package size per owner. |
| `MAX_DECOMPRESSION_RATIO` | 200 | Maximum decompression ratio for archive metadata. |
| `LIMIT_SIZE_ALPINE` | -1 | Maximum Alpine upload size. |
| `LIMIT_SIZE_ARCH` | -1 | Maximum Arch upload size. |
| `LIMIT_SIZE_CARGO` | -1 | Maximum Cargo upload size. |
| `LIMIT_SIZE_CHEF` | -1 | Maximum Chef upload size. |
| `LIMIT_SIZE_COMPOSER` | -1 | Maximum Composer upload size. |
| `LIMIT_SIZE_CONAN` | -1 | Maximum Conan upload size. |
| `LIMIT_SIZE_CONDA` | -1 | Maximum Conda upload size. |
| `LIMIT_SIZE_CONTAINER` | -1 | Maximum Container upload size. |
| `LIMIT_SIZE_CRAN` | -1 | Maximum CRAN upload size. |
| `LIMIT_SIZE_DEBIAN` | -1 | Maximum Debian upload size. |
| `LIMIT_SIZE_GENERIC` | -1 | Maximum Generic upload size. |
| `LIMIT_SIZE_GO` | -1 | Maximum Go upload size. |
| `LIMIT_SIZE_HELM` | -1 | Maximum Helm upload size. |
| `LIMIT_SIZE_MAVEN` | -1 | Maximum Maven upload size. |
| `LIMIT_SIZE_NPM` | -1 | Maximum npm upload size. |
| `LIMIT_SIZE_NUGET` | -1 | Maximum NuGet upload size. |
| `LIMIT_SIZE_PUB` | -1 | Maximum Pub upload size. |
| `LIMIT_SIZE_PYPI` | -1 | Maximum PyPI upload size. |
| `LIMIT_SIZE_RPM` | -1 | Maximum RPM upload size. |
| `LIMIT_SIZE_RUBYGEMS` | -1 | Maximum RubyGems upload size. |
| `LIMIT_SIZE_SWIFT` | -1 | Maximum Swift upload size. |
| `LIMIT_SIZE_TERRAFORM_MODULE` | -1 | Maximum Terraform module archive upload size. |
| `LIMIT_SIZE_TERRAFORM_STATE` | -1 | Maximum Terraform state upload size. |
| `LIMIT_SIZE_VAGRANT` | -1 | Maximum Vagrant upload size. |
| `RETAIN_MAVEN_SNAPSHOT_BUILDS` | -1 | Builds to keep per Maven snapshot version (`-1` keeps all). |

## Mirror (`mirror`)

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLED` | true | Enable mirrors. |
| `DISABLE_NEW_PULL` | false | Block new pull mirrors. |
| `DISABLE_NEW_PUSH` | false | Block new push mirrors. |
| `DEFAULT_INTERVAL` | 8h | Interval between checks. |
| `MIN_INTERVAL` | 10m | Minimum interval between checks. |

## LFS (`lfs`)

| Setting | Default | Description |
| --- | --- | --- |
| `STORAGE_TYPE` | local | `local`, `s3`, `azureblob` or a [storage](#storage-storage) section name. Empty inherits `[storage]`. |
| `PATH` | lfs | Local directory relative to the storage path or `APP_DATA_PATH`. |
| `S3_BASE_PATH` | lfs/ | [S3](#s3-storage-configuration-storages3) bucket prefix. |

## LFS Client (`lfs_client`)

| Setting | Default | Description |
| --- | --- | --- |
| `BATCH_SIZE` | 20 | LFS pointers per upstream mirror batch. |
| `BATCH_OPERATION_CONCURRENCY` | 8 | Concurrent uploads or downloads per batch. |

## Storage (`storage`)

Set shared defaults for attachments, LFS, avatars, packages, Actions logs and artifacts.

| Setting | Default | Description |
| --- | --- | --- |
| `STORAGE_TYPE` | local | `local` for disk, `s3` for S3-compatible storage or `azureblob` for Azure Blob Storage. |

### S3 Storage Configuration (`storage.s3`)

`MINIO_*`, `STORAGE_TYPE = minio` and `[storage.minio]` are deprecated.

| Setting | Default | Description |
| --- | --- | --- |
| `SERVE_DIRECT` | false | Redirect downloads to authenticated S3 URLs. |
| `S3_ENDPOINT` | localhost:9000 | S3 endpoint. |
| `S3_ACCESS_KEY_ID` | _empty_ | Access key ID. |
| `S3_SECRET_ACCESS_KEY` | _empty_ | Secret access key. |
| `S3_IAM_ENDPOINT` | _empty_ | Override IAM endpoint discovery. |
| `S3_BUCKET` | gitea | Bucket name. |
| `S3_LOCATION` | us-east-1 | Bucket region. |
| `S3_USE_SSL` | false | Use TLS. |
| `S3_INSECURE_SKIP_VERIFY` | false | Skip TLS certificate verification. |
| `S3_CHECKSUM_ALGORITHM` | default | `default` for MinIO or AWS S3, `md5` for Cloudflare or Backblaze. |
| `S3_BUCKET_LOOKUP_TYPE` | auto | Automatic (`auto`), virtual hosts (`dns`) or paths (`path`). |

Set S3 as the default in `[storage]`.

```ini
[storage]
STORAGE_TYPE = s3
S3_ENDPOINT = localhost:9000
S3_ACCESS_KEY_ID =
S3_SECRET_ACCESS_KEY =
S3_IAM_ENDPOINT =
S3_BUCKET = gitea
S3_LOCATION = us-east-1
S3_USE_SSL = false
S3_INSECURE_SKIP_VERIFY = false
SERVE_DIRECT = true
S3_CHECKSUM_ALGORITHM = default
S3_BUCKET_LOOKUP_TYPE = auto
```

### Azure Blob Storage Configuration (`storage.azureblob`)

| Setting | Default | Description |
| --- | --- | --- |
| `SERVE_DIRECT` | false | Redirect downloads to authenticated Azure Blob URLs. |
| `AZURE_BLOB_ENDPOINT` | _empty_ | Endpoint, e.g. `https://accountname.blob.core.windows.net` or `http://127.0.0.1:10000/devstoreaccount1`. |
| `AZURE_BLOB_ACCOUNT_NAME` | _empty_ | Account name. |
| `AZURE_BLOB_ACCOUNT_KEY` | _empty_ | Account key. |
| `AZURE_BLOB_CONTAINER` | gitea | Container name. |
| `AZURE_BLOB_BASE_PATH` | _empty_ | Container prefix. In `[storage]`, Gitea adds each store's default path. |

### Overriding configurations

`[lfs]` and `[attachment]` override `[storage.<name>]`, which overrides `[storage]`.
Relative paths use the inherited `PATH` or `APP_DATA_PATH`.

| Storage           | Default base path  |
| ----------------- | ------------------ |
| attachments       | attachments/       |
| lfs               | lfs/               |
| avatars           | avatars/           |
| repo-avatars      | repo-avatars/      |
| packages          | packages/          |
| actions_log       | actions_log/       |
| actions_artifacts | actions_artifacts/ |

Override storage for Actions logs.

```ini
[storage.actions_log]
S3_BUCKET = gitea_actions_log
SERVE_DIRECT = true
S3_BASE_PATH = my_actions_log/
```

Use a separate store for LFS.

```ini
[lfs]
STORAGE_TYPE = my_s3

[storage.my_s3]
STORAGE_TYPE = s3
S3_ENDPOINT = localhost:9000
S3_ACCESS_KEY_ID =
S3_SECRET_ACCESS_KEY =
S3_IAM_ENDPOINT =
S3_BUCKET = gitea
S3_LOCATION = us-east-1
S3_USE_SSL = false
S3_INSECURE_SKIP_VERIFY = false
S3_CHECKSUM_ALGORITHM = default
S3_BUCKET_LOOKUP_TYPE = auto
```

## Proxy (`proxy`)

| Setting | Default | Description |
| --- | --- | --- |
| `PROXY_ENABLED` | false | Enable the global HTTP proxy. |
| `PROXY_URL` | _empty_ | `http://`, `https://` or `socks5://` URL. Empty uses `http_proxy` and `https_proxy`. |
| `PROXY_HOSTS` | _empty_ | Comma-separated host globs (`**` for all). |

Gitea checks proxied targets against the [`[egress]`](#egress-egress) policy, but the proxy must protect against DNS rebinding.

```ini
[proxy]
PROXY_ENABLED = true
PROXY_URL = socks5://127.0.0.1:1080
PROXY_HOSTS = *.github.com
```

## Actions (`actions`)

| Setting | Default | Description |
| --- | --- | --- |
| `ENABLED` | true | Enable Actions. |
| `DEFAULT_ACTIONS_URL` | github | Default host for actions, GitHub (`github`) or this instance (`self`). |
| `LOG_RETENTION_DAYS` | 365 | Days to keep logs (`0` keeps all). |
| `LOG_COMPRESSION` | zstd | Log compression, `zstd` or `none`. |
| `ARTIFACT_RETENTION_DAYS` | 90 | Days to keep new artifacts (`0` for no expiry). |
| `ARTIFACT_PREVIEW_MAX_SIZE` | 10485760 | Maximum bytes per previewable artifact (`0` disables previews, `-1` for unlimited). |
| `RUN_RETENTION_DAYS` | 400 | Days to keep completed runs and their data (`0` keeps all). |
| `ZOMBIE_TASK_TIMEOUT` | 10m | Stop tasks after this long without updates. |
| `ENDLESS_TASK_TIMEOUT` | 3h | Stop tasks after this long even with updates. |
| `ABANDONED_JOB_TIMEOUT` | 24h | Cancel jobs that wait this long for a runner. |
| `SKIP_WORKFLOW_STRINGS` | [skip ci], [ci skip], [no ci], [skip actions], [actions skip] | Skip workflows if a commit message or pull request title contains a listed string. |
| `WORKFLOW_DIRS` | .gitea/workflows, .github/workflows | Search the first existing directory in this comma-separated list. |
| `SCOPED_WORKFLOW_DIRS` | .gitea/scoped_workflows | Comma-separated [scoped workflow](../usage/actions/scoped-workflows.md) directories. Leave empty to disable scanning. |
| `MAX_RERUN_ATTEMPTS` | 50 | Maximum workflow attempts, including the first. |
| `MAX_CONCURRENT_TASK_PICKS` | 16 | Maximum runners picking up tasks concurrently per instance. |

`uses: actions/checkout@v4` resolves to `https://github.com/actions/checkout@v4` with `github` or `<ROOT_URL>/actions/checkout@v4` with `self`.
Mirror actions locally for `self`.

To override the host, use `uses: self:owner/repo@ref` or a full URL like `uses: https://gitea.com/actions/checkout@v4`.

### Actions Log Storage (`storage.actions_log`)

| Setting | Default | Description |
| --- | --- | --- |
| `STORAGE_TYPE` | local | `local`, `s3`, `azureblob` or a [storage](#storage-storage) section name. Empty inherits `[storage]`. |
| `S3_BASE_PATH` | actions_log/ | S3 bucket prefix for Actions logs. |

## Other (`other`)

| Setting | Default | Description |
| --- | --- | --- |
| `SHOW_FOOTER_VERSION` | true | Show Gitea and Go versions in the footer. |
| `SHOW_FOOTER_TEMPLATE_LOAD_TIME` | true | Show template rendering time in the footer. |
| `SHOW_FOOTER_POWERED_BY` | true | Show “Powered by” in the footer. |
| `ENABLE_SITEMAP` | true | Generate a sitemap. |
| `ENABLE_FEED` | true | Enable RSS and Atom feeds. |
