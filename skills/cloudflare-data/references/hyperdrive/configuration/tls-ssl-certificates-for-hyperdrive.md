---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Configure SSL/TLS server and client certificates for secure Hyperdrive database connections.
title: SSL/TLS certificates
image: https://developers.cloudflare.com/hyperdrive/configuration/tls-ssl-certificates-for-hyperdrive/og.png?v=2dd59bd7c8ee13a1
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/hyperdrive/llms.txt
> Use this file to discover all available pages before exploring further.

# SSL/TLS certificates

Hyperdrive provides additional ways to secure connectivity to your database. Hyperdrive supports:

1. **Server certificates** for TLS (SSL) modes such as `verify-ca`/ `VERIFY_CA` and `verify-full`/ `VERIFY_IDENTITY` for increased security. When configured, Hyperdrive will verify that the certificates have been signed by the expected certificate authority (CA) to avoid man-in-the-middle attacks.
2. **Client certificates** for Hyperdrive to authenticate itself to your database with credentials beyond username/password. To properly use client certificates, your database must be configured to verify the client certificates provided by a client, such as Hyperdrive, to allow access to the database.

Hyperdrive can be configured to use only server certificates, only client certificates, or both depending on your security requirements and database configurations.

## Server certificates (TLS/SSL modes)

Hyperdrive supports common encryption TLS/SSL modes to connect to your database. The mode names differ between PostgreSQL and MySQL:

| PostgreSQL | MySQL | Description |
| --- | --- | --- |
| `require` (default) | `REQUIRED` (default) | TLS is required for encrypted connectivity and server certificates are validated (based on WebPKI). |
| `verify-ca` | `VERIFY_CA` | Hyperdrive will verify that the database server is trustworthy by verifying that the certificates of the server have been signed by the expected root certificate authority or intermediate certificate authority. |
| `verify-full` | `VERIFY_IDENTITY` | In addition to `verify-ca`/`VERIFY_CA` checks, Hyperdrive requires the database hostname to match a Subject Alternative Name (SAN) or Common Name (CN) on the certificate. |

By default, all Hyperdrive configurations are encrypted with SSL/TLS (`require`/`REQUIRED`). This requires your database to be configured to accept encrypted connections (with SSL/TLS).

You can configure Hyperdrive to use `verify-ca`/`VERIFY_CA` and `verify-full`/`VERIFY_IDENTITY` for a more stringent security configuration, which provide additional verification checks of the server's certificates. This helps guard against man-in-the-middle attacks.

To configure Hyperdrive to verify the certificates of the server, you must provide Hyperdrive with the certificate of the root certificate authority (CA) or an intermediate certificate which has been used to sign the certificate of your database.

### Step 1: Upload the root certificate authority (CA) certificate

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Upload your root certificate authority (CA) certificate with `cf`. Pass the PEM file contents to `--certificates`:

```sh
cf ssl mtls-certificates create \
  --ca \
  --certificates="$(cat '<PATH_TO_CA_PEM_FILE>.pem')" \
  --name <CUSTOM_NAME_FOR_CA_CERT>
```

Copy the certificate `id` from the JSON response.

Wrangler

Upload your root certificate authority (CA) certificate with Wrangler:

```sh
# requires Wrangler 4.9.0 or greater
npx wrangler cert upload certificate-authority --ca-cert <PATH_TO_CA_PEM_FILE>.pem --name <CUSTOM_NAME_FOR_CA_CERT>
```

```txt
Uploading CA Certificate tmp-cert...
Success! Uploaded CA Certificate <CUSTOM_NAME_FOR_CA_CERT>
ID: <YOUR_ID_FOR_THE_CA_CERTIFICATE>
```

Note

You must use the CA certificate bundle that is for your specific region. You cannot use a CA certificate bundle that contains more than one CA certificate, such as a global bundle of CA certificates containing each region's certificate.

### Step 2: Enable the CA certificate for Hyperdrive

After you upload a certificate, enable it for Hyperdrive. Enabling a certificate starts deploying it to the Cloudflare network so your Hyperdrive configurations can reference it. You must enable each CA certificate and client certificate before you use it in a Hyperdrive configuration.

Run the following [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) command, replacing `<CERTIFICATE_ID>` with the ID returned when you uploaded the certificate. Wrangler does not have a command for this step. If you use Wrangler and do not have `cf` installed, run the command with `npx cf` instead.

```sh
cf hyperdrive mtls bind \
  --mtls-certificate-id <CERTIFICATE_ID> \
  --enabled
```

The response includes a `binding_status` of `pending_deployment` while the certificate deploys to the Cloudflare network.

If you authenticate with an API token, the token requires the **Hyperdrive Write** and **Account SSL and Certificates Read** permissions. To call the API directly, refer to [Bind mTLS Certificate](https://developers.cloudflare.com/api/hyperdrive/mtls/methods/bind/).

To disable a certificate later, run the same command with `--enabled=false`. You cannot disable a certificate while a Hyperdrive configuration references it. Remove the certificate from those configurations first. You must disable a certificate before you can delete it, even after you delete the Hyperdrive configurations that used it. Refer to [Delete a certificate](https://developers.cloudflare.com/hyperdrive/configuration/tls-ssl-certificates-for-hyperdrive/#delete-a-certificate).

### Step 3: Create your Hyperdrive configuration using the CA certificate and the SSL mode

Once your CA certificate has been created, you can create a Hyperdrive configuration with the newly created certificates using either the dashboard or the CLI. You must also specify the SSL mode to use (`verify-ca`/`verify-full` for PostgreSQL or `VERIFY_CA`/`VERIFY_IDENTITY` for MySQL).

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Create a Hyperdrive configuration with the CA certificate and SSL mode using `cf`:

```sh
# PostgreSQL with verify-full
cf hyperdrive create \
  --name <NAME_OF_HYPERDRIVE_CONFIG> \
  --origin-scheme postgres \
  --origin-host <HOSTNAME_OR_IP_ADDRESS> \
  --origin-port 5432 \
  --origin-database <DATABASE_NAME> \
  --origin-user <USERNAME> \
  --origin-password <PASSWORD> \
  --mtls-ca-certificate-id <YOUR_CA_CERT_ID> \
  --mtls-sslmode verify-full

# MySQL with VERIFY_IDENTITY
cf hyperdrive create \
  --name <NAME_OF_HYPERDRIVE_CONFIG> \
  --origin-scheme mysql \
  --origin-host <HOSTNAME_OR_IP_ADDRESS> \
  --origin-port 3306 \
  --origin-database <DATABASE_NAME> \
  --origin-user <USERNAME> \
  --origin-password <PASSWORD> \
  --mtls-ca-certificate-id <YOUR_CA_CERT_ID> \
  --mtls-sslmode VERIFY_IDENTITY
```

Wrangler

Create a Hyperdrive configuration with the CA certificate and SSL mode using Wrangler:

```sh
# PostgreSQL with verify-full
npx wrangler hyperdrive create <NAME_OF_HYPERDRIVE_CONFIG> --connection-string="postgres://user:password@HOSTNAME_OR_IP_ADDRESS:PORT/database_name" --ca-certificate-id <YOUR_CA_CERT_ID> --sslmode verify-full

# MySQL with VERIFY_IDENTITY
npx wrangler hyperdrive create <NAME_OF_HYPERDRIVE_CONFIG> --connection-string="mysql://user:password@HOSTNAME_OR_IP_ADDRESS:PORT/database_name" --ca-certificate-id <YOUR_CA_CERT_ID> --sslmode VERIFY_IDENTITY
```

From the dashboard, follow these steps to create a Hyperdrive configuration with server certificates:

1. In the Cloudflare dashboard, go to the **Hyperdrive** page. [Go to **Hyperdrive** ↗](https://dash.cloudflare.com/?to=/:account/workers/hyperdrive)
2. Select **Create configuration**.
3. Select **Server certificates**.
4. Specify a SSL mode of **Verify CA** or **Verify full**.
5. Select the SSL certificate of the certificate authority (CA) of your database that you have previously uploaded.

When creating the Hyperdrive configuration, Hyperdrive will attempt to connect to the database with the provided credentials. If the command provides successful results, you have properly configured your Hyperdrive configuration to verify the certificates provided by your database server.

Note

Hyperdrive will attempt to connect to your database with the provided credentials to verify they are correct before creating a configuration. If you encounter an error when attempting to connect, refer to Hyperdrive's [troubleshooting documentation](https://developers.cloudflare.com/hyperdrive/observability/troubleshooting/) to debug possible causes.

## Client certificates

Your database can be configured to verify a certificate provided by the client (in this case, Hyperdrive). This serves as an additional factor to authenticate clients (in addition to the username and password). Refer to the [PostgreSQL ↗︎](https://www.postgresql.org/docs/current/libpq-ssl.html#LIBPQ-SSL-CLIENTCERT) or [MySQL ↗︎](https://dev.mysql.com/doc/refman/8.0/en/using-encrypted-connections.html) documentation for more details.

For the database server to be able to verify the client certificates, Hyperdrive must be configured to provide a certificate file (`client-cert.pem`) and a private key with which the certificate was generated (`client-key.pem`).

### Step 1: Upload your client certificates (mTLS certificates)

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Upload your client certificate and private key using `cf`. Pass the PEM file contents to `--certificates` and `--private-key`:

```sh
cf ssl mtls-certificates create \
  --ca=false \
  --certificates="$(cat client-cert.pem)" \
  --private-key="$(cat client-key.pem)" \
  --name <CUSTOM_NAME_FOR_CLIENT_CERTIFICATE>
```

Copy the certificate `id` from the JSON response.

Wrangler

Upload your client certificates using Wrangler:

```sh
# requires Wrangler 4.9.0 or greater
npx wrangler cert upload mtls-certificate --cert client-cert.pem --key client-key.pem --name <CUSTOM_NAME_FOR_CLIENT_CERTIFICATE>
```

```txt
Uploading client certificate <CUSTOM_NAME_FOR_CLIENT_CERTIFICATE>...
Success! Uploaded client certificate <CUSTOM_NAME_FOR_CLIENT_CERTIFICATE>
ID: <YOUR_ID_FOR_THE_CLIENT_CERTIFICATE_PAIR>
```

### Step 2: Enable the client certificate for Hyperdrive

After you upload a certificate, enable it for Hyperdrive. Enabling a certificate starts deploying it to the Cloudflare network so your Hyperdrive configurations can reference it. You must enable each CA certificate and client certificate before you use it in a Hyperdrive configuration.

Run the following [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/) command, replacing `<CERTIFICATE_ID>` with the ID returned when you uploaded the certificate. Wrangler does not have a command for this step. If you use Wrangler and do not have `cf` installed, run the command with `npx cf` instead.

```sh
cf hyperdrive mtls bind \
  --mtls-certificate-id <CERTIFICATE_ID> \
  --enabled
```

The response includes a `binding_status` of `pending_deployment` while the certificate deploys to the Cloudflare network.

If you authenticate with an API token, the token requires the **Hyperdrive Write** and **Account SSL and Certificates Read** permissions. To call the API directly, refer to [Bind mTLS Certificate](https://developers.cloudflare.com/api/hyperdrive/mtls/methods/bind/).

To disable a certificate later, run the same command with `--enabled=false`. You cannot disable a certificate while a Hyperdrive configuration references it. Remove the certificate from those configurations first. You must disable a certificate before you can delete it, even after you delete the Hyperdrive configurations that used it. Refer to [Delete a certificate](https://developers.cloudflare.com/hyperdrive/configuration/tls-ssl-certificates-for-hyperdrive/#delete-a-certificate).

### Step 3: Create a Hyperdrive configuration

You can now create a Hyperdrive configuration using the newly created client certificate bundle using the dashboard or the CLI.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

Create a Hyperdrive configuration with the client certificate pair using `cf`:

```sh
# PostgreSQL
cf hyperdrive create \
  --name <NAME_OF_HYPERDRIVE_CONFIG> \
  --origin-scheme postgres \
  --origin-host <HOSTNAME_OR_IP_ADDRESS> \
  --origin-port 5432 \
  --origin-database <DATABASE_NAME> \
  --origin-user <USERNAME> \
  --origin-password <PASSWORD> \
  --mtls-certificate-id <YOUR_CLIENT_CERT_PAIR_ID>

# MySQL
cf hyperdrive create \
  --name <NAME_OF_HYPERDRIVE_CONFIG> \
  --origin-scheme mysql \
  --origin-host <HOSTNAME_OR_IP_ADDRESS> \
  --origin-port 3306 \
  --origin-database <DATABASE_NAME> \
  --origin-user <USERNAME> \
  --origin-password <PASSWORD> \
  --mtls-certificate-id <YOUR_CLIENT_CERT_PAIR_ID>
```

Wrangler

Create a Hyperdrive configuration with the client certificate pair using Wrangler:

```sh
# PostgreSQL
npx wrangler hyperdrive create <NAME_OF_HYPERDRIVE_CONFIG> --connection-string="postgres://user:password@HOSTNAME_OR_IP_ADDRESS:PORT/database_name" --mtls-certificate-id <YOUR_CLIENT_CERT_PAIR_ID>

# MySQL
npx wrangler hyperdrive create <NAME_OF_HYPERDRIVE_CONFIG> --connection-string="mysql://user:password@HOSTNAME_OR_IP_ADDRESS:PORT/database_name" --mtls-certificate-id <YOUR_CLIENT_CERT_PAIR_ID>
```

From the dashboard, follow these steps to create a Hyperdrive configuration with client certificates:

1. In the Cloudflare dashboard, go to the **Hyperdrive** page. [Go to **Hyperdrive** ↗](https://dash.cloudflare.com/?to=/:account/workers/hyperdrive)
2. Select **Create configuration**.
3. Select **Client certificates**.
4. Select the SSL client certificate and private key pair for Hyperdrive to use during the connection setup with your database server.

When Hyperdrive connects to your database, it will provide a client certificate signed with the private key to the database server. This allows the database server to confirm that the client, in this case Hyperdrive, has both the private key and the client certificate. By using client certificates, you can add an additional authentication layer for your database to ensure that only Hyperdrive can connect to it.

Note

Hyperdrive will attempt to connect to your database with the provided credentials to verify they are correct before creating a configuration. If you encounter an error when attempting to connect, refer to Hyperdrive's [troubleshooting documentation](https://developers.cloudflare.com/hyperdrive/observability/troubleshooting/) to debug possible causes.

## Delete a certificate

To delete a CA certificate or client certificate, first disable it for Hyperdrive. If you try to delete a certificate that is still enabled for Hyperdrive, the request fails with error `1476` (`Certificate cannot be deleted while in use`). Deleting the Hyperdrive configuration that used the certificate does not disable it.

1. Remove the certificate from every Hyperdrive configuration that references it, or delete those configurations.
2. Disable the certificate for Hyperdrive. Use `cf`:

   ```sh
   cf hyperdrive mtls bind \
     --mtls-certificate-id <CERTIFICATE_ID> \
     --enabled=false
   ```

   Or call the [Bind mTLS Certificate](https://developers.cloudflare.com/api/hyperdrive/mtls/methods/bind/) API endpoint with `enabled` set to `false`:

   ```sh
   curl "https://api.cloudflare.com/client/v4/accounts/<ACCOUNT_ID>/hyperdrive/mtls/bind" \
     --request POST \
     --header "Authorization: Bearer <API_TOKEN>" \
     --header "Content-Type: application/json" \
     --data '{"mtls_certificate_id": "<CERTIFICATE_ID>", "enabled": false}'
   ```

3. Delete the certificate with `cf ssl mtls-certificates delete <CERTIFICATE_ID>`, `npx wrangler cert delete --id <CERTIFICATE_ID>`, or the [Delete mTLS certificate endpoint](https://developers.cloudflare.com/api/resources/mtls_certificates/methods/delete/).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/hyperdrive/configuration/tls-ssl-certificates-for-hyperdrive/#page","headline":"SSL/TLS certificates","description":"Configure SSL/TLS server and client certificates for secure Hyperdrive database connections.","url":"https://developers.cloudflare.com/hyperdrive/configuration/tls-ssl-certificates-for-hyperdrive/","inLanguage":"en","image":"https://developers.cloudflare.com/hyperdrive/configuration/tls-ssl-certificates-for-hyperdrive/og.png?v=2dd59bd7c8ee13a1","dateModified":"2026-12-23","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
