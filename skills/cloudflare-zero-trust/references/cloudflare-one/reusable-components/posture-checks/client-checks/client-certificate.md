---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Client certificate in Zero Trust.
title: Client certificate
image: https://developers.cloudflare.com/cloudflare-one/reusable-components/posture-checks/client-checks/client-certificate/og.png?v=c5abdd461a3368e0
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/cloudflare-one/llms.txt
> Use this file to discover all available pages before exploring further.

# Client certificate

The Client Certificate device posture attribute checks if the device has a valid client certificate signed by a trusted certificate. The trusted certificate is uploaded to Cloudflare and specified as part of the posture check rule. The client certificate posture check can be used in Gateway and Access policies to ensure that the user is connecting from a managed device.

<details>

<summary>

Feature availability

</summary>

| <a href="https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/">Client modes</a> | <a href="https://www.cloudflare.com/teams-pricing/">Zero Trust plans ↗︎</a> |
| --- | --- |
| All modes | All plans |

| System | Availability | Minimum client version<sup>1</sup> |
| --- | --- | --- |
| Windows | ✅ | 2024.6.415.0 |
| macOS | ✅ | 2024.6.416.0 |
| Linux | ✅ | 2024.6.497.0 |
| iOS | ❌ | |
| Android | ❌ | |
| ChromeOS | ❌ | |

<sup>1</sup> Client certificate checks that ran on an earlier Cloudflare One Client version will continue to work. To configure a new certificate check, update the Cloudflare One Client to the versions listed above.

</details>

## Prerequisites

- A CA that issues client certificates for your devices. The Cloudflare One Client does not evaluate the certificate trust chain; this needs to be the issuing certificate.

  Upload the signing certificate that issued the client certificate

  When uploading a certificate to use in posture checks, Cloudflare does not differentiate between root and intermediate certificates. You must upload the actual signing certificate - the one that directly signed the client certificate.

  If you upload a different certificate, even if it exists higher up in the trust chain (for example, the root that issued the signing certificate), the posture check will fail.
- Cloudflare One Client is [deployed](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/) on the device.
- A client certificate is [installed and trusted](#configure-the-client-certificate-check) on the device.

Note

To generate a sample root CA for testing, refer to [Generate mTLS certificates](https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/mutual-tls-authentication/#generate-mtls-certificates).

## Configure the client certificate check

1. Use the [Upload mTLS certificate endpoint](https://developers.cloudflare.com/api/resources/mtls_certificates/methods/create/) to upload the certificate and private key to Cloudflare. The certificate must be a signing certificate, formatted as a single string with `\n` replacing the line breaks. The private key is only required if you are using this custom certificate for Gateway HTTPS inspection.<details><summary>

   Required API token permissions</summary>

At least one of the following <a href="https://developers.cloudflare.com/fundamentals/api/reference/permissions/">token permissions</a> is required:
   - <code>Account: SSL and Certificates Write</code></details>

   *Upload mTLS certificatebash*



   ```bash
   curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/mtls_certificates" \
   	--request POST \
   	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
   	--json '{
   		"name": "example_ca_cert",
   		"certificates": "-----BEGIN CERTIFICATE-----\nXXXXX\n-----END CERTIFICATE-----",
   		"private_key": "-----BEGIN PRIVATE KEY-----\nXXXXX\n-----END PRIVATE KEY-----",
   		"ca": true
   	}'
   ```

   The response will return a UUID for the certificate. For example:

   ```json
   {
     "success": true,
     "errors": [],
     "messages": [],
     "result": {
       "id": "2458ce5a-0c35-4c7f-82c7-8e9487d3ff60",
       "name": "example_ca_cert",
       "issuer": "O=Example Inc.,L=California,ST=San Francisco,C=US",
       "signature": "SHA256WithRSA",
       ...
     }
   }
   ```

2. In the [Cloudflare dashboard ↗︎](https://dash.cloudflare.com/), go to **Zero Trust** > **Reusable components** > **Posture checks**.
3. Go to **Cloudflare One Client checks** and select **Add a check**.
4. Select **Client certificate**.
5. You will be prompted for the following information:
   1. **Name**: Enter a unique name for this device posture check.
   2. **Operating system**: Select your operating system.
   3. **OS locations**: Specify the location(s) where the client certificate is installed.<details><summary>

      Windows</summary>

      - Local machine trust store
      - User trust store</details>

<details><summary>

      macOS</summary>

      - System keychain</details>

<details><summary>

      Linux</summary>

      - NSSDB (<code>/etc/pki/nssdb</code>) - To search a custom location, enter the absolute file path(s) to the certificate and private key (for example <code>/usr/local/mycompany/certs/client.pem</code> and <code>/usr/local/mycompany/certs/client_key.pem</code>). The certificate and private key must be in <code>PEM</code> format. They can either be in two different files or the same file.</details>

   4. **Certificate ID**: Enter the UUID of the signing certificate.
   5. **Common name**: (Optional) To check for a Common Name (CN) on the client certificate, enter a string with optional `${serial_number}` and `${hostname}` variables (for example, `${serial_number}_mycompany`). The Cloudflare One Client will search for an exact, case-insensitive match. If you do not specify a common name, the Cloudflare One Client will ignore the common name field on the certificate.
   6. **Check for Extended Key Usage**: (Optional) Check whether the client certificate has one or more attributes set. Supported values are **Client authentication** ( `1.3.6.1.5.5.7.3.2`) and/or **Email** ( `1.3.6.1.5.5.7.3.4`).
   7. **Check for private key**: (Recommended) When enabled, WARP checks that the device has a private key associated with the client certificate.
   8. **Subject Alternative Name**: (Optional) To check for a Subject Alternative Name (SAN) on the client certificate, enter a string with optional `${serial_number}` and `${hostname}` variables (for example, `${serial_number}_mycompany`). The Cloudflare One Client matches supported SAN types exactly, ignoring case. The client certificate posture check does not match `otherName` SAN entries. You can add multiple SAN values to the posture check. One value with a supported SAN type must match.
6. Select **Save**.

Install the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/get-started/) and sign in with `cf auth login`, or set `CLOUDFLARE_API_TOKEN` to an API token with **Zero Trust Write** and **SSL and Certificates Write** permissions.

1. Upload the signing certificate in PEM format with `cf ssl mtls-certificates create`:

   ```sh
   cf ssl mtls-certificates create \
     --name "Device signing CA" \
     --ca true \
     --certificates @signing-ca.pem
   ```

   Pass the file with the `@` prefix. If you only use this certificate for posture checks, you do not need to upload its private key. Note the `id` in the output.
2. Create the client certificate check with [`cf zero-trust devices posture rules create`](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cli-commands/#cf-zero-trust-devices-posture-rules-create). For example, to check the Windows trust stores:

   ```sh
   cf zero-trust devices posture rules create \
     --name "Corporate client certificate" \
     --type client_certificate_v2 \
     --match '[{"platform":"windows"}]' \
     --input-operating-system windows \
     --input-certificate-id <CERTIFICATE_ID> \
     --input-locations-trust-stores system user \
     --input-cn '${serial_number}_mycompany' \
     --input-check-private-key true \
     --input-extended-key-usage clientAuth
   ```

   - `--match` and `--input-operating-system`: The operating system to run the check on ( `windows`, `mac`, or `linux`). Set both to the same value.
   - `--input-certificate-id`: The `id` of the signing certificate that you uploaded.
   - `--input-locations-trust-stores`: The **OS locations** to search, as a space-separated list. Use `system` for the Windows local machine trust store or the macOS System keychain, and `user` for the Windows user trust store.
   - `--input-locations-paths`: (Linux only) Absolute paths to search instead of NSSDB, for example `--input-locations-paths /usr/local/mycompany/certs/client.pem /usr/local/mycompany/certs/client_key.pem`.
   - `--input-cn`: (Optional) The **Common name** to match. Wrap values that contain `${serial_number}` or `${hostname}` in single quotes so that your shell does not expand them.
   - `--input-extended-key-usage`: (Optional) `clientAuth`, `emailProtection`, or both, separated by a space.
   - `--input-check-private-key`: Set to `true` (recommended) to check that the device has the private key for the client certificate. `cf` requires this option when you pass `--input-locations-*` or `--input-extended-key-usage`.
   - `--input-subject-alternative-names`: (Optional) One or more **Subject Alternative Name** values to match.
3. Note the `id` in the output to use the check in a [device posture policy](https://developers.cloudflare.com/cloudflare-one/reusable-components/posture-checks/#3-build-a-device-posture-policy).

Next, go to **Insights** > **Logs** > **Posture logs** and verify that the client certificate check is returning the expected results.

## Troubleshooting

You can use the following commands to check if a client certificate is properly installed and trusted on the device.

1. Open a PowerShell window.
2. To search the local machine trust store for a certificate with a specific common name, run the following command:

```powershell
Get-ChildItem Cert:\LocalMachine\My\ | where{$_.Subject -like "*<COMMON_NAME>*"}
```

3. To search the user trust store for a certificate with a specific common name, run the following command:

```powershell
Get-ChildItem Cert:\CurrentUser\My\ | where{$_.Subject -like "*<COMMON_NAME>*"}
```

1. Open Terminal.
2. To search System Keychain for a certificate with a specific common name, run the following command:

```sh
/usr/bin/security find-certificate -c "<COMMON_NAME>" -p /Library/Keychains/System.keychain
```

1. Open Terminal.
2. To list all client certificates in NSSDB, run the following command:

```sh
certutil -L -d /etc/pki/nssdb
```

```sh
Certificate Nickname                                         Trust Attributes
                                                             SSL,S/MIME,JAR/XPI

meow                                                         CTu,Cu,Cu
noPrivateKey                                                 CT,,
```

3. Open your desired certificate using its certificate nickname. The common name will appear in the line `Subject: "CN=123456.mycompany"`.

```sh
certutil -L -d /etc/pki/nssdb -n meow
```

```sh
Certificate:
    Data:
        Version: 3 (0x2)
        Serial Number: 236 (0xec)
        Signature Algorithm: PKCS #1 SHA-256 With RSA Encryption
        Issuer: "CN=123456.mycompany"
        Validity:
            Not Before: Tue Jul 02 17:20:40 2024
            Not After : Sun Jul 02 17:20:40 2034
        Subject: "CN=123456.mycompany"
        Subject Public Key Info:
            Public Key Algorithm: PKCS #1 RSA Encryption
            RSA Public Key:
                Modulus:
                    <redacted>
                Exponent: 65537 (0x10001)
    Signature Algorithm: PKCS #1 SHA-256 With RSA Encryption
    Signature:
        <redacted>
    Fingerprint (SHA-256):
        <redacted>
    Fingerprint (SHA1):
        <redacted>

    Mozilla-CA-Policy: false (attribute missing)
    Certificate Trust Flags:
        SSL Flags:
            Valid CA
            Trusted CA
            User
            Trusted Client CA
        Email Flags:
            Valid CA
            Trusted CA
            User
        Object Signing Flags:
            Valid CA
            Trusted CA
            User
```

For the posture check to pass, a certificate must appear in the output that validates against the uploaded signing certificate.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/cloudflare-one/reusable-components/posture-checks/client-checks/client-certificate/#page","headline":"Client certificate","description":"Client certificate in Zero Trust.","url":"https://developers.cloudflare.com/cloudflare-one/reusable-components/posture-checks/client-checks/client-certificate/","inLanguage":"en","image":"https://developers.cloudflare.com/cloudflare-one/reusable-components/posture-checks/client-checks/client-certificate/og.png?v=c5abdd461a3368e0","dateModified":"2026-12-07","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"},"keywords":["Posture","mTLS"]}
```
