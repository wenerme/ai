# GitLab Secret Scanning

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- Introduced as an [experiment](../../../../policy/development_stages_support.md) in GitLab 19.0.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/240774) from experiment to beta in GitLab 19.3.
- [Generally available](https://gitlab.com/groups/gitlab-org/-/work_items/22416) in GitLab 19.7.
- Support for the `Jobs/Secret-Detection.gitlab-ci.yml` template [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/277175) in GitLab 19.7.

GitLab Secret Scanning is an alternative analyzer for
[pipeline secret detection](../pipeline/_index.md). It runs in the same `secret_detection` CI/CD job
as the default analyzer, but provides additional capabilities, including detection of generic
secrets and false positive reduction.

## How GitLab Secret Scanning differs

The analyzer uses a proprietary scan engine developed by GitLab. Instead of relying on
traditional pattern matching techniques, it uses heuristics to detect unstructured secrets and passwords beyond the
[standard GitLab Secret Detection rules](../detected_secrets.md). It combines multiple heuristic techniques to reduce
false positives.

The analyzer provides:

- Generic secret detection: Finds secrets that the default ruleset doesn't cover.
  These include secrets with no fixed format, such as database passwords and internal API keys, and
  secrets of vendors that have no rule in the default ruleset.
  The analyzer finds these secrets from the context around a value and from the properties of the
  value itself.
- False positive reduction: Reduces the number of findings for values that look like secrets but aren't,
  such as placeholder values and test data.
  The analyzer examines each finding and its context, so that you can focus on the findings that are
  most likely real secrets.
- Encoded secret detection: Finds secrets that are encoded instead of stored in plain text.
  When generic secret detection finds a Base64, Base64URL, hexadecimal, or JSON Web Token (JWT)
  value, it decodes the value one time and looks for credentials in the decoded text.
  For more information, see [encoded secrets](generic_secrets.md#encoded-secrets).
- Additional validity checks: GitLab can check whether more types of secrets are active when this
  analyzer detects them, so you can prioritize what to fix first.
  For more information, see [validity checks](../../vulnerabilities/validity_check.md).

## Turn on the analyzer

Prerequisites:

- You have a Linux-based runner with the [`docker`](https://docs.gitlab.com/runner/executors/docker/) or
  [`kubernetes`](https://docs.gitlab.com/runner/install/kubernetes/) executor.
  If you use hosted runners for GitLab.com, this is enabled by default.
  - Windows runners are not supported.
  - Only `arm64` and `amd64` CPU architectures are supported.
- You have a `.gitlab-ci.yml` file that includes the `test` stage.

To turn on the analyzer, include the secret detection template and set the
`SECRET_DETECTION_ENABLE_GSS` CI/CD variable to `true`:

```yaml
include:
  - template: Jobs/Secret-Detection.gitlab-ci.yml

secret_detection:
  variables:
    SECRET_DETECTION_ENABLE_GSS: "true"
```

You cannot turn on the analyzer with the
[secret detection CI/CD component](https://gitlab.com/explore/catalog/components/secret-detection).

> [!note]
> By default, the analyzer reports only high-confidence findings. Medium- and low-confidence findings
> are filtered out to minimize noise in the vulnerability report. If an
> expected secret doesn't appear in the results, it was likely flagged at medium or low confidence.
> To report these findings, see [confidence level](#confidence-level). To review the
> suppressed findings, see [view findings suppressed by confidence threshold](#view-findings-suppressed-by-confidence-threshold).

### Run the analyzer for the first time

The first time you run GitLab Secret Scanning, you should run a historic scan. The
analyzer scans all commits and updates the vulnerability report with the most recent findings,
including taking over existing findings from [pipeline secret detection](../pipeline/_index.md).

To run a historic scan:

1. In the top bar, select **Search or go to** and find your project.
1. In the left sidebar, select **Build** > **Pipelines**.
1. Select **New pipeline**.
1. Add a CI/CD variable:
   1. From the dropdown list, select **Variable**.
   1. In the **Input variable key** box, enter `SECRET_DETECTION_HISTORIC_SCAN`.
   1. In the **Input variable value** box, enter `true`.
1. Select **New pipeline**.

If you set `SECRET_DETECTION_HISTORIC_SCAN` to `true` in your `.gitlab-ci.yml` file instead, remove
the variable after the scan completes. Otherwise, every pipeline scans the full repository history.

## Default configuration

When you turn on the analyzer, it runs with the following configuration:

| Setting | Default | How to change |
|---------|---------|---------------|
| Generic secret detection | On | Set `SECRET_DETECTION_GSS_ENABLE_GENERIC_SECRETS` to `false`. See [generic secrets](#generic-secrets). |
| False positive reduction | On | Not configurable. See [false positive reduction](#false-positive-reduction). |
| Minimum confidence | High | Set `SECRET_DETECTION_GSS_MIN_CONFIDENCE`. See [confidence level](#confidence-level). |
| Debug report | Off | Set `SECRET_DETECTION_GSS_DEBUG_REPORT` to `true` to generate a second report with the findings that are lower than the minimum confidence level. |
| Rules | The default GitLab Secret Detection ruleset | See [customize rules](#customize-rules). |
| Analyzer version | The latest release of major version `1` | Set `GSS_ANALYZER_VERSION`. See [pin to a specific analyzer version](#pin-to-a-specific-analyzer-version). |

## Generic secrets

Generic secret detection is turned on by default when you turn on the analyzer.
For information about which secrets the analyzer finds, how findings are named,
and which secrets it might not detect, see [generic secrets](generic_secrets.md).

To turn off generic secret detection, set the `SECRET_DETECTION_GSS_ENABLE_GENERIC_SECRETS` CI/CD
variable to `false`:

```yaml
include:
  - template: Jobs/Secret-Detection.gitlab-ci.yml

secret_detection:
  variables:
    SECRET_DETECTION_ENABLE_GSS: "true"
    SECRET_DETECTION_GSS_ENABLE_GENERIC_SECRETS: "false"
```

## False positive reduction

False positive reduction decreases the number of findings in the vulnerability report for values
that look like credentials but are not real secrets, such as placeholder values or values in test files.
False positive reduction is always turned on and cannot be configured.
For more information, see [false positive reduction](false_positive_reduction.md).

## Confidence level

Each finding has a confidence level of `low`, `medium`, or `high`.
The confidence level shows how likely the finding is to be a real secret.
The analyzer reports only the findings that meet or exceed the minimum confidence level.

Use the minimum confidence level to choose between coverage and noise:

| Minimum confidence level | Findings in the vulnerability report |
|--------------------------|--------------------------------------|
| `high` (default)         | The fewest findings, with the least noise. Some real secrets might not appear. |
| `medium`                 | More real secrets, and more findings that aren't secrets. |
| `low`                    | The most real secrets, and the most findings that aren't secrets. |

To report more findings, set the `SECRET_DETECTION_GSS_MIN_CONFIDENCE` CI/CD variable to `medium`
or `low`:

```yaml
include:
  - template: Jobs/Secret-Detection.gitlab-ci.yml

secret_detection:
  variables:
    SECRET_DETECTION_ENABLE_GSS: "true"
    SECRET_DETECTION_GSS_MIN_CONFIDENCE: "medium"
```

For more information, see
[meaning of each confidence level](false_positive_reduction.md#meaning-of-each-confidence-level).

## Customize rules

You can apply scan customizations to GitLab Secret Scanning with a
`.gitlab/secret-detection-ruleset.toml` file in your repository. To create this file, see
[create a ruleset configuration file](../pipeline/configure.md#create-a-ruleset-configuration-file).

You can:

- [Disable a rule](../pipeline/configure.md#disable-a-rule) from the default ruleset.
- [Extend the default ruleset](../pipeline/configure.md#extend-the-default-ruleset) with your own rules.
  New rules must follow the [custom rule format](../pipeline/custom_rulesets_schema.md#custom-rule-format).
- Ignore secrets by regular expression or file path with allowlists.

For example, to extend the default ruleset and ignore secrets by regular expression or file path, use
a `file` passthrough that points to an extended configuration file. Add the passthrough to the
`.gitlab/secret-detection-ruleset.toml` file:

```toml
# .gitlab/secret-detection-ruleset.toml
[secrets]
  [[secrets.passthrough]]
    type   = "file"
    target = "gss.toml"
    value  = "extended-gss-config.toml"
```

In the extended configuration file, use `[extend]` to build on the default ruleset, and one or more
`[[allowlists]]` tables to ignore findings. Each allowlist can match secret values with `regexes` and
file paths with `paths`:

```toml
# extended-gss-config.toml
[extend]
# Extends the default packaged ruleset. Do not change the path.
path = "/gitleaks.toml"

[[allowlists]]
  description = "Ignore known test values and fixture paths"
  regexes = [
    '''glpat-[0-9a-zA-Z_\-]{20}''',
  ]
  paths = [
    '''spec/fixtures/.*''',
  ]
```

The `regexes` and `paths` in an allowlist are combined with a logical OR. A finding is ignored if its
secret matches any of the `regexes`, or its file path matches any of the `paths`.

## Ignore secrets inline

To ignore a secret, add `gss:allow` as a comment to the line that contains the secret.
The analyzer ignores every secret on that line.

For example:

```ruby
db_password = "example-password-1234"  # gss:allow
```

The analyzer also accepts the `gitleaks:allow` comment that the default analyzer uses.
Secrets you ignored inline before you [migrate from the default analyzer](#migrate-from-the-default-analyzer)
stay ignored.

## Migrate from the default analyzer

GitLab Secret Scanning replaces the default analyzer in the `secret_detection` job.
When the `SECRET_DETECTION_ENABLE_GSS` CI/CD variable is set to `true`, only GitLab Secret Scanning runs.

To migrate from the default analyzer:

1. [Turn on GitLab Secret Scanning](#turn-on-the-analyzer) on a feature branch.
1. Run a pipeline and compare the findings against a scan that uses the default analyzer.
1. Review your ruleset customizations. For the available options, see [customize rules](#customize-rules).
1. When you're satisfied with the results, turn on the analyzer on your default branch.

### Existing findings after migration

When you turn on GitLab Secret Scanning on your default branch, secrets that both
analyzers detect are taken over by the analyzer. It matches these findings to the vulnerabilities
previously reported by the default analyzer. Their existing vulnerability records carry over instead
of being reported again as new findings.

Findings that the default analyzer previously reported but GitLab Secret Scanning
does not detect remain unchanged.

Until a pipeline with GitLab Secret Scanning has run on your default branch, a merge request
that changes a line containing a known secret reports that secret as a new finding.

If you later turn off GitLab Secret Scanning on your default branch, the default analyzer
does not match the vulnerabilities that GitLab Secret Scanning reported.
The default analyzer reports those secrets again as new vulnerabilities.

## Pin to a specific analyzer version

The secret detection template specifies major version `1` of GitLab Secret Scanning.
Your pipelines use the latest analyzer release in that major version.

To use a specific version, for example to avoid a regression in a later release,
set the `GSS_ANALYZER_VERSION` CI/CD variable to:

- A major version, like `1`. Your pipelines use any minor or patch updates released in this major version.
- A minor version, like `1.0`. Your pipelines use any patch updates released in this minor version.
- A patch version, like `1.0.0`. Your pipelines don't receive any updates.

This example uses a specific minor version of the analyzer:

```yaml
include:
  - template: Jobs/Secret-Detection.gitlab-ci.yml

secret_detection:
  variables:
    SECRET_DETECTION_ENABLE_GSS: "true"
    GSS_ANALYZER_VERSION: "1.0"
```

GitLab Secret Scanning is versioned separately from the default analyzer.
When GitLab Secret Scanning is turned on, the `SECRETS_ANALYZER_VERSION` CI/CD variable has no effect.

## FIPS-enabled images

GitLab Secret Scanning provides a FIPS-enabled image.
To use the FIPS-enabled image, set the `SECRET_DETECTION_IMAGE_SUFFIX` CI/CD variable to `-fips`:

```yaml
include:
  - template: Jobs/Secret-Detection.gitlab-ci.yml

variables:
  SECRET_DETECTION_IMAGE_SUFFIX: "-fips"

secret_detection:
  variables:
    SECRET_DETECTION_ENABLE_GSS: "true"
```

The FIPS-enabled image is available only for the `amd64` CPU architecture.

## Offline environments

GitLab Secret Scanning uses a different image from the default analyzer.
To use GitLab Secret Scanning in an offline environment, import this image into your local
container registry, in addition to the default analyzer image:

```plaintext
registry.gitlab.com/security-products/gitlab-secret-scanning:1
```

If you load images with the
[official GitLab template](../../offline_deployments/_index.md#using-the-official-gitlab-template),
the image is included by default.

For the rest of the configuration, see
[offline configuration](../pipeline/configure.md#offline-configuration).

## Troubleshooting

For common issues in pipeline secret detection, see the [troubleshooting](../pipeline/_index.md#troubleshooting) documentation.
The analyzer fetches commits [the same way as the Gitleaks-based analyzer](../pipeline/_index.md#how-the-analyzer-fetches-commits).
The Gitleaks-based analyzer uses version `v7.41.0`. Replace it with `v1.0.0`, the
matching version of this analyzer.

### Warning: `THE SECRET DETECTION SCAN IS NOT COMPLETE`

You might get a warning in the job log that states:

```plaintext
WARNING: THE SECRET DETECTION SCAN IS NOT COMPLETE.
The scanner did not scan some data.
The report contains only the findings of the scanned data.
The scanner log above names the data that the scanner did not scan.
```

This issue occurs when the analyzer can't scan some data, but its report of the other data is
valid.
For example, Git can't read some commits, references, or files in the clone.
A part of the commit history can also fail to scan, or the scan can reach its limit on the number
of findings.
The job doesn't fail, and the vulnerability report contains the findings of the scanned data.

To resolve this issue, read the job log before the warning.
The log names the data that the analyzer didn't scan.
Fix the cause that the log names, and then run the pipeline again.

### View findings suppressed by confidence threshold

The analyzer suppresses findings that fall below the [minimum confidence level](#confidence-level).
With the default of `high`, the analyzer suppresses medium- and low-confidence findings.

To review the suppressed findings, set the `SECRET_DETECTION_GSS_DEBUG_REPORT`
CI/CD variable to `true` in the `secret_detection` job. This variable produces
a second job artifact named `gl-secret-detection-report.debug.json`, which you
can download from the job artifacts.
The debug report contains only the findings suppressed because of confidence.
It does not include findings suppressed by exclusions (allowlists and [inline comments](#ignore-secrets-inline)).
The vulnerability report is unchanged and still shows only findings at or above
the minimum confidence level.
If the variable is not set or is `false`, no debug report is produced.

## Related topics

- [Customize pipeline secret detection](../pipeline/configure.md)
