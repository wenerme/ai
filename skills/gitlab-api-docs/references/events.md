# Events API

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/groups/gitlab-org/-/work_items/13056) `epics` target type in GitLab 17.3.

Use this API to review event activity. Events can include a wide range of actions including things
like joining projects, commenting on issues, pushing changes to MRs, or closing epics.

For information about activity retention limits, see:

- [User activity time period limit](../user/profile/contributions_calendar.md#event-time-period-limit)
- [Project activity time period limit](../user/project/working_with_projects.md#view-project-activity)

This API has limitations related to epics, merge requests, and bulk push events:

- Some epic features like child items, linked items, start dates, due dates,
  and health statuses are not returned by the API.
- Some merge request notes may instead use the `DiscussionNote` type.
  This target type is
  [not supported by the API](discussions.md#understand-note-types-in-the-api).
- Bulk push events created when a push exceeds the
  [Push event activities limit](../administration/settings/push_event_activities_limit.md)
  are returned with limited details: `commit_count: 0`, `ref_count` showing
  the number of refs pushed, and `null` values for individual commit attributes
  (`commit_from`, `commit_to`, `ref`, `commit_title`).

## Filter events by date

The `before` and `after` parameters accept dates in `YYYY-MM-DD` format.
Both parameters exclude the specified day.

- For user events (`GET /events` and `GET /users/:id/events`), GitLab uses the
  [instance time zone](../administration/timezone.md) for day boundaries.
  The default time zone is UTC.
  If you pass a timestamp, GitLab ignores the time and UTC offset.
- For project events (`GET /projects/:id/events`), GitLab uses UTC day boundaries when you pass a date.
  If you pass a timestamp, GitLab uses its date and UTC offset and ignores the time of day.

The contributions calendar groups events by the user's profile time zone.
To retrieve events for a day in the user's profile time zone:

1. Identify the dates in the instance time zone that overlap the day.
1. Set `after` to the day before the first date.
1. Set `before` to the day after the last date.
1. Use [pagination](rest/_index.md#pagination) to retrieve all results.
1. Keep events with a `created_at` timestamp at or after the start of the local day
   and before the start of the next local day.

For example, July 29, 2026, in UTC+02:00 spans parts of July 28 and July 29 in UTC.
On an instance that uses UTC, set `after` to `2026-07-27` and `before` to `2026-07-30`.

```shell
curl --request GET \
  --include \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/users/<user_id>/events?after=2026-07-27&before=2026-07-30"
```

Follow the `rel="next"` URL in the [`Link` header](rest/_index.md#pagination-link-header) until the response
has no next link.
GitLab filters events by visibility after pagination, so a page can be empty even when later pages
contain events.
Keep events with a `created_at` timestamp at or after `2026-07-28T22:00:00Z`
and before `2026-07-29T22:00:00Z`.

## List all events

Lists all events for the authenticated user.
Does not return events associated with epics or merge requests. Returns bulk push events with
limited commit details.

Prerequisites:

- Your access token must have either the `read_user` or `api` scope.

```plaintext
GET /events
```

Parameters:

| Parameter     | Type            | Required | Description |
| ------------- | --------------- | -------- | ----------- |
| `action`      | string          | no       | If defined, returns events with the specified [action type](../user/profile/contributions_calendar.md#user-contribution-events). |
| `target_type` | string          | no       | If defined, returns the specified events. Possible values: `design`, `issue`, `merge_request`, `milestone`, `note`, `project`, `snippet`, `user`, and `wiki`. |
| `before`      | date (ISO 8601) | no       | If defined, returns events created before the start of the specified day. For more information, see [Filter events by date](#filter-events-by-date). |
| `after`       | date (ISO 8601) | no       | If defined, returns events created after the end of the specified day. For more information, see [Filter events by date](#filter-events-by-date). |
| `scope`       | string          | no       | Include all events across a user's projects. |
| `sort`        | string          | no       | Direction to sort the results by creation date. Possible values: `asc`, `desc`. Default: `desc`. |

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/events?target_type=issue&action=created&after=2017-01-31&before=2017-03-01&scope=all"
```

Example response:

```json
[
  {
    "id": 1,
    "title": null,
    "project_id": 1,
    "action_name": "opened",
    "target_id": 160,
    "target_iid": 53,
    "target_type": "Issue",
    "author_id": 25,
    "target_title": "Qui natus eos odio tempore et quaerat consequuntur ducimus cupiditate quis.",
    "created_at": "2017-02-09T10:43:19.667Z",
    "author": {
      "name": "User 3",
      "username": "user3",
      "id": 25,
      "state": "active",
      "avatar_url": "http://www.gravatar.com/avatar/97d6d9441ff85fdc730e02a6068d267b?s=80&d=identicon",
      "web_url": "https://gitlab.example.com/user3"
    },
    "author_username": "user3",
    "imported": false,
    "imported_from": "none"
  },
  {
    "id": 2,
    "title": null,
    "project_id": 1,
    "action_name": "opened",
    "target_id": 159,
    "target_iid": 14,
    "target_type": "Issue",
    "author_id": 21,
    "target_title": "Nostrum enim non et sed optio illo deleniti non.",
    "created_at": "2017-02-09T10:43:19.426Z",
    "author": {
      "name": "Test User",
      "username": "ted",
      "id": 21,
      "state": "active",
      "avatar_url": "http://www.gravatar.com/avatar/80fb888c9a48b9a3f87477214acaa63f?s=80&d=identicon",
      "web_url": "https://gitlab.example.com/ted"
    },
    "author_username": "ted",
    "imported": false,
    "imported_from": "none"
  }
]
```

An event about a wiki page carries a `wiki_page` object. Events with any other target do not.
To return only those events, filter on `target_type=wiki`.

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/events?target_type=wiki&action=created"
```

Example response:

```json
[
  {
    "id": 3,
    "title": null,
    "project_id": 1,
    "action_name": "created",
    "target_id": 123,
    "target_iid": null,
    "target_type": "WikiPage::Meta",
    "author_id": 25,
    "target_title": "Deploy",
    "created_at": "2017-02-09T10:44:02.113Z",
    "author": {
      "name": "User 3",
      "username": "user3",
      "id": 25,
      "state": "active",
      "avatar_url": "http://www.gravatar.com/avatar/97d6d9441ff85fdc730e02a6068d267b?s=80&d=identicon",
      "web_url": "https://gitlab.example.com/user3"
    },
    "wiki_page": {
      "format": "markdown",
      "slug": "deploy",
      "title": "Deploy",
      "wiki_page_meta_id": 123
    },
    "author_username": "user3",
    "imported": false,
    "imported_from": "none"
  }
]
```

## Retrieve contribution events for a user

Retrieves the contribution events for a specified user.
Does not return events associated with epics or merge requests. Returns bulk push events with
limited commit details.

Prerequisites:

- Your access token must have either the `read_user` or `api` scope.

```plaintext
GET /users/:id/events
```

Parameters:

| Parameter     | Type            | Required | Description |
| ------------- | --------------- | -------- | ----------- |
| `id`          | integer         | yes      | ID or Username of a user. |
| `action`      | string          | no       | If defined, returns events with the specified [action type](../user/profile/contributions_calendar.md#user-contribution-events). |
| `target_type` | string          | no       | If defined, returns the specified events. Possible values: `design`, `issue`, `merge_request`, `milestone`, `note`, `project`, `snippet`, `user`, and `wiki`. |
| `before`      | date (ISO 8601) | no       | If defined, returns events created before the start of the specified day. For more information, see [Filter events by date](#filter-events-by-date). |
| `after`       | date (ISO 8601) | no       | If defined, returns events created after the end of the specified day. For more information, see [Filter events by date](#filter-events-by-date). |
| `sort`        | string          | no       | Direction to sort the results by creation date. Possible values: `asc`, `desc`. Default: `desc`. |
| `page`        | integer         | no       | Returns the specified results page. Default: `1`. |
| `per_page`    | integer         | no       | Number of results per page. Default: `20`. |

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/users/<user_id>/events"
```

Example response:

```json
[
  {
    "id": 3,
    "title": null,
    "project_id": 15,
    "action_name": "closed",
    "target_id": 830,
    "target_iid": 82,
    "target_type": "Issue",
    "author_id": 1,
    "target_title": "Public project search field",
    "author": {
      "name": "Dmitriy Zaporozhets",
      "username": "root",
      "id": 1,
      "state": "active",
      "avatar_url": "http://localhost:3000/uploads/user/avatar/1/fox_avatar.png",
      "web_url": "http://localhost:3000/root"
    },
    "author_username": "root",
    "imported": false,
    "imported_from": "none"
  },
  {
    "id": 4,
    "title": null,
    "project_id": 15,
    "action_name": "pushed",
    "target_id": null,
    "target_iid": null,
    "target_type": null,
    "author_id": 1,
    "author": {
      "name": "Dmitriy Zaporozhets",
      "username": "root",
      "id": 1,
      "state": "active",
      "avatar_url": "http://localhost:3000/uploads/user/avatar/1/fox_avatar.png",
      "web_url": "http://localhost:3000/root"
    },
    "author_username": "john",
    "imported": false,
    "imported_from": "none",
    "push_data": {
      "commit_count": 1,
      "action": "pushed",
      "ref_type": "branch",
      "commit_from": "50d4420237a9de7be1304607147aec22e4a14af7",
      "commit_to": "c5feabde2d8cd023215af4d2ceeb7a64839fc428",
      "ref": "main",
      "commit_title": "Add simple search to projects in public area"
    },
    "target_title": null
  },
  {
    "id": 5,
    "title": null,
    "project_id": 15,
    "action_name": "closed",
    "target_id": 840,
    "target_iid": 11,
    "target_type": "Issue",
    "author_id": 1,
    "target_title": "Finish & merge Code search PR",
    "author": {
      "name": "Dmitriy Zaporozhets",
      "username": "root",
      "id": 1,
      "state": "active",
      "avatar_url": "http://localhost:3000/uploads/user/avatar/1/fox_avatar.png",
      "web_url": "http://localhost:3000/root"
    },
    "author_username": "root",
    "imported": false,
    "imported_from": "none"
  },
  {
    "id": 7,
    "title": null,
    "project_id": 15,
    "action_name": "commented on",
    "target_id": 1312,
    "target_iid": 61,
    "target_type": "Note",
    "author_id": 1,
    "target_title": null,
    "created_at": "2015-12-04T10:33:58.089Z",
    "note": {
      "id": 1312,
      "body": "What an awesome day!",
      "attachment": null,
      "author": {
        "name": "Dmitriy Zaporozhets",
        "username": "root",
        "id": 1,
        "state": "active",
        "avatar_url": "http://localhost:3000/uploads/user/avatar/1/fox_avatar.png",
        "web_url": "http://localhost:3000/root"
      },
      "created_at": "2015-12-04T10:33:56.698Z",
      "system": false,
      "noteable_id": 377,
      "noteable_type": "Issue",
      "internal": false
    },
    "author": {
      "name": "Dmitriy Zaporozhets",
      "username": "root",
      "id": 1,
      "state": "active",
      "avatar_url": "http://localhost:3000/uploads/user/avatar/1/fox_avatar.png",
      "web_url": "http://localhost:3000/root"
    },
    "author_username": "root",
    "imported": false,
    "imported_from": "none"
  }
]
```

## List all visible events for a project

Lists all visible events for a specified project.
Returns bulk push events created when a push exceeds the
[Push event activities limit](../administration/settings/push_event_activities_limit.md) with
limited commit details: `commit_count: 0`, `ref_count` showing the number of refs pushed, and
`null` values for individual commit attributes.

```plaintext
GET /projects/:project_id/events
```

Parameters:

| Parameter     | Type            | Required | Description |
| ------------- | --------------- | -------- | ----------- |
| `project_id`  | integer or string  | yes      | ID or [URL-encoded path](rest/_index.md#namespaced-paths) of a project. |
| `action`      | string          | no       | If defined, returns events with the specified [action type](../user/profile/contributions_calendar.md#user-contribution-events). |
| `target_type` | string          | no       | If defined, returns the specified events. Possible values: `design`, `issue`, `merge_request`, `milestone`, `note`, `project`, `snippet`, `user`, and `wiki`. |
| `before`      | date (ISO 8601) | no       | If defined, returns events created before the start of the specified day. For more information, see [Filter events by date](#filter-events-by-date). |
| `after`       | date (ISO 8601) | no       | If defined, returns events created after the end of the specified day. For more information, see [Filter events by date](#filter-events-by-date). |
| `sort`        | string          | no       | Direction to sort the results by creation date. Possible values: `asc`, `desc`. Default: `desc`. |

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/projects/:project_id/events?target_type=issue&action=created&after=2017-01-31&before=2017-03-01"
```

Example response:

```json
[
  {
    "id": 8,
    "title": null,
    "project_id": 1,
    "action_name": "opened",
    "target_id": 160,
    "target_iid": 160,
    "target_type": "Issue",
    "author_id": 25,
    "target_title": "Qui natus eos odio tempore et quaerat consequuntur ducimus cupiditate quis.",
    "created_at": "2017-02-09T10:43:19.667Z",
    "author": {
      "name": "User 3",
      "username": "user3",
      "id": 25,
      "state": "active",
      "avatar_url": "http://www.gravatar.com/avatar/97d6d9441ff85fdc730e02a6068d267b?s=80&d=identicon",
      "web_url": "https://gitlab.example.com/user3"
    },
    "author_username": "user3",
    "imported": false,
    "imported_from": "none"
  },
  {
    "id": 9,
    "title": null,
    "project_id": 1,
    "action_name": "opened",
    "target_id": 159,
    "target_iid": 159,
    "target_type": "Issue",
    "author_id": 21,
    "target_title": "Nostrum enim non et sed optio illo deleniti non.",
    "created_at": "2017-02-09T10:43:19.426Z",
    "author": {
      "name": "Test User",
      "username": "ted",
      "id": 21,
      "state": "active",
      "avatar_url": "http://www.gravatar.com/avatar/80fb888c9a48b9a3f87477214acaa63f?s=80&d=identicon",
      "web_url": "https://gitlab.example.com/ted"
    },
    "author_username": "ted",
    "imported": false,
    "imported_from": "none"
  },
  {
    "id": 10,
    "title": null,
    "project_id": 1,
    "action_name": "commented on",
    "target_id": 1312,
    "target_iid": 1312,
    "target_type": "Note",
    "author_id": 1,
    "data": null,
    "target_title": null,
    "created_at": "2015-12-04T10:33:58.089Z",
    "note": {
      "id": 1312,
      "body": "What an awesome day!",
      "attachment": null,
      "author": {
        "name": "Dmitriy Zaporozhets",
        "username": "root",
        "id": 1,
        "state": "active",
        "avatar_url": "https://gitlab.example.com/uploads/user/avatar/1/fox_avatar.png",
        "web_url": "https://gitlab.example.com/root"
      },
      "created_at": "2015-12-04T10:33:56.698Z",
      "system": false,
      "noteable_id": 377,
      "noteable_type": "Issue",
      "noteable_iid": 377,
      "internal": false
    },
    "author": {
      "name": "Dmitriy Zaporozhets",
      "username": "root",
      "id": 1,
      "state": "active",
      "avatar_url": "https://gitlab.example.com/uploads/user/avatar/1/fox_avatar.png",
      "web_url": "https://gitlab.example.com/root"
    },
    "author_username": "root",
    "imported": false,
    "imported_from": "none"
  }
]
```
