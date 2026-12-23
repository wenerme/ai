# Debugging CI/CD pipelines

Configuration validation, warnings, errors, and troubleshooting.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

GitLab provides several tools to help make it easier to debug your CI/CD configuration.

If you are unable to resolve pipeline issues, you can get help from:

- The [GitLab community forum](https://forum.gitlab.com/)
- GitLab [Support](https://support.gitlab.com/)

If you are having issues with a specific CI/CD feature, see the related troubleshooting section
for that feature:

- [Caching](caching/_index.md#troubleshooting)
- [CI/CD job tokens](jobs/ci_job_token.md#troubleshooting)
- [Container registry](../user/packages/container_registry/troubleshoot_container_registry.md)
- [Docker](docker/docker_build_troubleshooting.md)
- [Downstream pipelines](pipelines/downstream_pipelines_troubleshooting.md)
- [Environments](environments/_index.md#troubleshooting)
- [GitLab Runner](https://docs.gitlab.com/runner/faq/)
- [ID tokens](secrets/id_token_authentication.md#troubleshooting)
- [Jobs](jobs/job_troubleshooting.md)
- [Job artifacts](jobs/job_artifacts_troubleshooting.md)
- [Merge request pipelines](pipelines/mr_pipeline_troubleshooting.md),
  [merged results pipelines](pipelines/merged_results_pipelines.md#troubleshooting),
  and [merge trains](pipelines/merge_trains.md#troubleshooting)
- [Pipeline editor](pipeline_editor/_index.md#troubleshooting)
- [Variables](variables/variables_troubleshooting.md)
- [YAML `includes` keyword](yaml/includes.md#troubleshooting)
- [YAML `script` keyword](yaml/script_troubleshooting.md)

## Debugging techniques

### Verify syntax

An early source of problems can be incorrect syntax. The pipeline shows a `yaml invalid`
badge and does not start running if any syntax or formatting problems are found.

#### Edit `.gitlab-ci.yml` with the pipeline editor

The [pipeline editor](pipeline_editor/_index.md) is the recommended editing
experience (rather than the single file editor or the Web IDE). It includes:

- Code completion suggestions that ensure you are only using accepted keywords.
- Automatic syntax highlighting and validation.
- The [CI/CD configuration visualization](pipeline_editor/_index.md#visualize-cicd-configuration),
  a graphical representation of your `.gitlab-ci.yml` file.

#### Edit `.gitlab-ci.yml` locally

If you prefer to edit your pipeline configuration locally, you can use the
GitLab CI/CD schema in your editor to verify basic syntax issues. Any
[editor with Schemastore support](https://www.schemastore.org/) uses
the GitLab CI/CD schema by default.

If you need to link to the schema directly, use this URL:

```plaintext
https://gitlab.com/gitlab-org/gitlab/-/blob/master/app/assets/javascripts/editor/schema/ci.json
```

To see the full list of custom tags covered by the CI/CD schema, check the
latest version of the schema.

#### Verify syntax with CI Lint tool

You can use the [CI Lint tool](yaml/lint.md) to verify that the syntax of a CI/CD configuration
snippet is correct. Paste in full `.gitlab-ci.yml` files or individual job configurations,
to verify the basic syntax.

When a `.gitlab-ci.yml` file is present in a project, you can also use the CI Lint
tool to [simulate the creation of a full pipeline](yaml/lint.md#simulate-a-pipeline).
It does deeper verification of the configuration syntax.

### Use pipeline names

Use [`workflow:name`](yaml/_index.md#workflowname) to give names to all your pipeline types,
which makes it easier to identify pipelines in the pipelines list. For example:

```yaml
variables:
  PIPELINE_NAME: "Default pipeline name"

workflow:
  name: '$PIPELINE_NAME'
  rules:
    - if: '$CI_PIPELINE_SOURCE == "merge_request_event"'
      variables:
        PIPELINE_NAME: "Merge request pipeline"
    - if: '$CI_PIPELINE_SOURCE == "schedule" && $PIPELINE_SCHEDULE_TYPE == "hourly_deploy"'
      variables:
        PIPELINE_NAME: "Hourly deployment pipeline"
    - if: '$CI_PIPELINE_SOURCE == "schedule"'
      variables:
        PIPELINE_NAME: "Other scheduled pipeline"
    - if: '$CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH'
      variables:
        PIPELINE_NAME: "Default branch pipeline"
    - if: '$CI_COMMIT_BRANCH =~ /^\d{1,2}\.\d{1,2}-stable$/'
      variables:
        PIPELINE_NAME: "Stable branch pipeline"
```

### CI/CD variables

#### Verify variables

A key part of troubleshooting CI/CD is to verify which variables are present in a
pipeline, and what their values are. A lot of pipeline configuration is dependent
on variables, and verifying them is one of the fastest ways to find the source of
a problem.

[Export the full list of variables](variables/variables_troubleshooting.md#list-all-variables)
available in each problematic job. Check if the variables you expect are present,
and check if their values are what you expect.

#### Use variables to add flags to CLI commands

You can define CI/CD variables that are not used in standard pipeline runs, but can
be used for debugging on demand. If you add a variable, you can set its value during
manual runs of the [pipeline](pipelines/_index.md#run-a-pipeline-manually) or [individual job](jobs/job_control.md#run-a-manual-job)
to modify the command's behavior. For example:

```yaml
my-flaky-job:
  variables:
    DEBUG_VARS: ""
  script:
    - my-test-command $DEBUG_VARS /test-dirs
```

In this example, `DEBUG_VARS` is blank by default in standard pipelines. If you need to
debug the job's behavior, run the pipeline manually and set `DEBUG_VARS` to `--verbose`
for additional output.

### Dependencies

Dependency-related issues are another common source of unexpected issues in pipelines.

#### Verify dependency versions

To validate that the correct versions of dependencies are being used in jobs, you can
output them before running the main script commands. For example:

```yaml
job:
  before_script:
    - node --version
    - yarn --version
  script:
    - my-javascript-tests.sh
```

#### Pin versions

While you might want to always use the latest version of a dependency or image,
an update could include breaking changes unexpectedly. Consider pinning
key dependencies and images to avoid surprise changes. For example:

```yaml
variables:
  ALPINE_VERSION: '3.18.6'

job1:
  image: alpine:$ALPINE_VERSION  # This will never change unexpectedly
  script:
    - my-test-script.sh

job2:
  image: alpine:latest  # This might suddenly change
  script:
    - my-test-script.sh
```

You should still regularly check the dependency and image updates, as there might be
important security updates. Then you can manually update the version as part of a process that
verifies the updated image or dependency still works with your pipeline.

### Verify job output

#### Make output verbose

You can use `--silent` to reduce the amount of output in a job log. However, this can make it
difficult to identify what went wrong in a job. Consider using `--verbose` when possible,
which shows more detail about what a command is doing.

```yaml
job1:
  script:
    - my-test-tool --silent         # If this fails, it might be impossible to identify the issue.
    - my-other-test-tool --verbose  # This command will likely be easier to debug.
```

#### Save output and reports as artifacts

Some tools might generate files that are only needed while the job is running,
but the content of these files could be used for debugging. You can save them for
later analysis with [`artifacts`](yaml/_index.md#artifacts):

```yaml
job1:
  script:
    - my-tool --json-output my-output.json
  artifacts:
    paths:
      - my-output.json
```

Reports configured with [`artifacts:reports`](yaml/artifacts_reports.md) are not available
for download by default, but could also contain information to help with debugging.
Use the same technique to make these reports available for inspection:

```yaml
job1:
  script:
    - rspec --format RspecJunitFormatter --out rspec.xml
  artifacts:
    reports:
      junit: rspec.xml
    paths:
      - rspec.xmp
```

> [!warning]
> Do not save tokens, passwords, or other sensitive information in artifacts,
> as they could be viewed by any user with access to the pipelines.

### Run the job's commands locally

You can use a tool like [Rancher Desktop](https://rancherdesktop.io/) or similar alternatives
to run the job's container image on your local machine. Then, run the job's `script` commands
in the container and verify the behavior.

### Troubleshoot a failed job with Root Cause Analysis

You can use GitLab Duo Root Cause Analysis in GitLab Duo Chat to [troubleshoot failed CI/CD jobs](../user/gitlab_duo_chat/examples.md#troubleshoot-failed-cicd-jobs-with-root-cause-analysis).

## Job configuration issues

Many common pipeline issues can be fixed by analyzing the behavior of the `rules`
or `only/except` configuration. This configuration is used to [control when jobs are added to a pipeline](jobs/job_control.md).
You shouldn't use these two configurations in the same pipeline, as they behave differently.
It's hard to predict how a pipeline runs with this mixed behavior. `rules` is the preferred
choice for controlling jobs, as `only` and `except` are no longer being actively developed.

If your `rules` or `only/except` configuration makes use of [predefined variables](variables/predefined_variables.md)
like `CI_PIPELINE_SOURCE`, `CI_MERGE_REQUEST_ID`, you should [verify them](#verify-variables)
as the first troubleshooting step.

### Jobs or pipelines don't run when expected

The `rules` or `only/except` keywords are what determine whether or not a job is
added to a pipeline. If a pipeline runs, but a job is not added to the pipeline,
it's usually due to `rules` or `only/except` configuration issues.

If a pipeline does not seem to run at all, with no error message, it may also be
due to `rules` or `only/except` configuration, or the `workflow: rules` keyword.

If you are converting from `only/except` to the `rules` keyword, you should check
the [`rules` configuration details](yaml/_index.md#rules) carefully. The behavior
of `only/except` and `rules` is different and can cause unexpected behavior when migrating
between the two.

The [common `if` clauses for `rules`](jobs/job_rules.md#common-if-clauses-with-predefined-variables)
can be very helpful for examples of how to write rules that behave the way you expect.

If a pipeline contains only jobs in the `.pre` or `.post` stages, it does not run.
There must be at least one other job in a different stage.

### Unexpected behavior when `.gitlab-ci.yml` file contains a byte order mark (BOM)

A [UTF-8 Byte-Order Mark (BOM)](https://en.wikipedia.org/wiki/Byte_order_mark) in
the `.gitlab-ci.yml` file or other included configuration files can lead to incorrect
pipeline behavior. The byte order mark affects parsing of the file. As a result, some
configuration might be ignored, jobs might be missing, and variables could have the wrong values.
Some text editors could insert a BOM character if configured to do so.

If your pipeline has confusing behavior, you can check for the presence of BOM characters
with a tool capable of displaying them. The pipeline editor cannot display the characters,
so you must use an external tool. See [issue 354026](https://gitlab.com/gitlab-org/gitlab/-/issues/354026)
for more details.

### A job with the `changes` keyword runs unexpectedly

A common reason a job is added to a pipeline unexpectedly is because the `changes`
keyword always evaluates to true in certain cases. For example, `changes` is always
true in certain pipeline types, including scheduled pipelines and pipelines for tags.

The `changes` keyword is used in combination with [`only/except`](yaml/deprecated_keywords.md#onlychanges--exceptchanges)
or [`rules`](yaml/_index.md#ruleschanges). It's recommended to only use `changes` with
`if` sections in `rules` or `only/except` configuration that ensures the job is only added to
branch pipelines or merge request pipelines.

### Two pipelines run at the same time

Two pipelines can run when pushing a commit to a branch that has an open merge request
associated with it. Usually one pipeline is a merge request pipeline, and the other
is a branch pipeline.

This situation is usually caused by the `rules` configuration, and there are several ways to
[prevent duplicate pipelines](jobs/job_rules.md#avoid-duplicate-pipelines).

### No pipeline or the wrong type of pipeline runs

Before a pipeline can run, GitLab evaluates all the jobs in the configuration and tries
to add them to all available pipeline types. A pipeline does not run if no jobs are added
to it at the end of the evaluation.

If a pipeline did not run, it's likely that all the jobs had `rules` or `only/except` that
blocked them from being added to the pipeline.

If the wrong pipeline type ran, then the `rules` or `only/except` configuration should
be checked to make sure the jobs are added to the correct pipeline type. For
example, if a merge request pipeline did not run, the jobs may have been added to
a branch pipeline instead.

It's also possible that your [`workflow: rules`](yaml/_index.md#workflow) configuration
blocked the pipeline, or allowed the wrong pipeline type.

If you are using pull mirroring, you can check the [troubleshooting entry for pull mirroring pipelines](../user/project/repository/mirror/troubleshooting.md#pull-mirroring-is-not-triggering-pipelines).

### Pipeline with many jobs fails to start

A Pipeline that has more jobs than the instance's defined [CI/CD limits](../administration/cicd/limits.md#maximum-number-of-jobs-in-a-pipeline)
fails to start.

To reduce the number of jobs in a single pipeline, you can split your `.gitlab-ci.yml`
configuration into more independent [parent-child pipelines](pipelines/pipeline_architectures.md#parent-child-pipelines).

## Pipeline warnings

Pipeline configuration warnings are shown when you:

- [Validate configuration with the CI Lint tool](yaml/lint.md).
- [Manually run a pipeline](pipelines/_index.md#run-a-pipeline-manually).

### `Job may allow multiple pipelines to run for a single action` warning

When you use [`rules`](yaml/_index.md#rules) with a `when` clause without an `if`
clause, multiple pipelines may run. Usually this occurs when you push a commit to
a branch that has an open merge request associated with it.

To [prevent duplicate pipelines](jobs/job_rules.md#avoid-duplicate-pipelines), use
[`workflow: rules`](yaml/_index.md#workflow) or rewrite your rules to control
which pipelines can run.

## Pipeline errors

### Error: `Pipeline creation timed out while evaluating rules`

When a pipeline is created, GitLab evaluates the [`rules`](yaml/_index.md#rules) of every job
defined in the configuration, including jobs that `rules` exclude from the pipeline.
If this evaluation takes too long, the pipeline fails with a `seed_timeout` error and this message:

```plaintext
Pipeline creation timed out while evaluating rules.
Pipelines with many jobs defined in the configuration can take longer to evaluate.
```

To resolve this error, reduce the number of jobs defined in the configuration.
For example, remove jobs that `rules` always exclude, or use fewer
[`parallel:matrix`](yaml/_index.md#parallelmatrix) combinations.

On GitLab Self-Managed, administrators can change the timeout with the
`GITLAB_CI_PIPELINE_SEED_TIMEOUT_SECONDS` [environment variable](../administration/environment_variables.md).

### Error: `The number of jobs defined in the configuration exceeds the limit`

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/273615) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `ci_pipeline_job_candidates_limit`. Disabled by default.
- [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/work_items/642757) in GitLab 19.8.

> [!flag]
> The availability of this limit is controlled by a feature flag.
> For more information, see the history.

An instance administrator can define a [maximum number of jobs](../administration/cicd/limits.md#maximum-number-of-jobs-defined-in-a-pipeline-configuration)
per pipeline, including jobs that `rules` exclude from the pipeline. On GitLab.com, the limit is 3000 jobs.
On GitLab Self-Managed and GitLab Dedicated, the limit is disabled by default.
If the configuration defines more jobs than the limit, the pipeline fails with this error.

To resolve this error, reduce the number of jobs defined in the configuration:

- Remove jobs that `rules` always exclude.
- Move jobs that run only in some pipelines to a separate file, and include the file
  with [`include:rules`](yaml/includes.md#use-rules-with-include).
- Split the configuration with [parent-child pipelines](pipelines/downstream_pipelines.md#parent-child-pipelines).

### Error: `Identity verification is required in order to run CI jobs`

- Tier: Free
- Offering: GitLab.com

- Identity verification for service accounts [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280356) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `identity_verification_service_accounts`. Disabled by default.

> [!flag]
> The availability of identity verification for service accounts is controlled by a feature flag.
> For more information, see the history.

When using GitLab-hosted runners on GitLab.com with a free plan,
if you see an error message that says `Identity verification is required in order to run CI jobs`,
you must complete identity verification.

This requirement helps prevent abuse of free compute resources.
Depending on your risk score, you may need to verify your email, phone number, or add a payment method.
For more information, see [identity verification](../security/identity_verification.md).

To complete validation:

1. In the alert banner, select .
1. When prompted, follow the identity verification steps.
   You might be required to verify your phone number or add a payment method.
1. Create a new commit or manually trigger a new pipeline.

Alternatively, you can:

- Upgrade to a paid plan.
- Purchase additional compute minutes for your namespace.
- Use project or group runners instead of GitLab-hosted runners.
- Ask your group owner to set up self-managed runners.

If a project or group access token triggered the pipeline,
the user who created the token must complete identity verification.
If that user no longer exists or is banned, a verified user must create a new access token.

If a service account triggered the pipeline:

- If a user created the service account, that user must complete identity verification.
  If that user no longer exists or is banned, a verified user must create a new service account.
- If GitLab created the service account, a user with the Owner role for the top-level group,
  or the owner of the personal namespace, must complete identity verification.

If a GitLab Duo flow triggered the pipeline, the pipeline can also run when the user
who triggered the flow has completed identity verification.

### `A CI/CD pipeline must run and be successful before merge` message

This message is shown if the [](../user/project/merge_requests/auto_merge.md#require-a-successful-pipeline-for-merge)
setting is enabled in the project and a pipeline has not yet run successfully.
This also applies if the pipeline has not been created yet, or if you are waiting
for an external CI service.

If you don't use pipelines for your project, then you should disable
so you can accept merge requests.

### `Checking ability to merge automatically` message

If your merge request is stuck with a `Checking ability to merge automatically`
message that does not disappear after a few minutes, you can try one of these workarounds:

- Refresh the merge request page.
- Close & Re-open the merge request.
- Rebase the merge request with the [`/rebase` quick action](../user/project/quick_actions.md#rebase).
- If you have already confirmed the merge request is ready to be merged, you can merge
  it with the `/merge` quick action.

### `Checking pipeline status` message

This message displays with a spinning status icon () when the merge request
cannot show a pipeline for the latest commit yet. This might be because:

- GitLab hasn't finished creating the pipeline yet.
- Your project uses an active CI integration, like Jenkins, and GitLab hasn't heard back from the service yet.
- The latest commit has a pipeline, but you do not have permission to view it.
  For example, the source branch is in a private fork.

After the pipeline is created, the message updates with the pipeline status.

If the message doesn't go away, and none of these causes apply, see
[`No pipeline ran for the latest commit` message](#no-pipeline-ran-for-the-latest-commit-message).

### `No pipeline ran for the latest commit` message

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/263632) in GitLab 19.7 [with a feature flag](../administration/feature_flags/_index.md) named `show_missing_mr_pipeline_state`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/282140) in GitLab 19.8. Feature flag `show_missing_mr_pipeline_state` removed.

This message displays in the merge request when the latest commit has no pipeline,
and GitLab is not creating one. It displays only if the merge request had a pipeline before,
or if the [](../user/project/merge_requests/auto_merge.md#require-a-successful-pipeline-for-merge)
setting is enabled. Previously, the merge request showed
[`Checking pipeline status`](#checking-pipeline-status-message) in these cases.
If your project uses an active CI integration, like Jenkins, the merge request
still shows `Checking pipeline status`.

This might be because:

- You are using CI/CD pipelines in your project, but your configuration prevented a pipeline from running
  for the latest commit. For example, [`workflow:rules`](yaml/workflow.md) or [`rules`](yaml/_index.md#rules)
  filtered out the pipeline.
- Pipelines in the project only run manually.
- The latest commit has no CI/CD configuration. A `[ci skip]` commit message or push option
  doesn't change this, unless [skipped pipelines are considered successful](../user/project/merge_requests/auto_merge.md#allow-merge-after-skipped-pipelines).
  In that case, with `[ci skip]`, GitLab creates a skipped pipeline instead.
- The latest pipeline was deleted.
- The project [skips branch pipelines for merge requests](pipelines/settings.md#skip-branch-pipelines-for-merge-requests),
  and only a branch pipeline ran.
  Branch pipelines do not count as an earlier pipeline for the merge request.
  If no merge request pipeline ran for an earlier commit, this message displays
  only if  is enabled.
- Your project does not use CI/CD pipelines, but the
  [](../user/project/merge_requests/auto_merge.md#require-a-successful-pipeline-for-merge)
  setting is enabled.

To resolve this:

1. Check your CI/CD configuration, including `workflow:rules` and job `rules`,
   to confirm that a pipeline can run for the source branch and the latest commit.
1. If pipelines only run manually, [run a pipeline](pipelines/_index.md#run-a-pipeline-manually) for the merge request.
   After the pipeline is created, the message updates with the pipeline status.
1. If your project does not use CI/CD pipelines, clear the  checkbox.

### `Project <group/project> not found or access denied` message

This message is shown if configuration is added with [`include`](yaml/_index.md#include) and either:

- The configuration refers to a project that can't be found.
- The user that is running the pipeline is unable to access any included projects.

To resolve this, check that:

- The path of the project is in the format `my-group/my-project` and does not include
  any folders in the repository.
- The user running the pipeline is a [member of the projects](../user/project/members/_index.md#add-users-to-a-project)
  that contain the included files. Users must also have the [permission](../user/permissions.md#project-cicd)
  to run CI/CD jobs in the same projects.

### `The parsed YAML is too big` message

This message displays when the YAML configuration is too large or nested too deeply.
YAML files with a large number of includes, and thousands of lines overall, are
more likely to hit this memory limit. For example, a YAML file that is 200 kb is
likely to hit the default memory limit.

To reduce the configuration size, you can:

- Check the length of the expanded CI/CD configuration in the pipeline editor's
  [Full configuration](pipeline_editor/_index.md#view-full-configuration) tab. Look for
  duplicated configuration that can be removed or simplified.
- Move long or repeated `script` sections into standalone scripts in the project.
- Use [parent and child pipelines](pipelines/downstream_pipelines.md#parent-child-pipelines) to move some
  work to jobs in an independent child pipeline.

On GitLab Self-Managed, you can [increase the size limits](../administration/cicd/limits.md#maximum-size-and-depth-of-cicd-configuration-yaml-files).

### `500` error when editing the `.gitlab-ci.yml` file

A loop of included configuration files can cause a `500` error when editing the `.gitlab-ci.yml` file
with the [web editor](../user/project/repository/web_editor.md).

Ensure that included configuration files do not create a loop of references to each other.

### `Failed to pull image` messages

A runner might return a `Failed to pull image` message when trying to pull a container image
in a CI/CD job.

The runner authenticates with a [CI/CD job token](jobs/ci_job_token.md)
when fetching a container image defined with [`image`](yaml/_index.md#image)
from another project's container registry.

If the job token settings prevent access to the other project's container registry,
the runner returns an error message.

For example:

- ```plaintext
  WARNING: Failed to pull image with policy "always": Error response from daemon: pull access denied for registry.example.com/path/to/project, repository does not exist or may require 'docker login': denied: requested access to the resource is denied
  ```

- ```plaintext
  WARNING: Failed to pull image with policy "": image pull failed: rpc error: code = Unknown desc = failed to pull and unpack image "registry.example.com/path/to/project/image:v1.2.3": failed to resolve reference "registry.example.com/path/to/project/image:v1.2.3": pull access denied, repository does not exist or may require authorization: server message: insufficient_scope: authorization failed
  ```

These errors can happen if the following are both true:

- The [](jobs/ci_job_token.md#control-job-token-access-to-your-project)
  is enabled in the private project hosting the image.
- The job attempting to fetch the image is running in a project that is not listed in
  the private project's allowlist.

To resolve this issue, add any project with CI/CD jobs that fetch images from the container
registry to the target project's [job token allowlist](jobs/ci_job_token.md#add-a-group-or-project-to-the-job-token-allowlist).

These errors might also happen when trying to use a [project access token](../user/project/settings/project_access_tokens.md)
to access images in another project. Project access tokens are scoped to one project,
and therefore cannot access images in other projects. You must use [a different token type](../security/tokens/_index.md)
with wider scope.

#### Random or intermittent `Failed to pull image` errors

You might experience intermittent `Failed to pull image` errors in your CI/CD jobs.

This issue can occur when users have different permissions to access images, combined with how runners cache those images.
Bot users are commonly affected because they often have different permissions than other project members.

For example, your pipeline images might be hosted in a container registry in a different project.
If all users can access both projects, this is not a problem. However, if a user (like a bot user)
cannot access the project hosting the images, they can get `Failed to pull image` errors.

The error becomes intermittent when the runner successfully fetches and caches the image
for a user with permission to access the image. This runner now has the image available
and does not need to access the other project to fetch the image. All users, including users
without access to the other project, can run CI/CD jobs with this image. However, if the runner
has never fetched and cached the image, users without permission to access the image project
get the `Failed to pull image` error.

To resolve this issue, make sure all users that run pipelines, including bot users,
can access the project that hosts the pulled images.

### `Something went wrong on our end` message or `500` error when running a pipeline

You might receive the following pipeline errors:

- A `Something went wrong on our end` message when pushing or creating merge requests.
- A `500` error when using the API to trigger a pipeline.

These errors can happen if records of internal IDs become out of sync after a project is imported.

To resolve this, see the [workaround in issue 352382](https://gitlab.com/gitlab-org/gitlab/-/issues/352382#workaround).

### `config should be an array of hashes` error message

You might see an error similar to the following when you use a `!reference` tag
as an item in an array:

```plaintext
This GitLab CI configuration is invalid: jobs:my_job_name:parallel:matrix config should be an array of hashes.
```

Only some keywords support `!reference` array items.
Other keywords that expect an array return this error,
or a similar one like `config should be an array of strings`.
For the list of supported keywords and alternatives, see [`!reference` tags](yaml/yaml_optimization.md#reference-tags).
You can [use nesting to work around this limitation](https://gitlab.com/gitlab-org/gitlab/-/issues/439828#note_1918858137),
or use [YAML anchors](yaml/yaml_optimization.md#anchors) instead.

### Error: `jobs:<job-name> config should contain either a trigger or a needs:pipeline.`

This error can happen when a job in your `.gitlab-ci.yml` uses the `needs` keyword,
but does not use the `script:` or `trigger:` keywords.

Every job must use either the `script` or the `trigger` keywords, so add the appropriate
keyword to any jobs not using either.

### Error: `config contains unknown keys: <key-name>`

You might get an error similar to `<keyword> config contains unknown keys: <key-name>`.

This error message can be caused by several issues:

- A typo in a keyword, for example `imag` (invalid) instead of `image` (valid).
- Incorrect spacing or indentation for a keyword or job.

For example:

```yaml
test-job:
  artifacts:
    path:        # This is a typo, it should be `paths`
      - test
    image: test  # This indentation is incorrect, it should be at the same level as `script`.
  script:
    - echo
```
