---
date: "2026-03-04T00:00:00+00:00"
---

# Terraform State Registry

Share state with [Terraform](https://www.terraform.io/) or [OpenTofu](https://opentofu.org/).

## State permissions

Only the owner, site administrators and organization team members with package access can read state.

## Configure the HTTP backend

```hcl
terraform {
  backend "http" {
    address        = "https://gitea.example.com/api/packages/{owner}/terraform/state/{name}"
    lock_address   = "https://gitea.example.com/api/packages/{owner}/terraform/state/{name}/lock"
    unlock_address = "https://gitea.example.com/api/packages/{owner}/terraform/state/{name}/lock"
    lock_method    = "POST"
    unlock_method  = "DELETE"
    username       = "{username}"
    password       = "{password_or_token}"
  }
}
```

| Placeholder | Description |
| ----------- | ----------- |
| `owner`     | User or organization |
| `name`      | State name |
| `username`  | Gitea username |
| `password_or_token` | Password or [personal access token](development/api-usage.md#authentication) (required with 2FA or OAuth) |

Terraform locks state automatically.

## Initialize the backend

```shell
terraform init
```

Terraform prompts you to migrate any local state.

## Encrypted state

State can expose passwords and keys in plain text.
OpenTofu can [encrypt state](https://opentofu.org/docs/language/state/encryption/) before upload.
Terraform cannot encrypt state on this backend. Keep secrets out with [ephemeral values](https://developer.hashicorp.com/terraform/language/manage-sensitive-data/ephemeral) and [write-only arguments](https://developer.hashicorp.com/terraform/language/manage-sensitive-data/write-only).

## Fetch state

**Latest version**

```shell
curl --user {username}:{password_or_token} \
     https://gitea.example.com/api/packages/{owner}/terraform/state/{name}
```

**By serial number**

```shell
curl --user {username}:{password_or_token} \
     https://gitea.example.com/api/packages/{owner}/terraform/state/{name}/versions/{serial}
```

## Delete state

This deletes **all versions** of an unlocked state.

```shell
curl --user {username}:{password_or_token} -X DELETE \
     https://gitea.example.com/api/packages/{owner}/terraform/state/{name}
```

To delete **one older version**, specify its serial number.

```shell
curl --user {username}:{password_or_token} -X DELETE \
     https://gitea.example.com/api/packages/{owner}/terraform/state/{name}/versions/{serial}
```
