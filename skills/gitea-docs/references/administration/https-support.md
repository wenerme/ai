---
date: "2018-06-02T11:00:00+02:00"
aliases:
  - /en-us/https-setup
---

# HTTPS Setup

## Using the built-in server

1. Get a TLS certificate and private key. For a self-signed test certificate, run `gitea cert --host [HOST]`.
2. In `cert.pem`, put the server certificate first, then the intermediates in order.
3. In [`app.ini`](./config-cheat-sheet.md#server-server), use absolute paths or paths relative to `GITEA_CUSTOM`.

   ```ini
   [server]
   PROTOCOL  = https
   ROOT_URL  = https://git.example.com:3000/
   HTTP_PORT = 3000
   CERT_FILE = cert.pem
   KEY_FILE  = key.pem
   ```

### Setting up HTTP redirection

Enable a port for HTTP redirects. In Docker, publish it in `docker-compose.yml`.

```ini
[server]
REDIRECT_OTHER_PORT = true
PORT_TO_REDIRECT = 3080
```

## Using ACME (Default: Let's Encrypt)

[ACME](https://tools.ietf.org/html/rfc8555) requests and renews certificates automatically.

1. Set `ROOT_URL` to your public HTTPS URL, including any nonstandard port.
2. Forward port 80 to the [HTTP redirect port](#setting-up-http-redirection) for `HTTP-01` or port 443 to `HTTP_PORT` for `TLS-ALPN-01`.
3. Accept your provider's terms and configure ACME in `app.ini`. See [Let's Encrypt's terms](https://letsencrypt.org/repository/).

```ini
[server]
PROTOCOL=https
ROOT_URL=https://git.example.com/
ENABLE_ACME=true
ACME_ACCEPTTOS=true
ACME_DIRECTORY=https
ACME_EMAIL=email@example.com
```

For a [smallstep CA](https://smallstep.com/docs/tutorials/acme-protocol-acme-clients/), set `ACME_URL`.

```ini
[server]
PROTOCOL=https
ROOT_URL=https://git.example.com/
ENABLE_ACME=true
ACME_ACCEPTTOS=true
ACME_URL=https://ca.example.com/acme/acme/directory
;ACME_CA_ROOT=/path/to/root_ca.crt
ACME_DIRECTORY=https
ACME_EMAIL=email@example.com
```

> **warning**: Persist `ACME_DIRECTORY` to keep your account key and certificates when recreating containers.
For the standard Docker image, use the `/data` volume.

```ini title="app.ini"
[server]
ACME_DIRECTORY=/data/gitea/https
```

For the rootless image, persist `/var/lib/gitea`.

## Using a reverse proxy

[Configure your reverse proxy](./reverse-proxies.md), then enable HTTPS in [Nginx](https://nginx.org/en/docs/http/configuring_https_servers.html), [Apache](https://httpd.apache.org/docs/2.4/ssl/ssl_howto.html) or [Caddy](https://caddyserver.com/docs/automatic-https).

> **note**: Proxy over HTTP only on the same host or a private network. Otherwise, [enable HTTPS in Gitea](#using-the-built-in-server) and proxy over HTTPS.
