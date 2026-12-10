# Use external secrets in CI/CD

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

CI/CD jobs might need sensitive information, called secrets, to complete work.
This sensitive information could be items like API tokens, database credentials, or private keys.
Secrets are sourced from a secrets provider.

Unlike CI/CD variables which are always available in jobs, secrets must be explicitly
requested by a job.

GitLab supports several secret management providers, including:

1. [HashiCorp Vault](hashicorp_vault.md)
1. [Google Cloud Secret Manager](gcp_secret_manager.md)
1. [Azure Key Vault](azure_key_vault.md)
1. [AWS Secrets Manager](aws_secrets_manager.md)

These integrations use [ID tokens](id_token_authentication.md) for authentication.
You can also use ID tokens to manually authenticate with any secrets provider that supports
OIDC authentication with JSON web tokens (JWT).

## Masking in job logs

If a job outputs a secret's value, GitLab replaces the value in the job log with `[MASKED]`.
GitLab Runner marks every value retrieved with [`secrets:`](../yaml/_index.md#secrets) as masked,
including values that do not meet the usual
[CI/CD variable masking requirements](../variables/_index.md#mask-a-cicd-variable).

Masking is a best-effort safety net, not a security boundary:

- Replacement matches the exact value only.
  Encoding the value (for example, with Base64), splitting it across lines, or
  shell-escaping it prevents a match.
- For AWS Secrets Manager, when you omit `field:` and retrieve a whole JSON secret, only the entire document is masked.
  A single key extracted later (for example, with `jq`) is a substring and is not masked.
  Use `field:` to retrieve one key so that key's value is masked.
- [`CI_DEBUG_TRACE`](../variables/variables_troubleshooting.md#enable-debug-logging) and
  [`CI_DEBUG_SERVICES`](../services/_index.md#capturing-service-container-logs) can reveal secret values.
- Masking applies only to the GitLab job log.
  Container runtime logs, Kubernetes pod logs, and cloud provider logs can capture
  container output before the runner masks it.
- Short or dictionary-word secret values can cause unrelated job output to be masked,
  because replacement is a plain string substitution across the whole log.
