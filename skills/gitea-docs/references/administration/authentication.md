---
date: "2016-12-01T16:00:00+02:00"
aliases:
  - /en-us/authentication
---

# Authentication

As an administrator, open **Site Administration > Identity & Access > Authentication Sources > Add Authentication Source**.

Tables show required fields in **bold**.

## LDAP (Lightweight Directory Access Protocol)

BindDN and simple auth share these settings.

| Field | Value |
| --- | --- |
| **Authentication Name** | Source name |
| **Host** | Comma-separated servers, e.g. `ldap1.mydomain.com, ldaps://ldap2.mydomain.com:636` |
| **Port** | Port for plain hostnames, usually `389` (LDAP) or `636` (LDAPS) |
| **Security Protocol** | `Unencrypted`, `LDAPS` or `StartTLS` |
| Skip TLS Verify | Skip TLS certificate checks |
| Admin Filter | Grant admin rights, e.g. `(objectClass=adminAccount)` or `(memberOf=CN=admin-group,OU=example,DC=example,DC=org)` in Active Directory |
| Restricted Filter | Restrict matching users, or use `*` for all non-admins |
| Username Attribute | Username attribute, e.g. `uid` or `sAMAccountName` (Active Directory). Leave blank to use the sign-in name |
| First Name Attribute | `givenName` |
| Surname Attribute | `sn` |
| **Email Attribute** | `mail` |
| Public SSH Key Attribute | SSH keys to sync, e.g. `sshPublicKey` (case-sensitive) |
| Public GPG Key Attribute | ASCII-armored GPG public keys to sync, e.g. `pgpKey`. Users can't delete them, and each must include an activated email address of the account |
| Avatar Attribute | `jpegPhoto` |
| SSH keys in LDAP are considered as verified | Mark new keys as verified for commit signatures |
| Skip local 2FA | Skip Gitea two-factor authentication |

Use `ldap://` with `Unencrypted` and `ldaps://` or `ldap+starttls://` with an encrypted protocol.

### LDAP via BindDN

| Field | Value |
| --- | --- |
| Bind DN | Search account, e.g. `cn=Search,dc=mydomain,dc=com`. Leave blank for anonymous search |
| Bind Password | Search account password |
| **User Search Base** | User base DN, e.g. `ou=Users,dc=mydomain,dc=com` |
| **User Filter** | Use `%[1]s` for the login name |
| Use Paged Search | Fetch users in batches of the specified size |
| Fetch Attributes in Bind DN Context | Read attributes as the search account |
| Enable User Synchronization | Sync users daily at midnight by default |
| Allow an empty search result to deactivate all users | Deactivate all users from this source on an empty search |

Repeat `%[1]s` to match multiple attributes.

- Match username or email with `(&(objectClass=posixAccount)(|(uid=%[1]s)(mail=%[1]s)))`.
- Match username, email or phone with `(&(objectClass=Person)(|(uid=%[1]s)(mail=%[1]s)(mobile=%[1]s)))`.
- Filter Active Directory users with `(&(objectCategory=Person)(memberOf=CN=user-group,OU=example,DC=example,DC=org)(sAMAccountName=%[1]s)(!(UserAccountControl:1.2.840.113556.1.4.803:=2)))`.

**User Search Base** and **User Filter** control sign-in and sync.
Gitea creates accounts for matching users with a populated **Username Attribute**.
By default, sync deactivates missing users unless the search returns none.
In [`cron.sync_external_users`](config-cheat-sheet.md#cron---sync-external-users-cronsync_external_users), change the schedule or set `UPDATE_EXISTING = false` to create accounts only.

### LDAP using simple auth

| Field | Value |
| --- | --- |
| **User DN** | Use `%s` for the login name, e.g. `cn=%s,ou=Users,dc=mydomain,dc=com` or `uid=%s,ou=Users,dc=mydomain,dc=com` |
| User Search Base | User base DN, e.g. `ou=Users,dc=mydomain,dc=com` |
| **User Filter** | Allow matching users to sign in. Use `%[1]s` for the login name |

- Match common name or email with `(&(objectClass=posixAccount)(|(cn=%[1]s)(mail=%[1]s)))`.
- Match user ID or email with `(&(objectClass=posixAccount)(|(uid=%[1]s)(mail=%[1]s)))`.

### Verify group membership in LDAP

Select **Enable LDAP groups**.

- Enter a **Group Search Base DN**, e.g. `ou=group,dc=mydomain,dc=com`.
- Set **Group Attribute Containing List Of Users** to the membership attribute, e.g. `memberUid` or `member`.
- Set **User Attribute Listed in Group** to `uid` if `member: bender` matches `uid: bender`, or `dn` for `member: uid=bender,ou=users,dc=planetexpress,dc=com`.
- Use **Verify group membership in LDAP** to limit sign-in to matching groups, e.g. `(|(cn=gitea_users)(cn=admins))`.
- In **Map LDAP groups to Organization teams**, map group DNs to existing teams.

  ```json
  {"cn=my-group,cn=groups,dc=example,dc=org": {"MyGiteaOrganization": ["MyGiteaTeam1", "MyGiteaTeam2"]}}
  ```

- To sync removals, select **Remove users from synchronized teams if user does not belong to corresponding LDAP group**.

## PAM (Pluggable Authentication Module)

Install `libpam` and the PAM development headers, then [build Gitea with the `pam` tag](../installation/from-source.md#build).
For Linux password authentication, the account running Gitea needs read access to `/etc/shadow`.

1. Add a **PAM** source and name it, e.g. `System Authentication`.
1. Set **PAM Service Name** to a filename in `/etc/pam.d/`, e.g. `common-session-noninteractive` on Debian.
1. Set **PAM Email Domain**.

Gitea creates accounts at first sign-in.
If PAM provides no email, Gitea combines the username and domain, e.g. `gituser@mail.com`.

**SSH keys bypass PAM. Disable the Gitea account when revoking access.**

## SMTP (Simple Mail Transfer Protocol)

| Field | Value |
| --- | --- |
| **Authentication Name** | Source name |
| **SMTP Authentication Type** | `PLAIN`, `LOGIN` or `CRAM-MD5` |
| **Host** | SMTP server, e.g. `smtp.mydomain.com` |
| **Port** | SMTP port, e.g. `587` |
| Allowed Domains | Allowed SMTP login domains, e.g. `gitea.com,mydomain.com,mydomain2.com` |
| Force SMTPS | Use SMTPS on ports other than `465` |
| Skip TLS Verify | Skip server certificate verification |
| HELO Hostname | EHLO or HELO hostname (default system hostname) |
| Disable HELO | Use `localhost` for EHLO or HELO |
| This Authentication Source is Activated | Enable sign-in through this source |

Gitea uses SMTPS on port `465`. Other ports use STARTTLS when available unless you force SMTPS.
Use TLS with `PLAIN`.
**Without TLS, `LOGIN` can send credentials in cleartext.**

## FreeIPA

1. Create `gitea.ldif` on the FreeIPA server. Replace `dc=example,dc=com` with your DN and set a strong password.

   ```sh
   dn: uid=gitea,cn=sysaccounts,cn=etc,dc=example,dc=com
   changetype: add
   objectclass: account
   objectclass: simplesecurityobject
   uid: gitea
   userPassword: secure password
   passwordExpirationTime: 20380119031407Z
   nsIdleTimeout: 0
   ```

1. Import the file with the Directory Manager password.

   ```sh
   ldapmodify -H ldap://localhost:389 -x -D \
   "cn=Directory Manager" -W -f gitea.ldif
   ```

1. Create the `gitea_users` group.

   ```sh
   ipa group-add --desc="Gitea Users" gitea_users
   ```

   For IPA credential errors, run `kinit admin`.

1. Add an [LDAP via BindDN](#ldap-via-binddn) source with the new bind account.

## SPNEGO with SSPI (Kerberos/NTLM, for Windows only)

SSPI requires Windows on both server and client.

1. Create a dedicated Active Directory account to run `gitea.exe`.
1. As a privileged domain user, register the HTTP service principal name with the server's fully qualified domain name and the new account.

   ```sh
   setspn -A HTTP/host.domain.local domain\user
   ```

1. Sign in to the server with that account.
1. Set `ROOT_URL` under `[server]` in `custom/conf/app.ini` to the same hostname, e.g. `http://host.domain.local:3000/`.
1. Run `gitea.exe web` and add an **SPNEGO with SSPI** source.
1. Sign in to another computer in the domain.
1. For Chrome or Edge, add the Gitea URL under **Internet Options > Security > Local intranet > Sites**.
1. Open Gitea and select **Sign In > SSPI**.

## Reverse Proxy

In `app.ini`, enable header authentication for the web interface, Git over HTTP, Git LFS and the package registry.

```ini
[service]
ENABLE_REVERSE_PROXY_AUTHENTICATION = true
```

> **warning**: Allow access only through your authenticating proxy. Have it set or strip these headers on every request. Gitea trusts them regardless of `REVERSE_PROXY_TRUSTED_PROXIES`.

You can also set these options under `[service]`.

- `ENABLE_REVERSE_PROXY_AUTO_REGISTRATION=true` creates missing accounts.
- `ENABLE_REVERSE_PROXY_EMAIL=true` sets new users' email and identifies existing users by email when the username header is missing.
- `ENABLE_REVERSE_PROXY_FULL_NAME=true` sets new users' full names.

| Account field | Default header | Rename under `[security]` |
| --- | --- | --- |
| Username | `X-WEBAUTH-USER` | `REVERSE_PROXY_AUTHENTICATION_USER` |
| Email | `X-WEBAUTH-EMAIL` | `REVERSE_PROXY_AUTHENTICATION_EMAIL` |
| Full name | `X-WEBAUTH-FULLNAME` | `REVERSE_PROXY_AUTHENTICATION_FULL_NAME` |

Enable header authentication for the REST API (`/api/v1`) separately.

```ini
[service]
ENABLE_REVERSE_PROXY_AUTHENTICATION_API = true
```

> **note**: Your proxy must provide CSRF protection for API header authentication.

## OAuth2 and OpenID Connect

1. Add an **OAuth2** source or run `gitea admin auth add-oauth`.
1. Register the redirect URI `{ROOT_URL}/user/oauth2/{Authentication Name}/callback` with the provider, e.g. `https://gitea.example.com/user/oauth2/keycloak/callback`.

| Field | Value |
| --- | --- |
| **Authentication Name** | Source name in the redirect URI |
| **OAuth2 Provider** | OpenID Connect or another supported provider |
| **Client ID (Key)** and **Client Secret** | Application credentials from the provider |
| OpenID Connect Auto Discovery URL | Required for OpenID Connect and AWS Cognito, e.g. `https://provider.example.com/.well-known/openid-configuration` |
| Additional Scopes | Scopes to request |
| Full Name Claim Name | Claim for the user's full name |
| SSH Public Key Claim Name | SSH key claim for OpenID Connect or AWS Cognito |
| External ID Claim Name | OpenID Connect or AWS Cognito account ID (`sub` by default, `oid` for Azure AD v2 migrations) |
| Use Custom URLs Instead of Default URLs | Self-hosted GitHub, GitLab, Gitea, Nextcloud or Mastodon URLs, or an Azure AD v2 tenant |
| Skip local 2FA | Skip Gitea two-factor authentication |
| Required Claim Name and Required Claim Value | Require a claim for sign-in, optionally with an exact value |
| Claim name providing group names | Group claim for role and team mappings |
| Group Claim value for administrator users | Admin group |
| Group Claim value for restricted users | Restricted group |
| Map claimed groups to Organization teams | Team memberships by group |
| Icon URL | Sign-in button image |

OpenID Connect always requests `openid`. Set `OPENID_CONNECT_SCOPES` under `[oauth2_client]` to override **Additional Scopes**.
To preserve Azure AD v2 links, switch the existing source to OpenID Connect and request `profile` for `oid`.

Configure first sign-in under [OAuth2 Client](config-cheat-sheet.md#oauth2-client-oauth2_client).

```ini title="app.ini"
[oauth2_client]
; create an account for a user who logs in for the first time
ENABLE_AUTO_REGISTRATION = true
; where the username of a new account comes from
USERNAME = nickname
; what to do when the username or email is already taken
ACCOUNT_LINKING = login
```

See [Gitea as an OAuth2 provider](../development/oauth2-provider.md) for sign-in through Gitea.
