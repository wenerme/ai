---
date: "2023-08-22T14:21:00+08:00"
aliases:
  - /multi-factor-authentication
---

# Multi-factor Authentication (MFA)

Under **Settings → Security**, set up time-based one-time passwords (TOTP) or a FIDO security key (WebAuthn).

## Git and API access

Use SSH for Git. For HTTP(S), generate an access token under **Settings → Applications** and use it as your password.

For [API requests](../../development/api-usage.md#two-factor-authentication) with a password and local MFA, send your TOTP code in `X-Gitea-OTP`. If you registered a security key, use an access token.

> **warning**: Keep access tokens private. They bypass MFA.
