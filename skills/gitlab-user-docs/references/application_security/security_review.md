# Security Review Flow

Identify business logic vulnerabilities in merge requests with AI.

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Beta

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/600301) in GitLab 19.1. This feature is in [beta](../../policy/development_stages_support.md#beta).

Security Review Flow detects business logic vulnerabilities in merge requests.
Unlike static analysis tools that scan for known patterns, Security Review Flow reasons about
the intent of your code. It identifies vulnerabilities that emerge from incorrect assumptions
about authorization, data exposure, and control flow.

Security Review Flow is a [foundational flow](../duo_agent_platform/flows/foundational_flows/_index.md) built on the GitLab Duo Agent Platform. It works
alongside [GitLab Duo Code Review](../gitlab_duo/code_review.md) and posts findings as threaded diff
comments, each with a CWE classification, severity rating, explanation, and where possible, an inline
suggested fix you can apply with one action.

> [!note]
> Security Review Flow results are AI-generated and are advisory input, not an authoritative or
> complete security assessment. A review that reports no findings is not proof that a merge request
> is secure, and findings can include false positives that need human judgment. For more information,
> see [Known limitations](#known-limitations).

Use Security Review Flow when you need help with:

- Access control review: Identify missing or misconfigured authorization checks on state-changing operations.
- Authorization gap detection: Surface broken object-level and function-level authorization issues.
- Business logic analysis: Detect flaws in application workflows that could be exploited, such as race conditions in financial or stateful operations.
- Information disclosure: Identify code paths that can leak sensitive data to unauthorized callers.
- Mass assignment risk: Flag endpoints or models that can expose unintended fields to user input.

To scan the whole repository or track findings as vulnerabilities, see
[business logic scanning](business_logic_scanning/_index.md).

## Prerequisites

To use Security Review Flow:

- Have the Developer, Maintainer, or Owner role for the project.
- Turn on  and select  under  [for the top-level group](../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).
- [Turn on GitLab Duo](../gitlab_duo/turn_on_off.md) for the group or instance.
- If you do not have GitLab Duo Pro or Enterprise,
  [turn on GitLab Duo Core](../gitlab_duo/turn_on_off.md#turn-gitlab-duo-core-on-or-off)
  for the instance, or turn on  for the top-level group.
- For GitLab Self-Managed, [configure GitLab Duo](../../administration/gitlab_duo/configure/_index.md)
  for the instance.
- In GitLab 18.8 and later, [turn on Agent Platform](../duo_agent_platform/turn_on_off.md#turn-gitlab-duo-agent-platform-on-or-off)
  for the top-level group. In GitLab 18.7 and earlier,
  [turn on beta and experimental features](../duo_agent_platform/turn_on_off.md#turn-on-beta-and-experimental-features).

## Cost

Security Review Flow uses [GitLab Credits](../../subscriptions/gitlab_credits.md) each time it
performs a review. Credit usage scales with diff complexity and the model you select.

The following estimates apply to the [default model](../duo_agent_platform/model_selection.md#default-models):

| Review complexity                        | Approximate LLM calls | Estimated credits |
|------------------------------------------|-----------------------|-------------------|
| Small diff or a few changed files        | ~16                   | ~8                |
| Standard feature branch                  | ~28                   | ~14               |
| Large or logic-heavy multi-file change   | ~40                   | ~20               |

By default, you start reviews manually.
This lets you assess typical credit usage in your codebase
before you [review merge requests automatically](#review-merge-requests-automatically).

## Use Security Review Flow

### Request a review

You can request a review at any time after a merge request is created. When you request a review, the flow
analyzes the merge request diff and its surrounding context.

The **Duo Security Review** service account is created for your top-level group when the Security Review flow is
turned on, and is available to all projects and subgroups within it. Each service account name includes the
associated top-level group, for example `duo-security-review-gitlab-org`.

To request a review:

1. In the left sidebar, select **Search or go to** and find your project.
1. Select **Code** > **Merge requests** and open your merge request.
1. In the **Reviewers** section of the right sidebar, select **Edit**.
1. In the search box, enter `Duo Security Review` and select the account from the list.

When the review is complete, the flow posts an internal note. The note summarizes any findings and
the review scope. If the review produces no findings, the flow states this in the internal note.

For each finding, the flow opens a diff thread at the relevant line. If you
reply to a thread (for example, to accept the risk or disagree with the assessment), the flow reads your reply
and responds accordingly. On public projects, findings are posted in the internal note only, with no inline
diff comments. Posting findings privately avoids exposing security details.

The flow sets the reviewer state based on the severity of findings. The flow never sets the
**Approve** state, even when it finds no issues:

| Severity             | Reviewer state |
| -------------------- | -------------- |
| `critical` or `high` | **Request changes** |
| `medium` or `low`    | **Comment**    |
| None                 | **Comment**    |

### Review merge requests automatically

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/602320) as a [beta](../../policy/development_stages_support.md#beta) in GitLab 19.6.

To have Security Review Flow review merge requests in a project automatically, apply the
[Security Review profile](configuration/security_configuration_profiles.md#security-review-profile)
to the project.

Prerequisites:

- The Security Manager, Maintainer, or Owner role for the project, or a
  [custom role](../custom_roles/_index.md) with the `apply_security_scan_profiles` permission.
- Security Review Flow turned on for the top-level group. See [prerequisites](#prerequisites).

To review merge requests automatically:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. In the  row, from the  dropdown list, select **Security Review**.
1. Select .

If the project already has the **Business logic** profile applied, the row shows that profile instead of
the dropdown list. Next to the row, select the vertical ellipsis () > **Disable**,
confirm, then follow the steps above to apply the **Security Review** profile.

To apply the profile to several projects or subgroups at once, use the
[security inventory](configuration/security_configuration_profiles.md#apply-profiles-in-the-ui).

The **Security Review** profile is a business logic profile.
It runs Security Review Flow instead of the business logic scan,
so findings are posted only as review threads on the merge request.
They are not added to the [Vulnerability Report](vulnerability_report/_index.md)
or the merge request security widget.
If both business logic profiles are applied to a project,
the profile that was created first in the group applies.

If Security Review Flow is turned off for the top-level group, the business logic scan runs as
usual instead.

With the profile applied, the flow is assigned as a reviewer and starts a review in these cases:

- A merge request is created and is not a draft.
- A draft merge request is marked as ready.

Merge requests that are already open when you apply the profile are not reviewed automatically,
and the business logic scan does not run for them.
An open draft is reviewed when it's marked as ready.
To review other open merge requests, assign the flow as a reviewer.

The flow does not review again when you push new commits.
To request another review, reassign the flow as a reviewer.

Automatic reviews run as the flow's service account on behalf of the merge request author.
Their usage is [billed to the namespace](../../subscriptions/gitlab_credits.md#billing-subjects-for-credit-usage),
not to the author or to whoever marks the merge request as ready.

Automatic reviews do not run for these merge requests:

- Merge requests from forks
- Merge requests created by bots or service accounts
- Merge requests whose author cannot run the flow in the project
- Merge requests that change only documentation, text, or image files

  These files count as code, so they do not skip the review:

  - Dependency manifests, including `CMakeLists.txt`. Manifests are text files with `requirements`
    or `constraints` in the name, such as `dev-requirements.txt`, and text files in a
    `requirements/` folder.
  - SVG files.
  - Agent instruction files, including:
    - `AGENTS.md`, `AGENT.md`, `CLAUDE.md`, `GEMINI.md`, `QWEN.md`, and `SKILL.md`, with an optional
      middle part in the name, such as `AGENTS.override.md`.
    - `.github/copilot-instructions.md`.
    - Anything under `.ai/`, `.claude/`, `.cursor/`, `.agents/`, `.gitlab/duo/`,
      `.github/instructions/`, `.github/agents/`, `.github/chatmodes/`, `.clinerules/`,
      `.roo/rules/`, `.windsurf/`, `.gemini/`, `.junie/`, `.kiro/`, `.continue/`, `.amazonq/`, or
      a folder with a name that ends in `prompts`, such as `system_prompts/`.

To review one of these merge requests anyway,
or after you add code to a documentation-only merge request,
assign the flow as a reviewer.
If the flow is already a reviewer, remove it and assign it again,
or use the `/request_review` quick action.

### Respond to a finding

- Delivery of replies to mentions [changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/604317) in GitLab 19.2 [with a flag](../../administration/feature_flags/_index.md) named `ai_use_messaging_adapter_for_mentions`. Disabled by default.
- Feature flag `ai_use_messaging_adapter_for_mentions` [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/602269) in GitLab 19.3.

Mention the flow in a thread to ask clarifying questions about a finding, discuss remediation approaches, or
flag a finding as a false positive. The flow does not perform a full re-review when mentioned.

To respond to a finding:

1. In the left sidebar, select **Search or go to** and find your project.
1. Select **Code** > **Merge requests** and open your merge request.
1. In any comment thread, enter `@duo-security-review` and select **Duo Security Review** from the list.
1. Add your message and select **Comment**.

Security Review Flow reads the thread context and replies directly.

### Review a finding

Security Review Flow focuses on logic-level vulnerabilities frequently missed by static analyzers.
Each finding is posted as a diff thread on the changed code. Each thread includes:

- A finding ID, such as `F1`. The summary note uses the same ID in its findings table.
- The vulnerability type (CWE) with a link to the MITRE definition.
- A severity rating: `critical`, `high`, `medium`, or `low`.
- A tier classification: Tier 1 (Exploitable), Tier 2 (Logic Flaw), or Tier 3 (Design Issue).
- An explanation of the logic flaw.
- A suggested fix, where possible.

> [!note]
> Findings are not tracked in the [Vulnerability Report](vulnerability_report/_index.md)
> and do not count toward [merge request approval policies](policies/merge_request_approval_policies.md).
> They complement, but do not replace, static analysis (SAST) findings.
> To track findings as vulnerabilities, use business logic scanning.

The following CWE classifications can appear in findings:

| CWE | Description |
|-----|-------------|
| [CWE-639](https://cwe.mitre.org/data/definitions/639.html) | Authorization bypass through user-controlled key (BOLA / IDOR) |
| [CWE-862](https://cwe.mitre.org/data/definitions/862.html) | Missing authorization |
| [CWE-284](https://cwe.mitre.org/data/definitions/284.html) | Improper access control |
| [CWE-200](https://cwe.mitre.org/data/definitions/200.html) | Exposure of sensitive information |
| [CWE-840](https://cwe.mitre.org/data/definitions/840.html) | Business logic errors |
| [CWE-915](https://cwe.mitre.org/data/definitions/915.html) | Improperly controlled modification of dynamically-determined object attributes (mass assignment) |
| [CWE-362](https://cwe.mitre.org/data/definitions/362.html) | Race conditions and time-of-check / time-of-use (TOCTOU) |

### Hold back Tier 3 findings

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/645245) in GitLab 19.7.

By default, the flow posts findings of every tier.
To hold back Tier 3 (Design Issue) findings and post only Tier 1 and Tier 2 findings, set the following [CI/CD variable](../../ci/variables/_index.md) in a project or a group.
A group variable applies to every project in the group and its subgroups.
A project variable overrides the variables of its groups.

| CI/CD variable                     | Value  | Description |
|------------------------------------|--------|-------------|
| `SECURITY_REVIEW_HOLD_BACK_TIER_3` | `true` | Hold back Tier 3 findings. The value must be `true` and is not case-sensitive. When unset or any other value, such as `yes` or `1`, the flow posts every tier. |

Set the type to
and the environment scope to .
Set the visibility to ,
because a masked variable must have at least eight characters and `true` has four.
File-type variables and variables with other scopes are ignored.
A project variable with another scope does not override a group variable.
The flow reads the variable from the project or group settings when a review starts.
Variables set in `.gitlab-ci.yml` or in a merge request's branch do not apply.
Reviews that started before you set the variable are not affected.

The setting applies only when the flow validates its findings.
Threads from earlier reviews stay open.

### Resolve a finding

To resolve a finding:

- To apply the fix, select **Apply suggestion**. To commit the suggestion to a new
  branch instead, select the dropdown list next to **Apply suggestion**.
- To dismiss the finding, select **Resolve thread** if you reviewed the finding and
  determined it is a false positive or accepted risk.
- To track the vulnerability for future remediation, use the standard GitLab
  [thread actions](../project/merge_requests/_index.md#move-open-threads-to-an-issue)
  to create an issue from the finding.
- To rate the finding's usefulness, select **thumbs up** or **thumbs down**. This
  feedback helps improve the model. You can also
  [give detailed feedback](#give-feedback).

To request another review after you resolve the findings, reassign the flow as a reviewer. The flow analyzes
the updated diff and performs an action depending on the state of the finding:

- Resolved findings: The flow confirms the fix and resolves the original thread.
- Incorrect or incomplete fixes: The flow identifies any additional required changes in the original thread.
- Unaddressed findings: The original thread remains open with no additional comment.
- New findings: The flow detects any new vulnerabilities introduced by the fix and creates new comment threads
  for them.

## Known limitations

Understand the following limitations before you rely on Security Review Flow output.

- Findings are advisory, not a coverage guarantee. Security Review Flow results are AI-generated.
  The flow might not surface every vulnerability in a change: its analysis works within a bounded
  search and read budget, so very large files or diffs might not be fully reviewed. A review that
  reports no findings is not proof that the merge request is secure.
- Findings can include false positives. Treat findings as input that needs human judgment, not
  as a final verdict.
- Security Review Flow complements other tooling. It does not replace human security review or
  other GitLab security tools, such as
  [SAST](sast/_index.md) and
  [GitLab Advanced SAST](sast/gitlab_advanced_sast.md).

## Give feedback

You can give feedback on Security Review Flow in the following ways:

- To rate a review, select **thumbs up** or **thumbs down** on the flow's summary note.
- To give feedback on a finding, reply to the summary note with the finding ID, such as `F1`.
- For feature requests and other feedback, comment on
  [issue 646775](https://gitlab.com/gitlab-org/gitlab/-/work_items/646775).

## Troubleshooting

When you use Security Review Flow, you might encounter the following issues.

### The flow is not available to assign

The **Duo Security Review** service account is created for your top-level group when the
Security Review flow is turned on. The service account name includes the top-level group
name, for example `duo-security-review-gitlab-org`.

Confirm the status of the Security Review flow.

### The flow does not provide findings

Confirm you meet all [prerequisites](#prerequisites), then check that the flow was correctly assigned.

- Verify that you mentioned the **Duo Security Review** account (its username begins with `@duo-security-review-`).
- Verify [](../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off)
  and  are turned on for the top-level group.
- For GitLab Self-Managed, verify your instance is
  [configured for GitLab Duo](../../administration/gitlab_duo/configure/_index.md).

### The flow does not review every merge request

Unless the project has the Security Review profile applied,
you must manually assign the flow to a merge request.
Even with the profile applied, some merge requests are not reviewed automatically.
For more information, see [review merge requests automatically](#review-merge-requests-automatically).
If you assigned the flow but received no findings, see
[The flow does not provide findings](#the-flow-does-not-provide-findings).

When the flow reviews a merge request, a report with no findings typically means:

- No security issues were detected: The code logic was analyzed, and no vulnerabilities were identified.
- No security-relevant logic: The change does not contain code that impacts security (for example,
  documentation-only updates).

Note on large changes: For large merge requests, the flow operates within a bounded search and read
budget. In these cases, the flow might report no findings or still output findings but fail to cover the full
merge request, meaning important vulnerabilities could be missed. A completed review is not a guarantee of full
coverage. For more information, see [Known limitations](#known-limitations).

### Suggested changes do not apply cleanly

Suggestions are generated against the diff at review time. If you pushed new commits after
the review, line numbers might have shifted. Request a new review to get updated suggestions
against the current diff.

### I received an error about GitLab Credits

Your instance or group might have exhausted the [GitLab Credits](../../subscriptions/gitlab_credits.md)
for the current billing period. Contact your administrator to purchase additional credits, or wait for the
credits to reset at the start of the next billing period.
