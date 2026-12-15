# Test cases

Test cases in GitLab can help your teams create testing scenarios in their existing development platform.

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- Test cases as work items [introduced](https://gitlab.com/groups/gitlab-org/-/work_items/20594) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `work_item_test_case_migration`. Enabled by default.

> [!flag]
> The availability of test cases as work items is controlled by a feature flag.
> For more information, see the history.

Test cases integrate test planning directly into your GitLab workflows.
Teams can:

- Document test scenarios in the same platform where they manage code.
- Track test requirements alongside development tasks.
- Share test plans across implementation and testing teams.
- Manage test case visibility with confidential settings.
- Close and reopen test cases as needed.

Teams use test cases to streamline collaboration between development and testing teams,
which eliminates the need for external test planning tools.

Test cases also include the same features as [issues](../../user/project/issues/_index.md).

<i class="fa-youtube-play" aria-hidden="true"></i>
To learn how to use issues and epics to manage your requirements and testing needs
while integrating with your development workflows, see
[Streamline Software Development: Integrating Requirements, Testing, and Development Workflows](https://www.youtube.com/watch?v=wbfWM4y2VmM).

## Create a test case

- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/169256) the minimum user role from Reporter to Planner in GitLab 17.7.

Prerequisites:

- You must have the Planner, Reporter, Developer, Maintainer, or Owner role.

To create a test case in a GitLab project:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Select .
   In the **New test case** dialog, you can enter the new case's title, [description](../../user/markdown.md), attach a file, and assign [labels](../../user/project/labels.md).
1. Select **Create test case**.

## View a test case

You can view all test cases in the project in the test cases list. Filter the
issue list with a search query, including labels or the test case's title.

Prerequisites:

- Non-confidential test case in a public project: You don't have to be a member of the project.
- Non-confidential test case in a private project: You must have the Guest, Planner, Reporter, Developer, Maintainer, or Owner role for the project.
- Confidential test case (regardless of project visibility): You must have the Planner, Reporter, Developer, Maintainer, or Owner role for the project.

To view a test case:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. Select the title of the test case you want to view.

## Edit a test case

- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/169256) the minimum user role from Reporter to Planner in GitLab 17.7.

You can edit a test case's title and description.

Prerequisites:

- You must have the Planner, Reporter, Developer, Maintainer, or Owner role.
- Users demoted to the Guest role can continue to edit the test cases they created
  when they were in the higher role.

To edit a test case:

1. [View a test case](#view-a-test-case).
1. In the upper-right corner, select .
1. Edit the test case's title or description.
1. Select .

## Make a test case confidential

- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/169256) the minimum user role from Reporter to Planner in GitLab 17.7.

If you're working on a test case that contains private information, you can make it confidential.

Prerequisites:

- You must have the Planner, Reporter, Developer, Maintainer, or Owner role.

To make a test case confidential:

- When you [create a test case](#create-a-test-case): select the **Turn on confidentiality** checkbox.
- When you [view a test case](#view-a-test-case): in the upper-right corner, select  () > .

You can also use the [`/confidential` quick action](../../user/project/quick_actions.md#confidential) when both creating a new test case
or editing an existing one.

## Close a test case

- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/169256) the minimum user role from Reporter to Planner in GitLab 17.7.

When you want to stop using a test case, you can close it. You can [reopen a closed test case](#reopen-a-closed-test-case) later.

Prerequisites:

- You must have the Planner, Reporter, Developer, Maintainer, or Owner role.

To close a test case, on the test case's page, select  () > **Close test case**.

To view closed test cases:

1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
1. In the filter bar, set the  filter to the value .

## Reopen a closed test case

- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/169256) the minimum user role from Reporter to Planner in GitLab 17.7.

If you decide to start using a closed test case again, you can reopen it.

Prerequisites:

- You must have the Planner, Reporter, Developer, Maintainer, or Owner role.

To reopen a closed test case:

1. [View a test case](#view-a-test-case).
1. In the upper-right corner, select  () > **Reopen test case**.
