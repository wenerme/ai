# Encryption key rotations API

REST API to read the status of encryption key rotations.

- Tier: Free, Premium, Ultimate
- Offering: GitLab Self-Managed, GitLab Dedicated

- [Introduced](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/281446) in GitLab 19.8.
- `active_record_encryption` key family [added](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/285641) in GitLab 19.8.

Use this API to see how far GitLab is in re-encrypting data with a new encryption key.

When you add a new key to a key family, GitLab re-encrypts the data that the older keys encrypted
with the new key. It re-encrypts each table in a first pass, then runs verification passes over
each table until a pass finds no data left on an older key.

This API is read-only. It reads the status GitLab keeps for each rotation, so it stays
available after the background operations that re-encrypt the data are removed.

Prerequisites:

- You must have administrator access to the instance.

## List all encryption key rotations

Lists the current encryption key rotation of each key family, with one entry for each key family:

- `db_key_base`: The keys in `db_key_base`, which encrypt most encrypted columns, and uploaded files.
- `active_record_encryption`: The Active Record Encryption keys in `active_record_encryption_primary_key`.

Each key family is rotated on its own, with its own rotation ID and status, so adding a key to one
key family doesn't re-encrypt the data of the other. A table with data encrypted by both key families
is listed under each of them.

```plaintext
GET /api/v4/admin/encryption_key_rotations
```

If successful, returns [`200 OK`](../rest/troubleshooting.md#status-codes) and the following
response attributes:

| Attribute              | Type     | Description |
|:-----------------------|:---------|:------------|
| `completed`            | boolean  | If `true`, every table has been re-encrypted. |
| `completed_at`         | datetime | When the rotation completed. `null` before then. |
| `first_seen_at`        | datetime | When GitLab first recorded the rotation. `null` before then. |
| `key_family`           | string   | Key family the keys belong to. Possible values: `db_key_base` or `active_record_encryption`. |
| `rotation_id`          | string   | ID of the rotation, derived from the keys of the key family. Log entries about the rotation include it. `null` when `status` is `no_rotation`. |
| `status`               | string   | Status of the rotation. Possible values: `no_rotation`, `not_started`, `in_progress`, or `completed`. |
| `tables`               | array    | Tables with data encrypted by the key family, in the order they are re-encrypted. Empty when `status` is `no_rotation`. |
| `tables[].pass`        | integer  | Pass the table is on: `0` for the first pass, `1` or more for a verification pass. `null` when the table is `done` or `exhausted`. |
| `tables[].status`      | string   | Status of the table. Possible values: `first_pass`, `verification`, `done`, or `exhausted`. |
| `tables[].table_name`  | string   | Name of the table. |

The `status` of a key family is:

- `no_rotation`: The key family has a single key, so there is nothing to re-encrypt.
- `not_started`: The key family has more than one key, but GitLab hasn't recorded the rotation yet.
- `in_progress`: GitLab has recorded the rotation, and some tables are not re-encrypted yet.
  Re-encryption starts about 24 hours after GitLab records the rotation.
- `completed`: Every table is `done`.

After you remove a retired key from a key family and only the current key remains, the API returns
`no_rotation` for that key family instead of the `completed` rotation. If more than one key remains,
GitLab derives a new rotation ID from the remaining keys and reports a new rotation.
GitLab keeps the records of the previous rotation in the `encryption_key_rotations` and
`encryption_key_rotation_tables` database tables.

The `status` of a table is:

- `first_pass`: The first pass of the table hasn't finished. It might be waiting for other tables.
- `verification`: The first pass finished, and the table is on the verification pass in `pass`.
  Verification passes start after the first pass of every table.
- `done`: A verification pass found no data left on an older key.
- `exhausted`: GitLab stopped verifying the table before a pass found no data left on an older key.
  The verification passes ran out, or a verification pass left only data that no pass can re-encrypt,
  such as data the database rejected.
  An `exhausted` table keeps the rotation from completing.

Example request:

```shell
curl --request GET \
  --header "PRIVATE-TOKEN: <your_access_token>" \
  --url "https://gitlab.example.com/api/v4/admin/encryption_key_rotations"
```

Example response:

```json
[
  {
    "key_family": "db_key_base",
    "status": "in_progress",
    "rotation_id": "3f9a1c0d2b7e4a65",
    "first_seen_at": "2026-12-01T10:00:00.000Z",
    "completed": false,
    "completed_at": null,
    "tables": [
      {
        "table_name": "application_settings",
        "status": "done",
        "pass": null
      },
      {
        "table_name": "web_hooks",
        "status": "verification",
        "pass": 1
      },
      {
        "table_name": "ci_job_variables",
        "status": "first_pass",
        "pass": 0
      }
    ]
  },
  {
    "key_family": "active_record_encryption",
    "status": "no_rotation",
    "rotation_id": null,
    "first_seen_at": null,
    "completed": false,
    "completed_at": null,
    "tables": []
  }
]
```
