# Generic secrets

The types of secrets that generic detection finds, the names of its findings, and the secrets it might miss.

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Generic detection finds secrets that don't have a known format, such as an internal service password
or an API key with no prefix.
[Rule-based detection](../detected_secrets.md#rule-based-detection) can't find these secrets,
because no rule matches them.
Instead, generic detection examines the context around a value and the properties of the value
itself.
Each value that it reports is a finding in the vulnerability report.

Generic detection is part of [GitLab Secret Scanning](_index.md), and it's turned on by default.

Generic detection is more prone to false positives than rule-based detection.
[False positive reduction](false_positive_reduction.md) reduces the number of these findings
in the vulnerability report.

## Secret types

Each finding has a finding name and a rule ID:

- The finding name shows the type of credential, such as `Generic Password`.
- The rule ID identifies the type of finding, such as `GenericPassword`.
  The vulnerability report shows the rule ID as an identifier of the finding.

For more information about vendor names, see [findings with a vendor name](#findings-with-a-vendor-name).

Generic detection finds these types of secrets:

| Secret type | Rule ID | Description | Examples |
|-------------|---------|-------------|----------|
| Password | `GenericPassword` | A password, including a password set for a database user in a SQL statement. | `<db_password>Ct8Du0Ev2Fw4Gx6Hy</db_password>`, `CREATE USER app_user IDENTIFIED BY 'Wq7Er9Ty1Ui3Op5As';` |
| API key | `GenericAPIKey` | An API key or an access key that doesn't have a vendor-specific format. | `api_key: Of3Pg5Qh7Ri9Sj1TkW2x`, `access_key = "Of3Pg5Qh7Ri9Sj1TkW2x"` |
| OAuth client secret | `GenericClientSecret` | The client secret of an OAuth application. | `client_secret: 123e4567-e89b-12d3-a456-426614174000` |
| Access token | `GenericAccessToken` | An access token or a refresh token. | `refresh_token = "Kb1Lc3Md5Ne7Of9PgQ2rS"`, `access_token: Kb1Lc3Md5Ne7Of9PgQ2rS` |
| Bearer token | `GenericBearerToken` | A token that follows an authentication scheme, such as `Bearer`. | `Authorization: Bearer 7bN2vLpQ9wXzKfM4aR8sT1uV` |
| JSON Web Token (JWT) | `GenericJWT` | A JSON Web Token. | `auth_token = "[REDACTED]SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"` |
| HTTP Basic authentication credential | `GenericBasicAuthCredential` | The password from a Base64 `username:password` value in HTTP Basic authentication or in Docker and npm configuration files. | `Authorization: Basic YWRtaW46VDNtcFBAc3N3MHJkMjAyMw==`, `_auth=ZGVwbG95OlQzbXBQQHNzdzByZDIwMjM=` |
| Token | `GenericToken` | A token with a name that doesn't indicate the type of token, such as a webhook token. | `webhook_token: Of0Pg2Qh4Ri6Sj8Tk`, `config.put("dbToken", "Kb8Lc0Md2Ne4Of6Pg");` |
| Secret | `GenericSecret` | A credential with a name that doesn't indicate the type of credential, such as an encryption key. | `encryption_key = "4f3c2b1a9e8d7c6b5a4938271605f4e3d2c1b0a"` |

If the password in an HTTP Basic authentication credential is very short, generic detection reports
the username instead, but only when the username looks like an API key.
Otherwise, it reports no finding.

Generic detection also finds secrets inside encoded values.
For more information, see [encoded secrets](#encoded-secrets).

Each finding includes a description that states why the value was flagged and identifies the type of
credential.
The description provides guidance on how to confirm whether the value is a real secret, rotate a
confirmed secret, or dismiss a false positive.

Generic detection looks for credentials where they usually appear in code, configuration files, and
commands.
For example, it checks a value that is assigned to a credential name, or a token in an
authentication header.

## Encoded secrets

A secret can be stored in an encoded value instead of plain text.
For example, a configuration file can hold a Base64 value that contains an API key.

When generic detection finds a Base64, Base64URL, hexadecimal, or JWT value, it
decodes the value one time.
If the decoded text assigns a value to a credential name, generic detection reports that value
instead of the encoded value.
The finding name is taken from the credential name in the decoded text.

| Encoding | Example | Decoded text | Finding |
|----------|---------|--------------|---------|
| Base64 | `auth_token = "YXBpX2tleT1PZjNQZzVRaDdSaTlTajFUa1cyeA=="` | `api_key=Of3Pg5Qh7Ri9Sj1TkW2x` | `Generic API Key` with the value `Of3Pg5Qh7Ri9Sj1TkW2x` |
| Hexadecimal | `encoded_secret = "6170695f6b65793d4f6633506735516837526939536a31546b573278"` | `api_key=Of3Pg5Qh7Ri9Sj1TkW2x` | `Generic API Key` with the value `Of3Pg5Qh7Ri9Sj1TkW2x` |
| JWT | `id_token = "JWT_TOKEN_EXAMPLE"` | `{"sub":"svc-deploy","api_key":"Of3Pg5Qh7Ri9Sj1TkW2x"}` (the payload) | `Generic API Key` with the value `Of3Pg5Qh7Ri9Sj1TkW2x` |
| Base64 | `db_password = "cGFzc3dvcmQ9V3E3RXI5VHkxVWkzT3A1QXM="` | `password=Wq7Er9Ty1Ui3Op5As` | `Generic Password` with the value `Wq7Er9Ty1Ui3Op5As` |

Generic detection has these limits for encoded values:

- It finds a password in the decoded text only when the name of the encoded value also shows that
  it's a password, as in the previous example.
- If it doesn't find a credential in the decoded text, it checks the encoded value like any other
  value.
- It decodes a value only one time.
  If a value is encoded more than one time, it reports the encoded value instead of the secret.

## Findings with a vendor name

A generic finding can have the name of a vendor instead of `Generic`, such as `Stripe API Key`.
The analyzer uses this name when the code around the value shows which vendor the secret belongs to.
The rule ID of the finding doesn't change.

A name that starts with `Potential` means that the vendor is likely, but not certain.
Before you revoke the secret, confirm in your code or in the vendor account that the value belongs to
this vendor.

The comments in each example explain the name of the finding:

```yaml
# The finding name is 'Potential MongoDB Atlas Password' instead of 'Generic Password',
# because the host in the same block is a MongoDB Atlas host.
database:
  host: cluster0.abcde.mongodb.net
  password: Wq7Er9Ty1Ui3Op5As
```

```shell
# The finding name is 'Potential Mistral Bearer Token' instead of 'Generic Bearer Token',
# because the command sends the token to the Mistral API.
curl --header "Authorization: Bearer 7bN2vLpQ9wXzKfM4aR8sT1uV" "https://api.mistral.ai/v1/chat"
```

## Secrets that generic detection might miss

Generic detection identifies a secret from its surroundings, such as a keyword or the format of the
value, not from confirming what the value does.
As a result, generic detection can miss some secrets, or report them below the default
[confidence level](false_positive_reduction.md#meaning-of-each-confidence-level).
For example:

- A secret built through concatenation or string interpolation, such as
  `full_key = prefix + secret_suffix`.
- A secret with no credential name next to it.
- A secret in a directory that generic detection skips, such as dependencies, generated code, build
  output, database migration and schema directories, static assets, or temporary and cache
  directories.
- A secret in a lock file or a stylesheet.
- A value that contains a placeholder word, a date or time word, or a number sequence such as
  `12345`.
  Generic detection doesn't report these values.
  This also applies to passwords.
- A value that's shorter than the minimum length generic detection expects for that type of secret.
- A secret on a very long line, such as in minified code.
  Rule-based detection still scans these lines.
- A secret in a value that is encoded more than one time.
  Generic detection decodes only one level, so it reports the encoded value instead of the secret.
- A password made only of words and separators, such as `correct-horse-battery-staple`.
  It gets a low confidence level.
- A secret reported at medium or low confidence.
  By default, GitLab Secret Scanning shows only high-confidence findings in the vulnerability
  report.
  To change this, see [confidence level](_index.md#confidence-level).

## Troubleshooting

### A secret is missing from the vulnerability report

A secret that you expect in the vulnerability report might not appear in it.

The following table lists the possible causes:

| Cause | Resolution |
|-------|------------|
| The finding has a confidence level below the minimum confidence level. | Look for the finding in the [debug report](_index.md#view-findings-suppressed-by-confidence-threshold). To report findings like it, lower the minimum confidence level. |
| An allowlist or an inline `gss:allow` or `gitleaks:allow` comment excludes the finding. | Check the allowlists in your [ruleset files](_index.md#customize-rules) and the comments on the line of the secret. The debug report doesn't include these findings. |
| Generic detection doesn't treat the value as a credential. For example, no credential name is next to the value. The value can also contain placeholder text or code names, or be in a directory that generic detection skips. | For the values that generic detection doesn't report, see [secrets that generic detection might miss](#secrets-that-generic-detection-might-miss). To find a secret with a known format, add a custom rule to your ruleset. |
| Generic detection is turned off. | Check that `SECRET_DETECTION_GSS_ENABLE_GENERIC_SECRETS` isn't set to `false`. For more information, see [turn off generic secret detection](_index.md#generic-secrets). |
| The scan isn't complete. | Check the job log for the [warning `THE SECRET DETECTION SCAN IS NOT COMPLETE`](_index.md#warning-the-secret-detection-scan-is-not-complete). |
