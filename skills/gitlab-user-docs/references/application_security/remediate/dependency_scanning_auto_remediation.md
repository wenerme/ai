# Dependency scanning auto-remediation

Automatically open merge requests to fix vulnerable dependencies.

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Beta

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/17403) in GitLab 19.0
  as an [experiment](../../../policy/development_stages_support.md#experiment)
  [with a feature flag](../../../administration/feature_flags/_index.md) named
  `dependency_management_auto_remediation`. Disabled by default.
- [Changed](https://gitlab.com/groups/gitlab-org/-/work_items/604588) from experiment to
  [beta](../../../policy/development_stages_support.md#beta) in GitLab 19.2. Feature flag
  `dependency_management_auto_remediation` enabled by default.
- Agentic breaking-change resolution
  [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/603392) in GitLab 19.2
  [with a feature flag](../../../administration/feature_flags/_index.md) named
  `enable_dependency_bump_breaking_changes`. Disabled by default.
- Go modules support [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/604601)
  in GitLab 19.3.
- Cargo (Rust) support [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/604602)
  in GitLab 19.3.
- Feature flag `dependency_management_auto_remediation`
  [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/595588) in GitLab 19.3.
- NuGet (.NET) support [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/604603)
  in GitLab 19.4.
- Pub (Dart and Flutter) support [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/604604)
  in GitLab 19.5.
- Support in the triage and remediation profile [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/253780) in GitLab 19.4 [with a feature flag](../../../administration/feature_flags/_index.md) named `triage_and_remediation_profile`. Enabled by default.
- Feature flag `enable_dependency_bump_breaking_changes`
  [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/604558) in GitLab 19.4.
- Runner tags for auto-remediation jobs [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/627504) in GitLab 19.6.
- Swift Package Manager support [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/604605)
  in GitLab 19.6.
- Conventional Commits format for merge request titles and commit messages
  [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/631539) in GitLab 19.6.
- Per-project scheduler rate limit [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267539) in GitLab 19.6
  [with a feature flag](../../../administration/feature_flags/_index.md) named
  `dependency_management_scheduler_rate_limit`. Disabled by default.
- Per-project scheduler rate limit [generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/272129)
  in GitLab 19.7. Feature flag `dependency_management_scheduler_rate_limit` removed.
- Configurable scheduler rate limit period [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271226)
  in GitLab 19.7.

Dependency scanning auto-remediation opens a merge request to bump a vulnerable dependency
to a non-vulnerable version when one is available. A service account creates the
merge request without any human input, which then goes through the standard review and approval
process.

In beta, dependency scanning auto-remediation supports two independently configurable capabilities:

- Dependency version bumps: GitLab opens merge requests that update the vulnerable dependency.
- Agentic breaking-change resolution: When a version bump causes a pipeline failure due to a
  breaking change, GitLab Duo attempts to resolve it. For more information, see
  [enable agentic breaking-change resolution](#enable-agentic-breaking-change-resolution).

For the generally available roadmap, see [epic 19244](https://gitlab.com/groups/gitlab-org/-/work_items/19244).

Security configuration profiles also support this flow. To turn on and configure the flow
across multiple projects and groups at once, use the
[automated triage and remediation profile](../configuration/security_configuration_profiles.md#automated-triage-and-remediation-profile).

## Turn on dependency scanning auto-remediation

Prerequisites:

- [Dependency scanning](../dependency_scanning/_index.md) must be enabled
  and producing results.
  The scan must run, and the results must be reported on the default branch.
- The project must use a
  [supported package manager](#supported-package-managers).
- A dependency scanning auto-remediation profile must be attached to the project. For
  instructions, see [dependency scanning auto-remediation profile](../configuration/security_configuration_profiles.md#dependency-scanning-auto-remediation-profile).
- The runner must accept untagged jobs, unless you
  [set runner tags](#set-runner-tags-for-auto-remediation-jobs) on the profile.
  GitLab generates the auto-remediation job itself and does not use the project's
  `.gitlab-ci.yml` configuration for it, so [`default:tags`](../../../ci/yaml/_index.md#tags) does not apply.
- The runner must allow privileged mode.
  The auto-remediation job uses a `docker:28-dind` service.
  For more information, see [use Docker to build Docker images](../../../ci/docker/using_docker_build.md).
- The runner must be able to pull the auto-remediation orchestrator image from
  `registry.gitlab.com` and the `docker:28-dind` image.

To trigger vulnerability detection and auto-remediation, run a pipeline.
Dependency scanning auto-remediation triggers automatically when GitLab detects vulnerabilities
with available fixes.

## How dependency version bumps work

The dependency scanning auto-remediation profile controls this behavior. With the default
profile:

- Severity threshold: GitLab remediates vulnerabilities at or above `high` severity.
- Cooldown period: GitLab excludes fix versions released in the last seven days.
- Upgrade policy: GitLab proposes only patch and minor version bumps, unless
  [agentic breaking-change resolution](#enable-agentic-breaking-change-resolution) is enabled.
- Open merge request limit: A maximum of 30 auto-remediation merge requests can be open
  per project at a time. GitLab does not create new merge requests until existing ones are
  merged or closed.

After each default branch pipeline, GitLab checks dependency scan results against these values.
For each eligible vulnerability:

1. GitLab determines the nearest non-breaking upgrade path.
1. A service account opens a merge request that updates the relevant manifest file.
1. GitLab does not assign a reviewer. To have the Code Owners of the updated files
   requested as reviewers, turn on [automatic reviewer assignment](../../project/merge_requests/reviews/automatic_reviewer_assignment.md).
1. The merge request goes through your project's standard approval workflow.

Each auto-remediation merge request targets the default branch.
A merge request pipeline on a feature branch does not start auto-remediation.
GitLab does not commit a fix to a merge request that a person opened.

During beta, GitLab processes three vulnerabilities at a time, starting
with the highest severity finding.

By default, GitLab starts at most one scheduler run for each project every five minutes.
Administrators can [change this limit](#configure-the-scheduler-rate-limit).

### Updates to open merge requests

- Hold for changes the service account did not write [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/633724)
  in GitLab 19.7 [with a feature flag](../../../administration/feature_flags/_index.md) named
  `dependency_management_refresh_guard`. Disabled by default.
- Hold for changes the service account did not write [generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/642092)
  in GitLab 19.8. Feature flag `dependency_management_refresh_guard` removed.
- More frequent checks of a paused merge request [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/645961)
  in GitLab 19.8.

GitLab updates open auto-remediation merge requests so they pick up newer fix versions.
An update replaces the merge request branch with a single commit by the service account.

GitLab does not update the branch of an open merge request when the service account
cannot force push to the branch.
GitLab also does not update the branch when it has changes that the service account did not write,
or when GitLab cannot check the branch history.
A rebase that leaves the change as it was does not stop updates.
For each cause and how to resolve it, see
[auto-remediation stops updating a merge request](#auto-remediation-stops-updating-a-merge-request).

When updates stop because of changes the service account did not write, or a history
GitLab cannot check, GitLab adds a comment to the merge request that explains how to end the pause.
After the service account commits to the branch again, a later pause gets another comment.

GitLab checks each open merge request for updates at most once every eight hours.
After you allow the service account to force push, updates can take that long to resume.

GitLab checks a merge request more often while updates are paused for changes the
service account did not write, or for a history GitLab cannot check:

- When only a change to the branch can end the pause, GitLab waits 15 minutes, then checks
  the branch again on the next scheduler run for the project. This applies to changes the
  service account did not write, and to a history that stays unchecked until the branch changes.
  For example, a branch that is too far ahead of its target branch, or has no common ancestor with it.
- Otherwise, GitLab checks the branch again on the next scheduler run for the project.

If GitLab finds the cause of a pause only after it has prepared an update,
it waits eight hours before it checks the branch again.

GitLab updates the merge request on the first check after the cause of the pause is gone.

### Merge request titles and commit messages

By default, an auto-remediation merge request has a title like
`Security: Update rack from 2.0.9 to 2.2.0`.
The commit subject is `Update rack`.

If the default branch follows [Conventional Commits](https://www.conventionalcommits.org/),
GitLab uses that format for both the merge request title and the commit subject.
For example:

```plaintext
build(deps): [security] update rack from 2.0.9 to 2.2.0
```

GitLab samples up to 20 of the most recent non-merge commits on the default branch,
skipping commits by the auto-remediation service account.
GitLab searches no further back than 50 non-merge commits.
The project counts as using Conventional Commits when at least 30% of these commits start
with one of these types, with any capitalization:
`build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `style`, or `test`.
The type can have an optional scope and an optional `!` breaking-change marker.

Otherwise, GitLab uses the default format.
For example, projects that use emoji or a custom prefix such as `deps:` get the default format.

For projects that use Conventional Commits, GitLab copies the style of the matching commits:

- The type is `chore` if the matching commits use `chore` and never `build`.
  Otherwise, the type is `build`.
- The type is capitalized, as in `Build(deps):`, if most of the matching commits capitalize
  the type.
- The scope is always `deps`.
- The text after `(deps):` reads `[Security] Update` if most of the matching commits start
  the subject with a capital letter, and `[security] update` otherwise.

If a Conventional Commits title is longer than 72 characters, GitLab leaves out the old
version from the title and commit subject, as in
`build(deps): [security] update rack to 2.2.0`.

When GitLab updates an open merge request, it keeps the Conventional Commits style the
merge request was created with, even if the default branch history changes.
A merge request with the default format switches to Conventional Commits the next time
GitLab updates it, if the default branch then follows the convention.

## Batch updates into one merge request per lockfile

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/603257) in GitLab 19.7
  [with a feature flag](../../../administration/feature_flags/_index.md) named
  `dependency_management_batch_updates`. Disabled by default.
- Requirement for the `dependency_management_exact_version_dismissals` feature flag
  [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/635920) in GitLab 19.8. Disabled by default.

> [!flag]
> The availability of batch updates is controlled by feature flags.
> Both flags must be enabled.
> For more information, see the history.
> This feature is available for testing, but not ready for production use.

Batch updates when you want one merge request for each lockfile instead of one merge request
for each vulnerable dependency.
A batch merge request updates several vulnerable dependencies in the same lockfile in one commit.

GitLab-recommended profiles cannot be edited, so you must create your own profile.

Prerequisites:

- The Security Manager, Maintainer, or Owner role for the group.

To batch updates:

1. Create a dependency scanning auto-remediation profile with the
   `securityScanProfileCreate` mutation and set `batchUpdates` to `true`:

   ```graphql
   mutation {
     securityScanProfileCreate(input: {
       namespaceId: "gid://gitlab/Group/123",
       scanType: DEPENDENCY_SCANNING_POST_PROCESSING,
       name: "Batched auto-remediation",
       description: "Opens one auto-remediation merge request for each lockfile",
       triggers: [
         {
           triggerType: SBOM_INGESTED,
           configuration: {
             dependencyScanningPostProcessing: {
               autoRemediation: {
                 batchUpdates: true,
                 maxUpdatesPerBatch: 5
               }
             }
           }
         }
       ]
     }) {
       scanProfile {
         id
         name
       }
       errors
     }
   }
   ```

   Settings you do not specify keep their default values.

1. Attach the profile to your projects or groups. For instructions, see
   [apply a profile with the GraphQL API](../configuration/security_configuration_profiles.md#apply-profiles-with-the-graphql-api).

To change the settings later, update your profile with the `securityScanProfileUpdate` mutation.
The update replaces the profile's triggers and their settings, so include every trigger
and setting you want to keep.
The automated triage and remediation profile accepts the same fields under
`triageAndRemediation.sbomIngested.autoRemediation`.

The profile has these batch settings:

| Setting              | Type    | Default | Description |
|:---------------------|:--------|:--------|:------------|
| `batchUpdates`       | Boolean | `false` | Group the updates for each lockfile into one merge request. |
| `maxUpdatesPerBatch` | Integer | `10`    | Maximum number of dependencies in one batch merge request, from 1 to 30. |

If you turn off batch updates, GitLab stops updating open batch merge requests.
They still count toward the open merge request limit.

### Batch merge requests

A batch merge request has a title like `Security: Update dependencies in Gemfile.lock`.
If the default branch follows Conventional Commits, the title is like
`build(deps): [security] update dependencies in Gemfile.lock`.
The commit subject is the same as the title.
For more information, see [merge request titles and commit messages](#merge-request-titles-and-commit-messages).

The branch name starts with `dependency-management/batch/`, so protected branch rules
that match `dependency-management/*` apply to it.

The merge request description has a table with one row for each installed version
of a dependency in the batch:

- The package, its current version, and the proposed version.
- The update type: `major`, `minor`, or `patch`.
- The vulnerabilities the batch targets for the dependency, each labeled with its severity.
- The status:
  - `Updated`: The commit updates the dependency.
  - `Not updated`: The updater did not propose a version for the dependency.
  - `Failed`: The update failed. The status gives the reason, like
    `The package manager could not resolve the dependencies with this update.`
  - `Updated to a version closed earlier`: The commit updates the dependency to a version
    that someone closed in an earlier merge request. The row lists no vulnerabilities.

GitLab links the merge request only to the vulnerabilities listed for a dependency with the status `Updated`.

### Dependencies in a batch

GitLab builds one batch for each lockfile that has vulnerabilities to fix:

- GitLab adds dependencies with more severe vulnerabilities first.
- A batch holds at most `maxUpdatesPerBatch` dependencies.
  Two installed versions of the same package count as one dependency.
  The other dependencies wait until a later run has room in the batch,
  for example after you merge the batch merge request.
- Each batch merge request counts as one merge request toward the open merge request limit.
  GitLab opens a batch for another lockfile only while the limit has room.
- A dependency that already has an open single-dependency merge request stays out of the batch.
  GitLab keeps updating that merge request.

### Updates to batch merge requests

GitLab can update an open batch merge request as soon as a vulnerable dependency joins the batch.
After the next default branch pipeline, GitLab can also update the merge request once more for a dependency
with the status `Not updated` or `Failed`.
Otherwise, GitLab checks the merge request for updates at most once every eight hours.
Each update replaces the branch with one commit for the current batch of the lockfile.

After each update, GitLab removes the links that auto-remediation created between the merge request
and any vulnerability that affects no dependency with the status `Updated`.

GitLab stops updating a batch merge request when someone pushes to its branch.
GitLab adds a comment that explains how to end the pause.
For more information, see [updates to open merge requests](#updates-to-open-merge-requests).

When the lockfile has no vulnerabilities left to fix, GitLab closes the batch merge request and
adds a comment.
GitLab closes it only when two runs find nothing to fix.
The runs are at least five minutes apart, or one scheduler rate limit period apart if that is longer.
If you reopen a batch merge request that GitLab closed, GitLab does not close it again.

### Closed batch merge requests

When you close a batch merge request, GitLab records the version proposed for each
dependency as closed.
Later batches for the lockfile do not propose those exact versions.
GitLab can still propose a different fixed version of the same dependency.
If every version a batch would propose was closed, GitLab does not open a merge request.

If the package manager can resolve only a closed version, the commit can still include it.
The description then marks the dependency as `Updated to a version closed earlier`
and names the merge request where it was closed.

To let GitLab propose the closed versions again, reopen the merge request.
If another batch merge request for the same lockfile is open, close it first,
because each lockfile has one batch branch.
Closing it records the versions it proposes as closed.

## Enable agentic breaking-change resolution

When a version bump causes a pipeline failure because of a breaking change, GitLab Duo can attempt
to resolve the breaking change automatically. This capability is separate from the dependency
version bump capability and has its own toggle.

Prerequisites:

- You must have [GitLab Duo](../../gitlab_duo/_index.md) available for the project.

To enable agentic breaking-change resolution, use the
[Projects API](../../../api/projects.md#update-a-project) to set
`duo_dependency_bump_breaking_changes_enabled` to `true` for the project.

## Configure scheduler concurrency

Administrators can limit how many auto-remediation scheduler jobs
run concurrently across the Sidekiq fleet. Use the
`security_update_scheduler_max_concurrency`
[application setting](../../../api/settings.md) to set the cap. The default is `30`,
and the value is capped at `200`. Set the value to `0` to remove the concurrency limit.

## Configure the scheduler rate limit

GitLab starts at most one auto-remediation scheduler run for each project in each period.
Runs that fill a slot freed by a dismissed update have their own limit of one in the same period.
GitLab skips a run over the limit and does not retry it.

Administrators can set the period with the `security_update_scheduler_project_period_in_seconds`
[application setting](../../../api/settings.md). The default is `300` seconds,
and the maximum is `86400`. Set the value to `0` to remove both limits.

A shorter period applies to a project after its current period ends.

## Set runner tags for auto-remediation jobs

If your runner fleet uses tags, you can tag the auto-remediation job so that only
runners with matching tags pick it up. By default, the job is untagged.
GitLab-recommended profiles cannot be edited, so you must create your own profile.

Prerequisites:

- The Security Manager, Maintainer, or Owner role for the group.

To set runner tags:

1. Create a dependency scanning auto-remediation profile with the
   `securityScanProfileCreate` mutation and set `runnerTags`:

   ```graphql
   mutation {
     securityScanProfileCreate(input: {
       namespaceId: "gid://gitlab/Group/123",
       scanType: DEPENDENCY_SCANNING_POST_PROCESSING,
       name: "Auto-remediation on tagged runners",
       description: "Runs auto-remediation jobs on runners tagged docker and linux",
       triggers: [
         {
           triggerType: SBOM_INGESTED,
           configuration: {
             dependencyScanningPostProcessing: {
               autoRemediation: {
                 runnerTags: ["docker", "linux"]
               }
             }
           }
         }
       ]
     }) {
       scanProfile {
         id
         name
       }
       errors
     }
   }
   ```

   Settings you do not specify keep their default values.

1. Attach the profile to your projects or groups. For instructions, see
   [apply a profile with the GraphQL API](../configuration/security_configuration_profiles.md#apply-profiles-with-the-graphql-api).

To change the tags later, update your profile with the `securityScanProfileUpdate` mutation.
The update replaces the profile's triggers and their settings, so include every trigger
and setting you want to keep, not only `runnerTags`.

The `runnerTags` setting has these limits:

- Up to 20 tags.
- Each tag is 1 to 255 characters long.
- Tags cannot be duplicated.
- Tags cannot contain commas, quotes (`"` or `'`), or `$`.
- Tags cannot start or end with a space.

The automated triage and remediation profile accepts the same field under
`triageAndRemediation.sbomIngested.autoRemediation.runnerTags`.
You can also set runner tags in the UI when you
[create or edit a custom automated triage and remediation profile](../configuration/security_configuration_profiles.md#automated-triage-and-remediation-profile-settings).

## Supported package managers

Dependency scanning auto-remediation supports the following package managers:

| Language                | Package Manager                     | Files                                                                          |
| ----------------------- | ------------------------------------ | ------------------------------------------------------------------------------ |
| Ruby                    | Bundler                             | `Gemfile`, `Gemfile.lock`                                                      |
| Java                    | Maven                               | `pom.xml`                                                                      |
| Java                    | Gradle                              | `build.gradle`, `build.gradle.kts`                                             |
| Python                  | pip, pipenv, poetry, setuptools, uv | `requirements.txt`, `Pipfile`, `pyproject.toml`, `setup.py`, `uv.lock`         |
| JavaScript / TypeScript | npm, yarn, pnpm, bun                | `package.json`, `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`, `bun.lock` |
| Go                      | Go modules                          | `go.mod`, `go.sum`                                                             |
| Rust                    | Cargo                               | `Cargo.toml`, `Cargo.lock`                                                     |
| .NET                    | NuGet                               | `*.csproj`, `packages.lock.json`                                               |
| Dart and Flutter        | Pub                                 | `pubspec.yaml`, `pubspec.lock`                                                 |
| Swift                   | Swift Package Manager               | `Package.swift`, `Package.resolved`                                            |

Support for additional ecosystems is proposed in
[epic 19244](https://gitlab.com/groups/gitlab-org/-/work_items/19244).

For .NET, dependency scanning only detects NuGet dependencies from a committed
`packages.lock.json`. Projects without one produce no NuGet findings, so
auto-remediation has nothing to act on. To generate the lock file, set
[`RestorePackagesWithLockFile`](https://learn.microsoft.com/en-us/nuget/consume-packages/package-references-in-project-files#enabling-lock-file)
in your project file and commit the result.

For Dart and Flutter, dependency scanning only detects Pub dependencies from a
committed `pubspec.lock`. Projects without one produce no Pub findings, so
auto-remediation has nothing to act on. Generate the lock file by running
`dart pub get` or `flutter pub get`, and commit the result. Pub auto-remediation
jobs also take several minutes longer than other ecosystems, because the updater
sets up a Flutter SDK before resolving dependencies, even for pure-Dart projects.

For Swift, dependency scanning only detects dependencies from a committed
`Package.resolved`. Projects without one produce no Swift findings, so
auto-remediation has nothing to act on. Generate the lock file by running
`swift package resolve`, and commit the result. Auto-remediation skips
dependencies pinned to a branch or a commit, because `Package.resolved`
records no version for them.

## Authenticate to private package registries

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/624431) in GitLab 19.6
  [with a feature flag](../../../administration/feature_flags/_index.md) named
  `dependency_management_registry_credentials`. Disabled by default.
- The `rubygems` and `go` kinds [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264337)
  in GitLab 19.7.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/282120) in GitLab 19.8.
  Feature flag `dependency_management_registry_credentials` removed.

To reach a private package registry, auto-remediation reads an optional configuration file,
`.gitlab/dependency_management.yml`, committed to the project's default branch.

### Configuration file

The file must be a single YAML document with one top-level key, `registries`, which maps
registry names to their settings. No other keys are allowed, no key can appear twice, and the
`<<` merge key is not supported. The file can define up to 20 registries and must be at most
16 KB. A registry name starts with a letter or digit, can contain dots, dashes, and underscores,
and is at most 64 characters. Quote a name that YAML would read as a number or a boolean, such
as `"123"` or `"on"`.

Each registry entry takes the following keys:

| Key             | Required    | Description |
|:----------------|:------------|:------------|
| `kind`          | Yes         | One of `npm`, `maven`, `python`, `rubygems`, or `go`. `npm` covers npm, yarn, pnpm, and bun. `maven` covers Maven and Gradle. `python` covers pip, pipenv, poetry, setuptools, and uv. `rubygems` covers Bundler, and `go` covers Go modules. Private registries for Cargo, NuGet, Pub, and Swift Package Manager are not supported. |
| `url`           | Yes         | The registry URL. Must use `https://`. Must not embed credentials or a `${VARIABLE}` placeholder in the URL itself, and must not have a query string or fragment. Maximum 2048 characters. Credentials are sent only to requests under this URL, so for `rubygems`, use the same address as the `source` in your `Gemfile`. |
| `username`      | Conditional | Optional for `npm`, `python`, and `rubygems`, required for `maven` and `go`. For `npm`, `python`, and `rubygems`, must be a literal value that does not contain `:`. For `maven` and `go`, can also be a `${VARIABLE}` placeholder. For `npm` and `python`, setting it sends the password with basic authentication instead of as a bearer token. |
| `password`      | Yes         | Must be a `${VARIABLE}` placeholder naming a CI/CD variable. A literal value is rejected, so a secret cannot be committed to the file. |
| `replaces-base` | No          | `true` or `false`. When `true`, this registry replaces the ecosystem's default public registry instead of being searched in addition to it. Not supported for `rubygems`. |

Example configuration:

```yaml
registries:
  gitlab-npm:
    kind: npm
    url: "https://gitlab.example.com/api/v4/projects/1/packages/npm/"
    password: "${DS_AUTO_REMEDIATION_REGISTRY_NPM_TOKEN}"
    replaces-base: true
```

For a GitLab npm registry, leave `username` out. The GitLab npm registry accepts tokens only
as bearer tokens. For a read-only token, use a deploy token with the `read_package_registry` scope.

Only the CI/CD variables that the file references are passed to the update job.

If the file is present but does not meet these rules, auto-remediation opens no merge requests
for the project, in any ecosystem, until the file is fixed. If a referenced variable is unset or
empty, update jobs fail for every ecosystem, and the job log names the missing variable.

### Requirements for the CI/CD variable

- The variable name must be uppercase and start with `DS_AUTO_REMEDIATION_`, for example
  `DS_AUTO_REMEDIATION_REGISTRY_NPM_TOKEN`. A placeholder that names any other variable is
  rejected. These variables are unrelated to `DS_REMEDIATE` and `DS_REMEDIATE_TIMEOUT` from
  legacy dependency scanning.
- The variable must be unprotected. The update job runs on an internal `refs/workloads/` ref,
  which is never a protected ref, so a protected variable does not reach the job, even if you
  protect `dependency-management/*`. If an organization's policy requires every CI/CD variable to be
  protected, this feature cannot be used. This is a known limitation, not a bug.
- The variable type must be `Variable`, not `File`. If the value contains a `$`, clear
  the  checkbox so GitLab passes the value unchanged.
- The variable's environment scope must be `*`. The update job has no environment, so a
  variable scoped to a specific environment does not apply.
- Creating or editing a project CI/CD variable requires at least the Maintainer role, and a group
  CI/CD variable requires the Owner role. The configuration file, by contrast, is
  editable by anyone with at least the Developer role. The required `DS_AUTO_REMEDIATION_`
  prefix is what stops the file from pointing at an unrelated secret such as a deploy token.

### Security considerations

- Provision a dedicated token for this purpose. Make it read-only, scoped to the one registry,
  and rotatable. Do not reuse a token that can also publish packages.
- An unprotected variable can be read by any user with at least the Developer role, for example
  by pushing a branch and printing it, and it is available to every pipeline in the project, not
  only auto-remediation pipelines. A variable set at the group level is readable the same way in
  every project in that group, and an instance variable is readable in every project on the instance.
- Keep masking turned on. Masking keeps the value out of job logs, but it is not a security
  boundary: a job that transforms the value before printing it defeats masking.
- GitLab never resolves the `${VARIABLE}` placeholder itself. The placeholder passes through
  unchanged, so the real value does not appear in the pipeline configuration or in GitLab logs.
  The value is substituted only inside the running job.

## Service account permissions

The first time dependency scanning auto-remediation runs on a project, GitLab creates a
service account for the project named `GitLab Dependency Management`. GitLab reuses this
account for every subsequent auto-remediation merge request on the project, so each project has
exactly one.

GitLab adds the service account to the project as a Guest member. This membership makes the
account a member of the project, but grants no other permission. A dedicated internal role then
grants the account the following abilities:

- Clone the repository.
- Push a branch.
- Create and update merge requests.
- Create pipelines.

This internal role, not the Guest membership, bounds what the account can do. The
account holds no broader role because the design grants these abilities directly and narrowly,
instead of giving an automated account the Developer role on every project that turns the
feature on. For the full rationale behind this design, see
[ADR 003: Single service account model](https://handbook.gitlab.com/handbook/engineering/architecture/design-documents/automated_dependency_updates/decisions/003_single_service_account/).

The internal role does not override the visibility a project sets for merge requests. If a project
limits merge requests to project members, only users with at least the Reporter role can create
them. Auto-remediation then creates no merge requests on that project. For the fix, see
[auto-remediation creates no merge requests](#auto-remediation-creates-no-merge-requests).

Pipelines on auto-remediation merge requests run as this service account. If a job needs
permissions beyond what that role grants, the job fails, even though the same pipeline succeeds
when a person with the Developer role runs it. For example:

- Pushing a container image to the project container registry requires the Developer role.
  Pulling an existing image from the project container registry works with the service
  account's permissions.
- Reading the project package registry requires the Reporter role.

A project that uses Auto DevOps hits the container registry case, because the Auto DevOps
build job pushes an image.

To let these jobs run, a user with at least the Maintainer role can grant the service account
the Developer role on the project. For instructions, see
[auto-remediation pipeline jobs fail with permission errors](#auto-remediation-pipeline-jobs-fail-with-permission-errors).

An update to an open merge request force pushes to its `dependency-management/` branch.
A protected branch rule that matches `dependency-management/*` and does not allow force push
stops these updates.
For the fix, see [auto-remediation stops updating a merge request](#auto-remediation-stops-updating-a-merge-request).

## Known issues

During the beta phase:

- Cooldown period: GitLab does not propose a fix version released in the last
  seven days, to reduce the risk of remediating to a version that is later found
  to be broken or malicious.
- Version bump scope: Only patch and minor version bumps are proposed. Major version upgrades,
  which are more likely to introduce breaking changes, are not attempted unless agentic
  breaking-change resolution is enabled.
- One vulnerability per pipeline run: Each pipeline run targets a single
  vulnerability with an available fix. To group fixes for one lockfile, see
  [batch updates](#batch-updates-into-one-merge-request-per-lockfile).
- No fix available: If no non-breaking fix version exists for a vulnerability,
  no merge request is created for that finding.
- Merge request creation depends on a successful pipeline. GitLab creates the
  `dependency-management/<dependency>-<major-version>.x` branch before it runs the
  auto-remediation pipeline on that branch, and creates the merge request only after that
  pipeline succeeds.
  A `dependency-management/` branch that has no merge request and no commit that changes a
  manifest file indicates that the pipeline did not succeed.
  Check the status of the pipeline on that branch.

With batch updates:

- Dependencies with no fix in scope: A dependency with no fixed version, or with a fix only outside
  the version bump scope, still takes a place in the batch.
  The batch shows the dependency as `Not updated` and updates fewer dependencies than
  `maxUpdatesPerBatch`.
  A batch merge request stays open when the only dependency left in the batch has no fix in scope.
- Closed batches: After you close a batch merge request, the next scheduler run can open a new one
  for the same dependencies at a nearby version.
- Removed branch protection: A protected branch rule can stop updates to a batch merge request.
  After you remove the rule, updates can take up to eight hours to resume.
- Batch updates turned off: After you turn off batch updates, GitLab can open a separate merge
  request for each dependency an open batch merge request already updates.
  These merge requests change the same lockfile and can conflict with the batch.

## Troubleshooting

### Auto-remediation pipeline jobs fail with permission errors

Pipeline jobs on auto-remediation merge requests run as the `GitLab Dependency Management`
service account, which gets its abilities from an internal role rather than from the Guest
role it also holds. This internal role does not cover everything a project pipeline might need.
For more information, see [service account permissions](#service-account-permissions). A job
that needs permissions beyond what that role grants fails, even though the same job succeeds
when a person with the Developer role runs it. The error differs by job. For example, a
job that pushes an image to the project container registry receives a denial, and a job
that reads the project package registry receives a `403` error.

To work around this issue, a user with at least the Maintainer role can grant the service
account the Developer role for the project:

1. In the left sidebar, select **Search or go to** and find your project.
1. Select **Manage** > **Members**.
1. Find the `GitLab Dependency Management` member.
1. Change its role to **Developer**.

This action grants the service account the full Developer role on the project. Make this change
only if your pipeline needs it. The change applies only to this project. It persists, so subsequent
auto-remediation merge requests on the project get pipelines that work. Re-run the failed
pipeline to pick up the change.

### Auto-remediation creates no merge requests

Dependency scanning runs on the default branch, but auto-remediation creates no merge requests when
the `GitLab Dependency Management` service account cannot create merge requests in the project. On
that project:

- GitLab creates and updates no `dependency-management/` branches.
- Open auto-remediation merge requests are no longer refreshed.
- If you start a remediation from the vulnerability report, the report shows an error that describes
  the likely cause.

On GitLab Self-Managed, an administrator can also find the cause in the `denial_reason` field of the
`DependencyManagement: service account cannot create merge requests` entry in `application_json.log`.

| Cause | `denial_reason` | Resolution |
|-------|-----------------|------------|
| Merge requests are set to . | `merge_requests_private` | Grant the service account the Reporter role. |
| Merge requests are turned off for the project. | `merge_requests_disabled` | Turn on merge requests for the project. |
| The repository is turned off for the project. | `repository_disabled` | Turn on the repository for the project. |
| The project is archived, or the service account was removed from the project. | `access_denied` | Unarchive the project, or add the service account back as a member. |
| The namespace is [read-only](../../read_only_namespaces.md). | `access_denied` | Remove the read-only state of the namespace. |

The service account is a Guest member of the project. When merge requests are set to
, only users with at least the Reporter role can create them. The internal
role of the account does not override this requirement. For more information, see
[service account permissions](#service-account-permissions).

To grant the service account the Reporter role, a user with at least the Maintainer role can:

1. In the top bar, select  and find your project.
1. Select  > .
1. Find the `GitLab Dependency Management` member.
1. Change its role to **Reporter**.

Alternatively, set the visibility of merge requests to . On a public
project, this setting lets users who are not project members create merge requests too.

Auto-remediation picks up any of these changes the next time dependency scanning runs on the default
branch.

### Auto-remediation stops updating a merge request

If you start a remediation from the vulnerability report, the report shows an error that
describes the cause.

On GitLab Self-Managed, an administrator can also find the cause in the `skip_reason` field of the
`DependencyManagement: leaving the remediation branch as it is, starting no workload` entry in
`application_json.log`.

| Cause | `skip_reason` | Resolution |
|-------|---------------|------------|
| A protected branch rule that matches the branch does not allow force push. | `branch_not_writable` | Allow force push for the service account on the rule. |
| A security policy prevents push and force push to the branch. | `branch_not_writable` | Change the policy so it does not apply to `dependency-management/` branches. |
| A protected branch rule does not allow the service account to push to the branch. | `branch_not_writable` | Add the service account to the rule by name, with force push allowed. |
| The branch has changes that the service account did not write. | `human_owned` | Merge the merge request, or revert the commits that GitLab did not write. |
| GitLab cannot check the branch history. For example, the branch is 100 or more commits ahead of the merge request's target branch, has no common ancestor with it, or the target branch no longer exists. | `history_unchecked` | GitLab tries again on a later run. If the branch is too far ahead or has no common ancestor, merge the merge request. If the target branch no longer exists, change the target branch. A revert adds commits, so it does not end this pause. |

GitLab checks the branch again just before it commits an update.
If someone pushes to the branch while the update runs, GitLab keeps the push, adds the comment
to the merge request, and logs a
`DependencyManagement: leaving the remediation branch as it is, skipping commit` entry
with the `skip_reason` value `human_owned` or `history_unchecked`.
GitLab then waits up to eight hours before it checks that branch again.

To allow force push on an existing protected branch rule, a user with at least the Maintainer role can:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Expand .
1. Next to the rule that matches `dependency-management/*`, select .
1. Turn on the  toggle.

For more information, see [allow force push](../../project/repository/branches/protected.md#allow-force-push).
GitLab updates the merge request at the next refresh after the change.
