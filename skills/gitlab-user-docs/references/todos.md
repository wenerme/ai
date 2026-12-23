# To-Do List

Task management, actions, and access changes.

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Your *To-Do List* is a chronological list of items waiting for your input.
The items are known as *to-do items*.

You can use the To-Do List to track actions
related to the work you do in GitLab. When people contact you or your attention is
needed, a to-do item appears in your To-Do List.

## Access the To-Do List

To access your To-Do List:

In the upper-right corner, select **To-do items** ().

### Filter the To-Do List

To filter your To-Do List:

1. Above the list, put your cursor in the text box.
1. Select from one of the predefined filters.
1. Press <kbd>Enter</kbd>.

### Sort the To-Do List

To sort the To-Do List:

1. On the **To Do** tab, in the upper-right corner, select from the options:

   - **Recommended** sorts by the combination of created date and previously snoozed dates, with previously snoozed items at the top.
   - **Updated** sorts by the date the item was most recently updated.
   - **Label priority** sorts [by priorities you've set](project/labels.md#set-label-priority).

1. Optional. Select the sort direction.

> [!note]
> On the **Snoozed** and **Done** tabs, **Recommended** sorts items by their creation date only.

### Group the To-Do List

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/261843) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `todos_grouped_view`. Disabled by default.
- [Generally available](https://gitlab.com/gitlab-org/gitlab/-/work_items/634772) in GitLab 19.6. Feature flag `todos_grouped_view` removed.

You can group to-do items by the issue, merge request, or other item they relate to.
Each group lists its to-do items and shows how many there are.

To group the To-Do List:

- On the  tab, in the upper-right corner, select .

GitLab saves your choice in your browser for the next time you visit the To-Do List.
To show the to-do items as a list again, select .

Only the to-do items on the current page are grouped.
Other pages might have more to-do items for the same item.

## Actions that create to-do items

- Multiple to-do items [enabled on GitLab Self-Managed](https://gitlab.com/gitlab-org/gitlab/-/issues/28355) in GitLab 17.8. Feature flag `multiple_todos` enabled by default.
- Multiple to-do items [generally available](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/178897) in GitLab 17.9. Feature flag `multiple_todos` removed.
- Review to-do items [changed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/260625) to one per reviewer in GitLab 19.5.
- To-do items [no longer created](https://gitlab.com/gitlab-org/gitlab/-/work_items/340655) when you assign yourself or request your own review in GitLab 19.6.

Many to-do items are created automatically.
Some of the actions that add a to-do item to your To-Do List:

- Someone else assigns an issue or merge request to you.
- Someone else requests your review on a merge request.
- You're mentioned in the description or
  comment of an issue, merge request, or epic.
- You're mentioned in a comment on a commit or design.
- The CI/CD pipeline for your merge request fails.
- An open merge request cannot be merged due to conflict, and one of the
  following is true:
  - You're the author.
  - You're the user that set the merge request to automatically merge after a
    pipeline succeeds.
- GitLab cancels [auto-merge](project/merge_requests/auto_merge.md) on your merge request
  for one of these reasons:
  - Its target branch was merged and deleted.
  - Its target branch has new commits, and you must rebase your merge request.
- A merge request is removed from a [merge train](../ci/pipelines/merge_trains.md), and you're the user that added it.
- A member access request is raised for a group or project you're an owner of.

If a flow or external agent assigns you or requests your review, you still get a to-do item, even if you triggered it.

In GitLab 17.8 and later, you receive a new to-do notification every time someone mentions you, even in the same issue or merge request.

For other actions that create to-do items like assignments or review requests,
you receive only one notification per action type, even if that action occurs multiple times in the same issue or merge request.

When someone reviews your merge request, you receive one to-do item per reviewer.
When the same reviewer reviews it again, their earlier to-do item is marked as done and a new one is created.

To-do items aren't affected by [GitLab notification email settings](profile/notifications.md).
The only exception: If your notification setting is set to **Custom** and **Merge request you're eligible to approve is created** is
selected, you get a to-do item when you are eligible to approve a merge request.

## Create a to-do item

You can manually add an item to your To-Do List.

1. Go to your:

   - Issue
   - Merge request
   - Epic
   - Design
   - Incident
   - Objective or key result
   - Task

1. In the upper-right corner, select **Add to To-Do List** ().

### Create a to-do item by mentioning someone

You can create a to-do item by mentioning someone anywhere except for a code block. Mentioning a user many times in one message only creates one to-do item.

For example, from the following comment, everyone except `frank` gets a to-do item created for them:

````markdown
@alice What do you think? cc: @bob

- @carol can you please have a look?

> @dan what do you think?

Hey @erin, this is what they said:

```
Hi, please message @frank :incoming_envelope:
```
````

### Create a to-do item for a comment

- Status: Beta

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/251726) as a [beta](../policy/development_stages_support.md#beta) in GitLab 19.6 [with a feature flag](../administration/feature_flags/_index.md) named `todo_for_comment`. Disabled by default.
- [Enabled on GitLab.com](https://gitlab.com/gitlab-org/gitlab/-/work_items/639189) in GitLab 19.7.
- [Enabled on GitLab Self-Managed and GitLab Dedicated](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/278320) in GitLab 19.7.
- [Feature flag `todo_for_comment` removed](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280863) in GitLab 19.8.

You can add a to-do item for one comment on an issue, merge request, epic, or task.
The to-do item links to the comment.
You cannot add a to-do item for a comment on a commit's page, even when the comment appears in a merge request.

To create a to-do item for a comment:

1. Go to your issue, merge request, epic, or task.
1. Find the comment.
1. In the upper-right corner of the comment, select  ().
1. Select .

To mark the to-do item as done from the comment, select  () > .

## Actions that mark a to-do item as done

Various actions on the to-do item object (like issue, merge request, or epic) mark its
corresponding to-do item as done.

To-do items are marked as done if you:

- Add an emoji reaction to the description or comment.
- Add or remove a label.
- Change the assignee.
- Change the milestone.
- Close the to-do item's object.
- Create a comment.
- Edit the description.
- Resolve a design discussion thread.
- Accept or deny a project or group membership request.

To-do items are not marked as done if you:

- Add a linked item (like a linked issue).
- Add a child item (like child epic or task).
- Add time tracking.
- Assign yourself.
- Change the health status of an issue.

If someone else closes or takes action on an issue or epic, your to-do item
remains pending.

When a merge request is merged or closed, to-do items for all users that were
assigned, added as reviewers or approvers, or required to approve are marked as done. This includes to-do items related to failed pipelines.

## Mark a to-do item as done

You can manually mark a to-do item as done.

There are two ways to do this:

- In the To-Do List, to the right of the to-do item, select **Mark as done** ().
- In the upper-right corner of the resource (for example, issue or merge request), select **Mark as done** ().

## Re-add a done to-do item

If you marked a to-do item as done by mistake, you can re-add it from the **Done** tab:

1. In the upper-right corner, select **To-do items** ().
1. At the top, select **Done**.
1. Find the to-do item you want to re-add.
1. Next to this to-do item, select **Undo** .

The to-do item is now visible in the **To Do** tab of the To-Do List.

## Snooze to-do items

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/17712) in GitLab 17.9.

You can snooze to-do items to temporarily hide them from your main To-Do List. You can then focus on more urgent tasks and return to snoozed items later.

To snooze a to-do item:

1. In your To-Do List, next to the to-do item you want to snooze, select Snooze ().
1. If you wish to snooze the to-do item until a specific time and date, select the
   `Until a specific time and date` option. Otherwise, choose one of the preset snooze durations:
   - For one hour
   - Until later today (4 hours later)
   - Until tomorrow (tomorrow at 8 AM local time)

Snoozed to-do items are removed from your main To-Do List and appear in a separate **Snoozed** tab.

When the snooze period ends, the to-do item automatically returns to your main To-Do List. It appears with an indicator showing when it was originally created.

## View snoozed to-do items

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/17712) in GitLab 17.9.

To view or manage your snoozed to-do items:

1. Go to your To-Do List.
1. At the top of the list, select the Snoozed tab.

From the Snoozed tab, you can:

- View when a snoozed to-do is scheduled to return to your main list.
- Remove the snooze to immediately return an item to your main To-Do List.
- Mark a snoozed to-do as done.

## Bulk edit to-do items

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/issues/16564) in GitLab 17.10.

You can bulk edit your to-do items:

- On the **To Do** tab: Mark to-do items as done or snooze them.
- On the **Snoozed** tab: Mark to-do items as done or remove them.
- On the **Done** tab: Restore to-do items.

To bulk edit to-do items:

1. In your To-Do List:
   - To select individual items, to the left of each item you want to edit, select the checkbox.
   - To select all items on the page, in the upper-left corner, select the **Select all** checkbox.
1. In the upper-right corner, select the desired action.

## How a user's To-Do List is affected when their access changes

For security reasons, GitLab deletes to-do items when a user no longer has access to a related resource.
For example, if the user no longer has access to an issue, merge request, epic, project, or group,
GitLab deletes the related to-do items.

This process occurs in the hour after their access changes. Deletion is delayed to
prevent data loss, in case the user's access was accidentally revoked.

## Related topics

- [Issues](project/issues/_index.md)
- [Merge requests](project/merge_requests/_index.md)
- [Epics](group/epics/_index.md)
- [Designs](project/issues/design_management.md)
- [Incidents](../operations/incident_management/incidents.md)
- [Objective or key results](okrs.md)
- [Tasks](tasks.md)
