---
date: "2018-06-24:00:00+02:00"
aliases:
  - /en-us/api-usage
---

# API Usage

## Authentication

- Send a token in `Authorization: token ...` or `Authorization: Bearer ...`.
- For HTTP Basic, use your username and a token or password.
- For [HTTP signatures](#http-signatures), use an Ed25519 or RSA key.

Gitea disables the deprecated `token` and `access_token` query parameters by default (`[security] DISABLE_QUERY_AUTH_TOKEN=true`).

### Authorization header example

```sh
Authorization: token 65eaa9c8ef52460d22a93307fe0aee76289dc675
```

```sh
curl "http://localhost:4000/api/v1/repos/test1/test1/issues" \
    -H "accept: application/json" \
    -H "Authorization: token 65eaa9c8ef52460d22a93307fe0aee76289dc675" \
    -H "Content-Type: application/json" -d "{ \"body\": \"testing\", \"title\": \"test 20\"}" -i
```

### Two-factor authentication

If Gitea enforces two-factor authentication for HTTP Basic, use your registered method.

- With a security key or passkey, [use an access token](#web-interface) as your password.
- With a password and TOTP, send the six-digit code in `X-Gitea-OTP`.

```sh
$ curl -H "X-Gitea-OTP: 123456" --url https://yourusername:yourpassword@gitea.your.host/api/v1/users/yourusername/tokens
```

### HTTP signatures

1. Register your SSH public key or certificate principal. For certificates, the server must list the CA in `SSH_TRUSTED_USER_CA_KEYS`.
2. Sign with your private key using [draft-cavage-http-signatures](https://datatracker.ietf.org/doc/html/draft-cavage-http-signatures).
3. Send the signature in `Signature` and any SSH certificate in `x-ssh-certificate`.

## Personal access tokens

### Web interface

1. Open **Settings → Applications** at `https://gitea.your.host/user/settings/applications`.
2. Select **Manage Access Tokens → Generate New Token**.
3. Name the token and select permissions. You can limit access to public repositories and organizations.
4. Optionally select an **Expiration**. The token is valid until the end of that day in your time zone, or forever by default.
5. Select **Generate Token** and copy the token. Gitea shows it only once.

Expired tokens are rejected but stay in the list. **Regenerate** replaces the token value and can change the expiration. The old value stops working immediately.

### Token API

Use HTTP Basic with your password or a `write:user` token that covers the requested permissions.
`POST` a name and a nonempty `scopes` array to `/users/:name/tokens`.

```sh
$ curl -H "Content-Type: application/json" \
-d '{"name":"test_token","scopes":["read:issue", "write:misc", "read:notification", "read:organization", "read:package", "read:repository", "read:user"]}' \
-u 'username:password' "https://gitea.your.host/api/v1/users/username/tokens"
{"id":1,"name":"test_token","sha1":"9fcb1158165773dd010fca5f0cf7174316c3e37d","token_last_eight":"16c3e37d","scopes":["write:misc","read:notification",...],...}
```

Copy the token from `sha1` now. `GET` lists tokens with an empty `sha1`.

```sh
$ curl --url https://yourusername:password@gitea.your.host/api/v1/users/yourusername/tokens
[{"id":1,"name":"test","sha1":"","token_last_eight":"........",...},{"id":2,"name":"dev","sha1":"","token_last_eight":"........",...}]
```

Use `read:<permission>` or `write:<permission>` for each [scope](./oauth2-provider.md#scopes). Write access includes read access.

```sh
$ curl -H "Content-Type: application/json" -d '{"name":"test", "scopes":["write:package", "read:notification"]}' -u username:password https://gitea.your.host/api/v1/users/username/tokens
```

Use `"scopes":["all"]` for full access. Add `public-only` to limit access to public repositories and organizations.

Add `"expires_at":"2099-12-31T00:00:00Z"` to make the token expire. A token created with an expiring access token can't outlive it and inherits its expiration by default.

## OAuth2 Provider

Send [OAuth2 access tokens](./oauth2-provider.md) in `Authorization: Bearer ...`.

## Pagination

Set `page` to the page number and `limit` to the page size.
Look for the total in `x-total-count` and page links in `Link`.

```sh
curl -v "http://localhost/api/v1/repos/search?limit=1"
...
< link: <http://localhost/api/v1/repos/search?limit=1&page=2>; rel="next",<http://localhost/api/v1/repos/search?limit=1&page=5252>; rel="last"
...
< x-total-count: 5252
```

## API reference

Open `https://gitea.your.host/api/swagger` or [browse the API on Gitea.com](https://gitea.com/api/swagger).

- Swagger 2.0 at `https://gitea.your.host/swagger.v1.json`
- OpenAPI 3.0 at `https://gitea.your.host/openapi3.v1.json`

## Sudo

Site administrators can pass a username in the `sudo` query parameter or `Sudo` header to act as that user.

## SDKs

- [Official Go SDK](https://gitea.com/gitea/go-sdk) with HTTP signature support
- [Other SDKs](https://gitea.com/gitea/awesome-gitea#user-content-sdk)
