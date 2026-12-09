# Validity checks

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/520923) in GitLab 18.0 [with a feature flag](../../../api/feature_flags.md) named `validity_checks`. Disabled by default.
- Additional access [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/556765) in GitLab 18.2 with a flag named `validity_checks_security_finding_status`. Disabled by default.
- [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/issues/531222) in GitLab 18.5.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/206929) from experiment to beta in GitLab 18.5.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/213223) in GitLab 18.7. Feature flag `validity_checks_security_finding_status` removed.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/216525) in GitLab 18.7. Feature flag `validity_checks` is enabled by default.
- [Removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/216100) feature flag `validity_checks` in GitLab 18.8.

GitLab validity checks determine whether a secret, like an access token, is active.
A secret is active when:

- It is not expired.
- It can be used for authentication.

Because active secrets can be used to impersonate a legitimate user, they pose a
greater security risk than inactive secrets. If several secrets are leaked at once,
knowing which secrets are active is an important part of triage and remediation.

## Enable validity checks

Prerequisites:

- You must have a project with pipeline security scanning enabled.
- Your instance must have [outbound network access](#configure-outbound-network-access) to partner validation APIs.

To enable validity checks for a project:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **Secure** > **Security configuration**.
1. Under **Pipeline Secret Detection**, turn on the **Validity checks** toggle.

GitLab checks the status of detected secrets when the `secret_detection` CI/CD job is complete.
To view a secret's status, view the vulnerability details page. To update the status of a secret,
for example after revoking it, re-run the `secret_detection` CI/CD job.

To turn on validity checks at the group level, as a user with the Security Manager, Maintainer, or Owner role, use a [GraphQL API mutation](../../../api/graphql/reference/mutations.md#setgroupvaliditychecks):

```graphql
mutation {
  setGroupValidityChecks(input: {
    validityChecksEnabled: true,
    namespacePath: "my-group/my-subgroup",
    projectsToExclude: [100, 105, 108]
  }) {
    clientMutationId
    validityChecksEnabled
  }
}
```

### Coverage

- [Introduced](https://gitlab.com/groups/gitlab-org/-/epics/16890) support for external service tokens in GitLab 18.7 [with a feature flag](../../../api/feature_flags.md) named `secret_detection_partner_token_verification`. Enabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/567736) in GitLab 18.8.
- [Expanded](https://gitlab.com/gitlab-org/gitlab/-/work_items/612115) validity checks for external service tokens in GitLab 19.3.
- Feature flag `secret_detection_partner_token_verification` [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/619506) in GitLab 19.4.
- [Expanded](https://gitlab.com/gitlab-org/gitlab/-/work_items/624216) validity checks to more GitHub token types in GitLab 19.4.
- [Expanded](https://gitlab.com/gitlab-org/gitlab/-/work_items/628281) validity checks to more OpenAI token types in GitLab 19.5.
- [Expanded](https://gitlab.com/gitlab-org/gitlab/-/work_items/642381) validity checks to more GitLab token types in GitLab 19.7.

Validity checks support the following secret types:

**GitLab tokens:**

- GitLab personal access tokens
- Routable GitLab personal access tokens
- GitLab deploy tokens
- Routable GitLab deploy tokens
- GitLab Runner authentication tokens
- Routable GitLab Runner authentication tokens
- GitLab Kubernetes agent tokens
- Routable GitLab Kubernetes agent tokens
- GitLab group SCIM OAuth tokens
- GitLab CI/CD job tokens
- GitLab incoming email tokens
- GitLab feed tokens (v2)
- GitLab pipeline trigger tokens
- GitLab feature flags client tokens
- GitLab workspace tokens
- GitLab Runner controller tokens
- Routable GitLab Runner controller tokens
- GitLab OAuth application secrets

**External service tokens:**

- Adafruit IO keys
- Anthropic API keys
- Asana personal access tokens
- Atlassian organization API keys
- AWS IAM long-term access key IDs (beginning with `AKIA`)
- Beamer API tokens
- Bitbucket Cloud repository access tokens
- Brevo API keys
- Contentful personal access tokens
- Datadog API keys
- DigitalOcean OAuth access tokens
- DigitalOcean personal access tokens
- Doppler personal tokens
- Doppler service tokens
- Dropbox app access tokens
- Dropbox short-lived access tokens
- EasyPost API tokens
- EasyPost test API tokens
- Fastly API tokens
- Flutterwave live secret keys
- Flutterwave test secret keys
- GC Notify API keys
- GitHub App installation tokens
- GitHub fine-grained personal access tokens
- GitHub OAuth access tokens
- GitHub personal access tokens (classic)
- GoCardless API tokens
- Google Cloud API keys
- Grafana Cloud access policy tokens
- HashiCorp Terraform user and organization API tokens
- Heroku API keys
- Highnote live secret keys
- Highnote test secret keys
- HubSpot private app access tokens and service keys
- Hugging Face user access tokens
- Intercom access tokens
- Ionic personal access tokens
- LangChain API keys
- Linear personal API keys
- Lob API keys
- Mailgun private API keys
- MessageBird access keys
- New Relic user API keys
- npm access tokens
- Onfido live API tokens
- OpenAI admin API keys
- OpenAI project API keys
- OpenAI service account keys
- OpenAI user API keys
- PostHog personal API keys
- Postman API tokens
- Pulumi access tokens
- RubyGems API keys
- Segment public API tokens
- SendGrid API tokens
- Shippo live API tokens
- Shippo test API tokens
- Slack app configuration tokens
- Slack app-level tokens
- Stripe live publishable keys
- Stripe live restricted keys
- Stripe live secret keys
- Stripe live short secret keys
- Stripe test publishable keys
- Stripe test restricted keys
- Stripe test secret keys
- Stripe test short secret keys
- Tailscale API access tokens
- Typeform personal access tokens

Validity checks for AWS IAM access key IDs, Google Cloud API keys, and Postman API tokens
work with any secret detection analyzer.
GitLab validates all other external service token types, including token types added in the
future, only when
[GitLab Secret Scanning](../secret_detection/gitlab_secret_scanner/_index.md)
detects the secret.

Beamer API tokens are verified with requests that count against the key owner's monthly Beamer API
quota, which is 1,000 requests on free plans. When the quota is used up, Beamer rate limits the check
and the token shows as possibly active until the quota resets.

HashiCorp Terraform tokens are verified against [HCP Terraform](https://app.terraform.io) only.
A token that HCP Terraform rejects shows as possibly active, because it might belong to a self-hosted Terraform Enterprise instance.

Mailgun private API keys are verified from GitLab IP addresses. If your Mailgun account restricts
API access with an IP allowlist, a live key might show as inactive because Mailgun rejects the request.

A Brevo API key on an account that restricts API access to authorized IP addresses shows as possibly
active, because Brevo rejects requests from other addresses.

GitLab OAuth application secrets, GitLab feed tokens (v2), and GitLab group SCIM OAuth tokens that start with an
[instance token prefix](../../../administration/settings/account_and_limit_settings.md#instance-token-prefix)
show as possibly active, even when they are active. A fix is proposed in
[issue 645306](https://gitlab.com/gitlab-org/gitlab/-/work_items/645306).

Bitbucket Cloud project and workspace access tokens share the repository access token format and
might show as possibly active.

### Configure outbound network access

Validity checks are not supported in offline environments. This feature requires outbound
network access to partner validation APIs to verify whether detected tokens are active.

If your GitLab instance is behind a firewall but has internet access, allowlist the URLs
for each partner's validation API.
The supported URLs are:

- `https://api.anthropic.com/v1/models`
- `https://api.atlassian.com/admin/v1/orgs`
- `https://api.bitbucket.org/2.0/user/workspaces`
- `https://api.brevo.com/v3/account`
- `https://api.ca.onfido.com/v3.6/applicants`
- `https://api.contentful.com/users/me`
- `https://api.datadoghq.com/api/v1/validate`
- `https://api.digitalocean.com/v2/account`
- `https://api.doppler.com/v3/me`
- `https://api.dropboxapi.com/2/users/get_current_account`
- `https://api.easypost.com/v2/addresses`
- `https://api.eu.contentful.com/users/me`
- `https://api.eu.newrelic.com/v2/applications.json`
- `https://api.eu.onfido.com/v3.6/applicants`
- `https://api.fastly.com/tokens/self`
- `https://api.flutterwave.com/v3/balances`
- `https://api.getbeamer.com/v0/ping`
- `https://api.getpostman.com/me`
- `https://api.github.com/installation/repositories`
- `https://api.github.com/user`
- `https://api.gocardless.com/creditors`
- `https://api.goshippo.com/addresses/`
- `https://api.heroku.com/account`
- `https://api.hubapi.com/account-info/v3/details`
- `https://api.intercom.io/me`
- `https://api.ionicjs.com/users/self`
- `https://api.linear.app/graphql`
- `https://api.lob.com/v1/addresses`
- `https://api.mailgun.net/v4/domains`
- `https://api.newrelic.com/v2/applications.json`
- `https://api.notification.canada.ca/v2/notifications`
- `https://api.openai.com/v1/models`
- `https://api.openai.com/v1/organization/admin_api_keys`
- `https://api.pulumi.com/api/user`
- `https://api.segmentapis.com/echo`
- `https://api.sendgrid.com/v3/scopes`
- `https://api.smith.langchain.com/api/v1/sessions`
- `https://api.stripe.com/v1/balance`
- `https://api.tailscale.com/api/v2/tailnet/-/devices`
- `https://api.typeform.com/me`
- `https://api.typeform.eu/me`
- `https://api.us.highnote.com/graphql`
- `https://api.us.onfido.com/v3.6/applicants`
- `https://api.us.test.highnote.com/graphql`
- `https://app.asana.com/api/1.0/users/me`
- `https://app.terraform.io/api/v2/account/details`
- `https://eu.api.smith.langchain.com/api/v1/sessions`
- `https://eu.posthog.com/api/users/@me/`
- `https://eu1.api.segmentapis.com/echo`
- `https://grafana.com/api/stack-regions`
- `https://huggingface.co/api/whoami-v2`
- `https://io.adafruit.com/api/v2/user`
- `https://registry.npmjs.org/-/whoami`
- `https://rest.messagebird.com/balance`
- `https://rubygems.org/api/v1/gems.json`
- `https://slack.com/api/apps.connections.open`
- `https://slack.com/api/apps.manifest.validate`
- `https://sts.amazonaws.com/`
- `https://us.posthog.com/api/users/@me/`
- `https://www.googleapis.com/discovery/v1/apis`

If you cannot allow outbound access to these endpoints, do not enable this feature.
Enabling validity checks in a restricted network environment causes network errors during
validation.

## Validity check workflow

When the secret detection analyzer detects a potential secret, GitLab verifies the status of
the secret with its vendor, and assigns the detection one of the following statuses:

- Possibly active: GitLab couldn't verify the secret status, or the secret type is not supported by validity checks.
- Active: The secret is not expired and can be used for authentication.
- Inactive: The secret is expired or revoked and cannot be used for authentication.

You should rotate active and possibly active secrets as soon as possible.

For an active GitLab personal access token, you can
[rotate the token and fix the code with GitLab Duo](../../../ci/secrets/secrets_manager/rotate-leaked-tokens.md).

```mermaid
%%{init: { "fontFamily": "GitLab Sans" }}%%

flowchart TD
    accTitle: Validity checks workflow
    accDescr: Process flow for secret detection showing three possible outcomes.
    A[Secret detection analyzer runs] --> B[Secret detected]
    B --> C{Verification<br>with vendor}

    C -->|Cannot verify or unsupported type| D[Possibly active]
    C -->|Valid and not expired| E[Active]
    C -->|Expired or revoked| F[Inactive]
```

## Refresh secret status

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/537133) in GitLab 18.2 [with a feature flag](../../../api/feature_flags.md) named `secret_detection_validity_checks_refresh_token`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/552306) in GitLab 18.7 Feature flag `secret_detection_validity_checks_refresh_token` removed.

After validity checks run, the status of a token is not automatically updated, even if the token is revoked or expires.
To update a token, you can manually refresh the status:

1. On the vulnerability report, select the vulnerability you want to refresh.
1. Next to the token status, select **Retry** ().

Validity checks are re-run, and the token status is updated.

## Troubleshooting

When working with validity checks, you might encounter the following issues.

### Unexpected token status

A token has the possibly active status when GitLab can't verify its validity.
This might be because:

- The secret validation job hasn't run.
- The secret type is not supported by validity checks.
- GitLab could not connect to the token provider.
- The token is a GitLab OAuth application secret, feed token (v2), or group SCIM OAuth token that starts
  with an instance token prefix.

To resolve this issue, re-run the `secret_detection` job. If the status persists after a few attempts,
you might need to validate the secret manually.
For the prefixed GitLab token types in the previous list, the status does not change when you re-run the job.
Validate the secret manually instead.

Unless you're certain the token isn't active, you should revoke and replace possibly active secrets as soon as possible.

### External service token verification delays

External service token verification might take longer than GitLab token verification due to rate limits
imposed by external services. If an external service token shows **possibly active** status temporarily,
this is typical. The verification is queued and completes shortly. Check the **Last verified at**
timestamp to see when the status was last updated, or refresh the page after a few moments.
