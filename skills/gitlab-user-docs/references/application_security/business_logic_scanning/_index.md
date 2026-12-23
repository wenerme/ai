# Business logic scanning

Business logic scanning uses an AI agent, the Business Logic Security Analyzer (BLSA), to find authorization and access control vulnerabilities in how your application enforces its own rules.

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Beta

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/257199) in GitLab 19.5 as an [experiment](../../../policy/development_stages_support.md#experiment) [with a feature flag](../../../administration/feature_flags/_index.md) named `bl_security_analyzer`. Disabled by default.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/264192) from experiment to beta in GitLab 19.6.
- [Available on GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/262270) for instances that GitLab enables in GitLab 19.6.
- [Available on GitLab Self-Managed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269040) in GitLab 19.6.
- [Enabled on GitLab.com and GitLab Self-Managed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/270207) in GitLab 19.6. Feature flags `bl_security_analyzer` and `agentic_analyzer_security_ingestion` enabled by default.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/282109) in GitLab 19.8 so that GitLab Self-Managed and GitLab Dedicated no longer need GitLab to enable the instance.
- Claude Fable 5.2 [added](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8189) as a supported model on December 1, 2026.
- Scan effort tiers [changed](https://gitlab.com/gitlab-org/modelops/applied-ml/code-suggestions/ai-assist/-/merge_requests/8602) on December 8, 2026. The previous `low` and `standard` file group limits now apply to `standard` and `high`, and no tier reviews 400 file groups.
- Whole-repository scans from the scan profile [introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/639925) in GitLab 19.8 [with a feature flag](../../../administration/feature_flags/_index.md) named `security_scan_profile_run`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

Business logic scanning uses an AI agent, the Business Logic Security Analyzer (BLSA), to find
vulnerabilities in how your application enforces its own rules. Pattern-based analyzers like
[SAST](../sast/_index.md) often miss these vulnerabilities, because the code is valid and only the
intent is wrong.

## What business logic scanning finds

Business logic scanning looks for vulnerabilities like:

- Broken object-level authorization (BOLA), also called insecure direct object references (IDOR).
  For example, an endpoint loads an invoice by the ID in the URL, and does not check that the
  invoice belongs to the authenticated user.
- Missing authorization. For example, an administrative action checks that the user is authenticated,
  but not that the user is an administrator.
- Mass assignment. For example, an update endpoint passes every request parameter to the model,
  so a user can change their own `role` or `is_admin` attribute.

## Compare with Security Review Flow

Business logic scanning and [Security Review Flow](../security_review.md) both use AI
to find vulnerabilities that pattern-based scanners miss, such as broken access control.
They differ in scope, how they start, where results appear, and whether findings are tracked as vulnerabilities:

|                            | Security Review Flow                                                         | Business logic scanning                                                                                              |
|----------------------------|------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------|
| Scope                      | The merge request diff and its surrounding context.                          | The files a merge request changes (partial scan), or the whole repository on the default branch.                     |
| How it starts              | You manually assign the **Duo Security Review** reviewer to a merge request. | Automatically on merge requests when the scan profile is applied. For a full scan,  or a scan execution policy. GitLab Duo Chat and the API also work. |
| Where results appear       | Threaded diff comments with suggested fixes, and an internal note. On public projects, only the internal note. | Merge request scans: the merge request security widget. Full scans: the vulnerability report. |
| Tracked as vulnerabilities | No. | Yes, for full scans of the default branch. |

The two features complement each other. Use Security Review Flow for advisory feedback
during merge request review. Use business logic scanning to track findings in the
vulnerability report or to scan the whole repository.

## Scan the whole repository from the scan profile

To scan a whole repository, apply the business logic scan profile, then run a whole-repository scan
with , or schedule one with a
scan execution policy. GitLab Duo Chat and the API are alternatives.

Applying the profile does not start a scan and does not use credits.  starts one scan of
the default branch. The scan runs once and is not repeated automatically. It uses
GitLab Credits. On GitLab.com, credits are billed to the
top-level group. On GitLab Self-Managed and GitLab Dedicated, credits are billed to the instance
subscription. Before you
start a scan, GitLab shows an approximate range of credits for a whole-repository scan at the default
effort. The range is an estimate from earlier scans, not a price. The range is based on the
new credit efficiencies. A subscription that has not moved to the new efficiencies uses more
credits than the range shows. When no earlier scans were
measured, GitLab says so instead of showing a range. On GitLab.com, the scan uses the model set
for **Business Logic Security Scan** in the top-level group. On GitLab Self-Managed and GitLab Dedicated,
it uses the model set for the instance.

The [Security Review profile](../configuration/security_configuration_profiles.md#security-review-profile)
only posts review threads on merge requests, so  is not offered for it.

Prerequisites:

- You must be able to [apply security scan profiles](../configuration/security_configuration_profiles.md#apply-profiles):
  the Security Manager, Maintainer, or Owner role, or a custom role with the `apply_security_scan_profiles` permission.
- You must also be able to start GitLab Duo Agent Platform sessions in the project, which requires the
  Developer role or higher. The Security Manager role can apply scan profiles but cannot start a scan.
  A custom role needs both the `apply_security_scan_profiles` permission and a base role of Developer or higher.
- You must [turn on business logic scanning](#turn-on-business-logic-scanning).
- The project must have the business logic scan profile applied.

To start a scan for a project that has the profile:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. On the  tab, under
   , find the
    scanner.
1. Select the vertical ellipsis () > .
1. Review the credit estimate, then select .

When the scan starts, a link to the scan session appears. If the scan cannot start, the page says
why: for example, the top-level group has no credits left, too many scans are already running, or
the Business Logic Security Scan flow is turned off. Results appear in the
vulnerability report. Each scan that you start with  is recorded as an
[audit event](../../compliance/audit_events.md) for the top-level group, or for the project if it is not in a group,
with the user who started it, the model, and the estimate at the time of the scan.

## How business logic scanning works

Business logic scanning runs as a [GitLab Duo Agent Platform](../../duo_agent_platform/_index.md)
foundational flow, not as a job in your CI/CD pipeline. You do not add a template or a job to your
`.gitlab-ci.yml` file.

A scan starts in one of these ways:

| How the scan starts | What it scans | How to turn it on |
|---------------------|---------------|-------------------|
| [From the scan profile](#scan-the-whole-repository-from-the-scan-profile) | The whole repository, on the default branch. | Apply the business logic scan profile to a project, then select . |
| [Automatically on merge requests](#automatic-merge-request-scans) | The files the merge request adds or modifies. A partial scan. | Apply the business logic scan profile to the project. |
| [From GitLab Duo Chat](#start-a-scan-from-gitlab-duo-chat) | The whole repository, on the default branch. A convenience: the scan profile is the main way. | Send the flow command in GitLab Duo Chat. |
| [With the API](#start-a-scan-with-the-api) | The whole repository, on the default branch. | Send an API request. |
| [On a schedule](#scheduled-default-branch-scans) | The whole repository, on the branches in the policy's schedule rule. | Add a `business_logic` action ([experiment](../../../policy/development_stages_support.md#experiment)) to a scan execution policy in the policy YAML editor. |

## Turn on business logic scanning

Prerequisites:

- A GitLab Ultimate subscription.
- On GitLab.com:
  - [GitLab Duo Agent Platform turned on](../../duo_agent_platform/turn_on_off.md) for the
    top-level group.
  - [Experiment and beta features turned on](../../duo_agent_platform/turn_on_off.md#turn-on-beta-and-experimental-features)
    in the GitLab Duo settings of the top-level group.
- On GitLab Self-Managed and GitLab Dedicated:
  - Experiment and beta features turned on for the instance.
- On GitLab Dedicated, scans run on GitLab-hosted runners. You do not configure a runner.
- On GitLab Self-Managed:
  - GitLab Duo Agent Platform turned on for the instance.
  - An instance runner, or a group runner assigned to the top-level group,
    [configured to execute flows](../../duo_agent_platform/flows/execution/_index.md#configure-runners-to-execute-flows).
    The runner must use an executor that supports Docker images and have the `gitlab--duo` tag.
  - The runner must have [network access to `gitlab.com` and `registry.gitlab.com`](../../../administration/gitlab_duo/configure/_index.md#allow-connections-from-the-runner).
    Offline environments and custom image registries are not supported.
  - GitLab-managed models for GitLab Duo.
    Business logic scanning uses the model set for the instance.
    For details, see [configure a scan](#configure-a-scan).
    Self-hosted models are not supported.
    Running your own GitLab Duo Workflow Service (GitLab Duo Self-Hosted) is not supported.

To turn on business logic scanning:

1. As a user with the Owner role for the top-level group,
   [turn on foundational flows](../../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off),
   including the **Business Logic Security Scan** flow.
1. [Apply the business logic scan profile](../configuration/security_configuration_profiles.md#business-logic-profile)
   to each project you want to scan:
   1. In the project, in the left sidebar, select **Secure** > **Security configuration**.
   1. Under ,
      select  for
      .

You can also apply the profile:

- [From the security inventory](../configuration/security_configuration_profiles.md#apply-profiles-in-the-ui)
- [With the GraphQL API](../configuration/security_configuration_profiles.md#apply-profiles-with-the-graphql-api)

## Automatic merge request scans

When the business logic scan profile is applied to a project, a scan runs on each merge request:

- The scan runs on the merge request's head pipeline: either a merge request pipeline or a branch pipeline
  of an open merge request.
- The scan starts after the pipeline succeeds. If the pipeline fails, or the project has no CI/CD
  pipelines, no scan runs.
- The scan checks the files the merge request adds or modifies. For some merge requests, like
  those with more than 400 added or modified files or an unreadable diff, the scan runs on the
  whole repository instead and is billed at the whole-repository rate. For details, see
  [known issues](#known-issues).
- The user who ran the pipeline must be a human user with at least the Developer role and access
  to GitLab Duo Agent Platform.

These merge requests are not scanned:

- Merge requests from a fork.
- Merge requests that only delete files.
- Merge requests whose pipeline was run by a bot, like a project access token or a service
  account.
- Merge train pipelines, and merge request pipelines that a newer commit has replaced.
- Merge request pipelines of merge requests that change only documentation, text, or image files.

A merge request scan that checks only the changed files is a partial scan, like GitLab
Advanced SAST [diff-based scanning](../sast/gitlab_advanced_sast.md#diff-based-scanning).
Vulnerabilities in files that it did not scan are not reported as fixed.

## Scheduled default-branch scans

Automatic scans do not run on the default branch. To scan it on a schedule, add a `business_logic`
action to a scan execution policy. The `business_logic`
action is an [experiment](../../../policy/development_stages_support.md#experiment), is available
only in the policy YAML editor, and applies only to `schedule` rules.

Scheduled scans are not available on every offering and have extra requirements. For the offerings and
requirements, see the business logic details in
[scanner behavior](../policies/scan_execution_policies.md#scanner-behavior) for scan execution policies.

## Start a scan from GitLab Duo Chat

You can also scan the whole repository from GitLab Duo Chat. The scan checks the default
branch, and runs as a GitLab Duo Agent Platform session that you can follow. Results appear in
the [vulnerability report](../vulnerability_report/_index.md).

Prerequisites:

- You must have at least the Developer role for the project.
- You must meet the [GitLab Duo Agent Platform prerequisites](../../duo_agent_platform/_index.md#prerequisites).
- The **Business Logic Security Scan** flow must be turned on. The project does not need the
  business logic scan profile.

To start a scan:

1. In the top bar, select **Search or go to** and find your project.
1. Open [GitLab Duo Chat](../../gitlab_duo_chat/agentic_chat.md#use-gitlab-duo-chat-in-the-gitlab-ui)
   and ensure the **Agentic** toggle is turned on.
1. In the chat text box, type `/flow:` and select **Business Logic Security Scan**.
   If the flow is not listed, reload the page.
1. Send the command without any other text.
1. Follow the scan in the agent session. When the session finishes, the results appear in the
   vulnerability report.

The scan's CI/CD job runs as the flow's service account.

> [!warning]
> Do not add a merge request number or other text after the command. A scan from GitLab Duo Chat
> always runs on the default branch, so it scans the whole repository, not the merge request's
> changes.

## Start a scan with the API

You can start a full scan of the default branch with the
[GitLab Duo Agent Platform flows API](../../../api/duo_agent_platform_flows.md#trigger-a-flow).
The scan runs on your behalf, with your permissions and your GitLab Duo Agent Platform access,
and checks the whole repository. Results appear in the vulnerability report.

Prerequisites:

- You must have at least the Developer role for the project.
- You must have a personal access token with the `api` scope.
- The **Business Logic Security Scan** flow must be turned on. The project does not need the
  business logic scan profile.

To start a scan, pass `ai_catalog_item_consumer_id` with the ID of the project's
**Business Logic Security Scan** flow consumer. To get the ID, use the GraphQL
`aiCatalogConfiguredItems` query, as described in
[look up the consumer ID](../../../api/duo_agent_platform_flows.md#look-up-the-consumer-id).
Then send a request:

```shell
curl --request POST \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --data "project_id=<project_id>" \
  --data "ai_catalog_item_consumer_id=<consumer_id>" \
  --data "start_workflow=true" \
  --url "https://gitlab.example.com/api/v4/ai/duo_workflows/workflows"
```

To scan only the files a merge request changes, pass the merge request IID as the `goal`, and
the merge request's source branch as the `source_branch`. The merge request must not come from a
fork. On any branch other than the default branch, the [`BL_TARGET_FILES`](#configure-a-scan)
CI/CD variable, when set, replaces the merge request's changed files. Otherwise, the scan checks
the whole repository.

## View results

Business logic scanning reports vulnerabilities in the same places as other security scanners:

- In the [merge request security widget](../detect/security_scanning_results.md#merge-request-reports),
  for merge request scans.
- In the vulnerability report, for scans of the default branch.

## Configure a scan

To change how business logic scanning runs, add
[project CI/CD variables](../../../ci/variables/_index.md#for-a-project). Set the environment
scope to **All (default)**. Variables with other scopes are ignored.

Protected and file-type variables are ignored. Define these as regular, unprotected variables with
the `*` environment scope.

| CI/CD variable    | Description |
|-------------------|-------------|
| `BL_SCAN_EFFORT`  | The scan's effort tier: `low`, `standard`, or `high`. When unset, blank, or any other value, the tier is `low`. A higher tier scans more deeply and uses more credits. The tier sets how many [file groups](#known-issues) the scan reviews: 24 for `low`, 62 for `standard`, and 150 for `high`. The sibling comparison pass compares each request handler's authorization check with the checks in related handlers. It runs only at `standard` and `high`, where it reviews the same number of file groups as the main scan. At `low`, `scan.messages` in the `gl-sast-report.json` job artifact includes `The sibling comparison pass does not run at this scan effort level`. |
| `BL_TARGET_FILES` | A newline- or comma-separated list of file paths to scan. Applies to scans on any branch other than the default branch, and replaces the files the merge request changes. Ignored on the default branch, so scans of the default branch check the whole repository. |

The scan reads these variables from the project's CI/CD settings when it starts. Variables set in
`.gitlab-ci.yml` or when you run a pipeline do not apply.

- On GitLab.com, the scan uses the model set for **Business Logic Security Scan** in the top-level group.
  To change it,
  [select a model for a feature](../../duo_agent_platform/model_selection.md#select-a-model-for-a-feature).
  Claude Mythos models are available only for top-level groups that GitLab has enabled.
  Claude Fable 5.2 is available without enablement, but it is subject to
  [limited vendor-side data retention](../../gitlab_duo/data_usage.md#data-retention).
  If you have a zero data retention requirement, use Claude Sonnet 5.5.
  Claude Fable 5.2 uses more credits per call than Claude Sonnet 5.5.
  For details, see [credit multipliers](../../../subscriptions/gitlab_credits.md#credit-multipliers).
- On GitLab Self-Managed and GitLab Dedicated, the scan uses the model set for the instance.
  To change it,
  [select a model for the instance](../../../administration/gitlab_duo/model_selection.md#select-a-model-for-the-instance).
  On GitLab Self-Managed, you can select Claude Fable 5.2.
  The same data retention and credit considerations apply as on GitLab.com.
  Claude Mythos models might appear in the model list, but they are not available on GitLab Self-Managed.
  Do not select them.

## Known issues

Business logic scanning has the following known issues:

- A top-level group can run at most 20 business logic scans at the same time. Full scans and
  merge request scans count toward the same limit. Another scan is refused with a message until
  one of the running scans finishes. GitLab can adjust the limit.
- A scan runs on the whole repository instead of only the changed files in these cases:

  - The merge request adds or modifies more than 400 files.
  - The merge request diff cannot be read.
  - The path of an added or modified file contains spaces, commas, or semicolons.
  - The scan cannot check out the merge request's source branch.

  A comment on the merge request says when an automatic scan runs on the whole repository, at
  most once a day for each merge request. The scan is billed at the whole-repository rate.
- A scan reviews up to a fixed number of file groups, set by `BL_SCAN_EFFORT`: 24 for `low`
  (the default), 62 for `standard`, and 150 for `high`. A file group is up to eight related files
  that the scan reviews together, such as a request handler and the files near it. Each entry point
  also gets its own group, so a repository with many entry points reaches the limit sooner.
  When a scan reaches the limit, the `gl-sast-report.json` job artifact includes the message
  `The scan limit was reached` in `scan.messages`.
  Scans at `low` reach the limit more often than scans at other tiers.
  To review more, set a higher [`BL_SCAN_EFFORT`](#configure-a-scan).
  A scan that reaches this limit still counts as a full scan. Vulnerabilities in code that the
  scan skipped can be marked as no longer detected, and reappear in a later scan.
- Automatic scans run only for the users described in
  [automatic merge request scans](#automatic-merge-request-scans).
- Scheduled scans require a scan execution policy with a
  `schedule` rule, set in the policy YAML editor. For details, see
  [scheduled default-branch scans](#scheduled-default-branch-scans).
- A scan from GitLab Duo Chat always runs on the default branch. If you add a merge request
  number or other text after the flow command, the scan still checks the whole repository. It
  does not check the merge request's changes. Send the command
  without any other text. To scan a merge request's changes, [use the API](#start-a-scan-with-the-api).

## Cost

Each scan is a GitLab Duo Agent Platform session, and consumes
[GitLab Credits](../../../subscriptions/gitlab_credits.md). A scan of a large merge request, or of a
whole repository, uses more than a scan of a small change. For more information, see
[when a merge request scan is billed at the whole-repository rate](#known-issues).

## Feedback

Business logic scanning is in beta. To report a finding that was wrong or missing, a scan that
failed, or anything else about the feature, comment on
[feedback issue 640466](https://gitlab.com/gitlab-org/gitlab/-/issues/640466).
