---
date: "2023-06-01T08:40:00+08:00"
aliases:
  - /en-us/oauth2-provider
---

# OAuth2 Provider

## Configuration

1. Open **Settings → Applications** for your account (`/user/settings/applications`) or an organization you administer. Site administrators can register instance-wide apps at `/-/admin/applications`.
2. Enter a name and redirect URIs. Select **Confidential Client** if the app can keep a secret.

   [Register an OAuth2 application]

3. Register the app and copy the client ID. For confidential clients, copy the secret immediately. If you lose it, select **Regenerate Secret**.

   [Client ID and secret]

4. Configure the app with these credentials.

   [OAuth2 settings in MinIO]

5. Sign in with Gitea, review the scopes and authorize the app.

   [Sign in to MinIO]

   [Authorize MinIO in Gitea]

> **Note**
>
> Apps request scopes at sign-in. Administrators can't limit them at registration.

## Granular scopes

Request [API scopes](#scopes) without `all` to limit access.
Requesting only OpenID Connect (OIDC) scopes (`openid`, `email`, `profile`, `groups`) grants full API access.

For single sign-on without API access, request `openid public-only`.
Add `email`, `profile` or `groups` to include those claims in the ID token.
UserInfo requires `read:user`.

> **Note**
>
> Unknown scopes alone or with only OIDC scopes grant no API access.

## Endpoints

| Endpoint | URL |
| --- | --- |
| OpenID Connect discovery | `/.well-known/openid-configuration` |
| Issuer discovery | `/.well-known/webfinger` |
| Authorization | `/login/oauth/authorize` |
| Access token | `/login/oauth/access_token` |
| Device authorization | `/login/oauth/device_authorization` |
| Device verification page | `/login/oauth/device` |
| Token introspection | `/login/oauth/introspect` |
| OpenID Connect UserInfo | `/login/oauth/userinfo` |
| JSON Web Key Set | `/login/oauth/keys` |

## Supported grants

- [Authorization Code Grant](https://tools.ietf.org/html/rfc6749#section-1.3.1) with [Proof Key for Code Exchange (PKCE)](https://tools.ietf.org/html/rfc7636) and [OpenID Connect](https://openid.net/specs/openid-connect-core-1_0.html#CodeFlowAuth).
- [Device Authorization Grant](https://datatracker.ietf.org/doc/html/rfc8628) for public clients without a browser. Enable it in the app settings. To disable it instance-wide, set `ENABLE_DEVICE_FLOW=false` under `[oauth2]` in `app.ini`.

## Scopes

`read` allows `GET`. `write` also allows `POST`, `PUT`, `PATCH` and `DELETE`.

| Name | Description |
| --- | --- |
| **(no scope)** | The API requires a scope to create a personal access token |
| `all` | Read and write all routes below |
| `public-only` | Restrict other scopes to public repositories and organizations |
| **activitypub** | Reserved |
| `read:activitypub` | Reserved |
| `write:activitypub` | Reserved |
| **admin** | `/admin/*` (site administrators only) |
| `read:admin` | View cron jobs and registered email addresses |
| `write:admin` | Run cron jobs and manage user accounts |
| **commitstatus** | `/repos/{owner}/{repo}/statuses/{sha}` and `/repos/{owner}/{repo}/commits/{ref}/status(es)` |
| `read:commitstatus` | View commit statuses (included in `read:repository`) |
| `write:commitstatus` | Report commit statuses (included in `write:repository`) |
| **issue** | `issues/*`, `labels/*`, `milestones/*` and `projects/*` |
| `read:issue` | View issues, comments, attachments and milestones |
| `write:issue` | Manage issues, comments, attachments and milestones |
| **misc** | Reserved |
| `read:misc` | Reserved |
| `write:misc` | Reserved |
| **notification** | `notifications/*` |
| `read:notification` | View subscriptions and notifications |
| `write:notification` | Mark notifications as read |
| **organization** | `orgs/*` and `teams/*` |
| `read:organization` | List organizations, teams and members |
| `write:organization` | Manage teams and organization settings |
| **package** | `/packages/*` |
| `read:package` | List and download packages |
| `write:package` | Publish, delete and link packages |
| **repository** | `/repos/*` except `issue` and `notification` |
| `read:repository` | View files, releases and collaborators |
| `write:repository` | Update files, create pull requests and manage collaborators |
| **user** | `/user/*` and `/users/*` |
| `read:user` | View subscriptions and user settings |
| `write:user` | Manage subscriptions, followed users and settings |

## Pre-configured applications

Set `DEFAULT_APPLICATIONS` under `[oauth2]` in `app.ini` to choose which apps Gitea creates.

| Application | Description | Client ID |
| ----------- | ----------- | --------- |
| [git-credential-oauth](https://github.com/hickford/git-credential-oauth) | Git credential helper | `a4792ccc-144e-407e-86c9-5e7d8d9c3269` |
| [Git Credential Manager](https://github.com/git-ecosystem/git-credential-manager) | Git credential helper | `e90ee53c-94e2-48ac-9358-a874fb9e0662` |
| [Gitea CLI](https://gitea.com/gitea/cli) | Command-line client | `d57cb8c4-630c-4168-8324-ec79935e18d4` |
| Gitea App | Mobile app | `b757811a-05c8-4c76-8d74-a5ee3d2073f2` |
| [gitea-vscode](https://gitea.com/gitea/gitea-vscode) | VS Code extension | `75a9ec3e-42b5-40cb-9144-9ea96ecd56a6` |

Gitea enables device authorization for git-credential-oauth, Git Credential Manager and Gitea CLI.

## Client types

[Public clients](https://datatracker.ietf.org/doc/html/rfc6749#section-2.1) must use PKCE for the authorization code flow.
For loopback redirects, use `http://127.0.0.1/` with any port. [Avoid `localhost`](https://datatracker.ietf.org/doc/html/rfc8252#section-8.3).

## Examples

When you request an authorization code without `scope`, **new grants get full API access**. Existing grants keep their scopes.

Send a random `state` to prevent CSRF. Gitea returns it with `code` after approval.
Use the same `redirect_uri` in both requests.
Send the token request as `application/json` or `application/x-www-form-urlencoded`.

### Confidential client

> **note**: This example omits PKCE.

1. Redirect the user to Gitea.

   ```curl
   https://[YOUR-GITEA-URL]/login/oauth/authorize?client_id=CLIENT_ID&redirect_uri=REDIRECT_URI&response_type=code&state=STATE
   ```

   [Authorization page]

   ```curl
   REDIRECT_URI?code=RETURNED_CODE&state=STATE
   ```

2. Exchange the code with your client secret.

   ```curl
   POST https://[YOUR-GITEA-URL]/login/oauth/access_token
   ```

   ```json
   {
     "client_id": "YOUR_CLIENT_ID",
     "client_secret": "YOUR_CLIENT_SECRET",
     "code": "RETURNED_CODE",
     "grant_type": "authorization_code",
     "redirect_uri": "REDIRECT_URI"
   }
   ```

### Public client (PKCE)

1. Generate a random `code_verifier` for each request. Use 43 to 128 letters, digits or characters from `-._~`.
2. Set `code_challenge_method` to `S256`. For `code_challenge`, encode the SHA-256 hash of `code_verifier` with URL-safe Base64.
3. Redirect the user to Gitea.

   ```curl
   https://[YOUR-GITEA-URL]/login/oauth/authorize?client_id=CLIENT_ID&redirect_uri=REDIRECT_URI&response_type=code&code_challenge_method=CODE_CHALLENGE_METHOD&code_challenge=CODE_CHALLENGE&state=STATE
   ```

   [Authorization page]

   ```curl
   REDIRECT_URI?code=RETURNED_CODE&state=STATE
   ```

4. Exchange the code with the original `code_verifier`.

   ```curl
   POST https://[YOUR-GITEA-URL]/login/oauth/access_token
   ```

   ```json
   {
     "client_id": "YOUR_CLIENT_ID",
     "code": "RETURNED_CODE",
     "grant_type": "authorization_code",
     "redirect_uri": "REDIRECT_URI",
     "code_verifier": "CODE_VERIFIER"
   }
   ```

### Token response

```json
{
  "access_token": "ACCESS_TOKEN",
  "token_type": "bearer",
  "expires_in": 3600,
  "refresh_token": "REFRESH_TOKEN"
}
```

Use `access_token` for [API requests](./api-usage.md#oauth2-provider).

### Device authorization

1. Request a device code for a public client with device authorization enabled. Omitting `scope` grants full API access.

   ```curl
   POST https://[YOUR-GITEA-URL]/login/oauth/device_authorization
   ```

   ```json
   {
     "client_id": "YOUR_CLIENT_ID",
     "scope": "read:repository"
   }
   ```

   **Response**

   ```json
   {
     "device_code": "RETURNED_DEVICE_CODE",
     "user_code": "ABCD-EFGH",
     "verification_uri": "https://[YOUR-GITEA-URL]/login/oauth/device",
     "verification_uri_complete": "https://[YOUR-GITEA-URL]/login/oauth/device?user_code=ABCD-EFGH",
     "expires_in": 600,
     "interval": 5
   }
   ```

2. Show `verification_uri` and `user_code` so the user can sign in and approve the request.
3. Poll the token endpoint every `interval` seconds.

   ```curl
   POST https://[YOUR-GITEA-URL]/login/oauth/access_token
   ```

   ```json
   {
     "client_id": "YOUR_CLIENT_ID",
     "device_code": "RETURNED_DEVICE_CODE",
     "grant_type": "urn:ietf:params:oauth:grant-type:device_code"
   }
   ```

   - On `authorization_pending`, keep polling.
   - On `slow_down`, add 5 seconds to the interval.
   - On `access_denied` or `expired_token`, stop polling.
   - On approval, use `access_token` and `refresh_token`.
