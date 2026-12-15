# Troubleshooting dependency scanning SBOM analyzer

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

When working with the dependency scanning SBOM analyzer, you might encounter the following issues.

## `403 Forbidden` error when you use a custom `CI_JOB_TOKEN`

The dependency scanning SBOM API might return a `403 Forbidden` error during the scan upload or download phase.

This happens because the dependency scanning SBOM API requires the default `CI_JOB_TOKEN` for authentication.
If you override the `CI_JOB_TOKEN` variable with a custom token (such as a project access token or personal access token),
the API cannot authenticate the request properly, even if the custom token has the `api` scope.

To resolve this issue, either:

- Recommended. Remove the `CI_JOB_TOKEN` override. Overriding predefined variables can cause unexpected behavior.
  See [CI/CD variables](../../../../ci/variables/_index.md#use-pipeline-variables) for more information.
- Use a different variable name. If you need to use a custom token for other purposes in your pipeline, store it in a different CI/CD variable, like `CUSTOM_ACCESS_TOKEN`,
  instead of overriding `CI_JOB_TOKEN`.

GitLab does not support [fine-grained job permissions](../../../../ci/jobs/fine_grained_permissions.md) for dependency scanning API endpoints, but [issue 578850](https://gitlab.com/gitlab-org/gitlab/-/issues/578850) proposes to add this feature.

## Warning: `grep: command not found`

The analyzer image contains minimal dependencies to decrease the image's attack surface.
As a result, utilities commonly found in other images, like `grep`, are missing from the image.
This may result in a warning like `/usr/bin/bash: line 3: grep: command not found` to appear in
the job log. This warning does not impact the results of the analyzer and can be ignored.

## Compliance framework compatibility

When using SBOM-based dependency scanning on GitLab Self-Managed instances, there are compatibility considerations with compliance frameworks:

- GitLab.com: The "Dependency scanning running" compliance control works correctly with SBOM-based dependency scanning.
- GitLab Self-Managed from 18.4: The "Dependency scanning running" compliance control may fail when using SBOM-based dependency scanning (`DS_ENFORCE_NEW_ANALYZER: 'true'`) because the traditional `gl-dependency-scanning-report.json` artifact is not generated.

Workaround for GitLab Self-Managed instances: If you need to pass compliance framework checks that require the "Dependency scanning running" control, you can use the `v2` template (`Jobs/Dependency-Scanning.v2.gitlab-ci.yml`), which generates both SBOM and dependency scanning reports.

For more information about compliance controls, see [GitLab compliance controls](../../../compliance/compliance_frameworks/_index.md#gitlab-compliance-controls).

## Resolution job fails but dependency scanning still runs

Because resolution jobs run automatically, they set `allow_failure: true`. If a resolution job fails, the
`dependency-scanning` job still runs. Depending on whether a lockfile is committed to the
repository, the scan either uses the committed file or falls back to
[manifest fallback](_index.md#manifest-fallback) if enabled.

Check [known limitations](_index.md#dependency-resolution-limitations) to verify if your use case is supported.

To investigate a resolution failure, check the CI/CD job log of the failing resolution job.
The log includes the output of the DS analyzer service container execution and the output
of the build tool commands. If the service log is not visible, you can set `CI_DEBUG_SERVICES` to `"true"`
to [capture service container logs](../../../../ci/services/_index.md#capturing-service-container-logs).

If necessary, you can [disable dependency resolution](_index.md#disable-dependency-resolution) and
use a manually generated lockfile instead.

## Warning: SBOM is marked as an incomplete dependency graph

The `dependency-scanning` job succeeds, but the CI/CD job log contains a warning similar to:

```plaintext
gradle could not resolve ["commons-collections:commons-collections" "org.apache.logging.log4j:log4j-core"] in lib/gradle.graph.txt: the SBOM is missing these dependencies and is marked as an incomplete dependency graph
```

For a `gradle-html-dependency-report.js` file, the warning starts with `project has dependency resolution failures`.

This warning means that Gradle could not resolve some dependencies when the dependency graph
export was generated.
Gradle exits successfully in this case, so the job that generated the export also succeeds.
For the effect on the scan results, see
[incomplete dependency graphs](_index.md#incomplete-dependency-graphs).

Common causes are:

- The repository that hosts the dependency is unreachable from the job, or requires credentials
  that the job does not have.
- The dependency, or the requested version, does not exist in the repositories configured for the project.

To resolve this issue:

1. Find the reason for the failure. The output of `gradle dependencies` does not include the reason.
   To print the reason, run the `dependencyInsight` task in the same environment as the job
   that generated the dependency graph export:

   ```shell
   gradle dependencyInsight --dependency <group>:<name> --configuration <configuration>
   ```

   The configuration is the section of the dependency graph export that lists the dependency as `FAILED`,
   for example, `runtimeClasspath`.
   For a subproject, run `gradle :<subproject>:dependencyInsight` with the same options.

1. Fix the cause. For example, correct the dependency coordinates, or give the job access to
   the repository and the credentials the repository requires.
   If the [dependency resolution](_index.md#dependency-resolution) job cannot access the repository,
   [generate `gradle.graph.txt` in your own build job](_index.md#gradle-dependencies-task) instead.
1. Run a new pipeline.
   When Gradle resolves all dependencies, the warning is not logged and the SBOM is not marked as incomplete.

## Dependency scanning job succeeds but produces no reports

If the dependency scanning job completes successfully but does not produce any SBOM or dependency
scanning report artifacts, the project likely does not contain any
[supported file](_index.md#supported-languages-and-files).

Check the CI/CD job log for a warning message similar to:

```plaintext
No compatible file found in <directory>.
```

To resolve this issue, add a supported lockfile or dependency graph export to your project. For instructions, see
[Create lockfile or dependency graph export manually](_index.md#create-lockfile-or-dependency-graph-export-manually).

## Dependency scanning job does not run when `DS_SKIP_IF_NO_SUPPORTED_FILES` is set

If `DS_SKIP_IF_NO_SUPPORTED_FILES` is set to `"true"` and the `dependency-scanning` job does not
appear in the pipeline, a [supported file](_index.md#supported-languages-and-files) was not detected in the project.

Some files that trigger a [dependency resolution](_index.md#dependency-resolution) job might not
trigger the dependency scanning job because they are not supported. For example, `settings.gradle`,
`setup.cfg`, `pyproject.toml`, or `requirements.in` are not supported directly.

To resolve this issue, do one of the following:

- Set `DS_SKIP_IF_NO_SUPPORTED_FILES` to `"false"` or leave it unset so the dependency scanning
  job runs unconditionally.
- Commit a [supported file](_index.md#supported-languages-and-files) to the repository, for example
  a generated lockfile or dependency graph export.

## Error: `failed to verify certificate: x509: certificate signed by unknown authority`

When the dependency scanning analyzer connects to a host the following error might occur. The cause of this
error is that the certificate used by the dependency scanning analyzer is not trusted by the host.

```plaintext
failed to verify certificate: x509: certificate signed by unknown authority
```

To resolve this issue, provide the self-signed certificate in the `ADDITIONAL_CA_CERT_BUNDLE` CI/CD variable.
This certificate will then be used by the dependency scanning analyzer when connecting to the host.

The value of the `ADDITIONAL_CA_CERT_BUNDLE` environment variable must be the certificate itself:

```yaml
include:
  - template: Jobs/Dependency-Scanning.v2.gitlab-ci.yml

dependency-scanning:
  variables:
    ADDITIONAL_CA_CERT_BUNDLE: |
      -----BEGIN CERTIFICATE-----
      <...>
      -----END CERTIFICATE-----
  before_script:
    - echo "$ADDITIONAL_CA_CERT_BUNDLE" > /tmp/cacert.pem
    - export SSL_CERT_FILE="/tmp/cacert.pem"
```

## Error: image is not present on list of allowed images

When runners enforce
[`allowed_images`](https://docs.gitlab.com/runner/executors/kubernetes/#restrict-docker-images-and-services) to restrict
which container images can run, the dependency scanning job fails at environment preparation with an
error like:

```plaintext
ERROR: The "registry.gitlab.com/security-products/dependency-scanning:2" image is not present on list of allowed images:
- my-registry.example.com/**/*:*
Please check runner's allowed_images configuration: https://docs.gitlab.com/runner/configuration/advanced-configuration/
ERROR: Job failed (system failure): prepare environment: setting up build pod: building build container: disallowed image.
```

This error occurs when the effective image used by the dependency scanning job does not match
any pattern in the runner's `allowed_images` list. The effective image is the final resolved value
after all CI/CD variable expansion and template overrides are applied.

Common causes:

- The v2 template's default image (`registry.gitlab.com/security-products/dependency-scanning:2`)
  is used because the image override variable was not applied correctly. For more information, see
  [variable precedence in the v2 template](_index.md#variable-precedence-in-the-v2-template).
- The image override variable (for example, `SECURE_ANALYZERS_PREFIX` or `DS_ANALYZER_IMAGE`) is
  [protected](_index.md#avoid-marking-image-variables-as-protected) and not available in merge request
  pipelines from non-protected feature branches.
- The `allowed_images` pattern does not match the mirrored image path.

To resolve this issue:

1. Check the job log for the line `Using Kubernetes executor with image ...`
   (or `Using Docker executor with image ...`). This
   shows the actual image the runner attempted to use. If it shows
   `registry.gitlab.com/security-products/dependency-scanning:2` instead of your mirrored image,
   the override is not being applied.

1. Mirror the dependency scanning analyzer image to your internal registry. For the commands, see the
   [reference configuration for mirrored registries](_index.md#reference-configuration-for-mirrored-registries-and-merge-request-policies).

   If your project uses [dependency resolution](_index.md#dependency-resolution), you must also
   mirror the resolution images (for example,
   `registry.gitlab.com/security-products/dependency-resolution/ubi9/openjdk-21:1` for Maven).
   Override these using the `maven_resolution_image`, `python_resolution_image`, or
   `gradle_resolution_image` spec inputs.

1. Use one of the approaches described in
   [Override the analyzer image for mirrored registries](_index.md#override-the-analyzer-image-for-mirrored-registries)
   to point the dependency scanning job to your mirrored image.

1. Ensure the runner's `allowed_images` configuration matches the final resolved image path.
   For example:

   ```toml
   # config.toml
   [[runners]]
     [runners.docker]
       allowed_images = ["my-registry.example.com/**/*:*"]
   ```

   For Kubernetes executors, the configuration is similar:

   ```toml
   [[runners]]
     [runners.kubernetes]
       allowed_images = ["my-registry.example.com/**/*:*"]
   ```

   The pattern must match the fully resolved image path, not the CI/CD variable reference.
   For example, if your image resolves to
   `my-registry.example.com/gitlab/security-products/dependency-scanning:2`, the pattern
   `my-registry.example.com/**/*:*` matches it.

1. Run a merge request pipeline and verify that:
   - The job log shows `Using Kubernetes executor with image my-registry.example.com/...`
     (your mirrored image, not the GitLab registry default).
   - The job passes environment preparation without `allowed_images` errors.
   - The job produces the expected artifacts (`gl-sbom-*.cdx.json` and
     `gl-dependency-scanning-report.json`).

## Only dependency scanning runs in merge request pipelines, other jobs appear skipped

By default, the `Dependency-Scanning.v2.gitlab-ci.yml` template runs the dependency scanning job in
merge request pipelines. If your project does not use merge request pipelines for other jobs, this
causes only the dependency scanning job to appear in the merge request pipeline, while all other
jobs run in a separate branch pipeline. To disable this behavior, see
[Disable MR pipelines for dependency scanning](_index.md#disable-merge-request-pipelines-for-dependency-scanning).

If the template is injected by a pipeline execution policy, this issue occurs even when a project
or group variable sets `AST_ENABLE_MR_PIPELINES: "false"`. Pipeline execution policies run in
isolation by default, so the policy job doesn't receive that value. An unset variable defaults to
`"true"`, and the job runs in merge request pipelines regardless of the project or group setting.

The workaround is to set `AST_ENABLE_MR_PIPELINES: "false"` directly in the policy CI/CD
configuration. For more information, including how to use the project or group value instead, see
[CI/CD variables](../../policies/pipeline_execution_policies.md#cicd-variables).

## Findings show `Unknown` severity and no CVSS vector

A finding might show a severity of `Unknown` and no Common Vulnerability Scoring System (CVSS)
vector, even though the advisory for that vulnerability has a severity assigned.

Severity and CVSS data come from the [GitLab advisory database](../../gitlab_advisory_database/_index.md)
rather than from the analyzer. This data is written to the finding each time a scan creates or updates
it. If the advisory data was incomplete when that happened, the finding keeps the `Unknown`
severity until a later scan updates it.

To update an affected finding, run a new dependency scanning job on the default branch.

## Packages of a third-party SBOM are missing or show an unknown location

The dependency list shows no packages, fewer than the SBOM records, or the location  for them.

This issue has the following causes:

| Cause | What to check |
|-------|---------------|
| The SBOM fails the CycloneDX schema. | The  alert lists the error. |
| The job did not succeed, or the pipeline did not run on the default branch. | The job and the pipeline. |
| The feature flag is not enabled for the project of the job. | GitLab lists each component of type `library` with no path, skips components of type `framework`, and shows the entry `Required GitLab CycloneDX properties are missing` in the alert. Check the flag. |
| GitLab skips a component. | The [special cases](sbom_support.md#special-cases-and-defaults) describe which components. |
| The tool records no file that GitLab reads. | GitLab lists the package at the default location. |
| A later pipeline replaced the rows. | The special cases describe a GitLab analyzer SBOM and a third-party SBOM in different pipelines. |

## Findings of a third-party SBOM are missing from the vulnerability report

The dependency list shows the packages of the SBOM, but the vulnerability report shows no findings from it.

This issue has the following causes:

| Cause | What to check |
|-------|---------------|
| The feature flag is not enabled for the project of the job. | GitLab creates no findings from the `vulnerabilities` entries. Check the flag. |
| The SBOM has no `vulnerabilities` array. | Check that the tool records the array. |
| The job uploads a `dependency_scanning` report with the CycloneDX report, or the SBOMs of several tools. | Upload each third-party SBOM from a job of its own. The special cases describe both. |
| No entry names a component that GitLab lists, or the `id` of the entry is unusable. | Check that the entries name components that the dependency list shows. The special cases describe the unusable `id`. |
| The SBOM has `gitlab:` properties in `metadata.properties`. | The SBOM is a GitLab analyzer SBOM. |
| A finding that GitLab created from a GitLab analyzer SBOM in the same pipeline reports the same identifier at the same file and package. | GitLab marks the third-party finding as a duplicate and does not list it. |

## Packages and findings of a third-party SBOM stay after the feature flag is turned off

The dependency list shows the packages, and the vulnerability report shows the findings, of a third-party SBOM after the feature flag is turned off for the project of the job.

The packages stay until GitLab ingests the next pipeline on the default branch, which replaces them.
The findings stay because later pipelines store no scan for the tool,
so nothing marks the findings as no longer detected.
To remove the findings, dismiss them in the vulnerability report.
To have GitLab mark them as no longer detected instead, before you turn the feature flag off, run a pipeline on the default branch that uploads an SBOM with an empty `vulnerabilities` array and the same tool name in `metadata.tools`.
For more information, see the special cases.
