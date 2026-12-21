---
date: "2019-10-15T10:10:00+05:00"
aliases:
  - /en-us/email-setup
---

# Email setup

1. Configure [`[mailer]`](config-cheat-sheet.md#mailer-mailer) in `app.ini` for Sendmail or SMTP.
2. Restart Gitea.
3. Send a test email from **Site Administration → Configuration → Summary → Mailer Configuration**.

> **note**: For email notifications, set `ENABLE_NOTIFY_MAIL = true` in [`[service]`](config-cheat-sheet.md#service-service).

## Using Sendmail

> **note**: Use [SMTP](#using-smtp) with the official Gitea Docker image.

> **note**: For public sites, enable TLS on your mail server and add SPF, DMARC and DKIM records to DNS.
```ini title="app.ini"
[mailer]
ENABLED       = true
FROM          = gitea@mydomain.com
PROTOCOL      = sendmail
SENDMAIL_PATH = /usr/sbin/sendmail
SENDMAIL_ARGS = "--"
```

## Using SMTP

```ini title="app.ini"
[mailer]
ENABLED        = true
FROM           = gitea@mydomain.com
PROTOCOL       = smtps
SMTP_ADDR      = mail.mydomain.com
SMTP_PORT      = 465
USER           = gitea@mydomain.com
PASSWD         = `password`
```

> **warning**: `PLAIN` and `LOGIN` can expose `USER` and `PASSWD` over `smtp` or when `smtp+starttls` falls back to cleartext.

| `PROTOCOL` | Default port | Encryption |
| --- | --- | --- |
| `smtps` | 465 | TLS from the start |
| `smtp+starttls` | 587 | TLS if available, otherwise none |
| `smtp` | 25 | None |

If you omit `PROTOCOL`, Gitea infers it from `SMTP_PORT` and uses `smtps` for unlisted TCP ports.

### Gmail

Enable 2-Step Verification and set `PASSWD` to a Google [app password](https://support.google.com/accounts/answer/185833?hl=en).

```ini title="app.ini"
[mailer]
ENABLED        = true
SMTP_ADDR      = smtp.gmail.com
SMTP_PORT      = 465
FROM           = example.user@gmail.com
USER           = example.user@gmail.com
PASSWD         = `***`
PROTOCOL       = smtps
```

For `SMTP_PORT = 587`, use `PROTOCOL = smtp+starttls`.

### Proton Mail

[Direct SMTP submission](https://proton.me/support/smtp-submission) requires a paid plan and a custom domain address.

1. Open **Settings → All settings → IMAP/SMTP → SMTP tokens → Generate token**.
2. Name the token and select the address for `FROM` and `USER`.
3. Select **Generate** and enter your account password.
4. Copy the token to `PASSWD` before closing the dialog.

```ini title="app.ini"
[mailer]
ENABLED        = true
FROM           = example.user@customdomain.tld
PROTOCOL       = smtp+starttls
SMTP_ADDR      = smtp.protonmail.ch
SMTP_PORT      = 587
USER           = example.user@customdomain.tld
PASSWD         = `TOKEN`
```
