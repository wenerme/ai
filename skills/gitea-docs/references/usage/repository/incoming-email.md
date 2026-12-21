---
date: "2022-12-01T00:00:00+00:00"
aliases:
  - /en-us/incoming-email
  - /incoming-email
---

# Incoming Email

Use an IMAP mailbox with [sub-addressing](https://en.wikipedia.org/wiki/Email_address#Sub-addressing) or catch-all delivery.
Choose a dedicated subdomain such as `incoming.example.com`.

1. Enable incoming email and configure IMAP under [`[email.incoming]`](../../administration/config-cheat-sheet.md#incoming-email-emailincoming) in `app.ini`.
2. In `REPLY_TO_ADDRESS`, put `%{token}` exactly once before `@`, as in `incoming+%{token}@example.com`.

For a catch-all mailbox, you can also use `incoming_%{token}@example.com` or `%{token}@example.com`.
