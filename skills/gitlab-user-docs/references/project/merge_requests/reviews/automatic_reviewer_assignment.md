# Recommend Reviewers Flow and automatic reviewer assignment

Get reviewer recommendations from the Recommend Reviewers Flow, or automatically assign Code Owners as reviewers.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

GitLab can recommend or assign reviewers for your merge requests, so you don't have to select them
by hand:

- Use the Recommend Reviewers Flow to get reviewer recommendations from GitLab Duo based on your
  approval rules, including Code Owner rules.
- Use automatic reviewer assignment to assign the Code Owners of changed files as reviewers.

## Recommend Reviewers Flow

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/236211) in GitLab 19.0 as a [beta](../../../../policy/development_stages_support.md#beta) project setting [with a feature flag](../../../../administration/feature_flags/_index.md) named `dap_powered_recommend_reviewers`. Disabled by default.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/issues/607677) in GitLab 19.4 to use a flow trigger instead of a project setting. Feature flag `dap_powered_recommend_reviewers` removed.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/257534) in GitLab 19.5 to create a trigger that runs when a merge request is created.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/257235) in GitLab 19.5 to recommend reviewers in the merge request sidebar instead of assigning them.
- Requesting recommendations for existing merge requests [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/260988) in GitLab 19.5.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261192) in GitLab 19.5.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271061) in GitLab 19.7 to bill the merge request author instead of the namespace when the author's action triggers the automation, and to bill the user who runs the flow manually.

The Recommend Reviewers Flow recommends the reviewers best suited to review your merge
request.
It recommends the minimum number of reviewers needed to satisfy each approval rule, and chooses
reviewers based on availability, workload, and time zone.

Recommended reviewers appear in the merge request sidebar and you choose which of the reviewers to assign.

This feature runs on the [GitLab Duo Agent Platform](../../../duo_agent_platform/_index.md), and
replaces the **Reviewer assignment strategy** project setting used in GitLab 19.3 and earlier.

For a click-through demo, see [Recommend Reviewers Flow](https://click-through-demo-generator-v-2-d63870.gitlab.io/demos/recommended-reviewer-flow/).

### Prerequisites

- Meet the [prerequisites for the GitLab Duo Agent Platform](../../../duo_agent_platform/_index.md#prerequisites).
- Turn on  and select  under
  [for the top-level group](../../../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).
- Have the Developer, Maintainer, or Owner role for the project.

### Billing

Usage for the Recommend Reviewers Flow is billed based on how the flow starts:

- When the merge request author creates the merge request or marks it ready, usage is billed to the author.
- When someone else marks the merge request ready, usage is billed to the namespace.
- When a user selects  or , usage is billed to that user.

If the flow's automation is set up to run on a different merge request action, usage is billed the same way.
The author is billed when the author causes the event, and the namespace is billed when someone else does.
For the  action, usage is billed to the namespace, regardless of who causes the event.

For more information, see [billing subjects for credit usage](../../../../subscriptions/gitlab_credits.md#billing-subjects-for-credit-usage).

### Use the flow

The flow runs automatically when you create a merge request, including drafts.

When the flow finishes, recommended reviewers appear in the right sidebar under
 > , grouped by approval rule.
Recommendations might take a moment to appear.

GitLab removes the recommendations when the merge request is merged or closed.

The flow uses an automation in each project and a [service account](../../../duo_agent_platform/flows/foundational_flows/_index.md#service-accounts) in the top-level group.
GitLab creates both when you turn on the flow.
You can find and modify the automation on the  >  page of a project.

#### Assign a recommended reviewer

To see why the flow recommended a user, hover over the user.

To assign a recommended reviewer to your merge request:

- Under , next to the user you want to assign, select  ().

After you assign a reviewer, they no longer appear under .

#### Request recommendations manually

Run the flow manually to request recommendations on an existing merge request, for example in the following cases:

- The flow didn't find any recommendations.
- You want new recommendations.
- The merge request existed before you turned on the flow.

To request recommendations, in the right sidebar, under  > :

- If no recommendations are shown, select .
- If recommendations are shown, select  () > .

 is unavailable while the flow runs.

#### Run the flow only when a merge request is marked ready

Prerequisites:

- The Maintainer or Owner role for the project.

By default, the flow runs when you create a merge request, including drafts.
To run the flow only when a draft merge request is marked as ready instead,
turn off the default automation and then create another automation:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Select .
1. In , enter a name for the automation.
1. From the  dropdown list, select .
1. Under , if a schedule is open, select .
1. Select  > , then:
   1. From the  dropdown list, select .
   1. From the  dropdown list, select .
   1. Select .
1. Select .

To run the flow on merge requests that you do not create as drafts, request recommendations manually.

For more information about creating and editing automations, see [automations](../../../duo_agent_platform/automations/_index.md).

### Reviewer selection

For each approval rule on the merge request, the flow recommends the minimum number of reviewers needed to satisfy the rule.

The flow does not recommend reviewers for a rule in the following cases:

- The current reviewers already satisfy the rule.
- The rule is optional, which means it requires zero approvals.
  Examples include the optional  rule and optional rules created by merge request approval policies.

The flow also does not recommend users who are already reviewers.

To choose between eligible approvers for a rule, the flow considers the following for each approver:

- Availability, based on their [status](../../../profile/_index.md#set-your-status).
- Review workload, based on how many open merge requests they were asked to review in the last 15 days.
  A merge request counts half as much after they submit a review, approve it, or request changes.
- Local time, based on the time zone in their profile.
- Most recent activity.

For an  rule, which has no specific approvers, the following conditions determine the candidates:

- Only direct members of the project are candidates.
  Members who get their access from a parent group or an invited group are not candidates.
- Only members whose role is allowed to merge or push to the [protected](../../repository/branches/protected.md)
  target branch are candidates.
  If no role is allowed, or no member has an allowed role, members with the Developer, Maintainer,
  or Owner role are candidates.

### Troubleshooting

When you use the Recommend Reviewers Flow, you might encounter the following issues.

#### The flow does not recommend reviewers

When the flow runs but does not recommend anyone, the sidebar shows no message.
If you can edit the merge request,  appears under  >  instead.

The flow does not recommend reviewers in the following cases:

- No approval rule needs reviewers, because each rule is optional or the current reviewers already satisfy it.
- The person who creates the merge request, or marks it as ready, does not have the Developer,
  Maintainer, or Owner role for the project.
  To get recommendations, ask a user with one of these roles to request recommendations manually.
- The only rule that needs reviewers is an  rule, and the project has
  no direct members, other than the merge request author, with the Developer, Maintainer, or Owner role.
  To get recommendations, add [direct members](../../members/_index.md) to the project with one of these roles.

You can also assign reviewers manually.

## Automatic reviewer assignment

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/224175) in GitLab 18.10 [with a feature flag](../../../../administration/feature_flags/_index.md) named `auto_assign_code_owner_reviewers`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/239965) in GitLab 19.1. Feature flag `auto_assign_code_owner_reviewers` removed.

When you enable automatic reviewer assignment, GitLab assigns the
[Code Owners](../../codeowners/_index.md) of changed files as reviewers on a merge request.

Prerequisites:

- The project must have a `CODEOWNERS` file.
- The Maintainer or Owner role for the project.

### Enable automatic reviewer assignment

To turn on automatic reviewer assignment for a project:

1. In the top bar, select **Search or go to** and find your project.
1. Select **Settings** > **Merge requests**.
1. Go to the **Automatic reviewer assignment** section.
1. Select **Automatically assign all code owners as reviewers**.
1. Select **Save changes**.

### When GitLab assigns reviewers

After you turn on the setting, GitLab assigns Code Owners as reviewers when:

- A merge request is created in a ready state.
- A draft merge request is marked as ready.

GitLab assigns every Code Owner that matches the files changed in the merge request.

GitLab skips auto-assignment when:

- The merge request is a draft.
- The merge request already has a reviewer. [`@GitLabDuo`](../duo_in_merge_requests.md#use-gitlab-duo-to-review-your-code) is excluded from this check.
- No code owner matches the files changed in the merge request.
- The merge request author does not have permission to set merge request metadata.

## Related topics

- [Code Owners](../../codeowners/_index.md)
- [Merge request reviews](_index.md)
- [Merge request approval rules](../approvals/rules.md)
