# Work items

Organize your team's work with GitLab work items. Track tasks, epics, issues, and objectives in a unified view to connect strategy with implementation and monitor progress.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Work items are the core elements for planning and tracking work in GitLab.
Issues, epics, tasks, and the other types listed on this page are all work items.
They share one framework, so you view and manage them together in one list.

Use work items to break large goals into smaller units of work, from strategic initiatives
to individual tasks.
Each unit stays connected to the goal it supports.

Work items form a hierarchy, so you can see how each task contributes to a larger goal.
This structure supports planning frameworks like Scrum, Kanban, and portfolio management,
and shows progress at every level.

## Work item types

GitLab supports the following work item types:

- [Issues](../project/issues/_index.md): Track tasks, features, and bugs.
- [Epics](../group/epics/_index.md): Manage large initiatives across multiple milestones and issues.
- [Tasks](../tasks.md): Track small units of work.
- [Objectives and key results](../okrs.md): Track strategic goals and their measurable outcomes.
- [Incidents](../../operations/incident_management/incidents.md): Track and resolve service disruptions.
- [Service Desk tickets](../project/service_desk/_index.md): Respond to support requests that arrive by email.
- [Test cases](../../ci/test_cases/_index.md): Integrate test planning directly into your GitLab workflows.

Incidents open on their own details page, with incident-specific sections such as alerts and timeline events.

You can also [configure work item types](configurable_work_item_types.md)
to create new types and control their availability across
groups and projects.

## View all work items

- [Introduced](https://gitlab.com/groups/gitlab-org/-/epics/11918) in GitLab 18.7 [with a feature flag](../../administration/feature_flags/_index.md) named `work_item_planning_view`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/520452) in GitLab 18.10. Feature flag `work_item_planning_view` removed.

The  list is the central place to view and manage all work item types
(such as issues, epics, and tasks) for a project or group. Use this view to
understand the full scope of work in your project or group and prioritize effectively.

The  list replaces the separate  and  lists.
If you had pinned  or ,  is pinned in their place.
URLs that contain `/epics/:iid` or `/issues/:iid` redirect to `/work_items/:iid`.

To view work items for a project or group:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .

In the Premium and Ultimate tiers, you can also view work items as a board grouped by status.
For more information, see [board view](board_view.md).

### Filter work items

The  list shows all work item types by default. To view a specific type
(for example, only issues or only epics), use the  filter.

To filter the work items list:

1. At the top of the page, from the filter bar, select a filter, operator, and its value.
   For example, to view only epics, select the filter , operator , and value **Epic**.
1. Optional. Add more filters to refine your search.
1. Press <kbd>Enter</kbd> or select the search icon ().

#### Available filters

- Filtering by description [introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/536876) in GitLab 18.3.

These filters are available for work items:

- Assignee
  - Operators: `is`, `is not one of`, `is one of`
- Author
  - Operators: `is`, `is not one of`, `is one of`
- Confidential
  - Values: `Yes`, `No`
- Contact
  - Operators: `is`
- Status
  - Operators: `is`
- Health status
  - Operators: `is`, `is not`
- Iteration
  - Operators: `is`, `is not`
- Label
  - Operators: `is`, `is not one of`, `is one of`
- Milestone
  - Operators: `is`, `is not`
- My reaction
  - Operators: `is`, `is not`
- Organization
  - Operators: `is`
- Parent
  - Operators: `is`, `is not`
  - Values: Any `Issue`, `Epic`, `Objective`
- Release
  - Operators: `is`, `is not`
- Search within
  - Operators: `Titles`, `Descriptions`
- State
  - Values: `Any`, `Open`, `Closed`
- Type
  - Values: `Issue`, `Incident`, `Task`, `Epic`, `Objective`, `Key Result`, `Test case`
- Weight
  - Operators: `is`, `is not`

The  and  dropdown lists show only active users.
To filter by a blocked or deactivated user, type their username without the `@`, then press <kbd>Enter</kbd>.

To access filters you've used recently, on the left side of the filter bar, select the
 () dropdown list.

### Sort work items

- Sorting by status [introduced](https://gitlab.com/groups/gitlab-org/-/epics/18638) in GitLab 18.5 [with a feature flag](../../administration/feature_flags/_index.md) named `work_item_status_mvc2`. Enabled by default.
- Sorting by status [generally available](https://gitlab.com/gitlab-org/gitlab/-/issues/576610) in GitLab 18.6. Feature flag `work_item_status_mvc2` removed.

Sort the list of work items by the following:

- Created date
- Updated date
- Start date
- Due date
- Title
- Status
- Weight

To change the sorting criteria:

1. On the right of the filter bar, select  () to open the display preferences drawer.
1. At the top of the drawer, select the  dropdown list.

To change the sort order between ascending and descending:

1. On the right of the filter bar, select  () to open the display preferences drawer.
1. At the top of the drawer, next to the  dropdown list, select **Sort direction** ( or ).

For more information about sorting logic, see
[sorting and ordering issue lists](../project/issues/sorting_issue_lists.md).

### Subscribe to an RSS feed of the work item list

GitLab provides an RSS feed of the work item list.

To subscribe to the feed:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. Optional. Apply filters to narrow the list.
1. In the upper-right corner, select  () > .

By default, the feed contains all work item types. If you applied filters, the feed matches
those filters instead.

The feed URL contains a [feed token](../../security/tokens/_index.md#feed-token) that
authenticates you as the feed reader.

## Configure list display preferences

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/393559) in GitLab 18.2.
- Support for issues [added](https://gitlab.com/gitlab-org/gitlab/-/issues/520791) in GitLab 18.7.

Customize how work items are displayed on the list pages by showing or hiding specific metadata
fields and configuring view preferences.

GitLab saves your display preferences at different levels:

- : Saved per namespace. You can have different field visibility settings for different
  groups and projects based on your workflow needs. For example, you can show assignee and labels
  in one group or project, but hide them in another.
- : Saved globally across all projects and groups, and on all your devices.

To configure display preferences:

1. In the top bar, select  and find your project or group.
1. In the left sidebar, select  > .
1. On the right of the filter bar, select  () to open the display preferences drawer.
1. Under , turn on or turn off the metadata you want to display:
   - Status (for issues)
   - Assignee
   - Labels
   - Weight (for issues)
   - Milestone
   - Iteration (for issues)
   - Dates: Due dates and date ranges
   - Health: Health status indicators
   - Blocked/Blocking: Blocking relationship indicators
   - Comments: Comment counts
   - Popularity: Popularity metrics

   Fields you turn on appear under . Fields you turn off appear under .
1. Optional. To search for a specific field, use the  input.
1. Under , turn on or turn off  to choose how
   work items open when you select them:
   - On (default): Items open in a drawer on the right side of the screen.
   - Off: Items open in a full page view.

## Work item Markdown reference

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/352861) in GitLab 18.1 [with a feature flag](../../administration/feature_flags/_index.md) named `extensible_reference_filters`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/197052) in GitLab 18.2. Feature flag `extensible_reference_filters` removed.

You can reference work items in GitLab Flavored Markdown fields with `[work_item:123]`.
You can also use the reference format for each type, such as `#123` for an issue or `&123` for an epic.
For more information, see [GitLab-specific references](../markdown.md#gitlab-specific-references).

## Work items in merge requests

- [Introduced](https://gitlab.com/groups/gitlab-org/plan-stage/-/work_items/456) in GitLab 18.11 [with a feature flag](../../administration/feature_flags/_index.md) named `mr_related_work_items`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/233554) in GitLab 19.0. Feature flag `mr_related_work_items` removed.

When you reference a work item in a merge request description, it appears automatically in
the  widget in the merge request sidebar. The widget groups work items by how they are linked:

- : Work items linked with a
  [closing pattern](../project/issues/managing_issues.md#closing-issues-automatically),
  such as `Closes #123`, or linked manually with .
  These work items close automatically when the MR merges.
- : Work items linked manually with .
  These work items are not closed when the MR merges.
- : Work items referenced in the description but not linked with a closing pattern,
  such as `Related to #456`. These work items are not closed when the MR merges.

If the widget contains more than two work items, it collapses by default. Select the widget
header to expand it. Select any work item to open it in a drawer.

### Link work items manually

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/238648) in GitLab 19.1 [with a feature flag](../../administration/feature_flags/_index.md) named `explicit_mr_work_item_relations`. Disabled by default.
- [Enabled on GitLab.com, GitLab Self-Managed, and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/256281) in GitLab 19.5.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/263133) in GitLab 19.6. Feature flag `explicit_mr_work_item_relations` removed.

You can also link work items to a merge request without editing the merge request description.
Work items you link this way appear in the  or  group, and the merge request
appears in each linked work item's  section.

Prerequisites:

- You must have at least the Developer role for the project.

To link an existing work item to a merge request:

1. On the merge request page, in the right sidebar, in the  section,
   select  ().
1. In the  dialog, from the  dropdown list, select
    or .
1. In the search field, search for the work item, or enter its URL or reference ID,
   then select it.
1. Select .

To create a work item and link it to a merge request:

1. On the merge request page, in the right sidebar, in the  section,
   select  ().
1. In the  dialog, from the  dropdown list, select
    or .
1. Select .
1. From the  dropdown list, select a project.
1. From the  dropdown list, select a work item type.
1. Complete the fields.
1. Select **Create** for the type you selected, for example **Create issue**.

To remove a link:

1. On the merge request page, in the right sidebar, in the  section, next to the
   work item, select  ().

You cannot remove work items that a closing pattern or a mention in the merge request description
added.

To link a work item from another project, enter its URL or its full reference, such as
`group/project#123`.

## Related topics

- [Linked items](linked_items.md)
- [Issue boards](../project/issue_board.md)
- [Labels](../project/labels.md)
- [Iterations](../group/iterations/_index.md)
- [Milestones](../project/milestones/_index.md)
- [Custom fields](custom_fields.md)
- [Configurable work item types](configurable_work_item_types.md)
- [Workplan](workplan.md)
