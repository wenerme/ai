---
date: "2026-12-24T00:00:00+00:00"
---

# Deploy keys

A deploy key gives access to one repository without a user account.

1. Open **Settings → Access Management → Deploy Keys**.
2. Select **Add SSH key**, or **Generate HTTP Token** for Git over HTTPS.
3. Optionally select an **Expiration** and **Enable Write Access**. By default, keys are valid forever and read-only.

Use an HTTP token as the password with any username. Gitea shows it only once.

Expired keys are rejected but stay in the list. **Regenerate** replaces an HTTP token and can change its expiration. The expiration of an SSH key can't be changed.

In the API, set `expires_at` when creating the key or token.
