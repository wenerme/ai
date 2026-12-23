# Admin

# Organization

## Get organization

**get** `/organization`

Retrieve the organization bound to the Admin API key. Requires organization.read.

### Returns

- `OrganizationProfile object { id, created_at, description, 4 more }`

  - `id: string`

    The public organization ID.

  - `created_at: integer`

    `format: unixtime`

  - `description: string or null`

  - `name: string or null`

    The organization slug.

  - `object: "organization" (default: "organization")`

    - `"organization"`

  - `personal: boolean`

  - `title: string or null`

    The organization display name.

### Example

```http
curl https://api.openai.com/v1/organization \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "created_at": 0,
  "description": "description",
  "name": "name",
  "object": "organization",
  "personal": true,
  "title": "title"
}
```

## Update organization

**post** `/organization`

Update the organization bound to the Admin API key. Requires organization.write.

### Body Parameters

Content type: `application/json`

- `description: optional string`

  Organization description. Send an empty string to clear it.

- `title: optional string`

  Organization display name, with at least one non-whitespace character.

  `pattern: ^\s*\S`, `minLength: 1`, `maxLength: 96`

### Returns

- `OrganizationProfile object { id, created_at, description, 4 more }`

  - `id: string`

    The public organization ID.

  - `created_at: integer`

    `format: unixtime`

  - `description: string or null`

  - `name: string or null`

    The organization slug.

  - `object: "organization" (default: "organization")`

    - `"organization"`

  - `personal: boolean`

  - `title: string or null`

    The organization display name.

### Example

```http
curl https://api.openai.com/v1/organization \
    -H 'Content-Type: application/json' \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
    -d '{
          "title": "x"
        }'
```

#### 200 — Example

```json
{
  "id": "id",
  "created_at": 0,
  "description": "description",
  "name": "name",
  "object": "organization",
  "personal": true,
  "title": "title"
}
```

## Domain Types

### Organization Profile

- `OrganizationProfile object { id, created_at, description, 4 more }`

  - `id: string`

    The public organization ID.

  - `created_at: integer`

    `format: unixtime`

  - `description: string or null`

  - `name: string or null`

    The organization slug.

  - `object: "organization" (default: "organization")`

    - `"organization"`

  - `personal: boolean`

  - `title: string or null`

    The organization display name.

# Admin API Keys

## Create admin API key

**post** `/organization/admin_api_keys`

Create an organization admin API key

### Body Parameters

Content type: `application/json`

- `name: string`

- `expires_in_seconds: optional integer`

  The number of seconds until the API key expires. Omit this field for a key that does not expire.

  `minimum: 1`, `maximum: 31536000`

### Returns

- `value: string`

  The value of the API key. Only shown on create.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/admin_api_keys \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "name": "New Admin Key",
      "expires_in_seconds": 2592000
  }'
```

#### Response example

```json
{
  "object": "organization.admin_api_key",
  "id": "key_xyz",
  "name": "New Admin Key",
  "redacted_value": "sk-admin...xyz",
  "created_at": 1711471533,
  "expires_at": 1714063533,
  "last_used_at": 1711471534,
  "owner": {
    "type": "user",
    "object": "organization.user",
    "id": "user_123",
    "name": "John Doe",
    "created_at": 1711471533,
    "role": "owner"
  },
  "value": "sk-admin-1234abcd"
}
```

## Delete admin API key

**delete** `/organization/admin_api_keys/{key_id}`

Delete an organization admin API key

### Path Parameters

- `key_id: string`

  The ID of the API key to be deleted.

### Returns

- `id: string`

- `deleted: boolean`

- `object: "organization.admin_api_key.deleted"`

  - `"organization.admin_api_key.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/admin_api_keys/key_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
  "id": "key_abc",
  "object": "organization.admin_api_key.deleted",
  "deleted": true
}
```

## List all organization and project API keys.

**get** `/organization/admin_api_keys`

List organization API keys

### Query Parameters

- `after: optional string or null`

  Return keys with IDs that come after this ID in the pagination order.

- `limit: optional integer (default: 20)`

  Maximum number of keys to return.

- `order: optional "asc" or "desc" (default: "asc")`

  Order results by creation time, ascending or descending.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of AdminAPIKey`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the API key was created

    `format: unixtime`

  - `expires_at: integer or null`

    The Unix timestamp (in seconds) of when the API key expires

    `format: unixtime`

  - `object: "organization.admin_api_key"`

    The object type, which is always `organization.admin_api_key`

    - `"organization.admin_api_key"`

  - `owner: object { id, created_at, name, 3 more }`

    - `id: optional string`

      The identifier, which can be referenced in API endpoints

    - `created_at: optional integer`

      The Unix timestamp (in seconds) of when the user was created

      `format: unixtime`

    - `name: optional string`

      The name of the user

    - `object: optional string`

      The object type, which is always organization.user

    - `role: optional string`

      Always `owner`

    - `type: optional string`

      Always `user`

  - `redacted_value: string`

    The redacted value of the API key

  - `last_used_at: optional integer or null`

    The Unix timestamp (in seconds) of when the API key was last used

    `format: unixtime`

  - `name: optional string or null`

    The name of the API key

- `has_more: boolean`

- `object: "list"`

  - `"list"`

- `first_id: optional string or null`

- `last_id: optional string or null`

### Example

```http
curl "https://api.openai.com/v1/organization/admin_api_keys?after=key_abc&limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
  "object": "list",
  "data": [
    {
      "object": "organization.admin_api_key",
      "id": "key_abc",
      "name": "Main Admin Key",
      "redacted_value": "sk-admin...def",
      "created_at": 1711471533,
      "expires_at": 1714063533,
      "last_used_at": 1711471534,
      "owner": {
        "type": "service_account",
        "object": "organization.service_account",
        "id": "sa_456",
        "name": "My Service Account",
        "created_at": 1711471533,
        "role": "member"
      }
    }
  ],
  "first_id": "key_abc",
  "last_id": "key_abc",
  "has_more": false
}
```

## Retrieve admin API key

**get** `/organization/admin_api_keys/{key_id}`

Retrieve a single organization API key

### Path Parameters

- `key_id: string`

  The ID of the API key.

### Returns

- `AdminAPIKey object { id, created_at, expires_at, 5 more }`

  Represents an individual Admin API key in an org.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the API key was created

    `format: unixtime`

  - `expires_at: integer or null`

    The Unix timestamp (in seconds) of when the API key expires

    `format: unixtime`

  - `object: "organization.admin_api_key"`

    The object type, which is always `organization.admin_api_key`

    - `"organization.admin_api_key"`

  - `owner: object { id, created_at, name, 3 more }`

    - `id: optional string`

      The identifier, which can be referenced in API endpoints

    - `created_at: optional integer`

      The Unix timestamp (in seconds) of when the user was created

      `format: unixtime`

    - `name: optional string`

      The name of the user

    - `object: optional string`

      The object type, which is always organization.user

    - `role: optional string`

      Always `owner`

    - `type: optional string`

      Always `user`

  - `redacted_value: string`

    The redacted value of the API key

  - `last_used_at: optional integer or null`

    The Unix timestamp (in seconds) of when the API key was last used

    `format: unixtime`

  - `name: optional string or null`

    The name of the API key

### Example

```http
curl https://api.openai.com/v1/organization/admin_api_keys/key_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
  "object": "organization.admin_api_key",
  "id": "key_abc",
  "name": "Main Admin Key",
  "redacted_value": "sk-admin...xyz",
  "created_at": 1711471533,
  "expires_at": null,
  "last_used_at": 1711471534,
  "owner": {
    "type": "user",
    "object": "organization.user",
    "id": "user_123",
    "name": "John Doe",
    "created_at": 1711471533,
    "role": "owner"
  }
}
```

## Domain Types

### Admin API Key

- `AdminAPIKey object { id, created_at, expires_at, 5 more }`

  Represents an individual Admin API key in an org.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the API key was created

    `format: unixtime`

  - `expires_at: integer or null`

    The Unix timestamp (in seconds) of when the API key expires

    `format: unixtime`

  - `object: "organization.admin_api_key"`

    The object type, which is always `organization.admin_api_key`

    - `"organization.admin_api_key"`

  - `owner: object { id, created_at, name, 3 more }`

    - `id: optional string`

      The identifier, which can be referenced in API endpoints

    - `created_at: optional integer`

      The Unix timestamp (in seconds) of when the user was created

      `format: unixtime`

    - `name: optional string`

      The name of the user

    - `object: optional string`

      The object type, which is always organization.user

    - `role: optional string`

      Always `owner`

    - `type: optional string`

      Always `user`

  - `redacted_value: string`

    The redacted value of the API key

  - `last_used_at: optional integer or null`

    The Unix timestamp (in seconds) of when the API key was last used

    `format: unixtime`

  - `name: optional string or null`

    The name of the API key

### Admin API Key Create Response

- `AdminAPIKeyCreateResponse = AdminAPIKey`

  Represents an individual Admin API key in an org.

  - `value: string`

    The value of the API key. Only shown on create.

### Admin API Key Delete Response

- `AdminAPIKeyDeleteResponse object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.admin_api_key.deleted"`

    - `"organization.admin_api_key.deleted"`

# API Key Expiry Policy

## Retrieve organization API key expiry policy

**get** `/organization/api_key_expiry_policy`

Retrieve the organization's API key expiry policy. A null maximum means the organization does not require expiration. Individual projects can set a stricter limit.

### Returns

- `OrganizationAPIKeyExpiryPolicy object { max_expiry_seconds, object }`

  - `max_expiry_seconds: integer or null`

    When you create a key or update its expiration, the key must expire within this many seconds. If null, this policy does not require expiration. Changing the limit does not change existing expiration dates.

    `minimum: 1`

  - `object: "organization.api_key_expiry_policy" (default: "organization.api_key_expiry_policy")`

    - `"organization.api_key_expiry_policy"`

### Example

```http
curl https://api.openai.com/v1/organization/api_key_expiry_policy \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "organization.api_key_expiry_policy",
  "max_expiry_seconds": 604800
}
```

## Domain Types

### Organization API Key Expiry Policy

- `OrganizationAPIKeyExpiryPolicy object { max_expiry_seconds, object }`

  - `max_expiry_seconds: integer or null`

    When you create a key or update its expiration, the key must expire within this many seconds. If null, this policy does not require expiration. Changing the limit does not change existing expiration dates.

    `minimum: 1`

  - `object: "organization.api_key_expiry_policy" (default: "organization.api_key_expiry_policy")`

    - `"organization.api_key_expiry_policy"`

# API Key Settings

## Retrieve organization API key settings

**get** `/organization/api_key_settings`

Retrieve the organization policy for creating new project-attached keys.

### Returns

- `OrganizationAPIKeySettings object { creation, object }`

  - `creation: object { service_account_keys, user_owned_project_keys }  or null`

    Null when governance is unavailable.

    - `service_account_keys: object { allowed }`

      - `allowed: boolean`

        Whether new keys of this type can be created.

    - `user_owned_project_keys: object { allowed }`

      - `allowed: boolean`

        Whether new keys of this type can be created.

  - `object: "organization.api_key_settings" (default: "organization.api_key_settings")`

    - `"organization.api_key_settings"`

### Example

```http
curl https://api.openai.com/v1/organization/api_key_settings \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "creation": {
    "service_account_keys": {
      "allowed": true
    },
    "user_owned_project_keys": {
      "allowed": true
    }
  },
  "object": "organization.api_key_settings"
}
```

## Update organization API key settings

**post** `/organization/api_key_settings`

Update which project-attached keys can be created. Requires organization.read and organization.write. Omitted key types retain their current policy.

### Body Parameters

Content type: `application/json`

- `creation: APIKeyCreationUpdate`

  - `service_account_keys: optional object { allowed }`

    - `allowed: boolean`

      Whether new keys of this type can be created.

  - `user_owned_project_keys: optional object { allowed }`

    - `allowed: boolean`

      Whether new keys of this type can be created.

### Returns

- `OrganizationAPIKeySettings object { creation, object }`

  - `creation: object { service_account_keys, user_owned_project_keys }  or null`

    Null when governance is unavailable.

    - `service_account_keys: object { allowed }`

      - `allowed: boolean`

        Whether new keys of this type can be created.

    - `user_owned_project_keys: object { allowed }`

      - `allowed: boolean`

        Whether new keys of this type can be created.

  - `object: "organization.api_key_settings" (default: "organization.api_key_settings")`

    - `"organization.api_key_settings"`

### Example

```http
curl https://api.openai.com/v1/organization/api_key_settings \
    -H 'Content-Type: application/json' \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
    -d '{
          "creation": {
            "user_owned_project_keys": {
              "allowed": true
            }
          }
        }'
```

#### 200 — Example

```json
{
  "creation": {
    "service_account_keys": {
      "allowed": true
    },
    "user_owned_project_keys": {
      "allowed": true
    }
  },
  "object": "organization.api_key_settings"
}
```

## Domain Types

### API Key Creation Update

- `APIKeyCreationUpdate object { service_account_keys, user_owned_project_keys }`

  - `service_account_keys: optional object { allowed }`

    - `allowed: boolean`

      Whether new keys of this type can be created.

  - `user_owned_project_keys: optional object { allowed }`

    - `allowed: boolean`

      Whether new keys of this type can be created.

### Organization API Key Settings

- `OrganizationAPIKeySettings object { creation, object }`

  - `creation: object { service_account_keys, user_owned_project_keys }  or null`

    Null when governance is unavailable.

    - `service_account_keys: object { allowed }`

      - `allowed: boolean`

        Whether new keys of this type can be created.

    - `user_owned_project_keys: object { allowed }`

      - `allowed: boolean`

        Whether new keys of this type can be created.

  - `object: "organization.api_key_settings" (default: "organization.api_key_settings")`

    - `"organization.api_key_settings"`

# Audit Logs

## List audit logs

**get** `/organization/audit_logs`

List user actions and configuration changes within this organization.

### Query Parameters

- `"actor_emails[]": optional array of string`

  Return only events performed by users with these emails.

- `"actor_ids[]": optional array of string`

  Return only events performed by these actors. Can be a user ID, a service account ID, or an api key tracking ID.

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `before: optional string`

  A cursor for use in pagination. `before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with obj_foo, your subsequent call can include before=obj_foo in order to fetch the previous page of the list.

- `effective_at: optional object { gt, gte, lt, lte }`

  Return only events whose `effective_at` (Unix seconds) is in this range.

  - `gt: optional integer`

    Return only events whose `effective_at` (Unix seconds) is greater than this value.

  - `gte: optional integer`

    Return only events whose `effective_at` (Unix seconds) is greater than or equal to this value.

  - `lt: optional integer`

    Return only events whose `effective_at` (Unix seconds) is less than this value.

  - `lte: optional integer`

    Return only events whose `effective_at` (Unix seconds) is less than or equal to this value.

- `"event_types[]": optional array of "api_key.created" or "api_key.updated" or "api_key.deleted" or 146 more`

  Return only events with a `type` in one of these values. For example, `project.created`. For all options, see the documentation for the [audit log object](/api/reference/resources/admin/subresources/organization/subresources/audit_logs).

  - `"api_key.created"`

  - `"api_key.updated"`

  - `"api_key.deleted"`

  - `"certificate.created"`

  - `"certificate.updated"`

  - `"certificate.deleted"`

  - `"certificates.activated"`

  - `"certificates.deactivated"`

  - `"checkpoint.permission.created"`

  - `"checkpoint.permission.deleted"`

  - `"external_key.registered"`

  - `"external_key.removed"`

  - `"external_storage.registered"`

  - `"external_storage.removed"`

  - `"group.created"`

  - `"group.updated"`

  - `"group.deleted"`

  - `"invite.sent"`

  - `"invite.accepted"`

  - `"invite.deleted"`

  - `"ip_allowlist.created"`

  - `"ip_allowlist.updated"`

  - `"ip_allowlist.deleted"`

  - `"ip_allowlist.config.activated"`

  - `"ip_allowlist.config.deactivated"`

  - `"login.succeeded"`

  - `"login.failed"`

  - `"logout.succeeded"`

  - `"logout.failed"`

  - `"organization.updated"`

  - `"project.created"`

  - `"project.updated"`

  - `"project.archived"`

  - `"project.deleted"`

  - `"rate_limit.updated"`

  - `"rate_limit.deleted"`

  - `"resource.deleted"`

  - `"tunnel.created"`

  - `"tunnel.updated"`

  - `"tunnel.deleted"`

  - `"workload_identity_provider.created"`

  - `"workload_identity_provider.updated"`

  - `"workload_identity_provider.deleted"`

  - `"workload_identity_provider_mapping.created"`

  - `"workload_identity_provider_mapping.updated"`

  - `"workload_identity_provider_mapping.deleted"`

  - `"role.created"`

  - `"role.updated"`

  - `"role.deleted"`

  - `"role.assignment.created"`

  - `"role.assignment.deleted"`

  - `"role.bound_to_resource"`

  - `"role.unbound_from_resource"`

  - `"scim.enabled"`

  - `"scim.disabled"`

  - `"service_account.created"`

  - `"service_account.updated"`

  - `"service_account.deleted"`

  - `"user.added"`

  - `"user.updated"`

  - `"user.deleted"`

  - `"tenant.metadata.updated"`

  - `"tenant.microsoft_entra_mapping.upserted"`

  - `"tenant.microsoft_entra_mapping.deleted"`

  - `"tenant.workload_identity.provider.created"`

  - `"tenant.workload_identity.provider.updated"`

  - `"tenant.workload_identity.provider.archived"`

  - `"tenant.workload_identity.mapping.created"`

  - `"tenant.workload_identity.mapping.updated"`

  - `"tenant.workload_identity.mapping.archived"`

  - `"tenant.workload_identity.binding.created"`

  - `"tenant.workload_identity.principal.provisioned"`

  - `"tenant.workload_identity.access_token.issued"`

  - `"tenant.admin_api_key.created"`

  - `"tenant.admin_api_key.updated"`

  - `"tenant.admin_api_key.deleted"`

  - `"tenant.project_api_key.created"`

  - `"tenant.trusted_access.business_verification.started"`

  - `"tenant.trusted_access.application.submitted"`

  - `"tenant.chatgpt_access_token.revoked"`

  - `"tenant.migration.completed"`

  - `"tenant.sso.migrated"`

  - `"tenant.domains.migrated"`

  - `"tenant.sso_connection.created"`

  - `"tenant.sso_connection.updated"`

  - `"tenant.sso_connection.deleted"`

  - `"tenant.sso_connection.setup.started"`

  - `"tenant.policy.created"`

  - `"tenant.policy.updated"`

  - `"tenant.policy.deleted"`

  - `"tenant.policy.attached"`

  - `"tenant.policy.detached"`

  - `"tenant.principal_authentication_policy.resolved"`

  - `"tenant.scim.setup.started"`

  - `"tenant.scim.deletion.requested"`

  - `"tenant.scim.directory.created"`

  - `"tenant.product_access_policy.updated"`

  - `"tenant.resource_share_grant.created"`

  - `"tenant.resource_share_grant.updated"`

  - `"tenant.resource_share_grant.accepted"`

  - `"tenant.resource_share_grant.declined"`

  - `"tenant.resource_share_grant.revoked"`

  - `"tenant.resource_share_grant.deleted"`

  - `"tenant.service_account.updated"`

  - `"tenant.service_account.deleted"`

  - `"tenant.service_account.token.revoked"`

  - `"tenant.billing.overage_limit.updated"`

  - `"tenant.billing.alerts.updated"`

  - `"tenant.billing.info.updated"`

  - `"tenant.usage_limit.workspace.updated"`

  - `"tenant.usage_limit.group.updated"`

  - `"tenant.usage_limit.user.updated"`

  - `"tenant.usage_limit.increase_request.updated"`

  - `"tenant.usage_limit.increase_request.resolved"`

  - `"tenant.group.created"`

  - `"tenant.group.updated"`

  - `"tenant.group.deleted"`

  - `"tenant.group.member.added"`

  - `"tenant.group.member.removed"`

  - `"tenant.migration_rollout.status.updated"`

  - `"tenant.migration_rollout.tier.updated"`

  - `"tenant.role.metadata.updated"`

  - `"tenant.custom_role.created"`

  - `"tenant.custom_role.updated"`

  - `"tenant.custom_role.deleted"`

  - `"tenant.role_assignment.created"`

  - `"tenant.role_assignment.deleted"`

  - `"tenant.resource_role_assignment.created"`

  - `"tenant.resource_role_assignment.deleted"`

  - `"tenant.resource_access.updated"`

  - `"tenant.resource_access.deleted"`

  - `"tenant.ads_account.onboarding.redemption"`

  - `"tenant.session_policy.created"`

  - `"tenant.session_policy.updated"`

  - `"tenant.session_policy.deleted"`

  - `"tenant.session_revocation.started"`

  - `"tenant.third_party_app_policy.updated"`

  - `"tenant.user.added"`

  - `"tenant.user.updated"`

  - `"tenant.user.removed"`

  - `"tenant.user.looked_up"`

  - `"tenant.user.invited"`

  - `"tenant.membership.revoked"`

  - `"tenant.api_organization_invite.upserted"`

  - `"tenant.api_organization_invite.deleted"`

  - `"tenant.chatgpt_workspace_invite.upserted"`

  - `"tenant.membership.accepted"`

  - `"tenant.membership.declined"`

  - `"tenant.workspace_invite_email_settings.updated"`

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

- `"project_ids[]": optional array of string`

  Return only events for these projects.

- `"resource_ids[]": optional array of string`

  Return only events performed on these targets. For example, a project ID updated. For ChatGPT connector role events, use the workspace connector resource ID shown in `details.id`, such as `<workspace_id>__<connector_id>`.

- `tenant_only: optional boolean (default: false)`

  Return only tenant-scoped events associated with this organization. Required for tenant-scoped events such as `role.bound_to_resource` and `role.unbound_from_resource`. When `true`, all supplied event types must be tenant-scoped.

### Returns

- `data: array of object { id, effective_at, type, 59 more }`

  - `id: string`

    The ID of this log.

  - `effective_at: integer`

    The Unix timestamp (in seconds) of the event.

    `format: unixtime`

  - `type: "api_key.created" or "api_key.updated" or "api_key.deleted" or 146 more`

    The event type.

    - `"api_key.created"`

    - `"api_key.updated"`

    - `"api_key.deleted"`

    - `"certificate.created"`

    - `"certificate.updated"`

    - `"certificate.deleted"`

    - `"certificates.activated"`

    - `"certificates.deactivated"`

    - `"checkpoint.permission.created"`

    - `"checkpoint.permission.deleted"`

    - `"external_key.registered"`

    - `"external_key.removed"`

    - `"external_storage.registered"`

    - `"external_storage.removed"`

    - `"group.created"`

    - `"group.updated"`

    - `"group.deleted"`

    - `"invite.sent"`

    - `"invite.accepted"`

    - `"invite.deleted"`

    - `"ip_allowlist.created"`

    - `"ip_allowlist.updated"`

    - `"ip_allowlist.deleted"`

    - `"ip_allowlist.config.activated"`

    - `"ip_allowlist.config.deactivated"`

    - `"login.succeeded"`

    - `"login.failed"`

    - `"logout.succeeded"`

    - `"logout.failed"`

    - `"organization.updated"`

    - `"project.created"`

    - `"project.updated"`

    - `"project.archived"`

    - `"project.deleted"`

    - `"rate_limit.updated"`

    - `"rate_limit.deleted"`

    - `"resource.deleted"`

    - `"tunnel.created"`

    - `"tunnel.updated"`

    - `"tunnel.deleted"`

    - `"workload_identity_provider.created"`

    - `"workload_identity_provider.updated"`

    - `"workload_identity_provider.deleted"`

    - `"workload_identity_provider_mapping.created"`

    - `"workload_identity_provider_mapping.updated"`

    - `"workload_identity_provider_mapping.deleted"`

    - `"role.created"`

    - `"role.updated"`

    - `"role.deleted"`

    - `"role.assignment.created"`

    - `"role.assignment.deleted"`

    - `"role.bound_to_resource"`

    - `"role.unbound_from_resource"`

    - `"scim.enabled"`

    - `"scim.disabled"`

    - `"service_account.created"`

    - `"service_account.updated"`

    - `"service_account.deleted"`

    - `"user.added"`

    - `"user.updated"`

    - `"user.deleted"`

    - `"tenant.metadata.updated"`

    - `"tenant.microsoft_entra_mapping.upserted"`

    - `"tenant.microsoft_entra_mapping.deleted"`

    - `"tenant.workload_identity.provider.created"`

    - `"tenant.workload_identity.provider.updated"`

    - `"tenant.workload_identity.provider.archived"`

    - `"tenant.workload_identity.mapping.created"`

    - `"tenant.workload_identity.mapping.updated"`

    - `"tenant.workload_identity.mapping.archived"`

    - `"tenant.workload_identity.binding.created"`

    - `"tenant.workload_identity.principal.provisioned"`

    - `"tenant.workload_identity.access_token.issued"`

    - `"tenant.admin_api_key.created"`

    - `"tenant.admin_api_key.updated"`

    - `"tenant.admin_api_key.deleted"`

    - `"tenant.project_api_key.created"`

    - `"tenant.trusted_access.business_verification.started"`

    - `"tenant.trusted_access.application.submitted"`

    - `"tenant.chatgpt_access_token.revoked"`

    - `"tenant.migration.completed"`

    - `"tenant.sso.migrated"`

    - `"tenant.domains.migrated"`

    - `"tenant.sso_connection.created"`

    - `"tenant.sso_connection.updated"`

    - `"tenant.sso_connection.deleted"`

    - `"tenant.sso_connection.setup.started"`

    - `"tenant.policy.created"`

    - `"tenant.policy.updated"`

    - `"tenant.policy.deleted"`

    - `"tenant.policy.attached"`

    - `"tenant.policy.detached"`

    - `"tenant.principal_authentication_policy.resolved"`

    - `"tenant.scim.setup.started"`

    - `"tenant.scim.deletion.requested"`

    - `"tenant.scim.directory.created"`

    - `"tenant.product_access_policy.updated"`

    - `"tenant.resource_share_grant.created"`

    - `"tenant.resource_share_grant.updated"`

    - `"tenant.resource_share_grant.accepted"`

    - `"tenant.resource_share_grant.declined"`

    - `"tenant.resource_share_grant.revoked"`

    - `"tenant.resource_share_grant.deleted"`

    - `"tenant.service_account.updated"`

    - `"tenant.service_account.deleted"`

    - `"tenant.service_account.token.revoked"`

    - `"tenant.billing.overage_limit.updated"`

    - `"tenant.billing.alerts.updated"`

    - `"tenant.billing.info.updated"`

    - `"tenant.usage_limit.workspace.updated"`

    - `"tenant.usage_limit.group.updated"`

    - `"tenant.usage_limit.user.updated"`

    - `"tenant.usage_limit.increase_request.updated"`

    - `"tenant.usage_limit.increase_request.resolved"`

    - `"tenant.group.created"`

    - `"tenant.group.updated"`

    - `"tenant.group.deleted"`

    - `"tenant.group.member.added"`

    - `"tenant.group.member.removed"`

    - `"tenant.migration_rollout.status.updated"`

    - `"tenant.migration_rollout.tier.updated"`

    - `"tenant.role.metadata.updated"`

    - `"tenant.custom_role.created"`

    - `"tenant.custom_role.updated"`

    - `"tenant.custom_role.deleted"`

    - `"tenant.role_assignment.created"`

    - `"tenant.role_assignment.deleted"`

    - `"tenant.resource_role_assignment.created"`

    - `"tenant.resource_role_assignment.deleted"`

    - `"tenant.resource_access.updated"`

    - `"tenant.resource_access.deleted"`

    - `"tenant.ads_account.onboarding.redemption"`

    - `"tenant.session_policy.created"`

    - `"tenant.session_policy.updated"`

    - `"tenant.session_policy.deleted"`

    - `"tenant.session_revocation.started"`

    - `"tenant.third_party_app_policy.updated"`

    - `"tenant.user.added"`

    - `"tenant.user.updated"`

    - `"tenant.user.removed"`

    - `"tenant.user.looked_up"`

    - `"tenant.user.invited"`

    - `"tenant.membership.revoked"`

    - `"tenant.api_organization_invite.upserted"`

    - `"tenant.api_organization_invite.deleted"`

    - `"tenant.chatgpt_workspace_invite.upserted"`

    - `"tenant.membership.accepted"`

    - `"tenant.membership.declined"`

    - `"tenant.workspace_invite_email_settings.updated"`

  - `actor: optional object { api_key, session, type }  or null`

    The actor who performed the audit logged action.

    - `api_key: optional object { id, service_account, type, user }`

      The API Key used to perform the audit logged action.

      - `id: optional string`

        The tracking id of the API key.

      - `service_account: optional object { id }`

        The service account that performed the audit logged action.

        - `id: optional string`

          The service account id.

      - `type: optional "user" or "service_account"`

        The type of API key. Can be either `user` or `service_account`.

        - `"user"`

        - `"service_account"`

      - `user: optional object { id, email }`

        The user who performed the audit logged action.

        - `id: optional string`

          The user id.

        - `email: optional string`

          The user email.

    - `session: optional object { ip_address, user }`

      The session in which the audit logged action was performed.

      - `ip_address: optional string`

        The IP address from which the action was performed.

      - `user: optional object { id, email }`

        The user who performed the audit logged action.

        - `id: optional string`

          The user id.

        - `email: optional string`

          The user email.

    - `type: optional "session" or "api_key"`

      The type of actor. Is either `session` or `api_key`.

      - `"session"`

      - `"api_key"`

  - `"api_key.created": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The tracking ID of the API key.

    - `data: optional object { scopes }`

      The payload used to create the API key.

      - `scopes: optional array of string`

        A list of scopes allowed for the API key, e.g. `["api.model.request"]`

  - `"api_key.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The tracking ID of the API key.

  - `"api_key.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The tracking ID of the API key.

    - `changes_requested: optional object { expires_in_seconds, scopes }`

      The payload used to update the API key.

      - `expires_in_seconds: optional integer`

        Number of seconds from the update request until the API key expires.

      - `scopes: optional array of string`

        A list of scopes allowed for the API key, e.g. `["api.model.request"]`

  - `"certificate.created": optional object { id, name }`

    The details for events with this `type`.

    - `id: optional string`

      The certificate ID.

    - `name: optional string`

      The name of the certificate.

  - `"certificate.deleted": optional object { id, certificate, name }`

    The details for events with this `type`.

    - `id: optional string`

      The certificate ID.

    - `certificate: optional string`

      The certificate content in PEM format.

    - `name: optional string`

      The name of the certificate.

  - `"certificate.updated": optional object { id, name }`

    The details for events with this `type`.

    - `id: optional string`

      The certificate ID.

    - `name: optional string`

      The name of the certificate.

  - `"certificates.activated": optional object { certificates }`

    The details for events with this `type`.

    - `certificates: optional array of object { id, name }`

      - `id: optional string`

        The certificate ID.

      - `name: optional string`

        The name of the certificate.

  - `"certificates.deactivated": optional object { certificates }`

    The details for events with this `type`.

    - `certificates: optional array of object { id, name }`

      - `id: optional string`

        The certificate ID.

      - `name: optional string`

        The name of the certificate.

  - `"checkpoint.permission.created": optional object { id, data }`

    The project and fine-tuned model checkpoint that the checkpoint permission was created for.

    - `id: optional string`

      The ID of the checkpoint permission.

    - `data: optional object { fine_tuned_model_checkpoint, project_id }`

      The payload used to create the checkpoint permission.

      - `fine_tuned_model_checkpoint: optional string`

        The ID of the fine-tuned model checkpoint.

      - `project_id: optional string`

        The ID of the project that the checkpoint permission was created for.

  - `"checkpoint.permission.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the checkpoint permission.

  - `"external_key.registered": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the external key configuration.

    - `data: optional unknown`

      The configuration for the external key.

  - `"external_key.removed": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the external key configuration.

  - `"external_storage.registered": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the external storage configuration.

    - `data: optional object { geography, provider }`

      The configuration for the external storage.

      - `geography: optional string`

        The OpenAI geography derived from the storage region.

      - `provider: optional AwsExternalStorageProvider or AzureExternalStorageProvider or GcpExternalStorageProvider or 2 more`

        The external storage provider configuration.

        - `AwsExternalStorageProvider object { account_id, bucket, external_id, 3 more }`

          - `account_id: string`

          - `bucket: string`

          - `external_id: string`

          - `region: string`

          - `role_arn: string`

          - `type: "aws" (default: "aws")`

            - `"aws"`

        - `AzureExternalStorageProvider object { account_name, container, region, 4 more }`

          - `account_name: string`

          - `container: string`

          - `region: string`

          - `resource_group: string`

          - `subscription_id: string`

          - `tenant_id: string`

          - `type: "azure" (default: "azure")`

            - `"azure"`

        - `GcpExternalStorageProvider object { audience, bucket, region, 4 more }`

          - `audience: string`

          - `bucket: string`

          - `region: string`

          - `type: "gcp" (default: "gcp")`

            - `"gcp"`

          - `workload_identity_pool_id: string`

          - `workload_identity_project_number: string`

          - `workload_identity_provider_id: string`

        - `OciExternalStorageProvider object { bucket, region, tenancy_ocid, type }`

          - `bucket: string`

          - `region: string`

          - `tenancy_ocid: string`

          - `type: "oci" (default: "oci")`

            - `"oci"`

        - `CustomEndpoint object { type }`

          Registration of a custom endpoint. The audit event records only the provider type.

          - `type: "custom_endpoint"`

            - `"custom_endpoint"`

  - `"external_storage.removed": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the external storage configuration.

  - `"group.created": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the group.

    - `data: optional object { group_name }`

      Information about the created group.

      - `group_name: optional string`

        The group name.

  - `"group.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the group.

  - `"group.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the group.

    - `changes_requested: optional object { group_name }`

      The payload used to update the group.

      - `group_name: optional string`

        The updated group name.

  - `"invite.accepted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the invite.

  - `"invite.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the invite.

  - `"invite.sent": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the invite.

    - `data: optional object { email, role }`

      The payload used to create the invite.

      - `email: optional string`

        The email invited to the organization.

      - `role: optional string`

        The role the email was invited to be. Is either `owner` or `member`.

  - `"ip_allowlist.config.activated": optional object { configs }`

    The details for events with this `type`.

    - `configs: optional array of object { id, name }`

      The configurations that were activated.

      - `id: optional string`

        The ID of the IP allowlist configuration.

      - `name: optional string`

        The name of the IP allowlist configuration.

  - `"ip_allowlist.config.deactivated": optional object { configs }`

    The details for events with this `type`.

    - `configs: optional array of object { id, name }`

      The configurations that were deactivated.

      - `id: optional string`

        The ID of the IP allowlist configuration.

      - `name: optional string`

        The name of the IP allowlist configuration.

  - `"ip_allowlist.created": optional object { id, allowed_ips, name }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the IP allowlist configuration.

    - `allowed_ips: optional array of string`

      The IP addresses or CIDR ranges included in the configuration.

    - `name: optional string`

      The name of the IP allowlist configuration.

  - `"ip_allowlist.deleted": optional object { id, allowed_ips, name }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the IP allowlist configuration.

    - `allowed_ips: optional array of string`

      The IP addresses or CIDR ranges that were in the configuration.

    - `name: optional string`

      The name of the IP allowlist configuration.

  - `"ip_allowlist.updated": optional object { id, allowed_ips }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the IP allowlist configuration.

    - `allowed_ips: optional array of string`

      The updated set of IP addresses or CIDR ranges in the configuration.

  - `"login.failed": optional object { error_code, error_message }`

    The details for events with this `type`.

    - `error_code: optional string`

      The error code of the failure.

    - `error_message: optional string`

      The error message of the failure.

  - `"login.succeeded": optional unknown`

    This event has no additional fields beyond the standard audit log attributes.

  - `"logout.failed": optional object { error_code, error_message }`

    The details for events with this `type`.

    - `error_code: optional string`

      The error code of the failure.

    - `error_message: optional string`

      The error message of the failure.

  - `"logout.succeeded": optional unknown`

    This event has no additional fields beyond the standard audit log attributes.

  - `"organization.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The organization ID.

    - `changes_requested: optional object { api_call_logging, api_call_logging_project_ids, description, 4 more }`

      The payload used to update the organization settings.

      - `api_call_logging: optional string`

        How your organization logs data from supported API calls. One of `disabled`, `enabled_per_call`, `enabled_for_all_projects`, or `enabled_for_selected_projects`

      - `api_call_logging_project_ids: optional string`

        The list of project ids if api_call_logging is set to `enabled_for_selected_projects`

      - `description: optional string`

        The organization description.

      - `name: optional string`

        The organization name.

      - `threads_ui_visibility: optional string`

        Visibility of the threads page which shows messages created with the Assistants API and Playground. One of `ANY_ROLE`, `OWNERS`, or `NONE`.

      - `title: optional string`

        The organization title.

      - `usage_dashboard_visibility: optional string`

        Visibility of the usage dashboard which shows activity and costs for your organization. One of `ANY_ROLE` or `OWNERS`.

  - `project: optional object { id, name }`

    The project that the action was scoped to. Absent for actions not scoped to projects. Note that any admin actions taken via Admin API keys are associated with the default project.

    - `id: optional string`

      The project ID.

    - `name: optional string`

      The project title.

  - `"project.archived": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The project ID.

  - `"project.created": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The project ID.

    - `data: optional object { name, title }`

      The payload used to create the project.

      - `name: optional string`

        The project name.

      - `title: optional string`

        The title of the project as seen on the dashboard.

  - `"project.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The project ID.

  - `"project.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The project ID.

    - `changes_requested: optional object { title }`

      The payload used to update the project. For Daybreak access changes made in the dashboard, `daybreak_blue_enabled` and `daybreak_red_enabled` are the new boolean settings. Enabling Daybreak Red also enables Daybreak Blue. Compare each value with the same field in the event's `previous` object to see what changed.

      - `title: optional string`

        The title of the project as seen on the dashboard.

  - `"rate_limit.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The rate limit ID

  - `"rate_limit.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The rate limit ID

    - `changes_requested: optional object { batch_1_day_max_input_tokens, max_audio_megabytes_per_1_minute, max_images_per_1_minute, 3 more }`

      The payload used to update the rate limits.

      - `batch_1_day_max_input_tokens: optional integer`

        The maximum batch input tokens per day. Only relevant for certain models.

      - `max_audio_megabytes_per_1_minute: optional integer`

        The maximum audio megabytes per minute. Only relevant for certain models.

      - `max_images_per_1_minute: optional integer`

        The maximum images per minute. Only relevant for certain models.

      - `max_requests_per_1_day: optional integer`

        The maximum requests per day. Only relevant for certain models.

      - `max_requests_per_1_minute: optional integer`

        The maximum requests per minute.

      - `max_tokens_per_1_minute: optional integer`

        The maximum tokens per minute.

  - `"role.assignment.created": optional object { id, principal_id, principal_type, 2 more }`

    The details for events with this `type`.

    - `id: optional string`

      The identifier of the role assignment.

    - `principal_id: optional string`

      The principal (user or group) that received the role.

    - `principal_type: optional string`

      The type of principal (user or group) that received the role.

    - `resource_id: optional string`

      The resource the role assignment is scoped to.

    - `resource_type: optional string`

      The type of resource the role assignment is scoped to.

  - `"role.assignment.deleted": optional object { id, principal_id, principal_type, 2 more }`

    The details for events with this `type`.

    - `id: optional string`

      The identifier of the role assignment.

    - `principal_id: optional string`

      The principal (user or group) that had the role removed.

    - `principal_type: optional string`

      The type of principal (user or group) that had the role removed.

    - `resource_id: optional string`

      The resource the role assignment was scoped to.

    - `resource_type: optional string`

      The type of resource the role assignment was scoped to.

  - `"role.bound_to_resource": optional object { id, connector_id, connector_name, 7 more }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the resource the role was bound to. ChatGPT workspace connector resources use `<workspace_id>__<connector_id>`.

    - `connector_id: optional string`

      The connector ID for a ChatGPT workspace connector resource.

    - `connector_name: optional string`

      The connector display name for a ChatGPT workspace connector resource, or the connector ID when the display name could not be resolved.

    - `enabled: optional boolean`

      Whether the connector is enabled for the role.

    - `permissions: optional array of string`

      The permissions granted to the role for the resource.

    - `resource_id: optional string`

      The ID of the resource the role was bound to.

    - `resource_type: optional string`

      The type of resource the role was bound to.

    - `role_id: optional string`

      The ID of the role that was bound to the resource.

    - `source: optional "role_toggle" or "role_connector_update" or "role_delete" or 2 more`

      The connector role mutation path that produced the event.

      - `"role_toggle"`

      - `"role_connector_update"`

      - `"role_delete"`

      - `"workspace_permissions"`

      - `"connector_publish"`

    - `workspace_id: optional string`

      The workspace ID for a ChatGPT workspace connector resource.

  - `"role.created": optional object { id, permissions, resource_id, 2 more }`

    The details for events with this `type`.

    - `id: optional string`

      The role ID.

    - `permissions: optional array of string`

      The permissions granted by the role.

    - `resource_id: optional string`

      The resource the role is scoped to.

    - `resource_type: optional string`

      The type of resource the role belongs to.

    - `role_name: optional string`

      The name of the role.

  - `"role.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The role ID.

  - `"role.unbound_from_resource": optional object { id, connector_id, connector_name, 7 more }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the resource the role was unbound from. ChatGPT workspace connector resources use `<workspace_id>__<connector_id>`.

    - `connector_id: optional string`

      The connector ID for a ChatGPT workspace connector resource.

    - `connector_name: optional string`

      The connector display name for a ChatGPT workspace connector resource, or the connector ID when the display name could not be resolved.

    - `enabled: optional boolean`

      Whether the connector is enabled for the role.

    - `permissions: optional array of string`

      The permissions remaining for the role after the change.

    - `resource_id: optional string`

      The ID of the resource the role was unbound from.

    - `resource_type: optional string`

      The type of resource the role was unbound from.

    - `role_id: optional string`

      The ID of the role that was unbound from the resource.

    - `source: optional "role_toggle" or "role_connector_update" or "role_delete" or 2 more`

      The connector role mutation path that produced the event.

      - `"role_toggle"`

      - `"role_connector_update"`

      - `"role_delete"`

      - `"workspace_permissions"`

      - `"connector_publish"`

    - `workspace_id: optional string`

      The workspace ID for a ChatGPT workspace connector resource.

  - `"role.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The role ID.

    - `changes_requested: optional object { description, metadata, permissions_added, 4 more }`

      The payload used to update the role.

      - `description: optional string`

        The updated role description, when provided.

      - `metadata: optional unknown`

        Additional metadata stored on the role.

      - `permissions_added: optional array of string`

        The permissions added to the role.

      - `permissions_removed: optional array of string`

        The permissions removed from the role.

      - `resource_id: optional string`

        The resource the role is scoped to.

      - `resource_type: optional string`

        The type of resource the role belongs to.

      - `role_name: optional string`

        The updated role name, when provided.

  - `"scim.disabled": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the SCIM was disabled for.

  - `"scim.enabled": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the SCIM was enabled for.

  - `"service_account.created": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The service account ID.

    - `data: optional object { role }`

      The payload used to create the service account.

      - `role: optional string`

        The role of the service account. Is either `owner` or `member`.

  - `"service_account.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The service account ID.

  - `"service_account.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The service account ID.

    - `changes_requested: optional object { role }`

      The payload used to updated the service account.

      - `role: optional string`

        The role of the service account. Is either `owner` or `member`.

  - `"user.added": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The user ID.

    - `data: optional object { role }`

      The payload used to add the user to the project.

      - `role: optional string`

        The role of the user. Is either `owner` or `member`.

  - `"user.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The user ID.

  - `"user.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The project ID.

    - `changes_requested: optional object { role }`

      The payload used to update the user.

      - `role: optional string`

        The role of the user. Is either `owner` or `member`.

  - `"workload_identity_provider_mapping.created": optional object { id, data, identity_provider_id }`

    The details for events with this `type`.

    - `id: optional string`

      The workload identity provider mapping ID.

    - `data: optional unknown`

      The payload used to create the workload identity provider mapping.

    - `identity_provider_id: optional string`

      The workload identity provider ID.

  - `"workload_identity_provider_mapping.deleted": optional object { id, identity_provider_id, project_id, service_account_id }`

    The details for events with this `type`.

    - `id: optional string`

      The workload identity provider mapping ID.

    - `identity_provider_id: optional string`

      The workload identity provider ID.

    - `project_id: optional string`

      The project ID.

    - `service_account_id: optional string`

      The mapped service account ID.

  - `"workload_identity_provider_mapping.updated": optional object { id, changes_requested, identity_provider_id }`

    The details for events with this `type`.

    - `id: optional string`

      The workload identity provider mapping ID.

    - `changes_requested: optional unknown`

      The payload used to update the workload identity provider mapping.

    - `identity_provider_id: optional string`

      The workload identity provider ID.

  - `"workload_identity_provider.created": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The workload identity provider ID.

    - `data: optional unknown`

      The payload used to create the workload identity provider.

  - `"workload_identity_provider.deleted": optional object { id, name }`

    The details for events with this `type`.

    - `id: optional string`

      The workload identity provider ID.

    - `name: optional string`

      The workload identity provider name.

  - `"workload_identity_provider.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The workload identity provider ID.

    - `changes_requested: optional unknown`

      The payload used to update the workload identity provider.

- `has_more: boolean`

- `object: "list"`

  - `"list"`

- `first_id: optional string or null`

- `last_id: optional string or null`

### Example

```http
curl https://api.openai.com/v1/organization/audit_logs \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "id": "audit_log-xxx_yyyymmdd",
            "type": "project.archived",
            "effective_at": 1722461446,
            "actor": {
                "type": "api_key",
                "api_key": {
                    "type": "user",
                    "user": {
                        "id": "user-xxx",
                        "email": "user@example.com"
                    }
                }
            },
            "project.archived": {
                "id": "proj_abc"
            }
        },
        {
            "id": "audit_log-yyy__20240101",
            "type": "api_key.updated",
            "effective_at": 1720804190,
            "actor": {
                "type": "session",
                "session": {
                    "user": {
                        "id": "user-xxx",
                        "email": "user@example.com"
                    },
                    "ip_address": "127.0.0.1",
                    "user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
                    "ja3": "a497151ce4338a12c4418c44d375173e",
                    "ja4": "q13d0313h3_55b375c5d22e_c7319ce65786",
                    "ip_address_details": {
                      "country": "US",
                      "city": "San Francisco",
                      "region": "California",
                      "region_code": "CA",
                      "asn": "1234",
                      "latitude": "37.77490",
                      "longitude": "-122.41940"
                    }
                }
            },
            "api_key.updated": {
                "id": "key_xxxx",
                "data": {
                    "scopes": ["resource_2.operation_2"]
                }
            }
        }
    ],
    "first_id": "audit_log-xxx__20240101",
    "last_id": "audit_log_yyy__20240101",
    "has_more": true
}
```

## Domain Types

### Audit Log List Response

- `AuditLogListResponse object { id, effective_at, type, 59 more }`

  A log of a user action or configuration change within this organization.

  - `id: string`

    The ID of this log.

  - `effective_at: integer`

    The Unix timestamp (in seconds) of the event.

    `format: unixtime`

  - `type: "api_key.created" or "api_key.updated" or "api_key.deleted" or 146 more`

    The event type.

    - `"api_key.created"`

    - `"api_key.updated"`

    - `"api_key.deleted"`

    - `"certificate.created"`

    - `"certificate.updated"`

    - `"certificate.deleted"`

    - `"certificates.activated"`

    - `"certificates.deactivated"`

    - `"checkpoint.permission.created"`

    - `"checkpoint.permission.deleted"`

    - `"external_key.registered"`

    - `"external_key.removed"`

    - `"external_storage.registered"`

    - `"external_storage.removed"`

    - `"group.created"`

    - `"group.updated"`

    - `"group.deleted"`

    - `"invite.sent"`

    - `"invite.accepted"`

    - `"invite.deleted"`

    - `"ip_allowlist.created"`

    - `"ip_allowlist.updated"`

    - `"ip_allowlist.deleted"`

    - `"ip_allowlist.config.activated"`

    - `"ip_allowlist.config.deactivated"`

    - `"login.succeeded"`

    - `"login.failed"`

    - `"logout.succeeded"`

    - `"logout.failed"`

    - `"organization.updated"`

    - `"project.created"`

    - `"project.updated"`

    - `"project.archived"`

    - `"project.deleted"`

    - `"rate_limit.updated"`

    - `"rate_limit.deleted"`

    - `"resource.deleted"`

    - `"tunnel.created"`

    - `"tunnel.updated"`

    - `"tunnel.deleted"`

    - `"workload_identity_provider.created"`

    - `"workload_identity_provider.updated"`

    - `"workload_identity_provider.deleted"`

    - `"workload_identity_provider_mapping.created"`

    - `"workload_identity_provider_mapping.updated"`

    - `"workload_identity_provider_mapping.deleted"`

    - `"role.created"`

    - `"role.updated"`

    - `"role.deleted"`

    - `"role.assignment.created"`

    - `"role.assignment.deleted"`

    - `"role.bound_to_resource"`

    - `"role.unbound_from_resource"`

    - `"scim.enabled"`

    - `"scim.disabled"`

    - `"service_account.created"`

    - `"service_account.updated"`

    - `"service_account.deleted"`

    - `"user.added"`

    - `"user.updated"`

    - `"user.deleted"`

    - `"tenant.metadata.updated"`

    - `"tenant.microsoft_entra_mapping.upserted"`

    - `"tenant.microsoft_entra_mapping.deleted"`

    - `"tenant.workload_identity.provider.created"`

    - `"tenant.workload_identity.provider.updated"`

    - `"tenant.workload_identity.provider.archived"`

    - `"tenant.workload_identity.mapping.created"`

    - `"tenant.workload_identity.mapping.updated"`

    - `"tenant.workload_identity.mapping.archived"`

    - `"tenant.workload_identity.binding.created"`

    - `"tenant.workload_identity.principal.provisioned"`

    - `"tenant.workload_identity.access_token.issued"`

    - `"tenant.admin_api_key.created"`

    - `"tenant.admin_api_key.updated"`

    - `"tenant.admin_api_key.deleted"`

    - `"tenant.project_api_key.created"`

    - `"tenant.trusted_access.business_verification.started"`

    - `"tenant.trusted_access.application.submitted"`

    - `"tenant.chatgpt_access_token.revoked"`

    - `"tenant.migration.completed"`

    - `"tenant.sso.migrated"`

    - `"tenant.domains.migrated"`

    - `"tenant.sso_connection.created"`

    - `"tenant.sso_connection.updated"`

    - `"tenant.sso_connection.deleted"`

    - `"tenant.sso_connection.setup.started"`

    - `"tenant.policy.created"`

    - `"tenant.policy.updated"`

    - `"tenant.policy.deleted"`

    - `"tenant.policy.attached"`

    - `"tenant.policy.detached"`

    - `"tenant.principal_authentication_policy.resolved"`

    - `"tenant.scim.setup.started"`

    - `"tenant.scim.deletion.requested"`

    - `"tenant.scim.directory.created"`

    - `"tenant.product_access_policy.updated"`

    - `"tenant.resource_share_grant.created"`

    - `"tenant.resource_share_grant.updated"`

    - `"tenant.resource_share_grant.accepted"`

    - `"tenant.resource_share_grant.declined"`

    - `"tenant.resource_share_grant.revoked"`

    - `"tenant.resource_share_grant.deleted"`

    - `"tenant.service_account.updated"`

    - `"tenant.service_account.deleted"`

    - `"tenant.service_account.token.revoked"`

    - `"tenant.billing.overage_limit.updated"`

    - `"tenant.billing.alerts.updated"`

    - `"tenant.billing.info.updated"`

    - `"tenant.usage_limit.workspace.updated"`

    - `"tenant.usage_limit.group.updated"`

    - `"tenant.usage_limit.user.updated"`

    - `"tenant.usage_limit.increase_request.updated"`

    - `"tenant.usage_limit.increase_request.resolved"`

    - `"tenant.group.created"`

    - `"tenant.group.updated"`

    - `"tenant.group.deleted"`

    - `"tenant.group.member.added"`

    - `"tenant.group.member.removed"`

    - `"tenant.migration_rollout.status.updated"`

    - `"tenant.migration_rollout.tier.updated"`

    - `"tenant.role.metadata.updated"`

    - `"tenant.custom_role.created"`

    - `"tenant.custom_role.updated"`

    - `"tenant.custom_role.deleted"`

    - `"tenant.role_assignment.created"`

    - `"tenant.role_assignment.deleted"`

    - `"tenant.resource_role_assignment.created"`

    - `"tenant.resource_role_assignment.deleted"`

    - `"tenant.resource_access.updated"`

    - `"tenant.resource_access.deleted"`

    - `"tenant.ads_account.onboarding.redemption"`

    - `"tenant.session_policy.created"`

    - `"tenant.session_policy.updated"`

    - `"tenant.session_policy.deleted"`

    - `"tenant.session_revocation.started"`

    - `"tenant.third_party_app_policy.updated"`

    - `"tenant.user.added"`

    - `"tenant.user.updated"`

    - `"tenant.user.removed"`

    - `"tenant.user.looked_up"`

    - `"tenant.user.invited"`

    - `"tenant.membership.revoked"`

    - `"tenant.api_organization_invite.upserted"`

    - `"tenant.api_organization_invite.deleted"`

    - `"tenant.chatgpt_workspace_invite.upserted"`

    - `"tenant.membership.accepted"`

    - `"tenant.membership.declined"`

    - `"tenant.workspace_invite_email_settings.updated"`

  - `actor: optional object { api_key, session, type }  or null`

    The actor who performed the audit logged action.

    - `api_key: optional object { id, service_account, type, user }`

      The API Key used to perform the audit logged action.

      - `id: optional string`

        The tracking id of the API key.

      - `service_account: optional object { id }`

        The service account that performed the audit logged action.

        - `id: optional string`

          The service account id.

      - `type: optional "user" or "service_account"`

        The type of API key. Can be either `user` or `service_account`.

        - `"user"`

        - `"service_account"`

      - `user: optional object { id, email }`

        The user who performed the audit logged action.

        - `id: optional string`

          The user id.

        - `email: optional string`

          The user email.

    - `session: optional object { ip_address, user }`

      The session in which the audit logged action was performed.

      - `ip_address: optional string`

        The IP address from which the action was performed.

      - `user: optional object { id, email }`

        The user who performed the audit logged action.

        - `id: optional string`

          The user id.

        - `email: optional string`

          The user email.

    - `type: optional "session" or "api_key"`

      The type of actor. Is either `session` or `api_key`.

      - `"session"`

      - `"api_key"`

  - `"api_key.created": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The tracking ID of the API key.

    - `data: optional object { scopes }`

      The payload used to create the API key.

      - `scopes: optional array of string`

        A list of scopes allowed for the API key, e.g. `["api.model.request"]`

  - `"api_key.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The tracking ID of the API key.

  - `"api_key.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The tracking ID of the API key.

    - `changes_requested: optional object { expires_in_seconds, scopes }`

      The payload used to update the API key.

      - `expires_in_seconds: optional integer`

        Number of seconds from the update request until the API key expires.

      - `scopes: optional array of string`

        A list of scopes allowed for the API key, e.g. `["api.model.request"]`

  - `"certificate.created": optional object { id, name }`

    The details for events with this `type`.

    - `id: optional string`

      The certificate ID.

    - `name: optional string`

      The name of the certificate.

  - `"certificate.deleted": optional object { id, certificate, name }`

    The details for events with this `type`.

    - `id: optional string`

      The certificate ID.

    - `certificate: optional string`

      The certificate content in PEM format.

    - `name: optional string`

      The name of the certificate.

  - `"certificate.updated": optional object { id, name }`

    The details for events with this `type`.

    - `id: optional string`

      The certificate ID.

    - `name: optional string`

      The name of the certificate.

  - `"certificates.activated": optional object { certificates }`

    The details for events with this `type`.

    - `certificates: optional array of object { id, name }`

      - `id: optional string`

        The certificate ID.

      - `name: optional string`

        The name of the certificate.

  - `"certificates.deactivated": optional object { certificates }`

    The details for events with this `type`.

    - `certificates: optional array of object { id, name }`

      - `id: optional string`

        The certificate ID.

      - `name: optional string`

        The name of the certificate.

  - `"checkpoint.permission.created": optional object { id, data }`

    The project and fine-tuned model checkpoint that the checkpoint permission was created for.

    - `id: optional string`

      The ID of the checkpoint permission.

    - `data: optional object { fine_tuned_model_checkpoint, project_id }`

      The payload used to create the checkpoint permission.

      - `fine_tuned_model_checkpoint: optional string`

        The ID of the fine-tuned model checkpoint.

      - `project_id: optional string`

        The ID of the project that the checkpoint permission was created for.

  - `"checkpoint.permission.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the checkpoint permission.

  - `"external_key.registered": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the external key configuration.

    - `data: optional unknown`

      The configuration for the external key.

  - `"external_key.removed": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the external key configuration.

  - `"external_storage.registered": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the external storage configuration.

    - `data: optional object { geography, provider }`

      The configuration for the external storage.

      - `geography: optional string`

        The OpenAI geography derived from the storage region.

      - `provider: optional AwsExternalStorageProvider or AzureExternalStorageProvider or GcpExternalStorageProvider or 2 more`

        The external storage provider configuration.

        - `AwsExternalStorageProvider object { account_id, bucket, external_id, 3 more }`

          - `account_id: string`

          - `bucket: string`

          - `external_id: string`

          - `region: string`

          - `role_arn: string`

          - `type: "aws" (default: "aws")`

            - `"aws"`

        - `AzureExternalStorageProvider object { account_name, container, region, 4 more }`

          - `account_name: string`

          - `container: string`

          - `region: string`

          - `resource_group: string`

          - `subscription_id: string`

          - `tenant_id: string`

          - `type: "azure" (default: "azure")`

            - `"azure"`

        - `GcpExternalStorageProvider object { audience, bucket, region, 4 more }`

          - `audience: string`

          - `bucket: string`

          - `region: string`

          - `type: "gcp" (default: "gcp")`

            - `"gcp"`

          - `workload_identity_pool_id: string`

          - `workload_identity_project_number: string`

          - `workload_identity_provider_id: string`

        - `OciExternalStorageProvider object { bucket, region, tenancy_ocid, type }`

          - `bucket: string`

          - `region: string`

          - `tenancy_ocid: string`

          - `type: "oci" (default: "oci")`

            - `"oci"`

        - `CustomEndpoint object { type }`

          Registration of a custom endpoint. The audit event records only the provider type.

          - `type: "custom_endpoint"`

            - `"custom_endpoint"`

  - `"external_storage.removed": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the external storage configuration.

  - `"group.created": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the group.

    - `data: optional object { group_name }`

      Information about the created group.

      - `group_name: optional string`

        The group name.

  - `"group.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the group.

  - `"group.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the group.

    - `changes_requested: optional object { group_name }`

      The payload used to update the group.

      - `group_name: optional string`

        The updated group name.

  - `"invite.accepted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the invite.

  - `"invite.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the invite.

  - `"invite.sent": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the invite.

    - `data: optional object { email, role }`

      The payload used to create the invite.

      - `email: optional string`

        The email invited to the organization.

      - `role: optional string`

        The role the email was invited to be. Is either `owner` or `member`.

  - `"ip_allowlist.config.activated": optional object { configs }`

    The details for events with this `type`.

    - `configs: optional array of object { id, name }`

      The configurations that were activated.

      - `id: optional string`

        The ID of the IP allowlist configuration.

      - `name: optional string`

        The name of the IP allowlist configuration.

  - `"ip_allowlist.config.deactivated": optional object { configs }`

    The details for events with this `type`.

    - `configs: optional array of object { id, name }`

      The configurations that were deactivated.

      - `id: optional string`

        The ID of the IP allowlist configuration.

      - `name: optional string`

        The name of the IP allowlist configuration.

  - `"ip_allowlist.created": optional object { id, allowed_ips, name }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the IP allowlist configuration.

    - `allowed_ips: optional array of string`

      The IP addresses or CIDR ranges included in the configuration.

    - `name: optional string`

      The name of the IP allowlist configuration.

  - `"ip_allowlist.deleted": optional object { id, allowed_ips, name }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the IP allowlist configuration.

    - `allowed_ips: optional array of string`

      The IP addresses or CIDR ranges that were in the configuration.

    - `name: optional string`

      The name of the IP allowlist configuration.

  - `"ip_allowlist.updated": optional object { id, allowed_ips }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the IP allowlist configuration.

    - `allowed_ips: optional array of string`

      The updated set of IP addresses or CIDR ranges in the configuration.

  - `"login.failed": optional object { error_code, error_message }`

    The details for events with this `type`.

    - `error_code: optional string`

      The error code of the failure.

    - `error_message: optional string`

      The error message of the failure.

  - `"login.succeeded": optional unknown`

    This event has no additional fields beyond the standard audit log attributes.

  - `"logout.failed": optional object { error_code, error_message }`

    The details for events with this `type`.

    - `error_code: optional string`

      The error code of the failure.

    - `error_message: optional string`

      The error message of the failure.

  - `"logout.succeeded": optional unknown`

    This event has no additional fields beyond the standard audit log attributes.

  - `"organization.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The organization ID.

    - `changes_requested: optional object { api_call_logging, api_call_logging_project_ids, description, 4 more }`

      The payload used to update the organization settings.

      - `api_call_logging: optional string`

        How your organization logs data from supported API calls. One of `disabled`, `enabled_per_call`, `enabled_for_all_projects`, or `enabled_for_selected_projects`

      - `api_call_logging_project_ids: optional string`

        The list of project ids if api_call_logging is set to `enabled_for_selected_projects`

      - `description: optional string`

        The organization description.

      - `name: optional string`

        The organization name.

      - `threads_ui_visibility: optional string`

        Visibility of the threads page which shows messages created with the Assistants API and Playground. One of `ANY_ROLE`, `OWNERS`, or `NONE`.

      - `title: optional string`

        The organization title.

      - `usage_dashboard_visibility: optional string`

        Visibility of the usage dashboard which shows activity and costs for your organization. One of `ANY_ROLE` or `OWNERS`.

  - `project: optional object { id, name }`

    The project that the action was scoped to. Absent for actions not scoped to projects. Note that any admin actions taken via Admin API keys are associated with the default project.

    - `id: optional string`

      The project ID.

    - `name: optional string`

      The project title.

  - `"project.archived": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The project ID.

  - `"project.created": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The project ID.

    - `data: optional object { name, title }`

      The payload used to create the project.

      - `name: optional string`

        The project name.

      - `title: optional string`

        The title of the project as seen on the dashboard.

  - `"project.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The project ID.

  - `"project.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The project ID.

    - `changes_requested: optional object { title }`

      The payload used to update the project. For Daybreak access changes made in the dashboard, `daybreak_blue_enabled` and `daybreak_red_enabled` are the new boolean settings. Enabling Daybreak Red also enables Daybreak Blue. Compare each value with the same field in the event's `previous` object to see what changed.

      - `title: optional string`

        The title of the project as seen on the dashboard.

  - `"rate_limit.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The rate limit ID

  - `"rate_limit.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The rate limit ID

    - `changes_requested: optional object { batch_1_day_max_input_tokens, max_audio_megabytes_per_1_minute, max_images_per_1_minute, 3 more }`

      The payload used to update the rate limits.

      - `batch_1_day_max_input_tokens: optional integer`

        The maximum batch input tokens per day. Only relevant for certain models.

      - `max_audio_megabytes_per_1_minute: optional integer`

        The maximum audio megabytes per minute. Only relevant for certain models.

      - `max_images_per_1_minute: optional integer`

        The maximum images per minute. Only relevant for certain models.

      - `max_requests_per_1_day: optional integer`

        The maximum requests per day. Only relevant for certain models.

      - `max_requests_per_1_minute: optional integer`

        The maximum requests per minute.

      - `max_tokens_per_1_minute: optional integer`

        The maximum tokens per minute.

  - `"role.assignment.created": optional object { id, principal_id, principal_type, 2 more }`

    The details for events with this `type`.

    - `id: optional string`

      The identifier of the role assignment.

    - `principal_id: optional string`

      The principal (user or group) that received the role.

    - `principal_type: optional string`

      The type of principal (user or group) that received the role.

    - `resource_id: optional string`

      The resource the role assignment is scoped to.

    - `resource_type: optional string`

      The type of resource the role assignment is scoped to.

  - `"role.assignment.deleted": optional object { id, principal_id, principal_type, 2 more }`

    The details for events with this `type`.

    - `id: optional string`

      The identifier of the role assignment.

    - `principal_id: optional string`

      The principal (user or group) that had the role removed.

    - `principal_type: optional string`

      The type of principal (user or group) that had the role removed.

    - `resource_id: optional string`

      The resource the role assignment was scoped to.

    - `resource_type: optional string`

      The type of resource the role assignment was scoped to.

  - `"role.bound_to_resource": optional object { id, connector_id, connector_name, 7 more }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the resource the role was bound to. ChatGPT workspace connector resources use `<workspace_id>__<connector_id>`.

    - `connector_id: optional string`

      The connector ID for a ChatGPT workspace connector resource.

    - `connector_name: optional string`

      The connector display name for a ChatGPT workspace connector resource, or the connector ID when the display name could not be resolved.

    - `enabled: optional boolean`

      Whether the connector is enabled for the role.

    - `permissions: optional array of string`

      The permissions granted to the role for the resource.

    - `resource_id: optional string`

      The ID of the resource the role was bound to.

    - `resource_type: optional string`

      The type of resource the role was bound to.

    - `role_id: optional string`

      The ID of the role that was bound to the resource.

    - `source: optional "role_toggle" or "role_connector_update" or "role_delete" or 2 more`

      The connector role mutation path that produced the event.

      - `"role_toggle"`

      - `"role_connector_update"`

      - `"role_delete"`

      - `"workspace_permissions"`

      - `"connector_publish"`

    - `workspace_id: optional string`

      The workspace ID for a ChatGPT workspace connector resource.

  - `"role.created": optional object { id, permissions, resource_id, 2 more }`

    The details for events with this `type`.

    - `id: optional string`

      The role ID.

    - `permissions: optional array of string`

      The permissions granted by the role.

    - `resource_id: optional string`

      The resource the role is scoped to.

    - `resource_type: optional string`

      The type of resource the role belongs to.

    - `role_name: optional string`

      The name of the role.

  - `"role.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The role ID.

  - `"role.unbound_from_resource": optional object { id, connector_id, connector_name, 7 more }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the resource the role was unbound from. ChatGPT workspace connector resources use `<workspace_id>__<connector_id>`.

    - `connector_id: optional string`

      The connector ID for a ChatGPT workspace connector resource.

    - `connector_name: optional string`

      The connector display name for a ChatGPT workspace connector resource, or the connector ID when the display name could not be resolved.

    - `enabled: optional boolean`

      Whether the connector is enabled for the role.

    - `permissions: optional array of string`

      The permissions remaining for the role after the change.

    - `resource_id: optional string`

      The ID of the resource the role was unbound from.

    - `resource_type: optional string`

      The type of resource the role was unbound from.

    - `role_id: optional string`

      The ID of the role that was unbound from the resource.

    - `source: optional "role_toggle" or "role_connector_update" or "role_delete" or 2 more`

      The connector role mutation path that produced the event.

      - `"role_toggle"`

      - `"role_connector_update"`

      - `"role_delete"`

      - `"workspace_permissions"`

      - `"connector_publish"`

    - `workspace_id: optional string`

      The workspace ID for a ChatGPT workspace connector resource.

  - `"role.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The role ID.

    - `changes_requested: optional object { description, metadata, permissions_added, 4 more }`

      The payload used to update the role.

      - `description: optional string`

        The updated role description, when provided.

      - `metadata: optional unknown`

        Additional metadata stored on the role.

      - `permissions_added: optional array of string`

        The permissions added to the role.

      - `permissions_removed: optional array of string`

        The permissions removed from the role.

      - `resource_id: optional string`

        The resource the role is scoped to.

      - `resource_type: optional string`

        The type of resource the role belongs to.

      - `role_name: optional string`

        The updated role name, when provided.

  - `"scim.disabled": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the SCIM was disabled for.

  - `"scim.enabled": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The ID of the SCIM was enabled for.

  - `"service_account.created": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The service account ID.

    - `data: optional object { role }`

      The payload used to create the service account.

      - `role: optional string`

        The role of the service account. Is either `owner` or `member`.

  - `"service_account.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The service account ID.

  - `"service_account.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The service account ID.

    - `changes_requested: optional object { role }`

      The payload used to updated the service account.

      - `role: optional string`

        The role of the service account. Is either `owner` or `member`.

  - `"user.added": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The user ID.

    - `data: optional object { role }`

      The payload used to add the user to the project.

      - `role: optional string`

        The role of the user. Is either `owner` or `member`.

  - `"user.deleted": optional object { id }`

    The details for events with this `type`.

    - `id: optional string`

      The user ID.

  - `"user.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The project ID.

    - `changes_requested: optional object { role }`

      The payload used to update the user.

      - `role: optional string`

        The role of the user. Is either `owner` or `member`.

  - `"workload_identity_provider_mapping.created": optional object { id, data, identity_provider_id }`

    The details for events with this `type`.

    - `id: optional string`

      The workload identity provider mapping ID.

    - `data: optional unknown`

      The payload used to create the workload identity provider mapping.

    - `identity_provider_id: optional string`

      The workload identity provider ID.

  - `"workload_identity_provider_mapping.deleted": optional object { id, identity_provider_id, project_id, service_account_id }`

    The details for events with this `type`.

    - `id: optional string`

      The workload identity provider mapping ID.

    - `identity_provider_id: optional string`

      The workload identity provider ID.

    - `project_id: optional string`

      The project ID.

    - `service_account_id: optional string`

      The mapped service account ID.

  - `"workload_identity_provider_mapping.updated": optional object { id, changes_requested, identity_provider_id }`

    The details for events with this `type`.

    - `id: optional string`

      The workload identity provider mapping ID.

    - `changes_requested: optional unknown`

      The payload used to update the workload identity provider mapping.

    - `identity_provider_id: optional string`

      The workload identity provider ID.

  - `"workload_identity_provider.created": optional object { id, data }`

    The details for events with this `type`.

    - `id: optional string`

      The workload identity provider ID.

    - `data: optional unknown`

      The payload used to create the workload identity provider.

  - `"workload_identity_provider.deleted": optional object { id, name }`

    The details for events with this `type`.

    - `id: optional string`

      The workload identity provider ID.

    - `name: optional string`

      The workload identity provider name.

  - `"workload_identity_provider.updated": optional object { id, changes_requested }`

    The details for events with this `type`.

    - `id: optional string`

      The workload identity provider ID.

    - `changes_requested: optional unknown`

      The payload used to update the workload identity provider.

# Certificates

## Activate certificates for organization

**post** `/organization/certificates/activate`

Activate certificates at the organization level.

You can atomically and idempotently activate up to 10 certificates at a time.

### Body Parameters

Content type: `application/json`

- `certificate_ids: array of string`

  `minItems: 1`, `maxItems: 10`

### Returns

- `data: array of object { id, active, certificate_details, 3 more }`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the organization level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.certificate"`

    The object type, which is always `organization.certificate`.

    - `"organization.certificate"`

- `object: "organization.certificate.activation"`

  The organization certificate activation result type.

  - `"organization.certificate.activation"`

### Example

```http
curl https://api.openai.com/v1/organization/certificates/activate \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json" \
-d '{
  "certificate_ids": ["cert_abc", "cert_def"]
}'
```

#### Response example

```json
{
  "object": "organization.certificate.activation",
  "data": [
    {
      "object": "organization.certificate",
      "id": "cert_abc",
      "name": "My Example Certificate",
      "active": true,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    },
    {
      "object": "organization.certificate",
      "id": "cert_def",
      "name": "My Example Certificate 2",
      "active": true,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    }
  ]
}
```

## Upload certificate

**post** `/organization/certificates`

Upload a certificate to the organization. This does **not** automatically activate the certificate.

Organizations can upload up to 50 certificates.

### Body Parameters

Content type: `application/json`

- `certificate: string`

  The certificate content in PEM format

- `name: optional string`

  An optional name for the certificate

### Returns

- `Certificate object { id, certificate_details, created_at, 3 more }`

  Represents an individual `certificate` uploaded to the organization.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `certificate_details: object { content, expires_at, valid_at }`

    - `content: optional string`

      The content of the certificate in PEM format.

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "certificate" or "organization.certificate" or "organization.project.certificate"`

    The object type.

    - If creating, updating, or getting a specific certificate, the object type is `certificate`.
    - If listing, activating, or deactivating certificates for the organization, the object type is `organization.certificate`.
    - If listing, activating, or deactivating certificates for a project, the object type is `organization.project.certificate`.

    - `"certificate"`

    - `"organization.certificate"`

    - `"organization.project.certificate"`

  - `active: optional boolean`

    Whether the certificate is currently active at the specified scope. Not returned when getting details for a specific certificate.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/certificates \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json" \
-d '{
  "name": "My Example Certificate",
  "certificate": "-----BEGIN CERTIFICATE-----\\nMIIDeT...\\n-----END CERTIFICATE-----"
}'
```

#### Response example

```json
{
  "object": "certificate",
  "id": "cert_abc",
  "name": "My Example Certificate",
  "created_at": 1234567,
  "certificate_details": {
    "valid_at": 12345667,
    "expires_at": 12345678
  }
}
```

## Deactivate certificates for organization

**post** `/organization/certificates/deactivate`

Deactivate certificates at the organization level.

You can atomically and idempotently deactivate up to 10 certificates at a time.

### Body Parameters

Content type: `application/json`

- `certificate_ids: array of string`

  `minItems: 1`, `maxItems: 10`

### Returns

- `data: array of object { id, active, certificate_details, 3 more }`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the organization level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.certificate"`

    The object type, which is always `organization.certificate`.

    - `"organization.certificate"`

- `object: "organization.certificate.deactivation"`

  The organization certificate deactivation result type.

  - `"organization.certificate.deactivation"`

### Example

```http
curl https://api.openai.com/v1/organization/certificates/deactivate \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json" \
-d '{
  "certificate_ids": ["cert_abc", "cert_def"]
}'
```

#### Response example

```json
{
  "object": "organization.certificate.deactivation",
  "data": [
    {
      "object": "organization.certificate",
      "id": "cert_abc",
      "name": "My Example Certificate",
      "active": false,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    },
    {
      "object": "organization.certificate",
      "id": "cert_def",
      "name": "My Example Certificate 2",
      "active": false,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    }
  ]
}
```

## Delete certificate

**delete** `/organization/certificates/{certificate_id}`

Delete a certificate from the organization.

The certificate must be inactive for the organization and all projects.

### Path Parameters

- `certificate_id: string`

  Unique ID of the certificate to delete.

### Returns

- `id: string`

  The ID of the certificate that was deleted.

- `object: "certificate.deleted"`

  The object type, must be `certificate.deleted`.

  - `"certificate.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/certificates/cert_abc \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "certificate.deleted",
  "id": "cert_abc"
}
```

## List organization certificates

**get** `/organization/certificates`

List uploaded certificates for this organization.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

- `order: optional "asc" or "desc" (default: "desc")`

  Sort order by the `created_at` timestamp of the objects. `asc` for ascending order and `desc` for descending order.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of object { id, active, certificate_details, 3 more }`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the organization level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.certificate"`

    The object type, which is always `organization.certificate`.

    - `"organization.certificate"`

- `first_id: string or null`

- `has_more: boolean`

- `last_id: string or null`

- `object: "list"`

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/organization/certificates \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "list",
  "data": [
    {
      "object": "organization.certificate",
      "id": "cert_abc",
      "name": "My Example Certificate",
      "active": true,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    }
  ],
  "first_id": "cert_abc",
  "last_id": "cert_abc",
  "has_more": false
}
```

## Get certificate

**get** `/organization/certificates/{certificate_id}`

Get a certificate that has been uploaded to the organization.

You can get a certificate regardless of whether it is active or not.

### Path Parameters

- `certificate_id: string`

  Unique ID of the certificate to retrieve.

### Query Parameters

- `include: optional array of "content"`

  A list of additional fields to include in the response. Currently the only supported value is `content` to fetch the PEM content of the certificate.

  - `"content"`

### Returns

- `Certificate object { id, certificate_details, created_at, 3 more }`

  Represents an individual `certificate` uploaded to the organization.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `certificate_details: object { content, expires_at, valid_at }`

    - `content: optional string`

      The content of the certificate in PEM format.

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "certificate" or "organization.certificate" or "organization.project.certificate"`

    The object type.

    - If creating, updating, or getting a specific certificate, the object type is `certificate`.
    - If listing, activating, or deactivating certificates for the organization, the object type is `organization.certificate`.
    - If listing, activating, or deactivating certificates for a project, the object type is `organization.project.certificate`.

    - `"certificate"`

    - `"organization.certificate"`

    - `"organization.project.certificate"`

  - `active: optional boolean`

    Whether the certificate is currently active at the specified scope. Not returned when getting details for a specific certificate.

### Example

```http
curl "https://api.openai.com/v1/organization/certificates/cert_abc?include[]=content" \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "certificate",
  "id": "cert_abc",
  "name": "My Example Certificate",
  "created_at": 1234567,
  "certificate_details": {
    "valid_at": 1234567,
    "expires_at": 12345678,
    "content": "-----BEGIN CERTIFICATE-----MIIDeT...-----END CERTIFICATE-----"
  }
}
```

## Modify certificate

**post** `/organization/certificates/{certificate_id}`

Modify a certificate. Note that only the name can be modified.

### Path Parameters

- `certificate_id: string`

  Unique ID of the certificate to modify.

### Body Parameters

Content type: `application/json`

- `name: optional string`

  The updated name for the certificate

### Returns

- `Certificate object { id, certificate_details, created_at, 3 more }`

  Represents an individual `certificate` uploaded to the organization.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `certificate_details: object { content, expires_at, valid_at }`

    - `content: optional string`

      The content of the certificate in PEM format.

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "certificate" or "organization.certificate" or "organization.project.certificate"`

    The object type.

    - If creating, updating, or getting a specific certificate, the object type is `certificate`.
    - If listing, activating, or deactivating certificates for the organization, the object type is `organization.certificate`.
    - If listing, activating, or deactivating certificates for a project, the object type is `organization.project.certificate`.

    - `"certificate"`

    - `"organization.certificate"`

    - `"organization.project.certificate"`

  - `active: optional boolean`

    Whether the certificate is currently active at the specified scope. Not returned when getting details for a specific certificate.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/certificates/cert_abc \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json" \
-d '{
  "name": "Renamed Certificate"
}'
```

#### Response example

```json
{
  "object": "certificate",
  "id": "cert_abc",
  "name": "Renamed Certificate",
  "created_at": 1234567,
  "certificate_details": {
    "valid_at": 12345667,
    "expires_at": 12345678
  }
}
```

## Domain Types

### Certificate

- `Certificate object { id, certificate_details, created_at, 3 more }`

  Represents an individual `certificate` uploaded to the organization.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `certificate_details: object { content, expires_at, valid_at }`

    - `content: optional string`

      The content of the certificate in PEM format.

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "certificate" or "organization.certificate" or "organization.project.certificate"`

    The object type.

    - If creating, updating, or getting a specific certificate, the object type is `certificate`.
    - If listing, activating, or deactivating certificates for the organization, the object type is `organization.certificate`.
    - If listing, activating, or deactivating certificates for a project, the object type is `organization.project.certificate`.

    - `"certificate"`

    - `"organization.certificate"`

    - `"organization.project.certificate"`

  - `active: optional boolean`

    Whether the certificate is currently active at the specified scope. Not returned when getting details for a specific certificate.

### Certificate Activate Response

- `CertificateActivateResponse object { id, active, certificate_details, 3 more }`

  Represents an individual certificate configured at the organization level.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the organization level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.certificate"`

    The object type, which is always `organization.certificate`.

    - `"organization.certificate"`

### Certificate Deactivate Response

- `CertificateDeactivateResponse object { id, active, certificate_details, 3 more }`

  Represents an individual certificate configured at the organization level.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the organization level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.certificate"`

    The object type, which is always `organization.certificate`.

    - `"organization.certificate"`

### Certificate Delete Response

- `CertificateDeleteResponse object { id, object }`

  - `id: string`

    The ID of the certificate that was deleted.

  - `object: "certificate.deleted"`

    The object type, must be `certificate.deleted`.

    - `"certificate.deleted"`

### Certificate List Response

- `CertificateListResponse object { id, active, certificate_details, 3 more }`

  Represents an individual certificate configured at the organization level.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the organization level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.certificate"`

    The object type, which is always `organization.certificate`.

    - `"organization.certificate"`

# Data Retention

## Retrieve organization data retention

**get** `/organization/data_retention`

Retrieves organization data retention controls.

### Returns

- `OrganizationDataRetention object { object, type }`

  Represents the organization's data retention control setting.

  - `object: "organization.data_retention"`

    The object type, which is always `organization.data_retention`.

    - `"organization.data_retention"`

  - `type: "zero_data_retention" or "modified_abuse_monitoring" or "enhanced_zero_data_retention" or "enhanced_modified_abuse_monitoring"`

    The configured organization data retention type.

    - `"zero_data_retention"`

    - `"modified_abuse_monitoring"`

    - `"enhanced_zero_data_retention"`

    - `"enhanced_modified_abuse_monitoring"`

### Example

```http
curl https://api.openai.com/v1/organization/data_retention \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.data_retention",
    "type": "modified_abuse_monitoring"
}
```

## Update organization data retention

**post** `/organization/data_retention`

Updates organization data retention controls.

### Body Parameters

Content type: `application/json`

- `retention_type: "zero_data_retention" or "modified_abuse_monitoring" or "enhanced_zero_data_retention" or "enhanced_modified_abuse_monitoring"`

  The desired organization data retention type.

  - `"zero_data_retention"`

  - `"modified_abuse_monitoring"`

  - `"enhanced_zero_data_retention"`

  - `"enhanced_modified_abuse_monitoring"`

### Returns

- `OrganizationDataRetention object { object, type }`

  Represents the organization's data retention control setting.

  - `object: "organization.data_retention"`

    The object type, which is always `organization.data_retention`.

    - `"organization.data_retention"`

  - `type: "zero_data_retention" or "modified_abuse_monitoring" or "enhanced_zero_data_retention" or "enhanced_modified_abuse_monitoring"`

    The configured organization data retention type.

    - `"zero_data_retention"`

    - `"modified_abuse_monitoring"`

    - `"enhanced_zero_data_retention"`

    - `"enhanced_modified_abuse_monitoring"`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/data_retention \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "retention_type": "modified_abuse_monitoring"
  }'
```

#### Response example

```json
{
    "object": "organization.data_retention",
    "type": "modified_abuse_monitoring"
}
```

## Domain Types

### Organization Data Retention

- `OrganizationDataRetention object { object, type }`

  Represents the organization's data retention control setting.

  - `object: "organization.data_retention"`

    The object type, which is always `organization.data_retention`.

    - `"organization.data_retention"`

  - `type: "zero_data_retention" or "modified_abuse_monitoring" or "enhanced_zero_data_retention" or "enhanced_modified_abuse_monitoring"`

    The configured organization data retention type.

    - `"zero_data_retention"`

    - `"modified_abuse_monitoring"`

    - `"enhanced_zero_data_retention"`

    - `"enhanced_modified_abuse_monitoring"`

# External Keys

## Add an external key config for an organization

**post** `/organization/external_keys`

Add an external key config for an organization

### Body Parameters

Content type: `application/json`

- `body: Aws { external_id, kms_arn, name, 3 more }  or Gcp { audience, kms_key_location, kms_key_name, 9 more }  or Azure { key_name, name, tenant_id, 4 more }  or Oci { key_ocid, name, region, 4 more }`

  - `Aws object { external_id, kms_arn, name, 3 more }`

    - `external_id: string`

      The ExternalID that OpenAI will pass in the AssumeRole call for the customer's AWS account. This must be the OpenAI organization ID or an API project ID that belongs to the organization.

    - `kms_arn: string`

      The Key Management System ARN for the master key you manage

    - `name: string`

      A friendly name to identify this config

    - `role_arn: string`

      The Role ARN that OpenAI will assume to call your KMS

      `pattern: ^arn:aws:iam::\d{12}:role/.+$`

    - `type: "aws" (default: "aws")`

      - `"aws"`

    - `purpose: optional "ekm" or "psp_decryption"`

      - `"ekm"`

      - `"psp_decryption"`

  - `Gcp object { audience, kms_key_location, kms_key_name, 9 more }`

    - `audience: string`

      The aud field in the identity token OpenAI will pass in the call to the customer's GCP STS. This must be the OpenAI organization ID or an API project ID that belongs to the organization.

    - `kms_key_location: string`

      The region where your Key Management System master key is located

    - `kms_key_name: string`

      The name of the Key Management System master key you manage

    - `kms_key_ring_name: string`

      The Key Management System key ring for the master key you manage

    - `kms_project_id: string`

      The string GCP project name where your KMS resides

    - `name: string`

      A friendly name to identify this config

    - `type: "gcp" (default: "gcp")`

      - `"gcp"`

    - `workload_identity_pool_id: string`

      The pool containing the Workload Identity provider that you registered for OpenAI

    - `workload_identity_project_number: string`

      The numeric GCP project number where you registered OpenAI's workload identity

      `pattern: ^[0-9]{1,19}$`

    - `workload_identity_provider_id: string`

      The Workload Identity provider that you registered for OpenAI

    - `kms_key_version: optional string`

      An exact CryptoKeyVersion number. Required for PSP decryption; not accepted for EKM.

      `pattern: ^[1-9][0-9]*$`

    - `purpose: optional "ekm" or "psp_decryption"`

      - `"ekm"`

      - `"psp_decryption"`

  - `Azure object { key_name, name, tenant_id, 4 more }`

    - `key_name: string`

      The name of the Azure Key Vault master key that you manage

      `pattern: ^org-[0-9a-zA-Z-]*--[0-9a-zA-Z-]*$`, `maxLength: 127`

    - `name: string`

      A friendly name to identify this config

    - `tenant_id: string`

      Your Azure tenant UUID

      `pattern: ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$`

    - `type: "azure" (default: "azure")`

      - `"azure"`

    - `vault_uri: string`

      The URI of the Azure vault containing the master key you manage

      `pattern: ^https://.+\.vault\.azure\.net/?$`

    - `key_version: optional string`

      An exact Azure Key Vault key version. Required for PSP decryption; not accepted for EKM.

      `pattern: ^[0-9a-fA-F]{32}$`

    - `purpose: optional "ekm" or "psp_decryption"`

      - `"ekm"`

      - `"psp_decryption"`

  - `Oci object { key_ocid, name, region, 4 more }`

    - `key_ocid: string`

      The OCI Vault key OCID

      `minLength: 1`, `maxLength: 512`

    - `name: string`

      A friendly name to identify this config

    - `region: string`

      The OCI region containing the vault

      `minLength: 1`, `maxLength: 64`

    - `type: "oci" (default: "oci")`

      - `"oci"`

    - `vault_ocid: string`

      The customer OCI Vault OCID

      `minLength: 1`, `maxLength: 512`

    - `key_version_ocid: optional string`

      The exact OCI key version OCID for PSP decryption.

      `minLength: 1`, `maxLength: 512`

    - `purpose: optional "ekm" or "psp_decryption"`

      - `"ekm"`

      - `"psp_decryption"`

### Returns

- `ExternalKey object { id, api_project_ids, created_at, 25 more }`

  - `id: string`

  - `api_project_ids: array of string`

  - `created_at: integer`

  - `name: string`

  - `object: string`

  - `type: string`

  - `workspace_id: string`

  - `audience: optional string`

  - `external_id: optional string`

  - `key_name: optional string`

  - `key_ocid: optional string`

  - `key_version: optional string`

  - `key_version_ocid: optional string`

  - `kms_arn: optional string`

  - `kms_key_location: optional string`

  - `kms_key_name: optional string`

  - `kms_key_ring_name: optional string`

  - `kms_key_version: optional string`

  - `kms_project_id: optional string`

  - `purpose: optional "ekm" or "psp_decryption"`

    - `"ekm"`

    - `"psp_decryption"`

  - `region: optional string`

  - `role_arn: optional string`

  - `tenant_id: optional string`

  - `vault_ocid: optional string`

  - `vault_uri: optional string`

  - `workload_identity_pool_id: optional string`

  - `workload_identity_project_number: optional string`

  - `workload_identity_provider_id: optional string`

### Example

```http
curl https://api.openai.com/v1/organization/external_keys \
    -H 'Content-Type: application/json' \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
    -d '{
          "external_id": "external_id",
          "kms_arn": "kms_arn",
          "name": "name",
          "role_arn": "arn:aws:iam::732166991022:role/0*bWz\"J5bo7",
          "type": "aws"
        }'
```

#### 200 — Example

```json
{
  "id": "id",
  "api_project_ids": [
    "string"
  ],
  "created_at": 0,
  "name": "name",
  "object": "object",
  "type": "type",
  "workspace_id": "workspace_id",
  "audience": "audience",
  "external_id": "external_id",
  "key_name": "key_name",
  "key_ocid": "key_ocid",
  "key_version": "key_version",
  "key_version_ocid": "key_version_ocid",
  "kms_arn": "kms_arn",
  "kms_key_location": "kms_key_location",
  "kms_key_name": "kms_key_name",
  "kms_key_ring_name": "kms_key_ring_name",
  "kms_key_version": "kms_key_version",
  "kms_project_id": "kms_project_id",
  "purpose": "ekm",
  "region": "region",
  "role_arn": "role_arn",
  "tenant_id": "tenant_id",
  "vault_ocid": "vault_ocid",
  "vault_uri": "vault_uri",
  "workload_identity_pool_id": "workload_identity_pool_id",
  "workload_identity_project_number": "workload_identity_project_number",
  "workload_identity_provider_id": "workload_identity_provider_id"
}
```

## Delete an external key config for the user's organization

**delete** `/organization/external_keys/{external_key_id}`

Delete an external key config for the user's organization

### Path Parameters

- `external_key_id: string`

### Returns

- `ExternalKey object { id, api_project_ids, created_at, 25 more }`

  - `id: string`

  - `api_project_ids: array of string`

  - `created_at: integer`

  - `name: string`

  - `object: string`

  - `type: string`

  - `workspace_id: string`

  - `audience: optional string`

  - `external_id: optional string`

  - `key_name: optional string`

  - `key_ocid: optional string`

  - `key_version: optional string`

  - `key_version_ocid: optional string`

  - `kms_arn: optional string`

  - `kms_key_location: optional string`

  - `kms_key_name: optional string`

  - `kms_key_ring_name: optional string`

  - `kms_key_version: optional string`

  - `kms_project_id: optional string`

  - `purpose: optional "ekm" or "psp_decryption"`

    - `"ekm"`

    - `"psp_decryption"`

  - `region: optional string`

  - `role_arn: optional string`

  - `tenant_id: optional string`

  - `vault_ocid: optional string`

  - `vault_uri: optional string`

  - `workload_identity_pool_id: optional string`

  - `workload_identity_project_number: optional string`

  - `workload_identity_provider_id: optional string`

### Example

```http
curl https://api.openai.com/v1/organization/external_keys/$EXTERNAL_KEY_ID \
    -X DELETE \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "api_project_ids": [
    "string"
  ],
  "created_at": 0,
  "name": "name",
  "object": "object",
  "type": "type",
  "workspace_id": "workspace_id",
  "audience": "audience",
  "external_id": "external_id",
  "key_name": "key_name",
  "key_ocid": "key_ocid",
  "key_version": "key_version",
  "key_version_ocid": "key_version_ocid",
  "kms_arn": "kms_arn",
  "kms_key_location": "kms_key_location",
  "kms_key_name": "kms_key_name",
  "kms_key_ring_name": "kms_key_ring_name",
  "kms_key_version": "kms_key_version",
  "kms_project_id": "kms_project_id",
  "purpose": "ekm",
  "region": "region",
  "role_arn": "role_arn",
  "tenant_id": "tenant_id",
  "vault_ocid": "vault_ocid",
  "vault_uri": "vault_uri",
  "workload_identity_pool_id": "workload_identity_pool_id",
  "workload_identity_project_number": "workload_identity_project_number",
  "workload_identity_provider_id": "workload_identity_provider_id"
}
```

## List the external key configs registered on the user's organization

**get** `/organization/external_keys`

List the external key configs registered on the user's organization

### Query Parameters

- `after: optional string or null`

- `limit: optional integer`

  `minimum: 0`, `maximum: 100`

- `order: optional "asc" or "desc"`

  - `"asc"`

  - `"desc"`

- `purpose: optional "ekm" or "psp_decryption"`

  Filter by key purpose. When omitted, returns keys of all purposes.

  - `"ekm"`

  - `"psp_decryption"`

### Returns

- `data: array of ExternalKey`

  - `id: string`

  - `api_project_ids: array of string`

  - `created_at: integer`

  - `name: string`

  - `object: string`

  - `type: string`

  - `workspace_id: string`

  - `audience: optional string`

  - `external_id: optional string`

  - `key_name: optional string`

  - `key_ocid: optional string`

  - `key_version: optional string`

  - `key_version_ocid: optional string`

  - `kms_arn: optional string`

  - `kms_key_location: optional string`

  - `kms_key_name: optional string`

  - `kms_key_ring_name: optional string`

  - `kms_key_version: optional string`

  - `kms_project_id: optional string`

  - `purpose: optional "ekm" or "psp_decryption"`

    - `"ekm"`

    - `"psp_decryption"`

  - `region: optional string`

  - `role_arn: optional string`

  - `tenant_id: optional string`

  - `vault_ocid: optional string`

  - `vault_uri: optional string`

  - `workload_identity_pool_id: optional string`

  - `workload_identity_project_number: optional string`

  - `workload_identity_provider_id: optional string`

- `first_id: string or null`

- `has_more: boolean`

- `last_id: string or null`

- `object: "list" (default: "list")`

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/organization/external_keys \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "api_project_ids": [
        "string"
      ],
      "created_at": 0,
      "name": "name",
      "object": "object",
      "type": "type",
      "workspace_id": "workspace_id",
      "audience": "audience",
      "external_id": "external_id",
      "key_name": "key_name",
      "key_ocid": "key_ocid",
      "key_version": "key_version",
      "key_version_ocid": "key_version_ocid",
      "kms_arn": "kms_arn",
      "kms_key_location": "kms_key_location",
      "kms_key_name": "kms_key_name",
      "kms_key_ring_name": "kms_key_ring_name",
      "kms_key_version": "kms_key_version",
      "kms_project_id": "kms_project_id",
      "purpose": "ekm",
      "region": "region",
      "role_arn": "role_arn",
      "tenant_id": "tenant_id",
      "vault_ocid": "vault_ocid",
      "vault_uri": "vault_uri",
      "workload_identity_pool_id": "workload_identity_pool_id",
      "workload_identity_project_number": "workload_identity_project_number",
      "workload_identity_provider_id": "workload_identity_provider_id"
    }
  ],
  "first_id": "first_id",
  "has_more": true,
  "last_id": "last_id",
  "object": "list"
}
```

## Retrieve an external key registration

**get** `/organization/external_keys/{external_key_id}`

Retrieve a stored external key registration for the user's organization.

### Path Parameters

- `external_key_id: string`

### Returns

- `ExternalKey object { id, api_project_ids, created_at, 25 more }`

  - `id: string`

  - `api_project_ids: array of string`

  - `created_at: integer`

  - `name: string`

  - `object: string`

  - `type: string`

  - `workspace_id: string`

  - `audience: optional string`

  - `external_id: optional string`

  - `key_name: optional string`

  - `key_ocid: optional string`

  - `key_version: optional string`

  - `key_version_ocid: optional string`

  - `kms_arn: optional string`

  - `kms_key_location: optional string`

  - `kms_key_name: optional string`

  - `kms_key_ring_name: optional string`

  - `kms_key_version: optional string`

  - `kms_project_id: optional string`

  - `purpose: optional "ekm" or "psp_decryption"`

    - `"ekm"`

    - `"psp_decryption"`

  - `region: optional string`

  - `role_arn: optional string`

  - `tenant_id: optional string`

  - `vault_ocid: optional string`

  - `vault_uri: optional string`

  - `workload_identity_pool_id: optional string`

  - `workload_identity_project_number: optional string`

  - `workload_identity_provider_id: optional string`

### Example

```http
curl https://api.openai.com/v1/organization/external_keys/$EXTERNAL_KEY_ID \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "api_project_ids": [
    "string"
  ],
  "created_at": 0,
  "name": "name",
  "object": "object",
  "type": "type",
  "workspace_id": "workspace_id",
  "audience": "audience",
  "external_id": "external_id",
  "key_name": "key_name",
  "key_ocid": "key_ocid",
  "key_version": "key_version",
  "key_version_ocid": "key_version_ocid",
  "kms_arn": "kms_arn",
  "kms_key_location": "kms_key_location",
  "kms_key_name": "kms_key_name",
  "kms_key_ring_name": "kms_key_ring_name",
  "kms_key_version": "kms_key_version",
  "kms_project_id": "kms_project_id",
  "purpose": "ekm",
  "region": "region",
  "role_arn": "role_arn",
  "tenant_id": "tenant_id",
  "vault_ocid": "vault_ocid",
  "vault_uri": "vault_uri",
  "workload_identity_pool_id": "workload_identity_pool_id",
  "workload_identity_project_number": "workload_identity_project_number",
  "workload_identity_provider_id": "workload_identity_provider_id"
}
```

## Validate an external key config for the user's organization

**post** `/organization/external_keys/{external_key_id}/validate`

Validate an external key config for the user's organization

### Path Parameters

- `external_key_id: string`

### Returns

- `status: string`

### Example

```http
curl https://api.openai.com/v1/organization/external_keys/$EXTERNAL_KEY_ID/validate \
    -X POST \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "status": "status"
}
```

## Domain Types

### External Key

- `ExternalKey object { id, api_project_ids, created_at, 25 more }`

  - `id: string`

  - `api_project_ids: array of string`

  - `created_at: integer`

  - `name: string`

  - `object: string`

  - `type: string`

  - `workspace_id: string`

  - `audience: optional string`

  - `external_id: optional string`

  - `key_name: optional string`

  - `key_ocid: optional string`

  - `key_version: optional string`

  - `key_version_ocid: optional string`

  - `kms_arn: optional string`

  - `kms_key_location: optional string`

  - `kms_key_name: optional string`

  - `kms_key_ring_name: optional string`

  - `kms_key_version: optional string`

  - `kms_project_id: optional string`

  - `purpose: optional "ekm" or "psp_decryption"`

    - `"ekm"`

    - `"psp_decryption"`

  - `region: optional string`

  - `role_arn: optional string`

  - `tenant_id: optional string`

  - `vault_ocid: optional string`

  - `vault_uri: optional string`

  - `workload_identity_pool_id: optional string`

  - `workload_identity_project_number: optional string`

  - `workload_identity_provider_id: optional string`

### External Key Validate Response

- `ExternalKeyValidateResponse object { status }`

  - `status: string`

# External Storage

## Create an external storage configuration

**post** `/organization/external_storage`

Register one customer-managed external storage configuration.

### Body Parameters

Content type: `application/json`

- `project_id: string`

- `provider: Aws { bucket, role_arn, type }  or Azure { account_name, container, resource_group, 3 more }  or Gcp { bucket, type, workload_identity_pool_id, 2 more }  or 2 more`

  - `Aws object { bucket, role_arn, type }`

    - `bucket: string`

    - `role_arn: string`

    - `type: "aws" (default: "aws")`

      - `"aws"`

  - `Azure object { account_name, container, resource_group, 3 more }`

    - `account_name: string`

    - `container: string`

    - `resource_group: string`

    - `subscription_id: string`

    - `tenant_id: string`

    - `type: "azure" (default: "azure")`

      - `"azure"`

  - `Gcp object { bucket, type, workload_identity_pool_id, 2 more }`

    - `bucket: string`

    - `type: "gcp" (default: "gcp")`

      - `"gcp"`

    - `workload_identity_pool_id: string`

    - `workload_identity_project_number: string`

    - `workload_identity_provider_id: string`

  - `Oci object { bucket, region, tenancy_ocid, type }`

    - `bucket: string`

    - `region: string`

    - `tenancy_ocid: string`

    - `type: "oci" (default: "oci")`

      - `"oci"`

  - `CustomEndpoint object { endpoint_url, type, geography }`

    - `endpoint_url: string`

      The base URL for your storage endpoint. Use an absolute `https://` URL of up to 2,048 characters without credentials, a query string, or a fragment.

      `maxLength: 2048`

    - `type: "custom_endpoint" (default: "custom_endpoint")`

      - `"custom_endpoint"`

    - `geography: optional string`

      Required for a global project. Defaults to the assigned geography for a regional project and must match it when supplied.

### Returns

- `id: string`

- `created_at: integer`

  `format: unixtime`

- `geography: string`

- `object: "organization.external_storage" (default: "organization.external_storage")`

  - `"organization.external_storage"`

- `project_id: string`

- `provider: AwsExternalStorageProvider or AzureExternalStorageProvider or GcpExternalStorageProvider or 2 more`

  - `AwsExternalStorageProvider object { account_id, bucket, external_id, 3 more }`

    - `account_id: string`

    - `bucket: string`

    - `external_id: string`

    - `region: string`

    - `role_arn: string`

    - `type: "aws" (default: "aws")`

      - `"aws"`

  - `AzureExternalStorageProvider object { account_name, container, region, 4 more }`

    - `account_name: string`

    - `container: string`

    - `region: string`

    - `resource_group: string`

    - `subscription_id: string`

    - `tenant_id: string`

    - `type: "azure" (default: "azure")`

      - `"azure"`

  - `GcpExternalStorageProvider object { audience, bucket, region, 4 more }`

    - `audience: string`

    - `bucket: string`

    - `region: string`

    - `type: "gcp" (default: "gcp")`

      - `"gcp"`

    - `workload_identity_pool_id: string`

    - `workload_identity_project_number: string`

    - `workload_identity_provider_id: string`

  - `OciExternalStorageProvider object { bucket, region, tenancy_ocid, type }`

    - `bucket: string`

    - `region: string`

    - `tenancy_ocid: string`

    - `type: "oci" (default: "oci")`

      - `"oci"`

  - `CustomEndpoint object { endpoint_url, signing_secret, signing_secret_hint, type }`

    - `endpoint_url: string`

    - `signing_secret: string`

      Signing secret returned only on creation.

    - `signing_secret_hint: string`

    - `type: "custom_endpoint" (default: "custom_endpoint")`

      - `"custom_endpoint"`

- `status: "pending" or "validated" or "degraded" or "unhealthy"`

  - `"pending"`

  - `"validated"`

  - `"degraded"`

  - `"unhealthy"`

### Example

```http
curl https://api.openai.com/v1/organization/external_storage \
    -H 'Content-Type: application/json' \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
    -d '{
          "project_id": "proj_123",
          "provider": {
            "bucket": "bucket",
            "role_arn": "role_arn",
            "type": "aws"
          }
        }'
```

#### 200 — Example

```json
{
  "id": "id",
  "created_at": 0,
  "geography": "geography",
  "object": "organization.external_storage",
  "project_id": "project_id",
  "provider": {
    "account_id": "account_id",
    "bucket": "bucket",
    "external_id": "external_id",
    "region": "region",
    "role_arn": "role_arn",
    "type": "aws"
  },
  "status": "pending"
}
```

### AWS S3

```http
curl -X POST https://api.openai.com/v1/organization/external_storage \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "project_id": "proj_abc123",
    "provider": {
      "type": "aws",
      "bucket": "customer-logs",
      "role_arn": "arn:aws:iam::123456789012:role/OpenAIExternalStorageRole"
    }
  }'
```

#### Response example

```json
{
  "object": "organization.external_storage",
  "id": "extstorage_abc123",
  "project_id": "proj_abc123",
  "provider": {
    "type": "aws",
    "account_id": "123456789012",
    "region": "us-east-1",
    "bucket": "customer-logs",
    "role_arn": "arn:aws:iam::123456789012:role/OpenAIExternalStorageRole",
    "external_id": "proj_abc123"
  },
  "geography": "US",
  "status": "pending",
  "created_at": 1711471533
}
```

### Azure Blob Storage

```http
curl -X POST https://api.openai.com/v1/organization/external_storage \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "project_id": "proj_azure123",
    "provider": {
      "type": "azure",
      "tenant_id": "11111111-1111-1111-1111-111111111111",
      "subscription_id": "22222222-2222-2222-2222-222222222222",
      "resource_group": "customer-rg",
      "account_name": "customerstorage",
      "container": "openai-data"
    }
  }'
```

#### Response example

```json
{
  "object": "organization.external_storage",
  "id": "extstorage_azure123",
  "project_id": "proj_azure123",
  "provider": {
    "type": "azure",
    "tenant_id": "11111111-1111-1111-1111-111111111111",
    "subscription_id": "22222222-2222-2222-2222-222222222222",
    "resource_group": "customer-rg",
    "account_name": "customerstorage",
    "container": "openai-data",
    "region": "eastus"
  },
  "geography": "US",
  "status": "pending",
  "created_at": 1711471533
}
```

### Custom HTTPS endpoint

```http
curl -X POST https://api.openai.com/v1/organization/external_storage \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "project_id": "proj_abc123",
    "provider": {
      "type": "custom_endpoint",
      "endpoint_url": "https://storage.example.com",
      "geography": "US"
    }
  }'
```

#### Response example

```json
{
  "object": "organization.external_storage",
  "id": "extstorage_example",
  "project_id": "proj_abc123",
  "provider": {
    "type": "custom_endpoint",
    "endpoint_url": "https://storage.example.com",
    "signing_secret": "whsec_...ISE=",
    "signing_secret_hint": "whsec_...ISE="
  },
  "geography": "US",
  "status": "pending",
  "created_at": 1711471533
}
```

### Google Cloud Storage

```http
curl -X POST https://api.openai.com/v1/organization/external_storage \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "project_id": "proj_gcp123",
    "provider": {
      "type": "gcp",
      "bucket": "customer-gcp-retention",
      "workload_identity_project_number": "123456789012",
      "workload_identity_pool_id": "customer-pool",
      "workload_identity_provider_id": "customer-provider"
    }
  }'
```

#### Response example

```json
{
  "object": "organization.external_storage",
  "id": "extstorage_gcp123",
  "project_id": "proj_gcp123",
  "provider": {
    "type": "gcp",
    "bucket": "customer-gcp-retention",
    "workload_identity_project_number": "123456789012",
    "workload_identity_pool_id": "customer-pool",
    "workload_identity_provider_id": "customer-provider",
    "region": "us-central1",
    "audience": "proj_gcp123"
  },
  "geography": "US",
  "status": "pending",
  "created_at": 1711471400
}
```

### OCI Object Storage

```http
curl -X POST https://api.openai.com/v1/organization/external_storage \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "project_id": "proj_oci123",
    "provider": {
      "type": "oci",
      "tenancy_ocid": "ocid1.tenancy.oc1..example",
      "region": "us-ashburn-1",
      "bucket": "customer-oci-retention"
    }
  }'
```

#### Response example

```json
{
  "object": "organization.external_storage",
  "id": "extstorage_oci123",
  "project_id": "proj_oci123",
  "provider": {
    "type": "oci",
    "tenancy_ocid": "ocid1.tenancy.oc1..example",
    "region": "us-ashburn-1",
    "bucket": "customer-oci-retention"
  },
  "geography": "US",
  "status": "pending",
  "created_at": 1711471300
}
```

## Delete an external storage configuration

**delete** `/organization/external_storage/{external_storage_id}`

Disconnect a customer-managed external storage configuration. Removing the project's last configuration restores organization-default retention if customer-managed retention was active. Repeating a deletion also completes any interrupted retention update. Cloud storage is unchanged.

### Path Parameters

- `external_storage_id: string`

### Returns

- `ExternalStorageDeleted object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.external_storage.deleted" (default: "organization.external_storage.deleted")`

    - `"organization.external_storage.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/external_storage/extstorage_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
  "object": "organization.external_storage.deleted",
  "id": "extstorage_abc123",
  "deleted": true
}
```

## List external storage configurations

**get** `/organization/external_storage`

List the organization's customer-managed external storage configurations.

### Query Parameters

- `after: optional string or null`

  Return external storage configurations after this ID.

- `limit: optional integer`

  `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc"`

  - `"asc"`

  - `"desc"`

- `project_id: optional string or null`

### Returns

- `data: array of ExternalStorageConfiguration`

  - `id: string`

  - `created_at: integer`

    `format: unixtime`

  - `geography: string`

  - `object: "organization.external_storage" (default: "organization.external_storage")`

    - `"organization.external_storage"`

  - `project_id: string`

  - `provider: AwsExternalStorageProvider or AzureExternalStorageProvider or GcpExternalStorageProvider or 2 more`

    - `AwsExternalStorageProvider object { account_id, bucket, external_id, 3 more }`

      - `account_id: string`

      - `bucket: string`

      - `external_id: string`

      - `region: string`

      - `role_arn: string`

      - `type: "aws" (default: "aws")`

        - `"aws"`

    - `AzureExternalStorageProvider object { account_name, container, region, 4 more }`

      - `account_name: string`

      - `container: string`

      - `region: string`

      - `resource_group: string`

      - `subscription_id: string`

      - `tenant_id: string`

      - `type: "azure" (default: "azure")`

        - `"azure"`

    - `GcpExternalStorageProvider object { audience, bucket, region, 4 more }`

      - `audience: string`

      - `bucket: string`

      - `region: string`

      - `type: "gcp" (default: "gcp")`

        - `"gcp"`

      - `workload_identity_pool_id: string`

      - `workload_identity_project_number: string`

      - `workload_identity_provider_id: string`

    - `OciExternalStorageProvider object { bucket, region, tenancy_ocid, type }`

      - `bucket: string`

      - `region: string`

      - `tenancy_ocid: string`

      - `type: "oci" (default: "oci")`

        - `"oci"`

    - `CustomEndpointProvider object { endpoint_url, signing_secret_hint, type }`

      - `endpoint_url: string`

      - `signing_secret_hint: string`

      - `type: "custom_endpoint" (default: "custom_endpoint")`

        - `"custom_endpoint"`

  - `status: "pending" or "validated" or "degraded" or "unhealthy"`

    - `"pending"`

    - `"validated"`

    - `"degraded"`

    - `"unhealthy"`

- `first_id: string or null`

- `has_more: boolean`

- `last_id: string or null`

- `object: "list" (default: "list")`

  - `"list"`

### Example

```http
curl "https://api.openai.com/v1/organization/external_storage?limit=20&order=desc" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
  "object": "list",
  "data": [
    {
      "object": "organization.external_storage",
      "id": "extstorage_abc123",
      "project_id": "proj_abc123",
      "provider": {
        "type": "aws",
        "account_id": "123456789012",
        "region": "us-east-1",
        "bucket": "customer-logs",
        "role_arn": "arn:aws:iam::123456789012:role/OpenAIExternalStorageRole",
        "external_id": "proj_abc123"
      },
      "geography": "US",
      "status": "validated",
      "created_at": 1711471533
    },
    {
      "object": "organization.external_storage",
      "id": "extstorage_azure123",
      "project_id": "proj_azure123",
      "provider": {
        "type": "azure",
        "tenant_id": "11111111-1111-1111-1111-111111111111",
        "subscription_id": "22222222-2222-2222-2222-222222222222",
        "resource_group": "customer-rg",
        "account_name": "customerstorage",
        "container": "openai-data",
        "region": "eastus"
      },
      "geography": "US",
      "status": "validated",
      "created_at": 1711471500
    },
    {
      "object": "organization.external_storage",
      "id": "extstorage_gcp123",
      "project_id": "proj_gcp123",
      "provider": {
        "type": "gcp",
        "bucket": "customer-gcp-retention",
        "workload_identity_project_number": "123456789012",
        "workload_identity_pool_id": "customer-pool",
        "workload_identity_provider_id": "customer-provider",
        "region": "us-central1",
        "audience": "proj_gcp123"
      },
      "geography": "US",
      "status": "validated",
      "created_at": 1711471400
    },
    {
      "object": "organization.external_storage",
      "id": "extstorage_oci123",
      "project_id": "proj_oci123",
      "provider": {
        "type": "oci",
        "tenancy_ocid": "ocid1.tenancy.oc1..example",
        "region": "us-ashburn-1",
        "bucket": "customer-oci-retention"
      },
      "geography": "US",
      "status": "validated",
      "created_at": 1711471300
    }
  ],
  "first_id": "extstorage_abc123",
  "last_id": "extstorage_oci123",
  "has_more": false
}
```

## Get an external storage configuration

**get** `/organization/external_storage/{external_storage_id}`

Get one customer-managed external storage configuration.

### Path Parameters

- `external_storage_id: string`

### Returns

- `ExternalStorageConfiguration object { id, created_at, geography, 4 more }`

  - `id: string`

  - `created_at: integer`

    `format: unixtime`

  - `geography: string`

  - `object: "organization.external_storage" (default: "organization.external_storage")`

    - `"organization.external_storage"`

  - `project_id: string`

  - `provider: AwsExternalStorageProvider or AzureExternalStorageProvider or GcpExternalStorageProvider or 2 more`

    - `AwsExternalStorageProvider object { account_id, bucket, external_id, 3 more }`

      - `account_id: string`

      - `bucket: string`

      - `external_id: string`

      - `region: string`

      - `role_arn: string`

      - `type: "aws" (default: "aws")`

        - `"aws"`

    - `AzureExternalStorageProvider object { account_name, container, region, 4 more }`

      - `account_name: string`

      - `container: string`

      - `region: string`

      - `resource_group: string`

      - `subscription_id: string`

      - `tenant_id: string`

      - `type: "azure" (default: "azure")`

        - `"azure"`

    - `GcpExternalStorageProvider object { audience, bucket, region, 4 more }`

      - `audience: string`

      - `bucket: string`

      - `region: string`

      - `type: "gcp" (default: "gcp")`

        - `"gcp"`

      - `workload_identity_pool_id: string`

      - `workload_identity_project_number: string`

      - `workload_identity_provider_id: string`

    - `OciExternalStorageProvider object { bucket, region, tenancy_ocid, type }`

      - `bucket: string`

      - `region: string`

      - `tenancy_ocid: string`

      - `type: "oci" (default: "oci")`

        - `"oci"`

    - `CustomEndpointProvider object { endpoint_url, signing_secret_hint, type }`

      - `endpoint_url: string`

      - `signing_secret_hint: string`

      - `type: "custom_endpoint" (default: "custom_endpoint")`

        - `"custom_endpoint"`

  - `status: "pending" or "validated" or "degraded" or "unhealthy"`

    - `"pending"`

    - `"validated"`

    - `"degraded"`

    - `"unhealthy"`

### Example

```http
curl https://api.openai.com/v1/organization/external_storage/extstorage_azure123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
  "object": "organization.external_storage",
  "id": "extstorage_azure123",
  "project_id": "proj_azure123",
  "provider": {
    "type": "azure",
    "tenant_id": "11111111-1111-1111-1111-111111111111",
    "subscription_id": "22222222-2222-2222-2222-222222222222",
    "resource_group": "customer-rg",
    "account_name": "customerstorage",
    "container": "openai-data",
    "region": "eastus"
  },
  "geography": "US",
  "status": "validated",
  "created_at": 1711471533
}
```

## Validate an external storage configuration

**post** `/organization/external_storage/{external_storage_id}/validate`

Validate one customer-managed external storage configuration.

### Path Parameters

- `external_storage_id: string`

### Returns

- `ExternalStorageConfiguration object { id, created_at, geography, 4 more }`

  - `id: string`

  - `created_at: integer`

    `format: unixtime`

  - `geography: string`

  - `object: "organization.external_storage" (default: "organization.external_storage")`

    - `"organization.external_storage"`

  - `project_id: string`

  - `provider: AwsExternalStorageProvider or AzureExternalStorageProvider or GcpExternalStorageProvider or 2 more`

    - `AwsExternalStorageProvider object { account_id, bucket, external_id, 3 more }`

      - `account_id: string`

      - `bucket: string`

      - `external_id: string`

      - `region: string`

      - `role_arn: string`

      - `type: "aws" (default: "aws")`

        - `"aws"`

    - `AzureExternalStorageProvider object { account_name, container, region, 4 more }`

      - `account_name: string`

      - `container: string`

      - `region: string`

      - `resource_group: string`

      - `subscription_id: string`

      - `tenant_id: string`

      - `type: "azure" (default: "azure")`

        - `"azure"`

    - `GcpExternalStorageProvider object { audience, bucket, region, 4 more }`

      - `audience: string`

      - `bucket: string`

      - `region: string`

      - `type: "gcp" (default: "gcp")`

        - `"gcp"`

      - `workload_identity_pool_id: string`

      - `workload_identity_project_number: string`

      - `workload_identity_provider_id: string`

    - `OciExternalStorageProvider object { bucket, region, tenancy_ocid, type }`

      - `bucket: string`

      - `region: string`

      - `tenancy_ocid: string`

      - `type: "oci" (default: "oci")`

        - `"oci"`

    - `CustomEndpointProvider object { endpoint_url, signing_secret_hint, type }`

      - `endpoint_url: string`

      - `signing_secret_hint: string`

      - `type: "custom_endpoint" (default: "custom_endpoint")`

        - `"custom_endpoint"`

  - `status: "pending" or "validated" or "degraded" or "unhealthy"`

    - `"pending"`

    - `"validated"`

    - `"degraded"`

    - `"unhealthy"`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/external_storage/extstorage_azure123/validate \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
  "object": "organization.external_storage",
  "id": "extstorage_azure123",
  "project_id": "proj_azure123",
  "provider": {
    "type": "azure",
    "tenant_id": "11111111-1111-1111-1111-111111111111",
    "subscription_id": "22222222-2222-2222-2222-222222222222",
    "resource_group": "customer-rg",
    "account_name": "customerstorage",
    "container": "openai-data",
    "region": "eastus"
  },
  "geography": "US",
  "status": "validated",
  "created_at": 1711471533
}
```

## Domain Types

### Aws External Storage Provider

- `AwsExternalStorageProvider object { account_id, bucket, external_id, 3 more }`

  - `account_id: string`

  - `bucket: string`

  - `external_id: string`

  - `region: string`

  - `role_arn: string`

  - `type: "aws" (default: "aws")`

    - `"aws"`

### Azure External Storage Provider

- `AzureExternalStorageProvider object { account_name, container, region, 4 more }`

  - `account_name: string`

  - `container: string`

  - `region: string`

  - `resource_group: string`

  - `subscription_id: string`

  - `tenant_id: string`

  - `type: "azure" (default: "azure")`

    - `"azure"`

### Custom Endpoint Provider

- `CustomEndpointProvider object { endpoint_url, signing_secret_hint, type }`

  - `endpoint_url: string`

  - `signing_secret_hint: string`

  - `type: "custom_endpoint" (default: "custom_endpoint")`

    - `"custom_endpoint"`

### External Storage Configuration

- `ExternalStorageConfiguration object { id, created_at, geography, 4 more }`

  - `id: string`

  - `created_at: integer`

    `format: unixtime`

  - `geography: string`

  - `object: "organization.external_storage" (default: "organization.external_storage")`

    - `"organization.external_storage"`

  - `project_id: string`

  - `provider: AwsExternalStorageProvider or AzureExternalStorageProvider or GcpExternalStorageProvider or 2 more`

    - `AwsExternalStorageProvider object { account_id, bucket, external_id, 3 more }`

      - `account_id: string`

      - `bucket: string`

      - `external_id: string`

      - `region: string`

      - `role_arn: string`

      - `type: "aws" (default: "aws")`

        - `"aws"`

    - `AzureExternalStorageProvider object { account_name, container, region, 4 more }`

      - `account_name: string`

      - `container: string`

      - `region: string`

      - `resource_group: string`

      - `subscription_id: string`

      - `tenant_id: string`

      - `type: "azure" (default: "azure")`

        - `"azure"`

    - `GcpExternalStorageProvider object { audience, bucket, region, 4 more }`

      - `audience: string`

      - `bucket: string`

      - `region: string`

      - `type: "gcp" (default: "gcp")`

        - `"gcp"`

      - `workload_identity_pool_id: string`

      - `workload_identity_project_number: string`

      - `workload_identity_provider_id: string`

    - `OciExternalStorageProvider object { bucket, region, tenancy_ocid, type }`

      - `bucket: string`

      - `region: string`

      - `tenancy_ocid: string`

      - `type: "oci" (default: "oci")`

        - `"oci"`

    - `CustomEndpointProvider object { endpoint_url, signing_secret_hint, type }`

      - `endpoint_url: string`

      - `signing_secret_hint: string`

      - `type: "custom_endpoint" (default: "custom_endpoint")`

        - `"custom_endpoint"`

  - `status: "pending" or "validated" or "degraded" or "unhealthy"`

    - `"pending"`

    - `"validated"`

    - `"degraded"`

    - `"unhealthy"`

### External Storage Create Response

- `ExternalStorageCreateResponse object { id, created_at, geography, 4 more }`

  - `id: string`

  - `created_at: integer`

    `format: unixtime`

  - `geography: string`

  - `object: "organization.external_storage" (default: "organization.external_storage")`

    - `"organization.external_storage"`

  - `project_id: string`

  - `provider: AwsExternalStorageProvider or AzureExternalStorageProvider or GcpExternalStorageProvider or 2 more`

    - `AwsExternalStorageProvider object { account_id, bucket, external_id, 3 more }`

      - `account_id: string`

      - `bucket: string`

      - `external_id: string`

      - `region: string`

      - `role_arn: string`

      - `type: "aws" (default: "aws")`

        - `"aws"`

    - `AzureExternalStorageProvider object { account_name, container, region, 4 more }`

      - `account_name: string`

      - `container: string`

      - `region: string`

      - `resource_group: string`

      - `subscription_id: string`

      - `tenant_id: string`

      - `type: "azure" (default: "azure")`

        - `"azure"`

    - `GcpExternalStorageProvider object { audience, bucket, region, 4 more }`

      - `audience: string`

      - `bucket: string`

      - `region: string`

      - `type: "gcp" (default: "gcp")`

        - `"gcp"`

      - `workload_identity_pool_id: string`

      - `workload_identity_project_number: string`

      - `workload_identity_provider_id: string`

    - `OciExternalStorageProvider object { bucket, region, tenancy_ocid, type }`

      - `bucket: string`

      - `region: string`

      - `tenancy_ocid: string`

      - `type: "oci" (default: "oci")`

        - `"oci"`

    - `CustomEndpoint object { endpoint_url, signing_secret, signing_secret_hint, type }`

      - `endpoint_url: string`

      - `signing_secret: string`

        Signing secret returned only on creation.

      - `signing_secret_hint: string`

      - `type: "custom_endpoint" (default: "custom_endpoint")`

        - `"custom_endpoint"`

  - `status: "pending" or "validated" or "degraded" or "unhealthy"`

    - `"pending"`

    - `"validated"`

    - `"degraded"`

    - `"unhealthy"`

### External Storage Deleted

- `ExternalStorageDeleted object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.external_storage.deleted" (default: "organization.external_storage.deleted")`

    - `"organization.external_storage.deleted"`

### Gcp External Storage Provider

- `GcpExternalStorageProvider object { audience, bucket, region, 4 more }`

  - `audience: string`

  - `bucket: string`

  - `region: string`

  - `type: "gcp" (default: "gcp")`

    - `"gcp"`

  - `workload_identity_pool_id: string`

  - `workload_identity_project_number: string`

  - `workload_identity_provider_id: string`

### Oci External Storage Provider

- `OciExternalStorageProvider object { bucket, region, tenancy_ocid, type }`

  - `bucket: string`

  - `region: string`

  - `tenancy_ocid: string`

  - `type: "oci" (default: "oci")`

    - `"oci"`

# Groups

## Create group

**post** `/organization/groups`

Creates a new group in the organization.

### Body Parameters

Content type: `application/json`

- `name: string`

  Human readable name for the group.

  `minLength: 1`, `maxLength: 255`

### Returns

- `Group object { id, created_at, group_type, 2 more }`

  Details about an organization group.

  - `id: string`

    Identifier for the group.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was created.

    `format: unixtime`

  - `group_type: "group" or "tenant_group"`

    The type of the group.

    - `"group"`

    - `"tenant_group"`

  - `is_scim_managed: boolean`

    Whether the group is managed through SCIM and controlled by your identity provider.

  - `name: string`

    Display name of the group.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/groups \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "name": "Support Team"
  }'
```

#### Response example

```json
{
    "object": "group",
    "id": "group_01J1F8ABCDXYZ",
    "name": "Support Team",
    "created_at": 1711471533,
    "group_type": "group",
    "is_scim_managed": false
}
```

## Delete group

**delete** `/organization/groups/{group_id}`

Deletes a group from the organization.

### Path Parameters

- `group_id: string`

  The ID of the group to delete.

### Returns

- `id: string`

  Identifier of the deleted group.

- `deleted: boolean`

  Whether the group was deleted.

- `object: "group.deleted"`

  Always `group.deleted`.

  - `"group.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/groups/group_01J1F8ABCDXYZ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "group.deleted",
    "id": "group_01J1F8ABCDXYZ",
    "deleted": true
}
```

## List groups

**get** `/organization/groups`

Lists all groups in the organization.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is a group ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with group_abc, your subsequent call can include `after=group_abc` in order to fetch the next page of the list.

- `limit: optional integer (default: 100)`

  A limit on the number of groups to be returned. Limit can range between 0 and 1000, and the default is 100.

  `minimum: 0`, `maximum: 1000`

- `order: optional "asc" or "desc" (default: "asc")`

  Specifies the sort order of the returned groups.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of Group`

  Groups returned in the current page.

  - `id: string`

    Identifier for the group.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was created.

    `format: unixtime`

  - `group_type: "group" or "tenant_group"`

    The type of the group.

    - `"group"`

    - `"tenant_group"`

  - `is_scim_managed: boolean`

    Whether the group is managed through SCIM and controlled by your identity provider.

  - `name: string`

    Display name of the group.

- `has_more: boolean`

  Whether additional groups are available when paginating.

- `next: string or null`

  Cursor to fetch the next page of results, or `null` if there are no more results.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl "https://api.openai.com/v1/organization/groups?limit=20&order=asc" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "group",
            "id": "group_01J1F8ABCDXYZ",
            "name": "Support Team",
            "created_at": 1711471533,
            "group_type": "group",
            "is_scim_managed": false
        }
    ],
    "has_more": false,
    "next": null
}
```

## Retrieve group

**get** `/organization/groups/{group_id}`

Retrieves a group.

### Path Parameters

- `group_id: string`

  The ID of the group to retrieve.

### Returns

- `Group object { id, created_at, group_type, 2 more }`

  Details about an organization group.

  - `id: string`

    Identifier for the group.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was created.

    `format: unixtime`

  - `group_type: "group" or "tenant_group"`

    The type of the group.

    - `"group"`

    - `"tenant_group"`

  - `is_scim_managed: boolean`

    Whether the group is managed through SCIM and controlled by your identity provider.

  - `name: string`

    Display name of the group.

### Example

```http
curl https://api.openai.com/v1/organization/groups/group_01J1F8ABCDXYZ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "group_01J1F8ABCDXYZ",
    "name": "Support Team",
    "created_at": 1711471533,
    "is_scim_managed": false,
    "group_type": "group"
}
```

## Update group

**post** `/organization/groups/{group_id}`

Updates a group's information.

### Path Parameters

- `group_id: string`

  The ID of the group to update.

### Body Parameters

Content type: `application/json`

- `name: string`

  New display name for the group.

  `minLength: 1`, `maxLength: 255`

### Returns

- `id: string`

  Identifier for the group.

- `created_at: integer`

  Unix timestamp (in seconds) when the group was created.

  `format: unixtime`

- `is_scim_managed: boolean`

  Whether the group is managed through SCIM and controlled by your identity provider.

- `name: string`

  Updated display name for the group.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/groups/group_01J1F8ABCDXYZ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "name": "Escalations"
  }'
```

#### Response example

```json
{
    "id": "group_01J1F8ABCDXYZ",
    "name": "Escalations",
    "created_at": 1711471533,
    "is_scim_managed": false
}
```

## Domain Types

### Group

- `Group object { id, created_at, group_type, 2 more }`

  Details about an organization group.

  - `id: string`

    Identifier for the group.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was created.

    `format: unixtime`

  - `group_type: "group" or "tenant_group"`

    The type of the group.

    - `"group"`

    - `"tenant_group"`

  - `is_scim_managed: boolean`

    Whether the group is managed through SCIM and controlled by your identity provider.

  - `name: string`

    Display name of the group.

### Group Delete Response

- `GroupDeleteResponse object { id, deleted, object }`

  Confirmation payload returned after deleting a group.

  - `id: string`

    Identifier of the deleted group.

  - `deleted: boolean`

    Whether the group was deleted.

  - `object: "group.deleted"`

    Always `group.deleted`.

    - `"group.deleted"`

### Group Update Response

- `GroupUpdateResponse object { id, created_at, is_scim_managed, name }`

  Response returned after updating a group.

  - `id: string`

    Identifier for the group.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was created.

    `format: unixtime`

  - `is_scim_managed: boolean`

    Whether the group is managed through SCIM and controlled by your identity provider.

  - `name: string`

    Updated display name for the group.

# Roles

## Assign organization role to group

**post** `/organization/groups/{group_id}/roles`

Assigns an organization role to a group within the organization.

### Path Parameters

- `group_id: string`

  The ID of the group that should receive the organization role.

### Body Parameters

Content type: `application/json`

- `role_id: string`

  Identifier of the role to assign.

### Returns

- `group: object { id, created_at, name, 2 more }`

  Summary information about a group returned in role assignment responses.

  - `id: string`

    Identifier for the group.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was created.

    `format: unixtime`

  - `name: string`

    Display name of the group.

  - `object: "group"`

    Always `group`.

    - `"group"`

  - `scim_managed: boolean`

    Whether the group is managed through SCIM.

- `object: "group.role"`

  Always `group.role`.

  - `"group.role"`

- `role: Role`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

### Example

```http
curl -X POST https://api.openai.com/v1/organization/groups/group_01J1F8ABCDXYZ/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role_id": "role_01J1F8ROLE01"
  }'
```

#### Response example

```json
{
    "object": "group.role",
    "group": {
        "object": "group",
        "id": "group_01J1F8ABCDXYZ",
        "name": "Support Team",
        "created_at": 1711471533,
        "scim_managed": false
    },
    "role": {
        "object": "role",
        "id": "role_01J1F8ROLE01",
        "name": "API Group Manager",
        "description": "Allows managing organization groups",
        "permissions": [
            "api.groups.read",
            "api.groups.write"
        ],
        "resource_type": "api.organization",
        "predefined_role": false
    }
}
```

## Unassign organization role from group

**delete** `/organization/groups/{group_id}/roles/{role_id}`

Unassigns an organization role from a group within the organization.

### Path Parameters

- `group_id: string`

  The ID of the group to modify.

- `role_id: string`

  The ID of the organization role to remove from the group.

### Returns

- `deleted: boolean`

  Whether the assignment was removed.

- `object: string`

  Identifier for the deleted assignment, such as `group.role.deleted` or `user.role.deleted`.

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/groups/group_01J1F8ABCDXYZ/roles/role_01J1F8ROLE01 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "group.role.deleted",
    "deleted": true
}
```

## List group organization role assignments

**get** `/organization/groups/{group_id}/roles`

Lists the organization roles assigned to a group within the organization.

### Path Parameters

- `group_id: string`

  The ID of the group whose organization role assignments you want to list.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the value from the previous response's `next` field to continue listing organization roles.

- `limit: optional integer`

  A limit on the number of organization role assignments to return.

  `minimum: 0`, `maximum: 1000`

- `order: optional "asc" or "desc"`

  Sort order for the returned organization roles.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of object { id, assignment_sources, created_at, 9 more }`

  Role assignments returned in the current page.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

- `has_more: boolean`

  Whether additional assignments are available when paginating.

- `next: string or null`

  Cursor to fetch the next page of results, or `null` when there are no more assignments.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/organization/groups/group_01J1F8ABCDXYZ/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "id": "role_01J1F8ROLE01",
            "name": "API Group Manager",
            "permissions": [
                "api.groups.read",
                "api.groups.write"
            ],
            "resource_type": "api.organization",
            "predefined_role": false,
            "description": "Allows managing organization groups",
            "created_at": 1711471533,
            "updated_at": 1711472599,
            "created_by": "user_abc123",
            "created_by_user_obj": {
                "id": "user_abc123",
                "name": "Ada Lovelace",
                "email": "ada@example.com"
            },
            "metadata": {},
            "assignment_sources": [
                {
                    "principal_id": "group_01J1F8ABCDXYZ",
                    "principal_type": "group"
                }
            ]
        }
    ],
    "has_more": false,
    "next": null
}
```

## Retrieve group organization role

**get** `/organization/groups/{group_id}/roles/{role_id}`

Retrieves an organization role assigned to a group.

### Path Parameters

- `group_id: string`

  The ID of the group to inspect.

- `role_id: string`

  The ID of the organization role to retrieve for the group.

### Returns

- `id: string`

  Identifier for the role.

- `assignment_sources: array of object { principal_id, principal_type }  or null`

  Principals from which the role assignment is inherited, when available.

  - `principal_id: string`

  - `principal_type: string`

- `created_at: integer or null`

  When the role was created.

  `format: unixtime`

- `created_by: string or null`

  Identifier of the actor who created the role.

- `created_by_user_obj: map[unknown] or null`

  User details for the actor that created the role, when available.

- `description: string or null`

  Description of the role.

- `metadata: map[unknown] or null`

  Arbitrary metadata stored on the role.

- `name: string`

  Name of the role.

- `permissions: array of string`

  Permissions associated with the role.

- `predefined_role: boolean`

  Whether the role is predefined by OpenAI.

- `resource_type: string`

  Resource type the role applies to.

- `updated_at: integer or null`

  When the role was last updated.

  `format: unixtime`

### Example

```http
curl https://api.openai.com/v1/organization/groups/group_01J1F8ABCDXYZ/roles/role_01J1F8ROLE01 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "role_01J1F8ROLE01",
    "name": "API Group Manager",
    "permissions": [
        "api.groups.read",
        "api.groups.write"
    ],
    "resource_type": "api.organization",
    "predefined_role": false,
    "description": "Allows managing organization groups",
    "created_at": 1711471533,
    "updated_at": 1711472599,
    "created_by": "user_abc123",
    "created_by_user_obj": null,
    "metadata": {},
    "assignment_sources": null
}
```

## Domain Types

### Role Create Response

- `RoleCreateResponse object { group, object, role }`

  Role assignment linking a group to a role.

  - `group: object { id, created_at, name, 2 more }`

    Summary information about a group returned in role assignment responses.

    - `id: string`

      Identifier for the group.

    - `created_at: integer`

      Unix timestamp (in seconds) when the group was created.

      `format: unixtime`

    - `name: string`

      Display name of the group.

    - `object: "group"`

      Always `group`.

      - `"group"`

    - `scim_managed: boolean`

      Whether the group is managed through SCIM.

  - `object: "group.role"`

    Always `group.role`.

    - `"group.role"`

  - `role: Role`

    Details about a role that can be assigned through the public Roles API.

    - `id: string`

      Identifier for the role.

    - `description: string or null`

      Optional description of the role.

    - `name: string`

      Unique name for the role.

    - `object: "role"`

      Always `role`.

      - `"role"`

    - `permissions: array of string`

      Permissions granted by the role.

    - `predefined_role: boolean`

      Whether the role is predefined and managed by OpenAI.

    - `resource_type: string`

      Resource type the role is bound to (for example `api.organization` or `api.project`).

### Role Delete Response

- `RoleDeleteResponse object { deleted, object }`

  Confirmation payload returned after unassigning a role.

  - `deleted: boolean`

    Whether the assignment was removed.

  - `object: string`

    Identifier for the deleted assignment, such as `group.role.deleted` or `user.role.deleted`.

### Role List Response

- `RoleListResponse object { id, assignment_sources, created_at, 9 more }`

  Detailed information about a role assignment entry returned when listing assignments.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

### Role Retrieve Response

- `RoleRetrieveResponse object { id, assignment_sources, created_at, 9 more }`

  Detailed information about a role assignment entry returned when listing assignments.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

# Users

## Add group user

**post** `/organization/groups/{group_id}/users`

Adds a user to a group.

### Path Parameters

- `group_id: string`

  The ID of the group to update.

### Body Parameters

Content type: `application/json`

- `user_id: string`

  Identifier of the user to add to the group.

### Returns

- `group_id: string`

  Identifier of the group the user was added to.

- `object: "group.user"`

  Always `group.user`.

  - `"group.user"`

- `user_id: string`

  Identifier of the user that was added.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/groups/group_01J1F8ABCDXYZ/users \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "user_id": "user_abc123"
  }'
```

#### Response example

```json
{
    "object": "group.user",
    "user_id": "user_abc123",
    "group_id": "group_01J1F8ABCDXYZ"
}
```

## Remove group user

**delete** `/organization/groups/{group_id}/users/{user_id}`

Removes a user from a group.

### Path Parameters

- `group_id: string`

  The ID of the group to update.

- `user_id: string`

  The ID of the user to remove from the group.

### Returns

- `deleted: boolean`

  Whether the group membership was removed.

- `object: "group.user.deleted"`

  Always `group.user.deleted`.

  - `"group.user.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/groups/group_01J1F8ABCDXYZ/users/user_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "group.user.deleted",
    "deleted": true
}
```

## List group users

**get** `/organization/groups/{group_id}/users`

Lists the users assigned to a group.

### Path Parameters

- `group_id: string`

  The ID of the group to inspect.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. Provide the ID of the last user from the previous list response to retrieve the next page.

- `limit: optional integer (default: 100)`

  A limit on the number of users to be returned. Limit can range between 0 and 1000, and the default is 100.

  `minimum: 0`, `maximum: 1000`

- `order: optional "asc" or "desc" (default: "desc")`

  Specifies the sort order of users in the list.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of OrganizationGroupUser`

  Users in the current page.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `email: string or null`

    The email address of the user.

  - `name: string`

    The name of the user.

- `has_more: boolean`

  Whether more users are available when paginating.

- `next: string or null`

  Cursor to fetch the next page of results, or `null` when no further users are available.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl "https://api.openai.com/v1/organization/groups/group_01J1F8ABCDXYZ/users?limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "id": "user_abc123",
            "name": "Ada Lovelace",
            "email": "ada@example.com"
        }
    ],
    "has_more": false,
    "next": null
}
```

## Retrieve group user

**get** `/organization/groups/{group_id}/users/{user_id}`

Retrieves a user in a group.

### Path Parameters

- `group_id: string`

  The ID of the group to inspect.

- `user_id: string`

  The ID of the user to retrieve from the group.

### Returns

- `id: string`

  Identifier for the user.

- `email: string or null`

  Email address of the user, or `null` for users without an email.

- `is_service_account: boolean or null`

  Whether the user is a service account.

- `name: string`

  Display name of the user.

- `picture: string or null`

  URL of the user's profile picture, if available.

- `user_type: "user" or "tenant_user"`

  The type of user.

  - `"user"`

  - `"tenant_user"`

### Example

```http
curl https://api.openai.com/v1/organization/groups/group_01J1F8ABCDXYZ/users/user_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "user_abc123",
    "name": "Ada Lovelace",
    "email": "ada@example.com",
    "picture": null,
    "is_service_account": false,
    "user_type": "user"
}
```

## Domain Types

### Organization Group User

- `OrganizationGroupUser object { id, email, name }`

  Represents an individual user returned when inspecting group membership.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `email: string or null`

    The email address of the user.

  - `name: string`

    The name of the user.

### User Create Response

- `UserCreateResponse object { group_id, object, user_id }`

  Confirmation payload returned after adding a user to a group.

  - `group_id: string`

    Identifier of the group the user was added to.

  - `object: "group.user"`

    Always `group.user`.

    - `"group.user"`

  - `user_id: string`

    Identifier of the user that was added.

### User Delete Response

- `UserDeleteResponse object { deleted, object }`

  Confirmation payload returned after removing a user from a group.

  - `deleted: boolean`

    Whether the group membership was removed.

  - `object: "group.user.deleted"`

    Always `group.user.deleted`.

    - `"group.user.deleted"`

### User Retrieve Response

- `UserRetrieveResponse object { id, email, is_service_account, 3 more }`

  Details about a user returned from an organization group membership lookup.

  - `id: string`

    Identifier for the user.

  - `email: string or null`

    Email address of the user, or `null` for users without an email.

  - `is_service_account: boolean or null`

    Whether the user is a service account.

  - `name: string`

    Display name of the user.

  - `picture: string or null`

    URL of the user's profile picture, if available.

  - `user_type: "user" or "tenant_user"`

    The type of user.

    - `"user"`

    - `"tenant_user"`

# Health

# Alert Rules

## Create a health alert rule

**post** `/organization/health/alert_rules`

Create an organization-owned health alert rule.

### Body Parameters

Content type: `application/json`

- `condition: ErrorRate { threshold, type, window_seconds, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { metric, type, consecutive_minutes, threshold }  or ServiceTierFallbackRate { threshold, type, source_tier }`

  - `ErrorRate object { threshold, type, window_seconds, 2 more }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "error_rate" (default: "error_rate")`

      - `"error_rate"`

    - `window_seconds: integer`

      Evaluation window in seconds. Must be 300, 900, or 1800 (5, 15, or 30 minutes).

      `minimum: 300`, `maximum: 1800`

    - `status_class: optional "all" or "4xx" or "5xx"`

      - `"all"`

      - `"4xx"`

      - `"5xx"`

    - `status_codes: optional array of number or null`

      `minItems: 1`, `maxItems: 100`

  - `PromptCacheHitRate object { threshold, type }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

      - `"prompt_cache_hit_rate"`

  - `RateLimitUtilization object { metric, type, consecutive_minutes, threshold }`

    - `metric: "rpm" or "tpm"`

      - `"rpm"`

      - `"tpm"`

    - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

      - `"rate_limit_utilization"`

    - `consecutive_minutes: optional integer or null`

      `minimum: 1`, `maximum: 60`

    - `threshold: optional number or null`

      `minimum: 0`, `maximum: 1`

  - `ServiceTierFallbackRate object { threshold, type, source_tier }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

      - `"service_tier_fallback_rate"`

    - `source_tier: optional "fast" or null`

      - `"fast"`

- `name: string`

  `minLength: 1`, `maxLength: 256`

- `enabled: optional boolean or null`

- `filters: optional object { models, observability_tags, project_ids, service_tiers }  or null`

  - `models: optional array of string or null`

    `maxItems: 64`

  - `observability_tags: optional array of string`

    `maxItems: 64`

  - `project_ids: optional array of string or null`

    `maxItems: 200`

  - `service_tiers: optional array of "default" or "priority" or "flex" or "scale" or null`

    `maxItems: 16`

    - `"default"`

    - `"priority"`

    - `"flex"`

    - `"scale"`

- `notifications: optional object { email, webhook }  or null`

  - `email: optional object { addresses, enabled, org_owners, project_owners }`

    - `addresses: optional array of string`

      `maxItems: 20`

    - `enabled: optional boolean`

    - `org_owners: optional boolean`

    - `project_owners: optional boolean`

  - `webhook: optional object { enabled }`

    - `enabled: optional boolean`

### Returns

- `HealthAlertRule object { id, condition, created_at, 8 more }`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/health/alert_rules \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Production API errors",
    "condition": {
      "type": "error_rate",
      "threshold": 0.05,
      "window_seconds": 300
    },
    "filters": {
      "project_ids": [
        "proj_example"
      ]
    },
    "notifications": {
      "email": {
        "enabled": true,
        "org_owners": true
      }
    }
  }'
```

#### Response example

```json
{
  "id": "alertrule_11111111111111111111111111111111",
  "object": "health.alert_rule",
  "organization_id": "org_example",
  "name": "Production API errors",
  "enabled": true,
  "condition": {
    "type": "error_rate",
    "threshold": 0.05,
    "window_seconds": 300,
    "status_class": "all",
    "status_codes": null
  },
  "filters": {
    "project_ids": [
      "proj_example"
    ],
    "models": [],
    "service_tiers": [],
    "observability_tags": []
  },
  "notifications": {
    "webhook": {
      "enabled": false
    },
    "email": {
      "enabled": true,
      "org_owners": true,
      "project_owners": false,
      "addresses": []
    }
  },
  "version": 1,
  "created_at": 1780000000,
  "updated_at": 1780000000
}
```

## Delete a health alert rule

**delete** `/organization/health/alert_rules/{alert_rule_id}`

Delete an organization-owned health alert rule using its current version.

### Path Parameters

- `alert_rule_id: string`

  `pattern: ^alertrule_[0-9a-f]{32}$`

### Query Parameters

- `expected_version: integer`

  `minimum: 1`

### Returns

- `DeletedHealthAlertRule object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "health.alert_rule.deleted" (default: "health.alert_rule.deleted")`

    - `"health.alert_rule.deleted"`

### Example

```http
curl -X DELETE 'https://api.openai.com/v1/organization/health/alert_rules/alertrule_11111111111111111111111111111111?expected_version=2' \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "id": "alertrule_11111111111111111111111111111111",
  "object": "health.alert_rule.deleted",
  "deleted": true
}
```

## List health alert rules

**get** `/organization/health/alert_rules`

List organization-owned health alert rules. Follow next even when a page has no data.

### Query Parameters

- `enabled: optional boolean`

- `limit: optional integer`

  `minimum: 1`, `maximum: 100`

- `page: optional string`

  `maxLength: 8192`

- `type: optional "error_rate" or "prompt_cache_hit_rate" or "rate_limit_utilization" or "service_tier_fallback_rate"`

  - `"error_rate"`

  - `"prompt_cache_hit_rate"`

  - `"rate_limit_utilization"`

  - `"service_tier_fallback_rate"`

### Returns

- `data: array of HealthAlertRule`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

- `has_more: boolean`

- `next: string or null`

- `object: "page" (default: "page")`

  - `"page"`

### Example

```http
curl 'https://api.openai.com/v1/organization/health/alert_rules?limit=20' \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "page",
  "data": [],
  "has_more": true,
  "next": "opaque_next_page_token"
}
```

## Retrieve a health alert rule

**get** `/organization/health/alert_rules/{alert_rule_id}`

Retrieve the current configuration of an organization-owned health alert rule.

### Path Parameters

- `alert_rule_id: string`

  `pattern: ^alertrule_[0-9a-f]{32}$`

### Returns

- `HealthAlertRule object { id, condition, created_at, 8 more }`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

### Example

```http
curl https://api.openai.com/v1/organization/health/alert_rules/alertrule_11111111111111111111111111111111 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "condition": {
    "status_class": "all",
    "status_codes": [
      0
    ],
    "threshold": 0,
    "type": "error_rate",
    "window_seconds": 0
  },
  "created_at": 0,
  "enabled": true,
  "filters": {
    "models": [
      "string"
    ],
    "observability_tags": [
      "string"
    ],
    "project_ids": [
      "string"
    ],
    "service_tiers": [
      "default"
    ]
  },
  "name": "name",
  "notifications": {
    "email": {
      "addresses": [
        "string"
      ],
      "enabled": true,
      "org_owners": true,
      "project_owners": true
    },
    "webhook": {
      "enabled": true
    }
  },
  "object": "health.alert_rule",
  "organization_id": "organization_id",
  "updated_at": 0,
  "version": 0
}
```

## Update a health alert rule

**post** `/organization/health/alert_rules/{alert_rule_id}`

Update an organization-owned health alert rule using its current version. Omitted fields are preserved.

### Path Parameters

- `alert_rule_id: string`

  `pattern: ^alertrule_[0-9a-f]{32}$`

### Body Parameters

Content type: `application/json`

- `expected_version: integer`

  `minimum: 1`

- `condition: optional ErrorRate { threshold, type, window_seconds, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { metric, type, consecutive_minutes, threshold }  or ServiceTierFallbackRate { threshold, type, source_tier }`

  Update settings for the current condition type. To change the type, create a new alert rule.

  - `ErrorRate object { threshold, type, window_seconds, 2 more }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "error_rate" (default: "error_rate")`

      - `"error_rate"`

    - `window_seconds: integer`

      Evaluation window in seconds. Must be 300, 900, or 1800 (5, 15, or 30 minutes).

      `minimum: 300`, `maximum: 1800`

    - `status_class: optional "all" or "4xx" or "5xx"`

      - `"all"`

      - `"4xx"`

      - `"5xx"`

    - `status_codes: optional array of number or null`

      `minItems: 1`, `maxItems: 100`

  - `PromptCacheHitRate object { threshold, type }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

      - `"prompt_cache_hit_rate"`

  - `RateLimitUtilization object { metric, type, consecutive_minutes, threshold }`

    - `metric: "rpm" or "tpm"`

      - `"rpm"`

      - `"tpm"`

    - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

      - `"rate_limit_utilization"`

    - `consecutive_minutes: optional integer or null`

      `minimum: 1`, `maximum: 60`

    - `threshold: optional number or null`

      `minimum: 0`, `maximum: 1`

  - `ServiceTierFallbackRate object { threshold, type, source_tier }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

      - `"service_tier_fallback_rate"`

    - `source_tier: optional "fast" or null`

      - `"fast"`

- `enabled: optional boolean`

- `filters: optional object { models, observability_tags, project_ids, service_tiers }`

  - `models: optional array of string or null`

    `maxItems: 64`

  - `observability_tags: optional array of string`

    `maxItems: 64`

  - `project_ids: optional array of string or null`

    `maxItems: 200`

  - `service_tiers: optional array of "default" or "priority" or "flex" or "scale" or null`

    `maxItems: 16`

    - `"default"`

    - `"priority"`

    - `"flex"`

    - `"scale"`

- `name: optional string`

  `minLength: 1`, `maxLength: 256`

- `notifications: optional object { email, webhook }`

  Partially update notification settings. Omitted channels and fields retain their current values. An empty object resets both channels to disabled.

  - `email: optional object { addresses, enabled, org_owners, project_owners }`

    - `addresses: optional array of string`

      `maxItems: 20`

    - `enabled: optional boolean`

    - `org_owners: optional boolean`

    - `project_owners: optional boolean`

  - `webhook: optional object { enabled }`

    - `enabled: optional boolean`

### Returns

- `HealthAlertRule object { id, condition, created_at, 8 more }`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/health/alert_rules/alertrule_11111111111111111111111111111111 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "expected_version": 1,
    "condition": {
      "type": "error_rate",
      "threshold": 0.03,
      "window_seconds": 300
    }
  }'
```

#### 200 — Example

```json
{
  "id": "id",
  "condition": {
    "status_class": "all",
    "status_codes": [
      0
    ],
    "threshold": 0,
    "type": "error_rate",
    "window_seconds": 0
  },
  "created_at": 0,
  "enabled": true,
  "filters": {
    "models": [
      "string"
    ],
    "observability_tags": [
      "string"
    ],
    "project_ids": [
      "string"
    ],
    "service_tiers": [
      "default"
    ]
  },
  "name": "name",
  "notifications": {
    "email": {
      "addresses": [
        "string"
      ],
      "enabled": true,
      "org_owners": true,
      "project_owners": true
    },
    "webhook": {
      "enabled": true
    }
  },
  "object": "health.alert_rule",
  "organization_id": "organization_id",
  "updated_at": 0,
  "version": 0
}
```

## Domain Types

### Deleted Health Alert Rule

- `DeletedHealthAlertRule object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "health.alert_rule.deleted" (default: "health.alert_rule.deleted")`

    - `"health.alert_rule.deleted"`

### Health Alert Rule

- `HealthAlertRule object { id, condition, created_at, 8 more }`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

# Alerts

## Retrieve a health alert

**get** `/organization/health/alerts/{alert_id}`

Retrieve an immutable trigger or recovery snapshot, retained for 30 days.

### Path Parameters

- `alert_id: string`

  The notification ID from the webhook's data.id.

### Returns

- `HealthAlert object { id, alert_rule_id, created_at, 7 more }`

  - `id: string`

  - `alert_rule_id: string`

  - `created_at: integer`

    Initial notification persistence, in Unix seconds.

  - `dimensions: object { model, project_id, service_tier, 2 more }`

    - `model: string or null`

    - `project_id: string or null`

    - `service_tier: string or null`

    - `http_status: optional integer`

      Independently evaluated 4xx or 5xx code. Omitted for legacy aggregate snapshots and other alert types.

    - `observability_tag: optional string`

  - `measurement: ErrorRate { error_count, request_count, threshold, 2 more }  or PromptCacheHitRate { cached_input_token_count, input_token_count, threshold, 2 more }  or RateLimitUtilization { consecutive_minutes, metric, rate_limit_scope, 3 more }  or ServiceTierFallbackRate { eligible_attempt_count, fallback_count, source_tier, 3 more }`

    - `ErrorRate object { error_count, request_count, threshold, 2 more }`

      - `error_count: integer`

        Requests with dimensions.http_status for per-status rules; all 5xx errors for legacy aggregate snapshots.

      - `request_count: integer`

        All matching requests, including successes and other HTTP statuses.

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `value: number`

    - `PromptCacheHitRate object { cached_input_token_count, input_token_count, threshold, 2 more }`

      - `cached_input_token_count: integer`

      - `input_token_count: integer`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

      - `value: number`

    - `RateLimitUtilization object { consecutive_minutes, metric, rate_limit_scope, 3 more }`

      - `consecutive_minutes: integer`

        Configured consecutive breaching minutes required to trigger.

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `rate_limit_scope: string`

        Enforced quota scope, which can be shared by multiple models.

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

      - `value: number`

        Peak utilization of the enforced bucket in the evaluated minute.

    - `ServiceTierFallbackRate object { eligible_attempt_count, fallback_count, source_tier, 3 more }`

      - `eligible_attempt_count: integer`

        Eligible routing attempts in the evaluated window.

      - `fallback_count: integer`

        Eligible attempts downgraded to standard due to capacity.

      - `source_tier: "fast"`

        Effective requested service tier.

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

      - `value: number`

        Fallback count divided by eligible attempt count.

  - `object: "health.alert" or "service_health.alert"`

    - `"health.alert"`

    - `"service_health.alert"`

  - `occurred_at: integer`

    Evaluated transition time, in Unix seconds.

  - `type: "triggered" or "resolved"`

    - `"triggered"`

    - `"resolved"`

  - `window: object { ended_at, started_at }`

    - `ended_at: integer`

      Exclusive window end, in Unix seconds.

    - `started_at: integer`

      Inclusive window start, in Unix seconds.

  - `group_by: optional array of string`

    Present only on legacy notifications.

### Example

```http
curl https://api.openai.com/v1/organization/health/alerts/alertnotif_11111111111111111111111111111111 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "alert_rule_id": "alert_rule_id",
  "created_at": 0,
  "dimensions": {
    "model": "model",
    "project_id": "project_id",
    "service_tier": "service_tier",
    "http_status": 0,
    "observability_tag": "observability_tag"
  },
  "measurement": {
    "error_count": 0,
    "request_count": 0,
    "threshold": 0,
    "type": "error_rate",
    "value": 0
  },
  "object": "health.alert",
  "occurred_at": 0,
  "type": "triggered",
  "window": {
    "ended_at": 0,
    "started_at": 0
  },
  "group_by": [
    "string"
  ]
}
```

## Domain Types

### Health Alert

- `HealthAlert object { id, alert_rule_id, created_at, 7 more }`

  - `id: string`

  - `alert_rule_id: string`

  - `created_at: integer`

    Initial notification persistence, in Unix seconds.

  - `dimensions: object { model, project_id, service_tier, 2 more }`

    - `model: string or null`

    - `project_id: string or null`

    - `service_tier: string or null`

    - `http_status: optional integer`

      Independently evaluated 4xx or 5xx code. Omitted for legacy aggregate snapshots and other alert types.

    - `observability_tag: optional string`

  - `measurement: ErrorRate { error_count, request_count, threshold, 2 more }  or PromptCacheHitRate { cached_input_token_count, input_token_count, threshold, 2 more }  or RateLimitUtilization { consecutive_minutes, metric, rate_limit_scope, 3 more }  or ServiceTierFallbackRate { eligible_attempt_count, fallback_count, source_tier, 3 more }`

    - `ErrorRate object { error_count, request_count, threshold, 2 more }`

      - `error_count: integer`

        Requests with dimensions.http_status for per-status rules; all 5xx errors for legacy aggregate snapshots.

      - `request_count: integer`

        All matching requests, including successes and other HTTP statuses.

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `value: number`

    - `PromptCacheHitRate object { cached_input_token_count, input_token_count, threshold, 2 more }`

      - `cached_input_token_count: integer`

      - `input_token_count: integer`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

      - `value: number`

    - `RateLimitUtilization object { consecutive_minutes, metric, rate_limit_scope, 3 more }`

      - `consecutive_minutes: integer`

        Configured consecutive breaching minutes required to trigger.

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `rate_limit_scope: string`

        Enforced quota scope, which can be shared by multiple models.

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

      - `value: number`

        Peak utilization of the enforced bucket in the evaluated minute.

    - `ServiceTierFallbackRate object { eligible_attempt_count, fallback_count, source_tier, 3 more }`

      - `eligible_attempt_count: integer`

        Eligible routing attempts in the evaluated window.

      - `fallback_count: integer`

        Eligible attempts downgraded to standard due to capacity.

      - `source_tier: "fast"`

        Effective requested service tier.

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

      - `value: number`

        Fallback count divided by eligible attempt count.

  - `object: "health.alert" or "service_health.alert"`

    - `"health.alert"`

    - `"service_health.alert"`

  - `occurred_at: integer`

    Evaluated transition time, in Unix seconds.

  - `type: "triggered" or "resolved"`

    - `"triggered"`

    - `"resolved"`

  - `window: object { ended_at, started_at }`

    - `ended_at: integer`

      Exclusive window end, in Unix seconds.

    - `started_at: integer`

      Inclusive window start, in Unix seconds.

  - `group_by: optional array of string`

    Present only on legacy notifications.

# Invites

## Create invite

**post** `/organization/invites`

Create an invite for a user to the organization. The invite must be accepted by the user before they have access to the organization.

Admin API keys currently cannot create invites with `role=owner`, even if the key has all permissions and was created by an organization owner. To invite an organization owner, use the [Members page](https://platform.openai.com/settings/organization/team) while signed in as an organization owner.

### Body Parameters

Content type: `application/json`

- `email: string`

  Send an email to this address

- `role: "reader" or "owner"`

  `owner` or `reader`

  - `"reader"`

  - `"owner"`

- `projects: optional array of object { id, role }`

  An array of projects to which membership is granted at the same time the org invite is accepted. If omitted, the user will be invited to the default project for compatibility with legacy behavior. If empty list is passed, the user will not be invited to any projects, including the default one.

  - `id: string`

    Project's public ID

  - `role: "member" or "owner"`

    Project membership role

    - `"member"`

    - `"owner"`

### Returns

- `Invite object { id, created_at, email, 6 more }`

  Represents an individual `invite` to the organization.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the invite was sent.

    `format: unixtime`

  - `email: string`

    The email address of the individual to whom the invite was sent

  - `object: "organization.invite"`

    The object type, which is always `organization.invite`

    - `"organization.invite"`

  - `projects: array of object { id, role }`

    The projects that were granted membership upon acceptance of the invite.

    - `id: string`

      Project's public ID

    - `role: "member" or "owner"`

      Project membership role

      - `"member"`

      - `"owner"`

  - `role: "owner" or "reader"`

    `owner` or `reader`

    - `"owner"`

    - `"reader"`

  - `status: "accepted" or "expired" or "pending"`

    `accepted`,`expired`, or `pending`

    - `"accepted"`

    - `"expired"`

    - `"pending"`

  - `accepted_at: optional integer or null`

    The Unix timestamp (in seconds) of when the invite was accepted.

    `format: unixtime`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) of when the invite expires.

    `format: unixtime`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/invites \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "email": "anotheruser@example.com",
      "role": "reader",
      "projects": [
        {
          "id": "project-xyz",
          "role": "member"
        },
        {
          "id": "project-abc",
          "role": "owner"
        }
      ]
  }'
```

#### Response example

```json
{
  "object": "organization.invite",
  "id": "invite-def",
  "email": "anotheruser@example.com",
  "role": "reader",
  "status": "pending",
  "created_at": 1711471533,
  "expires_at": 1711471533,
  "accepted_at": null,
  "projects": [
    {
      "id": "project-xyz",
      "role": "member"
    },
    {
      "id": "project-abc",
      "role": "owner"
    }
  ]
}
```

## Delete invite

**delete** `/organization/invites/{invite_id}`

Delete an invite. If the invite has already been accepted, it cannot be deleted.

### Path Parameters

- `invite_id: string`

  The ID of the invite to delete.

### Returns

- `id: string`

- `deleted: boolean`

- `object: "organization.invite.deleted"`

  The object type, which is always `organization.invite.deleted`

  - `"organization.invite.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/invites/invite-abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.invite.deleted",
    "id": "invite-abc",
    "deleted": true
}
```

## List invites

**get** `/organization/invites`

Returns a list of invites in the organization.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

### Returns

- `data: array of Invite`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the invite was sent.

    `format: unixtime`

  - `email: string`

    The email address of the individual to whom the invite was sent

  - `object: "organization.invite"`

    The object type, which is always `organization.invite`

    - `"organization.invite"`

  - `projects: array of object { id, role }`

    The projects that were granted membership upon acceptance of the invite.

    - `id: string`

      Project's public ID

    - `role: "member" or "owner"`

      Project membership role

      - `"member"`

      - `"owner"`

  - `role: "owner" or "reader"`

    `owner` or `reader`

    - `"owner"`

    - `"reader"`

  - `status: "accepted" or "expired" or "pending"`

    `accepted`,`expired`, or `pending`

    - `"accepted"`

    - `"expired"`

    - `"pending"`

  - `accepted_at: optional integer or null`

    The Unix timestamp (in seconds) of when the invite was accepted.

    `format: unixtime`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) of when the invite expires.

    `format: unixtime`

- `has_more: boolean`

  The `has_more` property is used for pagination to indicate there are additional results.

- `object: "list"`

  The object type, which is always `list`

  - `"list"`

- `first_id: optional string or null`

  The first `invite_id` in the retrieved `list`

- `last_id: optional string or null`

  The last `invite_id` in the retrieved `list`

### Example

```http
curl "https://api.openai.com/v1/organization/invites?after=invite-abc&limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
  "object": "list",
  "data": [
    {
      "object": "organization.invite",
      "id": "invite-abc",
      "email": "user@example.com",
      "role": "owner",
      "status": "accepted",
      "created_at": 1711471533,
      "expires_at": 1711471533,
      "accepted_at": 1711471533,
      "projects": []
    }
  ],
  "first_id": "invite-abc",
  "last_id": "invite-abc",
  "has_more": false
}
```

## Retrieve invite

**get** `/organization/invites/{invite_id}`

Retrieves an invite.

### Path Parameters

- `invite_id: string`

  The ID of the invite to retrieve.

### Returns

- `Invite object { id, created_at, email, 6 more }`

  Represents an individual `invite` to the organization.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the invite was sent.

    `format: unixtime`

  - `email: string`

    The email address of the individual to whom the invite was sent

  - `object: "organization.invite"`

    The object type, which is always `organization.invite`

    - `"organization.invite"`

  - `projects: array of object { id, role }`

    The projects that were granted membership upon acceptance of the invite.

    - `id: string`

      Project's public ID

    - `role: "member" or "owner"`

      Project membership role

      - `"member"`

      - `"owner"`

  - `role: "owner" or "reader"`

    `owner` or `reader`

    - `"owner"`

    - `"reader"`

  - `status: "accepted" or "expired" or "pending"`

    `accepted`,`expired`, or `pending`

    - `"accepted"`

    - `"expired"`

    - `"pending"`

  - `accepted_at: optional integer or null`

    The Unix timestamp (in seconds) of when the invite was accepted.

    `format: unixtime`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) of when the invite expires.

    `format: unixtime`

### Example

```http
curl https://api.openai.com/v1/organization/invites/invite-abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.invite",
    "id": "invite-abc",
    "email": "user@example.com",
    "role": "owner",
    "status": "accepted",
    "created_at": 1711471533,
    "expires_at": 1711471533,
    "accepted_at": 1711471533,
    "projects": []
}
```

## Domain Types

### Invite

- `Invite object { id, created_at, email, 6 more }`

  Represents an individual `invite` to the organization.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the invite was sent.

    `format: unixtime`

  - `email: string`

    The email address of the individual to whom the invite was sent

  - `object: "organization.invite"`

    The object type, which is always `organization.invite`

    - `"organization.invite"`

  - `projects: array of object { id, role }`

    The projects that were granted membership upon acceptance of the invite.

    - `id: string`

      Project's public ID

    - `role: "member" or "owner"`

      Project membership role

      - `"member"`

      - `"owner"`

  - `role: "owner" or "reader"`

    `owner` or `reader`

    - `"owner"`

    - `"reader"`

  - `status: "accepted" or "expired" or "pending"`

    `accepted`,`expired`, or `pending`

    - `"accepted"`

    - `"expired"`

    - `"pending"`

  - `accepted_at: optional integer or null`

    The Unix timestamp (in seconds) of when the invite was accepted.

    `format: unixtime`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) of when the invite expires.

    `format: unixtime`

### Invite Delete Response

- `InviteDeleteResponse object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.invite.deleted"`

    The object type, which is always `organization.invite.deleted`

    - `"organization.invite.deleted"`

# Projects

## Archive project

**post** `/organization/projects/{project_id}/archive`

Archives a project in the organization. Archived projects cannot be used or updated.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Returns

- `Project object { id, created_at, object, 6 more }`

  Represents an individual project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the project was created.

    `format: unixtime`

  - `object: "organization.project"`

    The object type, which is always `organization.project`

    - `"organization.project"`

  - `access_programs: optional object { cyber }`

    The project's saved access settings. For the default project and projects where the organization manages Daybreak access, `cyber` is read-only and returns `organization_managed`.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red" or "organization_managed"`

      Saved project Cyber access, or organization_managed when the organization manages access.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

      - `"organization_managed"`

  - `archived_at: optional integer or null`

    The Unix timestamp (in seconds) of when the project was archived or `null`.

    `format: unixtime`

  - `external_key_id: optional string or null`

    The external key associated with the project.

  - `name: optional string or null`

    The name of the project. This appears in reporting.

  - `residency: optional ProjectResidency`

    The residency configuration for the project.

    - `"GLOBAL"`

    - `"US_STORAGE_PROCESSING"`

    - `"EU_STORAGE_PROCESSING"`

    - `"JP_STORAGE"`

    - `"JP_STORAGE_PROCESSING"`

    - `"KR_STORAGE"`

    - `"CA_STORAGE"`

    - `"SG_STORAGE"`

    - `"IN_STORAGE"`

    - `"IN_STORAGE_PROCESSING"`

    - `"AU_STORAGE"`

    - `"AU_STORAGE_PROCESSING"`

    - `"GB_STORAGE"`

    - `"AE_STORAGE"`

    - `"AE_STORAGE_PROCESSING"`

  - `status: optional string or null`

    `active` or `archived`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/archive \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "proj_abc",
    "object": "organization.project",
    "name": "Project DEF",
    "created_at": 1711471533,
    "archived_at": 1711471533,
    "status": "archived"
}
```

## Create project

**post** `/organization/projects`

Create a new project in the organization. Projects can be created and archived, but cannot be deleted.

### Body Parameters

Content type: `application/json`

- `name: string`

  The friendly name of the project, this name appears in reports.

- `external_key_id: optional string or null`

  External key ID to associate with the project.

- `geography: optional string or null`

  Create the project with the specified data residency region. Your organization must have access to Data residency functionality in order to use. See [data residency controls](/api/docs/guides/your-data#data-residency-controls) to review the functionality and limitations of setting this field.
  Deprecated: use `residency` instead. Do not provide both `geography` and `residency`.

- `residency: optional ProjectResidency or null`

  Create the project with the specified residency configuration. Your organization must have access to the requested residency configuration in order to use it. See [data residency controls](/api/docs/guides/your-data#data-residency-controls) to review the functionality and limitations of setting this field.

  - `"GLOBAL"`

  - `"US_STORAGE_PROCESSING"`

  - `"EU_STORAGE_PROCESSING"`

  - `"JP_STORAGE"`

  - `"JP_STORAGE_PROCESSING"`

  - `"KR_STORAGE"`

  - `"CA_STORAGE"`

  - `"SG_STORAGE"`

  - `"IN_STORAGE"`

  - `"IN_STORAGE_PROCESSING"`

  - `"AU_STORAGE"`

  - `"AU_STORAGE_PROCESSING"`

  - `"GB_STORAGE"`

  - `"AE_STORAGE"`

  - `"AE_STORAGE_PROCESSING"`

### Returns

- `Project object { id, created_at, object, 6 more }`

  Represents an individual project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the project was created.

    `format: unixtime`

  - `object: "organization.project"`

    The object type, which is always `organization.project`

    - `"organization.project"`

  - `access_programs: optional object { cyber }`

    The project's saved access settings. For the default project and projects where the organization manages Daybreak access, `cyber` is read-only and returns `organization_managed`.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red" or "organization_managed"`

      Saved project Cyber access, or organization_managed when the organization manages access.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

      - `"organization_managed"`

  - `archived_at: optional integer or null`

    The Unix timestamp (in seconds) of when the project was archived or `null`.

    `format: unixtime`

  - `external_key_id: optional string or null`

    The external key associated with the project.

  - `name: optional string or null`

    The name of the project. This appears in reporting.

  - `residency: optional ProjectResidency`

    The residency configuration for the project.

    - `"GLOBAL"`

    - `"US_STORAGE_PROCESSING"`

    - `"EU_STORAGE_PROCESSING"`

    - `"JP_STORAGE"`

    - `"JP_STORAGE_PROCESSING"`

    - `"KR_STORAGE"`

    - `"CA_STORAGE"`

    - `"SG_STORAGE"`

    - `"IN_STORAGE"`

    - `"IN_STORAGE_PROCESSING"`

    - `"AU_STORAGE"`

    - `"AU_STORAGE_PROCESSING"`

    - `"GB_STORAGE"`

    - `"AE_STORAGE"`

    - `"AE_STORAGE_PROCESSING"`

  - `status: optional string or null`

    `active` or `archived`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "name": "Project ABC"
  }'
```

#### Response example

```json
{
    "id": "proj_abc",
    "object": "organization.project",
    "name": "Project ABC",
    "created_at": 1711471533,
    "archived_at": null,
    "status": "active"
}
```

## List projects

**get** `/organization/projects`

Returns a list of projects.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `include_archived: optional boolean (default: false)`

  If `true` returns all projects including those that have been `archived`. Archived projects are not included by default.

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

### Returns

- `data: array of Project`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the project was created.

    `format: unixtime`

  - `object: "organization.project"`

    The object type, which is always `organization.project`

    - `"organization.project"`

  - `access_programs: optional object { cyber }`

    The project's saved access settings. For the default project and projects where the organization manages Daybreak access, `cyber` is read-only and returns `organization_managed`.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red" or "organization_managed"`

      Saved project Cyber access, or organization_managed when the organization manages access.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

      - `"organization_managed"`

  - `archived_at: optional integer or null`

    The Unix timestamp (in seconds) of when the project was archived or `null`.

    `format: unixtime`

  - `external_key_id: optional string or null`

    The external key associated with the project.

  - `name: optional string or null`

    The name of the project. This appears in reporting.

  - `residency: optional ProjectResidency`

    The residency configuration for the project.

    - `"GLOBAL"`

    - `"US_STORAGE_PROCESSING"`

    - `"EU_STORAGE_PROCESSING"`

    - `"JP_STORAGE"`

    - `"JP_STORAGE_PROCESSING"`

    - `"KR_STORAGE"`

    - `"CA_STORAGE"`

    - `"SG_STORAGE"`

    - `"IN_STORAGE"`

    - `"IN_STORAGE_PROCESSING"`

    - `"AU_STORAGE"`

    - `"AU_STORAGE_PROCESSING"`

    - `"GB_STORAGE"`

    - `"AE_STORAGE"`

    - `"AE_STORAGE_PROCESSING"`

  - `status: optional string or null`

    `active` or `archived`

- `has_more: boolean`

- `object: "list"`

  - `"list"`

- `first_id: optional string or null`

- `last_id: optional string or null`

### Example

```http
curl "https://api.openai.com/v1/organization/projects?after=proj_abc&limit=20&include_archived=false" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "id": "proj_abc",
            "object": "organization.project",
            "name": "Project example",
            "created_at": 1711471533,
            "archived_at": null,
            "status": "active"
        }
    ],
    "first_id": "proj-abc",
    "last_id": "proj-xyz",
    "has_more": false
}
```

## Retrieve project

**get** `/organization/projects/{project_id}`

Retrieves a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Returns

- `Project object { id, created_at, object, 6 more }`

  Represents an individual project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the project was created.

    `format: unixtime`

  - `object: "organization.project"`

    The object type, which is always `organization.project`

    - `"organization.project"`

  - `access_programs: optional object { cyber }`

    The project's saved access settings. For the default project and projects where the organization manages Daybreak access, `cyber` is read-only and returns `organization_managed`.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red" or "organization_managed"`

      Saved project Cyber access, or organization_managed when the organization manages access.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

      - `"organization_managed"`

  - `archived_at: optional integer or null`

    The Unix timestamp (in seconds) of when the project was archived or `null`.

    `format: unixtime`

  - `external_key_id: optional string or null`

    The external key associated with the project.

  - `name: optional string or null`

    The name of the project. This appears in reporting.

  - `residency: optional ProjectResidency`

    The residency configuration for the project.

    - `"GLOBAL"`

    - `"US_STORAGE_PROCESSING"`

    - `"EU_STORAGE_PROCESSING"`

    - `"JP_STORAGE"`

    - `"JP_STORAGE_PROCESSING"`

    - `"KR_STORAGE"`

    - `"CA_STORAGE"`

    - `"SG_STORAGE"`

    - `"IN_STORAGE"`

    - `"IN_STORAGE_PROCESSING"`

    - `"AU_STORAGE"`

    - `"AU_STORAGE_PROCESSING"`

    - `"GB_STORAGE"`

    - `"AE_STORAGE"`

    - `"AE_STORAGE_PROCESSING"`

  - `status: optional string or null`

    `active` or `archived`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "proj_abc",
    "object": "organization.project",
    "name": "Project example",
    "created_at": 1711471533,
    "archived_at": null,
    "status": "active"
}
```

## Modify project

**post** `/organization/projects/{project_id}`

Modifies a project in the organization.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `access_programs: optional object { cyber }`

  Access settings for an existing project. Omit this field to keep the current settings. Send changes to `external_key_id` in a separate request.

  - `cyber: optional "standard" or "daybreak_blue"`

    Use `standard` or `daybreak_blue` to disable or enable Daybreak Blue. The API rejects `daybreak_red` and changes to Cyber access on Red projects. Log into the dashboard using SSO or phishing-resistant MFA to change Daybreak Red access.

    - `"standard"`

    - `"daybreak_blue"`

- `external_key_id: optional string or null`

  External key ID to associate with the project.

- `geography: optional string or null`

  Geography for the project.
  Deprecated: use `residency` when creating a project to configure data residency. This field is retained for backward compatibility.

- `name: optional string or null`

  The updated name of the project, this name appears in reports.

### Returns

- `Project object { id, created_at, object, 6 more }`

  Represents an individual project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the project was created.

    `format: unixtime`

  - `object: "organization.project"`

    The object type, which is always `organization.project`

    - `"organization.project"`

  - `access_programs: optional object { cyber }`

    The project's saved access settings. For the default project and projects where the organization manages Daybreak access, `cyber` is read-only and returns `organization_managed`.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red" or "organization_managed"`

      Saved project Cyber access, or organization_managed when the organization manages access.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

      - `"organization_managed"`

  - `archived_at: optional integer or null`

    The Unix timestamp (in seconds) of when the project was archived or `null`.

    `format: unixtime`

  - `external_key_id: optional string or null`

    The external key associated with the project.

  - `name: optional string or null`

    The name of the project. This appears in reporting.

  - `residency: optional ProjectResidency`

    The residency configuration for the project.

    - `"GLOBAL"`

    - `"US_STORAGE_PROCESSING"`

    - `"EU_STORAGE_PROCESSING"`

    - `"JP_STORAGE"`

    - `"JP_STORAGE_PROCESSING"`

    - `"KR_STORAGE"`

    - `"CA_STORAGE"`

    - `"SG_STORAGE"`

    - `"IN_STORAGE"`

    - `"IN_STORAGE_PROCESSING"`

    - `"AU_STORAGE"`

    - `"AU_STORAGE_PROCESSING"`

    - `"GB_STORAGE"`

    - `"AE_STORAGE"`

    - `"AE_STORAGE_PROCESSING"`

  - `status: optional string or null`

    `active` or `archived`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "name": "Project DEF"
  }'
```

#### 200 — Example

```json
{
  "id": "id",
  "created_at": 0,
  "object": "organization.project",
  "access_programs": {
    "cyber": "standard"
  },
  "archived_at": 0,
  "external_key_id": "external_key_id",
  "name": "name",
  "residency": "GLOBAL",
  "status": "status"
}
```

## Domain Types

### Project

- `Project object { id, created_at, object, 6 more }`

  Represents an individual project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the project was created.

    `format: unixtime`

  - `object: "organization.project"`

    The object type, which is always `organization.project`

    - `"organization.project"`

  - `access_programs: optional object { cyber }`

    The project's saved access settings. For the default project and projects where the organization manages Daybreak access, `cyber` is read-only and returns `organization_managed`.

    - `cyber: "standard" or "daybreak_blue" or "daybreak_red" or "organization_managed"`

      Saved project Cyber access, or organization_managed when the organization manages access.

      - `"standard"`

      - `"daybreak_blue"`

      - `"daybreak_red"`

      - `"organization_managed"`

  - `archived_at: optional integer or null`

    The Unix timestamp (in seconds) of when the project was archived or `null`.

    `format: unixtime`

  - `external_key_id: optional string or null`

    The external key associated with the project.

  - `name: optional string or null`

    The name of the project. This appears in reporting.

  - `residency: optional ProjectResidency`

    The residency configuration for the project.

    - `"GLOBAL"`

    - `"US_STORAGE_PROCESSING"`

    - `"EU_STORAGE_PROCESSING"`

    - `"JP_STORAGE"`

    - `"JP_STORAGE_PROCESSING"`

    - `"KR_STORAGE"`

    - `"CA_STORAGE"`

    - `"SG_STORAGE"`

    - `"IN_STORAGE"`

    - `"IN_STORAGE_PROCESSING"`

    - `"AU_STORAGE"`

    - `"AU_STORAGE_PROCESSING"`

    - `"GB_STORAGE"`

    - `"AE_STORAGE"`

    - `"AE_STORAGE_PROCESSING"`

  - `status: optional string or null`

    `active` or `archived`

### Project API Key Spend Limit

- `ProjectAPIKeySpendLimit object { currency, enforcement, interval, threshold_amount }`

  Represents a hard spend limit configured for a project API key.

  - `currency: "USD" (default: "USD")`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `"USD"`

  - `enforcement: object { status }`

    The current enforcement state of the hard spend limit.

    - `status: "inactive" or "enforcing"`

      The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

      - `"inactive"`

      - `"enforcing"`

  - `interval: "month" (default: "month")`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `"month"`

  - `threshold_amount: integer`

    The monthly hard spend limit amount, in USD cents.

### Project Residency

- `ProjectResidency = "GLOBAL" or "US_STORAGE_PROCESSING" or "EU_STORAGE_PROCESSING" or 12 more`

  - `"GLOBAL"`

  - `"US_STORAGE_PROCESSING"`

  - `"EU_STORAGE_PROCESSING"`

  - `"JP_STORAGE"`

  - `"JP_STORAGE_PROCESSING"`

  - `"KR_STORAGE"`

  - `"CA_STORAGE"`

  - `"SG_STORAGE"`

  - `"IN_STORAGE"`

  - `"IN_STORAGE_PROCESSING"`

  - `"AU_STORAGE"`

  - `"AU_STORAGE_PROCESSING"`

  - `"GB_STORAGE"`

  - `"AE_STORAGE"`

  - `"AE_STORAGE_PROCESSING"`

# API Key Expiry Policy

## Retrieve project API key expiry policy

**get** `/organization/projects/{project_id}/api_key_expiry_policy`

Retrieve the project's saved API key expiry limit and the effective limit. The shorter limit applies. If only one limit is set, it applies. When the limits are equal, `effective_max_expiry_seconds.source` is `project`. If `effective_max_expiry_seconds` is null, expiration is optional.

### Path Parameters

- `project_id: string`

  The ID of the project

### Returns

- `ProjectAPIKeyExpiryPolicy object { effective_max_expiry_seconds, max_expiry_seconds, object }`

  - `effective_max_expiry_seconds: object { source, value }  or null`

    The shortest configured limit and its source. Null when expiration is optional.

    - `source: "organization" or "project"`

      The scope that sets the effective limit. If the limits are equal, the source is `project`.

      - `"organization"`

      - `"project"`

    - `value: integer`

      A key must expire within this many seconds of creation or its latest expiration update. Changing the limit leaves existing expiration dates unchanged.

      `minimum: 1`

  - `max_expiry_seconds: integer or null`

    The project's saved limit in seconds, even if the organization sets a shorter limit. This value is null if the project has no limit or expiry policies are disabled.

    `minimum: 1`

  - `object: "project.api_key_expiry_policy" (default: "project.api_key_expiry_policy")`

    - `"project.api_key_expiry_policy"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/api_key_expiry_policy \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "project.api_key_expiry_policy",
  "max_expiry_seconds": 864000,
  "effective_max_expiry_seconds": {
    "value": 604800,
    "source": "organization"
  }
}
```

## Domain Types

### Project API Key Expiry Policy

- `ProjectAPIKeyExpiryPolicy object { effective_max_expiry_seconds, max_expiry_seconds, object }`

  - `effective_max_expiry_seconds: object { source, value }  or null`

    The shortest configured limit and its source. Null when expiration is optional.

    - `source: "organization" or "project"`

      The scope that sets the effective limit. If the limits are equal, the source is `project`.

      - `"organization"`

      - `"project"`

    - `value: integer`

      A key must expire within this many seconds of creation or its latest expiration update. Changing the limit leaves existing expiration dates unchanged.

      `minimum: 1`

  - `max_expiry_seconds: integer or null`

    The project's saved limit in seconds, even if the organization sets a shorter limit. This value is null if the project has no limit or expiry policies are disabled.

    `minimum: 1`

  - `object: "project.api_key_expiry_policy" (default: "project.api_key_expiry_policy")`

    - `"project.api_key_expiry_policy"`

# API Keys

## Delete project API key

**delete** `/organization/projects/{project_id}/api_keys/{api_key_id}`

Deletes an API key from the project, including keys owned by service accounts.

Requires permission to write project API keys. Deleting a service-account key
does not delete the service account or its other keys.

Returns confirmation of the key deletion.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `api_key_id: string`

  The ID of the API key.

### Returns

- `id: string`

- `deleted: boolean`

- `object: "organization.project.api_key.deleted"`

  - `"organization.project.api_key.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc/api_keys/key_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.api_key.deleted",
    "id": "key_abc",
    "deleted": true
}
```

## List project API keys

**get** `/organization/projects/{project_id}/api_keys`

Returns a list of API keys in the project. Use `status` to list active,
inactive, or all retained keys. Inactive keys include expired, disabled,
and revoked keys. Omitting `status` preserves the existing results and
ordering, which can include expired keys.

Status-filtered lists may take time to reflect changes, including revocations.
Keep filters unchanged between pages; each page is a separate read. To check
a known key's current retained metadata, use the retrieve endpoint with
`include_disabled=true`. Keys whose owner or redacted value is no longer
retained are omitted.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

- `owner_project_access: optional "active" or "inactive" or "any"`

  Filter API keys by whether the owner currently has effective access to the project. Use `active` for owners with access, `inactive` for owners without access, or `any` to include retained keys whose owners have lost access. This filter is independent of the key's `status`. If omitted, the endpoint applies its existing membership-based visibility rules.

  - `"active"`

  - `"inactive"`

  - `"any"`

- `status: optional "active" or "inactive" or "all"`

  Filter by the credential's status, independently of its owner's project access. Use `active` for enabled, unexpired keys, `inactive` for expired, disabled, or revoked keys, or `all` for both. If omitted, existing results and ordering are preserved, which can include expired keys.

  - `"active"`

  - `"inactive"`

  - `"all"`

### Returns

- `data: array of ProjectAPIKey`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the API key was created

    `format: unixtime`

  - `last_used_at: integer or null`

    The Unix timestamp (in seconds) of when the API key was last used.

    `format: unixtime`

  - `name: string`

    The name of the API key

  - `object: "organization.project.api_key"`

    The object type, which is always `organization.project.api_key`

    - `"organization.project.api_key"`

  - `owner: object { service_account, type, user }`

    - `service_account: optional object { id, created_at, name, role }`

      The service account that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the service account was created.

        `format: unixtime`

      - `name: string`

        The name of the service account.

      - `role: string`

        The service account's project role.

    - `type: optional "user" or "service_account"`

      `user` or `service_account`

      - `"user"`

      - `"service_account"`

    - `user: optional object { id, created_at, email, 2 more }`

      The user that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the user was created.

        `format: unixtime`

      - `email: string`

        The email address of the user.

      - `name: string`

        The name of the user.

      - `role: string`

        The user's project role.

  - `owner_project_access: "active" or "inactive"`

    Whether the API key's owner currently has effective access to the project.

    - `"active"`

    - `"inactive"`

  - `redacted_value: string`

    The redacted value of the API key

  - `status: "active" or "inactive"`

    - `"active"`

    - `"inactive"`

  - `deleted_at: optional integer or null`

    The Unix timestamp (in seconds) when the key was revoked, or null if unavailable.

    `format: unixtime`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

    `format: unixtime`

  - `spend_limit: optional ProjectAPIKeySpendLimit or null`

    Represents a hard spend limit configured for a project API key.

    - `currency: "USD" (default: "USD")`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

    - `enforcement: object { status }`

      The current enforcement state of the hard spend limit.

      - `status: "inactive" or "enforcing"`

        The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

        - `"inactive"`

        - `"enforcing"`

    - `interval: "month" (default: "month")`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

    - `threshold_amount: integer`

      The monthly hard spend limit amount, in USD cents.

- `has_more: boolean`

- `object: "list"`

  - `"list"`

- `first_id: optional string or null`

- `last_id: optional string or null`

### Example

```http
curl https://api.openai.com/v1/organization/projects/$PROJECT_ID/api_keys \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "created_at": 0,
      "last_used_at": 0,
      "name": "name",
      "object": "organization.project.api_key",
      "owner": {
        "service_account": {
          "id": "id",
          "created_at": 0,
          "name": "name",
          "role": "role"
        },
        "type": "user",
        "user": {
          "id": "id",
          "created_at": 0,
          "email": "email",
          "name": "name",
          "role": "role"
        }
      },
      "owner_project_access": "active",
      "redacted_value": "redacted_value",
      "status": "active",
      "deleted_at": 0,
      "expires_at": 0,
      "spend_limit": {
        "currency": "USD",
        "enforcement": {
          "status": "inactive"
        },
        "interval": "month",
        "threshold_amount": 0
      }
    }
  ],
  "has_more": true,
  "object": "list",
  "first_id": "first_id",
  "last_id": "last_id"
}
```

### List inactive keys

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/api_keys?status=inactive&limit=20&owner_project_access=any" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "organization.project.api_key",
            "redacted_value": "sk-abc...def",
            "name": "Revoked API Key",
            "created_at": 1711471533,
            "status": "inactive",
            "deleted_at": 1711557933,
            "expires_at": null,
            "last_used_at": 1711471534,
            "id": "key_revoked",
            "owner_project_access": "active",
            "owner": {
                "type": "user",
                "user": {
                    "id": "user_abc",
                    "name": "First Last",
                    "email": "user@example.com",
                    "role": "owner",
                    "created_at": 1711471533
                }
            }
        }
    ],
    "first_id": "key_revoked",
    "last_id": "key_revoked",
    "has_more": false
}
```

### List project keys

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/api_keys?limit=20&owner_project_access=any" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "organization.project.api_key",
            "redacted_value": "sk-abc...def",
            "name": "My API Key",
            "created_at": 1711471533,
            "status": "active",
            "deleted_at": null,
            "expires_at": null,
            "last_used_at": 1711471534,
            "id": "key_abc",
            "owner_project_access": "active",
            "owner": {
                "type": "user",
                "user": {
                    "id": "user_abc",
                    "name": "First Last",
                    "email": "user@example.com",
                    "role": "owner",
                    "created_at": 1711471533
                }
            }
        }
    ],
    "first_id": "key_abc",
    "last_id": "key_abc",
    "has_more": false
}
```

## Retrieve project API key

**get** `/organization/projects/{project_id}/api_keys/{api_key_id}`

Retrieves an API key's current retained metadata in the project.

Set `include_disabled=true` to retrieve disabled or revoked keys, or active
keys whose owners have lost project access. Revoked keys return
`status: "inactive"`. Without this option, existing not-found responses are
preserved. Keys whose owner or redacted value is no longer retained return
`404` even when `include_disabled=true`.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `api_key_id: string`

  The ID of the API key.

### Query Parameters

- `include_disabled: optional boolean (default: false)`

  Allow retrieval of disabled or revoked keys with retained owner and redacted metadata. Also returns active keys whose owners have lost project access; their `owner_project_access` is `inactive`. Defaults to `false`, preserving existing not-found responses.

### Returns

- `ProjectAPIKey object { id, created_at, last_used_at, 9 more }`

  Represents an individual API key in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the API key was created

    `format: unixtime`

  - `last_used_at: integer or null`

    The Unix timestamp (in seconds) of when the API key was last used.

    `format: unixtime`

  - `name: string`

    The name of the API key

  - `object: "organization.project.api_key"`

    The object type, which is always `organization.project.api_key`

    - `"organization.project.api_key"`

  - `owner: object { service_account, type, user }`

    - `service_account: optional object { id, created_at, name, role }`

      The service account that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the service account was created.

        `format: unixtime`

      - `name: string`

        The name of the service account.

      - `role: string`

        The service account's project role.

    - `type: optional "user" or "service_account"`

      `user` or `service_account`

      - `"user"`

      - `"service_account"`

    - `user: optional object { id, created_at, email, 2 more }`

      The user that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the user was created.

        `format: unixtime`

      - `email: string`

        The email address of the user.

      - `name: string`

        The name of the user.

      - `role: string`

        The user's project role.

  - `owner_project_access: "active" or "inactive"`

    Whether the API key's owner currently has effective access to the project.

    - `"active"`

    - `"inactive"`

  - `redacted_value: string`

    The redacted value of the API key

  - `status: "active" or "inactive"`

    - `"active"`

    - `"inactive"`

  - `deleted_at: optional integer or null`

    The Unix timestamp (in seconds) when the key was revoked, or null if unavailable.

    `format: unixtime`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

    `format: unixtime`

  - `spend_limit: optional ProjectAPIKeySpendLimit or null`

    Represents a hard spend limit configured for a project API key.

    - `currency: "USD" (default: "USD")`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

    - `enforcement: object { status }`

      The current enforcement state of the hard spend limit.

      - `status: "inactive" or "enforcing"`

        The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

        - `"inactive"`

        - `"enforcing"`

    - `interval: "month" (default: "month")`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

    - `threshold_amount: integer`

      The monthly hard spend limit amount, in USD cents.

### Example

```http
curl https://api.openai.com/v1/organization/projects/$PROJECT_ID/api_keys/$API_KEY_ID \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "created_at": 0,
  "last_used_at": 0,
  "name": "name",
  "object": "organization.project.api_key",
  "owner": {
    "service_account": {
      "id": "id",
      "created_at": 0,
      "name": "name",
      "role": "role"
    },
    "type": "user",
    "user": {
      "id": "id",
      "created_at": 0,
      "email": "email",
      "name": "name",
      "role": "role"
    }
  },
  "owner_project_access": "active",
  "redacted_value": "redacted_value",
  "status": "active",
  "deleted_at": 0,
  "expires_at": 0,
  "spend_limit": {
    "currency": "USD",
    "enforcement": {
      "status": "inactive"
    },
    "interval": "month",
    "threshold_amount": 0
  }
}
```

### Retrieve a key

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/api_keys/key_abc" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.api_key",
    "redacted_value": "sk-abc...def",
    "name": "My API Key",
    "created_at": 1711471533,
    "status": "active",
    "deleted_at": null,
    "expires_at": null,
    "last_used_at": 1711471534,
    "id": "key_abc",
    "owner_project_access": "active",
    "owner": {
        "type": "user",
        "user": {
            "id": "user_abc",
            "name": "First Last",
            "email": "user@example.com",
            "role": "owner",
            "created_at": 1711471533
        }
    }
}
```

### Retrieve a revoked key

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/api_keys/key_revoked?include_disabled=true" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.api_key",
    "redacted_value": "sk-abc...def",
    "name": "Revoked API Key",
    "created_at": 1711471533,
    "status": "inactive",
    "deleted_at": 1711557933,
    "expires_at": null,
    "last_used_at": 1711471534,
    "id": "key_revoked",
    "owner_project_access": "active",
    "owner": {
        "type": "user",
        "user": {
            "id": "user_abc",
            "name": "First Last",
            "email": "user@example.com",
            "role": "owner",
            "created_at": 1711471533
        }
    }
}
```

## Update project API key

**post** `/organization/projects/{project_id}/api_keys/{api_key_id}`

Updates the scopes, expiration, or monthly hard spend limit of an existing
project API key, including keys owned by service accounts. Requires
permission to write project API keys.

Provide at least one of `scopes`, `expires_in_seconds`, or `spend_limit`.
Omitted fields stay unchanged. Set `spend_limit` to `null` to remove the limit.

`scopes` replaces the key's scope restrictions using the same scope identifiers
as the dashboard. An empty array means All permissions, subject to the owner's
effective access; it does not mean no access. Use `["api.all.read"]` for read-only
access or specific scopes such as `["api.files.read"]` for restricted access.
This does not change user or service-account roles or grant admin permissions.
Scope changes follow the same authentication-cache propagation as dashboard edits.

Provide `expires_in_seconds` to set the expiration relative to this request.
The value must satisfy the organization's and project's expiry policies.
Expired keys cannot be updated. Retrying resets the expiration relative to
the new request. The response contains only the redacted key, not its secret.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `api_key_id: string`

  The ID of the API key.

### Body Parameters

Content type: `application/json`

- `expires_in_seconds: optional integer`

  Number of seconds from this request until the API key expires. Must comply with the organization and project expiry policies. Expired keys cannot be updated. Retrying resets the expiry relative to the new request. Omit to keep the current expiration.

  `minimum: 1`, `maximum: 31536000`

- `scopes: optional array of string`

  Replace the API key scope restrictions. Omit to leave scopes unchanged. An empty array removes key restrictions (All permissions), subject to the owner's effective permissions. Use ["api.all.read"] for read-only access. Scopes do not change the owner's roles or grant administrative permissions.

- `spend_limit: optional object { currency, interval, threshold_amount }  or null`

  The monthly hard spend limit for this API key. Set to `null` to remove the limit.

  - `currency: "USD" (default: "USD")`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `"USD"`

  - `interval: "month" (default: "month")`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `"month"`

  - `threshold_amount: integer`

    The monthly hard spend limit amount, in USD cents.

    `minimum: 1`

### Returns

- `ProjectAPIKey object { id, created_at, last_used_at, 9 more }`

  Represents an individual API key in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the API key was created

    `format: unixtime`

  - `last_used_at: integer or null`

    The Unix timestamp (in seconds) of when the API key was last used.

    `format: unixtime`

  - `name: string`

    The name of the API key

  - `object: "organization.project.api_key"`

    The object type, which is always `organization.project.api_key`

    - `"organization.project.api_key"`

  - `owner: object { service_account, type, user }`

    - `service_account: optional object { id, created_at, name, role }`

      The service account that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the service account was created.

        `format: unixtime`

      - `name: string`

        The name of the service account.

      - `role: string`

        The service account's project role.

    - `type: optional "user" or "service_account"`

      `user` or `service_account`

      - `"user"`

      - `"service_account"`

    - `user: optional object { id, created_at, email, 2 more }`

      The user that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the user was created.

        `format: unixtime`

      - `email: string`

        The email address of the user.

      - `name: string`

        The name of the user.

      - `role: string`

        The user's project role.

  - `owner_project_access: "active" or "inactive"`

    Whether the API key's owner currently has effective access to the project.

    - `"active"`

    - `"inactive"`

  - `redacted_value: string`

    The redacted value of the API key

  - `status: "active" or "inactive"`

    - `"active"`

    - `"inactive"`

  - `deleted_at: optional integer or null`

    The Unix timestamp (in seconds) when the key was revoked, or null if unavailable.

    `format: unixtime`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

    `format: unixtime`

  - `spend_limit: optional ProjectAPIKeySpendLimit or null`

    Represents a hard spend limit configured for a project API key.

    - `currency: "USD" (default: "USD")`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

    - `enforcement: object { status }`

      The current enforcement state of the hard spend limit.

      - `status: "inactive" or "enforcing"`

        The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

        - `"inactive"`

        - `"enforcing"`

    - `interval: "month" (default: "month")`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

    - `threshold_amount: integer`

      The monthly hard spend limit amount, in USD cents.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/api_keys/key_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"scopes": ["api.all.read"], "expires_in_seconds": 86400}'
```

#### Response example

```json
{
    "object": "organization.project.api_key",
    "redacted_value": "sk-abc...def",
    "name": "My API Key",
    "created_at": 1711471533,
    "status": "active",
    "deleted_at": null,
    "expires_at": 1711557933,
    "last_used_at": null,
    "id": "key_abc",
    "owner_project_access": "active",
    "owner": {
        "type": "service_account",
        "service_account": {
            "id": "svc_acct_abc",
            "name": "My Service Account",
            "role": "member",
            "created_at": 1711471533
        }
    }
}
```

## Domain Types

### API Key Delete Response

- `APIKeyDeleteResponse object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.project.api_key.deleted"`

    - `"organization.project.api_key.deleted"`

### Project API Key

- `ProjectAPIKey object { id, created_at, last_used_at, 9 more }`

  Represents an individual API key in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the API key was created

    `format: unixtime`

  - `last_used_at: integer or null`

    The Unix timestamp (in seconds) of when the API key was last used.

    `format: unixtime`

  - `name: string`

    The name of the API key

  - `object: "organization.project.api_key"`

    The object type, which is always `organization.project.api_key`

    - `"organization.project.api_key"`

  - `owner: object { service_account, type, user }`

    - `service_account: optional object { id, created_at, name, role }`

      The service account that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the service account was created.

        `format: unixtime`

      - `name: string`

        The name of the service account.

      - `role: string`

        The service account's project role.

    - `type: optional "user" or "service_account"`

      `user` or `service_account`

      - `"user"`

      - `"service_account"`

    - `user: optional object { id, created_at, email, 2 more }`

      The user that owns a project API key.

      - `id: string`

        The identifier, which can be referenced in API endpoints

      - `created_at: integer`

        The Unix timestamp (in seconds) of when the user was created.

        `format: unixtime`

      - `email: string`

        The email address of the user.

      - `name: string`

        The name of the user.

      - `role: string`

        The user's project role.

  - `owner_project_access: "active" or "inactive"`

    Whether the API key's owner currently has effective access to the project.

    - `"active"`

    - `"inactive"`

  - `redacted_value: string`

    The redacted value of the API key

  - `status: "active" or "inactive"`

    - `"active"`

    - `"inactive"`

  - `deleted_at: optional integer or null`

    The Unix timestamp (in seconds) when the key was revoked, or null if unavailable.

    `format: unixtime`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

    `format: unixtime`

  - `spend_limit: optional ProjectAPIKeySpendLimit or null`

    Represents a hard spend limit configured for a project API key.

    - `currency: "USD" (default: "USD")`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

    - `enforcement: object { status }`

      The current enforcement state of the hard spend limit.

      - `status: "inactive" or "enforcing"`

        The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

        - `"inactive"`

        - `"enforcing"`

    - `interval: "month" (default: "month")`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

    - `threshold_amount: integer`

      The monthly hard spend limit amount, in USD cents.

# Certificates

## Activate certificates for project

**post** `/organization/projects/{project_id}/certificates/activate`

Activate certificates at the project level.

You can atomically and idempotently activate up to 10 certificates at a time.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `certificate_ids: array of string`

  `minItems: 1`, `maxItems: 10`

### Returns

- `data: array of object { id, active, certificate_details, 3 more }`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the project level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.project.certificate"`

    The object type, which is always `organization.project.certificate`.

    - `"organization.project.certificate"`

- `object: "organization.project.certificate.activation"`

  The project certificate activation result type.

  - `"organization.project.certificate.activation"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/certificates/activate \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json" \
-d '{
  "certificate_ids": ["cert_abc", "cert_def"]
}'
```

#### Response example

```json
{
  "object": "organization.project.certificate.activation",
  "data": [
    {
      "object": "organization.project.certificate",
      "id": "cert_abc",
      "name": "My Example Certificate",
      "active": true,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    },
    {
      "object": "organization.project.certificate",
      "id": "cert_def",
      "name": "My Example Certificate 2",
      "active": true,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    }
  ]
}
```

## Deactivate certificates for project

**post** `/organization/projects/{project_id}/certificates/deactivate`

Deactivate certificates at the project level. You can atomically and
idempotently deactivate up to 10 certificates at a time.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `certificate_ids: array of string`

  `minItems: 1`, `maxItems: 10`

### Returns

- `data: array of object { id, active, certificate_details, 3 more }`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the project level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.project.certificate"`

    The object type, which is always `organization.project.certificate`.

    - `"organization.project.certificate"`

- `object: "organization.project.certificate.deactivation"`

  The project certificate deactivation result type.

  - `"organization.project.certificate.deactivation"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/certificates/deactivate \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json" \
-d '{
  "certificate_ids": ["cert_abc", "cert_def"]
}'
```

#### Response example

```json
{
  "object": "organization.project.certificate.deactivation",
  "data": [
    {
      "object": "organization.project.certificate",
      "id": "cert_abc",
      "name": "My Example Certificate",
      "active": false,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    },
    {
      "object": "organization.project.certificate",
      "id": "cert_def",
      "name": "My Example Certificate 2",
      "active": false,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    }
  ]
}
```

## List project certificates

**get** `/organization/projects/{project_id}/certificates`

List certificates for this project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

- `order: optional "asc" or "desc" (default: "desc")`

  Sort order by the `created_at` timestamp of the objects. `asc` for ascending order and `desc` for descending order.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of object { id, active, certificate_details, 3 more }`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the project level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.project.certificate"`

    The object type, which is always `organization.project.certificate`.

    - `"organization.project.certificate"`

- `first_id: string or null`

- `has_more: boolean`

- `last_id: string or null`

- `object: "list"`

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/certificates \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "list",
  "data": [
    {
      "object": "organization.project.certificate",
      "id": "cert_abc",
      "name": "My Example Certificate",
      "active": true,
      "created_at": 1234567,
      "certificate_details": {
        "valid_at": 12345667,
        "expires_at": 12345678
      }
    }
  ],
  "first_id": "cert_abc",
  "last_id": "cert_abc",
  "has_more": false
}
```

## Domain Types

### Certificate Activate Response

- `CertificateActivateResponse object { id, active, certificate_details, 3 more }`

  Represents an individual certificate configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the project level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.project.certificate"`

    The object type, which is always `organization.project.certificate`.

    - `"organization.project.certificate"`

### Certificate Deactivate Response

- `CertificateDeactivateResponse object { id, active, certificate_details, 3 more }`

  Represents an individual certificate configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the project level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.project.certificate"`

    The object type, which is always `organization.project.certificate`.

    - `"organization.project.certificate"`

### Certificate List Response

- `CertificateListResponse object { id, active, certificate_details, 3 more }`

  Represents an individual certificate configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `active: boolean`

    Whether the certificate is currently active at the project level.

  - `certificate_details: object { expires_at, valid_at }`

    - `expires_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate expires.

      `format: unixtime`

    - `valid_at: optional integer`

      The Unix timestamp (in seconds) of when the certificate becomes valid.

      `format: unixtime`

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the certificate was uploaded.

    `format: unixtime`

  - `name: string or null`

    The name of the certificate.

  - `object: "organization.project.certificate"`

    The object type, which is always `organization.project.certificate`.

    - `"organization.project.certificate"`

# Data Retention

## Retrieve project data retention

**get** `/organization/projects/{project_id}/data_retention`

Retrieves project data retention controls.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

### Returns

- `ProjectDataRetention object { object, type }`

  Represents a project's data retention control setting.

  - `object: "project.data_retention"`

    The object type, which is always `project.data_retention`.

    - `"project.data_retention"`

  - `type: "organization_default" or "none" or "zero_data_retention" or 3 more`

    The configured project data retention type.

    - `"organization_default"`

    - `"none"`

    - `"zero_data_retention"`

    - `"modified_abuse_monitoring"`

    - `"enhanced_zero_data_retention"`

    - `"enhanced_modified_abuse_monitoring"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/data_retention \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.data_retention",
    "type": "organization_default"
}
```

## Update project data retention

**post** `/organization/projects/{project_id}/data_retention`

Updates project data retention controls.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

### Body Parameters

Content type: `application/json`

- `retention_type: "organization_default" or "none" or "zero_data_retention" or 3 more`

  The desired project data retention type.

  - `"organization_default"`

  - `"none"`

  - `"zero_data_retention"`

  - `"modified_abuse_monitoring"`

  - `"enhanced_zero_data_retention"`

  - `"enhanced_modified_abuse_monitoring"`

### Returns

- `ProjectDataRetention object { object, type }`

  Represents a project's data retention control setting.

  - `object: "project.data_retention"`

    The object type, which is always `project.data_retention`.

    - `"project.data_retention"`

  - `type: "organization_default" or "none" or "zero_data_retention" or 3 more`

    The configured project data retention type.

    - `"organization_default"`

    - `"none"`

    - `"zero_data_retention"`

    - `"modified_abuse_monitoring"`

    - `"enhanced_zero_data_retention"`

    - `"enhanced_modified_abuse_monitoring"`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/data_retention \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "retention_type": "modified_abuse_monitoring"
  }'
```

#### Response example

```json
{
    "object": "project.data_retention",
    "type": "modified_abuse_monitoring"
}
```

## Domain Types

### Project Data Retention

- `ProjectDataRetention object { object, type }`

  Represents a project's data retention control setting.

  - `object: "project.data_retention"`

    The object type, which is always `project.data_retention`.

    - `"project.data_retention"`

  - `type: "organization_default" or "none" or "zero_data_retention" or 3 more`

    The configured project data retention type.

    - `"organization_default"`

    - `"none"`

    - `"zero_data_retention"`

    - `"modified_abuse_monitoring"`

    - `"enhanced_zero_data_retention"`

    - `"enhanced_modified_abuse_monitoring"`

# Groups

## Add project group

**post** `/organization/projects/{project_id}/groups`

Grants a group access to a project.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

### Body Parameters

Content type: `application/json`

- `group_id: string`

  Identifier of the group to add to the project.

- `role: string`

  Identifier of the project role to grant to the group.

### Returns

- `ProjectGroup object { created_at, group_id, group_name, 3 more }`

  Details about a group's membership in a project.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was granted project access.

    `format: unixtime`

  - `group_id: string`

    Identifier of the group that has access to the project.

  - `group_name: string`

    Display name of the group.

  - `group_type: "group" or "tenant_group"`

    The type of the group.

    - `"group"`

    - `"tenant_group"`

  - `object: "project.group"`

    Always `project.group`.

    - `"project.group"`

  - `project_id: string`

    Identifier of the project.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc123/groups \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "group_id": "group_01J1F8ABCDXYZ",
      "role": "role_01J1F8PROJ"
  }'
```

#### Response example

```json
{
    "object": "project.group",
    "project_id": "proj_abc123",
    "group_id": "group_01J1F8ABCDXYZ",
    "group_name": "Support Team",
    "group_type": "group",
    "created_at": 1711471533
}
```

## Remove project group

**delete** `/organization/projects/{project_id}/groups/{group_id}`

Revokes a group's access to a project.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `group_id: string`

  The ID of the group to remove from the project.

### Returns

- `deleted: boolean`

  Whether the group membership in the project was removed.

- `object: "project.group.deleted"`

  Always `project.group.deleted`.

  - `"project.group.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc123/groups/group_01J1F8ABCDXYZ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.group.deleted",
    "deleted": true
}
```

## List project groups

**get** `/organization/projects/{project_id}/groups`

Lists the groups that have access to a project.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the ID of the last group from the previous response to fetch the next page.

- `limit: optional integer (default: 20)`

  A limit on the number of project groups to return. Defaults to 20.

  `minimum: 0`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "asc")`

  Sort order for the returned groups.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of ProjectGroup`

  Project group memberships returned in the current page.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was granted project access.

    `format: unixtime`

  - `group_id: string`

    Identifier of the group that has access to the project.

  - `group_name: string`

    Display name of the group.

  - `group_type: "group" or "tenant_group"`

    The type of the group.

    - `"group"`

    - `"tenant_group"`

  - `object: "project.group"`

    Always `project.group`.

    - `"project.group"`

  - `project_id: string`

    Identifier of the project.

- `has_more: boolean`

  Whether additional project group memberships are available.

- `next: string or null`

  Cursor to fetch the next page of results, or `null` when there are no more results.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc123/groups?limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "project.group",
            "project_id": "proj_abc123",
            "group_id": "group_01J1F8ABCDXYZ",
            "group_name": "Support Team",
            "group_type": "group",
            "created_at": 1711471533
        }
    ],
    "has_more": false,
    "next": null
}
```

## Retrieve project group

**get** `/organization/projects/{project_id}/groups/{group_id}`

Retrieves a project's group.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

- `group_id: string`

  The ID of the group to retrieve.

### Query Parameters

- `group_type: optional "group" or "tenant_group" (default: "group")`

  The type of group to retrieve.

  - `"group"`

  - `"tenant_group"`

### Returns

- `ProjectGroup object { created_at, group_id, group_name, 3 more }`

  Details about a group's membership in a project.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was granted project access.

    `format: unixtime`

  - `group_id: string`

    Identifier of the group that has access to the project.

  - `group_name: string`

    Display name of the group.

  - `group_type: "group" or "tenant_group"`

    The type of the group.

    - `"group"`

    - `"tenant_group"`

  - `object: "project.group"`

    Always `project.group`.

    - `"project.group"`

  - `project_id: string`

    Identifier of the project.

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc123/groups/group_01J1F8ABCDXYZ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.group",
    "project_id": "proj_abc123",
    "group_id": "group_01J1F8ABCDXYZ",
    "group_name": "Support Team",
    "group_type": "group",
    "created_at": 1711471533
}
```

## Domain Types

### Group Delete Response

- `GroupDeleteResponse object { deleted, object }`

  Confirmation payload returned after removing a group from a project.

  - `deleted: boolean`

    Whether the group membership in the project was removed.

  - `object: "project.group.deleted"`

    Always `project.group.deleted`.

    - `"project.group.deleted"`

### Project Group

- `ProjectGroup object { created_at, group_id, group_name, 3 more }`

  Details about a group's membership in a project.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was granted project access.

    `format: unixtime`

  - `group_id: string`

    Identifier of the group that has access to the project.

  - `group_name: string`

    Display name of the group.

  - `group_type: "group" or "tenant_group"`

    The type of the group.

    - `"group"`

    - `"tenant_group"`

  - `object: "project.group"`

    Always `project.group`.

    - `"project.group"`

  - `project_id: string`

    Identifier of the project.

# Roles

## Assign project role to group

**post** `/projects/{project_id}/groups/{group_id}/roles`

Assigns a project role to a group within a project.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `group_id: string`

  The ID of the group that should receive the project role.

### Body Parameters

Content type: `application/json`

- `role_id: string`

  Identifier of the role to assign.

### Returns

- `group: object { id, created_at, name, 2 more }`

  Summary information about a group returned in role assignment responses.

  - `id: string`

    Identifier for the group.

  - `created_at: integer`

    Unix timestamp (in seconds) when the group was created.

    `format: unixtime`

  - `name: string`

    Display name of the group.

  - `object: "group"`

    Always `group`.

    - `"group"`

  - `scim_managed: boolean`

    Whether the group is managed through SCIM.

- `object: "group.role"`

  Always `group.role`.

  - `"group.role"`

- `role: Role`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

### Example

```http
curl -X POST https://api.openai.com/v1/projects/proj_abc123/groups/group_01J1F8ABCDXYZ/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role_id": "role_01J1F8PROJ"
  }'
```

#### Response example

```json
{
    "object": "group.role",
    "group": {
        "object": "group",
        "id": "group_01J1F8ABCDXYZ",
        "name": "Support Team",
        "created_at": 1711471533,
        "scim_managed": false
    },
    "role": {
        "object": "role",
        "id": "role_01J1F8PROJ",
        "name": "API Project Key Manager",
        "description": "Allows managing API keys for the project",
        "permissions": [
            "api.organization.projects.api_keys.read",
            "api.organization.projects.api_keys.write"
        ],
        "resource_type": "api.project",
        "predefined_role": false
    }
}
```

## Unassign project role from group

**delete** `/projects/{project_id}/groups/{group_id}/roles/{role_id}`

Unassigns a project role from a group within a project.

### Path Parameters

- `project_id: string`

  The ID of the project to modify.

- `group_id: string`

  The ID of the group whose project role assignment should be removed.

- `role_id: string`

  The ID of the project role to remove from the group.

### Returns

- `deleted: boolean`

  Whether the assignment was removed.

- `object: string`

  Identifier for the deleted assignment, such as `group.role.deleted` or `user.role.deleted`.

### Example

```http
curl -X DELETE https://api.openai.com/v1/projects/proj_abc123/groups/group_01J1F8ABCDXYZ/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "group.role.deleted",
    "deleted": true
}
```

## List project group role assignments

**get** `/projects/{project_id}/groups/{group_id}/roles`

Lists the project roles assigned to a group within a project.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

- `group_id: string`

  The ID of the group to inspect.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the value from the previous response's `next` field to continue listing project roles.

- `limit: optional integer`

  A limit on the number of project role assignments to return.

  `minimum: 0`, `maximum: 1000`

- `order: optional "asc" or "desc"`

  Sort order for the returned project roles.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of object { id, assignment_sources, created_at, 9 more }`

  Role assignments returned in the current page.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

- `has_more: boolean`

  Whether additional assignments are available when paginating.

- `next: string or null`

  Cursor to fetch the next page of results, or `null` when there are no more assignments.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/projects/proj_abc123/groups/group_01J1F8ABCDXYZ/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "id": "role_01J1F8PROJ",
            "name": "API Project Key Manager",
            "permissions": [
                "api.organization.projects.api_keys.read",
                "api.organization.projects.api_keys.write"
            ],
            "resource_type": "api.project",
            "predefined_role": false,
            "description": "Allows managing API keys for the project",
            "created_at": 1711471533,
            "updated_at": 1711472599,
            "created_by": "user_abc123",
            "created_by_user_obj": {
                "id": "user_abc123",
                "name": "Ada Lovelace",
                "email": "ada@example.com"
            },
            "metadata": {},
            "assignment_sources": [
                {
                    "principal_id": "group_01J1F8ABCDXYZ",
                    "principal_type": "group"
                }
            ]
        }
    ],
    "has_more": false,
    "next": null
}
```

## Retrieve project group role

**get** `/projects/{project_id}/groups/{group_id}/roles/{role_id}`

Retrieves a project role assigned to a group.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

- `group_id: string`

  The ID of the group to inspect.

- `role_id: string`

  The ID of the project role to retrieve for the group.

### Returns

- `id: string`

  Identifier for the role.

- `assignment_sources: array of object { principal_id, principal_type }  or null`

  Principals from which the role assignment is inherited, when available.

  - `principal_id: string`

  - `principal_type: string`

- `created_at: integer or null`

  When the role was created.

  `format: unixtime`

- `created_by: string or null`

  Identifier of the actor who created the role.

- `created_by_user_obj: map[unknown] or null`

  User details for the actor that created the role, when available.

- `description: string or null`

  Description of the role.

- `metadata: map[unknown] or null`

  Arbitrary metadata stored on the role.

- `name: string`

  Name of the role.

- `permissions: array of string`

  Permissions associated with the role.

- `predefined_role: boolean`

  Whether the role is predefined by OpenAI.

- `resource_type: string`

  Resource type the role applies to.

- `updated_at: integer or null`

  When the role was last updated.

  `format: unixtime`

### Example

```http
curl https://api.openai.com/v1/projects/proj_abc123/groups/group_01J1F8ABCDXYZ/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "role_01J1F8PROJ",
    "name": "API Project Key Manager",
    "permissions": [
        "api.organization.projects.api_keys.read",
        "api.organization.projects.api_keys.write"
    ],
    "resource_type": "api.project",
    "predefined_role": false,
    "description": "Allows managing API keys for the project",
    "created_at": 1711471533,
    "updated_at": 1711472599,
    "created_by": "user_abc123",
    "created_by_user_obj": null,
    "metadata": {},
    "assignment_sources": null
}
```

## Domain Types

### Role Create Response

- `RoleCreateResponse object { group, object, role }`

  Role assignment linking a group to a role.

  - `group: object { id, created_at, name, 2 more }`

    Summary information about a group returned in role assignment responses.

    - `id: string`

      Identifier for the group.

    - `created_at: integer`

      Unix timestamp (in seconds) when the group was created.

      `format: unixtime`

    - `name: string`

      Display name of the group.

    - `object: "group"`

      Always `group`.

      - `"group"`

    - `scim_managed: boolean`

      Whether the group is managed through SCIM.

  - `object: "group.role"`

    Always `group.role`.

    - `"group.role"`

  - `role: Role`

    Details about a role that can be assigned through the public Roles API.

    - `id: string`

      Identifier for the role.

    - `description: string or null`

      Optional description of the role.

    - `name: string`

      Unique name for the role.

    - `object: "role"`

      Always `role`.

      - `"role"`

    - `permissions: array of string`

      Permissions granted by the role.

    - `predefined_role: boolean`

      Whether the role is predefined and managed by OpenAI.

    - `resource_type: string`

      Resource type the role is bound to (for example `api.organization` or `api.project`).

### Role Delete Response

- `RoleDeleteResponse object { deleted, object }`

  Confirmation payload returned after unassigning a role.

  - `deleted: boolean`

    Whether the assignment was removed.

  - `object: string`

    Identifier for the deleted assignment, such as `group.role.deleted` or `user.role.deleted`.

### Role List Response

- `RoleListResponse object { id, assignment_sources, created_at, 9 more }`

  Detailed information about a role assignment entry returned when listing assignments.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

### Role Retrieve Response

- `RoleRetrieveResponse object { id, assignment_sources, created_at, 9 more }`

  Detailed information about a role assignment entry returned when listing assignments.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

# Health

# Alert Rules

## Create a project health alert rule

**post** `/organization/projects/{project_id}/health/alert_rules`

Create a project-owned health alert rule. Project filters are bound to the URL project.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

### Body Parameters

Content type: `application/json`

- `condition: ErrorRate { threshold, type, window_seconds, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { metric, type, consecutive_minutes, threshold }  or ServiceTierFallbackRate { threshold, type, source_tier }`

  - `ErrorRate object { threshold, type, window_seconds, 2 more }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "error_rate" (default: "error_rate")`

      - `"error_rate"`

    - `window_seconds: integer`

      Evaluation window in seconds. Must be 300, 900, or 1800 (5, 15, or 30 minutes).

      `minimum: 300`, `maximum: 1800`

    - `status_class: optional "all" or "4xx" or "5xx"`

      - `"all"`

      - `"4xx"`

      - `"5xx"`

    - `status_codes: optional array of number or null`

      `minItems: 1`, `maxItems: 100`

  - `PromptCacheHitRate object { threshold, type }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

      - `"prompt_cache_hit_rate"`

  - `RateLimitUtilization object { metric, type, consecutive_minutes, threshold }`

    - `metric: "rpm" or "tpm"`

      - `"rpm"`

      - `"tpm"`

    - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

      - `"rate_limit_utilization"`

    - `consecutive_minutes: optional integer or null`

      `minimum: 1`, `maximum: 60`

    - `threshold: optional number or null`

      `minimum: 0`, `maximum: 1`

  - `ServiceTierFallbackRate object { threshold, type, source_tier }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

      - `"service_tier_fallback_rate"`

    - `source_tier: optional "fast" or null`

      - `"fast"`

- `name: string`

  `minLength: 1`, `maxLength: 256`

- `enabled: optional boolean or null`

- `filters: optional object { models, observability_tags, project_ids, service_tiers }  or null`

  - `models: optional array of string or null`

    `maxItems: 64`

  - `observability_tags: optional array of string`

    `maxItems: 64`

  - `project_ids: optional array of string or null`

    `maxItems: 200`

  - `service_tiers: optional array of "default" or "priority" or "flex" or "scale" or null`

    `maxItems: 16`

    - `"default"`

    - `"priority"`

    - `"flex"`

    - `"scale"`

- `notifications: optional object { email, webhook }  or null`

  - `email: optional object { addresses, enabled, org_owners, project_owners }`

    - `addresses: optional array of string`

      `maxItems: 20`

    - `enabled: optional boolean`

    - `org_owners: optional boolean`

    - `project_owners: optional boolean`

  - `webhook: optional object { enabled }`

    - `enabled: optional boolean`

### Returns

- `HealthAlertRule object { id, condition, created_at, 8 more }`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_example/health/alert_rules \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Project API errors",
    "condition": {
      "type": "error_rate",
      "threshold": 0.05,
      "window_seconds": 300
    },
    "notifications": {
      "email": {
        "enabled": true,
        "project_owners": true
      }
    }
  }'
```

#### 200 — Example

```json
{
  "id": "id",
  "condition": {
    "status_class": "all",
    "status_codes": [
      0
    ],
    "threshold": 0,
    "type": "error_rate",
    "window_seconds": 0
  },
  "created_at": 0,
  "enabled": true,
  "filters": {
    "models": [
      "string"
    ],
    "observability_tags": [
      "string"
    ],
    "project_ids": [
      "string"
    ],
    "service_tiers": [
      "default"
    ]
  },
  "name": "name",
  "notifications": {
    "email": {
      "addresses": [
        "string"
      ],
      "enabled": true,
      "org_owners": true,
      "project_owners": true
    },
    "webhook": {
      "enabled": true
    }
  },
  "object": "health.alert_rule",
  "organization_id": "organization_id",
  "updated_at": 0,
  "version": 0
}
```

## Delete a project health alert rule

**delete** `/organization/projects/{project_id}/health/alert_rules/{alert_rule_id}`

Delete a project-owned health alert rule using its current version.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

- `alert_rule_id: string`

  `pattern: ^alertrule_[0-9a-f]{32}$`

### Query Parameters

- `expected_version: integer`

  `minimum: 1`

### Returns

- `DeletedHealthAlertRule object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "health.alert_rule.deleted" (default: "health.alert_rule.deleted")`

    - `"health.alert_rule.deleted"`

### Example

```http
curl -X DELETE 'https://api.openai.com/v1/organization/projects/proj_example/health/alert_rules/alertrule_22222222222222222222222222222222?expected_version=2' \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "id": "alertrule_22222222222222222222222222222222",
  "object": "health.alert_rule.deleted",
  "deleted": true
}
```

## List project health alert rules

**get** `/organization/projects/{project_id}/health/alert_rules`

List health alert rules owned by this project. Follow next even when a page has no data.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

### Query Parameters

- `enabled: optional boolean`

- `limit: optional integer`

  `minimum: 1`, `maximum: 100`

- `page: optional string`

  `maxLength: 8192`

- `type: optional "error_rate" or "prompt_cache_hit_rate" or "rate_limit_utilization" or "service_tier_fallback_rate"`

  - `"error_rate"`

  - `"prompt_cache_hit_rate"`

  - `"rate_limit_utilization"`

  - `"service_tier_fallback_rate"`

### Returns

- `data: array of HealthAlertRule`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

- `has_more: boolean`

- `next: string or null`

- `object: "page" (default: "page")`

  - `"page"`

### Example

```http
curl 'https://api.openai.com/v1/organization/projects/proj_example/health/alert_rules?limit=20' \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "data": [
    {
      "id": "id",
      "condition": {
        "status_class": "all",
        "status_codes": [
          0
        ],
        "threshold": 0,
        "type": "error_rate",
        "window_seconds": 0
      },
      "created_at": 0,
      "enabled": true,
      "filters": {
        "models": [
          "string"
        ],
        "observability_tags": [
          "string"
        ],
        "project_ids": [
          "string"
        ],
        "service_tiers": [
          "default"
        ]
      },
      "name": "name",
      "notifications": {
        "email": {
          "addresses": [
            "string"
          ],
          "enabled": true,
          "org_owners": true,
          "project_owners": true
        },
        "webhook": {
          "enabled": true
        }
      },
      "object": "health.alert_rule",
      "organization_id": "organization_id",
      "updated_at": 0,
      "version": 0
    }
  ],
  "has_more": true,
  "next": "next",
  "object": "page"
}
```

## Retrieve a project health alert rule

**get** `/organization/projects/{project_id}/health/alert_rules/{alert_rule_id}`

Retrieve the current configuration of a health alert rule owned by this project.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

- `alert_rule_id: string`

  `pattern: ^alertrule_[0-9a-f]{32}$`

### Returns

- `HealthAlertRule object { id, condition, created_at, 8 more }`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_example/health/alert_rules/alertrule_22222222222222222222222222222222 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "condition": {
    "status_class": "all",
    "status_codes": [
      0
    ],
    "threshold": 0,
    "type": "error_rate",
    "window_seconds": 0
  },
  "created_at": 0,
  "enabled": true,
  "filters": {
    "models": [
      "string"
    ],
    "observability_tags": [
      "string"
    ],
    "project_ids": [
      "string"
    ],
    "service_tiers": [
      "default"
    ]
  },
  "name": "name",
  "notifications": {
    "email": {
      "addresses": [
        "string"
      ],
      "enabled": true,
      "org_owners": true,
      "project_owners": true
    },
    "webhook": {
      "enabled": true
    }
  },
  "object": "health.alert_rule",
  "organization_id": "organization_id",
  "updated_at": 0,
  "version": 0
}
```

## Update a project health alert rule

**post** `/organization/projects/{project_id}/health/alert_rules/{alert_rule_id}`

Update a project-owned health alert rule using its current version. Omitted fields are preserved.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

- `alert_rule_id: string`

  `pattern: ^alertrule_[0-9a-f]{32}$`

### Body Parameters

Content type: `application/json`

- `expected_version: integer`

  `minimum: 1`

- `condition: optional ErrorRate { threshold, type, window_seconds, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { metric, type, consecutive_minutes, threshold }  or ServiceTierFallbackRate { threshold, type, source_tier }`

  Update settings for the current condition type. To change the type, create a new alert rule.

  - `ErrorRate object { threshold, type, window_seconds, 2 more }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "error_rate" (default: "error_rate")`

      - `"error_rate"`

    - `window_seconds: integer`

      Evaluation window in seconds. Must be 300, 900, or 1800 (5, 15, or 30 minutes).

      `minimum: 300`, `maximum: 1800`

    - `status_class: optional "all" or "4xx" or "5xx"`

      - `"all"`

      - `"4xx"`

      - `"5xx"`

    - `status_codes: optional array of number or null`

      `minItems: 1`, `maxItems: 100`

  - `PromptCacheHitRate object { threshold, type }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

      - `"prompt_cache_hit_rate"`

  - `RateLimitUtilization object { metric, type, consecutive_minutes, threshold }`

    - `metric: "rpm" or "tpm"`

      - `"rpm"`

      - `"tpm"`

    - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

      - `"rate_limit_utilization"`

    - `consecutive_minutes: optional integer or null`

      `minimum: 1`, `maximum: 60`

    - `threshold: optional number or null`

      `minimum: 0`, `maximum: 1`

  - `ServiceTierFallbackRate object { threshold, type, source_tier }`

    - `threshold: number`

      `minimum: 0`, `maximum: 1`

    - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

      - `"service_tier_fallback_rate"`

    - `source_tier: optional "fast" or null`

      - `"fast"`

- `enabled: optional boolean`

- `filters: optional object { models, observability_tags, project_ids, service_tiers }`

  - `models: optional array of string or null`

    `maxItems: 64`

  - `observability_tags: optional array of string`

    `maxItems: 64`

  - `project_ids: optional array of string or null`

    `maxItems: 200`

  - `service_tiers: optional array of "default" or "priority" or "flex" or "scale" or null`

    `maxItems: 16`

    - `"default"`

    - `"priority"`

    - `"flex"`

    - `"scale"`

- `name: optional string`

  `minLength: 1`, `maxLength: 256`

- `notifications: optional object { email, webhook }`

  Partially update notification settings. Omitted channels and fields retain their current values. An empty object resets both channels to disabled.

  - `email: optional object { addresses, enabled, org_owners, project_owners }`

    - `addresses: optional array of string`

      `maxItems: 20`

    - `enabled: optional boolean`

    - `org_owners: optional boolean`

    - `project_owners: optional boolean`

  - `webhook: optional object { enabled }`

    - `enabled: optional boolean`

### Returns

- `HealthAlertRule object { id, condition, created_at, 8 more }`

  - `id: string`

  - `condition: ErrorRate { status_class, status_codes, threshold, 2 more }  or PromptCacheHitRate { threshold, type }  or RateLimitUtilization { consecutive_minutes, metric, threshold, type }  or ServiceTierFallbackRate { source_tier, threshold, type }`

    - `ErrorRate object { status_class, status_codes, threshold, 2 more }`

      - `status_class: "all" or "4xx" or "5xx"`

        - `"all"`

        - `"4xx"`

        - `"5xx"`

      - `status_codes: array of number or null`

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `window_seconds: integer`

    - `PromptCacheHitRate object { threshold, type }`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

    - `RateLimitUtilization object { consecutive_minutes, metric, threshold, type }`

      - `consecutive_minutes: integer`

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

    - `ServiceTierFallbackRate object { source_tier, threshold, type }`

      - `source_tier: "fast"`

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

  - `created_at: integer`

  - `enabled: boolean`

  - `filters: object { models, observability_tags, project_ids, service_tiers }`

    - `models: array of string`

    - `observability_tags: array of string`

    - `project_ids: array of string`

    - `service_tiers: array of "default" or "priority" or "flex" or "scale"`

      - `"default"`

      - `"priority"`

      - `"flex"`

      - `"scale"`

  - `name: string`

  - `notifications: object { email, webhook }`

    - `email: object { addresses, enabled, org_owners, project_owners }`

      - `addresses: array of string`

      - `enabled: boolean`

      - `org_owners: boolean`

      - `project_owners: boolean`

    - `webhook: object { enabled }`

      - `enabled: boolean`

  - `object: "health.alert_rule" (default: "health.alert_rule")`

    - `"health.alert_rule"`

  - `organization_id: string`

  - `updated_at: integer`

  - `version: integer`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_example/health/alert_rules/alertrule_22222222222222222222222222222222 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "expected_version": 1,
    "condition": {
      "type": "error_rate",
      "threshold": 0.03,
      "window_seconds": 300
    }
  }'
```

#### 200 — Example

```json
{
  "id": "id",
  "condition": {
    "status_class": "all",
    "status_codes": [
      0
    ],
    "threshold": 0,
    "type": "error_rate",
    "window_seconds": 0
  },
  "created_at": 0,
  "enabled": true,
  "filters": {
    "models": [
      "string"
    ],
    "observability_tags": [
      "string"
    ],
    "project_ids": [
      "string"
    ],
    "service_tiers": [
      "default"
    ]
  },
  "name": "name",
  "notifications": {
    "email": {
      "addresses": [
        "string"
      ],
      "enabled": true,
      "org_owners": true,
      "project_owners": true
    },
    "webhook": {
      "enabled": true
    }
  },
  "object": "health.alert_rule",
  "organization_id": "organization_id",
  "updated_at": 0,
  "version": 0
}
```

# Alerts

## Retrieve a project health alert

**get** `/organization/projects/{project_id}/health/alerts/{alert_id}`

Retrieve a retained notification owned by this project using an organization Admin API key.

### Path Parameters

- `project_id: string`

  `minLength: 1`, `maxLength: 128`

- `alert_id: string`

  The notification ID from the webhook's data.id.

### Returns

- `HealthAlert object { id, alert_rule_id, created_at, 7 more }`

  - `id: string`

  - `alert_rule_id: string`

  - `created_at: integer`

    Initial notification persistence, in Unix seconds.

  - `dimensions: object { model, project_id, service_tier, 2 more }`

    - `model: string or null`

    - `project_id: string or null`

    - `service_tier: string or null`

    - `http_status: optional integer`

      Independently evaluated 4xx or 5xx code. Omitted for legacy aggregate snapshots and other alert types.

    - `observability_tag: optional string`

  - `measurement: ErrorRate { error_count, request_count, threshold, 2 more }  or PromptCacheHitRate { cached_input_token_count, input_token_count, threshold, 2 more }  or RateLimitUtilization { consecutive_minutes, metric, rate_limit_scope, 3 more }  or ServiceTierFallbackRate { eligible_attempt_count, fallback_count, source_tier, 3 more }`

    - `ErrorRate object { error_count, request_count, threshold, 2 more }`

      - `error_count: integer`

        Requests with dimensions.http_status for per-status rules; all 5xx errors for legacy aggregate snapshots.

      - `request_count: integer`

        All matching requests, including successes and other HTTP statuses.

      - `threshold: number`

      - `type: "error_rate" (default: "error_rate")`

        - `"error_rate"`

      - `value: number`

    - `PromptCacheHitRate object { cached_input_token_count, input_token_count, threshold, 2 more }`

      - `cached_input_token_count: integer`

      - `input_token_count: integer`

      - `threshold: number`

      - `type: "prompt_cache_hit_rate" (default: "prompt_cache_hit_rate")`

        - `"prompt_cache_hit_rate"`

      - `value: number`

    - `RateLimitUtilization object { consecutive_minutes, metric, rate_limit_scope, 3 more }`

      - `consecutive_minutes: integer`

        Configured consecutive breaching minutes required to trigger.

      - `metric: "rpm" or "tpm"`

        - `"rpm"`

        - `"tpm"`

      - `rate_limit_scope: string`

        Enforced quota scope, which can be shared by multiple models.

      - `threshold: number`

      - `type: "rate_limit_utilization" (default: "rate_limit_utilization")`

        - `"rate_limit_utilization"`

      - `value: number`

        Peak utilization of the enforced bucket in the evaluated minute.

    - `ServiceTierFallbackRate object { eligible_attempt_count, fallback_count, source_tier, 3 more }`

      - `eligible_attempt_count: integer`

        Eligible routing attempts in the evaluated window.

      - `fallback_count: integer`

        Eligible attempts downgraded to standard due to capacity.

      - `source_tier: "fast"`

        Effective requested service tier.

        - `"fast"`

      - `threshold: number`

      - `type: "service_tier_fallback_rate" (default: "service_tier_fallback_rate")`

        - `"service_tier_fallback_rate"`

      - `value: number`

        Fallback count divided by eligible attempt count.

  - `object: "health.alert" or "service_health.alert"`

    - `"health.alert"`

    - `"service_health.alert"`

  - `occurred_at: integer`

    Evaluated transition time, in Unix seconds.

  - `type: "triggered" or "resolved"`

    - `"triggered"`

    - `"resolved"`

  - `window: object { ended_at, started_at }`

    - `ended_at: integer`

      Exclusive window end, in Unix seconds.

    - `started_at: integer`

      Inclusive window start, in Unix seconds.

  - `group_by: optional array of string`

    Present only on legacy notifications.

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_example/health/alerts/alertnotif_22222222222222222222222222222222 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "id": "id",
  "alert_rule_id": "alert_rule_id",
  "created_at": 0,
  "dimensions": {
    "model": "model",
    "project_id": "project_id",
    "service_tier": "service_tier",
    "http_status": 0,
    "observability_tag": "observability_tag"
  },
  "measurement": {
    "error_count": 0,
    "request_count": 0,
    "threshold": 0,
    "type": "error_rate",
    "value": 0
  },
  "object": "health.alert",
  "occurred_at": 0,
  "type": "triggered",
  "window": {
    "ended_at": 0,
    "started_at": 0
  },
  "group_by": [
    "string"
  ]
}
```

# Hosted Tool Permissions

## Retrieve project hosted tool permissions

**get** `/organization/projects/{project_id}/hosted_tool_permissions`

Returns hosted tool permissions for a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Returns

- `ProjectHostedToolPermissions object { code_interpreter, file_search, image_generation, 2 more }`

  Represents hosted tool permissions for a project.

  - `code_interpreter: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `file_search: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `image_generation: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `mcp: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `web_search: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/hosted_tool_permissions \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "file_search": {
        "enabled": true
    },
    "web_search": {
        "enabled": true
    },
    "image_generation": {
        "enabled": true
    },
    "mcp": {
        "enabled": true
    },
    "code_interpreter": {
        "enabled": true
    }
}
```

## Modify project hosted tool permissions

**post** `/organization/projects/{project_id}/hosted_tool_permissions`

Updates hosted tool permissions for a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `code_interpreter: optional object { enabled }  or null`

  The code interpreter permission update.

  - `enabled: boolean`

    Whether to enable the hosted tool for the project.

- `file_search: optional object { enabled }  or null`

  The file search permission update.

  - `enabled: boolean`

    Whether to enable the hosted tool for the project.

- `image_generation: optional object { enabled }  or null`

  The image generation permission update.

  - `enabled: boolean`

    Whether to enable the hosted tool for the project.

- `mcp: optional object { enabled }  or null`

  The MCP permission update.

  - `enabled: boolean`

    Whether to enable the hosted tool for the project.

- `web_search: optional object { enabled }  or null`

  The web search permission update.

  - `enabled: boolean`

    Whether to enable the hosted tool for the project.

### Returns

- `ProjectHostedToolPermissions object { code_interpreter, file_search, image_generation, 2 more }`

  Represents hosted tool permissions for a project.

  - `code_interpreter: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `file_search: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `image_generation: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `mcp: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `web_search: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/hosted_tool_permissions \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "file_search": {
          "enabled": true
      },
      "image_generation": {
          "enabled": false
      }
  }'
```

#### Response example

```json
{
    "file_search": {
        "enabled": true
    },
    "web_search": {
        "enabled": true
    },
    "image_generation": {
        "enabled": false
    },
    "mcp": {
        "enabled": true
    },
    "code_interpreter": {
        "enabled": true
    }
}
```

## Domain Types

### Project Hosted Tool Permissions

- `ProjectHostedToolPermissions object { code_interpreter, file_search, image_generation, 2 more }`

  Represents hosted tool permissions for a project.

  - `code_interpreter: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `file_search: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `image_generation: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `mcp: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

  - `web_search: object { enabled }`

    Permission state for a single hosted tool on a project.

    - `enabled: boolean`

      Whether the hosted tool is enabled for the project.

# Model Permissions

## Delete project model permissions

**delete** `/organization/projects/{project_id}/model_permissions`

Deletes model permissions for a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Returns

- `ProjectModelPermissionsDeleted object { deleted, object }`

  Confirmation payload returned after deleting project model permissions.

  - `deleted: boolean`

    Whether the project model permissions were deleted.

  - `object: "project.model_permissions.deleted"`

    The object type, which is always `project.model_permissions.deleted`.

    - `"project.model_permissions.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc/model_permissions \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.model_permissions.deleted",
    "deleted": true
}
```

## Retrieve project model permissions

**get** `/organization/projects/{project_id}/model_permissions`

Returns model permissions for a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Returns

- `ProjectModelPermissions object { mode, model_ids, object }`

  Represents the model allowlist or denylist policy for a project.

  - `mode: "allow_list" or "deny_list"`

    Whether the project uses an allowlist or a denylist.

    - `"allow_list"`

    - `"deny_list"`

  - `model_ids: array of string`

    The model IDs included in the model permissions policy.

  - `object: "project.model_permissions"`

    The object type, which is always `project.model_permissions`.

    - `"project.model_permissions"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/model_permissions \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.model_permissions",
    "mode": "allow_list",
    "model_ids": [
        "gpt-6.3-astra",
        "gpt-6.2-sol"
    ]
}
```

## Modify project model permissions

**post** `/organization/projects/{project_id}/model_permissions`

Updates model permissions for a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `mode: "allow_list" or "deny_list"`

  The model permissions mode to apply.

  - `"allow_list"`

  - `"deny_list"`

- `model_ids: array of string`

  The model IDs included in this permissions policy.

### Returns

- `ProjectModelPermissions object { mode, model_ids, object }`

  Represents the model allowlist or denylist policy for a project.

  - `mode: "allow_list" or "deny_list"`

    Whether the project uses an allowlist or a denylist.

    - `"allow_list"`

    - `"deny_list"`

  - `model_ids: array of string`

    The model IDs included in the model permissions policy.

  - `object: "project.model_permissions"`

    The object type, which is always `project.model_permissions`.

    - `"project.model_permissions"`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/model_permissions \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "mode": "deny_list",
      "model_ids": [
          "gpt-6.2-sol"
      ]
  }'
```

#### Response example

```json
{
    "object": "project.model_permissions",
    "mode": "deny_list",
    "model_ids": [
        "gpt-6.2-sol"
    ]
}
```

## Domain Types

### Project Model Permissions

- `ProjectModelPermissions object { mode, model_ids, object }`

  Represents the model allowlist or denylist policy for a project.

  - `mode: "allow_list" or "deny_list"`

    Whether the project uses an allowlist or a denylist.

    - `"allow_list"`

    - `"deny_list"`

  - `model_ids: array of string`

    The model IDs included in the model permissions policy.

  - `object: "project.model_permissions"`

    The object type, which is always `project.model_permissions`.

    - `"project.model_permissions"`

### Project Model Permissions Deleted

- `ProjectModelPermissionsDeleted object { deleted, object }`

  Confirmation payload returned after deleting project model permissions.

  - `deleted: boolean`

    Whether the project model permissions were deleted.

  - `object: "project.model_permissions.deleted"`

    The object type, which is always `project.model_permissions.deleted`.

    - `"project.model_permissions.deleted"`

# Rate Limits

## List project rate limits

**get** `/organization/projects/{project_id}/rate_limits`

Returns the rate limits per model for a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `before: optional string`

  A cursor for use in pagination. `before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, beginning with obj_foo, your subsequent call can include before=obj_foo in order to fetch the previous page of the list.

- `limit: optional integer (default: 100)`

  A limit on the number of objects to be returned. The default is 100.

### Returns

- `data: array of ProjectRateLimit`

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `max_requests_per_1_minute: integer`

    The maximum requests per minute.

  - `max_tokens_per_1_minute: integer`

    The maximum tokens per minute.

  - `model: string`

    The model this rate limit applies to.

  - `object: "project.rate_limit"`

    The object type, which is always `project.rate_limit`

    - `"project.rate_limit"`

  - `batch_1_day_max_input_tokens: optional integer`

    The maximum batch input tokens per day. Only present for relevant models.

  - `max_audio_megabytes_per_1_minute: optional integer`

    The maximum audio megabytes per minute. Only present for relevant models.

  - `max_images_per_1_minute: optional integer`

    The maximum images per minute. Only present for relevant models.

  - `max_requests_per_1_day: optional integer`

    The maximum requests per day. Only present for relevant models.

- `has_more: boolean`

- `object: "list"`

  - `"list"`

- `first_id: optional string or null`

- `last_id: optional string or null`

### Example

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/rate_limits?after=rl_xxx&limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
          "object": "project.rate_limit",
          "id": "rl_abc123",
          "model": "gpt-6-luna",
          "max_requests_per_1_minute": 600,
          "max_tokens_per_1_minute": 150000,
          "max_images_per_1_minute": 10
        }
    ],
    "first_id": "rl_abc123",
    "last_id": "rl_abc123",
    "has_more": false
}
```

## Modify project rate limit

**post** `/organization/projects/{project_id}/rate_limits/{rate_limit_id}`

Updates a project rate limit.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `rate_limit_id: string`

  The ID of the rate limit.

### Body Parameters

Content type: `application/json`

- `batch_1_day_max_input_tokens: optional integer`

  The maximum batch input tokens per day. Only relevant for certain models.

- `max_audio_megabytes_per_1_minute: optional integer`

  The maximum audio megabytes per minute. Only relevant for certain models.

- `max_images_per_1_minute: optional integer`

  The maximum images per minute. Only relevant for certain models.

- `max_requests_per_1_day: optional integer`

  The maximum requests per day. Only relevant for certain models.

- `max_requests_per_1_minute: optional integer`

  The maximum requests per minute.

- `max_tokens_per_1_minute: optional integer`

  The maximum tokens per minute.

### Returns

- `ProjectRateLimit object { id, max_requests_per_1_minute, max_tokens_per_1_minute, 6 more }`

  Represents a project rate limit config.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `max_requests_per_1_minute: integer`

    The maximum requests per minute.

  - `max_tokens_per_1_minute: integer`

    The maximum tokens per minute.

  - `model: string`

    The model this rate limit applies to.

  - `object: "project.rate_limit"`

    The object type, which is always `project.rate_limit`

    - `"project.rate_limit"`

  - `batch_1_day_max_input_tokens: optional integer`

    The maximum batch input tokens per day. Only present for relevant models.

  - `max_audio_megabytes_per_1_minute: optional integer`

    The maximum audio megabytes per minute. Only present for relevant models.

  - `max_images_per_1_minute: optional integer`

    The maximum images per minute. Only present for relevant models.

  - `max_requests_per_1_day: optional integer`

    The maximum requests per day. Only present for relevant models.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/rate_limits/rl_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "max_requests_per_1_minute": 500
  }'
```

#### Response example

```json
{
    "object": "project.rate_limit",
    "id": "rl_abc123",
    "model": "gpt-6-luna",
    "max_requests_per_1_minute": 600,
    "max_tokens_per_1_minute": 150000,
    "max_images_per_1_minute": 10
  }
```

## Domain Types

### Project Rate Limit

- `ProjectRateLimit object { id, max_requests_per_1_minute, max_tokens_per_1_minute, 6 more }`

  Represents a project rate limit config.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `max_requests_per_1_minute: integer`

    The maximum requests per minute.

  - `max_tokens_per_1_minute: integer`

    The maximum tokens per minute.

  - `model: string`

    The model this rate limit applies to.

  - `object: "project.rate_limit"`

    The object type, which is always `project.rate_limit`

    - `"project.rate_limit"`

  - `batch_1_day_max_input_tokens: optional integer`

    The maximum batch input tokens per day. Only present for relevant models.

  - `max_audio_megabytes_per_1_minute: optional integer`

    The maximum audio megabytes per minute. Only present for relevant models.

  - `max_images_per_1_minute: optional integer`

    The maximum images per minute. Only present for relevant models.

  - `max_requests_per_1_day: optional integer`

    The maximum requests per day. Only present for relevant models.

# Roles

## Create project role

**post** `/projects/{project_id}/roles`

Creates a custom role for a project.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

### Body Parameters

Content type: `application/json`

- `permissions: array of string`

  Permissions to grant to the role.

- `role_name: string`

  Unique name for the role.

- `description: optional string or null`

  Optional description of the role.

### Returns

- `Role object { id, description, name, 4 more }`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

### Example

```http
curl -X POST https://api.openai.com/v1/projects/proj_abc123/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role_name": "API Project Key Manager",
      "permissions": [
          "api.organization.projects.api_keys.read",
          "api.organization.projects.api_keys.write"
      ],
      "description": "Allows managing API keys for the project"
  }'
```

#### Response example

```json
{
    "object": "role",
    "id": "role_01J1F8PROJ",
    "name": "API Project Key Manager",
    "description": "Allows managing API keys for the project",
    "permissions": [
        "api.organization.projects.api_keys.read",
        "api.organization.projects.api_keys.write"
    ],
    "resource_type": "api.project",
    "predefined_role": false
}
```

## Delete project role

**delete** `/projects/{project_id}/roles/{role_id}`

Deletes a custom role from a project.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `role_id: string`

  The ID of the role to delete.

### Returns

- `id: string`

  Identifier of the deleted role.

- `deleted: boolean`

  Whether the role was deleted.

- `object: "role.deleted"`

  Always `role.deleted`.

  - `"role.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/projects/proj_abc123/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "role.deleted",
    "id": "role_01J1F8PROJ",
    "deleted": true
}
```

## List project roles

**get** `/projects/{project_id}/roles`

Lists the roles configured for a project.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the value from the previous response's `next` field to continue listing roles.

- `limit: optional integer (default: 1000)`

  A limit on the number of roles to return. Defaults to 1000.

  `minimum: 0`, `maximum: 1000`

- `order: optional "asc" or "desc" (default: "asc")`

  Sort order for the returned roles.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of Role`

  Roles returned in the current page.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

- `has_more: boolean`

  Whether more roles are available when paginating.

- `next: string or null`

  Cursor to fetch the next page of results, or `null` when there are no additional roles.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl "https://api.openai.com/v1/projects/proj_abc123/roles?limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "role",
            "id": "role_01J1F8PROJ",
            "name": "API Project Key Manager",
            "description": "Allows managing API keys for the project",
            "permissions": [
                "api.organization.projects.api_keys.read",
                "api.organization.projects.api_keys.write"
            ],
            "resource_type": "api.project",
            "predefined_role": false
        }
    ],
    "has_more": false,
    "next": null
}
```

## Retrieve project role

**get** `/projects/{project_id}/roles/{role_id}`

Retrieves a project role.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `role_id: string`

  The ID of the role to retrieve.

### Returns

- `Role object { id, description, name, 4 more }`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

### Example

```http
curl https://api.openai.com/v1/projects/proj_abc123/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "role",
    "id": "role_01J1F8PROJ",
    "name": "API Project Key Manager",
    "description": "Allows managing API keys for the project",
    "permissions": [
        "api.organization.projects.api_keys.read",
        "api.organization.projects.api_keys.write"
    ],
    "resource_type": "api.project",
    "predefined_role": false
}
```

## Update project role

**post** `/projects/{project_id}/roles/{role_id}`

Updates an existing project role.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `role_id: string`

  The ID of the role to update.

### Body Parameters

Content type: `application/json`

- `description: optional string or null`

  New description for the role.

- `permissions: optional array of string or null`

  Updated set of permissions for the role.

- `role_name: optional string or null`

  New name for the role.

### Returns

- `Role object { id, description, name, 4 more }`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

### Example

```http
curl -X POST https://api.openai.com/v1/projects/proj_abc123/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role_name": "API Project Key Manager",
      "permissions": [
          "api.organization.projects.api_keys.read",
          "api.organization.projects.api_keys.write"
      ],
      "description": "Allows managing API keys for the project"
  }'
```

#### Response example

```json
{
    "object": "role",
    "id": "role_01J1F8PROJ",
    "name": "API Project Key Manager",
    "description": "Allows managing API keys for the project",
    "permissions": [
        "api.organization.projects.api_keys.read",
        "api.organization.projects.api_keys.write"
    ],
    "resource_type": "api.project",
    "predefined_role": false
}
```

## Domain Types

### Role Delete Response

- `RoleDeleteResponse object { id, deleted, object }`

  Confirmation payload returned after deleting a role.

  - `id: string`

    Identifier of the deleted role.

  - `deleted: boolean`

    Whether the role was deleted.

  - `object: "role.deleted"`

    Always `role.deleted`.

    - `"role.deleted"`

# Service Accounts

## Create project service account

**post** `/organization/projects/{project_id}/service_accounts`

Creates a new service account in the project. By default, this also returns an unredacted API key for the service account.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `name: string`

  The name of the service account being created.

- `create_service_account_only: optional boolean or null`

  Create the service account without default roles or an API key.

- `expires_in_seconds: optional integer or null`

  Number of seconds until the initial API key expires. If omitted or null, the key does not expire unless the effective organization or project policy requires an expiration. When a policy sets a maximum lifetime, this value must be provided and must not exceed that limit. A non-null value cannot be used when `create_service_account_only` is true.

  `minimum: 1`, `maximum: 31536000`

- `spend_limit: optional object { currency, interval, threshold_amount }  or null`

  The monthly hard spend limit to set on the API key.

  - `currency: "USD" (default: "USD")`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `"USD"`

  - `interval: "month" (default: "month")`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `"month"`

  - `threshold_amount: integer`

    The monthly hard spend limit amount, in USD cents.

    `minimum: 1`

### Returns

- `id: string`

- `api_key: object { id, created_at, name, 4 more }  or null`

  - `id: string`

  - `created_at: integer`

    `format: unixtime`

  - `name: string`

  - `object: "organization.project.service_account.api_key"`

    The object type, which is always `organization.project.service_account.api_key`

    - `"organization.project.service_account.api_key"`

  - `value: string`

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

    `format: unixtime`

  - `spend_limit: optional ProjectAPIKeySpendLimit or null`

    Represents a hard spend limit configured for a project API key.

    - `currency: "USD" (default: "USD")`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

    - `enforcement: object { status }`

      The current enforcement state of the hard spend limit.

      - `status: "inactive" or "enforcing"`

        The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

        - `"inactive"`

        - `"enforcing"`

    - `interval: "month" (default: "month")`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

    - `threshold_amount: integer`

      The monthly hard spend limit amount, in USD cents.

- `created_at: integer`

  `format: unixtime`

- `name: string`

- `object: "organization.project.service_account"`

  - `"organization.project.service_account"`

- `role: "member" or "none"`

  Service accounts created with default project membership have role `member`. Accounts created with `create_service_account_only` have role `none`.

  - `"member"`

  - `"none"`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/service_accounts \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "name": "Production App"
  }'
```

#### Response example

```json
{
    "object": "organization.project.service_account",
    "id": "svc_acct_abc",
    "name": "Production App",
    "role": "member",
    "created_at": 1711471533,
    "api_key": {
        "object": "organization.project.service_account.api_key",
        "value": "sk-abcdefghijklmnop123",
        "name": "Secret Key",
        "created_at": 1711471533,
        "id": "key_abc"
    }
}
```

## Delete project service account

**delete** `/organization/projects/{project_id}/service_accounts/{service_account_id}`

Deletes a service account from the project.

Returns confirmation of service account deletion, or an error if the project
is archived (archived projects have no service accounts).

### Path Parameters

- `project_id: string`

  The ID of the project.

- `service_account_id: string`

  The ID of the service account.

### Returns

- `id: string`

- `deleted: boolean`

- `object: "organization.project.service_account.deleted"`

  - `"organization.project.service_account.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc/service_accounts/svc_acct_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.service_account.deleted",
    "id": "svc_acct_abc",
    "deleted": true
}
```

## List project service accounts

**get** `/organization/projects/{project_id}/service_accounts`

Returns a list of service accounts in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

### Returns

- `data: array of ProjectServiceAccount`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the service account was created

    `format: unixtime`

  - `name: string`

    The name of the service account

  - `object: "organization.project.service_account"`

    The object type, which is always `organization.project.service_account`

    - `"organization.project.service_account"`

  - `role: "owner" or "member" or "none"`

    `owner`, `member`, or `none`

    - `"owner"`

    - `"member"`

    - `"none"`

- `has_more: boolean`

- `object: "list"`

  - `"list"`

- `first_id: optional string or null`

- `last_id: optional string or null`

### Example

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/service_accounts?after=custom_id&limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "organization.project.service_account",
            "id": "svc_acct_abc",
            "name": "Service Account",
            "role": "owner",
            "created_at": 1711471533
        }
    ],
    "first_id": "svc_acct_abc",
    "last_id": "svc_acct_xyz",
    "has_more": false
}
```

## Retrieve project service account

**get** `/organization/projects/{project_id}/service_accounts/{service_account_id}`

Retrieves a service account in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `service_account_id: string`

  The ID of the service account.

### Returns

- `ProjectServiceAccount object { id, created_at, name, 2 more }`

  Represents an individual service account in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the service account was created

    `format: unixtime`

  - `name: string`

    The name of the service account

  - `object: "organization.project.service_account"`

    The object type, which is always `organization.project.service_account`

    - `"organization.project.service_account"`

  - `role: "owner" or "member" or "none"`

    `owner`, `member`, or `none`

    - `"owner"`

    - `"member"`

    - `"none"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/service_accounts/svc_acct_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.service_account",
    "id": "svc_acct_abc",
    "name": "Service Account",
    "role": "owner",
    "created_at": 1711471533
}
```

## Update project service account

**post** `/organization/projects/{project_id}/service_accounts/{service_account_id}`

Updates a service account in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `service_account_id: string`

  The ID of the service account.

### Body Parameters

Content type: `application/json`

- `name: optional string`

  The updated service account name.

- `role: optional "member" or "owner"`

  The updated service account role.

  - `"member"`

  - `"owner"`

### Returns

- `ProjectServiceAccount object { id, created_at, name, 2 more }`

  Represents an individual service account in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the service account was created

    `format: unixtime`

  - `name: string`

    The name of the service account

  - `object: "organization.project.service_account"`

    The object type, which is always `organization.project.service_account`

    - `"organization.project.service_account"`

  - `role: "owner" or "member" or "none"`

    `owner`, `member`, or `none`

    - `"owner"`

    - `"member"`

    - `"none"`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/service_accounts/svc_acct_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "name": "Updated service account",
      "role": "member"
  }'
```

#### Response example

```json
{
    "object": "organization.project.service_account",
    "id": "svc_acct_abc",
    "name": "Updated service account",
    "role": "member",
    "created_at": 1711471533
}
```

## Domain Types

### Project Service Account

- `ProjectServiceAccount object { id, created_at, name, 2 more }`

  Represents an individual service account in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `created_at: integer`

    The Unix timestamp (in seconds) of when the service account was created

    `format: unixtime`

  - `name: string`

    The name of the service account

  - `object: "organization.project.service_account"`

    The object type, which is always `organization.project.service_account`

    - `"organization.project.service_account"`

  - `role: "owner" or "member" or "none"`

    `owner`, `member`, or `none`

    - `"owner"`

    - `"member"`

    - `"none"`

### Service Account Create Response

- `ServiceAccountCreateResponse object { id, api_key, created_at, 3 more }`

  - `id: string`

  - `api_key: object { id, created_at, name, 4 more }  or null`

    - `id: string`

    - `created_at: integer`

      `format: unixtime`

    - `name: string`

    - `object: "organization.project.service_account.api_key"`

      The object type, which is always `organization.project.service_account.api_key`

      - `"organization.project.service_account.api_key"`

    - `value: string`

    - `expires_at: optional integer or null`

      The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

      `format: unixtime`

    - `spend_limit: optional ProjectAPIKeySpendLimit or null`

      Represents a hard spend limit configured for a project API key.

      - `currency: "USD" (default: "USD")`

        The currency for the threshold amount. Currently, only `USD` is supported.

        - `"USD"`

      - `enforcement: object { status }`

        The current enforcement state of the hard spend limit.

        - `status: "inactive" or "enforcing"`

          The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

          - `"inactive"`

          - `"enforcing"`

      - `interval: "month" (default: "month")`

        The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

        - `"month"`

      - `threshold_amount: integer`

        The monthly hard spend limit amount, in USD cents.

  - `created_at: integer`

    `format: unixtime`

  - `name: string`

  - `object: "organization.project.service_account"`

    - `"organization.project.service_account"`

  - `role: "member" or "none"`

    Service accounts created with default project membership have role `member`. Accounts created with `create_service_account_only` have role `none`.

    - `"member"`

    - `"none"`

### Service Account Delete Response

- `ServiceAccountDeleteResponse object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.project.service_account.deleted"`

    - `"organization.project.service_account.deleted"`

# API Keys

## Create an API key for a service account

**post** `/organization/projects/{project_id}/service_accounts/{service_account_id}/api_keys`

Creates an API key for a service account in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `service_account_id: string`

  The ID of the service account.

### Body Parameters

Content type: `application/json`

- `expires_in_seconds: optional integer or null`

  Number of seconds until the API key expires.

  `minimum: 1`, `maximum: 31536000`

- `name: optional string`

  API key name.

- `scopes: optional array of string`

  API key scopes.

- `spend_limit: optional object { currency, interval, threshold_amount }  or null`

  The monthly hard spend limit for the new API key.

  - `currency: "USD" (default: "USD")`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `"USD"`

  - `interval: "month" (default: "month")`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `"month"`

  - `threshold_amount: integer`

    The monthly hard spend limit amount, in USD cents.

    `minimum: 1`

### Returns

- `id: string`

  The identifier of the API key.

- `created_at: integer`

  The Unix timestamp (in seconds) when the API key was created.

  `format: unixtime`

- `name: string`

  The name of the API key.

- `object: "organization.project.service_account.api_key" (default: "organization.project.service_account.api_key")`

  The object type, which is always `organization.project.service_account.api_key`

  - `"organization.project.service_account.api_key"`

- `value: string`

  The unredacted API key value.

- `expires_at: optional integer or null`

  The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

  `format: unixtime`

- `spend_limit: optional ProjectAPIKeySpendLimit or null`

  The hard spend limit for this API key, or null if no limit is configured.

  - `currency: "USD" (default: "USD")`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `"USD"`

  - `enforcement: object { status }`

    The current enforcement state of the hard spend limit.

    - `status: "inactive" or "enforcing"`

      The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

      - `"inactive"`

      - `"enforcing"`

  - `interval: "month" (default: "month")`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `"month"`

  - `threshold_amount: integer`

    The monthly hard spend limit amount, in USD cents.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/service_accounts/svc_acct_abc/api_keys \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "name": "Production App",
      "scopes": ["api.responses.write"]
  }'
```

#### Response example

```json
{
    "object": "organization.project.service_account.api_key",
    "value": "sk-abcdefghijklmnop123",
    "name": "Production App",
    "created_at": 1711471533,
    "id": "key_abc"
}
```

## Domain Types

### API Key Create Response

- `APIKeyCreateResponse object { id, created_at, name, 4 more }`

  - `id: string`

    The identifier of the API key.

  - `created_at: integer`

    The Unix timestamp (in seconds) when the API key was created.

    `format: unixtime`

  - `name: string`

    The name of the API key.

  - `object: "organization.project.service_account.api_key" (default: "organization.project.service_account.api_key")`

    The object type, which is always `organization.project.service_account.api_key`

    - `"organization.project.service_account.api_key"`

  - `value: string`

    The unredacted API key value.

  - `expires_at: optional integer or null`

    The Unix timestamp (in seconds) when the API key expires, or null if it does not expire.

    `format: unixtime`

  - `spend_limit: optional ProjectAPIKeySpendLimit or null`

    The hard spend limit for this API key, or null if no limit is configured.

    - `currency: "USD" (default: "USD")`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

    - `enforcement: object { status }`

      The current enforcement state of the hard spend limit.

      - `status: "inactive" or "enforcing"`

        The status is `enforcing` while the spend limit is blocking requests made with this API key, and `inactive` otherwise.

        - `"inactive"`

        - `"enforcing"`

    - `interval: "month" (default: "month")`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

    - `threshold_amount: integer`

      The monthly hard spend limit amount, in USD cents.

# Service Tier Settings

## Retrieve project service tier settings

**get** `/organization/projects/{project_id}/service_tier_settings`

Retrieve the configured default and enabled service tiers for a project.

### Path Parameters

- `project_id: string`

  The ID of the project

### Returns

- `ProjectServiceTierSettings object { default, enabled_tiers, object }`

  - `default: "standard" or "fast" or "scale"`

    Default tier for requests that omit service_tier or use auto.

    - `"standard"`

    - `"fast"`

    - `"scale"`

  - `enabled_tiers: "all" or array of ProjectOptionalServiceTier`

    Additional service tiers enabled for this project. "all" includes future tiers. An empty array allows only Standard. Organization policy and eligibility still apply.

    - `"all"`

      - `"all"`

    - `array of ProjectOptionalServiceTier`

      - `"flex"`

      - `"fast"`

      - `"ultrafast"`

  - `object: "project.service_tier_settings" (default: "project.service_tier_settings")`

    - `"project.service_tier_settings"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/service_tier_settings \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "project.service_tier_settings",
  "default": "standard",
  "enabled_tiers": "all"
}
```

## Update project service tier settings

**post** `/organization/projects/{project_id}/service_tier_settings`

Update the default or enabled service tiers atomically. Supply at least one field. Omitted fields keep their current values.

### Path Parameters

- `project_id: string`

  The ID of the project

### Body Parameters

Content type: `application/json`

- `default: optional "standard" or "fast" or "scale"`

  Default tier for requests that omit service_tier or use auto.

  - `"standard"`

  - `"fast"`

  - `"scale"`

- `enabled_tiers: optional "all" or array of ProjectOptionalServiceTier`

  Additional service tiers enabled for this project. "all" includes future tiers. An empty array allows only Standard. Organization policy and eligibility still apply.

  - `"all"`

    - `"all"`

  - `array of ProjectOptionalServiceTier`

    - `"flex"`

    - `"fast"`

    - `"ultrafast"`

### Returns

- `ProjectServiceTierSettings object { default, enabled_tiers, object }`

  - `default: "standard" or "fast" or "scale"`

    Default tier for requests that omit service_tier or use auto.

    - `"standard"`

    - `"fast"`

    - `"scale"`

  - `enabled_tiers: "all" or array of ProjectOptionalServiceTier`

    Additional service tiers enabled for this project. "all" includes future tiers. An empty array allows only Standard. Organization policy and eligibility still apply.

    - `"all"`

      - `"all"`

    - `array of ProjectOptionalServiceTier`

      - `"flex"`

      - `"fast"`

      - `"ultrafast"`

  - `object: "project.service_tier_settings" (default: "project.service_tier_settings")`

    - `"project.service_tier_settings"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/service_tier_settings \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"default":"standard","enabled_tiers":[]}'
```

#### Response example

```json
{
  "object": "project.service_tier_settings",
  "default": "standard",
  "enabled_tiers": []
}
```

## Domain Types

### Project Optional Service Tier

- `ProjectOptionalServiceTier = "flex" or "fast" or "ultrafast"`

  - `"flex"`

  - `"fast"`

  - `"ultrafast"`

### Project Service Tier Settings

- `ProjectServiceTierSettings object { default, enabled_tiers, object }`

  - `default: "standard" or "fast" or "scale"`

    Default tier for requests that omit service_tier or use auto.

    - `"standard"`

    - `"fast"`

    - `"scale"`

  - `enabled_tiers: "all" or array of ProjectOptionalServiceTier`

    Additional service tiers enabled for this project. "all" includes future tiers. An empty array allows only Standard. Organization policy and eligibility still apply.

    - `"all"`

      - `"all"`

    - `array of ProjectOptionalServiceTier`

      - `"flex"`

      - `"fast"`

      - `"ultrafast"`

  - `object: "project.service_tier_settings" (default: "project.service_tier_settings")`

    - `"project.service_tier_settings"`

# Spend Alerts

## Create project spend alert

**post** `/organization/projects/{project_id}/spend_alerts`

Creates a project spend alert.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

### Body Parameters

Content type: `application/json`

- `currency: "USD"`

  The currency for the threshold amount.

  - `"USD"`

- `interval: "month"`

  The time interval for evaluating spend against the threshold.

  - `"month"`

- `notification_channel: object { recipients, type, subject_prefix }`

  Email notification settings for a spend alert.

  - `recipients: array of string`

    Email addresses that receive the spend alert notification.

  - `type: "email"`

    The notification channel type. Currently only `email` is supported.

    - `"email"`

  - `subject_prefix: optional string or null`

    Optional subject prefix for alert emails.

- `threshold_amount: integer`

  The alert threshold amount, in cents.

  `minimum: 0`

### Returns

- `ProjectSpendAlert object { id, currency, interval, 3 more }`

  Represents a spend alert configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "project.spend_alert"`

    The object type, which is always `project.spend_alert`.

    - `"project.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/spend_alerts \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "threshold_amount": 100000,
      "currency": "USD",
      "interval": "month",
      "notification_channel": {
          "type": "email",
          "recipients": ["finance@example.com"],
          "subject_prefix": "OpenAI spend alert"
      }
  }'
```

#### Response example

```json
{
    "id": "alert_abc123",
    "object": "project.spend_alert",
    "threshold_amount": 100000,
    "currency": "USD",
    "interval": "month",
    "notification_channel": {
        "type": "email",
        "recipients": ["finance@example.com"],
        "subject_prefix": "OpenAI spend alert"
    }
}
```

## Delete project spend alert

**delete** `/organization/projects/{project_id}/spend_alerts/{alert_id}`

Deletes a project spend alert.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `alert_id: string`

  The ID of the spend alert to delete.

### Returns

- `ProjectSpendAlertDeleted object { id, deleted, object }`

  Confirmation payload returned after deleting a project spend alert.

  - `id: string`

    The deleted spend alert ID.

  - `deleted: boolean`

    Whether the spend alert was deleted.

  - `object: "project.spend_alert.deleted"`

    Always `project.spend_alert.deleted`.

    - `"project.spend_alert.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc/spend_alerts/alert_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "alert_abc123",
    "object": "project.spend_alert.deleted",
    "deleted": true
}
```

## List project spend alerts

**get** `/organization/projects/{project_id}/spend_alerts`

Lists project spend alerts.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the ID of the last spend alert from the previous response to fetch the next page.

- `before: optional string`

  Cursor for pagination. Provide the ID of the first spend alert from the previous response to fetch the previous page.

- `limit: optional integer`

  A limit on the number of spend alerts to return. Defaults to 20.

  `minimum: 0`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "asc")`

  Sort order for the returned spend alerts.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of ProjectSpendAlert`

  Spend alerts returned in the current page.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "project.spend_alert"`

    The object type, which is always `project.spend_alert`.

    - `"project.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

- `first_id: string or null`

  The ID of the first spend alert in this page.

- `has_more: boolean`

  Whether more spend alerts are available when paginating.

- `last_id: string or null`

  The ID of the last spend alert in this page.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/spend_alerts?limit=20&order=asc" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "id": "alert_abc123",
            "object": "project.spend_alert",
            "threshold_amount": 100000,
            "currency": "USD",
            "interval": "month",
            "notification_channel": {
                "type": "email",
                "recipients": ["finance@example.com"],
                "subject_prefix": "OpenAI spend alert"
            }
        }
    ],
    "first_id": "alert_abc123",
    "last_id": "alert_abc123",
    "has_more": false
}
```

## Retrieve project spend alert

**get** `/organization/projects/{project_id}/spend_alerts/{alert_id}`

Retrieves a project spend alert.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `alert_id: string`

  The ID of the spend alert to retrieve.

### Returns

- `ProjectSpendAlert object { id, currency, interval, 3 more }`

  Represents a spend alert configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "project.spend_alert"`

    The object type, which is always `project.spend_alert`.

    - `"project.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/spend_alerts/alert_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "alert_abc123",
    "object": "project.spend_alert",
    "threshold_amount": 150000,
    "currency": "USD",
    "interval": "month",
    "notification_channel": {
        "type": "email",
        "recipients": ["finance@example.com"],
        "subject_prefix": "OpenAI spend alert"
    }
}
```

## Update project spend alert

**post** `/organization/projects/{project_id}/spend_alerts/{alert_id}`

Updates a project spend alert.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `alert_id: string`

  The ID of the spend alert to update.

### Body Parameters

Content type: `application/json`

- `currency: "USD"`

  The currency for the threshold amount.

  - `"USD"`

- `interval: "month"`

  The time interval for evaluating spend against the threshold.

  - `"month"`

- `notification_channel: object { recipients, type, subject_prefix }`

  Email notification settings for a spend alert.

  - `recipients: array of string`

    Email addresses that receive the spend alert notification.

  - `type: "email"`

    The notification channel type. Currently only `email` is supported.

    - `"email"`

  - `subject_prefix: optional string or null`

    Optional subject prefix for alert emails.

- `threshold_amount: integer`

  The alert threshold amount, in cents.

  `minimum: 0`

### Returns

- `ProjectSpendAlert object { id, currency, interval, 3 more }`

  Represents a spend alert configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "project.spend_alert"`

    The object type, which is always `project.spend_alert`.

    - `"project.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/spend_alerts/alert_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "threshold_amount": 150000,
      "currency": "USD",
      "interval": "month",
      "notification_channel": {
          "type": "email",
          "recipients": ["finance@example.com"],
          "subject_prefix": "OpenAI spend alert"
      }
  }'
```

#### Response example

```json
{
    "id": "alert_abc123",
    "object": "project.spend_alert",
    "threshold_amount": 150000,
    "currency": "USD",
    "interval": "month",
    "notification_channel": {
        "type": "email",
        "recipients": ["finance@example.com"],
        "subject_prefix": "OpenAI spend alert"
    }
}
```

## Domain Types

### Project Spend Alert

- `ProjectSpendAlert object { id, currency, interval, 3 more }`

  Represents a spend alert configured at the project level.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "project.spend_alert"`

    The object type, which is always `project.spend_alert`.

    - `"project.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

### Project Spend Alert Deleted

- `ProjectSpendAlertDeleted object { id, deleted, object }`

  Confirmation payload returned after deleting a project spend alert.

  - `id: string`

    The deleted spend alert ID.

  - `deleted: boolean`

    Whether the spend alert was deleted.

  - `object: "project.spend_alert.deleted"`

    Always `project.spend_alert.deleted`.

    - `"project.spend_alert.deleted"`

# Spend Limit

## Delete project spend limit

**delete** `/organization/projects/{project_id}/spend_limit`

Delete a project's hard spend limit.

### Path Parameters

- `project_id: string`

  The ID of the project whose hard spend limit is being managed.

### Returns

- `ProjectSpendLimitDeleted object { deleted, object }`

  Confirmation payload returned after deleting a project hard spend limit.

  - `deleted: boolean`

    Whether the hard spend limit was deleted.

  - `object: "project.spend_limit.deleted" (default: "project.spend_limit.deleted")`

    The object type, which is always `project.spend_limit.deleted`.

    - `"project.spend_limit.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc/spend_limit \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.spend_limit.deleted",
    "deleted": true
}
```

## Get project spend limit

**get** `/organization/projects/{project_id}/spend_limit`

Get a project's hard spend limit.

### Path Parameters

- `project_id: string`

  The ID of the project whose hard spend limit is being managed.

### Returns

- `ProjectSpendLimit object { currency, enforcement, interval, 3 more }`

  Represents a hard spend limit configured at the project level.

  - `currency: string or "USD"`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `string`

    - `"USD"`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

  - `enforcement: object { status }`

    The current enforcement state of the hard spend limit.

    - `status: string or "inactive" or "enforcing"`

      Whether the hard spend limit is currently enforcing.

      - `string`

      - `APIKeySpendLimitEnforcementStatus = "inactive" or "enforcing"`

        Whether the hard spend limit is currently enforcing.

        - `"inactive"`

        - `"enforcing"`

  - `interval: string or "month"`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `string`

    - `"month"`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notifications sent when the hard spend limit is reached.

    - `recipients: array of string`

    - `type: "email" (default: "email")`

      - `"email"`

    - `subject_prefix: optional string or null`

  - `object: "project.spend_limit" (default: "project.spend_limit")`

    The object type, which is always `project.spend_limit`.

    - `"project.spend_limit"`

  - `threshold_amount: integer`

    The hard spend limit amount, in cents.

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/spend_limit \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "project.spend_limit",
    "threshold_amount": 10000,
    "currency": "USD",
    "interval": "month",
    "enforcement": {
        "status": "enforcing"
    }
}
```

## Update project spend limit

**post** `/organization/projects/{project_id}/spend_limit`

Create or replace a project's hard spend limit.

### Path Parameters

- `project_id: string`

  The ID of the project whose hard spend limit is being managed.

### Body Parameters

Content type: `application/json`

- `currency: "USD"`

  The currency for the threshold amount. Currently, only `USD` is supported.

  - `"USD"`

- `interval: "month"`

  The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

  - `"month"`

- `threshold_amount: integer`

  The hard spend limit amount, in cents.

  `minimum: 1`

- `notification_channel: optional object { type, recipients, subject_prefix }  or null`

  Configure email notifications when the spend limit is reached. Leave this out to keep the current settings, or send null to reset to owner-only notifications.

  - `type: "email" (default: "email")`

    - `"email"`

  - `recipients: optional array of string`

    Additional email recipients. Omit to keep them unchanged; send [] to clear them.

  - `subject_prefix: optional string or null`

    Email subject prefix. Omit to keep it unchanged; send null or an empty string to clear it.

### Returns

- `ProjectSpendLimit object { currency, enforcement, interval, 3 more }`

  Represents a hard spend limit configured at the project level.

  - `currency: string or "USD"`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `string`

    - `"USD"`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

  - `enforcement: object { status }`

    The current enforcement state of the hard spend limit.

    - `status: string or "inactive" or "enforcing"`

      Whether the hard spend limit is currently enforcing.

      - `string`

      - `APIKeySpendLimitEnforcementStatus = "inactive" or "enforcing"`

        Whether the hard spend limit is currently enforcing.

        - `"inactive"`

        - `"enforcing"`

  - `interval: string or "month"`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `string`

    - `"month"`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notifications sent when the hard spend limit is reached.

    - `recipients: array of string`

    - `type: "email" (default: "email")`

      - `"email"`

    - `subject_prefix: optional string or null`

  - `object: "project.spend_limit" (default: "project.spend_limit")`

    The object type, which is always `project.spend_limit`.

    - `"project.spend_limit"`

  - `threshold_amount: integer`

    The hard spend limit amount, in cents.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/spend_limit \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "threshold_amount": 10000,
      "currency": "USD",
      "interval": "month"
  }'
```

#### Response example

```json
{
    "object": "project.spend_limit",
    "threshold_amount": 10000,
    "currency": "USD",
    "interval": "month",
    "enforcement": {
        "status": "enforcing"
    }
}
```

## Domain Types

### Project Spend Limit

- `ProjectSpendLimit object { currency, enforcement, interval, 3 more }`

  Represents a hard spend limit configured at the project level.

  - `currency: string or "USD"`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `string`

    - `"USD"`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

  - `enforcement: object { status }`

    The current enforcement state of the hard spend limit.

    - `status: string or "inactive" or "enforcing"`

      Whether the hard spend limit is currently enforcing.

      - `string`

      - `APIKeySpendLimitEnforcementStatus = "inactive" or "enforcing"`

        Whether the hard spend limit is currently enforcing.

        - `"inactive"`

        - `"enforcing"`

  - `interval: string or "month"`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `string`

    - `"month"`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notifications sent when the hard spend limit is reached.

    - `recipients: array of string`

    - `type: "email" (default: "email")`

      - `"email"`

    - `subject_prefix: optional string or null`

  - `object: "project.spend_limit" (default: "project.spend_limit")`

    The object type, which is always `project.spend_limit`.

    - `"project.spend_limit"`

  - `threshold_amount: integer`

    The hard spend limit amount, in cents.

### Project Spend Limit Deleted

- `ProjectSpendLimitDeleted object { deleted, object }`

  Confirmation payload returned after deleting a project hard spend limit.

  - `deleted: boolean`

    Whether the hard spend limit was deleted.

  - `object: "project.spend_limit.deleted" (default: "project.spend_limit.deleted")`

    The object type, which is always `project.spend_limit.deleted`.

    - `"project.spend_limit.deleted"`

# Text Watermarking

## Get project text watermarking settings

**get** `/organization/projects/{project_id}/text_watermarking`

Get a project's effective text watermarking model selection. If the project cannot see all selected fine-tuned models, the read fails with HTTP 409 and `error.code` set to `text_watermarking_selection_incomplete`. Restore access to read the full list. The saved selection stays intact. Available only to organizations enabled for text watermarking. Otherwise, returns HTTP 403 with code text_watermarking_unavailable, even with a valid Admin API key.

### Path Parameters

- `project_id: string`

### Returns

- `ProjectTextWatermarking object { enabled_model_ids, object, source }`

  - `enabled_model_ids: array of string`

  - `object: "project.text_watermarking" (default: "project.text_watermarking")`

    - `"project.text_watermarking"`

  - `source: "organization_default" or "project_override"`

    - `"organization_default"`

    - `"project_override"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/$PROJECT_ID/text_watermarking \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "enabled_model_ids": [
    "string"
  ],
  "object": "project.text_watermarking",
  "source": "organization_default"
}
```

## Update project text watermarking settings

**post** `/organization/projects/{project_id}/text_watermarking`

Replace a project's text watermarking selection or restore the organization default. The bare model ID covers every `service_tier` except `ultrafast`, including `default`, `flex`, `fast`, and `priority`. For `auto`, the resolved tier determines the selection. To enable both regular and ultrafast requests where supported, send `{"enabled_model_ids": ["gpt-6.2-sol", "gpt-6.2-sol (ultrafast)"]}`. Use the suffix only in watermarking settings. Keep the bare model ID in generation requests. An empty object reads the current settings without changing them. If the project cannot see all selected fine-tuned models, the read fails with HTTP 409 and `error.code` set to `text_watermarking_selection_incomplete`. Restore access to read the full list. The saved selection stays intact. A concurrent write can also return HTTP 409 with a null error code. In that case, read the latest settings and retry. Available only to organizations enabled for text watermarking. Otherwise, returns HTTP 403 with code text_watermarking_unavailable, even with a valid Admin API key.

### Path Parameters

- `project_id: string`

### Body Parameters

Content type: `application/json`

- `enabled_model_ids: optional array of string`

  Replace the selected model IDs. An empty list disables watermarking. Accepts at most 100 distinct model IDs; duplicates are ignored.

- `source: optional "organization_default" or "project_override"`

  Use organization_default to restore inheritance without enabled_model_ids. Use project_override with enabled_model_ids to create an override. A model list without source also creates an override.

  - `"organization_default"`

  - `"project_override"`

### Returns

- `ProjectTextWatermarking object { enabled_model_ids, object, source }`

  - `enabled_model_ids: array of string`

  - `object: "project.text_watermarking" (default: "project.text_watermarking")`

    - `"project.text_watermarking"`

  - `source: "organization_default" or "project_override"`

    - `"organization_default"`

    - `"project_override"`

### Example

```http
curl https://api.openai.com/v1/organization/projects/$PROJECT_ID/text_watermarking \
    -H 'Content-Type: application/json' \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
    -d '{}'
```

#### 200 — Example

```json
{
  "enabled_model_ids": [
    "string"
  ],
  "object": "project.text_watermarking",
  "source": "organization_default"
}
```

## Domain Types

### Project Text Watermarking

- `ProjectTextWatermarking object { enabled_model_ids, object, source }`

  - `enabled_model_ids: array of string`

  - `object: "project.text_watermarking" (default: "project.text_watermarking")`

    - `"project.text_watermarking"`

  - `source: "organization_default" or "project_override"`

    - `"organization_default"`

    - `"project_override"`

# Users

## Create project user

**post** `/organization/projects/{project_id}/users`

Adds a user to the project. Users must already be members of the organization to be added to a project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Body Parameters

Content type: `application/json`

- `role: string`

  `owner` or `member`

- `email: optional string or null`

  Email of the user to add.

- `user_id: optional string or null`

  The ID of the user.

### Returns

- `ProjectUser object { id, added_at, object, 3 more }`

  Represents an individual user in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the project was added.

    `format: unixtime`

  - `object: "organization.project.user"`

    The object type, which is always `organization.project.user`

    - `"organization.project.user"`

  - `role: string`

    `owner` or `member`

  - `email: optional string or null`

    The email address of the user

  - `name: optional string or null`

    The name of the user

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/users \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "user_id": "user_abc",
      "role": "member"
  }'
```

#### Response example

```json
{
    "object": "organization.project.user",
    "id": "user_abc",
    "email": "user@example.com",
    "role": "owner",
    "added_at": 1711471533
}
```

## Delete project user

**delete** `/organization/projects/{project_id}/users/{user_id}`

Deletes a user from the project.

Returns confirmation of project user deletion, or an error if the project is
archived (archived projects have no users).

### Path Parameters

- `project_id: string`

  The ID of the project.

- `user_id: string`

  The ID of the user.

### Returns

- `id: string`

- `deleted: boolean`

- `object: "organization.project.user.deleted"`

  - `"organization.project.user.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/projects/proj_abc/users/user_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.user.deleted",
    "id": "user_abc",
    "deleted": true
}
```

## List project users

**get** `/organization/projects/{project_id}/users`

Returns a list of users in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

### Returns

- `data: array of ProjectUser`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the project was added.

    `format: unixtime`

  - `object: "organization.project.user"`

    The object type, which is always `organization.project.user`

    - `"organization.project.user"`

  - `role: string`

    `owner` or `member`

  - `email: optional string or null`

    The email address of the user

  - `name: optional string or null`

    The name of the user

- `has_more: boolean`

- `object: string`

- `first_id: optional string or null`

- `last_id: optional string or null`

### Example

```http
curl "https://api.openai.com/v1/organization/projects/proj_abc/users?after=user_abc&limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "organization.project.user",
            "id": "user_abc",
            "name": "First Last",
            "email": "user@example.com",
            "role": "owner",
            "added_at": 1711471533
        }
    ],
    "first_id": "user-abc",
    "last_id": "user-xyz",
    "has_more": false
}
```

## Retrieve project user

**get** `/organization/projects/{project_id}/users/{user_id}`

Retrieves a user in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `user_id: string`

  The ID of the user.

### Returns

- `ProjectUser object { id, added_at, object, 3 more }`

  Represents an individual user in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the project was added.

    `format: unixtime`

  - `object: "organization.project.user"`

    The object type, which is always `organization.project.user`

    - `"organization.project.user"`

  - `role: string`

    `owner` or `member`

  - `email: optional string or null`

    The email address of the user

  - `name: optional string or null`

    The name of the user

### Example

```http
curl https://api.openai.com/v1/organization/projects/proj_abc/users/user_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.project.user",
    "id": "user_abc",
    "name": "First Last",
    "email": "user@example.com",
    "role": "owner",
    "added_at": 1711471533
}
```

## Modify project user

**post** `/organization/projects/{project_id}/users/{user_id}`

Modifies a user's role in the project.

### Path Parameters

- `project_id: string`

  The ID of the project.

- `user_id: string`

  The ID of the user.

### Body Parameters

Content type: `application/json`

- `role: optional string or null`

  `owner` or `member`

### Returns

- `ProjectUser object { id, added_at, object, 3 more }`

  Represents an individual user in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the project was added.

    `format: unixtime`

  - `object: "organization.project.user"`

    The object type, which is always `organization.project.user`

    - `"organization.project.user"`

  - `role: string`

    `owner` or `member`

  - `email: optional string or null`

    The email address of the user

  - `name: optional string or null`

    The name of the user

### Example

```http
curl -X POST https://api.openai.com/v1/organization/projects/proj_abc/users/user_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role": "owner"
  }'
```

#### Response example

```json
{
    "object": "organization.project.user",
    "id": "user_abc",
    "name": "First Last",
    "email": "user@example.com",
    "role": "owner",
    "added_at": 1711471533
}
```

## Domain Types

### Project User

- `ProjectUser object { id, added_at, object, 3 more }`

  Represents an individual user in a project.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the project was added.

    `format: unixtime`

  - `object: "organization.project.user"`

    The object type, which is always `organization.project.user`

    - `"organization.project.user"`

  - `role: string`

    `owner` or `member`

  - `email: optional string or null`

    The email address of the user

  - `name: optional string or null`

    The name of the user

### User Delete Response

- `UserDeleteResponse object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.project.user.deleted"`

    - `"organization.project.user.deleted"`

# Roles

## Assign project role to user

**post** `/projects/{project_id}/users/{user_id}/roles`

Assigns a project role to a user within a project.

### Path Parameters

- `project_id: string`

  The ID of the project to update.

- `user_id: string`

  The ID of the user that should receive the project role.

### Body Parameters

Content type: `application/json`

- `role_id: string`

  Identifier of the role to assign.

### Returns

- `object: "user.role"`

  Always `user.role`.

  - `"user.role"`

- `role: Role`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

- `user: OrganizationUser`

  Represents an individual `user` within an organization.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the user was added.

    `format: unixtime`

  - `object: "organization.user"`

    The object type, which is always `organization.user`

    - `"organization.user"`

  - `api_key_last_used_at: optional integer or null`

    The Unix timestamp (in seconds) of the user's last API key usage.

    `format: unixtime`

  - `created: optional integer`

    The Unix timestamp (in seconds) of when the user was created.

    `format: unixtime`

  - `developer_persona: optional string or null`

    The developer persona metadata for the user.

  - `email: optional string or null`

    The email address of the user

  - `is_default: optional boolean`

    Whether this is the organization's default user.

  - `is_scale_tier_authorized_purchaser: optional boolean or null`

    Whether the user is an authorized purchaser for Scale Tier.

  - `is_scim_managed: optional boolean`

    Whether the user is managed through SCIM.

  - `is_service_account: optional boolean`

    Whether the user is a service account.

  - `name: optional string or null`

    The name of the user

  - `projects: optional object { data, object }  or null`

    Projects associated with the user, if included.

    - `data: array of object { id, name, role }`

      - `id: optional string or null`

      - `name: optional string or null`

      - `role: optional string or null`

    - `object: "list"`

      - `"list"`

  - `role: optional string or null`

    `owner` or `reader`

  - `technical_level: optional string or null`

    The technical level metadata for the user.

  - `user: optional object { id, object, banned, 5 more }`

    Nested user details.

    - `id: string`

    - `object: "user"`

      - `"user"`

    - `banned: optional boolean or null`

    - `banned_at: optional integer or null`

      `format: unixtime`

    - `email: optional string or null`

    - `enabled: optional boolean or null`

    - `name: optional string or null`

    - `picture: optional string or null`

### Example

```http
curl -X POST https://api.openai.com/v1/projects/proj_abc123/users/user_abc123/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role_id": "role_01J1F8PROJ"
  }'
```

#### Response example

```json
{
    "object": "user.role",
    "user": {
        "object": "organization.user",
        "id": "user_abc123",
        "name": "Ada Lovelace",
        "email": "ada@example.com",
        "role": "owner",
        "added_at": 1711470000
    },
    "role": {
        "object": "role",
        "id": "role_01J1F8PROJ",
        "name": "API Project Key Manager",
        "description": "Allows managing API keys for the project",
        "permissions": [
            "api.organization.projects.api_keys.read",
            "api.organization.projects.api_keys.write"
        ],
        "resource_type": "api.project",
        "predefined_role": false
    }
}
```

## Unassign project role from user

**delete** `/projects/{project_id}/users/{user_id}/roles/{role_id}`

Unassigns a project role from a user within a project.

### Path Parameters

- `project_id: string`

  The ID of the project to modify.

- `user_id: string`

  The ID of the user whose project role assignment should be removed.

- `role_id: string`

  The ID of the project role to remove from the user.

### Returns

- `deleted: boolean`

  Whether the assignment was removed.

- `object: string`

  Identifier for the deleted assignment, such as `group.role.deleted` or `user.role.deleted`.

### Example

```http
curl -X DELETE https://api.openai.com/v1/projects/proj_abc123/users/user_abc123/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "user.role.deleted",
    "deleted": true
}
```

## List project user role assignments

**get** `/projects/{project_id}/users/{user_id}/roles`

Lists the project roles assigned to a user within a project.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

- `user_id: string`

  The ID of the user to inspect.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the value from the previous response's `next` field to continue listing project roles.

- `limit: optional integer`

  A limit on the number of project role assignments to return.

  `minimum: 0`, `maximum: 1000`

- `order: optional "asc" or "desc"`

  Sort order for the returned project roles.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of object { id, assignment_sources, created_at, 9 more }`

  Role assignments returned in the current page.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

- `has_more: boolean`

  Whether additional assignments are available when paginating.

- `next: string or null`

  Cursor to fetch the next page of results, or `null` when there are no more assignments.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/projects/proj_abc123/users/user_abc123/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "id": "role_01J1F8PROJ",
            "name": "API Project Key Manager",
            "permissions": [
                "api.organization.projects.api_keys.read",
                "api.organization.projects.api_keys.write"
            ],
            "resource_type": "api.project",
            "predefined_role": false,
            "description": "Allows managing API keys for the project",
            "created_at": 1711471533,
            "updated_at": 1711472599,
            "created_by": "user_abc123",
            "created_by_user_obj": {
                "id": "user_abc123",
                "name": "Ada Lovelace",
                "email": "ada@example.com"
            },
            "metadata": {},
            "assignment_sources": [
                {
                    "principal_id": "user_abc123",
                    "principal_type": "user"
                }
            ]
        }
    ],
    "has_more": false,
    "next": null
}
```

## Retrieve project user role

**get** `/projects/{project_id}/users/{user_id}/roles/{role_id}`

Retrieves a project role assigned to a user.

### Path Parameters

- `project_id: string`

  The ID of the project to inspect.

- `user_id: string`

  The ID of the user to inspect.

- `role_id: string`

  The ID of the project role to retrieve for the user.

### Returns

- `id: string`

  Identifier for the role.

- `assignment_sources: array of object { principal_id, principal_type }  or null`

  Principals from which the role assignment is inherited, when available.

  - `principal_id: string`

  - `principal_type: string`

- `created_at: integer or null`

  When the role was created.

  `format: unixtime`

- `created_by: string or null`

  Identifier of the actor who created the role.

- `created_by_user_obj: map[unknown] or null`

  User details for the actor that created the role, when available.

- `description: string or null`

  Description of the role.

- `metadata: map[unknown] or null`

  Arbitrary metadata stored on the role.

- `name: string`

  Name of the role.

- `permissions: array of string`

  Permissions associated with the role.

- `predefined_role: boolean`

  Whether the role is predefined by OpenAI.

- `resource_type: string`

  Resource type the role applies to.

- `updated_at: integer or null`

  When the role was last updated.

  `format: unixtime`

### Example

```http
curl https://api.openai.com/v1/projects/proj_abc123/users/user_abc123/roles/role_01J1F8PROJ \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "role_01J1F8PROJ",
    "name": "API Project Key Manager",
    "permissions": [
        "api.organization.projects.api_keys.read",
        "api.organization.projects.api_keys.write"
    ],
    "resource_type": "api.project",
    "predefined_role": false,
    "description": "Allows managing API keys for the project",
    "created_at": 1711471533,
    "updated_at": 1711472599,
    "created_by": "user_abc123",
    "created_by_user_obj": null,
    "metadata": {},
    "assignment_sources": null
}
```

## Domain Types

### Role Create Response

- `RoleCreateResponse object { object, role, user }`

  Role assignment linking a user to a role.

  - `object: "user.role"`

    Always `user.role`.

    - `"user.role"`

  - `role: Role`

    Details about a role that can be assigned through the public Roles API.

    - `id: string`

      Identifier for the role.

    - `description: string or null`

      Optional description of the role.

    - `name: string`

      Unique name for the role.

    - `object: "role"`

      Always `role`.

      - `"role"`

    - `permissions: array of string`

      Permissions granted by the role.

    - `predefined_role: boolean`

      Whether the role is predefined and managed by OpenAI.

    - `resource_type: string`

      Resource type the role is bound to (for example `api.organization` or `api.project`).

  - `user: OrganizationUser`

    Represents an individual `user` within an organization.

    - `id: string`

      The identifier, which can be referenced in API endpoints

    - `added_at: integer`

      The Unix timestamp (in seconds) of when the user was added.

      `format: unixtime`

    - `object: "organization.user"`

      The object type, which is always `organization.user`

      - `"organization.user"`

    - `api_key_last_used_at: optional integer or null`

      The Unix timestamp (in seconds) of the user's last API key usage.

      `format: unixtime`

    - `created: optional integer`

      The Unix timestamp (in seconds) of when the user was created.

      `format: unixtime`

    - `developer_persona: optional string or null`

      The developer persona metadata for the user.

    - `email: optional string or null`

      The email address of the user

    - `is_default: optional boolean`

      Whether this is the organization's default user.

    - `is_scale_tier_authorized_purchaser: optional boolean or null`

      Whether the user is an authorized purchaser for Scale Tier.

    - `is_scim_managed: optional boolean`

      Whether the user is managed through SCIM.

    - `is_service_account: optional boolean`

      Whether the user is a service account.

    - `name: optional string or null`

      The name of the user

    - `projects: optional object { data, object }  or null`

      Projects associated with the user, if included.

      - `data: array of object { id, name, role }`

        - `id: optional string or null`

        - `name: optional string or null`

        - `role: optional string or null`

      - `object: "list"`

        - `"list"`

    - `role: optional string or null`

      `owner` or `reader`

    - `technical_level: optional string or null`

      The technical level metadata for the user.

    - `user: optional object { id, object, banned, 5 more }`

      Nested user details.

      - `id: string`

      - `object: "user"`

        - `"user"`

      - `banned: optional boolean or null`

      - `banned_at: optional integer or null`

        `format: unixtime`

      - `email: optional string or null`

      - `enabled: optional boolean or null`

      - `name: optional string or null`

      - `picture: optional string or null`

### Role Delete Response

- `RoleDeleteResponse object { deleted, object }`

  Confirmation payload returned after unassigning a role.

  - `deleted: boolean`

    Whether the assignment was removed.

  - `object: string`

    Identifier for the deleted assignment, such as `group.role.deleted` or `user.role.deleted`.

### Role List Response

- `RoleListResponse object { id, assignment_sources, created_at, 9 more }`

  Detailed information about a role assignment entry returned when listing assignments.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

### Role Retrieve Response

- `RoleRetrieveResponse object { id, assignment_sources, created_at, 9 more }`

  Detailed information about a role assignment entry returned when listing assignments.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

# Roles

## Create organization role

**post** `/organization/roles`

Creates a custom role for the organization.

### Body Parameters

Content type: `application/json`

- `permissions: array of string`

  Permissions to grant to the role.

- `role_name: string`

  Unique name for the role.

- `description: optional string or null`

  Optional description of the role.

### Returns

- `Role object { id, description, name, 4 more }`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

### Example

```http
curl -X POST https://api.openai.com/v1/organization/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role_name": "API Group Manager",
      "permissions": [
          "api.groups.read",
          "api.groups.write"
      ],
      "description": "Allows managing organization groups"
  }'
```

#### Response example

```json
{
    "object": "role",
    "id": "role_01J1F8ROLE01",
    "name": "API Group Manager",
    "description": "Allows managing organization groups",
    "permissions": [
        "api.groups.read",
        "api.groups.write"
    ],
    "resource_type": "api.organization",
    "predefined_role": false
}
```

## Delete organization role

**delete** `/organization/roles/{role_id}`

Deletes a custom role from the organization.

### Path Parameters

- `role_id: string`

  The ID of the role to delete.

### Returns

- `id: string`

  Identifier of the deleted role.

- `deleted: boolean`

  Whether the role was deleted.

- `object: "role.deleted"`

  Always `role.deleted`.

  - `"role.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/roles/role_01J1F8ROLE01 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "role.deleted",
    "id": "role_01J1F8ROLE01",
    "deleted": true
}
```

## List organization roles

**get** `/organization/roles`

Lists the roles configured for the organization.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the value from the previous response's `next` field to continue listing roles.

- `limit: optional integer (default: 1000)`

  A limit on the number of roles to return. Defaults to 1000.

  `minimum: 0`, `maximum: 1000`

- `order: optional "asc" or "desc" (default: "asc")`

  Sort order for the returned roles.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of Role`

  Roles returned in the current page.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

- `has_more: boolean`

  Whether more roles are available when paginating.

- `next: string or null`

  Cursor to fetch the next page of results, or `null` when there are no additional roles.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl "https://api.openai.com/v1/organization/roles?limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "role",
            "id": "role_01J1F8ROLE01",
            "name": "API Group Manager",
            "description": "Allows managing organization groups",
            "permissions": [
                "api.groups.read",
                "api.groups.write"
            ],
            "resource_type": "api.organization",
            "predefined_role": false
        }
    ],
    "has_more": false,
    "next": null
}
```

## Retrieve organization role

**get** `/organization/roles/{role_id}`

Retrieves an organization role.

### Path Parameters

- `role_id: string`

  The ID of the role to retrieve.

### Returns

- `Role object { id, description, name, 4 more }`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

### Example

```http
curl https://api.openai.com/v1/organization/roles/role_01J1F8ROLE01 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "role",
    "id": "role_01J1F8ROLE01",
    "name": "API Group Manager",
    "description": "Allows managing organization groups",
    "permissions": [
        "api.groups.read",
        "api.groups.write"
    ],
    "resource_type": "api.organization",
    "predefined_role": false
}
```

## Update organization role

**post** `/organization/roles/{role_id}`

Updates an existing organization role.

### Path Parameters

- `role_id: string`

  The ID of the role to update.

### Body Parameters

Content type: `application/json`

- `description: optional string or null`

  New description for the role.

- `permissions: optional array of string or null`

  Updated set of permissions for the role.

- `role_name: optional string or null`

  New name for the role.

### Returns

- `Role object { id, description, name, 4 more }`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

### Example

```http
curl -X POST https://api.openai.com/v1/organization/roles/role_01J1F8ROLE01 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role_name": "API Group Manager",
      "permissions": [
          "api.groups.read",
          "api.groups.write"
      ],
      "description": "Allows managing organization groups"
  }'
```

#### Response example

```json
{
    "object": "role",
    "id": "role_01J1F8ROLE01",
    "name": "API Group Manager",
    "description": "Allows managing organization groups",
    "permissions": [
        "api.groups.read",
        "api.groups.write"
    ],
    "resource_type": "api.organization",
    "predefined_role": false
}
```

## Domain Types

### Role

- `Role object { id, description, name, 4 more }`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

### Role Delete Response

- `RoleDeleteResponse object { id, deleted, object }`

  Confirmation payload returned after deleting a role.

  - `id: string`

    Identifier of the deleted role.

  - `deleted: boolean`

    Whether the role was deleted.

  - `object: "role.deleted"`

    Always `role.deleted`.

    - `"role.deleted"`

# Service Tier Settings

## Retrieve organization service tier settings

**get** `/organization/service_tier_settings`

Retrieve the enabled tiers for the organization bound to the Admin API key.

### Returns

- `OrganizationServiceTierSettings object { enabled_tiers, object }`

  - `enabled_tiers: "all" or array of ProjectOptionalServiceTier`

    Additional service tiers that requests in this organization can use. Use `"all"` to allow current and future tiers, or `[]` to allow only Standard. Project settings and tier eligibility still apply.

    - `"all"`

      - `"all"`

    - `array of ProjectOptionalServiceTier`

      - `"flex"`

      - `"fast"`

      - `"ultrafast"`

  - `object: "organization.service_tier_settings" (default: "organization.service_tier_settings")`

    - `"organization.service_tier_settings"`

### Example

```http
curl https://api.openai.com/v1/organization/service_tier_settings \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "enabled_tiers": "all",
  "object": "organization.service_tier_settings"
}
```

## Update organization service tier settings

**post** `/organization/service_tier_settings`

Choose which service tiers requests in this organization can use. Requires organization.read and organization.write. See [`service_tier` in the Responses API](https://developers.openai.com/api/reference/resources/responses/methods/create).

### Body Parameters

Content type: `application/json`

- `enabled_tiers: "all" or array of ProjectOptionalServiceTier`

  Additional service tiers that requests in this organization can use. Use `"all"` to allow current and future tiers, or `[]` to allow only Standard. Project settings and tier eligibility still apply.

  - `"all"`

    - `"all"`

  - `array of ProjectOptionalServiceTier`

    - `"flex"`

    - `"fast"`

    - `"ultrafast"`

### Returns

- `OrganizationServiceTierSettings object { enabled_tiers, object }`

  - `enabled_tiers: "all" or array of ProjectOptionalServiceTier`

    Additional service tiers that requests in this organization can use. Use `"all"` to allow current and future tiers, or `[]` to allow only Standard. Project settings and tier eligibility still apply.

    - `"all"`

      - `"all"`

    - `array of ProjectOptionalServiceTier`

      - `"flex"`

      - `"fast"`

      - `"ultrafast"`

  - `object: "organization.service_tier_settings" (default: "organization.service_tier_settings")`

    - `"organization.service_tier_settings"`

### Example

```http
curl https://api.openai.com/v1/organization/service_tier_settings \
    -H 'Content-Type: application/json' \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
    -d '{
          "enabled_tiers": "all"
        }'
```

#### 200 — Example

```json
{
  "enabled_tiers": "all",
  "object": "organization.service_tier_settings"
}
```

## Domain Types

### Organization Service Tier Settings

- `OrganizationServiceTierSettings object { enabled_tiers, object }`

  - `enabled_tiers: "all" or array of ProjectOptionalServiceTier`

    Additional service tiers that requests in this organization can use. Use `"all"` to allow current and future tiers, or `[]` to allow only Standard. Project settings and tier eligibility still apply.

    - `"all"`

      - `"all"`

    - `array of ProjectOptionalServiceTier`

      - `"flex"`

      - `"fast"`

      - `"ultrafast"`

  - `object: "organization.service_tier_settings" (default: "organization.service_tier_settings")`

    - `"organization.service_tier_settings"`

# Spend Alerts

## Create organization spend alert

**post** `/organization/spend_alerts`

Creates an organization spend alert.

### Body Parameters

Content type: `application/json`

- `currency: "USD"`

  The currency for the threshold amount.

  - `"USD"`

- `interval: "month"`

  The time interval for evaluating spend against the threshold.

  - `"month"`

- `notification_channel: object { recipients, type, subject_prefix }`

  Email notification settings for a spend alert.

  - `recipients: array of string`

    Email addresses that receive the spend alert notification.

  - `type: "email"`

    The notification channel type. Currently only `email` is supported.

    - `"email"`

  - `subject_prefix: optional string or null`

    Optional subject prefix for alert emails.

- `threshold_amount: integer`

  The alert threshold amount, in cents.

  `minimum: 0`

### Returns

- `OrganizationSpendAlert object { id, currency, interval, 3 more }`

  Represents a spend alert configured at the organization level.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "organization.spend_alert"`

    The object type, which is always `organization.spend_alert`.

    - `"organization.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/spend_alerts \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "threshold_amount": 100000,
      "currency": "USD",
      "interval": "month",
      "notification_channel": {
          "type": "email",
          "recipients": ["finance@example.com"],
          "subject_prefix": "OpenAI spend alert"
      }
  }'
```

#### Response example

```json
{
    "id": "alert_abc123",
    "object": "organization.spend_alert",
    "threshold_amount": 100000,
    "currency": "USD",
    "interval": "month",
    "notification_channel": {
        "type": "email",
        "recipients": ["finance@example.com"],
        "subject_prefix": "OpenAI spend alert"
    }
}
```

## Delete organization spend alert

**delete** `/organization/spend_alerts/{alert_id}`

Deletes an organization spend alert.

### Path Parameters

- `alert_id: string`

  The ID of the spend alert to delete.

### Returns

- `OrganizationSpendAlertDeleted object { id, deleted, object }`

  Confirmation payload returned after deleting an organization spend alert.

  - `id: string`

    The deleted spend alert ID.

  - `deleted: boolean`

    Whether the spend alert was deleted.

  - `object: "organization.spend_alert.deleted"`

    Always `organization.spend_alert.deleted`.

    - `"organization.spend_alert.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/spend_alerts/alert_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "alert_abc123",
    "object": "organization.spend_alert.deleted",
    "deleted": true
}
```

## List organization spend alerts

**get** `/organization/spend_alerts`

Lists organization spend alerts.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the ID of the last spend alert from the previous response to fetch the next page.

- `before: optional string`

  Cursor for pagination. Provide the ID of the first spend alert from the previous response to fetch the previous page.

- `limit: optional integer`

  A limit on the number of spend alerts to return. Defaults to 20.

  `minimum: 0`, `maximum: 100`

- `order: optional "asc" or "desc" (default: "asc")`

  Sort order for the returned spend alerts.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of OrganizationSpendAlert`

  Spend alerts returned in the current page.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "organization.spend_alert"`

    The object type, which is always `organization.spend_alert`.

    - `"organization.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

- `first_id: string or null`

  The ID of the first spend alert in this page.

- `has_more: boolean`

  Whether more spend alerts are available when paginating.

- `last_id: string or null`

  The ID of the last spend alert in this page.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl "https://api.openai.com/v1/organization/spend_alerts?limit=20&order=asc" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "id": "alert_abc123",
            "object": "organization.spend_alert",
            "threshold_amount": 100000,
            "currency": "USD",
            "interval": "month",
            "notification_channel": {
                "type": "email",
                "recipients": ["finance@example.com"],
                "subject_prefix": "OpenAI spend alert"
            }
        }
    ],
    "first_id": "alert_abc123",
    "last_id": "alert_abc123",
    "has_more": false
}
```

## Retrieve organization spend alert

**get** `/organization/spend_alerts/{alert_id}`

Retrieves an organization spend alert.

### Path Parameters

- `alert_id: string`

  The ID of the spend alert to retrieve.

### Returns

- `OrganizationSpendAlert object { id, currency, interval, 3 more }`

  Represents a spend alert configured at the organization level.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "organization.spend_alert"`

    The object type, which is always `organization.spend_alert`.

    - `"organization.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

### Example

```http
curl https://api.openai.com/v1/organization/spend_alerts/alert_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "alert_abc123",
    "object": "organization.spend_alert",
    "threshold_amount": 150000,
    "currency": "USD",
    "interval": "month",
    "notification_channel": {
        "type": "email",
        "recipients": ["finance@example.com"],
        "subject_prefix": "OpenAI spend alert"
    }
}
```

## Update organization spend alert

**post** `/organization/spend_alerts/{alert_id}`

Updates an organization spend alert.

### Path Parameters

- `alert_id: string`

  The ID of the spend alert to update.

### Body Parameters

Content type: `application/json`

- `currency: "USD"`

  The currency for the threshold amount.

  - `"USD"`

- `interval: "month"`

  The time interval for evaluating spend against the threshold.

  - `"month"`

- `notification_channel: object { recipients, type, subject_prefix }`

  Email notification settings for a spend alert.

  - `recipients: array of string`

    Email addresses that receive the spend alert notification.

  - `type: "email"`

    The notification channel type. Currently only `email` is supported.

    - `"email"`

  - `subject_prefix: optional string or null`

    Optional subject prefix for alert emails.

- `threshold_amount: integer`

  The alert threshold amount, in cents.

  `minimum: 0`

### Returns

- `OrganizationSpendAlert object { id, currency, interval, 3 more }`

  Represents a spend alert configured at the organization level.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "organization.spend_alert"`

    The object type, which is always `organization.spend_alert`.

    - `"organization.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/spend_alerts/alert_abc123 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "threshold_amount": 150000,
      "currency": "USD",
      "interval": "month",
      "notification_channel": {
          "type": "email",
          "recipients": ["finance@example.com"],
          "subject_prefix": "OpenAI spend alert"
      }
  }'
```

#### Response example

```json
{
    "id": "alert_abc123",
    "object": "organization.spend_alert",
    "threshold_amount": 150000,
    "currency": "USD",
    "interval": "month",
    "notification_channel": {
        "type": "email",
        "recipients": ["finance@example.com"],
        "subject_prefix": "OpenAI spend alert"
    }
}
```

## Domain Types

### Organization Spend Alert

- `OrganizationSpendAlert object { id, currency, interval, 3 more }`

  Represents a spend alert configured at the organization level.

  - `id: string`

    The identifier, which can be referenced in API endpoints.

  - `currency: "USD"`

    The currency for the threshold amount.

    - `"USD"`

  - `interval: "month"`

    The time interval for evaluating spend against the threshold.

    - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notification settings for a spend alert.

    - `recipients: array of string`

      Email addresses that receive the spend alert notification.

    - `type: "email"`

      The notification channel type. Currently only `email` is supported.

      - `"email"`

    - `subject_prefix: optional string or null`

      Optional subject prefix for alert emails.

  - `object: "organization.spend_alert"`

    The object type, which is always `organization.spend_alert`.

    - `"organization.spend_alert"`

  - `threshold_amount: integer`

    The alert threshold amount, in cents.

### Organization Spend Alert Deleted

- `OrganizationSpendAlertDeleted object { id, deleted, object }`

  Confirmation payload returned after deleting an organization spend alert.

  - `id: string`

    The deleted spend alert ID.

  - `deleted: boolean`

    Whether the spend alert was deleted.

  - `object: "organization.spend_alert.deleted"`

    Always `organization.spend_alert.deleted`.

    - `"organization.spend_alert.deleted"`

# Spend Limit

## Delete organization spend limit

**delete** `/organization/spend_limit`

Delete the organization's hard spend limit.

### Returns

- `OrganizationSpendLimitDeleted object { deleted, object }`

  Confirmation payload returned after deleting an organization hard spend limit.

  - `deleted: boolean`

    Whether the hard spend limit was deleted.

  - `object: "organization.spend_limit.deleted" (default: "organization.spend_limit.deleted")`

    The object type, which is always `organization.spend_limit.deleted`.

    - `"organization.spend_limit.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/spend_limit \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.spend_limit.deleted",
    "deleted": true
}
```

## Get organization spend limit

**get** `/organization/spend_limit`

Get the organization's hard spend limit.

### Returns

- `OrganizationSpendLimit object { currency, enforcement, interval, 3 more }`

  Represents a hard spend limit configured at the organization level.

  - `currency: string or "USD"`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `string`

    - `"USD"`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

  - `enforcement: object { status }`

    The current enforcement state of the hard spend limit.

    - `status: string or "inactive" or "enforcing"`

      Whether the hard spend limit is currently enforcing.

      - `string`

      - `APIKeySpendLimitEnforcementStatus = "inactive" or "enforcing"`

        Whether the hard spend limit is currently enforcing.

        - `"inactive"`

        - `"enforcing"`

  - `interval: string or "month"`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `string`

    - `"month"`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notifications sent when the hard spend limit is reached.

    - `recipients: array of string`

    - `type: "email" (default: "email")`

      - `"email"`

    - `subject_prefix: optional string or null`

  - `object: "organization.spend_limit" (default: "organization.spend_limit")`

    The object type, which is always `organization.spend_limit`.

    - `"organization.spend_limit"`

  - `threshold_amount: integer`

    The hard spend limit amount, in cents.

### Example

```http
curl https://api.openai.com/v1/organization/spend_limit \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.spend_limit",
    "threshold_amount": 10000,
    "currency": "USD",
    "interval": "month",
    "enforcement": {
        "status": "enforcing"
    }
}
```

## Update organization spend limit

**post** `/organization/spend_limit`

Create or replace the organization's hard spend limit.

### Body Parameters

Content type: `application/json`

- `currency: "USD"`

  The currency for the threshold amount. Currently, only `USD` is supported.

  - `"USD"`

- `interval: "month"`

  The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

  - `"month"`

- `threshold_amount: integer`

  The hard spend limit amount, in cents.

  `minimum: 1`

- `notification_channel: optional object { type, recipients, subject_prefix }  or null`

  Configure email notifications when the spend limit is reached. Leave this out to keep the current settings, or send null to reset to owner-only notifications.

  - `type: "email" (default: "email")`

    - `"email"`

  - `recipients: optional array of string`

    Additional email recipients. Omit to keep them unchanged; send [] to clear them.

  - `subject_prefix: optional string or null`

    Email subject prefix. Omit to keep it unchanged; send null or an empty string to clear it.

### Returns

- `OrganizationSpendLimit object { currency, enforcement, interval, 3 more }`

  Represents a hard spend limit configured at the organization level.

  - `currency: string or "USD"`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `string`

    - `"USD"`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

  - `enforcement: object { status }`

    The current enforcement state of the hard spend limit.

    - `status: string or "inactive" or "enforcing"`

      Whether the hard spend limit is currently enforcing.

      - `string`

      - `APIKeySpendLimitEnforcementStatus = "inactive" or "enforcing"`

        Whether the hard spend limit is currently enforcing.

        - `"inactive"`

        - `"enforcing"`

  - `interval: string or "month"`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `string`

    - `"month"`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notifications sent when the hard spend limit is reached.

    - `recipients: array of string`

    - `type: "email" (default: "email")`

      - `"email"`

    - `subject_prefix: optional string or null`

  - `object: "organization.spend_limit" (default: "organization.spend_limit")`

    The object type, which is always `organization.spend_limit`.

    - `"organization.spend_limit"`

  - `threshold_amount: integer`

    The hard spend limit amount, in cents.

### Example

```http
curl -X POST https://api.openai.com/v1/organization/spend_limit \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "threshold_amount": 10000,
      "currency": "USD",
      "interval": "month"
  }'
```

#### Response example

```json
{
    "object": "organization.spend_limit",
    "threshold_amount": 10000,
    "currency": "USD",
    "interval": "month",
    "enforcement": {
        "status": "enforcing"
    }
}
```

## Domain Types

### Organization Spend Limit

- `OrganizationSpendLimit object { currency, enforcement, interval, 3 more }`

  Represents a hard spend limit configured at the organization level.

  - `currency: string or "USD"`

    The currency for the threshold amount. Currently, only `USD` is supported.

    - `string`

    - `"USD"`

      The currency for the threshold amount. Currently, only `USD` is supported.

      - `"USD"`

  - `enforcement: object { status }`

    The current enforcement state of the hard spend limit.

    - `status: string or "inactive" or "enforcing"`

      Whether the hard spend limit is currently enforcing.

      - `string`

      - `APIKeySpendLimitEnforcementStatus = "inactive" or "enforcing"`

        Whether the hard spend limit is currently enforcing.

        - `"inactive"`

        - `"enforcing"`

  - `interval: string or "month"`

    The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

    - `string`

    - `"month"`

      The time interval for evaluating spend against the threshold. Currently, only `month` is supported.

      - `"month"`

  - `notification_channel: object { recipients, type, subject_prefix }`

    Email notifications sent when the hard spend limit is reached.

    - `recipients: array of string`

    - `type: "email" (default: "email")`

      - `"email"`

    - `subject_prefix: optional string or null`

  - `object: "organization.spend_limit" (default: "organization.spend_limit")`

    The object type, which is always `organization.spend_limit`.

    - `"organization.spend_limit"`

  - `threshold_amount: integer`

    The hard spend limit amount, in cents.

### Organization Spend Limit Deleted

- `OrganizationSpendLimitDeleted object { deleted, object }`

  Confirmation payload returned after deleting an organization hard spend limit.

  - `deleted: boolean`

    Whether the hard spend limit was deleted.

  - `object: "organization.spend_limit.deleted" (default: "organization.spend_limit.deleted")`

    The object type, which is always `organization.spend_limit.deleted`.

    - `"organization.spend_limit.deleted"`

# Text Watermarking

## Get organization text watermarking settings

**get** `/organization/text_watermarking`

Get the organization's default text watermarking model selection. Available only to organizations enabled for text watermarking. Otherwise, returns HTTP 403 with code text_watermarking_unavailable, even with a valid Admin API key.

### Returns

- `OrganizationTextWatermarking object { enabled_model_ids, object }`

  - `enabled_model_ids: array of string`

  - `object: "organization.text_watermarking" (default: "organization.text_watermarking")`

    - `"organization.text_watermarking"`

### Example

```http
curl https://api.openai.com/v1/organization/text_watermarking \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — Example

```json
{
  "enabled_model_ids": [
    "string"
  ],
  "object": "organization.text_watermarking"
}
```

## Update organization text watermarking settings

**post** `/organization/text_watermarking`

Replace the organization's default text watermarking model selection. The bare model ID covers every `service_tier` except `ultrafast`, including `default`, `flex`, `fast`, and `priority`. For `auto`, the resolved tier determines the selection. To enable both regular and ultrafast requests where supported, send `{"enabled_model_ids": ["gpt-6.2-sol", "gpt-6.2-sol (ultrafast)"]}`. Use the suffix only in watermarking settings. Keep the bare model ID in generation requests. Available only to organizations enabled for text watermarking. Otherwise, returns HTTP 403 with code text_watermarking_unavailable, even with a valid Admin API key.

### Body Parameters

Content type: `application/json`

- `enabled_model_ids: optional array of string`

  Replace the selected model IDs. An empty list disables watermarking. Accepts at most 100 distinct model IDs; duplicates are ignored.

### Returns

- `OrganizationTextWatermarking object { enabled_model_ids, object }`

  - `enabled_model_ids: array of string`

  - `object: "organization.text_watermarking" (default: "organization.text_watermarking")`

    - `"organization.text_watermarking"`

### Example

```http
curl https://api.openai.com/v1/organization/text_watermarking \
    -H 'Content-Type: application/json' \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
    -d '{}'
```

#### 200 — Example

```json
{
  "enabled_model_ids": [
    "string"
  ],
  "object": "organization.text_watermarking"
}
```

## Domain Types

### Organization Text Watermarking

- `OrganizationTextWatermarking object { enabled_model_ids, object }`

  - `enabled_model_ids: array of string`

  - `object: "organization.text_watermarking" (default: "organization.text_watermarking")`

    - `"organization.text_watermarking"`

# Usage

## Audio speeches

**get** `/organization/usage/audio_speeches`

Get audio speeches usage details for the organization.

### Query Parameters

- `start_time: integer`

  Start time (Unix seconds) of the query time range, inclusive.

- `api_key_ids: optional array of string`

  Return only usage for these API keys.

- `bucket_width: optional "1m" or "1h" or "1d" (default: "1d")`

  Width of each time bucket in response. Currently `1m`, `1h` and `1d` are supported, default to `1d`.

  - `"1m"`

  - `"1h"`

  - `"1d"`

- `end_time: optional integer`

  End time (Unix seconds) of the query time range, exclusive.

- `group_by: optional array of "project_id" or "user_id" or "api_key_id" or "model"`

  Group the usage data by the specified fields. Support fields include `project_id`, `user_id`, `api_key_id`, `model` or any combination of them.

  - `"project_id"`

  - `"user_id"`

  - `"api_key_id"`

  - `"model"`

- `limit: optional integer`

  Specifies the number of buckets to return.

  - `bucket_width=1d`: default: 7, max: 31
  - `bucket_width=1h`: default: 24, max: 168
  - `bucket_width=1m`: default: 60, max: 1440

- `models: optional array of string`

  Return only usage for these models.

- `page: optional string`

  A cursor for use in pagination. Corresponding to the `next_page` field from the previous response.

- `project_ids: optional array of string`

  Return only usage for these projects.

- `user_ids: optional array of string`

  Return only usage for these users.

### Returns

- `data: array of object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket"`

    - `"bucket"`

  - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

    - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

      The aggregated completions usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.completions.result"`

        - `"organization.usage.completions.result"`

      - `output_tokens: integer`

        The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `batch: optional boolean or null`

        When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

      - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

        - `"2h"`

        - `"8h"`

        - `"unlabeled"`

      - `input_audio_tokens: optional integer`

        The aggregated number of uncached audio input tokens used.

      - `input_cache_write_12h_tokens: optional integer`

        The aggregated number of input tokens written to the cache with a 12-hour retention period.

      - `input_cache_write_30m_tokens: optional integer or null`

        The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

      - `input_cache_write_tokens: optional integer`

        The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

      - `input_cached_audio_tokens: optional integer`

        The aggregated number of cached audio input tokens used.

      - `input_cached_image_tokens: optional integer`

        The aggregated number of cached image input tokens used.

      - `input_cached_text_tokens: optional integer`

        The aggregated number of cached text input tokens used.

      - `input_cached_tokens: optional integer`

        The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `input_image_tokens: optional integer`

        The aggregated number of uncached image input tokens used.

      - `input_text_tokens: optional integer`

        The aggregated number of uncached text input tokens used, excluding cache-write tokens.

      - `input_uncached_tokens: optional integer`

        The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `output_audio_tokens: optional integer`

        The aggregated number of audio output tokens used.

      - `output_image_tokens: optional integer`

        The aggregated number of image output tokens used.

      - `output_text_tokens: optional integer`

        The aggregated number of text output tokens used.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `service_tier: optional string or null`

        When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated embeddings usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.embeddings.result"`

        - `"organization.usage.embeddings.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated moderations usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.moderations.result"`

        - `"organization.usage.moderations.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

      The aggregated images usage details of the specific time bucket.

      - `images: integer`

        The number of images processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.images.result"`

        - `"organization.usage.images.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `size: optional string or null`

        When `group_by=size`, this field provides the image size of the grouped usage result.

      - `source: optional string or null`

        When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

      The aggregated audio speeches usage details of the specific time bucket.

      - `characters: integer`

        The number of characters processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_speeches.result"`

        - `"organization.usage.audio_speeches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

      The aggregated audio transcriptions usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_transcriptions.result"`

        - `"organization.usage.audio_transcriptions.result"`

      - `seconds: integer`

        The number of seconds processed.

        `format: int64`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

      The aggregated vector stores usage details of the specific time bucket.

      - `object: "organization.usage.vector_stores.result"`

        - `"organization.usage.vector_stores.result"`

      - `usage_bytes: integer`

        The vector stores usage in bytes.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

      The aggregated code interpreter sessions usage details of the specific time bucket.

      - `num_sessions: integer`

        The number of code interpreter sessions.

      - `object: "organization.usage.code_interpreter_sessions.result"`

        - `"organization.usage.code_interpreter_sessions.result"`

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

      The aggregated file search calls usage details of the specific time bucket.

      - `num_requests: integer`

        The count of file search calls.

      - `object: "organization.usage.file_searches.result"`

        - `"organization.usage.file_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `vector_store_id: optional string or null`

        When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

    - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

      The aggregated web search calls usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of model requests.

      - `num_requests: integer`

        The count of web search calls.

      - `object: "organization.usage.web_searches.result"`

        - `"organization.usage.web_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `context_level: optional string or null`

        When `group_by=context_level`, this field provides the search context size of the grouped usage result.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

      The aggregated costs details of the specific time bucket.

      - `object: "organization.costs.result"`

        - `"organization.costs.result"`

      - `amount: optional object { currency, value }`

        The monetary value in its associated currency.

        - `currency: optional string`

          Lowercase ISO-4217 currency e.g. "usd"

        - `value: optional number`

          The numeric value of the cost.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `line_item: optional string or null`

        When `group_by=line_item`, this field provides the line item of the grouped costs result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped costs result.

      - `quantity: optional number or null`

        When `group_by=line_item`, this field provides the quantity of the grouped costs result.

      - `quantity_unit: optional CostQuantityUnit or null`

        The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

        - `string`

        - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `"tokens"`

          - `"1000_tokens"`

          - `"duration_seconds"`

          - `"duration_minutes"`

          - `"duration_hours"`

          - `"gibibyte_hours"`

          - `"images"`

          - `"characters"`

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped costs result.

  - `start_time: integer`

- `has_more: boolean`

- `next_page: string or null`

- `object: "page"`

  - `"page"`

### Example

```http
curl "https://api.openai.com/v1/organization/usage/audio_speeches?start_time=1730419200&limit=1" \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1730419200,
            "end_time": 1730505600,
            "results": [
                {
                    "object": "organization.usage.audio_speeches.result",
                    "characters": 45,
                    "num_model_requests": 1,
                    "project_id": null,
                    "user_id": null,
                    "api_key_id": null,
                    "model": null
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```

## Audio transcriptions

**get** `/organization/usage/audio_transcriptions`

Get audio transcriptions usage details for the organization.

### Query Parameters

- `start_time: integer`

  Start time (Unix seconds) of the query time range, inclusive.

- `api_key_ids: optional array of string`

  Return only usage for these API keys.

- `bucket_width: optional "1m" or "1h" or "1d" (default: "1d")`

  Width of each time bucket in response. Currently `1m`, `1h` and `1d` are supported, default to `1d`.

  - `"1m"`

  - `"1h"`

  - `"1d"`

- `end_time: optional integer`

  End time (Unix seconds) of the query time range, exclusive.

- `group_by: optional array of "project_id" or "user_id" or "api_key_id" or "model"`

  Group the usage data by the specified fields. Support fields include `project_id`, `user_id`, `api_key_id`, `model` or any combination of them.

  - `"project_id"`

  - `"user_id"`

  - `"api_key_id"`

  - `"model"`

- `limit: optional integer`

  Specifies the number of buckets to return.

  - `bucket_width=1d`: default: 7, max: 31
  - `bucket_width=1h`: default: 24, max: 168
  - `bucket_width=1m`: default: 60, max: 1440

- `models: optional array of string`

  Return only usage for these models.

- `page: optional string`

  A cursor for use in pagination. Corresponding to the `next_page` field from the previous response.

- `project_ids: optional array of string`

  Return only usage for these projects.

- `user_ids: optional array of string`

  Return only usage for these users.

### Returns

- `data: array of object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket"`

    - `"bucket"`

  - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

    - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

      The aggregated completions usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.completions.result"`

        - `"organization.usage.completions.result"`

      - `output_tokens: integer`

        The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `batch: optional boolean or null`

        When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

      - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

        - `"2h"`

        - `"8h"`

        - `"unlabeled"`

      - `input_audio_tokens: optional integer`

        The aggregated number of uncached audio input tokens used.

      - `input_cache_write_12h_tokens: optional integer`

        The aggregated number of input tokens written to the cache with a 12-hour retention period.

      - `input_cache_write_30m_tokens: optional integer or null`

        The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

      - `input_cache_write_tokens: optional integer`

        The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

      - `input_cached_audio_tokens: optional integer`

        The aggregated number of cached audio input tokens used.

      - `input_cached_image_tokens: optional integer`

        The aggregated number of cached image input tokens used.

      - `input_cached_text_tokens: optional integer`

        The aggregated number of cached text input tokens used.

      - `input_cached_tokens: optional integer`

        The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `input_image_tokens: optional integer`

        The aggregated number of uncached image input tokens used.

      - `input_text_tokens: optional integer`

        The aggregated number of uncached text input tokens used, excluding cache-write tokens.

      - `input_uncached_tokens: optional integer`

        The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `output_audio_tokens: optional integer`

        The aggregated number of audio output tokens used.

      - `output_image_tokens: optional integer`

        The aggregated number of image output tokens used.

      - `output_text_tokens: optional integer`

        The aggregated number of text output tokens used.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `service_tier: optional string or null`

        When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated embeddings usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.embeddings.result"`

        - `"organization.usage.embeddings.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated moderations usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.moderations.result"`

        - `"organization.usage.moderations.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

      The aggregated images usage details of the specific time bucket.

      - `images: integer`

        The number of images processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.images.result"`

        - `"organization.usage.images.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `size: optional string or null`

        When `group_by=size`, this field provides the image size of the grouped usage result.

      - `source: optional string or null`

        When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

      The aggregated audio speeches usage details of the specific time bucket.

      - `characters: integer`

        The number of characters processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_speeches.result"`

        - `"organization.usage.audio_speeches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

      The aggregated audio transcriptions usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_transcriptions.result"`

        - `"organization.usage.audio_transcriptions.result"`

      - `seconds: integer`

        The number of seconds processed.

        `format: int64`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

      The aggregated vector stores usage details of the specific time bucket.

      - `object: "organization.usage.vector_stores.result"`

        - `"organization.usage.vector_stores.result"`

      - `usage_bytes: integer`

        The vector stores usage in bytes.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

      The aggregated code interpreter sessions usage details of the specific time bucket.

      - `num_sessions: integer`

        The number of code interpreter sessions.

      - `object: "organization.usage.code_interpreter_sessions.result"`

        - `"organization.usage.code_interpreter_sessions.result"`

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

      The aggregated file search calls usage details of the specific time bucket.

      - `num_requests: integer`

        The count of file search calls.

      - `object: "organization.usage.file_searches.result"`

        - `"organization.usage.file_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `vector_store_id: optional string or null`

        When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

    - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

      The aggregated web search calls usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of model requests.

      - `num_requests: integer`

        The count of web search calls.

      - `object: "organization.usage.web_searches.result"`

        - `"organization.usage.web_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `context_level: optional string or null`

        When `group_by=context_level`, this field provides the search context size of the grouped usage result.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

      The aggregated costs details of the specific time bucket.

      - `object: "organization.costs.result"`

        - `"organization.costs.result"`

      - `amount: optional object { currency, value }`

        The monetary value in its associated currency.

        - `currency: optional string`

          Lowercase ISO-4217 currency e.g. "usd"

        - `value: optional number`

          The numeric value of the cost.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `line_item: optional string or null`

        When `group_by=line_item`, this field provides the line item of the grouped costs result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped costs result.

      - `quantity: optional number or null`

        When `group_by=line_item`, this field provides the quantity of the grouped costs result.

      - `quantity_unit: optional CostQuantityUnit or null`

        The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

        - `string`

        - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `"tokens"`

          - `"1000_tokens"`

          - `"duration_seconds"`

          - `"duration_minutes"`

          - `"duration_hours"`

          - `"gibibyte_hours"`

          - `"images"`

          - `"characters"`

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped costs result.

  - `start_time: integer`

- `has_more: boolean`

- `next_page: string or null`

- `object: "page"`

  - `"page"`

### Example

```http
curl "https://api.openai.com/v1/organization/usage/audio_transcriptions?start_time=1730419200&limit=1" \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1730419200,
            "end_time": 1730505600,
            "results": [
                {
                    "object": "organization.usage.audio_transcriptions.result",
                    "seconds": 20,
                    "num_model_requests": 1,
                    "project_id": null,
                    "user_id": null,
                    "api_key_id": null,
                    "model": null
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```

## Code interpreter sessions

**get** `/organization/usage/code_interpreter_sessions`

Get code interpreter sessions usage details for the organization.

### Query Parameters

- `start_time: integer`

  Start time (Unix seconds) of the query time range, inclusive.

- `bucket_width: optional "1m" or "1h" or "1d" (default: "1d")`

  Width of each time bucket in response. Currently `1m`, `1h` and `1d` are supported, default to `1d`.

  - `"1m"`

  - `"1h"`

  - `"1d"`

- `end_time: optional integer`

  End time (Unix seconds) of the query time range, exclusive.

- `group_by: optional array of "project_id"`

  Group the usage data by the specified fields. Support fields include `project_id`.

  - `"project_id"`

- `limit: optional integer`

  Specifies the number of buckets to return.

  - `bucket_width=1d`: default: 7, max: 31
  - `bucket_width=1h`: default: 24, max: 168
  - `bucket_width=1m`: default: 60, max: 1440

- `page: optional string`

  A cursor for use in pagination. Corresponding to the `next_page` field from the previous response.

- `project_ids: optional array of string`

  Return only usage for these projects.

### Returns

- `data: array of object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket"`

    - `"bucket"`

  - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

    - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

      The aggregated completions usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.completions.result"`

        - `"organization.usage.completions.result"`

      - `output_tokens: integer`

        The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `batch: optional boolean or null`

        When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

      - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

        - `"2h"`

        - `"8h"`

        - `"unlabeled"`

      - `input_audio_tokens: optional integer`

        The aggregated number of uncached audio input tokens used.

      - `input_cache_write_12h_tokens: optional integer`

        The aggregated number of input tokens written to the cache with a 12-hour retention period.

      - `input_cache_write_30m_tokens: optional integer or null`

        The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

      - `input_cache_write_tokens: optional integer`

        The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

      - `input_cached_audio_tokens: optional integer`

        The aggregated number of cached audio input tokens used.

      - `input_cached_image_tokens: optional integer`

        The aggregated number of cached image input tokens used.

      - `input_cached_text_tokens: optional integer`

        The aggregated number of cached text input tokens used.

      - `input_cached_tokens: optional integer`

        The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `input_image_tokens: optional integer`

        The aggregated number of uncached image input tokens used.

      - `input_text_tokens: optional integer`

        The aggregated number of uncached text input tokens used, excluding cache-write tokens.

      - `input_uncached_tokens: optional integer`

        The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `output_audio_tokens: optional integer`

        The aggregated number of audio output tokens used.

      - `output_image_tokens: optional integer`

        The aggregated number of image output tokens used.

      - `output_text_tokens: optional integer`

        The aggregated number of text output tokens used.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `service_tier: optional string or null`

        When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated embeddings usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.embeddings.result"`

        - `"organization.usage.embeddings.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated moderations usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.moderations.result"`

        - `"organization.usage.moderations.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

      The aggregated images usage details of the specific time bucket.

      - `images: integer`

        The number of images processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.images.result"`

        - `"organization.usage.images.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `size: optional string or null`

        When `group_by=size`, this field provides the image size of the grouped usage result.

      - `source: optional string or null`

        When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

      The aggregated audio speeches usage details of the specific time bucket.

      - `characters: integer`

        The number of characters processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_speeches.result"`

        - `"organization.usage.audio_speeches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

      The aggregated audio transcriptions usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_transcriptions.result"`

        - `"organization.usage.audio_transcriptions.result"`

      - `seconds: integer`

        The number of seconds processed.

        `format: int64`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

      The aggregated vector stores usage details of the specific time bucket.

      - `object: "organization.usage.vector_stores.result"`

        - `"organization.usage.vector_stores.result"`

      - `usage_bytes: integer`

        The vector stores usage in bytes.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

      The aggregated code interpreter sessions usage details of the specific time bucket.

      - `num_sessions: integer`

        The number of code interpreter sessions.

      - `object: "organization.usage.code_interpreter_sessions.result"`

        - `"organization.usage.code_interpreter_sessions.result"`

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

      The aggregated file search calls usage details of the specific time bucket.

      - `num_requests: integer`

        The count of file search calls.

      - `object: "organization.usage.file_searches.result"`

        - `"organization.usage.file_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `vector_store_id: optional string or null`

        When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

    - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

      The aggregated web search calls usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of model requests.

      - `num_requests: integer`

        The count of web search calls.

      - `object: "organization.usage.web_searches.result"`

        - `"organization.usage.web_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `context_level: optional string or null`

        When `group_by=context_level`, this field provides the search context size of the grouped usage result.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

      The aggregated costs details of the specific time bucket.

      - `object: "organization.costs.result"`

        - `"organization.costs.result"`

      - `amount: optional object { currency, value }`

        The monetary value in its associated currency.

        - `currency: optional string`

          Lowercase ISO-4217 currency e.g. "usd"

        - `value: optional number`

          The numeric value of the cost.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `line_item: optional string or null`

        When `group_by=line_item`, this field provides the line item of the grouped costs result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped costs result.

      - `quantity: optional number or null`

        When `group_by=line_item`, this field provides the quantity of the grouped costs result.

      - `quantity_unit: optional CostQuantityUnit or null`

        The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

        - `string`

        - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `"tokens"`

          - `"1000_tokens"`

          - `"duration_seconds"`

          - `"duration_minutes"`

          - `"duration_hours"`

          - `"gibibyte_hours"`

          - `"images"`

          - `"characters"`

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped costs result.

  - `start_time: integer`

- `has_more: boolean`

- `next_page: string or null`

- `object: "page"`

  - `"page"`

### Example

```http
curl "https://api.openai.com/v1/organization/usage/code_interpreter_sessions?start_time=1730419200&limit=1" \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1730419200,
            "end_time": 1730505600,
            "results": [
                {
                    "object": "organization.usage.code_interpreter_sessions.result",
                    "num_sessions": 1,
                    "project_id": null
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```

## Completions

**get** `/organization/usage/completions`

Get completions usage details for the organization.

### Query Parameters

- `start_time: integer`

  Start time (Unix seconds) of the query time range, inclusive.

- `api_key_ids: optional array of string`

  Return only usage for these API keys.

- `api_source: optional "agents_api" or "unlabeled"`

  Filter by product attribution. agents_api selects activity attributed to Agents; unlabeled selects all other activity this endpoint reports, including missing or unknown attribution. Unlabeled does not necessarily mean Direct API usage. Omit to include all eligible sources.

  - `"agents_api"`

  - `"unlabeled"`

- `batch: optional boolean`

  If `true`, return batch jobs only. If `false`, return non-batch jobs only. By default, return both.

- `bucket_width: optional "1m" or "1h" or "1d" (default: "1d")`

  Width of each time bucket in response. Currently `1m`, `1h` and `1d` are supported, default to `1d`.

  - `"1m"`

  - `"1h"`

  - `"1d"`

- `end_time: optional integer`

  End time (Unix seconds) of the query time range, exclusive.

- `group_by: optional array of "project_id" or "user_id" or "api_key_id" or 5 more`

  Group the usage data by the specified fields. Supported fields include `project_id`, `user_id`, `api_key_id`, `model`, `batch`, `service_tier`, `api_source`, `completion_window` or any combination of them. When grouped by `api_source`, results use `agents_api` for attributed Agents API activity and `unlabeled` for all other activity. Without source grouping, `api_source` is null. When grouped by `completion_window`, results use `2h`, `8h`, or `unlabeled` when no known or applicable window is available. Without window grouping, `completion_window` is null. Unlabeled does not imply Standard traffic. The field may be omitted when completion-window reporting is unavailable. Completion window is separate from `service_tier`; Batch's 24h window and legacy Flex scheduling are not included. Keep the same grouping and filters when following `next_page`.

  - `"project_id"`

  - `"user_id"`

  - `"api_key_id"`

  - `"model"`

  - `"batch"`

  - `"service_tier"`

  - `"api_source"`

  - `"completion_window"`

- `limit: optional integer`

  Specifies the number of buckets to return.

  - `bucket_width=1d`: default: 7, max: 31
  - `bucket_width=1h`: default: 24, max: 168
  - `bucket_width=1m`: default: 60, max: 1440

- `models: optional array of string`

  Return only usage for these models.

- `page: optional string`

  A cursor for use in pagination. Corresponding to the `next_page` field from the previous response.

- `project_ids: optional array of string`

  Return only usage for these projects.

- `user_ids: optional array of string`

  Return only usage for these users.

### Returns

- `data: array of object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket"`

    - `"bucket"`

  - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

    - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

      The aggregated completions usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.completions.result"`

        - `"organization.usage.completions.result"`

      - `output_tokens: integer`

        The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `batch: optional boolean or null`

        When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

      - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

        - `"2h"`

        - `"8h"`

        - `"unlabeled"`

      - `input_audio_tokens: optional integer`

        The aggregated number of uncached audio input tokens used.

      - `input_cache_write_12h_tokens: optional integer`

        The aggregated number of input tokens written to the cache with a 12-hour retention period.

      - `input_cache_write_30m_tokens: optional integer or null`

        The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

      - `input_cache_write_tokens: optional integer`

        The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

      - `input_cached_audio_tokens: optional integer`

        The aggregated number of cached audio input tokens used.

      - `input_cached_image_tokens: optional integer`

        The aggregated number of cached image input tokens used.

      - `input_cached_text_tokens: optional integer`

        The aggregated number of cached text input tokens used.

      - `input_cached_tokens: optional integer`

        The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `input_image_tokens: optional integer`

        The aggregated number of uncached image input tokens used.

      - `input_text_tokens: optional integer`

        The aggregated number of uncached text input tokens used, excluding cache-write tokens.

      - `input_uncached_tokens: optional integer`

        The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `output_audio_tokens: optional integer`

        The aggregated number of audio output tokens used.

      - `output_image_tokens: optional integer`

        The aggregated number of image output tokens used.

      - `output_text_tokens: optional integer`

        The aggregated number of text output tokens used.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `service_tier: optional string or null`

        When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated embeddings usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.embeddings.result"`

        - `"organization.usage.embeddings.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated moderations usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.moderations.result"`

        - `"organization.usage.moderations.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

      The aggregated images usage details of the specific time bucket.

      - `images: integer`

        The number of images processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.images.result"`

        - `"organization.usage.images.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `size: optional string or null`

        When `group_by=size`, this field provides the image size of the grouped usage result.

      - `source: optional string or null`

        When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

      The aggregated audio speeches usage details of the specific time bucket.

      - `characters: integer`

        The number of characters processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_speeches.result"`

        - `"organization.usage.audio_speeches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

      The aggregated audio transcriptions usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_transcriptions.result"`

        - `"organization.usage.audio_transcriptions.result"`

      - `seconds: integer`

        The number of seconds processed.

        `format: int64`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

      The aggregated vector stores usage details of the specific time bucket.

      - `object: "organization.usage.vector_stores.result"`

        - `"organization.usage.vector_stores.result"`

      - `usage_bytes: integer`

        The vector stores usage in bytes.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

      The aggregated code interpreter sessions usage details of the specific time bucket.

      - `num_sessions: integer`

        The number of code interpreter sessions.

      - `object: "organization.usage.code_interpreter_sessions.result"`

        - `"organization.usage.code_interpreter_sessions.result"`

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

      The aggregated file search calls usage details of the specific time bucket.

      - `num_requests: integer`

        The count of file search calls.

      - `object: "organization.usage.file_searches.result"`

        - `"organization.usage.file_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `vector_store_id: optional string or null`

        When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

    - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

      The aggregated web search calls usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of model requests.

      - `num_requests: integer`

        The count of web search calls.

      - `object: "organization.usage.web_searches.result"`

        - `"organization.usage.web_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `context_level: optional string or null`

        When `group_by=context_level`, this field provides the search context size of the grouped usage result.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

      The aggregated costs details of the specific time bucket.

      - `object: "organization.costs.result"`

        - `"organization.costs.result"`

      - `amount: optional object { currency, value }`

        The monetary value in its associated currency.

        - `currency: optional string`

          Lowercase ISO-4217 currency e.g. "usd"

        - `value: optional number`

          The numeric value of the cost.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `line_item: optional string or null`

        When `group_by=line_item`, this field provides the line item of the grouped costs result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped costs result.

      - `quantity: optional number or null`

        When `group_by=line_item`, this field provides the quantity of the grouped costs result.

      - `quantity_unit: optional CostQuantityUnit or null`

        The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

        - `string`

        - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `"tokens"`

          - `"1000_tokens"`

          - `"duration_seconds"`

          - `"duration_minutes"`

          - `"duration_hours"`

          - `"gibibyte_hours"`

          - `"images"`

          - `"characters"`

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped costs result.

  - `start_time: integer`

- `has_more: boolean`

- `next_page: string or null`

- `object: "page"`

  - `"page"`

### Example

```http
curl "https://api.openai.com/v1/organization/usage/completions?start_time=1730419200&limit=1" \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1730419200,
            "end_time": 1730505600,
            "results": [
                {
                    "object": "organization.usage.completions.result",
                    "input_tokens": 1000,
                    "input_cached_tokens": 400,
                    "input_cache_write_tokens": 100,
                    "input_cache_write_30m_tokens": 75,
                    "input_cache_write_12h_tokens": 25,
                    "input_uncached_tokens": 500,
                    "output_tokens": 500,
                    "input_text_tokens": 400,
                    "output_text_tokens": 400,
                    "input_cached_text_tokens": 300,
                    "input_audio_tokens": 50,
                    "input_cached_audio_tokens": 50,
                    "output_audio_tokens": 50,
                    "input_image_tokens": 50,
                    "input_cached_image_tokens": 50,
                    "output_image_tokens": 50,
                    "num_model_requests": 5,
                    "project_id": null,
                    "user_id": null,
                    "api_key_id": null,
                    "model": null,
                    "batch": null,
                    "service_tier": null
                }
            ]
        }
    ],
    "has_more": true,
    "next_page": "page_AAAAAGdGxdEiJdKOAAAAAGcqsYA="
}
```

## Costs

**get** `/organization/costs`

Get costs details for the organization.

### Query Parameters

- `start_time: integer`

  Start time (Unix seconds) of the query time range, inclusive.

- `api_key_ids: optional array of string`

  Return only costs for these API keys.

- `api_source: optional "agents_api" or "unlabeled"`

  Filter by product attribution. agents_api selects activity attributed to Agents; unlabeled selects all other activity this endpoint reports, including missing or unknown attribution. Unlabeled does not necessarily mean Direct API usage. Omit to include all eligible sources.

  - `"agents_api"`

  - `"unlabeled"`

- `bucket_width: optional "1d" (default: "1d")`

  Width of each time bucket in response. Currently only `1d` is supported, default to `1d`.

  - `"1d"`

- `end_time: optional integer`

  End time (Unix seconds) of the query time range, exclusive.

- `group_by: optional array of "project_id" or "user_id" or "line_item" or 4 more`

  Group the costs by the specified fields. Supported fields include `project_id`, `user_id`, `line_item`, `api_key_id`, `model_family`, `api_source`, and `completion_window`. Support for combining `user_id` with `project_id` grouping or the `project_ids` filter depends on the organization and requested time range. Unsupported combinations return HTTP 400. When grouped by `api_source`, results use `agents_api` for attributed Agents API activity and `unlabeled` for all other activity. Without source grouping, `api_source` is null. When grouped by `model_family`, results include the billing reporting-family label. Charges without a mapping remain in the null family group so totals still reconcile. Without family grouping, `model_family` is null, including when a family filter is used. Family names may be added over time; clients should accept names they do not recognize. When grouped by `completion_window`, results use `2h`, `8h`, or `unlabeled` when no known or applicable window is available. Without window grouping, `completion_window` is null. Unlabeled does not imply Standard traffic. The field may be omitted when completion-window reporting is unavailable. Batch's 24h window and legacy Flex scheduling are not included. Existing line item names and exact-name filters are unchanged. Keep the same grouping and filters when following `next_page`.

  - `"project_id"`

  - `"user_id"`

  - `"line_item"`

  - `"api_key_id"`

  - `"model_family"`

  - `"api_source"`

  - `"completion_window"`

- `limit: optional integer (default: 7)`

  A limit on the number of buckets to be returned. Limit can range between 1 and 180, and the default is 7.

- `line_items: optional array of string`

  Return only costs for these exact line item names. Each value must match the complete `line_item` value, for example `gpt-6.3-astra, input_tokens`.

- `model_families: optional string or "gpt-5.5" or "gpt-5.4" or "gpt-5.2" or 6 more or array of CostModelFamily`

  Filter by exact billing reporting-family names. Pass one name or repeat model_families[] for multiple names; any listed name may match, and other filters still apply. Unknown nonempty names match no records. Omit for all families. Empty strings, empty arrays, and empty array entries are invalid. Wildcards, aliases, and a selector for the null family are not supported.

  - `string`

    `minLength: 1`

  - `"gpt-5.5" or "gpt-5.4" or "gpt-5.2" or 6 more`

    - `"gpt-5.5"`

    - `"gpt-5.4"`

    - `"gpt-5.2"`

    - `"gpt-5.1"`

    - `"gpt-5"`

    - `"gpt-4.1"`

    - `"gpt-4o"`

    - `"o3"`

    - `"o4-mini"`

  - `array of CostModelFamily`

    `minItems: 1`

    - `string`

      `minLength: 1`

    - `"gpt-5.5" or "gpt-5.4" or "gpt-5.2" or 6 more`

      - `"gpt-5.5"`

      - `"gpt-5.4"`

      - `"gpt-5.2"`

      - `"gpt-5.1"`

      - `"gpt-5"`

      - `"gpt-4.1"`

      - `"gpt-4o"`

      - `"o3"`

      - `"o4-mini"`

- `page: optional string`

  A cursor for use in pagination. Corresponding to the `next_page` field from the previous response.

- `project_ids: optional array of string`

  Return only costs for these projects.

### Returns

- `data: array of object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket" (default: "bucket")`

    - `"bucket"`

  - `results: array of object { amount, line_item, object, 11 more }`

    - `amount: object { currency, value }`

      - `currency: string`

      - `value: number`

    - `line_item: string or null`

    - `object: "organization.costs.result" (default: "organization.costs.result")`

      - `"organization.costs.result"`

    - `project_id: string or null`

    - `api_key_id: optional string or null`

    - `api_source: optional string or null`

      API source (agents_api or unlabeled) when grouped by api_source; otherwise null. Unlabeled includes records without published source attribution.

    - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

      The background completion window for this result. When group_by includes completion_window, the value is 2h, 8h, or unlabeled if the window is unknown or does not apply. Otherwise, the value is null.

      - `"2h"`

      - `"8h"`

      - `"unlabeled"`

    - `list_amount: optional object { currency, value }  or null`

      Cost at the list prices in effect when the usage occurred, before discounts and incentives. Includes signed adjustments. Null for buckets before December 17, 2026 (UTC).

      - `currency: string`

      - `value: number`

    - `model: optional string or null`

      The model associated with the billed product, including purchased capacity. This may differ from the model ID used in a request, including fine-tuned model IDs. Null when line_item is null or a model association is unavailable or not applicable.

    - `model_family: optional string or null`

      Billing reporting-family label when grouped by model_family. Null for charges without a mapping, or when not grouped by family, even if filtered. New labels may be added, and some labels describe non-model charges.

    - `quantity: optional number or null`

    - `quantity_unit: optional string or "tokens" or "1000_tokens" or "duration_seconds" or 5 more or null`

      - `string`

      - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

        - `"tokens"`

        - `"1000_tokens"`

        - `"duration_seconds"`

        - `"duration_minutes"`

        - `"duration_hours"`

        - `"gibibyte_hours"`

        - `"images"`

        - `"characters"`

    - `token_type: optional string or null`

      The billed token category: `input`, `output`, `input_cached`, `input_cache_write_30m`, `input_cache_write_12h`, or `total`. For inference charges, `input` excludes separately billed cache reads and writes. For Scale Tier purchases, these categories describe purchased capacity. Null when line_item is null or when the category is unknown or inapplicable. Additional values may be introduced in the future.

    - `user_id: optional string or null`

  - `start_time: integer`

- `has_more: boolean`

- `next_page: string or null`

- `object: "page" (default: "page")`

  - `"page"`

### Example

```http
curl "https://api.openai.com/v1/organization/costs?start_time=1797465600" \
    -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### 200 — default

```json
{
  "object": "page",
  "data": [
    {
      "object": "bucket",
      "start_time": 1797465600,
      "end_time": 1797552000,
      "results": [
        {
          "object": "organization.costs.result",
          "amount": {
            "value": 0.054,
            "currency": "usd"
          },
          "list_amount": {
            "value": 0.06,
            "currency": "usd"
          },
          "line_item": null,
          "model": null,
          "token_type": null,
          "model_family": null,
          "api_source": null,
          "completion_window": null,
          "project_id": null
        }
      ]
    }
  ],
  "has_more": false,
  "next_page": null
}
```

### Costs by line item and completion window

```http
curl "https://api.openai.com/v1/organization/costs?start_time=1797465600&end_time=1797552000&group_by=line_item&group_by=completion_window" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1797465600,
            "end_time": 1797552000,
            "results": [
                {
                    "object": "organization.costs.result",
                    "amount": {
                        "value": 0.054,
                        "currency": "usd"
                    },
                    "list_amount": {
                        "value": 0.06,
                        "currency": "usd"
                    },
                    "line_item": "gpt-6.3-astra, input_tokens",
                    "model": "gpt-6.3-astra",
                    "token_type": "input",
                    "completion_window": "2h",
                    "project_id": null,
                    "api_key_id": null,
                    "quantity": 10000,
                    "quantity_unit": "tokens"
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```

### Total costs

```http
curl "https://api.openai.com/v1/organization/costs?start_time=1797465600&end_time=1797552000" \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1797465600,
            "end_time": 1797552000,
            "results": [
                {
                    "object": "organization.costs.result",
                    "amount": {
                        "value": 0.054,
                        "currency": "usd"
                    },
                    "list_amount": {
                        "value": 0.06,
                        "currency": "usd"
                    },
                    "line_item": null,
                    "model": null,
                    "token_type": null,
                    "completion_window": null,
                    "project_id": null,
                    "api_key_id": null,
                    "quantity": null,
                    "quantity_unit": null
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```

## Decisions

**get** `/organization/usage/decisions`

Get Decisions API usage details for the organization.

### Query Parameters

- `start_time: integer`

  Start time (Unix seconds) of the query time range, inclusive.

- `api_key_ids: optional array of string or null`

  Return only usage for these API keys.

- `batch: optional boolean or null`

  If `true`, return batch jobs only. If `false`, return non-batch jobs only. By default, return both.

- `bucket_width: optional "1m" or "1h" or "1d" or null`

  Width of each time bucket in response. Currently `1m`, `1h` and `1d` are supported, default to `1d`.

  - `"1m"`

  - `"1h"`

  - `"1d"`

- `end_time: optional integer or null`

  End time (Unix seconds) of the query time range, exclusive.

- `group_by: optional array of "project_id" or "user_id" or "api_key_id" or 4 more or null`

  Group the usage data by the specified fields. Support fields include `project_id`, `user_id`, `api_key_id`, `model`, `batch`, `service_tier`, `api_source` or any combination of them. When grouped by `api_source`, results use `agents_api` for attributed Agents API activity and `unlabeled` for all other activity. Without source grouping, `api_source` is null.

  - `"project_id"`

  - `"user_id"`

  - `"api_key_id"`

  - `"model"`

  - `"batch"`

  - `"service_tier"`

  - `"api_source"`

- `limit: optional integer or null`

  Specifies the number of buckets to return.

  - `bucket_width=1d`: default: 7, max: 31
  - `bucket_width=1h`: default: 24, max: 168
  - `bucket_width=1m`: default: 60, max: 1440

- `models: optional array of string or null`

  Return only usage for these models.

- `page: optional string or null`

  A cursor for use in pagination. Corresponding to the `next_page` field from the previous response.

- `project_ids: optional array of string or null`

  Return only usage for these projects.

- `user_ids: optional array of string or null`

  Return only usage for these users.

### Returns

- `data: array of object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket" (default: "bucket")`

    - `"bucket"`

  - `results: array of object { input_tokens, num_model_requests, object, 22 more }`

    - `input_tokens: integer`

      The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

    - `num_model_requests: integer`

      The count of requests made to the model.

    - `object: "organization.usage.decisions.result" (default: "organization.usage.decisions.result")`

      - `"organization.usage.decisions.result"`

    - `output_tokens: integer`

      The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

    - `api_key_id: optional string or null`

      When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

    - `api_source: optional "agents_api" or "unlabeled" or null`

      When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

      - `"agents_api"`

      - `"unlabeled"`

    - `batch: optional boolean or null`

      When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

    - `input_audio_tokens: optional integer or null`

      The aggregated number of uncached audio input tokens used.

    - `input_cache_write_12h_tokens: optional integer or null`

      The aggregated number of input tokens written to the cache with a 12-hour retention period.

    - `input_cache_write_30m_tokens: optional integer or null`

      The aggregated number of input tokens written to the cache with a 30-minute retention period.

    - `input_cache_write_tokens: optional integer or null`

      The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

    - `input_cached_audio_tokens: optional integer or null`

      The aggregated number of cached audio input tokens used.

    - `input_cached_image_tokens: optional integer or null`

      The aggregated number of cached image input tokens used.

    - `input_cached_text_tokens: optional integer or null`

      The aggregated number of cached text input tokens used.

    - `input_cached_tokens: optional integer or null`

      The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

    - `input_image_tokens: optional integer or null`

      The aggregated number of uncached image input tokens used.

    - `input_text_tokens: optional integer or null`

      The aggregated number of uncached text input tokens used, excluding cache-write tokens.

    - `input_uncached_tokens: optional integer or null`

      The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

    - `model: optional string or null`

      When `group_by=model`, this field provides the model name of the grouped usage result.

    - `output_audio_tokens: optional integer or null`

      The aggregated number of audio output tokens used.

    - `output_image_tokens: optional integer or null`

      The aggregated number of image output tokens used.

    - `output_text_tokens: optional integer or null`

      The aggregated number of text output tokens used.

    - `project_id: optional string or null`

      When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `service_tier: optional string or null`

      When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

    - `user_id: optional string or null`

      When `group_by=user_id`, this field provides the user ID of the grouped usage result.

  - `start_time: integer`

- `has_more: boolean`

- `next_page: string or null`

- `object: "page" (default: "page")`

  - `"page"`

### Example

```http
curl --get "https://api.openai.com/v1/organization/usage/decisions" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  --data-urlencode "start_time=1790812800" \
  --data-urlencode "end_time=1790899200" \
  --data-urlencode "bucket_width=1d" \
  --data-urlencode "group_by=project_id" \
  --data-urlencode "group_by=model"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1790812800,
            "end_time": 1790899200,
            "results": [
                {
                    "object": "organization.usage.decisions.result",
                    "input_tokens": 1000,
                    "input_cached_tokens": 400,
                    "output_tokens": 0,
                    "num_model_requests": 5,
                    "project_id": "proj_example",
                    "model": "gpt-6-luna",
                    "user_id": null,
                    "api_key_id": null,
                    "batch": null,
                    "service_tier": null
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```

## Embeddings

**get** `/organization/usage/embeddings`

Get embeddings usage details for the organization.

### Query Parameters

- `start_time: integer`

  Start time (Unix seconds) of the query time range, inclusive.

- `api_key_ids: optional array of string`

  Return only usage for these API keys.

- `bucket_width: optional "1m" or "1h" or "1d" (default: "1d")`

  Width of each time bucket in response. Currently `1m`, `1h` and `1d` are supported, default to `1d`.

  - `"1m"`

  - `"1h"`

  - `"1d"`

- `end_time: optional integer`

  End time (Unix seconds) of the query time range, exclusive.

- `group_by: optional array of "project_id" or "user_id" or "api_key_id" or "model"`

  Group the usage data by the specified fields. Support fields include `project_id`, `user_id`, `api_key_id`, `model` or any combination of them.

  - `"project_id"`

  - `"user_id"`

  - `"api_key_id"`

  - `"model"`

- `limit: optional integer`

  Specifies the number of buckets to return.

  - `bucket_width=1d`: default: 7, max: 31
  - `bucket_width=1h`: default: 24, max: 168
  - `bucket_width=1m`: default: 60, max: 1440

- `models: optional array of string`

  Return only usage for these models.

- `page: optional string`

  A cursor for use in pagination. Corresponding to the `next_page` field from the previous response.

- `project_ids: optional array of string`

  Return only usage for these projects.

- `user_ids: optional array of string`

  Return only usage for these users.

### Returns

- `data: array of object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket"`

    - `"bucket"`

  - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

    - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

      The aggregated completions usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.completions.result"`

        - `"organization.usage.completions.result"`

      - `output_tokens: integer`

        The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `batch: optional boolean or null`

        When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

      - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

        - `"2h"`

        - `"8h"`

        - `"unlabeled"`

      - `input_audio_tokens: optional integer`

        The aggregated number of uncached audio input tokens used.

      - `input_cache_write_12h_tokens: optional integer`

        The aggregated number of input tokens written to the cache with a 12-hour retention period.

      - `input_cache_write_30m_tokens: optional integer or null`

        The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

      - `input_cache_write_tokens: optional integer`

        The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

      - `input_cached_audio_tokens: optional integer`

        The aggregated number of cached audio input tokens used.

      - `input_cached_image_tokens: optional integer`

        The aggregated number of cached image input tokens used.

      - `input_cached_text_tokens: optional integer`

        The aggregated number of cached text input tokens used.

      - `input_cached_tokens: optional integer`

        The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `input_image_tokens: optional integer`

        The aggregated number of uncached image input tokens used.

      - `input_text_tokens: optional integer`

        The aggregated number of uncached text input tokens used, excluding cache-write tokens.

      - `input_uncached_tokens: optional integer`

        The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `output_audio_tokens: optional integer`

        The aggregated number of audio output tokens used.

      - `output_image_tokens: optional integer`

        The aggregated number of image output tokens used.

      - `output_text_tokens: optional integer`

        The aggregated number of text output tokens used.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `service_tier: optional string or null`

        When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated embeddings usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.embeddings.result"`

        - `"organization.usage.embeddings.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated moderations usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.moderations.result"`

        - `"organization.usage.moderations.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

      The aggregated images usage details of the specific time bucket.

      - `images: integer`

        The number of images processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.images.result"`

        - `"organization.usage.images.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `size: optional string or null`

        When `group_by=size`, this field provides the image size of the grouped usage result.

      - `source: optional string or null`

        When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

      The aggregated audio speeches usage details of the specific time bucket.

      - `characters: integer`

        The number of characters processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_speeches.result"`

        - `"organization.usage.audio_speeches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

      The aggregated audio transcriptions usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_transcriptions.result"`

        - `"organization.usage.audio_transcriptions.result"`

      - `seconds: integer`

        The number of seconds processed.

        `format: int64`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

      The aggregated vector stores usage details of the specific time bucket.

      - `object: "organization.usage.vector_stores.result"`

        - `"organization.usage.vector_stores.result"`

      - `usage_bytes: integer`

        The vector stores usage in bytes.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

      The aggregated code interpreter sessions usage details of the specific time bucket.

      - `num_sessions: integer`

        The number of code interpreter sessions.

      - `object: "organization.usage.code_interpreter_sessions.result"`

        - `"organization.usage.code_interpreter_sessions.result"`

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

      The aggregated file search calls usage details of the specific time bucket.

      - `num_requests: integer`

        The count of file search calls.

      - `object: "organization.usage.file_searches.result"`

        - `"organization.usage.file_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `vector_store_id: optional string or null`

        When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

    - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

      The aggregated web search calls usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of model requests.

      - `num_requests: integer`

        The count of web search calls.

      - `object: "organization.usage.web_searches.result"`

        - `"organization.usage.web_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `context_level: optional string or null`

        When `group_by=context_level`, this field provides the search context size of the grouped usage result.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

      The aggregated costs details of the specific time bucket.

      - `object: "organization.costs.result"`

        - `"organization.costs.result"`

      - `amount: optional object { currency, value }`

        The monetary value in its associated currency.

        - `currency: optional string`

          Lowercase ISO-4217 currency e.g. "usd"

        - `value: optional number`

          The numeric value of the cost.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `line_item: optional string or null`

        When `group_by=line_item`, this field provides the line item of the grouped costs result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped costs result.

      - `quantity: optional number or null`

        When `group_by=line_item`, this field provides the quantity of the grouped costs result.

      - `quantity_unit: optional CostQuantityUnit or null`

        The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

        - `string`

        - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `"tokens"`

          - `"1000_tokens"`

          - `"duration_seconds"`

          - `"duration_minutes"`

          - `"duration_hours"`

          - `"gibibyte_hours"`

          - `"images"`

          - `"characters"`

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped costs result.

  - `start_time: integer`

- `has_more: boolean`

- `next_page: string or null`

- `object: "page"`

  - `"page"`

### Example

```http
curl "https://api.openai.com/v1/organization/usage/embeddings?start_time=1730419200&limit=1" \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1730419200,
            "end_time": 1730505600,
            "results": [
                {
                    "object": "organization.usage.embeddings.result",
                    "input_tokens": 16,
                    "num_model_requests": 2,
                    "project_id": null,
                    "user_id": null,
                    "api_key_id": null,
                    "model": null
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```

## File search calls

**get** `/organization/usage/file_search_calls`

Get file search calls usage details for the organization.

### Query Parameters

- `start_time: integer`

  Start time (Unix seconds) of the query time range, inclusive.

- `api_key_ids: optional array of string`

  Return only usage for these API keys.

- `bucket_width: optional "1m" or "1h" or "1d" (default: "1d")`

  Width of each time bucket in response. Currently `1m`, `1h` and `1d` are supported, default to `1d`.

  - `"1m"`

  - `"1h"`

  - `"1d"`

- `end_time: optional integer`

  End time (Unix seconds) of the query time range, exclusive.

- `group_by: optional array of "project_id" or "user_id" or "api_key_id" or "vector_store_id"`

  Group the usage data by the specified fields. Support fields include `project_id`, `user_id`, `api_key_id`, `vector_store_id` or any combination of them.

  - `"project_id"`

  - `"user_id"`

  - `"api_key_id"`

  - `"vector_store_id"`

- `limit: optional integer`

  Specifies the number of buckets to return.

  - `bucket_width=1d`: default: 7, max: 31
  - `bucket_width=1h`: default: 24, max: 168
  - `bucket_width=1m`: default: 60, max: 1440

- `page: optional string`

  A cursor for use in pagination. Corresponding to the `next_page` field from the previous response.

- `project_ids: optional array of string`

  Return only usage for these projects.

- `user_ids: optional array of string`

  Return only usage for these users.

- `vector_store_ids: optional array of string`

  Return only usage for these vector stores.

### Returns

- `data: array of object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket"`

    - `"bucket"`

  - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

    - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

      The aggregated completions usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.completions.result"`

        - `"organization.usage.completions.result"`

      - `output_tokens: integer`

        The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `batch: optional boolean or null`

        When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

      - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

        - `"2h"`

        - `"8h"`

        - `"unlabeled"`

      - `input_audio_tokens: optional integer`

        The aggregated number of uncached audio input tokens used.

      - `input_cache_write_12h_tokens: optional integer`

        The aggregated number of input tokens written to the cache with a 12-hour retention period.

      - `input_cache_write_30m_tokens: optional integer or null`

        The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

      - `input_cache_write_tokens: optional integer`

        The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

      - `input_cached_audio_tokens: optional integer`

        The aggregated number of cached audio input tokens used.

      - `input_cached_image_tokens: optional integer`

        The aggregated number of cached image input tokens used.

      - `input_cached_text_tokens: optional integer`

        The aggregated number of cached text input tokens used.

      - `input_cached_tokens: optional integer`

        The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `input_image_tokens: optional integer`

        The aggregated number of uncached image input tokens used.

      - `input_text_tokens: optional integer`

        The aggregated number of uncached text input tokens used, excluding cache-write tokens.

      - `input_uncached_tokens: optional integer`

        The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `output_audio_tokens: optional integer`

        The aggregated number of audio output tokens used.

      - `output_image_tokens: optional integer`

        The aggregated number of image output tokens used.

      - `output_text_tokens: optional integer`

        The aggregated number of text output tokens used.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `service_tier: optional string or null`

        When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated embeddings usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.embeddings.result"`

        - `"organization.usage.embeddings.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated moderations usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.moderations.result"`

        - `"organization.usage.moderations.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

      The aggregated images usage details of the specific time bucket.

      - `images: integer`

        The number of images processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.images.result"`

        - `"organization.usage.images.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `size: optional string or null`

        When `group_by=size`, this field provides the image size of the grouped usage result.

      - `source: optional string or null`

        When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

      The aggregated audio speeches usage details of the specific time bucket.

      - `characters: integer`

        The number of characters processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_speeches.result"`

        - `"organization.usage.audio_speeches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

      The aggregated audio transcriptions usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_transcriptions.result"`

        - `"organization.usage.audio_transcriptions.result"`

      - `seconds: integer`

        The number of seconds processed.

        `format: int64`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

      The aggregated vector stores usage details of the specific time bucket.

      - `object: "organization.usage.vector_stores.result"`

        - `"organization.usage.vector_stores.result"`

      - `usage_bytes: integer`

        The vector stores usage in bytes.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

      The aggregated code interpreter sessions usage details of the specific time bucket.

      - `num_sessions: integer`

        The number of code interpreter sessions.

      - `object: "organization.usage.code_interpreter_sessions.result"`

        - `"organization.usage.code_interpreter_sessions.result"`

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

      The aggregated file search calls usage details of the specific time bucket.

      - `num_requests: integer`

        The count of file search calls.

      - `object: "organization.usage.file_searches.result"`

        - `"organization.usage.file_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `vector_store_id: optional string or null`

        When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

    - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

      The aggregated web search calls usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of model requests.

      - `num_requests: integer`

        The count of web search calls.

      - `object: "organization.usage.web_searches.result"`

        - `"organization.usage.web_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `context_level: optional string or null`

        When `group_by=context_level`, this field provides the search context size of the grouped usage result.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

      The aggregated costs details of the specific time bucket.

      - `object: "organization.costs.result"`

        - `"organization.costs.result"`

      - `amount: optional object { currency, value }`

        The monetary value in its associated currency.

        - `currency: optional string`

          Lowercase ISO-4217 currency e.g. "usd"

        - `value: optional number`

          The numeric value of the cost.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `line_item: optional string or null`

        When `group_by=line_item`, this field provides the line item of the grouped costs result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped costs result.

      - `quantity: optional number or null`

        When `group_by=line_item`, this field provides the quantity of the grouped costs result.

      - `quantity_unit: optional CostQuantityUnit or null`

        The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

        - `string`

        - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `"tokens"`

          - `"1000_tokens"`

          - `"duration_seconds"`

          - `"duration_minutes"`

          - `"duration_hours"`

          - `"gibibyte_hours"`

          - `"images"`

          - `"characters"`

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped costs result.

  - `start_time: integer`

- `has_more: boolean`

- `next_page: string or null`

- `object: "page"`

  - `"page"`

### Example

```http
curl "https://api.openai.com/v1/organization/usage/file_search_calls?start_time=1730419200&limit=1" \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1730419200,
            "end_time": 1730505600,
            "results": [
                {
                    "object": "organization.usage.file_searches.result",
                    "num_requests": 2,
                    "project_id": null,
                    "user_id": null,
                    "api_key_id": null,
                    "vector_store_id": null
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```

## Images

**get** `/organization/usage/images`

Get images usage details for the organization.

### Query Parameters

- `start_time: integer`

  Start time (Unix seconds) of the query time range, inclusive.

- `api_key_ids: optional array of string`

  Return only usage for these API keys.

- `bucket_width: optional "1m" or "1h" or "1d" (default: "1d")`

  Width of each time bucket in response. Currently `1m`, `1h` and `1d` are supported, default to `1d`.

  - `"1m"`

  - `"1h"`

  - `"1d"`

- `end_time: optional integer`

  End time (Unix seconds) of the query time range, exclusive.

- `group_by: optional array of "project_id" or "user_id" or "api_key_id" or 3 more`

  Group the usage data by the specified fields. Support fields include `project_id`, `user_id`, `api_key_id`, `model`, `size`, `source` or any combination of them.

  - `"project_id"`

  - `"user_id"`

  - `"api_key_id"`

  - `"model"`

  - `"size"`

  - `"source"`

- `limit: optional integer`

  Specifies the number of buckets to return.

  - `bucket_width=1d`: default: 7, max: 31
  - `bucket_width=1h`: default: 24, max: 168
  - `bucket_width=1m`: default: 60, max: 1440

- `models: optional array of string`

  Return only usage for these models.

- `page: optional string`

  A cursor for use in pagination. Corresponding to the `next_page` field from the previous response.

- `project_ids: optional array of string`

  Return only usage for these projects.

- `sizes: optional array of "256x256" or "512x512" or "1024x1024" or 2 more`

  Return only usages for these image sizes. Possible values are `256x256`, `512x512`, `1024x1024`, `1792x1792`, `1024x1792` or any combination of them.

  - `"256x256"`

  - `"512x512"`

  - `"1024x1024"`

  - `"1792x1792"`

  - `"1024x1792"`

- `sources: optional array of "image.generation" or "image.edit" or "image.variation"`

  Return only usages for these sources. Possible values are `image.generation`, `image.edit`, `image.variation` or any combination of them.

  - `"image.generation"`

  - `"image.edit"`

  - `"image.variation"`

- `user_ids: optional array of string`

  Return only usage for these users.

### Returns

- `data: array of object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket"`

    - `"bucket"`

  - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

    - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

      The aggregated completions usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.completions.result"`

        - `"organization.usage.completions.result"`

      - `output_tokens: integer`

        The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `batch: optional boolean or null`

        When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

      - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

        - `"2h"`

        - `"8h"`

        - `"unlabeled"`

      - `input_audio_tokens: optional integer`

        The aggregated number of uncached audio input tokens used.

      - `input_cache_write_12h_tokens: optional integer`

        The aggregated number of input tokens written to the cache with a 12-hour retention period.

      - `input_cache_write_30m_tokens: optional integer or null`

        The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

      - `input_cache_write_tokens: optional integer`

        The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

      - `input_cached_audio_tokens: optional integer`

        The aggregated number of cached audio input tokens used.

      - `input_cached_image_tokens: optional integer`

        The aggregated number of cached image input tokens used.

      - `input_cached_text_tokens: optional integer`

        The aggregated number of cached text input tokens used.

      - `input_cached_tokens: optional integer`

        The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `input_image_tokens: optional integer`

        The aggregated number of uncached image input tokens used.

      - `input_text_tokens: optional integer`

        The aggregated number of uncached text input tokens used, excluding cache-write tokens.

      - `input_uncached_tokens: optional integer`

        The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `output_audio_tokens: optional integer`

        The aggregated number of audio output tokens used.

      - `output_image_tokens: optional integer`

        The aggregated number of image output tokens used.

      - `output_text_tokens: optional integer`

        The aggregated number of text output tokens used.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `service_tier: optional string or null`

        When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated embeddings usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.embeddings.result"`

        - `"organization.usage.embeddings.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated moderations usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.moderations.result"`

        - `"organization.usage.moderations.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

      The aggregated images usage details of the specific time bucket.

      - `images: integer`

        The number of images processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.images.result"`

        - `"organization.usage.images.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `size: optional string or null`

        When `group_by=size`, this field provides the image size of the grouped usage result.

      - `source: optional string or null`

        When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

      The aggregated audio speeches usage details of the specific time bucket.

      - `characters: integer`

        The number of characters processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_speeches.result"`

        - `"organization.usage.audio_speeches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

      The aggregated audio transcriptions usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_transcriptions.result"`

        - `"organization.usage.audio_transcriptions.result"`

      - `seconds: integer`

        The number of seconds processed.

        `format: int64`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

      The aggregated vector stores usage details of the specific time bucket.

      - `object: "organization.usage.vector_stores.result"`

        - `"organization.usage.vector_stores.result"`

      - `usage_bytes: integer`

        The vector stores usage in bytes.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

      The aggregated code interpreter sessions usage details of the specific time bucket.

      - `num_sessions: integer`

        The number of code interpreter sessions.

      - `object: "organization.usage.code_interpreter_sessions.result"`

        - `"organization.usage.code_interpreter_sessions.result"`

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

      The aggregated file search calls usage details of the specific time bucket.

      - `num_requests: integer`

        The count of file search calls.

      - `object: "organization.usage.file_searches.result"`

        - `"organization.usage.file_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `vector_store_id: optional string or null`

        When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

    - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

      The aggregated web search calls usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of model requests.

      - `num_requests: integer`

        The count of web search calls.

      - `object: "organization.usage.web_searches.result"`

        - `"organization.usage.web_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `context_level: optional string or null`

        When `group_by=context_level`, this field provides the search context size of the grouped usage result.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

      The aggregated costs details of the specific time bucket.

      - `object: "organization.costs.result"`

        - `"organization.costs.result"`

      - `amount: optional object { currency, value }`

        The monetary value in its associated currency.

        - `currency: optional string`

          Lowercase ISO-4217 currency e.g. "usd"

        - `value: optional number`

          The numeric value of the cost.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `line_item: optional string or null`

        When `group_by=line_item`, this field provides the line item of the grouped costs result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped costs result.

      - `quantity: optional number or null`

        When `group_by=line_item`, this field provides the quantity of the grouped costs result.

      - `quantity_unit: optional CostQuantityUnit or null`

        The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

        - `string`

        - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `"tokens"`

          - `"1000_tokens"`

          - `"duration_seconds"`

          - `"duration_minutes"`

          - `"duration_hours"`

          - `"gibibyte_hours"`

          - `"images"`

          - `"characters"`

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped costs result.

  - `start_time: integer`

- `has_more: boolean`

- `next_page: string or null`

- `object: "page"`

  - `"page"`

### Example

```http
curl "https://api.openai.com/v1/organization/usage/images?start_time=1730419200&limit=1" \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1730419200,
            "end_time": 1730505600,
            "results": [
                {
                    "object": "organization.usage.images.result",
                    "images": 2,
                    "num_model_requests": 2,
                    "size": null,
                    "source": null,
                    "project_id": null,
                    "user_id": null,
                    "api_key_id": null,
                    "model": null
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```

## Moderations

**get** `/organization/usage/moderations`

Get moderations usage details for the organization.

### Query Parameters

- `start_time: integer`

  Start time (Unix seconds) of the query time range, inclusive.

- `api_key_ids: optional array of string`

  Return only usage for these API keys.

- `bucket_width: optional "1m" or "1h" or "1d" (default: "1d")`

  Width of each time bucket in response. Currently `1m`, `1h` and `1d` are supported, default to `1d`.

  - `"1m"`

  - `"1h"`

  - `"1d"`

- `end_time: optional integer`

  End time (Unix seconds) of the query time range, exclusive.

- `group_by: optional array of "project_id" or "user_id" or "api_key_id" or "model"`

  Group the usage data by the specified fields. Support fields include `project_id`, `user_id`, `api_key_id`, `model` or any combination of them.

  - `"project_id"`

  - `"user_id"`

  - `"api_key_id"`

  - `"model"`

- `limit: optional integer`

  Specifies the number of buckets to return.

  - `bucket_width=1d`: default: 7, max: 31
  - `bucket_width=1h`: default: 24, max: 168
  - `bucket_width=1m`: default: 60, max: 1440

- `models: optional array of string`

  Return only usage for these models.

- `page: optional string`

  A cursor for use in pagination. Corresponding to the `next_page` field from the previous response.

- `project_ids: optional array of string`

  Return only usage for these projects.

- `user_ids: optional array of string`

  Return only usage for these users.

### Returns

- `data: array of object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket"`

    - `"bucket"`

  - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

    - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

      The aggregated completions usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.completions.result"`

        - `"organization.usage.completions.result"`

      - `output_tokens: integer`

        The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `batch: optional boolean or null`

        When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

      - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

        - `"2h"`

        - `"8h"`

        - `"unlabeled"`

      - `input_audio_tokens: optional integer`

        The aggregated number of uncached audio input tokens used.

      - `input_cache_write_12h_tokens: optional integer`

        The aggregated number of input tokens written to the cache with a 12-hour retention period.

      - `input_cache_write_30m_tokens: optional integer or null`

        The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

      - `input_cache_write_tokens: optional integer`

        The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

      - `input_cached_audio_tokens: optional integer`

        The aggregated number of cached audio input tokens used.

      - `input_cached_image_tokens: optional integer`

        The aggregated number of cached image input tokens used.

      - `input_cached_text_tokens: optional integer`

        The aggregated number of cached text input tokens used.

      - `input_cached_tokens: optional integer`

        The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `input_image_tokens: optional integer`

        The aggregated number of uncached image input tokens used.

      - `input_text_tokens: optional integer`

        The aggregated number of uncached text input tokens used, excluding cache-write tokens.

      - `input_uncached_tokens: optional integer`

        The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `output_audio_tokens: optional integer`

        The aggregated number of audio output tokens used.

      - `output_image_tokens: optional integer`

        The aggregated number of image output tokens used.

      - `output_text_tokens: optional integer`

        The aggregated number of text output tokens used.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `service_tier: optional string or null`

        When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated embeddings usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.embeddings.result"`

        - `"organization.usage.embeddings.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated moderations usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.moderations.result"`

        - `"organization.usage.moderations.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

      The aggregated images usage details of the specific time bucket.

      - `images: integer`

        The number of images processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.images.result"`

        - `"organization.usage.images.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `size: optional string or null`

        When `group_by=size`, this field provides the image size of the grouped usage result.

      - `source: optional string or null`

        When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

      The aggregated audio speeches usage details of the specific time bucket.

      - `characters: integer`

        The number of characters processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_speeches.result"`

        - `"organization.usage.audio_speeches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

      The aggregated audio transcriptions usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_transcriptions.result"`

        - `"organization.usage.audio_transcriptions.result"`

      - `seconds: integer`

        The number of seconds processed.

        `format: int64`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

      The aggregated vector stores usage details of the specific time bucket.

      - `object: "organization.usage.vector_stores.result"`

        - `"organization.usage.vector_stores.result"`

      - `usage_bytes: integer`

        The vector stores usage in bytes.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

      The aggregated code interpreter sessions usage details of the specific time bucket.

      - `num_sessions: integer`

        The number of code interpreter sessions.

      - `object: "organization.usage.code_interpreter_sessions.result"`

        - `"organization.usage.code_interpreter_sessions.result"`

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

      The aggregated file search calls usage details of the specific time bucket.

      - `num_requests: integer`

        The count of file search calls.

      - `object: "organization.usage.file_searches.result"`

        - `"organization.usage.file_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `vector_store_id: optional string or null`

        When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

    - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

      The aggregated web search calls usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of model requests.

      - `num_requests: integer`

        The count of web search calls.

      - `object: "organization.usage.web_searches.result"`

        - `"organization.usage.web_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `context_level: optional string or null`

        When `group_by=context_level`, this field provides the search context size of the grouped usage result.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

      The aggregated costs details of the specific time bucket.

      - `object: "organization.costs.result"`

        - `"organization.costs.result"`

      - `amount: optional object { currency, value }`

        The monetary value in its associated currency.

        - `currency: optional string`

          Lowercase ISO-4217 currency e.g. "usd"

        - `value: optional number`

          The numeric value of the cost.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `line_item: optional string or null`

        When `group_by=line_item`, this field provides the line item of the grouped costs result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped costs result.

      - `quantity: optional number or null`

        When `group_by=line_item`, this field provides the quantity of the grouped costs result.

      - `quantity_unit: optional CostQuantityUnit or null`

        The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

        - `string`

        - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `"tokens"`

          - `"1000_tokens"`

          - `"duration_seconds"`

          - `"duration_minutes"`

          - `"duration_hours"`

          - `"gibibyte_hours"`

          - `"images"`

          - `"characters"`

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped costs result.

  - `start_time: integer`

- `has_more: boolean`

- `next_page: string or null`

- `object: "page"`

  - `"page"`

### Example

```http
curl "https://api.openai.com/v1/organization/usage/moderations?start_time=1730419200&limit=1" \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1730419200,
            "end_time": 1730505600,
            "results": [
                {
                    "object": "organization.usage.moderations.result",
                    "input_tokens": 16,
                    "num_model_requests": 2,
                    "project_id": null,
                    "user_id": null,
                    "api_key_id": null,
                    "model": null
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```

## Vector stores

**get** `/organization/usage/vector_stores`

Get vector stores usage details for the organization.

### Query Parameters

- `start_time: integer`

  Start time (Unix seconds) of the query time range, inclusive.

- `bucket_width: optional "1m" or "1h" or "1d" (default: "1d")`

  Width of each time bucket in response. Currently `1m`, `1h` and `1d` are supported, default to `1d`.

  - `"1m"`

  - `"1h"`

  - `"1d"`

- `end_time: optional integer`

  End time (Unix seconds) of the query time range, exclusive.

- `group_by: optional array of "project_id"`

  Group the usage data by the specified fields. Support fields include `project_id`.

  - `"project_id"`

- `limit: optional integer`

  Specifies the number of buckets to return.

  - `bucket_width=1d`: default: 7, max: 31
  - `bucket_width=1h`: default: 24, max: 168
  - `bucket_width=1m`: default: 60, max: 1440

- `page: optional string`

  A cursor for use in pagination. Corresponding to the `next_page` field from the previous response.

- `project_ids: optional array of string`

  Return only usage for these projects.

### Returns

- `data: array of object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket"`

    - `"bucket"`

  - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

    - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

      The aggregated completions usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.completions.result"`

        - `"organization.usage.completions.result"`

      - `output_tokens: integer`

        The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `batch: optional boolean or null`

        When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

      - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

        - `"2h"`

        - `"8h"`

        - `"unlabeled"`

      - `input_audio_tokens: optional integer`

        The aggregated number of uncached audio input tokens used.

      - `input_cache_write_12h_tokens: optional integer`

        The aggregated number of input tokens written to the cache with a 12-hour retention period.

      - `input_cache_write_30m_tokens: optional integer or null`

        The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

      - `input_cache_write_tokens: optional integer`

        The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

      - `input_cached_audio_tokens: optional integer`

        The aggregated number of cached audio input tokens used.

      - `input_cached_image_tokens: optional integer`

        The aggregated number of cached image input tokens used.

      - `input_cached_text_tokens: optional integer`

        The aggregated number of cached text input tokens used.

      - `input_cached_tokens: optional integer`

        The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `input_image_tokens: optional integer`

        The aggregated number of uncached image input tokens used.

      - `input_text_tokens: optional integer`

        The aggregated number of uncached text input tokens used, excluding cache-write tokens.

      - `input_uncached_tokens: optional integer`

        The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `output_audio_tokens: optional integer`

        The aggregated number of audio output tokens used.

      - `output_image_tokens: optional integer`

        The aggregated number of image output tokens used.

      - `output_text_tokens: optional integer`

        The aggregated number of text output tokens used.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `service_tier: optional string or null`

        When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated embeddings usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.embeddings.result"`

        - `"organization.usage.embeddings.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated moderations usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.moderations.result"`

        - `"organization.usage.moderations.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

      The aggregated images usage details of the specific time bucket.

      - `images: integer`

        The number of images processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.images.result"`

        - `"organization.usage.images.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `size: optional string or null`

        When `group_by=size`, this field provides the image size of the grouped usage result.

      - `source: optional string or null`

        When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

      The aggregated audio speeches usage details of the specific time bucket.

      - `characters: integer`

        The number of characters processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_speeches.result"`

        - `"organization.usage.audio_speeches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

      The aggregated audio transcriptions usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_transcriptions.result"`

        - `"organization.usage.audio_transcriptions.result"`

      - `seconds: integer`

        The number of seconds processed.

        `format: int64`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

      The aggregated vector stores usage details of the specific time bucket.

      - `object: "organization.usage.vector_stores.result"`

        - `"organization.usage.vector_stores.result"`

      - `usage_bytes: integer`

        The vector stores usage in bytes.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

      The aggregated code interpreter sessions usage details of the specific time bucket.

      - `num_sessions: integer`

        The number of code interpreter sessions.

      - `object: "organization.usage.code_interpreter_sessions.result"`

        - `"organization.usage.code_interpreter_sessions.result"`

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

      The aggregated file search calls usage details of the specific time bucket.

      - `num_requests: integer`

        The count of file search calls.

      - `object: "organization.usage.file_searches.result"`

        - `"organization.usage.file_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `vector_store_id: optional string or null`

        When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

    - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

      The aggregated web search calls usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of model requests.

      - `num_requests: integer`

        The count of web search calls.

      - `object: "organization.usage.web_searches.result"`

        - `"organization.usage.web_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `context_level: optional string or null`

        When `group_by=context_level`, this field provides the search context size of the grouped usage result.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

      The aggregated costs details of the specific time bucket.

      - `object: "organization.costs.result"`

        - `"organization.costs.result"`

      - `amount: optional object { currency, value }`

        The monetary value in its associated currency.

        - `currency: optional string`

          Lowercase ISO-4217 currency e.g. "usd"

        - `value: optional number`

          The numeric value of the cost.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `line_item: optional string or null`

        When `group_by=line_item`, this field provides the line item of the grouped costs result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped costs result.

      - `quantity: optional number or null`

        When `group_by=line_item`, this field provides the quantity of the grouped costs result.

      - `quantity_unit: optional CostQuantityUnit or null`

        The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

        - `string`

        - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `"tokens"`

          - `"1000_tokens"`

          - `"duration_seconds"`

          - `"duration_minutes"`

          - `"duration_hours"`

          - `"gibibyte_hours"`

          - `"images"`

          - `"characters"`

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped costs result.

  - `start_time: integer`

- `has_more: boolean`

- `next_page: string or null`

- `object: "page"`

  - `"page"`

### Example

```http
curl "https://api.openai.com/v1/organization/usage/vector_stores?start_time=1730419200&limit=1" \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1730419200,
            "end_time": 1730505600,
            "results": [
                {
                    "object": "organization.usage.vector_stores.result",
                    "usage_bytes": 1024,
                    "project_id": null
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```

## Web search calls

**get** `/organization/usage/web_search_calls`

Get web search calls usage details for the organization.

### Query Parameters

- `start_time: integer`

  Start time (Unix seconds) of the query time range, inclusive.

- `api_key_ids: optional array of string`

  Return only usage for these API keys.

- `bucket_width: optional "1m" or "1h" or "1d" (default: "1d")`

  Width of each time bucket in response. Currently `1m`, `1h` and `1d` are supported, default to `1d`.

  - `"1m"`

  - `"1h"`

  - `"1d"`

- `context_levels: optional array of "low" or "medium" or "high"`

  Return only web search usage for these context levels.

  - `"low"`

  - `"medium"`

  - `"high"`

- `end_time: optional integer`

  End time (Unix seconds) of the query time range, exclusive.

- `group_by: optional array of "project_id" or "user_id" or "api_key_id" or 3 more`

  Group the usage data by the specified fields. Support fields include `project_id`, `user_id`, `api_key_id`, `model`, `context_level`, `api_source` or any combination of them. When grouped by `api_source`, results use `agents_api` for attributed Agents API activity and `unlabeled` for all other activity. Without source grouping, `api_source` is null.

  - `"project_id"`

  - `"user_id"`

  - `"api_key_id"`

  - `"model"`

  - `"context_level"`

  - `"api_source"`

- `limit: optional integer`

  Specifies the number of buckets to return.

  - `bucket_width=1d`: default: 7, max: 31
  - `bucket_width=1h`: default: 24, max: 168
  - `bucket_width=1m`: default: 60, max: 1440

- `models: optional array of string`

  Return only usage for these models.

- `page: optional string`

  A cursor for use in pagination. Corresponding to the `next_page` field from the previous response.

- `project_ids: optional array of string`

  Return only usage for these projects.

- `user_ids: optional array of string`

  Return only usage for these users.

### Returns

- `data: array of object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket"`

    - `"bucket"`

  - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

    - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

      The aggregated completions usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.completions.result"`

        - `"organization.usage.completions.result"`

      - `output_tokens: integer`

        The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `batch: optional boolean or null`

        When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

      - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

        - `"2h"`

        - `"8h"`

        - `"unlabeled"`

      - `input_audio_tokens: optional integer`

        The aggregated number of uncached audio input tokens used.

      - `input_cache_write_12h_tokens: optional integer`

        The aggregated number of input tokens written to the cache with a 12-hour retention period.

      - `input_cache_write_30m_tokens: optional integer or null`

        The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

      - `input_cache_write_tokens: optional integer`

        The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

      - `input_cached_audio_tokens: optional integer`

        The aggregated number of cached audio input tokens used.

      - `input_cached_image_tokens: optional integer`

        The aggregated number of cached image input tokens used.

      - `input_cached_text_tokens: optional integer`

        The aggregated number of cached text input tokens used.

      - `input_cached_tokens: optional integer`

        The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `input_image_tokens: optional integer`

        The aggregated number of uncached image input tokens used.

      - `input_text_tokens: optional integer`

        The aggregated number of uncached text input tokens used, excluding cache-write tokens.

      - `input_uncached_tokens: optional integer`

        The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `output_audio_tokens: optional integer`

        The aggregated number of audio output tokens used.

      - `output_image_tokens: optional integer`

        The aggregated number of image output tokens used.

      - `output_text_tokens: optional integer`

        The aggregated number of text output tokens used.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `service_tier: optional string or null`

        When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated embeddings usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.embeddings.result"`

        - `"organization.usage.embeddings.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

      The aggregated moderations usage details of the specific time bucket.

      - `input_tokens: integer`

        The aggregated number of input tokens used.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.moderations.result"`

        - `"organization.usage.moderations.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

      The aggregated images usage details of the specific time bucket.

      - `images: integer`

        The number of images processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.images.result"`

        - `"organization.usage.images.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `size: optional string or null`

        When `group_by=size`, this field provides the image size of the grouped usage result.

      - `source: optional string or null`

        When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

      The aggregated audio speeches usage details of the specific time bucket.

      - `characters: integer`

        The number of characters processed.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_speeches.result"`

        - `"organization.usage.audio_speeches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

      The aggregated audio transcriptions usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.audio_transcriptions.result"`

        - `"organization.usage.audio_transcriptions.result"`

      - `seconds: integer`

        The number of seconds processed.

        `format: int64`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `model: optional string or null`

        When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

      The aggregated vector stores usage details of the specific time bucket.

      - `object: "organization.usage.vector_stores.result"`

        - `"organization.usage.vector_stores.result"`

      - `usage_bytes: integer`

        The vector stores usage in bytes.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

      The aggregated code interpreter sessions usage details of the specific time bucket.

      - `num_sessions: integer`

        The number of code interpreter sessions.

      - `object: "organization.usage.code_interpreter_sessions.result"`

        - `"organization.usage.code_interpreter_sessions.result"`

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

    - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

      The aggregated file search calls usage details of the specific time bucket.

      - `num_requests: integer`

        The count of file search calls.

      - `object: "organization.usage.file_searches.result"`

        - `"organization.usage.file_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `vector_store_id: optional string or null`

        When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

    - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

      The aggregated web search calls usage details of the specific time bucket.

      - `num_model_requests: integer`

        The count of model requests.

      - `num_requests: integer`

        The count of web search calls.

      - `object: "organization.usage.web_searches.result"`

        - `"organization.usage.web_searches.result"`

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `context_level: optional string or null`

        When `group_by=context_level`, this field provides the search context size of the grouped usage result.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

      The aggregated costs details of the specific time bucket.

      - `object: "organization.costs.result"`

        - `"organization.costs.result"`

      - `amount: optional object { currency, value }`

        The monetary value in its associated currency.

        - `currency: optional string`

          Lowercase ISO-4217 currency e.g. "usd"

        - `value: optional number`

          The numeric value of the cost.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `line_item: optional string or null`

        When `group_by=line_item`, this field provides the line item of the grouped costs result.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped costs result.

      - `quantity: optional number or null`

        When `group_by=line_item`, this field provides the quantity of the grouped costs result.

      - `quantity_unit: optional CostQuantityUnit or null`

        The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

        - `string`

        - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `"tokens"`

          - `"1000_tokens"`

          - `"duration_seconds"`

          - `"duration_minutes"`

          - `"duration_hours"`

          - `"gibibyte_hours"`

          - `"images"`

          - `"characters"`

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped costs result.

  - `start_time: integer`

- `has_more: boolean`

- `next_page: string or null`

- `object: "page"`

  - `"page"`

### Example

```http
curl "https://api.openai.com/v1/organization/usage/web_search_calls?start_time=1730419200&limit=1" \
-H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
-H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "page",
    "data": [
        {
            "object": "bucket",
            "start_time": 1730419200,
            "end_time": 1730505600,
            "results": [
                {
                    "object": "organization.usage.web_searches.result",
                    "num_model_requests": 2,
                    "num_requests": 2,
                    "project_id": null,
                    "user_id": null,
                    "api_key_id": null,
                    "model": null,
                    "context_level": null
                }
            ]
        }
    ],
    "has_more": false,
    "next_page": null
}
```

## Domain Types

### Cost Model Family

- `CostModelFamily = string or "gpt-5.5" or "gpt-5.4" or "gpt-5.2" or 6 more`

  - `string`

    `minLength: 1`

  - `"gpt-5.5" or "gpt-5.4" or "gpt-5.2" or 6 more`

    - `"gpt-5.5"`

    - `"gpt-5.4"`

    - `"gpt-5.2"`

    - `"gpt-5.1"`

    - `"gpt-5"`

    - `"gpt-4.1"`

    - `"gpt-4o"`

    - `"o3"`

    - `"o4-mini"`

### Cost Quantity Unit

- `CostQuantityUnit = string or "tokens" or "1000_tokens" or "duration_seconds" or 5 more`

  The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

  - `string`

  - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

    The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

    - `"tokens"`

    - `"1000_tokens"`

    - `"duration_seconds"`

    - `"duration_minutes"`

    - `"duration_hours"`

    - `"gibibyte_hours"`

    - `"images"`

    - `"characters"`

### Usage Audio Speeches Response

- `UsageAudioSpeechesResponse object { data, has_more, next_page, object }`

  - `data: array of object { end_time, object, results, start_time }`

    - `end_time: integer`

    - `object: "bucket"`

      - `"bucket"`

    - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

      - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

        The aggregated completions usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.completions.result"`

          - `"organization.usage.completions.result"`

        - `output_tokens: integer`

          The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `batch: optional boolean or null`

          When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

        - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

          - `"2h"`

          - `"8h"`

          - `"unlabeled"`

        - `input_audio_tokens: optional integer`

          The aggregated number of uncached audio input tokens used.

        - `input_cache_write_12h_tokens: optional integer`

          The aggregated number of input tokens written to the cache with a 12-hour retention period.

        - `input_cache_write_30m_tokens: optional integer or null`

          The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

        - `input_cache_write_tokens: optional integer`

          The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

        - `input_cached_audio_tokens: optional integer`

          The aggregated number of cached audio input tokens used.

        - `input_cached_image_tokens: optional integer`

          The aggregated number of cached image input tokens used.

        - `input_cached_text_tokens: optional integer`

          The aggregated number of cached text input tokens used.

        - `input_cached_tokens: optional integer`

          The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `input_image_tokens: optional integer`

          The aggregated number of uncached image input tokens used.

        - `input_text_tokens: optional integer`

          The aggregated number of uncached text input tokens used, excluding cache-write tokens.

        - `input_uncached_tokens: optional integer`

          The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `output_audio_tokens: optional integer`

          The aggregated number of audio output tokens used.

        - `output_image_tokens: optional integer`

          The aggregated number of image output tokens used.

        - `output_text_tokens: optional integer`

          The aggregated number of text output tokens used.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `service_tier: optional string or null`

          When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated embeddings usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.embeddings.result"`

          - `"organization.usage.embeddings.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated moderations usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.moderations.result"`

          - `"organization.usage.moderations.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

        The aggregated images usage details of the specific time bucket.

        - `images: integer`

          The number of images processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.images.result"`

          - `"organization.usage.images.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `size: optional string or null`

          When `group_by=size`, this field provides the image size of the grouped usage result.

        - `source: optional string or null`

          When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

        The aggregated audio speeches usage details of the specific time bucket.

        - `characters: integer`

          The number of characters processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_speeches.result"`

          - `"organization.usage.audio_speeches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

        The aggregated audio transcriptions usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_transcriptions.result"`

          - `"organization.usage.audio_transcriptions.result"`

        - `seconds: integer`

          The number of seconds processed.

          `format: int64`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

        The aggregated vector stores usage details of the specific time bucket.

        - `object: "organization.usage.vector_stores.result"`

          - `"organization.usage.vector_stores.result"`

        - `usage_bytes: integer`

          The vector stores usage in bytes.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

        The aggregated code interpreter sessions usage details of the specific time bucket.

        - `num_sessions: integer`

          The number of code interpreter sessions.

        - `object: "organization.usage.code_interpreter_sessions.result"`

          - `"organization.usage.code_interpreter_sessions.result"`

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

        The aggregated file search calls usage details of the specific time bucket.

        - `num_requests: integer`

          The count of file search calls.

        - `object: "organization.usage.file_searches.result"`

          - `"organization.usage.file_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

        - `vector_store_id: optional string or null`

          When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

      - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

        The aggregated web search calls usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of model requests.

        - `num_requests: integer`

          The count of web search calls.

        - `object: "organization.usage.web_searches.result"`

          - `"organization.usage.web_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `context_level: optional string or null`

          When `group_by=context_level`, this field provides the search context size of the grouped usage result.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

        The aggregated costs details of the specific time bucket.

        - `object: "organization.costs.result"`

          - `"organization.costs.result"`

        - `amount: optional object { currency, value }`

          The monetary value in its associated currency.

          - `currency: optional string`

            Lowercase ISO-4217 currency e.g. "usd"

          - `value: optional number`

            The numeric value of the cost.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `line_item: optional string or null`

          When `group_by=line_item`, this field provides the line item of the grouped costs result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped costs result.

        - `quantity: optional number or null`

          When `group_by=line_item`, this field provides the quantity of the grouped costs result.

        - `quantity_unit: optional CostQuantityUnit or null`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `string`

          - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

            The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

            - `"tokens"`

            - `"1000_tokens"`

            - `"duration_seconds"`

            - `"duration_minutes"`

            - `"duration_hours"`

            - `"gibibyte_hours"`

            - `"images"`

            - `"characters"`

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped costs result.

    - `start_time: integer`

  - `has_more: boolean`

  - `next_page: string or null`

  - `object: "page"`

    - `"page"`

### Usage Audio Transcriptions Response

- `UsageAudioTranscriptionsResponse object { data, has_more, next_page, object }`

  - `data: array of object { end_time, object, results, start_time }`

    - `end_time: integer`

    - `object: "bucket"`

      - `"bucket"`

    - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

      - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

        The aggregated completions usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.completions.result"`

          - `"organization.usage.completions.result"`

        - `output_tokens: integer`

          The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `batch: optional boolean or null`

          When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

        - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

          - `"2h"`

          - `"8h"`

          - `"unlabeled"`

        - `input_audio_tokens: optional integer`

          The aggregated number of uncached audio input tokens used.

        - `input_cache_write_12h_tokens: optional integer`

          The aggregated number of input tokens written to the cache with a 12-hour retention period.

        - `input_cache_write_30m_tokens: optional integer or null`

          The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

        - `input_cache_write_tokens: optional integer`

          The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

        - `input_cached_audio_tokens: optional integer`

          The aggregated number of cached audio input tokens used.

        - `input_cached_image_tokens: optional integer`

          The aggregated number of cached image input tokens used.

        - `input_cached_text_tokens: optional integer`

          The aggregated number of cached text input tokens used.

        - `input_cached_tokens: optional integer`

          The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `input_image_tokens: optional integer`

          The aggregated number of uncached image input tokens used.

        - `input_text_tokens: optional integer`

          The aggregated number of uncached text input tokens used, excluding cache-write tokens.

        - `input_uncached_tokens: optional integer`

          The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `output_audio_tokens: optional integer`

          The aggregated number of audio output tokens used.

        - `output_image_tokens: optional integer`

          The aggregated number of image output tokens used.

        - `output_text_tokens: optional integer`

          The aggregated number of text output tokens used.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `service_tier: optional string or null`

          When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated embeddings usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.embeddings.result"`

          - `"organization.usage.embeddings.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated moderations usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.moderations.result"`

          - `"organization.usage.moderations.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

        The aggregated images usage details of the specific time bucket.

        - `images: integer`

          The number of images processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.images.result"`

          - `"organization.usage.images.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `size: optional string or null`

          When `group_by=size`, this field provides the image size of the grouped usage result.

        - `source: optional string or null`

          When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

        The aggregated audio speeches usage details of the specific time bucket.

        - `characters: integer`

          The number of characters processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_speeches.result"`

          - `"organization.usage.audio_speeches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

        The aggregated audio transcriptions usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_transcriptions.result"`

          - `"organization.usage.audio_transcriptions.result"`

        - `seconds: integer`

          The number of seconds processed.

          `format: int64`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

        The aggregated vector stores usage details of the specific time bucket.

        - `object: "organization.usage.vector_stores.result"`

          - `"organization.usage.vector_stores.result"`

        - `usage_bytes: integer`

          The vector stores usage in bytes.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

        The aggregated code interpreter sessions usage details of the specific time bucket.

        - `num_sessions: integer`

          The number of code interpreter sessions.

        - `object: "organization.usage.code_interpreter_sessions.result"`

          - `"organization.usage.code_interpreter_sessions.result"`

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

        The aggregated file search calls usage details of the specific time bucket.

        - `num_requests: integer`

          The count of file search calls.

        - `object: "organization.usage.file_searches.result"`

          - `"organization.usage.file_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

        - `vector_store_id: optional string or null`

          When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

      - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

        The aggregated web search calls usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of model requests.

        - `num_requests: integer`

          The count of web search calls.

        - `object: "organization.usage.web_searches.result"`

          - `"organization.usage.web_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `context_level: optional string or null`

          When `group_by=context_level`, this field provides the search context size of the grouped usage result.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

        The aggregated costs details of the specific time bucket.

        - `object: "organization.costs.result"`

          - `"organization.costs.result"`

        - `amount: optional object { currency, value }`

          The monetary value in its associated currency.

          - `currency: optional string`

            Lowercase ISO-4217 currency e.g. "usd"

          - `value: optional number`

            The numeric value of the cost.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `line_item: optional string or null`

          When `group_by=line_item`, this field provides the line item of the grouped costs result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped costs result.

        - `quantity: optional number or null`

          When `group_by=line_item`, this field provides the quantity of the grouped costs result.

        - `quantity_unit: optional CostQuantityUnit or null`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `string`

          - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

            The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

            - `"tokens"`

            - `"1000_tokens"`

            - `"duration_seconds"`

            - `"duration_minutes"`

            - `"duration_hours"`

            - `"gibibyte_hours"`

            - `"images"`

            - `"characters"`

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped costs result.

    - `start_time: integer`

  - `has_more: boolean`

  - `next_page: string or null`

  - `object: "page"`

    - `"page"`

### Usage Code Interpreter Sessions Response

- `UsageCodeInterpreterSessionsResponse object { data, has_more, next_page, object }`

  - `data: array of object { end_time, object, results, start_time }`

    - `end_time: integer`

    - `object: "bucket"`

      - `"bucket"`

    - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

      - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

        The aggregated completions usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.completions.result"`

          - `"organization.usage.completions.result"`

        - `output_tokens: integer`

          The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `batch: optional boolean or null`

          When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

        - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

          - `"2h"`

          - `"8h"`

          - `"unlabeled"`

        - `input_audio_tokens: optional integer`

          The aggregated number of uncached audio input tokens used.

        - `input_cache_write_12h_tokens: optional integer`

          The aggregated number of input tokens written to the cache with a 12-hour retention period.

        - `input_cache_write_30m_tokens: optional integer or null`

          The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

        - `input_cache_write_tokens: optional integer`

          The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

        - `input_cached_audio_tokens: optional integer`

          The aggregated number of cached audio input tokens used.

        - `input_cached_image_tokens: optional integer`

          The aggregated number of cached image input tokens used.

        - `input_cached_text_tokens: optional integer`

          The aggregated number of cached text input tokens used.

        - `input_cached_tokens: optional integer`

          The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `input_image_tokens: optional integer`

          The aggregated number of uncached image input tokens used.

        - `input_text_tokens: optional integer`

          The aggregated number of uncached text input tokens used, excluding cache-write tokens.

        - `input_uncached_tokens: optional integer`

          The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `output_audio_tokens: optional integer`

          The aggregated number of audio output tokens used.

        - `output_image_tokens: optional integer`

          The aggregated number of image output tokens used.

        - `output_text_tokens: optional integer`

          The aggregated number of text output tokens used.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `service_tier: optional string or null`

          When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated embeddings usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.embeddings.result"`

          - `"organization.usage.embeddings.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated moderations usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.moderations.result"`

          - `"organization.usage.moderations.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

        The aggregated images usage details of the specific time bucket.

        - `images: integer`

          The number of images processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.images.result"`

          - `"organization.usage.images.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `size: optional string or null`

          When `group_by=size`, this field provides the image size of the grouped usage result.

        - `source: optional string or null`

          When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

        The aggregated audio speeches usage details of the specific time bucket.

        - `characters: integer`

          The number of characters processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_speeches.result"`

          - `"organization.usage.audio_speeches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

        The aggregated audio transcriptions usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_transcriptions.result"`

          - `"organization.usage.audio_transcriptions.result"`

        - `seconds: integer`

          The number of seconds processed.

          `format: int64`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

        The aggregated vector stores usage details of the specific time bucket.

        - `object: "organization.usage.vector_stores.result"`

          - `"organization.usage.vector_stores.result"`

        - `usage_bytes: integer`

          The vector stores usage in bytes.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

        The aggregated code interpreter sessions usage details of the specific time bucket.

        - `num_sessions: integer`

          The number of code interpreter sessions.

        - `object: "organization.usage.code_interpreter_sessions.result"`

          - `"organization.usage.code_interpreter_sessions.result"`

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

        The aggregated file search calls usage details of the specific time bucket.

        - `num_requests: integer`

          The count of file search calls.

        - `object: "organization.usage.file_searches.result"`

          - `"organization.usage.file_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

        - `vector_store_id: optional string or null`

          When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

      - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

        The aggregated web search calls usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of model requests.

        - `num_requests: integer`

          The count of web search calls.

        - `object: "organization.usage.web_searches.result"`

          - `"organization.usage.web_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `context_level: optional string or null`

          When `group_by=context_level`, this field provides the search context size of the grouped usage result.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

        The aggregated costs details of the specific time bucket.

        - `object: "organization.costs.result"`

          - `"organization.costs.result"`

        - `amount: optional object { currency, value }`

          The monetary value in its associated currency.

          - `currency: optional string`

            Lowercase ISO-4217 currency e.g. "usd"

          - `value: optional number`

            The numeric value of the cost.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `line_item: optional string or null`

          When `group_by=line_item`, this field provides the line item of the grouped costs result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped costs result.

        - `quantity: optional number or null`

          When `group_by=line_item`, this field provides the quantity of the grouped costs result.

        - `quantity_unit: optional CostQuantityUnit or null`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `string`

          - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

            The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

            - `"tokens"`

            - `"1000_tokens"`

            - `"duration_seconds"`

            - `"duration_minutes"`

            - `"duration_hours"`

            - `"gibibyte_hours"`

            - `"images"`

            - `"characters"`

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped costs result.

    - `start_time: integer`

  - `has_more: boolean`

  - `next_page: string or null`

  - `object: "page"`

    - `"page"`

### Usage Completions Response

- `UsageCompletionsResponse object { data, has_more, next_page, object }`

  - `data: array of object { end_time, object, results, start_time }`

    - `end_time: integer`

    - `object: "bucket"`

      - `"bucket"`

    - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

      - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

        The aggregated completions usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.completions.result"`

          - `"organization.usage.completions.result"`

        - `output_tokens: integer`

          The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `batch: optional boolean or null`

          When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

        - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

          - `"2h"`

          - `"8h"`

          - `"unlabeled"`

        - `input_audio_tokens: optional integer`

          The aggregated number of uncached audio input tokens used.

        - `input_cache_write_12h_tokens: optional integer`

          The aggregated number of input tokens written to the cache with a 12-hour retention period.

        - `input_cache_write_30m_tokens: optional integer or null`

          The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

        - `input_cache_write_tokens: optional integer`

          The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

        - `input_cached_audio_tokens: optional integer`

          The aggregated number of cached audio input tokens used.

        - `input_cached_image_tokens: optional integer`

          The aggregated number of cached image input tokens used.

        - `input_cached_text_tokens: optional integer`

          The aggregated number of cached text input tokens used.

        - `input_cached_tokens: optional integer`

          The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `input_image_tokens: optional integer`

          The aggregated number of uncached image input tokens used.

        - `input_text_tokens: optional integer`

          The aggregated number of uncached text input tokens used, excluding cache-write tokens.

        - `input_uncached_tokens: optional integer`

          The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `output_audio_tokens: optional integer`

          The aggregated number of audio output tokens used.

        - `output_image_tokens: optional integer`

          The aggregated number of image output tokens used.

        - `output_text_tokens: optional integer`

          The aggregated number of text output tokens used.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `service_tier: optional string or null`

          When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated embeddings usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.embeddings.result"`

          - `"organization.usage.embeddings.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated moderations usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.moderations.result"`

          - `"organization.usage.moderations.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

        The aggregated images usage details of the specific time bucket.

        - `images: integer`

          The number of images processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.images.result"`

          - `"organization.usage.images.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `size: optional string or null`

          When `group_by=size`, this field provides the image size of the grouped usage result.

        - `source: optional string or null`

          When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

        The aggregated audio speeches usage details of the specific time bucket.

        - `characters: integer`

          The number of characters processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_speeches.result"`

          - `"organization.usage.audio_speeches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

        The aggregated audio transcriptions usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_transcriptions.result"`

          - `"organization.usage.audio_transcriptions.result"`

        - `seconds: integer`

          The number of seconds processed.

          `format: int64`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

        The aggregated vector stores usage details of the specific time bucket.

        - `object: "organization.usage.vector_stores.result"`

          - `"organization.usage.vector_stores.result"`

        - `usage_bytes: integer`

          The vector stores usage in bytes.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

        The aggregated code interpreter sessions usage details of the specific time bucket.

        - `num_sessions: integer`

          The number of code interpreter sessions.

        - `object: "organization.usage.code_interpreter_sessions.result"`

          - `"organization.usage.code_interpreter_sessions.result"`

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

        The aggregated file search calls usage details of the specific time bucket.

        - `num_requests: integer`

          The count of file search calls.

        - `object: "organization.usage.file_searches.result"`

          - `"organization.usage.file_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

        - `vector_store_id: optional string or null`

          When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

      - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

        The aggregated web search calls usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of model requests.

        - `num_requests: integer`

          The count of web search calls.

        - `object: "organization.usage.web_searches.result"`

          - `"organization.usage.web_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `context_level: optional string or null`

          When `group_by=context_level`, this field provides the search context size of the grouped usage result.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

        The aggregated costs details of the specific time bucket.

        - `object: "organization.costs.result"`

          - `"organization.costs.result"`

        - `amount: optional object { currency, value }`

          The monetary value in its associated currency.

          - `currency: optional string`

            Lowercase ISO-4217 currency e.g. "usd"

          - `value: optional number`

            The numeric value of the cost.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `line_item: optional string or null`

          When `group_by=line_item`, this field provides the line item of the grouped costs result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped costs result.

        - `quantity: optional number or null`

          When `group_by=line_item`, this field provides the quantity of the grouped costs result.

        - `quantity_unit: optional CostQuantityUnit or null`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `string`

          - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

            The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

            - `"tokens"`

            - `"1000_tokens"`

            - `"duration_seconds"`

            - `"duration_minutes"`

            - `"duration_hours"`

            - `"gibibyte_hours"`

            - `"images"`

            - `"characters"`

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped costs result.

    - `start_time: integer`

  - `has_more: boolean`

  - `next_page: string or null`

  - `object: "page"`

    - `"page"`

### Usage Costs Response

- `UsageCostsResponse object { end_time, object, results, start_time }`

  - `end_time: integer`

  - `object: "bucket" (default: "bucket")`

    - `"bucket"`

  - `results: array of object { amount, line_item, object, 11 more }`

    - `amount: object { currency, value }`

      - `currency: string`

      - `value: number`

    - `line_item: string or null`

    - `object: "organization.costs.result" (default: "organization.costs.result")`

      - `"organization.costs.result"`

    - `project_id: string or null`

    - `api_key_id: optional string or null`

    - `api_source: optional string or null`

      API source (agents_api or unlabeled) when grouped by api_source; otherwise null. Unlabeled includes records without published source attribution.

    - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

      The background completion window for this result. When group_by includes completion_window, the value is 2h, 8h, or unlabeled if the window is unknown or does not apply. Otherwise, the value is null.

      - `"2h"`

      - `"8h"`

      - `"unlabeled"`

    - `list_amount: optional object { currency, value }  or null`

      Cost at the list prices in effect when the usage occurred, before discounts and incentives. Includes signed adjustments. Null for buckets before December 17, 2026 (UTC).

      - `currency: string`

      - `value: number`

    - `model: optional string or null`

      The model associated with the billed product, including purchased capacity. This may differ from the model ID used in a request, including fine-tuned model IDs. Null when line_item is null or a model association is unavailable or not applicable.

    - `model_family: optional string or null`

      Billing reporting-family label when grouped by model_family. Null for charges without a mapping, or when not grouped by family, even if filtered. New labels may be added, and some labels describe non-model charges.

    - `quantity: optional number or null`

    - `quantity_unit: optional string or "tokens" or "1000_tokens" or "duration_seconds" or 5 more or null`

      - `string`

      - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

        - `"tokens"`

        - `"1000_tokens"`

        - `"duration_seconds"`

        - `"duration_minutes"`

        - `"duration_hours"`

        - `"gibibyte_hours"`

        - `"images"`

        - `"characters"`

    - `token_type: optional string or null`

      The billed token category: `input`, `output`, `input_cached`, `input_cache_write_30m`, `input_cache_write_12h`, or `total`. For inference charges, `input` excludes separately billed cache reads and writes. For Scale Tier purchases, these categories describe purchased capacity. Null when line_item is null or when the category is unknown or inapplicable. Additional values may be introduced in the future.

    - `user_id: optional string or null`

  - `start_time: integer`

### Usage Decisions Response

- `UsageDecisionsResponse object { data, has_more, next_page, object }`

  - `data: array of object { end_time, object, results, start_time }`

    - `end_time: integer`

    - `object: "bucket" (default: "bucket")`

      - `"bucket"`

    - `results: array of object { input_tokens, num_model_requests, object, 22 more }`

      - `input_tokens: integer`

        The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `num_model_requests: integer`

        The count of requests made to the model.

      - `object: "organization.usage.decisions.result" (default: "organization.usage.decisions.result")`

        - `"organization.usage.decisions.result"`

      - `output_tokens: integer`

        The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `api_key_id: optional string or null`

        When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

      - `api_source: optional "agents_api" or "unlabeled" or null`

        When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

        - `"agents_api"`

        - `"unlabeled"`

      - `batch: optional boolean or null`

        When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

      - `input_audio_tokens: optional integer or null`

        The aggregated number of uncached audio input tokens used.

      - `input_cache_write_12h_tokens: optional integer or null`

        The aggregated number of input tokens written to the cache with a 12-hour retention period.

      - `input_cache_write_30m_tokens: optional integer or null`

        The aggregated number of input tokens written to the cache with a 30-minute retention period.

      - `input_cache_write_tokens: optional integer or null`

        The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

      - `input_cached_audio_tokens: optional integer or null`

        The aggregated number of cached audio input tokens used.

      - `input_cached_image_tokens: optional integer or null`

        The aggregated number of cached image input tokens used.

      - `input_cached_text_tokens: optional integer or null`

        The aggregated number of cached text input tokens used.

      - `input_cached_tokens: optional integer or null`

        The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

      - `input_image_tokens: optional integer or null`

        The aggregated number of uncached image input tokens used.

      - `input_text_tokens: optional integer or null`

        The aggregated number of uncached text input tokens used, excluding cache-write tokens.

      - `input_uncached_tokens: optional integer or null`

        The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

      - `model: optional string or null`

        When `group_by=model`, this field provides the model name of the grouped usage result.

      - `output_audio_tokens: optional integer or null`

        The aggregated number of audio output tokens used.

      - `output_image_tokens: optional integer or null`

        The aggregated number of image output tokens used.

      - `output_text_tokens: optional integer or null`

        The aggregated number of text output tokens used.

      - `project_id: optional string or null`

        When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `service_tier: optional string or null`

        When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

      - `user_id: optional string or null`

        When `group_by=user_id`, this field provides the user ID of the grouped usage result.

    - `start_time: integer`

  - `has_more: boolean`

  - `next_page: string or null`

  - `object: "page" (default: "page")`

    - `"page"`

### Usage Embeddings Response

- `UsageEmbeddingsResponse object { data, has_more, next_page, object }`

  - `data: array of object { end_time, object, results, start_time }`

    - `end_time: integer`

    - `object: "bucket"`

      - `"bucket"`

    - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

      - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

        The aggregated completions usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.completions.result"`

          - `"organization.usage.completions.result"`

        - `output_tokens: integer`

          The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `batch: optional boolean or null`

          When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

        - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

          - `"2h"`

          - `"8h"`

          - `"unlabeled"`

        - `input_audio_tokens: optional integer`

          The aggregated number of uncached audio input tokens used.

        - `input_cache_write_12h_tokens: optional integer`

          The aggregated number of input tokens written to the cache with a 12-hour retention period.

        - `input_cache_write_30m_tokens: optional integer or null`

          The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

        - `input_cache_write_tokens: optional integer`

          The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

        - `input_cached_audio_tokens: optional integer`

          The aggregated number of cached audio input tokens used.

        - `input_cached_image_tokens: optional integer`

          The aggregated number of cached image input tokens used.

        - `input_cached_text_tokens: optional integer`

          The aggregated number of cached text input tokens used.

        - `input_cached_tokens: optional integer`

          The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `input_image_tokens: optional integer`

          The aggregated number of uncached image input tokens used.

        - `input_text_tokens: optional integer`

          The aggregated number of uncached text input tokens used, excluding cache-write tokens.

        - `input_uncached_tokens: optional integer`

          The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `output_audio_tokens: optional integer`

          The aggregated number of audio output tokens used.

        - `output_image_tokens: optional integer`

          The aggregated number of image output tokens used.

        - `output_text_tokens: optional integer`

          The aggregated number of text output tokens used.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `service_tier: optional string or null`

          When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated embeddings usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.embeddings.result"`

          - `"organization.usage.embeddings.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated moderations usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.moderations.result"`

          - `"organization.usage.moderations.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

        The aggregated images usage details of the specific time bucket.

        - `images: integer`

          The number of images processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.images.result"`

          - `"organization.usage.images.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `size: optional string or null`

          When `group_by=size`, this field provides the image size of the grouped usage result.

        - `source: optional string or null`

          When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

        The aggregated audio speeches usage details of the specific time bucket.

        - `characters: integer`

          The number of characters processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_speeches.result"`

          - `"organization.usage.audio_speeches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

        The aggregated audio transcriptions usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_transcriptions.result"`

          - `"organization.usage.audio_transcriptions.result"`

        - `seconds: integer`

          The number of seconds processed.

          `format: int64`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

        The aggregated vector stores usage details of the specific time bucket.

        - `object: "organization.usage.vector_stores.result"`

          - `"organization.usage.vector_stores.result"`

        - `usage_bytes: integer`

          The vector stores usage in bytes.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

        The aggregated code interpreter sessions usage details of the specific time bucket.

        - `num_sessions: integer`

          The number of code interpreter sessions.

        - `object: "organization.usage.code_interpreter_sessions.result"`

          - `"organization.usage.code_interpreter_sessions.result"`

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

        The aggregated file search calls usage details of the specific time bucket.

        - `num_requests: integer`

          The count of file search calls.

        - `object: "organization.usage.file_searches.result"`

          - `"organization.usage.file_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

        - `vector_store_id: optional string or null`

          When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

      - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

        The aggregated web search calls usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of model requests.

        - `num_requests: integer`

          The count of web search calls.

        - `object: "organization.usage.web_searches.result"`

          - `"organization.usage.web_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `context_level: optional string or null`

          When `group_by=context_level`, this field provides the search context size of the grouped usage result.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

        The aggregated costs details of the specific time bucket.

        - `object: "organization.costs.result"`

          - `"organization.costs.result"`

        - `amount: optional object { currency, value }`

          The monetary value in its associated currency.

          - `currency: optional string`

            Lowercase ISO-4217 currency e.g. "usd"

          - `value: optional number`

            The numeric value of the cost.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `line_item: optional string or null`

          When `group_by=line_item`, this field provides the line item of the grouped costs result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped costs result.

        - `quantity: optional number or null`

          When `group_by=line_item`, this field provides the quantity of the grouped costs result.

        - `quantity_unit: optional CostQuantityUnit or null`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `string`

          - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

            The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

            - `"tokens"`

            - `"1000_tokens"`

            - `"duration_seconds"`

            - `"duration_minutes"`

            - `"duration_hours"`

            - `"gibibyte_hours"`

            - `"images"`

            - `"characters"`

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped costs result.

    - `start_time: integer`

  - `has_more: boolean`

  - `next_page: string or null`

  - `object: "page"`

    - `"page"`

### Usage File Search Calls Response

- `UsageFileSearchCallsResponse object { data, has_more, next_page, object }`

  - `data: array of object { end_time, object, results, start_time }`

    - `end_time: integer`

    - `object: "bucket"`

      - `"bucket"`

    - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

      - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

        The aggregated completions usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.completions.result"`

          - `"organization.usage.completions.result"`

        - `output_tokens: integer`

          The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `batch: optional boolean or null`

          When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

        - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

          - `"2h"`

          - `"8h"`

          - `"unlabeled"`

        - `input_audio_tokens: optional integer`

          The aggregated number of uncached audio input tokens used.

        - `input_cache_write_12h_tokens: optional integer`

          The aggregated number of input tokens written to the cache with a 12-hour retention period.

        - `input_cache_write_30m_tokens: optional integer or null`

          The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

        - `input_cache_write_tokens: optional integer`

          The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

        - `input_cached_audio_tokens: optional integer`

          The aggregated number of cached audio input tokens used.

        - `input_cached_image_tokens: optional integer`

          The aggregated number of cached image input tokens used.

        - `input_cached_text_tokens: optional integer`

          The aggregated number of cached text input tokens used.

        - `input_cached_tokens: optional integer`

          The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `input_image_tokens: optional integer`

          The aggregated number of uncached image input tokens used.

        - `input_text_tokens: optional integer`

          The aggregated number of uncached text input tokens used, excluding cache-write tokens.

        - `input_uncached_tokens: optional integer`

          The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `output_audio_tokens: optional integer`

          The aggregated number of audio output tokens used.

        - `output_image_tokens: optional integer`

          The aggregated number of image output tokens used.

        - `output_text_tokens: optional integer`

          The aggregated number of text output tokens used.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `service_tier: optional string or null`

          When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated embeddings usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.embeddings.result"`

          - `"organization.usage.embeddings.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated moderations usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.moderations.result"`

          - `"organization.usage.moderations.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

        The aggregated images usage details of the specific time bucket.

        - `images: integer`

          The number of images processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.images.result"`

          - `"organization.usage.images.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `size: optional string or null`

          When `group_by=size`, this field provides the image size of the grouped usage result.

        - `source: optional string or null`

          When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

        The aggregated audio speeches usage details of the specific time bucket.

        - `characters: integer`

          The number of characters processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_speeches.result"`

          - `"organization.usage.audio_speeches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

        The aggregated audio transcriptions usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_transcriptions.result"`

          - `"organization.usage.audio_transcriptions.result"`

        - `seconds: integer`

          The number of seconds processed.

          `format: int64`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

        The aggregated vector stores usage details of the specific time bucket.

        - `object: "organization.usage.vector_stores.result"`

          - `"organization.usage.vector_stores.result"`

        - `usage_bytes: integer`

          The vector stores usage in bytes.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

        The aggregated code interpreter sessions usage details of the specific time bucket.

        - `num_sessions: integer`

          The number of code interpreter sessions.

        - `object: "organization.usage.code_interpreter_sessions.result"`

          - `"organization.usage.code_interpreter_sessions.result"`

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

        The aggregated file search calls usage details of the specific time bucket.

        - `num_requests: integer`

          The count of file search calls.

        - `object: "organization.usage.file_searches.result"`

          - `"organization.usage.file_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

        - `vector_store_id: optional string or null`

          When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

      - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

        The aggregated web search calls usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of model requests.

        - `num_requests: integer`

          The count of web search calls.

        - `object: "organization.usage.web_searches.result"`

          - `"organization.usage.web_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `context_level: optional string or null`

          When `group_by=context_level`, this field provides the search context size of the grouped usage result.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

        The aggregated costs details of the specific time bucket.

        - `object: "organization.costs.result"`

          - `"organization.costs.result"`

        - `amount: optional object { currency, value }`

          The monetary value in its associated currency.

          - `currency: optional string`

            Lowercase ISO-4217 currency e.g. "usd"

          - `value: optional number`

            The numeric value of the cost.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `line_item: optional string or null`

          When `group_by=line_item`, this field provides the line item of the grouped costs result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped costs result.

        - `quantity: optional number or null`

          When `group_by=line_item`, this field provides the quantity of the grouped costs result.

        - `quantity_unit: optional CostQuantityUnit or null`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `string`

          - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

            The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

            - `"tokens"`

            - `"1000_tokens"`

            - `"duration_seconds"`

            - `"duration_minutes"`

            - `"duration_hours"`

            - `"gibibyte_hours"`

            - `"images"`

            - `"characters"`

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped costs result.

    - `start_time: integer`

  - `has_more: boolean`

  - `next_page: string or null`

  - `object: "page"`

    - `"page"`

### Usage Images Response

- `UsageImagesResponse object { data, has_more, next_page, object }`

  - `data: array of object { end_time, object, results, start_time }`

    - `end_time: integer`

    - `object: "bucket"`

      - `"bucket"`

    - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

      - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

        The aggregated completions usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.completions.result"`

          - `"organization.usage.completions.result"`

        - `output_tokens: integer`

          The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `batch: optional boolean or null`

          When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

        - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

          - `"2h"`

          - `"8h"`

          - `"unlabeled"`

        - `input_audio_tokens: optional integer`

          The aggregated number of uncached audio input tokens used.

        - `input_cache_write_12h_tokens: optional integer`

          The aggregated number of input tokens written to the cache with a 12-hour retention period.

        - `input_cache_write_30m_tokens: optional integer or null`

          The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

        - `input_cache_write_tokens: optional integer`

          The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

        - `input_cached_audio_tokens: optional integer`

          The aggregated number of cached audio input tokens used.

        - `input_cached_image_tokens: optional integer`

          The aggregated number of cached image input tokens used.

        - `input_cached_text_tokens: optional integer`

          The aggregated number of cached text input tokens used.

        - `input_cached_tokens: optional integer`

          The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `input_image_tokens: optional integer`

          The aggregated number of uncached image input tokens used.

        - `input_text_tokens: optional integer`

          The aggregated number of uncached text input tokens used, excluding cache-write tokens.

        - `input_uncached_tokens: optional integer`

          The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `output_audio_tokens: optional integer`

          The aggregated number of audio output tokens used.

        - `output_image_tokens: optional integer`

          The aggregated number of image output tokens used.

        - `output_text_tokens: optional integer`

          The aggregated number of text output tokens used.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `service_tier: optional string or null`

          When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated embeddings usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.embeddings.result"`

          - `"organization.usage.embeddings.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated moderations usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.moderations.result"`

          - `"organization.usage.moderations.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

        The aggregated images usage details of the specific time bucket.

        - `images: integer`

          The number of images processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.images.result"`

          - `"organization.usage.images.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `size: optional string or null`

          When `group_by=size`, this field provides the image size of the grouped usage result.

        - `source: optional string or null`

          When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

        The aggregated audio speeches usage details of the specific time bucket.

        - `characters: integer`

          The number of characters processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_speeches.result"`

          - `"organization.usage.audio_speeches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

        The aggregated audio transcriptions usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_transcriptions.result"`

          - `"organization.usage.audio_transcriptions.result"`

        - `seconds: integer`

          The number of seconds processed.

          `format: int64`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

        The aggregated vector stores usage details of the specific time bucket.

        - `object: "organization.usage.vector_stores.result"`

          - `"organization.usage.vector_stores.result"`

        - `usage_bytes: integer`

          The vector stores usage in bytes.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

        The aggregated code interpreter sessions usage details of the specific time bucket.

        - `num_sessions: integer`

          The number of code interpreter sessions.

        - `object: "organization.usage.code_interpreter_sessions.result"`

          - `"organization.usage.code_interpreter_sessions.result"`

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

        The aggregated file search calls usage details of the specific time bucket.

        - `num_requests: integer`

          The count of file search calls.

        - `object: "organization.usage.file_searches.result"`

          - `"organization.usage.file_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

        - `vector_store_id: optional string or null`

          When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

      - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

        The aggregated web search calls usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of model requests.

        - `num_requests: integer`

          The count of web search calls.

        - `object: "organization.usage.web_searches.result"`

          - `"organization.usage.web_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `context_level: optional string or null`

          When `group_by=context_level`, this field provides the search context size of the grouped usage result.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

        The aggregated costs details of the specific time bucket.

        - `object: "organization.costs.result"`

          - `"organization.costs.result"`

        - `amount: optional object { currency, value }`

          The monetary value in its associated currency.

          - `currency: optional string`

            Lowercase ISO-4217 currency e.g. "usd"

          - `value: optional number`

            The numeric value of the cost.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `line_item: optional string or null`

          When `group_by=line_item`, this field provides the line item of the grouped costs result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped costs result.

        - `quantity: optional number or null`

          When `group_by=line_item`, this field provides the quantity of the grouped costs result.

        - `quantity_unit: optional CostQuantityUnit or null`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `string`

          - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

            The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

            - `"tokens"`

            - `"1000_tokens"`

            - `"duration_seconds"`

            - `"duration_minutes"`

            - `"duration_hours"`

            - `"gibibyte_hours"`

            - `"images"`

            - `"characters"`

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped costs result.

    - `start_time: integer`

  - `has_more: boolean`

  - `next_page: string or null`

  - `object: "page"`

    - `"page"`

### Usage Moderations Response

- `UsageModerationsResponse object { data, has_more, next_page, object }`

  - `data: array of object { end_time, object, results, start_time }`

    - `end_time: integer`

    - `object: "bucket"`

      - `"bucket"`

    - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

      - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

        The aggregated completions usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.completions.result"`

          - `"organization.usage.completions.result"`

        - `output_tokens: integer`

          The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `batch: optional boolean or null`

          When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

        - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

          - `"2h"`

          - `"8h"`

          - `"unlabeled"`

        - `input_audio_tokens: optional integer`

          The aggregated number of uncached audio input tokens used.

        - `input_cache_write_12h_tokens: optional integer`

          The aggregated number of input tokens written to the cache with a 12-hour retention period.

        - `input_cache_write_30m_tokens: optional integer or null`

          The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

        - `input_cache_write_tokens: optional integer`

          The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

        - `input_cached_audio_tokens: optional integer`

          The aggregated number of cached audio input tokens used.

        - `input_cached_image_tokens: optional integer`

          The aggregated number of cached image input tokens used.

        - `input_cached_text_tokens: optional integer`

          The aggregated number of cached text input tokens used.

        - `input_cached_tokens: optional integer`

          The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `input_image_tokens: optional integer`

          The aggregated number of uncached image input tokens used.

        - `input_text_tokens: optional integer`

          The aggregated number of uncached text input tokens used, excluding cache-write tokens.

        - `input_uncached_tokens: optional integer`

          The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `output_audio_tokens: optional integer`

          The aggregated number of audio output tokens used.

        - `output_image_tokens: optional integer`

          The aggregated number of image output tokens used.

        - `output_text_tokens: optional integer`

          The aggregated number of text output tokens used.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `service_tier: optional string or null`

          When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated embeddings usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.embeddings.result"`

          - `"organization.usage.embeddings.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated moderations usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.moderations.result"`

          - `"organization.usage.moderations.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

        The aggregated images usage details of the specific time bucket.

        - `images: integer`

          The number of images processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.images.result"`

          - `"organization.usage.images.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `size: optional string or null`

          When `group_by=size`, this field provides the image size of the grouped usage result.

        - `source: optional string or null`

          When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

        The aggregated audio speeches usage details of the specific time bucket.

        - `characters: integer`

          The number of characters processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_speeches.result"`

          - `"organization.usage.audio_speeches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

        The aggregated audio transcriptions usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_transcriptions.result"`

          - `"organization.usage.audio_transcriptions.result"`

        - `seconds: integer`

          The number of seconds processed.

          `format: int64`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

        The aggregated vector stores usage details of the specific time bucket.

        - `object: "organization.usage.vector_stores.result"`

          - `"organization.usage.vector_stores.result"`

        - `usage_bytes: integer`

          The vector stores usage in bytes.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

        The aggregated code interpreter sessions usage details of the specific time bucket.

        - `num_sessions: integer`

          The number of code interpreter sessions.

        - `object: "organization.usage.code_interpreter_sessions.result"`

          - `"organization.usage.code_interpreter_sessions.result"`

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

        The aggregated file search calls usage details of the specific time bucket.

        - `num_requests: integer`

          The count of file search calls.

        - `object: "organization.usage.file_searches.result"`

          - `"organization.usage.file_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

        - `vector_store_id: optional string or null`

          When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

      - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

        The aggregated web search calls usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of model requests.

        - `num_requests: integer`

          The count of web search calls.

        - `object: "organization.usage.web_searches.result"`

          - `"organization.usage.web_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `context_level: optional string or null`

          When `group_by=context_level`, this field provides the search context size of the grouped usage result.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

        The aggregated costs details of the specific time bucket.

        - `object: "organization.costs.result"`

          - `"organization.costs.result"`

        - `amount: optional object { currency, value }`

          The monetary value in its associated currency.

          - `currency: optional string`

            Lowercase ISO-4217 currency e.g. "usd"

          - `value: optional number`

            The numeric value of the cost.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `line_item: optional string or null`

          When `group_by=line_item`, this field provides the line item of the grouped costs result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped costs result.

        - `quantity: optional number or null`

          When `group_by=line_item`, this field provides the quantity of the grouped costs result.

        - `quantity_unit: optional CostQuantityUnit or null`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `string`

          - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

            The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

            - `"tokens"`

            - `"1000_tokens"`

            - `"duration_seconds"`

            - `"duration_minutes"`

            - `"duration_hours"`

            - `"gibibyte_hours"`

            - `"images"`

            - `"characters"`

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped costs result.

    - `start_time: integer`

  - `has_more: boolean`

  - `next_page: string or null`

  - `object: "page"`

    - `"page"`

### Usage Vector Stores Response

- `UsageVectorStoresResponse object { data, has_more, next_page, object }`

  - `data: array of object { end_time, object, results, start_time }`

    - `end_time: integer`

    - `object: "bucket"`

      - `"bucket"`

    - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

      - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

        The aggregated completions usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.completions.result"`

          - `"organization.usage.completions.result"`

        - `output_tokens: integer`

          The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `batch: optional boolean or null`

          When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

        - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

          - `"2h"`

          - `"8h"`

          - `"unlabeled"`

        - `input_audio_tokens: optional integer`

          The aggregated number of uncached audio input tokens used.

        - `input_cache_write_12h_tokens: optional integer`

          The aggregated number of input tokens written to the cache with a 12-hour retention period.

        - `input_cache_write_30m_tokens: optional integer or null`

          The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

        - `input_cache_write_tokens: optional integer`

          The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

        - `input_cached_audio_tokens: optional integer`

          The aggregated number of cached audio input tokens used.

        - `input_cached_image_tokens: optional integer`

          The aggregated number of cached image input tokens used.

        - `input_cached_text_tokens: optional integer`

          The aggregated number of cached text input tokens used.

        - `input_cached_tokens: optional integer`

          The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `input_image_tokens: optional integer`

          The aggregated number of uncached image input tokens used.

        - `input_text_tokens: optional integer`

          The aggregated number of uncached text input tokens used, excluding cache-write tokens.

        - `input_uncached_tokens: optional integer`

          The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `output_audio_tokens: optional integer`

          The aggregated number of audio output tokens used.

        - `output_image_tokens: optional integer`

          The aggregated number of image output tokens used.

        - `output_text_tokens: optional integer`

          The aggregated number of text output tokens used.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `service_tier: optional string or null`

          When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated embeddings usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.embeddings.result"`

          - `"organization.usage.embeddings.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated moderations usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.moderations.result"`

          - `"organization.usage.moderations.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

        The aggregated images usage details of the specific time bucket.

        - `images: integer`

          The number of images processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.images.result"`

          - `"organization.usage.images.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `size: optional string or null`

          When `group_by=size`, this field provides the image size of the grouped usage result.

        - `source: optional string or null`

          When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

        The aggregated audio speeches usage details of the specific time bucket.

        - `characters: integer`

          The number of characters processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_speeches.result"`

          - `"organization.usage.audio_speeches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

        The aggregated audio transcriptions usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_transcriptions.result"`

          - `"organization.usage.audio_transcriptions.result"`

        - `seconds: integer`

          The number of seconds processed.

          `format: int64`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

        The aggregated vector stores usage details of the specific time bucket.

        - `object: "organization.usage.vector_stores.result"`

          - `"organization.usage.vector_stores.result"`

        - `usage_bytes: integer`

          The vector stores usage in bytes.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

        The aggregated code interpreter sessions usage details of the specific time bucket.

        - `num_sessions: integer`

          The number of code interpreter sessions.

        - `object: "organization.usage.code_interpreter_sessions.result"`

          - `"organization.usage.code_interpreter_sessions.result"`

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

        The aggregated file search calls usage details of the specific time bucket.

        - `num_requests: integer`

          The count of file search calls.

        - `object: "organization.usage.file_searches.result"`

          - `"organization.usage.file_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

        - `vector_store_id: optional string or null`

          When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

      - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

        The aggregated web search calls usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of model requests.

        - `num_requests: integer`

          The count of web search calls.

        - `object: "organization.usage.web_searches.result"`

          - `"organization.usage.web_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `context_level: optional string or null`

          When `group_by=context_level`, this field provides the search context size of the grouped usage result.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

        The aggregated costs details of the specific time bucket.

        - `object: "organization.costs.result"`

          - `"organization.costs.result"`

        - `amount: optional object { currency, value }`

          The monetary value in its associated currency.

          - `currency: optional string`

            Lowercase ISO-4217 currency e.g. "usd"

          - `value: optional number`

            The numeric value of the cost.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `line_item: optional string or null`

          When `group_by=line_item`, this field provides the line item of the grouped costs result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped costs result.

        - `quantity: optional number or null`

          When `group_by=line_item`, this field provides the quantity of the grouped costs result.

        - `quantity_unit: optional CostQuantityUnit or null`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `string`

          - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

            The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

            - `"tokens"`

            - `"1000_tokens"`

            - `"duration_seconds"`

            - `"duration_minutes"`

            - `"duration_hours"`

            - `"gibibyte_hours"`

            - `"images"`

            - `"characters"`

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped costs result.

    - `start_time: integer`

  - `has_more: boolean`

  - `next_page: string or null`

  - `object: "page"`

    - `"page"`

### Usage Web Search Calls Response

- `UsageWebSearchCallsResponse object { data, has_more, next_page, object }`

  - `data: array of object { end_time, object, results, start_time }`

    - `end_time: integer`

    - `object: "bucket"`

      - `"bucket"`

    - `results: array of OrganizationUsageCompletionsResult { input_tokens, num_model_requests, object, 23 more }  or OrganizationUsageEmbeddingsResult { input_tokens, num_model_requests, object, 4 more }  or OrganizationUsageModerationsResult { input_tokens, num_model_requests, object, 4 more }  or 8 more`

      - `OrganizationUsageCompletionsResult object { input_tokens, num_model_requests, object, 23 more }`

        The aggregated completions usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used, including cached and cache-write tokens. This includes text, audio, and image tokens. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.completions.result"`

          - `"organization.usage.completions.result"`

        - `output_tokens: integer`

          The aggregated number of output tokens used across text, audio, and image outputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `batch: optional boolean or null`

          When `group_by=batch`, this field tells whether the grouped usage result is batch or not.

        - `completion_window: optional "2h" or "8h" or "unlabeled" or null`

          - `"2h"`

          - `"8h"`

          - `"unlabeled"`

        - `input_audio_tokens: optional integer`

          The aggregated number of uncached audio input tokens used.

        - `input_cache_write_12h_tokens: optional integer`

          The aggregated number of input tokens written to the cache with a 12-hour retention period.

        - `input_cache_write_30m_tokens: optional integer or null`

          The aggregated number of input tokens written to the cache with a 30-minute retention period. May be absent or null for older responses.

        - `input_cache_write_tokens: optional integer`

          The aggregated number of input tokens written to the cache across 30-minute and 12-hour retention periods.

        - `input_cached_audio_tokens: optional integer`

          The aggregated number of cached audio input tokens used.

        - `input_cached_image_tokens: optional integer`

          The aggregated number of cached image input tokens used.

        - `input_cached_text_tokens: optional integer`

          The aggregated number of cached text input tokens used.

        - `input_cached_tokens: optional integer`

          The aggregated number of cached input tokens used across text, audio, and image inputs. For customers subscribed to Scale Tier, this includes Scale Tier tokens.

        - `input_image_tokens: optional integer`

          The aggregated number of uncached image input tokens used.

        - `input_text_tokens: optional integer`

          The aggregated number of uncached text input tokens used, excluding cache-write tokens.

        - `input_uncached_tokens: optional integer`

          The aggregated number of uncached input tokens used across text, audio, and image inputs, excluding cache-write tokens.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `output_audio_tokens: optional integer`

          The aggregated number of audio output tokens used.

        - `output_image_tokens: optional integer`

          The aggregated number of image output tokens used.

        - `output_text_tokens: optional integer`

          The aggregated number of text output tokens used.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `service_tier: optional string or null`

          When `group_by=service_tier`, this field provides the service tier of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageEmbeddingsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated embeddings usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.embeddings.result"`

          - `"organization.usage.embeddings.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageModerationsResult object { input_tokens, num_model_requests, object, 4 more }`

        The aggregated moderations usage details of the specific time bucket.

        - `input_tokens: integer`

          The aggregated number of input tokens used.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.moderations.result"`

          - `"organization.usage.moderations.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageImagesResult object { images, num_model_requests, object, 6 more }`

        The aggregated images usage details of the specific time bucket.

        - `images: integer`

          The number of images processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.images.result"`

          - `"organization.usage.images.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `size: optional string or null`

          When `group_by=size`, this field provides the image size of the grouped usage result.

        - `source: optional string or null`

          When `group_by=source`, this field provides the source of the grouped usage result, possible values are `image.generation`, `image.edit`, `image.variation`.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioSpeechesResult object { characters, num_model_requests, object, 4 more }`

        The aggregated audio speeches usage details of the specific time bucket.

        - `characters: integer`

          The number of characters processed.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_speeches.result"`

          - `"organization.usage.audio_speeches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageAudioTranscriptionsResult object { num_model_requests, object, seconds, 4 more }`

        The aggregated audio transcriptions usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of requests made to the model.

        - `object: "organization.usage.audio_transcriptions.result"`

          - `"organization.usage.audio_transcriptions.result"`

        - `seconds: integer`

          The number of seconds processed.

          `format: int64`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `model: optional string or null`

          When grouped by `model`, the resolved model identifier for this usage bucket. It can differ from the alias used in the request. Otherwise this field is null.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationUsageVectorStoresResult object { object, usage_bytes, project_id }`

        The aggregated vector stores usage details of the specific time bucket.

        - `object: "organization.usage.vector_stores.result"`

          - `"organization.usage.vector_stores.result"`

        - `usage_bytes: integer`

          The vector stores usage in bytes.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageCodeInterpreterSessionsResult object { num_sessions, object, project_id }`

        The aggregated code interpreter sessions usage details of the specific time bucket.

        - `num_sessions: integer`

          The number of code interpreter sessions.

        - `object: "organization.usage.code_interpreter_sessions.result"`

          - `"organization.usage.code_interpreter_sessions.result"`

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

      - `OrganizationUsageFileSearchesResult object { num_requests, object, api_key_id, 3 more }`

        The aggregated file search calls usage details of the specific time bucket.

        - `num_requests: integer`

          The count of file search calls.

        - `object: "organization.usage.file_searches.result"`

          - `"organization.usage.file_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

        - `vector_store_id: optional string or null`

          When `group_by=vector_store_id`, this field provides the vector store ID of the grouped usage result.

      - `OrganizationUsageWebSearchesResult object { num_model_requests, num_requests, object, 6 more }`

        The aggregated web search calls usage details of the specific time bucket.

        - `num_model_requests: integer`

          The count of model requests.

        - `num_requests: integer`

          The count of web search calls.

        - `object: "organization.usage.web_searches.result"`

          - `"organization.usage.web_searches.result"`

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API key ID of the grouped usage result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `context_level: optional string or null`

          When `group_by=context_level`, this field provides the search context size of the grouped usage result.

        - `model: optional string or null`

          When `group_by=model`, this field provides the model name of the grouped usage result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped usage result.

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped usage result.

      - `OrganizationCostsResult object { object, amount, api_key_id, 6 more }`

        The aggregated costs details of the specific time bucket.

        - `object: "organization.costs.result"`

          - `"organization.costs.result"`

        - `amount: optional object { currency, value }`

          The monetary value in its associated currency.

          - `currency: optional string`

            Lowercase ISO-4217 currency e.g. "usd"

          - `value: optional number`

            The numeric value of the cost.

        - `api_key_id: optional string or null`

          When `group_by=api_key_id`, this field provides the API Key ID of the grouped costs result.

        - `api_source: optional "agents_api" or "unlabeled" or null`

          When grouped by `api_source`, `agents_api` identifies attributed Agents API activity and `unlabeled` includes all records without published source attribution, including historical and unknown origins. Unlabeled does not imply direct API usage. Without source grouping, this field is null.

          - `"agents_api"`

          - `"unlabeled"`

        - `line_item: optional string or null`

          When `group_by=line_item`, this field provides the line item of the grouped costs result.

        - `project_id: optional string or null`

          When `group_by=project_id`, this field provides the project ID of the grouped costs result.

        - `quantity: optional number or null`

          When `group_by=line_item`, this field provides the quantity of the grouped costs result.

        - `quantity_unit: optional CostQuantityUnit or null`

          The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

          - `string`

          - `"tokens" or "1000_tokens" or "duration_seconds" or 5 more`

            The unit of the `quantity` value. If no single supported unit applies to the result, this field is `null`.

            - `"tokens"`

            - `"1000_tokens"`

            - `"duration_seconds"`

            - `"duration_minutes"`

            - `"duration_hours"`

            - `"gibibyte_hours"`

            - `"images"`

            - `"characters"`

        - `user_id: optional string or null`

          When `group_by=user_id`, this field provides the user ID of the grouped costs result.

    - `start_time: integer`

  - `has_more: boolean`

  - `next_page: string or null`

  - `object: "page"`

    - `"page"`

# Users

## Delete user

**delete** `/organization/users/{user_id}`

Deletes a user from the organization.

### Path Parameters

- `user_id: string`

  The ID of the user.

### Returns

- `id: string`

- `deleted: boolean`

- `object: "organization.user.deleted"`

  - `"organization.user.deleted"`

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/users/user_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.user.deleted",
    "id": "user_abc",
    "deleted": true
}
```

## List users

**get** `/organization/users`

Lists all of the users in the organization.

### Query Parameters

- `after: optional string`

  A cursor for use in pagination. `after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with obj_foo, your subsequent call can include after=obj_foo in order to fetch the next page of the list.

- `emails: optional array of string`

  Filter by the email address of users.

- `limit: optional integer (default: 20)`

  A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 20.

### Returns

- `data: array of OrganizationUser`

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the user was added.

    `format: unixtime`

  - `object: "organization.user"`

    The object type, which is always `organization.user`

    - `"organization.user"`

  - `api_key_last_used_at: optional integer or null`

    The Unix timestamp (in seconds) of the user's last API key usage.

    `format: unixtime`

  - `created: optional integer`

    The Unix timestamp (in seconds) of when the user was created.

    `format: unixtime`

  - `developer_persona: optional string or null`

    The developer persona metadata for the user.

  - `email: optional string or null`

    The email address of the user

  - `is_default: optional boolean`

    Whether this is the organization's default user.

  - `is_scale_tier_authorized_purchaser: optional boolean or null`

    Whether the user is an authorized purchaser for Scale Tier.

  - `is_scim_managed: optional boolean`

    Whether the user is managed through SCIM.

  - `is_service_account: optional boolean`

    Whether the user is a service account.

  - `name: optional string or null`

    The name of the user

  - `projects: optional object { data, object }  or null`

    Projects associated with the user, if included.

    - `data: array of object { id, name, role }`

      - `id: optional string or null`

      - `name: optional string or null`

      - `role: optional string or null`

    - `object: "list"`

      - `"list"`

  - `role: optional string or null`

    `owner` or `reader`

  - `technical_level: optional string or null`

    The technical level metadata for the user.

  - `user: optional object { id, object, banned, 5 more }`

    Nested user details.

    - `id: string`

    - `object: "user"`

      - `"user"`

    - `banned: optional boolean or null`

    - `banned_at: optional integer or null`

      `format: unixtime`

    - `email: optional string or null`

    - `enabled: optional boolean or null`

    - `name: optional string or null`

    - `picture: optional string or null`

- `has_more: boolean`

- `object: "list"`

  - `"list"`

- `first_id: optional string or null`

- `last_id: optional string or null`

### Example

```http
curl "https://api.openai.com/v1/organization/users?after=user_abc&limit=20" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "object": "organization.user",
            "id": "user_abc",
            "name": "First Last",
            "email": "user@example.com",
            "role": "owner",
            "added_at": 1711471533
        }
    ],
    "first_id": "user-abc",
    "last_id": "user-xyz",
    "has_more": false
}
```

## Retrieve user

**get** `/organization/users/{user_id}`

Retrieves a user by their identifier.

### Path Parameters

- `user_id: string`

  The ID of the user.

### Returns

- `OrganizationUser object { id, added_at, object, 13 more }`

  Represents an individual `user` within an organization.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the user was added.

    `format: unixtime`

  - `object: "organization.user"`

    The object type, which is always `organization.user`

    - `"organization.user"`

  - `api_key_last_used_at: optional integer or null`

    The Unix timestamp (in seconds) of the user's last API key usage.

    `format: unixtime`

  - `created: optional integer`

    The Unix timestamp (in seconds) of when the user was created.

    `format: unixtime`

  - `developer_persona: optional string or null`

    The developer persona metadata for the user.

  - `email: optional string or null`

    The email address of the user

  - `is_default: optional boolean`

    Whether this is the organization's default user.

  - `is_scale_tier_authorized_purchaser: optional boolean or null`

    Whether the user is an authorized purchaser for Scale Tier.

  - `is_scim_managed: optional boolean`

    Whether the user is managed through SCIM.

  - `is_service_account: optional boolean`

    Whether the user is a service account.

  - `name: optional string or null`

    The name of the user

  - `projects: optional object { data, object }  or null`

    Projects associated with the user, if included.

    - `data: array of object { id, name, role }`

      - `id: optional string or null`

      - `name: optional string or null`

      - `role: optional string or null`

    - `object: "list"`

      - `"list"`

  - `role: optional string or null`

    `owner` or `reader`

  - `technical_level: optional string or null`

    The technical level metadata for the user.

  - `user: optional object { id, object, banned, 5 more }`

    Nested user details.

    - `id: string`

    - `object: "user"`

      - `"user"`

    - `banned: optional boolean or null`

    - `banned_at: optional integer or null`

      `format: unixtime`

    - `email: optional string or null`

    - `enabled: optional boolean or null`

    - `name: optional string or null`

    - `picture: optional string or null`

### Example

```http
curl https://api.openai.com/v1/organization/users/user_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "organization.user",
    "id": "user_abc",
    "name": "First Last",
    "email": "user@example.com",
    "role": "owner",
    "added_at": 1711471533
}
```

## Modify user

**post** `/organization/users/{user_id}`

Modifies a user's role in the organization.

### Path Parameters

- `user_id: string`

  The ID of the user.

### Body Parameters

Content type: `application/json`

- `developer_persona: optional string or null`

  Developer persona metadata.

- `role: optional string or null`

  `owner` or `reader`

- `role_id: optional string or null`

  Role ID to assign to the user.

- `technical_level: optional string or null`

  Technical level metadata.

### Returns

- `OrganizationUser object { id, added_at, object, 13 more }`

  Represents an individual `user` within an organization.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the user was added.

    `format: unixtime`

  - `object: "organization.user"`

    The object type, which is always `organization.user`

    - `"organization.user"`

  - `api_key_last_used_at: optional integer or null`

    The Unix timestamp (in seconds) of the user's last API key usage.

    `format: unixtime`

  - `created: optional integer`

    The Unix timestamp (in seconds) of when the user was created.

    `format: unixtime`

  - `developer_persona: optional string or null`

    The developer persona metadata for the user.

  - `email: optional string or null`

    The email address of the user

  - `is_default: optional boolean`

    Whether this is the organization's default user.

  - `is_scale_tier_authorized_purchaser: optional boolean or null`

    Whether the user is an authorized purchaser for Scale Tier.

  - `is_scim_managed: optional boolean`

    Whether the user is managed through SCIM.

  - `is_service_account: optional boolean`

    Whether the user is a service account.

  - `name: optional string or null`

    The name of the user

  - `projects: optional object { data, object }  or null`

    Projects associated with the user, if included.

    - `data: array of object { id, name, role }`

      - `id: optional string or null`

      - `name: optional string or null`

      - `role: optional string or null`

    - `object: "list"`

      - `"list"`

  - `role: optional string or null`

    `owner` or `reader`

  - `technical_level: optional string or null`

    The technical level metadata for the user.

  - `user: optional object { id, object, banned, 5 more }`

    Nested user details.

    - `id: string`

    - `object: "user"`

      - `"user"`

    - `banned: optional boolean or null`

    - `banned_at: optional integer or null`

      `format: unixtime`

    - `email: optional string or null`

    - `enabled: optional boolean or null`

    - `name: optional string or null`

    - `picture: optional string or null`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/users/user_abc \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role": "owner"
  }'
```

#### Response example

```json
{
    "object": "organization.user",
    "id": "user_abc",
    "name": "First Last",
    "email": "user@example.com",
    "role": "owner",
    "added_at": 1711471533
}
```

## Domain Types

### Organization User

- `OrganizationUser object { id, added_at, object, 13 more }`

  Represents an individual `user` within an organization.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the user was added.

    `format: unixtime`

  - `object: "organization.user"`

    The object type, which is always `organization.user`

    - `"organization.user"`

  - `api_key_last_used_at: optional integer or null`

    The Unix timestamp (in seconds) of the user's last API key usage.

    `format: unixtime`

  - `created: optional integer`

    The Unix timestamp (in seconds) of when the user was created.

    `format: unixtime`

  - `developer_persona: optional string or null`

    The developer persona metadata for the user.

  - `email: optional string or null`

    The email address of the user

  - `is_default: optional boolean`

    Whether this is the organization's default user.

  - `is_scale_tier_authorized_purchaser: optional boolean or null`

    Whether the user is an authorized purchaser for Scale Tier.

  - `is_scim_managed: optional boolean`

    Whether the user is managed through SCIM.

  - `is_service_account: optional boolean`

    Whether the user is a service account.

  - `name: optional string or null`

    The name of the user

  - `projects: optional object { data, object }  or null`

    Projects associated with the user, if included.

    - `data: array of object { id, name, role }`

      - `id: optional string or null`

      - `name: optional string or null`

      - `role: optional string or null`

    - `object: "list"`

      - `"list"`

  - `role: optional string or null`

    `owner` or `reader`

  - `technical_level: optional string or null`

    The technical level metadata for the user.

  - `user: optional object { id, object, banned, 5 more }`

    Nested user details.

    - `id: string`

    - `object: "user"`

      - `"user"`

    - `banned: optional boolean or null`

    - `banned_at: optional integer or null`

      `format: unixtime`

    - `email: optional string or null`

    - `enabled: optional boolean or null`

    - `name: optional string or null`

    - `picture: optional string or null`

### User Delete Response

- `UserDeleteResponse object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.user.deleted"`

    - `"organization.user.deleted"`

# Roles

## Assign organization role to user

**post** `/organization/users/{user_id}/roles`

Assigns an organization role to a user within the organization.

### Path Parameters

- `user_id: string`

  The ID of the user that should receive the organization role.

### Body Parameters

Content type: `application/json`

- `role_id: string`

  Identifier of the role to assign.

### Returns

- `object: "user.role"`

  Always `user.role`.

  - `"user.role"`

- `role: Role`

  Details about a role that can be assigned through the public Roles API.

  - `id: string`

    Identifier for the role.

  - `description: string or null`

    Optional description of the role.

  - `name: string`

    Unique name for the role.

  - `object: "role"`

    Always `role`.

    - `"role"`

  - `permissions: array of string`

    Permissions granted by the role.

  - `predefined_role: boolean`

    Whether the role is predefined and managed by OpenAI.

  - `resource_type: string`

    Resource type the role is bound to (for example `api.organization` or `api.project`).

- `user: OrganizationUser`

  Represents an individual `user` within an organization.

  - `id: string`

    The identifier, which can be referenced in API endpoints

  - `added_at: integer`

    The Unix timestamp (in seconds) of when the user was added.

    `format: unixtime`

  - `object: "organization.user"`

    The object type, which is always `organization.user`

    - `"organization.user"`

  - `api_key_last_used_at: optional integer or null`

    The Unix timestamp (in seconds) of the user's last API key usage.

    `format: unixtime`

  - `created: optional integer`

    The Unix timestamp (in seconds) of when the user was created.

    `format: unixtime`

  - `developer_persona: optional string or null`

    The developer persona metadata for the user.

  - `email: optional string or null`

    The email address of the user

  - `is_default: optional boolean`

    Whether this is the organization's default user.

  - `is_scale_tier_authorized_purchaser: optional boolean or null`

    Whether the user is an authorized purchaser for Scale Tier.

  - `is_scim_managed: optional boolean`

    Whether the user is managed through SCIM.

  - `is_service_account: optional boolean`

    Whether the user is a service account.

  - `name: optional string or null`

    The name of the user

  - `projects: optional object { data, object }  or null`

    Projects associated with the user, if included.

    - `data: array of object { id, name, role }`

      - `id: optional string or null`

      - `name: optional string or null`

      - `role: optional string or null`

    - `object: "list"`

      - `"list"`

  - `role: optional string or null`

    `owner` or `reader`

  - `technical_level: optional string or null`

    The technical level metadata for the user.

  - `user: optional object { id, object, banned, 5 more }`

    Nested user details.

    - `id: string`

    - `object: "user"`

      - `"user"`

    - `banned: optional boolean or null`

    - `banned_at: optional integer or null`

      `format: unixtime`

    - `email: optional string or null`

    - `enabled: optional boolean or null`

    - `name: optional string or null`

    - `picture: optional string or null`

### Example

```http
curl -X POST https://api.openai.com/v1/organization/users/user_abc123/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
      "role_id": "role_01J1F8ROLE01"
  }'
```

#### Response example

```json
{
    "object": "user.role",
    "user": {
        "object": "organization.user",
        "id": "user_abc123",
        "name": "Ada Lovelace",
        "email": "ada@example.com",
        "role": "owner",
        "added_at": 1711470000
    },
    "role": {
        "object": "role",
        "id": "role_01J1F8ROLE01",
        "name": "API Group Manager",
        "description": "Allows managing organization groups",
        "permissions": [
            "api.groups.read",
            "api.groups.write"
        ],
        "resource_type": "api.organization",
        "predefined_role": false
    }
}
```

## Unassign organization role from user

**delete** `/organization/users/{user_id}/roles/{role_id}`

Unassigns an organization role from a user within the organization.

### Path Parameters

- `user_id: string`

  The ID of the user to modify.

- `role_id: string`

  The ID of the organization role to remove from the user.

### Returns

- `deleted: boolean`

  Whether the assignment was removed.

- `object: string`

  Identifier for the deleted assignment, such as `group.role.deleted` or `user.role.deleted`.

### Example

```http
curl -X DELETE https://api.openai.com/v1/organization/users/user_abc123/roles/role_01J1F8ROLE01 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "user.role.deleted",
    "deleted": true
}
```

## List user organization role assignments

**get** `/organization/users/{user_id}/roles`

Lists the organization roles assigned to a user within the organization.

### Path Parameters

- `user_id: string`

  The ID of the user to inspect.

### Query Parameters

- `after: optional string`

  Cursor for pagination. Provide the value from the previous response's `next` field to continue listing organization roles.

- `limit: optional integer`

  A limit on the number of organization role assignments to return.

  `minimum: 0`, `maximum: 1000`

- `order: optional "asc" or "desc"`

  Sort order for the returned organization roles.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of object { id, assignment_sources, created_at, 9 more }`

  Role assignments returned in the current page.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

- `has_more: boolean`

  Whether additional assignments are available when paginating.

- `next: string or null`

  Cursor to fetch the next page of results, or `null` when there are no more assignments.

- `object: "list"`

  Always `list`.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/organization/users/user_abc123/roles \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "object": "list",
    "data": [
        {
            "id": "role_01J1F8ROLE01",
            "name": "API Group Manager",
            "permissions": [
                "api.groups.read",
                "api.groups.write"
            ],
            "resource_type": "api.organization",
            "predefined_role": false,
            "description": "Allows managing organization groups",
            "created_at": 1711471533,
            "updated_at": 1711472599,
            "created_by": "user_abc123",
            "created_by_user_obj": {
                "id": "user_abc123",
                "name": "Ada Lovelace",
                "email": "ada@example.com"
            },
            "metadata": {},
            "assignment_sources": [
                {
                    "principal_id": "user_abc123",
                    "principal_type": "user"
                }
            ]
        }
    ],
    "has_more": false,
    "next": null
}
```

## Retrieve user organization role

**get** `/organization/users/{user_id}/roles/{role_id}`

Retrieves an organization role assigned to a user.

### Path Parameters

- `user_id: string`

  The ID of the user to inspect.

- `role_id: string`

  The ID of the organization role to retrieve for the user.

### Returns

- `id: string`

  Identifier for the role.

- `assignment_sources: array of object { principal_id, principal_type }  or null`

  Principals from which the role assignment is inherited, when available.

  - `principal_id: string`

  - `principal_type: string`

- `created_at: integer or null`

  When the role was created.

  `format: unixtime`

- `created_by: string or null`

  Identifier of the actor who created the role.

- `created_by_user_obj: map[unknown] or null`

  User details for the actor that created the role, when available.

- `description: string or null`

  Description of the role.

- `metadata: map[unknown] or null`

  Arbitrary metadata stored on the role.

- `name: string`

  Name of the role.

- `permissions: array of string`

  Permissions associated with the role.

- `predefined_role: boolean`

  Whether the role is predefined by OpenAI.

- `resource_type: string`

  Resource type the role applies to.

- `updated_at: integer or null`

  When the role was last updated.

  `format: unixtime`

### Example

```http
curl https://api.openai.com/v1/organization/users/user_abc123/roles/role_01J1F8ROLE01 \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json"
```

#### Response example

```json
{
    "id": "role_01J1F8ROLE01",
    "name": "API Group Manager",
    "permissions": [
        "api.groups.read",
        "api.groups.write"
    ],
    "resource_type": "api.organization",
    "predefined_role": false,
    "description": "Allows managing organization groups",
    "created_at": 1711471533,
    "updated_at": 1711472599,
    "created_by": "user_abc123",
    "created_by_user_obj": null,
    "metadata": {},
    "assignment_sources": null
}
```

## Domain Types

### Role Create Response

- `RoleCreateResponse object { object, role, user }`

  Role assignment linking a user to a role.

  - `object: "user.role"`

    Always `user.role`.

    - `"user.role"`

  - `role: Role`

    Details about a role that can be assigned through the public Roles API.

    - `id: string`

      Identifier for the role.

    - `description: string or null`

      Optional description of the role.

    - `name: string`

      Unique name for the role.

    - `object: "role"`

      Always `role`.

      - `"role"`

    - `permissions: array of string`

      Permissions granted by the role.

    - `predefined_role: boolean`

      Whether the role is predefined and managed by OpenAI.

    - `resource_type: string`

      Resource type the role is bound to (for example `api.organization` or `api.project`).

  - `user: OrganizationUser`

    Represents an individual `user` within an organization.

    - `id: string`

      The identifier, which can be referenced in API endpoints

    - `added_at: integer`

      The Unix timestamp (in seconds) of when the user was added.

      `format: unixtime`

    - `object: "organization.user"`

      The object type, which is always `organization.user`

      - `"organization.user"`

    - `api_key_last_used_at: optional integer or null`

      The Unix timestamp (in seconds) of the user's last API key usage.

      `format: unixtime`

    - `created: optional integer`

      The Unix timestamp (in seconds) of when the user was created.

      `format: unixtime`

    - `developer_persona: optional string or null`

      The developer persona metadata for the user.

    - `email: optional string or null`

      The email address of the user

    - `is_default: optional boolean`

      Whether this is the organization's default user.

    - `is_scale_tier_authorized_purchaser: optional boolean or null`

      Whether the user is an authorized purchaser for Scale Tier.

    - `is_scim_managed: optional boolean`

      Whether the user is managed through SCIM.

    - `is_service_account: optional boolean`

      Whether the user is a service account.

    - `name: optional string or null`

      The name of the user

    - `projects: optional object { data, object }  or null`

      Projects associated with the user, if included.

      - `data: array of object { id, name, role }`

        - `id: optional string or null`

        - `name: optional string or null`

        - `role: optional string or null`

      - `object: "list"`

        - `"list"`

    - `role: optional string or null`

      `owner` or `reader`

    - `technical_level: optional string or null`

      The technical level metadata for the user.

    - `user: optional object { id, object, banned, 5 more }`

      Nested user details.

      - `id: string`

      - `object: "user"`

        - `"user"`

      - `banned: optional boolean or null`

      - `banned_at: optional integer or null`

        `format: unixtime`

      - `email: optional string or null`

      - `enabled: optional boolean or null`

      - `name: optional string or null`

      - `picture: optional string or null`

### Role Delete Response

- `RoleDeleteResponse object { deleted, object }`

  Confirmation payload returned after unassigning a role.

  - `deleted: boolean`

    Whether the assignment was removed.

  - `object: string`

    Identifier for the deleted assignment, such as `group.role.deleted` or `user.role.deleted`.

### Role List Response

- `RoleListResponse object { id, assignment_sources, created_at, 9 more }`

  Detailed information about a role assignment entry returned when listing assignments.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

### Role Retrieve Response

- `RoleRetrieveResponse object { id, assignment_sources, created_at, 9 more }`

  Detailed information about a role assignment entry returned when listing assignments.

  - `id: string`

    Identifier for the role.

  - `assignment_sources: array of object { principal_id, principal_type }  or null`

    Principals from which the role assignment is inherited, when available.

    - `principal_id: string`

    - `principal_type: string`

  - `created_at: integer or null`

    When the role was created.

    `format: unixtime`

  - `created_by: string or null`

    Identifier of the actor who created the role.

  - `created_by_user_obj: map[unknown] or null`

    User details for the actor that created the role, when available.

  - `description: string or null`

    Description of the role.

  - `metadata: map[unknown] or null`

    Arbitrary metadata stored on the role.

  - `name: string`

    Name of the role.

  - `permissions: array of string`

    Permissions associated with the role.

  - `predefined_role: boolean`

    Whether the role is predefined by OpenAI.

  - `resource_type: string`

    Resource type the role applies to.

  - `updated_at: integer or null`

    When the role was last updated.

    `format: unixtime`

# Webhooks

## Create Organization Webhook Endpoint

**post** `/organization/webhook_endpoints`

Creates a webhook endpoint and returns its signing secret once. If a retry reports that the URL already exists after a lost response, list the endpoints and rotate the matching endpoint's secret.

### Body Parameters

Content type: `application/json`

- `event_types: array of string`

  The event types that trigger deliveries to this endpoint.

  `minItems: 1`

- `name: string`

  A human-readable name for the webhook endpoint.

  `minLength: 1`, `maxLength: 256`

- `url: string`

  The HTTPS URL that receives webhook deliveries.

  `pattern: ^https://[^/\s?#]+`, `maxLength: 2048`

### Returns

- `OrganizationWebhookEndpointWithSecret object { id, created_at, event_types, 6 more }`

  - `id: string`

    The unique ID of the webhook endpoint.

  - `created_at: integer`

    The Unix timestamp when the endpoint was created.

    `format: unixtime`

  - `event_types: array of string`

    The event types that trigger deliveries to this endpoint.

  - `name: string`

    The human-readable name of the endpoint.

  - `object: "webhook_endpoint" (default: "webhook_endpoint")`

    The object type, which is always webhook_endpoint.

    - `"webhook_endpoint"`

  - `signing_secret: string`

    The endpoint's signing secret. This is returned only when the endpoint is created or the secret is rotated.

  - `signing_secret_hint: string or null`

    A masked hint for the endpoint's signing secret.

  - `updated_at: integer or null`

    Last configuration or signing-secret change. Null for legacy endpoints without a timestamp.

    `format: unixtime`

  - `url: string`

    The HTTPS URL that receives webhook deliveries.

### Example

```http
curl https://api.openai.com/v1/organization/webhook_endpoints \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Safety warnings",
    "url": "https://example.com/openai/webhooks",
    "event_types": [
      "safety.warning_issued"
    ]
  }'
```

#### Response example

```json
{
  "id": "whe_123",
  "object": "webhook_endpoint",
  "created_at": 1797379200,
  "name": "Safety warnings",
  "url": "https://example.com/openai/webhooks",
  "event_types": [
    "safety.warning_issued"
  ],
  "signing_secret_hint": "whsec_...abcd",
  "updated_at": null,
  "signing_secret": "whsec_example_abcd"
}
```

## Delete Organization Webhook Endpoint

**delete** `/organization/webhook_endpoints/{webhook_endpoint_id}`

Deletes a webhook endpoint for the authenticated organization.

### Path Parameters

- `webhook_endpoint_id: string`

  The ID of the webhook endpoint.

### Returns

- `OrganizationWebhookDeletion object { id, deleted, object }`

  Confirmation that the organization webhook endpoint was deleted.

  - `id: string`

    The ID of the deleted webhook endpoint.

  - `deleted: true (default: true)`

    Always true after deletion.

    - `true`

  - `object: "webhook_endpoint.deleted" (default: "webhook_endpoint.deleted")`

    The object type, which is always webhook_endpoint.deleted.

    - `"webhook_endpoint.deleted"`

### Example

```http
curl -X DELETE "https://api.openai.com/v1/organization/webhook_endpoints/$WEBHOOK_ENDPOINT_ID" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "id": "whe_123",
  "object": "webhook_endpoint.deleted",
  "deleted": true
}
```

## List Organization Webhook Endpoints

**get** `/organization/webhook_endpoints`

Returns webhook endpoints for the authenticated organization in creation order.

### Query Parameters

- `after: optional string or null`

  ID of the last webhook endpoint from the previous page.

- `limit: optional integer`

  Maximum number of webhook endpoints to return. Defaults to 20.

  `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc"`

  Creation order, with ID as the tie-breaker.

  - `"asc"`

  - `"desc"`

### Returns

- `data: array of OrganizationWebhookEndpoint`

  The webhook endpoints in this page.

  - `id: string`

    The unique ID of the webhook endpoint.

  - `created_at: integer`

    The Unix timestamp when the endpoint was created.

    `format: unixtime`

  - `event_types: array of string`

    The event types that trigger deliveries to this endpoint.

  - `name: string`

    The human-readable name of the endpoint.

  - `object: "webhook_endpoint" (default: "webhook_endpoint")`

    The object type, which is always webhook_endpoint.

    - `"webhook_endpoint"`

  - `signing_secret_hint: string or null`

    A masked hint for the endpoint's signing secret.

  - `updated_at: integer or null`

    Last configuration or signing-secret change. Null for legacy endpoints without a timestamp.

    `format: unixtime`

  - `url: string`

    The HTTPS URL that receives webhook deliveries.

- `first_id: string or null`

  The ID of the first endpoint in this page.

- `has_more: boolean`

  Whether more webhook endpoints are available.

- `last_id: string or null`

  The ID of the last endpoint in this page.

- `object: "list" (default: "list")`

  The object type, which is always list.

  - `"list"`

### Example

```http
curl https://api.openai.com/v1/organization/webhook_endpoints \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "list",
  "data": [
    {
      "id": "whe_123",
      "object": "webhook_endpoint",
      "created_at": 1797379200,
      "name": "Safety warnings",
      "url": "https://example.com/openai/webhooks",
      "event_types": [
        "safety.warning_issued"
      ],
      "signing_secret_hint": "whsec_...abcd",
      "updated_at": null
    }
  ],
  "first_id": "whe_123",
  "last_id": "whe_123",
  "has_more": false
}
```

## Retrieve Organization Webhook Endpoint

**get** `/organization/webhook_endpoints/{webhook_endpoint_id}`

Retrieves a webhook endpoint for the authenticated organization.

### Path Parameters

- `webhook_endpoint_id: string`

  The ID of the webhook endpoint.

### Returns

- `OrganizationWebhookEndpoint object { id, created_at, event_types, 5 more }`

  - `id: string`

    The unique ID of the webhook endpoint.

  - `created_at: integer`

    The Unix timestamp when the endpoint was created.

    `format: unixtime`

  - `event_types: array of string`

    The event types that trigger deliveries to this endpoint.

  - `name: string`

    The human-readable name of the endpoint.

  - `object: "webhook_endpoint" (default: "webhook_endpoint")`

    The object type, which is always webhook_endpoint.

    - `"webhook_endpoint"`

  - `signing_secret_hint: string or null`

    A masked hint for the endpoint's signing secret.

  - `updated_at: integer or null`

    Last configuration or signing-secret change. Null for legacy endpoints without a timestamp.

    `format: unixtime`

  - `url: string`

    The HTTPS URL that receives webhook deliveries.

### Example

```http
curl "https://api.openai.com/v1/organization/webhook_endpoints/$WEBHOOK_ENDPOINT_ID" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "id": "whe_123",
  "object": "webhook_endpoint",
  "created_at": 1797379200,
  "name": "Safety warnings",
  "url": "https://example.com/openai/webhooks",
  "event_types": [
    "safety.warning_issued"
  ],
  "signing_secret_hint": "whsec_...abcd",
  "updated_at": null
}
```

## Rotate Organization Webhook Endpoint Signing Secret

**post** `/organization/webhook_endpoints/{webhook_endpoint_id}/rotate_secret`

Rotates the signing secret for a webhook endpoint in the authenticated organization.

### Path Parameters

- `webhook_endpoint_id: string`

  The ID of the webhook endpoint.

### Body Parameters

Content type: `application/json`

- `keep_old_secret_active_for_24_hours: optional boolean`

  Whether to keep the previous signing secret valid for 24 hours after rotation. Defaults to true for workspace safety alerts and false for other organization webhooks. Set to false to invalidate the previous secret immediately.

### Returns

- `OrganizationWebhookEndpointWithSecret object { id, created_at, event_types, 6 more }`

  - `id: string`

    The unique ID of the webhook endpoint.

  - `created_at: integer`

    The Unix timestamp when the endpoint was created.

    `format: unixtime`

  - `event_types: array of string`

    The event types that trigger deliveries to this endpoint.

  - `name: string`

    The human-readable name of the endpoint.

  - `object: "webhook_endpoint" (default: "webhook_endpoint")`

    The object type, which is always webhook_endpoint.

    - `"webhook_endpoint"`

  - `signing_secret: string`

    The endpoint's signing secret. This is returned only when the endpoint is created or the secret is rotated.

  - `signing_secret_hint: string or null`

    A masked hint for the endpoint's signing secret.

  - `updated_at: integer or null`

    Last configuration or signing-secret change. Null for legacy endpoints without a timestamp.

    `format: unixtime`

  - `url: string`

    The HTTPS URL that receives webhook deliveries.

### Example

```http
curl "https://api.openai.com/v1/organization/webhook_endpoints/$WEBHOOK_ENDPOINT_ID/rotate_secret" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keep_old_secret_active_for_24_hours": true}'
```

#### Response example

```json
{
  "id": "whe_123",
  "object": "webhook_endpoint",
  "created_at": 1797379200,
  "name": "Operations warnings",
  "url": "https://example.com/openai/webhooks",
  "event_types": [
    "safety.warning_issued"
  ],
  "signing_secret_hint": "whsec_...wxyz",
  "updated_at": 1797380100,
  "signing_secret": "whsec_example_wxyz"
}
```

## Test Organization Webhook Endpoint

**post** `/organization/webhook_endpoints/{webhook_endpoint_id}/test`

Sends a sample event to a webhook endpoint for the authenticated organization.

### Path Parameters

- `webhook_endpoint_id: string`

  The ID of the webhook endpoint.

### Body Parameters

Content type: `application/json`

- `event_type: string`

  The event type to send as a sample delivery.

  `minLength: 1`

### Returns

- `OrganizationWebhookTestResult object { event_type, object, status_code, 2 more }`

  The destination response for an organization webhook test delivery.

  - `event_type: string`

    The event type sent in the test.

  - `object: "webhook_endpoint.test" (default: "webhook_endpoint.test")`

    The object type, which is always webhook_endpoint.test.

    - `"webhook_endpoint.test"`

  - `status_code: integer`

    The HTTP status code returned by the endpoint.

  - `success: true (default: true)`

    Whether the test request completed. Always true for returned results; use status_code to determine the endpoint response.

    - `true`

  - `webhook_endpoint_id: string`

    The ID of the webhook endpoint that received the test.

### Example

```http
curl "https://api.openai.com/v1/organization/webhook_endpoints/$WEBHOOK_ENDPOINT_ID/test" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"event_type": "safety.warning_issued"}'
```

#### Response example

```json
{
  "object": "webhook_endpoint.test",
  "webhook_endpoint_id": "whe_123",
  "event_type": "safety.warning_issued",
  "status_code": 204,
  "success": true
}
```

## Update Organization Webhook Endpoint

**post** `/organization/webhook_endpoints/{webhook_endpoint_id}`

Updates a webhook endpoint for the authenticated organization.

### Path Parameters

- `webhook_endpoint_id: string`

  The ID of the webhook endpoint.

### Body Parameters

Content type: `application/json`

- `event_types: optional array of string`

  The complete set of event types that should trigger deliveries.

  `minItems: 1`

- `name: optional string`

  A new human-readable name for the webhook endpoint.

  `minLength: 1`, `maxLength: 256`

- `url: optional string`

  A new HTTPS URL that receives webhook deliveries.

  `pattern: ^https://[^/\s?#]+`, `maxLength: 2048`

### Returns

- `OrganizationWebhookEndpoint object { id, created_at, event_types, 5 more }`

  - `id: string`

    The unique ID of the webhook endpoint.

  - `created_at: integer`

    The Unix timestamp when the endpoint was created.

    `format: unixtime`

  - `event_types: array of string`

    The event types that trigger deliveries to this endpoint.

  - `name: string`

    The human-readable name of the endpoint.

  - `object: "webhook_endpoint" (default: "webhook_endpoint")`

    The object type, which is always webhook_endpoint.

    - `"webhook_endpoint"`

  - `signing_secret_hint: string or null`

    A masked hint for the endpoint's signing secret.

  - `updated_at: integer or null`

    Last configuration or signing-secret change. Null for legacy endpoints without a timestamp.

    `format: unixtime`

  - `url: string`

    The HTTPS URL that receives webhook deliveries.

### Example

```http
curl "https://api.openai.com/v1/organization/webhook_endpoints/$WEBHOOK_ENDPOINT_ID" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "Operations warnings"}'
```

#### Response example

```json
{
  "id": "whe_123",
  "object": "webhook_endpoint",
  "created_at": 1797379200,
  "name": "Operations warnings",
  "url": "https://example.com/openai/webhooks",
  "event_types": [
    "safety.warning_issued"
  ],
  "signing_secret_hint": "whsec_...abcd",
  "updated_at": 1797379800
}
```

## Domain Types

### Organization Webhook Deletion

- `OrganizationWebhookDeletion object { id, deleted, object }`

  Confirmation that the organization webhook endpoint was deleted.

  - `id: string`

    The ID of the deleted webhook endpoint.

  - `deleted: true (default: true)`

    Always true after deletion.

    - `true`

  - `object: "webhook_endpoint.deleted" (default: "webhook_endpoint.deleted")`

    The object type, which is always webhook_endpoint.deleted.

    - `"webhook_endpoint.deleted"`

### Organization Webhook Endpoint

- `OrganizationWebhookEndpoint object { id, created_at, event_types, 5 more }`

  - `id: string`

    The unique ID of the webhook endpoint.

  - `created_at: integer`

    The Unix timestamp when the endpoint was created.

    `format: unixtime`

  - `event_types: array of string`

    The event types that trigger deliveries to this endpoint.

  - `name: string`

    The human-readable name of the endpoint.

  - `object: "webhook_endpoint" (default: "webhook_endpoint")`

    The object type, which is always webhook_endpoint.

    - `"webhook_endpoint"`

  - `signing_secret_hint: string or null`

    A masked hint for the endpoint's signing secret.

  - `updated_at: integer or null`

    Last configuration or signing-secret change. Null for legacy endpoints without a timestamp.

    `format: unixtime`

  - `url: string`

    The HTTPS URL that receives webhook deliveries.

### Organization Webhook Endpoint With Secret

- `OrganizationWebhookEndpointWithSecret object { id, created_at, event_types, 6 more }`

  - `id: string`

    The unique ID of the webhook endpoint.

  - `created_at: integer`

    The Unix timestamp when the endpoint was created.

    `format: unixtime`

  - `event_types: array of string`

    The event types that trigger deliveries to this endpoint.

  - `name: string`

    The human-readable name of the endpoint.

  - `object: "webhook_endpoint" (default: "webhook_endpoint")`

    The object type, which is always webhook_endpoint.

    - `"webhook_endpoint"`

  - `signing_secret: string`

    The endpoint's signing secret. This is returned only when the endpoint is created or the secret is rotated.

  - `signing_secret_hint: string or null`

    A masked hint for the endpoint's signing secret.

  - `updated_at: integer or null`

    Last configuration or signing-secret change. Null for legacy endpoints without a timestamp.

    `format: unixtime`

  - `url: string`

    The HTTPS URL that receives webhook deliveries.

### Organization Webhook Event Type List

- `OrganizationWebhookEventTypeList object { data, object }`

  Webhook event types available to the authenticated organization.

  - `data: array of string`

    The webhook event types available to the authenticated organization.

  - `object: "list" (default: "list")`

    The object type, which is always list.

    - `"list"`

### Organization Webhook Test Result

- `OrganizationWebhookTestResult object { event_type, object, status_code, 2 more }`

  The destination response for an organization webhook test delivery.

  - `event_type: string`

    The event type sent in the test.

  - `object: "webhook_endpoint.test" (default: "webhook_endpoint.test")`

    The object type, which is always webhook_endpoint.test.

    - `"webhook_endpoint.test"`

  - `status_code: integer`

    The HTTP status code returned by the endpoint.

  - `success: true (default: true)`

    Whether the test request completed. Always true for returned results; use status_code to determine the endpoint response.

    - `true`

  - `webhook_endpoint_id: string`

    The ID of the webhook endpoint that received the test.

# Event Types

## List Organization Webhook Event Types

**get** `/organization/webhook_event_types`

Returns webhook event types visible to the authenticated organization.

### Returns

- `OrganizationWebhookEventTypeList object { data, object }`

  Webhook event types available to the authenticated organization.

  - `data: array of string`

    The webhook event types available to the authenticated organization.

  - `object: "list" (default: "list")`

    The object type, which is always list.

    - `"list"`

### Example

```http
curl https://api.openai.com/v1/organization/webhook_event_types \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "list",
  "data": [
    "safety.warning_issued",
    "safety.deactivation_issued"
  ]
}
```

# Workload Identity Providers

## Create Platform workload identity provider

**post** `/organization/workload_identity_providers`

Register an OIDC provider for keyless project service-account authentication.

### Body Parameters

Content type: `application/json`

- `audience: string`

  `minLength: 1`

- `issuer: string`

  `minLength: 1`

- `name: string`

  `minLength: 1`

- `type: "oidc" (default: "oidc")`

  - `"oidc"`

- `attribute_transformations: optional array of object { attribute, expression }`

  `maxItems: 20`

  - `attribute: string`

    `minLength: 1`, `maxLength: 256`

  - `expression: string`

    `minLength: 1`, `maxLength: 4096`

- `description: optional string`

- `enabled: optional boolean`

- `verification: optional DiscoveryVerificationParam { discovery_url, type }  or UploadedJwksVerificationParam { jwks, type }`

  - `DiscoveryVerificationParam object { discovery_url, type }`

    - `discovery_url: string or null`

    - `type: "discovery" (default: "discovery")`

      - `"discovery"`

  - `UploadedJwksVerificationParam object { jwks, type }`

    - `jwks: map[unknown]`

    - `type: "uploaded_jwks" (default: "uploaded_jwks")`

      - `"uploaded_jwks"`

### Returns

- `WorkloadIdentityProvider object { id, attribute_transformations, audience, 9 more }`

  - `id: string`

  - `attribute_transformations: array of object { attribute, expression }`

    - `attribute: string`

    - `expression: string`

  - `audience: string`

  - `created_at: integer`

  - `description: string or null`

  - `enabled: boolean`

  - `issuer: string`

  - `name: string`

  - `object: "organization.workload_identity_provider" (default: "organization.workload_identity_provider")`

    - `"organization.workload_identity_provider"`

  - `type: "oidc" (default: "oidc")`

    - `"oidc"`

  - `updated_at: integer`

  - `verification: DiscoveryVerification { discovery_url, type }  or UploadedJwksVerification { jwks, type }`

    - `DiscoveryVerification object { discovery_url, type }`

      - `discovery_url: string or null`

      - `type: "discovery" (default: "discovery")`

        - `"discovery"`

    - `UploadedJwksVerification object { jwks, type }`

      - `jwks: map[unknown]`

      - `type: "uploaded_jwks" (default: "uploaded_jwks")`

        - `"uploaded_jwks"`

### Example

```http
curl -X POST "https://api.openai.com/v1/organization/workload_identity_providers" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
  "name": "CI provider",
  "type": "oidc",
  "issuer": "https://issuer.example.com",
  "audience": "openai"
}'
```

#### Response example

```json
{
  "object": "organization.workload_identity_provider",
  "id": "wip_example",
  "type": "oidc",
  "name": "CI provider",
  "issuer": "https://issuer.example.com",
  "audience": "openai",
  "verification": {
    "type": "discovery",
    "discovery_url": null
  },
  "description": null,
  "attribute_transformations": [],
  "enabled": true,
  "created_at": 1793664000,
  "updated_at": 1793664000
}
```

## Delete Platform workload identity provider

**delete** `/organization/workload_identity_providers/{workload_identity_provider_id}`

Delete a provider after deleting all its federation rules.

### Path Parameters

- `workload_identity_provider_id: string`

  `minLength: 1`

### Returns

- `WorkloadIdentityProviderDeleted object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.workload_identity_provider.deleted" (default: "organization.workload_identity_provider.deleted")`

    - `"organization.workload_identity_provider.deleted"`

### Example

```http
curl -X DELETE "https://api.openai.com/v1/organization/workload_identity_providers/wip_example" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "organization.workload_identity_provider.deleted",
  "id": "wip_example",
  "deleted": true
}
```

## List Platform workload identity providers

**get** `/organization/workload_identity_providers`

List OIDC providers in the authenticated Admin API key's organization.

### Query Parameters

- `after: optional string`

  `minLength: 1`

- `limit: optional integer`

  `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc"`

  - `"asc" or "desc"`

    - `"asc"`

    - `"desc"`

### Returns

- `data: array of WorkloadIdentityProvider`

  - `id: string`

  - `attribute_transformations: array of object { attribute, expression }`

    - `attribute: string`

    - `expression: string`

  - `audience: string`

  - `created_at: integer`

  - `description: string or null`

  - `enabled: boolean`

  - `issuer: string`

  - `name: string`

  - `object: "organization.workload_identity_provider" (default: "organization.workload_identity_provider")`

    - `"organization.workload_identity_provider"`

  - `type: "oidc" (default: "oidc")`

    - `"oidc"`

  - `updated_at: integer`

  - `verification: DiscoveryVerification { discovery_url, type }  or UploadedJwksVerification { jwks, type }`

    - `DiscoveryVerification object { discovery_url, type }`

      - `discovery_url: string or null`

      - `type: "discovery" (default: "discovery")`

        - `"discovery"`

    - `UploadedJwksVerification object { jwks, type }`

      - `jwks: map[unknown]`

      - `type: "uploaded_jwks" (default: "uploaded_jwks")`

        - `"uploaded_jwks"`

- `first_id: string or null`

- `has_more: boolean`

- `last_id: string or null`

- `object: "list" (default: "list")`

  - `"list"`

### Example

```http
curl -X GET "https://api.openai.com/v1/organization/workload_identity_providers?limit=20&order=asc" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "list",
  "data": [
    {
      "object": "organization.workload_identity_provider",
      "id": "wip_example",
      "type": "oidc",
      "name": "CI provider",
      "issuer": "https://issuer.example.com",
      "audience": "openai",
      "verification": {
        "type": "discovery",
        "discovery_url": null
      },
      "description": null,
      "attribute_transformations": [],
      "enabled": true,
      "created_at": 1793664000,
      "updated_at": 1793664000
    }
  ],
  "first_id": "wip_example",
  "last_id": "wip_example",
  "has_more": false
}
```

## Retrieve Platform workload identity provider

**get** `/organization/workload_identity_providers/{workload_identity_provider_id}`

Retrieve an OIDC provider in the authenticated organization.

### Path Parameters

- `workload_identity_provider_id: string`

  `minLength: 1`

### Returns

- `WorkloadIdentityProvider object { id, attribute_transformations, audience, 9 more }`

  - `id: string`

  - `attribute_transformations: array of object { attribute, expression }`

    - `attribute: string`

    - `expression: string`

  - `audience: string`

  - `created_at: integer`

  - `description: string or null`

  - `enabled: boolean`

  - `issuer: string`

  - `name: string`

  - `object: "organization.workload_identity_provider" (default: "organization.workload_identity_provider")`

    - `"organization.workload_identity_provider"`

  - `type: "oidc" (default: "oidc")`

    - `"oidc"`

  - `updated_at: integer`

  - `verification: DiscoveryVerification { discovery_url, type }  or UploadedJwksVerification { jwks, type }`

    - `DiscoveryVerification object { discovery_url, type }`

      - `discovery_url: string or null`

      - `type: "discovery" (default: "discovery")`

        - `"discovery"`

    - `UploadedJwksVerification object { jwks, type }`

      - `jwks: map[unknown]`

      - `type: "uploaded_jwks" (default: "uploaded_jwks")`

        - `"uploaded_jwks"`

### Example

```http
curl -X GET "https://api.openai.com/v1/organization/workload_identity_providers/wip_example" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "organization.workload_identity_provider",
  "id": "wip_example",
  "type": "oidc",
  "name": "CI provider",
  "issuer": "https://issuer.example.com",
  "audience": "openai",
  "verification": {
    "type": "discovery",
    "discovery_url": null
  },
  "description": null,
  "attribute_transformations": [],
  "enabled": true,
  "created_at": 1793664000,
  "updated_at": 1793664000
}
```

## Update Platform workload identity provider

**post** `/organization/workload_identity_providers/{workload_identity_provider_id}`

Update supplied provider fields, preserving omitted fields.

### Path Parameters

- `workload_identity_provider_id: string`

  `minLength: 1`

### Body Parameters

Content type: `application/json`

- `attribute_transformations: optional array of object { attribute, expression }`

  `maxItems: 20`

  - `attribute: string`

    `minLength: 1`, `maxLength: 256`

  - `expression: string`

    `minLength: 1`, `maxLength: 4096`

- `audience: optional string`

  `minLength: 1`

- `description: optional string or null`

- `enabled: optional boolean`

- `issuer: optional string`

  `minLength: 1`

- `name: optional string`

  `minLength: 1`

- `verification: optional DiscoveryVerificationParam { discovery_url, type }  or UploadedJwksVerificationParam { jwks, type }`

  - `DiscoveryVerificationParam object { discovery_url, type }`

    - `discovery_url: string or null`

    - `type: "discovery" (default: "discovery")`

      - `"discovery"`

  - `UploadedJwksVerificationParam object { jwks, type }`

    - `jwks: map[unknown]`

    - `type: "uploaded_jwks" (default: "uploaded_jwks")`

      - `"uploaded_jwks"`

### Returns

- `WorkloadIdentityProvider object { id, attribute_transformations, audience, 9 more }`

  - `id: string`

  - `attribute_transformations: array of object { attribute, expression }`

    - `attribute: string`

    - `expression: string`

  - `audience: string`

  - `created_at: integer`

  - `description: string or null`

  - `enabled: boolean`

  - `issuer: string`

  - `name: string`

  - `object: "organization.workload_identity_provider" (default: "organization.workload_identity_provider")`

    - `"organization.workload_identity_provider"`

  - `type: "oidc" (default: "oidc")`

    - `"oidc"`

  - `updated_at: integer`

  - `verification: DiscoveryVerification { discovery_url, type }  or UploadedJwksVerification { jwks, type }`

    - `DiscoveryVerification object { discovery_url, type }`

      - `discovery_url: string or null`

      - `type: "discovery" (default: "discovery")`

        - `"discovery"`

    - `UploadedJwksVerification object { jwks, type }`

      - `jwks: map[unknown]`

      - `type: "uploaded_jwks" (default: "uploaded_jwks")`

        - `"uploaded_jwks"`

### Example

```http
curl -X POST "https://api.openai.com/v1/organization/workload_identity_providers/wip_example" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
  "enabled": false
}'
```

#### Response example

```json
{
  "object": "organization.workload_identity_provider",
  "id": "wip_example",
  "type": "oidc",
  "name": "CI provider",
  "issuer": "https://issuer.example.com",
  "audience": "openai",
  "verification": {
    "type": "discovery",
    "discovery_url": null
  },
  "description": null,
  "attribute_transformations": [],
  "enabled": false,
  "created_at": 1793664000,
  "updated_at": 1793664000
}
```

## Domain Types

### Workload Identity Provider

- `WorkloadIdentityProvider object { id, attribute_transformations, audience, 9 more }`

  - `id: string`

  - `attribute_transformations: array of object { attribute, expression }`

    - `attribute: string`

    - `expression: string`

  - `audience: string`

  - `created_at: integer`

  - `description: string or null`

  - `enabled: boolean`

  - `issuer: string`

  - `name: string`

  - `object: "organization.workload_identity_provider" (default: "organization.workload_identity_provider")`

    - `"organization.workload_identity_provider"`

  - `type: "oidc" (default: "oidc")`

    - `"oidc"`

  - `updated_at: integer`

  - `verification: DiscoveryVerification { discovery_url, type }  or UploadedJwksVerification { jwks, type }`

    - `DiscoveryVerification object { discovery_url, type }`

      - `discovery_url: string or null`

      - `type: "discovery" (default: "discovery")`

        - `"discovery"`

    - `UploadedJwksVerification object { jwks, type }`

      - `jwks: map[unknown]`

      - `type: "uploaded_jwks" (default: "uploaded_jwks")`

        - `"uploaded_jwks"`

### Workload Identity Provider Deleted

- `WorkloadIdentityProviderDeleted object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.workload_identity_provider.deleted" (default: "organization.workload_identity_provider.deleted")`

    - `"organization.workload_identity_provider.deleted"`

# Federation Rules

## Create Platform workload identity federation rule

**post** `/organization/workload_identity_providers/{workload_identity_provider_id}/federation_rules`

Bind verified token attributes to an existing project service account.

### Path Parameters

- `workload_identity_provider_id: string`

  `minLength: 1`

### Body Parameters

Content type: `application/json`

- `attribute_matchers: map[string or boolean or number or number]`

  - `string`

  - `boolean`

  - `number or number`

    - `number`

    - `number`

- `project_id: string`

  `minLength: 1`

- `service_account_id: string`

  `minLength: 1`

- `description: optional string`

- `enabled: optional boolean`

- `name: optional string`

- `permissions: optional DefaultPermissionsParam { type }  or RestrictedPermissionsParam { scopes, type }`

  - `DefaultPermissionsParam object { type }`

    - `type: "service_account_default" (default: "service_account_default")`

      - `"service_account_default"`

  - `RestrictedPermissionsParam object { scopes, type }`

    - `scopes: array of string`

      `minItems: 1`

    - `type: "restricted" (default: "restricted")`

      - `"restricted"`

### Returns

- `FederationRule object { id, attribute_matchers, created_at, 9 more }`

  - `id: string`

  - `attribute_matchers: map[string or boolean or number or number]`

    - `string`

    - `boolean`

    - `number or number`

      - `number`

      - `number`

  - `created_at: integer`

  - `description: string or null`

  - `enabled: boolean`

  - `name: string or null`

  - `object: "organization.workload_identity_federation_rule" (default: "organization.workload_identity_federation_rule")`

    - `"organization.workload_identity_federation_rule"`

  - `permissions: DefaultPermissions { type }  or RestrictedPermissions { scopes, type }`

    - `DefaultPermissions object { type }`

      - `type: "service_account_default" (default: "service_account_default")`

        - `"service_account_default"`

    - `RestrictedPermissions object { scopes, type }`

      - `scopes: array of string`

      - `type: "restricted" (default: "restricted")`

        - `"restricted"`

  - `project_id: string`

  - `service_account_id: string`

  - `updated_at: integer`

  - `workload_identity_provider_id: string`

### Example

```http
curl -X POST "https://api.openai.com/v1/organization/workload_identity_providers/wip_example/federation_rules" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
  "project_id": "proj_example",
  "service_account_id": "svc_acct_example",
  "attribute_matchers": {
    "sub": "ci:release"
  }
}'
```

#### Response example

```json
{
  "object": "organization.workload_identity_federation_rule",
  "id": "wifr_example",
  "workload_identity_provider_id": "wip_example",
  "project_id": "proj_example",
  "service_account_id": "svc_acct_example",
  "name": null,
  "description": null,
  "attribute_matchers": {
    "sub": "ci:release"
  },
  "permissions": {
    "type": "service_account_default"
  },
  "enabled": true,
  "created_at": 1793664000,
  "updated_at": 1793664000
}
```

## Delete Platform workload identity federation rule

**delete** `/organization/workload_identity_providers/{workload_identity_provider_id}/federation_rules/{workload_identity_federation_rule_id}`

Delete a federation rule to a project service account.

### Path Parameters

- `workload_identity_provider_id: string`

  `minLength: 1`

- `workload_identity_federation_rule_id: string`

  `minLength: 1`

### Returns

- `FederationRuleDeleted object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.workload_identity_federation_rule.deleted" (default: "organization.workload_identity_federation_rule.deleted")`

    - `"organization.workload_identity_federation_rule.deleted"`

### Example

```http
curl -X DELETE "https://api.openai.com/v1/organization/workload_identity_providers/wip_example/federation_rules/wifr_example" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "organization.workload_identity_federation_rule.deleted",
  "id": "wifr_example",
  "deleted": true
}
```

## List Platform workload identity federation rules

**get** `/organization/workload_identity_providers/{workload_identity_provider_id}/federation_rules`

List the provider's federation rules to project service accounts.

### Path Parameters

- `workload_identity_provider_id: string`

  `minLength: 1`

### Query Parameters

- `after: optional string`

  `minLength: 1`

- `limit: optional integer`

  `minimum: 1`, `maximum: 100`

- `order: optional "asc" or "desc"`

  - `"asc" or "desc"`

    - `"asc"`

    - `"desc"`

- `service_account_id: optional string`

  `minLength: 1`

### Returns

- `data: array of FederationRule`

  - `id: string`

  - `attribute_matchers: map[string or boolean or number or number]`

    - `string`

    - `boolean`

    - `number or number`

      - `number`

      - `number`

  - `created_at: integer`

  - `description: string or null`

  - `enabled: boolean`

  - `name: string or null`

  - `object: "organization.workload_identity_federation_rule" (default: "organization.workload_identity_federation_rule")`

    - `"organization.workload_identity_federation_rule"`

  - `permissions: DefaultPermissions { type }  or RestrictedPermissions { scopes, type }`

    - `DefaultPermissions object { type }`

      - `type: "service_account_default" (default: "service_account_default")`

        - `"service_account_default"`

    - `RestrictedPermissions object { scopes, type }`

      - `scopes: array of string`

      - `type: "restricted" (default: "restricted")`

        - `"restricted"`

  - `project_id: string`

  - `service_account_id: string`

  - `updated_at: integer`

  - `workload_identity_provider_id: string`

- `first_id: string or null`

- `has_more: boolean`

- `last_id: string or null`

- `object: "list" (default: "list")`

  - `"list"`

### Example

```http
curl -X GET "https://api.openai.com/v1/organization/workload_identity_providers/wip_example/federation_rules?limit=20&order=asc" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "list",
  "data": [
    {
      "object": "organization.workload_identity_federation_rule",
      "id": "wifr_example",
      "workload_identity_provider_id": "wip_example",
      "project_id": "proj_example",
      "service_account_id": "svc_acct_example",
      "name": null,
      "description": null,
      "attribute_matchers": {
        "sub": "ci:release"
      },
      "permissions": {
        "type": "service_account_default"
      },
      "enabled": true,
      "created_at": 1793664000,
      "updated_at": 1793664000
    }
  ],
  "first_id": "wifr_example",
  "last_id": "wifr_example",
  "has_more": false
}
```

## Retrieve Platform workload identity federation rule

**get** `/organization/workload_identity_providers/{workload_identity_provider_id}/federation_rules/{workload_identity_federation_rule_id}`

Retrieve a federation rule owned by the authenticated organization and provider.

### Path Parameters

- `workload_identity_provider_id: string`

  `minLength: 1`

- `workload_identity_federation_rule_id: string`

  `minLength: 1`

### Returns

- `FederationRule object { id, attribute_matchers, created_at, 9 more }`

  - `id: string`

  - `attribute_matchers: map[string or boolean or number or number]`

    - `string`

    - `boolean`

    - `number or number`

      - `number`

      - `number`

  - `created_at: integer`

  - `description: string or null`

  - `enabled: boolean`

  - `name: string or null`

  - `object: "organization.workload_identity_federation_rule" (default: "organization.workload_identity_federation_rule")`

    - `"organization.workload_identity_federation_rule"`

  - `permissions: DefaultPermissions { type }  or RestrictedPermissions { scopes, type }`

    - `DefaultPermissions object { type }`

      - `type: "service_account_default" (default: "service_account_default")`

        - `"service_account_default"`

    - `RestrictedPermissions object { scopes, type }`

      - `scopes: array of string`

      - `type: "restricted" (default: "restricted")`

        - `"restricted"`

  - `project_id: string`

  - `service_account_id: string`

  - `updated_at: integer`

  - `workload_identity_provider_id: string`

### Example

```http
curl -X GET "https://api.openai.com/v1/organization/workload_identity_providers/wip_example/federation_rules/wifr_example" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY"
```

#### Response example

```json
{
  "object": "organization.workload_identity_federation_rule",
  "id": "wifr_example",
  "workload_identity_provider_id": "wip_example",
  "project_id": "proj_example",
  "service_account_id": "svc_acct_example",
  "name": null,
  "description": null,
  "attribute_matchers": {
    "sub": "ci:release"
  },
  "permissions": {
    "type": "service_account_default"
  },
  "enabled": true,
  "created_at": 1793664000,
  "updated_at": 1793664000
}
```

## Update Platform workload identity federation rule

**post** `/organization/workload_identity_providers/{workload_identity_provider_id}/federation_rules/{workload_identity_federation_rule_id}`

Update supplied matcher, permission, metadata, or enabled fields.

### Path Parameters

- `workload_identity_provider_id: string`

  `minLength: 1`

- `workload_identity_federation_rule_id: string`

  `minLength: 1`

### Body Parameters

Content type: `application/json`

- `attribute_matchers: optional map[string or boolean or number or number]`

  - `string`

  - `boolean`

  - `number or number`

    - `number`

    - `number`

- `description: optional string or null`

- `enabled: optional boolean`

- `name: optional string or null`

- `permissions: optional DefaultPermissionsParam { type }  or RestrictedPermissionsParam { scopes, type }`

  - `DefaultPermissionsParam object { type }`

    - `type: "service_account_default" (default: "service_account_default")`

      - `"service_account_default"`

  - `RestrictedPermissionsParam object { scopes, type }`

    - `scopes: array of string`

      `minItems: 1`

    - `type: "restricted" (default: "restricted")`

      - `"restricted"`

### Returns

- `FederationRule object { id, attribute_matchers, created_at, 9 more }`

  - `id: string`

  - `attribute_matchers: map[string or boolean or number or number]`

    - `string`

    - `boolean`

    - `number or number`

      - `number`

      - `number`

  - `created_at: integer`

  - `description: string or null`

  - `enabled: boolean`

  - `name: string or null`

  - `object: "organization.workload_identity_federation_rule" (default: "organization.workload_identity_federation_rule")`

    - `"organization.workload_identity_federation_rule"`

  - `permissions: DefaultPermissions { type }  or RestrictedPermissions { scopes, type }`

    - `DefaultPermissions object { type }`

      - `type: "service_account_default" (default: "service_account_default")`

        - `"service_account_default"`

    - `RestrictedPermissions object { scopes, type }`

      - `scopes: array of string`

      - `type: "restricted" (default: "restricted")`

        - `"restricted"`

  - `project_id: string`

  - `service_account_id: string`

  - `updated_at: integer`

  - `workload_identity_provider_id: string`

### Example

```http
curl -X POST "https://api.openai.com/v1/organization/workload_identity_providers/wip_example/federation_rules/wifr_example" \
  -H "Authorization: Bearer $OPENAI_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
  "enabled": false
}'
```

#### Response example

```json
{
  "object": "organization.workload_identity_federation_rule",
  "id": "wifr_example",
  "workload_identity_provider_id": "wip_example",
  "project_id": "proj_example",
  "service_account_id": "svc_acct_example",
  "name": null,
  "description": null,
  "attribute_matchers": {
    "sub": "ci:release"
  },
  "permissions": {
    "type": "service_account_default"
  },
  "enabled": false,
  "created_at": 1793664000,
  "updated_at": 1793664000
}
```

## Domain Types

### Federation Rule

- `FederationRule object { id, attribute_matchers, created_at, 9 more }`

  - `id: string`

  - `attribute_matchers: map[string or boolean or number or number]`

    - `string`

    - `boolean`

    - `number or number`

      - `number`

      - `number`

  - `created_at: integer`

  - `description: string or null`

  - `enabled: boolean`

  - `name: string or null`

  - `object: "organization.workload_identity_federation_rule" (default: "organization.workload_identity_federation_rule")`

    - `"organization.workload_identity_federation_rule"`

  - `permissions: DefaultPermissions { type }  or RestrictedPermissions { scopes, type }`

    - `DefaultPermissions object { type }`

      - `type: "service_account_default" (default: "service_account_default")`

        - `"service_account_default"`

    - `RestrictedPermissions object { scopes, type }`

      - `scopes: array of string`

      - `type: "restricted" (default: "restricted")`

        - `"restricted"`

  - `project_id: string`

  - `service_account_id: string`

  - `updated_at: integer`

  - `workload_identity_provider_id: string`

### Federation Rule Deleted

- `FederationRuleDeleted object { id, deleted, object }`

  - `id: string`

  - `deleted: boolean`

  - `object: "organization.workload_identity_federation_rule.deleted" (default: "organization.workload_identity_federation_rule.deleted")`

    - `"organization.workload_identity_federation_rule.deleted"`
