# Workplan

Capture the intent, approach, and steps for a unit of work in a structured workplan that GitLab Duo flows can run.

- Tier: Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed
- Status: Beta

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/240718) as an [experiment](../../policy/development_stages_support.md#experiment) in GitLab 19.0 [with a feature flag](../../administration/feature_flags/_index.md) named `workplan`. Disabled by default.
- Workplan widget [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/250010) in GitLab 19.4.
- **View** and **Implement** workplan actions in the GitLab Duo Agentic Chat empty state [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/252727) in GitLab 19.4.
- Workplan actions in the GitLab Duo Agentic Chat empty state [removed](https://gitlab.com/gitlab-org/gitlab/-/work_items/626672) in GitLab 19.5.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/work_items/643046) from experiment to [beta](../../policy/development_stages_support.md#beta) in GitLab 19.7.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

A workplan is a structured Markdown document attached to a work item. It captures the intent,
approach, and steps for a unit of work.

A workplan provides GitLab Duo agents with an agreed specification and a human-reviewable artifact on the
work item. With this context, an agent has more to work from than a short prompt, so it can run the
work more accurately.

You create a workplan with GitLab Duo or write one manually. GitLab Duo drafts the workplan from the
work item context, and you refine it. Agents then use the workplan as the primary specification for
the work.

The workplan is part of the [GitLab Duo Agent Platform](../duo_agent_platform/_index.md) and the
specification-driven development workflow.

You can add a workplan to issues and tasks.

After you turn on planning for a work item, the Implementation widget appears.
The widget has the following sections:

- : The status of the workplan.
- : The readiness level of the work item,
  or the status of its evaluation. It appears after the work item has a workplan.
- : The status of the implementation.
  It appears after GitLab Duo starts to implement the workplan.

The workplan status is one of the following:

- : The work item has no workplan, and you can create one.
- : The work item has no workplan, and you do not have permission to create one.
- : GitLab Duo starts to generate a workplan.
- : GitLab Duo reviews the work item before it writes the workplan.
- : GitLab Duo writes the workplan.
- : GitLab Duo needs your input to continue.
  When GitLab Duo asks questions, the status also shows the number of open questions.
- : All open questions from GitLab Duo are
  resolved, and the generation can continue.
- : GitLab Duo could not generate a workplan.
- : The generation was canceled before GitLab Duo wrote a workplan.
- : The work item has a workplan.

## Set up workplan generation

Before you can [generate a workplan with GitLab Duo](#generate-a-workplan-with-gitlab-duo),
your project and top-level group must be set up to run the  flow.

Prerequisites:

- The work item must be an issue or a task in a project. You cannot generate a workplan
  for a work item in a group.
- [GitLab Duo turned on](../duo_agent_platform/turn_on_off.md#turn-gitlab-duo-on-or-off).
- Flow execution and foundational flows turned on for the top-level group, with the
   flow selected. On GitLab Self-Managed, flow execution and
  foundational flows must also be turned on for the instance.
- The  and  settings turned on
  for the project.
- [Beta and experimental features turned on](../duo_agent_platform/turn_on_off.md#turn-on-beta-and-experimental-features)
  for the top-level group. On GitLab Self-Managed, they must be turned on for the instance.

For the steps to change these settings, see
[turn foundational flows on or off](../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).

## Benefits

A workplan separates intent from implementation:

- The work item description captures intent, or what you want and why.
  People read the description to understand the goal.
- The workplan captures implementation, or how to do the work.
  Agents follow the workplan to carry out the work.

This separation gives you three benefits:

- Intent protection: An agent iterates on the workplan in a field separate from the work item
  description, so your intent stays intact even as the plan changes across several runs.
- Plan review: An agent pauses after producing a workplan, so you can review, refine, and approve
  the plan before any work starts.
- Agent focus: Because the workplan is a dedicated field, an agent asked to plan work puts that
  context there instead of rewriting the description or other parts of the work item.

## When to use a workplan

Use a workplan when you plan to give work to an agent, either by selecting
or by providing the plan to a coding agent yourself. A workplan adds the most value when an agent runs
the work.

You do not need a workplan for small or well-understood changes, where planning adds more effort than it saves.

## Turn on planning for a work item

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/250010) in GitLab 19.4.
-  option [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/632233) in GitLab 19.6.

By default, the Implementation widget is hidden on a work item.
To show the widget, turn on planning for that work item.

Prerequisites:

- The Developer, Maintainer, or Owner role for the project.
- An issue or a task.

To turn on planning, on the work item, in the upper-right corner, use one of the following methods:

- To [generate a workplan with GitLab Duo](#generate-a-workplan-with-gitlab-duo), select .
  This option requires workplan generation to be [set up](#set-up-workplan-generation).
- To [write a workplan yourself](#create-a-workplan-manually), next to ,
  select the down arrow () > .
  The workplan editor opens.

The Implementation widget appears on the work item, and the  button no longer appears.
After you turn on planning for a work item, you cannot turn it off.

## Create a workplan

Create a workplan to describe how to complete a unit of work.

Prerequisites:

- The Developer, Maintainer, or Owner role for the project.
- Planning turned on for the work item.

You can generate a workplan with GitLab Duo or write one manually.

### Generate a workplan with GitLab Duo

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/248543) in GitLab 19.3 [with a feature flag](../../administration/feature_flags/_index.md) named `duo_workplan_async_flow`. Disabled by default.
- Generating a workplan in GitLab Duo Chat [removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/260695) in GitLab 19.6. Feature flag `duo_workplan_async_flow` removed.
- Running the flow without a CI/CD pipeline [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/267832) in GitLab 19.6 [with a feature flag](../../administration/feature_flags/_index.md) named `workplan_on_workhorse`. Disabled by default.
- Session icon in the Implementation widget [added](https://gitlab.com/gitlab-org/gitlab/-/work_items/631233) in GitLab 19.7.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/279033) to not read internal notes in GitLab 19.8.

GitLab Duo generates the workplan with the  flow, which runs in the background.
When you select  to [turn on planning](#turn-on-planning-for-a-work-item) for a work item,
GitLab Duo starts to generate a workplan.

GitLab Duo does not read [internal notes](../discussions/_index.md#add-an-internal-note) when it generates a workplan.
An [automation](../duo_agent_platform/automations/_index.md#event-based-automations) can start the flow when you mention its service account.
If you mention it in an internal note, the flow does not receive the content of that thread.

Prerequisites:

- The Developer, Maintainer, or Owner role for the project.
- Workplan generation [set up](#set-up-workplan-generation).
- [GitLab Credits](../../subscriptions/gitlab_credits.md) available. The flow does not consume
  credits, but cannot start without them.

To generate a workplan with GitLab Duo:

1. On the work item, in the Implementation widget, select .
1. If GitLab Duo asks questions, answer them in the comment threads on the work item.
   If the decision log is available, GitLab Duo updates the work item
   description with your first answer to each question, unless the thread is internal.
   To see what an answer changed, on the question, select .
   Then, in the Implementation widget, select .

GitLab Duo writes the workplan to the Implementation widget, and the status changes to
.

The flow runs in the background, so you can leave the page while GitLab Duo works.
When GitLab Duo needs your input, you receive a to-do item and an email.

To follow the progress of a run, or to find out why the generation failed,
open the [session](../duo_agent_platform/sessions/_index.md) for the latest run.
In the Implementation widget, next to the status,
select  ().
The icon appears when the status is ,
, or .
To close the GitLab Duo sidebar, select  () again.

If the generation fails, in the Implementation widget, select .

### Create a workplan manually

To create a workplan manually:

1. On the work item, in the Implementation widget, select  > .
1. Optional. From the template dropdown list, select a workplan template.
1. Enter the workplan content. To switch between editors, select
   or .
1. Select .

Workplan templates are [description templates](../project/description_templates.md) with filenames
that end in `.plan`.

## View a workplan

To view a workplan:

1. Go to the work item.
1. In the Implementation widget, select .

The workplan opens in a panel and shows the rendered content.

## Edit a workplan

Prerequisites:

- Permission to edit the work item.

To edit a workplan:

1. On the work item, in the Implementation widget, select .
1. In the panel, select .
1. Make your changes.
1. Select .

To discard your changes, select .

## Regenerate a workplan

- Regenerating from the Implementation widget [introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268677) in GitLab 19.7.

Regenerate a workplan to replace its content with a new version from GitLab Duo.

Prerequisites:

- The Developer, Maintainer, or Owner role for the project.
- Workplan generation [set up](#set-up-workplan-generation).
- [GitLab Credits](../../subscriptions/gitlab_credits.md) available. The flow does not consume
  credits, but cannot start without them.

To regenerate a workplan:

1. On the work item, in the Implementation widget, use one of the following methods:
   - Next to , select the down arrow () > .
   - Select .
     Then, in the panel, select  () > .
1. In the confirmation dialog, select .
1. If GitLab Duo asks questions, answer them in the comment threads on the work item.
   If the decision log is available, GitLab Duo updates the work item
   description with your first answer to each question, unless the thread is internal.
   To see what an answer changed, on the question, select .
   Then, in the Implementation widget, select .

GitLab Duo replaces the existing workplan, including any edits, with the new version.
This action cannot be undone.

## Resolve all questions from GitLab Duo

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/269982) in GitLab 19.7.

When GitLab Duo asks questions while it generates a workplan, you can resolve all open questions at once.
Use this option when you do not want to answer each question.

Prerequisites:

- The Developer, Maintainer, or Owner role for the project.

To resolve all questions:

1. On the work item, in the Implementation widget, select
   () > .
1. To continue the generation, select .
   If you cannot start GitLab Duo flows, the Implementation widget shows a message instead.
   Someone who can start GitLab Duo flows must continue the generation.

## Delete a workplan

Prerequisites:

- Permission to edit the work item.

To delete a workplan:

1. On the work item, in the Implementation widget, select .
1. In the panel, select  () > .
1. In the confirmation dialog, select .

This action cannot be undone.

## Readiness

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/248374) in GitLab 19.3 [with a feature flag](../../administration/feature_flags/_index.md) named `workplan_score`. Disabled by default.
- [Renamed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259555) from confidence score to readiness score in GitLab 19.5.
- Feature flag [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/268375) to `workplan` in GitLab 19.6. Disabled by default.
- Feature flag `workplan_score` [removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/271667) in GitLab 19.7.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

Readiness shows how ready a work item is for GitLab Duo to
[implement](#implement-a-workplan-with-gitlab-duo).
GitLab Duo evaluates how complete, clear, and well scoped the work item is,
and shows the result as a readiness level.

Prerequisites:

- Planning turned on for the work item.

In the Implementation widget, the readiness level appears as
, , or .
The readiness level appears after GitLab Duo generates a workplan and
evaluates the work item.

While GitLab Duo evaluates the work item, the
Implementation widget shows .
If the work item has no readiness level, the widget shows one of the following:

- : The session failed before the evaluation finished.
- : The session was canceled before the evaluation finished.
- : GitLab Duo did not evaluate the current workplan.
  For example, you created or edited the workplan manually.

To try again, [regenerate the workplan](#regenerate-a-workplan).

To view feedback on how to improve readiness, select
() next to the readiness level.
The feedback opens in a drawer and shows one of the following:

- Suggested changes to the work item or its workplan
- , when GitLab Duo has no suggestions

If the feedback cannot be loaded, the drawer shows an error.
To load the feedback again, select .

To close the drawer, select  again.

To improve readiness, make the suggested changes.
For example, add requirements, acceptance criteria, and constraints to the work item
description and to the workplan steps.

## Decision log

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/249268) in GitLab 19.3 [with a feature flag](../../administration/feature_flags/_index.md) named `decision_log`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

The decision log is a record of the decisions made about a work item. It keeps the reason for
each decision next to the work item, so the history is not lost in chat or in comment threads.

The decision log is available on issues and tasks, and on custom work item types based on issues or tasks.
A work item does not need a workplan to have a decision log.

GitLab Duo adds a decision to the log when it settles an open question while it plans the work.
You can also record a decision yourself at any time.

Prerequisites:

- The Planner, Reporter, Security Manager, Developer, Maintainer, or Owner role for the project.

To open the decision log:

- On the work item, in the header, select  ().

The button shows a count of the decisions on the work item.

### Record a decision manually

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/254465) in GitLab 19.5 [with a feature flag](../../administration/feature_flags/_index.md) named `decision_log`. Disabled by default.

To record a decision manually:

1. On the work item, in the header, select  ().
1. In the panel, select .
1. Complete the fields. The required fields are , , and .
1. Optional. In , explain why you chose this option over other options.
1. Optional. In , add a link to where the discussion happened, such as Slack,
   Google Docs, or GitLab.
1. Select .

### Record a decision with a quick action

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/634656) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `decision_log`. Disabled by default.

To record a decision from a comment:

1. On the work item, reply to a thread or add a new comment.
1. Enter `/decision` followed by the decision text. For example, `/decision We will use the REST API`.
1. Select  or .

You are the decider. The decision shows in the decision log with a link to the thread.
If the comment holds only the quick action, GitLab does not post the comment.
A new comment that holds only the quick action has no thread, so the decision shows without a link.

The quick action does not resolve the thread. To resolve the thread, select .

### Record a decision from a thread

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/634656) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `decision_log`. Disabled by default.

To record a decision that a thread settled:

1. On the work item, below the thread, next to , select the dropdown list ().
1. Select .
1. Complete the fields. The  field links to the thread.
1. Select .

GitLab creates the decision and resolves the thread.

## Implement a workplan with GitLab Duo

When a workplan exists, GitLab Duo can implement it in a merge request. GitLab Duo treats
the workplan as the primary specification and uses the work item description and comments only for
additional context.

Prerequisites:

- The Developer, Maintainer, or Owner role for the project.
- GitLab Duo Agent Platform remote flows turned on.
- [Developer Flow](../project/merge_requests/developer.md) turned on for the top-level
  group and the project. For more information, see
  [turn foundational flows on or off](../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).

To implement a workplan with GitLab Duo, use one of the following methods:

- On the work item, in the Implementation widget, select .
- Open the workplan, then implement it from the panel:
  1. On the work item, in the Implementation widget, select .
  1. In the panel, select .

While an implementation is in progress or complete,
does not appear, so you cannot start a second implementation at the same time.

### Implementation status

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/638199) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `workplan`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

After you implement a workplan with GitLab Duo, the Implementation widget shows the
implementation status.

In the  section, the status is one of the following:

- : The implementation has started and is not complete.
- : The implementation session failed.
- : The implementation session was stopped,
  or all merge requests from the implementation were closed.
- : All merge requests from the implementation are merged.
- : GitLab Duo regenerates the workplan.
  When GitLab Duo needs your input, the status changes to .

The  section shows the status of the implementation:

- : GitLab Duo writes the code for a new merge request.
- : GitLab Duo updates an open merge request.
- : GitLab Duo needs your input in the session to continue.
- : The session ended without a merge request.
  To find out why, view the session.
- : At least one open merge request has no reviewers.
- : All open merge requests have reviewers.
- : All merge requests are merged.

The  section does not appear when the implementation fails or is canceled.

To view the session for an implementation that is in progress or needs attention,
in the  section, select  ().
When the implementation fails, or GitLab Duo regenerates the workplan, the icon appears
next to the status in the  section.

When GitLab Duo has created merge requests, the  section links to them,
except when the status is  or :

- For one merge request, select .
- For more than one merge request, select the number of merge requests to go to the
   section of the work item.

While an implementation is in progress or complete, the readiness level is hidden.
When the implementation is canceled, the readiness level and
 appear again.
When the implementation fails, the readiness level appears again, and
 appears only if you cannot restart the failed session.

When the implementation is complete, you cannot regenerate the workplan.

### Update an implementation

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/638203) in GitLab 19.7 [with a feature flag](../../administration/feature_flags/_index.md) named `workplan`. Disabled by default.

> [!flag]
> The availability of this feature is controlled by a feature flag.
> For more information, see the history.

After you change the workplan, GitLab Duo can update the merge requests from the implementation.
GitLab Duo pushes the changes to the source branches of the open merge requests.
If a change affects a merged merge request, GitLab Duo opens a new merge request.

Prerequisites:

- The Developer, Maintainer, or Owner role for the project.
- GitLab Duo Agent Platform remote flows turned on.
- [Developer Flow](../project/merge_requests/developer.md) turned on for the top-level
  group and the project. For more information, see
  [turn foundational flows on or off](../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).
- A  status of
  or .
- No GitLab Duo session running for the work item.
- Changes to the workplan after the latest implementation session started.

To update an implementation:

1. On the work item, in the Implementation widget, next to the  section,
   select the vertical ellipsis ().
1. Select .

While GitLab Duo updates the merge requests, the  status is
.

### Implement a work item without a workplan

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/work_items/632233) in GitLab 19.6.

For a small or well-understood change, GitLab Duo can implement the work item without a workplan.
GitLab Duo starts the Developer Flow with the work item as context, and planning stays off.

Prerequisites:

- The Developer, Maintainer, or Owner role for the project.
- GitLab Duo Agent Platform remote flows turned on.
- [Developer Flow](../project/merge_requests/developer.md) turned on for the top-level
  group and the project. For more information, see
  [turn foundational flows on or off](../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).

To implement a work item without a workplan:

- On a work item without planning turned on, next to ,
  select the down arrow () > .

## Related topics

- [GitLab Duo Agent Platform](../duo_agent_platform/_index.md)
- [Planner Agent](../duo_agent_platform/agents/foundational_agents/planner.md)
- [Description templates](../project/description_templates.md)
- [Work items](_index.md)

## Troubleshooting

When you work with workplans, you might encounter the following issues.

### Workplan generation is not available

 and the other workplan generation actions might not be available,
even though you [set up workplan generation](#set-up-workplan-generation).
To find out why, hover over the unavailable action.
The message names the first setting that is turned off for the project.

GitLab Duo can generate a workplan only when all of these settings are turned on for the project:

- GitLab Duo
- Flow execution
- Foundational flows
- The  flow

To change these settings, see
[turn foundational flows on or off](../duo_agent_platform/flows/foundational_flows/_index.md#turn-foundational-flows-on-or-off).

When you change the foundational flow settings for a top-level group, GitLab copies the change
to each subgroup and project in background jobs.
In a large group, the change can take a long time to reach every project.
Until the change reaches a project, the project keeps its previous settings.
For more information, see
[service account and automation setup](../duo_agent_platform/flows/foundational_flows/_index.md#service-account-and-automation-setup).

While you wait for the change to reach the project:

- Saving the top-level group settings again does not make the change reach projects faster.
- Adding the flow's service account to the group or project yourself does not make
   available.
  GitLab adds the service account for you.
