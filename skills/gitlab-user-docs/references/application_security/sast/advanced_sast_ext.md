# Advanced SAST configuration for additional languages

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Beta

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/16318) with support for Swift and Objective-C as a [beta](../../../policy/development_stages_support.md#beta) in GitLab 19.3.
- Incremental scanning [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/249721) in GitLab 19.4.
- Support for Dart, Kotlin, and Scala [added](https://gitlab.com/gitlab-org/gitlab/-/issues/630101) in GitLab 19.4.
- Support for Rust [added](https://gitlab.com/gitlab-org/gitlab/-/issues/630101) in GitLab 19.5.
- Support for custom rulesets [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279927) in GitLab 19.8.
- Custom sources, sinks, and sanitizers for default rules [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/281361) in GitLab 19.8.

GitLab Advanced SAST analyzes Dart, Kotlin, Objective-C, Rust, Scala, and Swift code by using
cross-file, cross-function taint analysis, which extends
[GitLab Advanced SAST](gitlab_advanced_sast.md) coverage to these languages.

Analysis of these languages runs as a separate CI/CD job, `gitlab-advanced-sast-ext`, that ships as
its own container image. No additional configuration is required. When GitLab Advanced SAST is
turned on, the job runs if the repository contains files with any of these extensions:

| Language      | File extensions |
|:--------------|:----------------|
| Dart          | `.dart`         |
| Kotlin        | `.kt`, `.kts`   |
| Objective-C   | `.m`            |
| Objective-C++ | `.mm`           |
| Rust          | `.rs`           |
| Scala         | `.scala`, `.sc` |
| Swift         | `.swift`        |

## Turn on analysis

Prerequisites:

- [Turn on GitLab Advanced SAST](gitlab_advanced_sast.md#turn-on-gitlab-advanced-sast).

These languages use the same enablement variable as the other supported languages:

```yaml
include:
  - template: Jobs/SAST.gitlab-ci.yml

variables:
  GITLAB_ADVANCED_SAST_ENABLED: "true"
```

When this variable is set and the repository contains files for one of these languages, GitLab adds
the `gitlab-advanced-sast-ext` job to the `test` stage of the pipeline.

## Turn off analysis

To turn off analysis of these languages while keeping GitLab Advanced SAST turned on for other
languages, add `gitlab-advanced-sast-ext` to the `SAST_EXCLUDED_ANALYZERS` variable:

```yaml
include:
  - template: Jobs/SAST.gitlab-ci.yml

variables:
  GITLAB_ADVANCED_SAST_ENABLED: "true"
  SAST_EXCLUDED_ANALYZERS: "gitlab-advanced-sast-ext"
```

To turn off GitLab Advanced SAST entirely, including these languages, set
`GITLAB_ADVANCED_SAST_ENABLED` to `"false"`.

If `GITLAB_ADVANCED_SAST_ENABLED` is set as a group CI/CD variable, a value in the project's
`.gitlab-ci.yml` file does not override it. To override a group variable, define a project CI/CD
variable with the same name. For more information, see
[CI/CD variable precedence](../../../ci/variables/_index.md#cicd-variable-precedence).

## Incremental scanning

Incremental scanning is turned on by default. The analyzer caches its taint analysis store between
pipeline runs, then re-analyzes only the files whose code changed or dependencies changed,
and reuses cached results for unchanged code.
This reduces scan times on large codebases where most code doesn't change
between commits.

For the other GitLab Advanced SAST languages, the equivalent feature is
[incremental scanning](gitlab_advanced_sast.md#incremental-scanning), which is turned off by default
and configured with different CI/CD variables.

The `gitlab-advanced-sast-ext` job carries the store across pipelines by using the job's `cache:`,
keyed by the branch with a fallback to the default branch.

Cache reuse requires the runner to have access to the previous cache.
If your instance uses multiple runners without [distributed caching](https://docs.gitlab.com/runner/configuration/autoscale/#distributed-runners-caching),
the store might not be available and the analyzer performs a full scan.

### Diff-based scanning

These languages do not support [diff-based scanning](gitlab_advanced_sast.md#diff-based-scanning).
When you set `ADVANCED_SAST_PARTIAL_SCAN` to `differential`, the `gitlab-advanced-sast-ext` job
runs an incremental scan instead, even if `GITLAB_ADVANCED_SAST_EXT_INCREMENTAL_ENABLED` is `"false"`.
Because the incremental scan covers every file, findings for these languages appear on the
 tab of the merge request security widget, not on the
 tab, and fixed vulnerabilities are reported.

### Turn off incremental scanning

To turn off incremental scanning and scan all code on every run, set the `GITLAB_ADVANCED_SAST_EXT_INCREMENTAL_ENABLED` variable
to `"false"`:

```yaml
include:
  - template: Jobs/SAST.gitlab-ci.yml

variables:
  GITLAB_ADVANCED_SAST_ENABLED: "true"
  GITLAB_ADVANCED_SAST_EXT_INCREMENTAL_ENABLED: "false"
```

### Turn off the cache

Turning off incremental scanning keeps the `cache:` active, so every pipeline still uploads and
downloads the store.
The store stays primed, so you can turn incremental scanning back on and reuse it immediately.

To also remove the cache cost from every pipeline, override the job with an empty `cache:`:

```yaml
include:
  - template: Jobs/SAST.gitlab-ci.yml

variables:
  GITLAB_ADVANCED_SAST_ENABLED: "true"

gitlab-advanced-sast-ext:
  cache: []
```

With the cache turned off, every pipeline runs a full scan and pays no cache cost.
Turning incremental scanning back on then requires one full scan to prime the store again.

## Customize rules

You can customize the default rules in the following ways:

- Disable them.
- Override their metadata.
- Replace or add to them with your own rules in Semgrep syntax.
- Add sources, sinks, and sanitizers to them.

Put these customizations in the `[gitlab-advanced-sast-ext]` section of
the [ruleset configuration file](customize_rulesets.md), `.gitlab/sast-ruleset.toml`. The
`gitlab-advanced-sast-ext` job ignores the `[gitlab-advanced-sast]` section.

For details and examples, see
[Customize GitLab Advanced SAST rules for additional languages](customize_rulesets.md#customize-gitlab-advanced-sast-rules-for-additional-languages).

## Vulnerability coverage

The analyzer traces untrusted input from sources to vulnerable sinks across files and functions.
In addition to general weakness types such as SQL injection and cleartext transmission of
sensitive information, it models iOS-specific APIs and data flows, including:

- Deep links and custom URL schemes as untrusted input sources.
- Keychain item accessibility classes.
- Storage of sensitive data in `UserDefaults`, the pasteboard, and local files.
- WebKit and UIWebView content loading.

For the complete list of weakness types the analyzer detects in each language, see
[Additional languages CWE coverage](advanced_sast_coverage.md#additional-languages-cwe-coverage).

## FIPS pipelines

A FIPS-enabled image is not available for these languages during the beta. As with the other
analyzers, a FIPS-compliant image is available only for GitLab Advanced SAST and the Semgrep-based
analyzer.

In pipelines that use [FIPS-enabled images](_index.md#fips-enabled-images), the
`gitlab-advanced-sast-ext` job still runs, and fails because it cannot pull a FIPS-enabled image.
To use SAST in a FIPS-compliant manner, [turn off the analysis](#turn-off-analysis).

## Offline environment

To run analysis of these languages in an offline environment, mirror the
`gitlab-advanced-sast-ext` analyzer image into your local registry before you run the scan.
The `gitlab-advanced-sast` image does not include this analyzer.
You must mirror this image separately.

To mirror the `gitlab-advanced-sast-ext` image, use the
[`Secure-Binaries.gitlab-ci.yml` template](https://gitlab.com/gitlab-org/gitlab/-/blob/master/lib/gitlab/ci/templates/Security/Secure-Binaries.gitlab-ci.yml).
This template includes a `gitlab-advanced-sast-ext` job that pulls the
`gitlab-advanced-sast-ext` image and pushes it to your registry.

Then set `SECURE_ANALYZERS_PREFIX` to your local registry, as described in
[running SAST in an offline environment](_index.md#running-sast-in-an-offline-environment).
The analyzer does not require network access during the scan.
[Incremental scanning](#incremental-scanning) uses the runner cache and works offline.

For more information about setting up an offline environment,
see [offline environments](../offline_deployments/_index.md).

## Known issues

During the beta, analysis of these languages has the following known issues:

- Findings are not fully deduplicated against findings from the Semgrep-based SAST analyzer. In
  Kotlin, Scala, and Swift files, some vulnerabilities might be reported twice.
