# Feature flags API

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed

This API is for managing Flipper-based feature flags used in development of GitLab.

All methods require administrator authorization.

## List all feature flags

List all persisted feature flags, with their gate values.

```plaintext
GET /features
```

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/features"
```

Example response:

```json
[
  {
    "name": "experimental_feature",
    "state": "off",
    "gates": [
      {
        "key": "boolean",
        "value": false
      }
    ],
    "definition": null
  },
  {
    "name": "my_user_feature",
    "state": "on",
    "gates": [
      {
        "key": "percentage_of_actors",
        "value": 34
      }
    ],
    "definition": {
      "name": "my_user_feature",
      "introduced_by_url": "https://gitlab.com/gitlab-org/gitlab/-/merge_requests/40880",
      "rollout_issue_url": "https://gitlab.com/gitlab-org/gitlab/-/issues/244905",
      "group": "group::ci",
      "type": "development",
      "default_enabled": false
    }
  },
  {
    "name": "new_library",
    "state": "on",
    "gates": [
      {
        "key": "boolean",
        "value": true
      }
    ],
    "definition": null
  }
]
```

## List all feature flag definitions

List all feature flag definitions.

```plaintext
GET /features/definitions
```

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/features/definitions"
```

Example response:

```json
[
  {
    "name": "geo_pages_deployment_replication",
    "introduced_by_url": "https://gitlab.com/gitlab-org/gitlab/-/merge_requests/68662",
    "rollout_issue_url": "https://gitlab.com/gitlab-org/gitlab/-/issues/337676",
    "milestone": "14.3",
    "log_state_changes": null,
    "type": "development",
    "group": "group::geo",
    "default_enabled": true
  }
]
```

## Create or update a feature flag

Create or update a feature flag's gate value.
If a feature flag with the given name does not exist, the request creates one.

> [!warning]
> Before you enable a feature still in development, you should understand the [security and stability risks](../administration/feature_flags/_index.md#risks-when-enabling-features-still-in-development).

```plaintext
POST /features/:name
```

| Attribute       | Type           | Required | Description                                                                                                                                                                                      |
|-----------------|----------------|----------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `name`          | string         | yes      | Name of the feature to create or update                                                                                                                                                          |
| `value`         | integer or string | yes      | `true` or `false` to enable or disable the flag, an integer for a percentage rollout, or `opt_out` or `remove_opt_out` to [manage actor opt-outs](#opt-out-actors). |
| `key`           | string         | no       | `percentage_of_actors` or `percentage_of_time` (default)                                                                                                                                         |
| `feature_group` | string         | no       | A Feature group name                                                                                                                                                                             |
| `user`          | string         | no       | A GitLab username or comma-separated multiple usernames                                                                                                                                          |
| `group`         | string         | no       | A GitLab group's path, for example `gitlab-org`, or comma-separated multiple group paths                                                                                                         |
| `namespace`     | string         | no       | A GitLab group or user namespace's path, for example `john-doe`, or comma-separated multiple namespace paths. |
| `project`       | string         | no       | A project path, for example `gitlab-org/gitlab-foss`, or comma-separated multiple project paths                                                                                                 |
| `organization`  | string         | no       | An organization ID or path, for example `1` or `default`, or comma-separated multiple organization IDs or paths                                                                                  |
| `repository`    | string         | no       | A repository path, for example `gitlab-org/gitlab-test.git`, `gitlab-org/gitlab-test.wiki.git`, , `snippets/21.git`, to name a few. Use comma to separate multiple repository paths              |
| `runner`        | string         | no       | A runner ID, or comma-separated list of runner IDs                                                                                                                                               |
| `force`         | boolean        | no       | Skip feature flag validation checks, such as a YAML definition                                                                                                                                   |

You can enable or disable a feature for a `feature_group`, a `user`,
a `group`, a `namespace`, a `project`, an `organization`, a `repository`, and a `runner` in a single API call.

```shell
curl --request POST \
  --data "value=30" \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/features/new_library"
```

Example response:

```json
{
  "name": "new_library",
  "state": "conditional",
  "gates": [
    {
      "key": "boolean",
      "value": false
    },
    {
      "key": "percentage_of_time",
      "value": 30
    }
  ],
  "definition": {
    "name": "my_user_feature",
    "introduced_by_url": "https://gitlab.com/gitlab-org/gitlab/-/merge_requests/40880",
    "rollout_issue_url": "https://gitlab.com/gitlab-org/gitlab/-/issues/244905",
    "group": "group::ci",
    "type": "development",
    "default_enabled": false
  }
}
```

### Set percentage of actors rollout

Rollout to percentage of actors.

```plaintext
POST https://gitlab.example.com/api/v4/features/my_user_feature?private_token=<your_access_token>
Content-Type: application/x-www-form-urlencoded
value=42&key=percentage_of_actors&
```

Example response:

```json
{
  "name": "my_user_feature",
  "state": "conditional",
  "gates": [
    {
      "key": "boolean",
      "value": false
    },
    {
      "key": "percentage_of_actors",
      "value": 42
    }
  ],
  "definition": {
    "name": "my_user_feature",
    "introduced_by_url": "https://gitlab.com/gitlab-org/gitlab/-/merge_requests/40880",
    "rollout_issue_url": "https://gitlab.com/gitlab-org/gitlab/-/issues/244905",
    "group": "group::ci",
    "type": "development",
    "default_enabled": false
  }
}
```

Rolls out the `my_user_feature` to `42%` of actors.

### Opt out actors

Use an opt-out to keep a feature flag disabled for specific actors.
The opt-out applies even when the flag is enabled for everyone or for a percentage of actors.

Enable or disable the flag for everyone before you add opt-outs.
If you set `value` to `true`, `false`, `0`, or `100` without an actor, GitLab removes all opt-outs.
If the flag is enabled by default and has no saved settings, set `value` to `true` without an actor first.
If you skip this step, the first opt-out disables the flag for everyone.

To opt out actors, set `value` to `opt_out` and specify the actors.
Use the same actor attributes that you use to enable a feature for an actor, such as `user`, `group`, or `project`.
`opt_out` ignores `feature_group`.
Do not use `feature_group` with `remove_opt_out`. The request returns `400 Bad Request` and removes no opt-outs.

- For an actor with an opt-out, the feature flag is disabled, even if other gates enable it.
- You cannot enable the feature flag for an actor that has an opt-out. Remove the opt-out first.
- To remove an opt-out, set `value` to `remove_opt_out` for the same actor.
  If the actor has no opt-out, the request returns `400 Bad Request`.

If you enable the flag or remove opt-outs for multiple actors, the request can fail partway through.
If that happens, the request returns `400 Bad Request` and changes already applied remain in effect.

```shell
curl --request POST \
  --data "value=opt_out" \
  --data "project=gitlab-org/gitlab-foss" \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/features/new_library"
```

## Delete a feature

Delete a feature flag gate. Returns the same response whether the feature flag exists or not.

```plaintext
DELETE /features/:name
```
