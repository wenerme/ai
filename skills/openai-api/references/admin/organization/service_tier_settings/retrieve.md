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
