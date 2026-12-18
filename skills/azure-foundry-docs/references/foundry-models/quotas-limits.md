---
title: Microsoft Foundry Models quotas and limits - Microsoft Foundry | Microsoft Learn
description: Learn about quotas, rate limits, and best practices for Foundry Models, including per-model token and request limits, client timeouts, and how to request increases.
canonicalUrl: https://learn.microsoft.com/en-us/azure/foundry/foundry-models/quotas-limits
updated_at: 2026-11-24T15:07:00.0000000Z
platformId: b1fb4085-2537-88e8-6b4b-5c2e9352c500
---

# Microsoft Foundry Models quotas and limits - Microsoft Foundry

This article provides a quick reference and detailed description of the quotas and limits for [Foundry Models sold by Azure](concepts/models-sold-directly-by-azure.md). For quotas and limits specific to the Azure OpenAI in Foundry Models, see [Quotas and limits in Azure OpenAI](../openai/quotas-limits.md).

## Subscription-level quota management

Important

Subscription-level quota management in Microsoft Foundry started after **May 7, 2026**.

Starting with Realtime Translate and Realtime Transcribe, and soon all models, Foundry tracks quota for deployments at the subscription level rather than per resource or per region. This approach brings consistency and predictability to how quota is managed across deployments, since all resources and regions in a subscription share the same quota pool.

This change consolidates quota into shared pools:

- **Global Standard**: Deployments of the same model and version share one quota pool across all regions in a subscription.
- **Data Zone Standard**: Deployments of the same model and version share one quota pool per data zone (for example, US or EU).

### Quota tiers

Quota tiers help Foundry Models workloads scale by increasing quota automatically as usage grows. Seven tiers are available: Free Tier and Tiers 1 through 6, with Tier 6 providing the highest quotas. Initial tier assignment considers usage and the customer's relationship with Microsoft, including enterprise agreements such as EA and MCA-E.

#### What's changing for me?

Evaluate quota-tier eligibility at the Azure subscription level. Eligibility can depend on usage, payment history, and the subscription's Azure offer. Some models and deployment types also have offer-specific quota limits.

Some models require a higher quota tier before you can deploy them. If your subscription doesn't meet a model's tier requirement, use a model available at your current tier while your subscription becomes eligible for an upgrade.

You can request additional quota without changing tiers. If the request is approved, assign the additional quota while your subscription remains in its current tier.

#### How does my subscription move to a higher tier?

Automatic upgrades primarily consider consumption trends across Foundry Models over time. As usage grows and the current tier constrains that usage, eligible subscriptions can advance to a higher tier.

Eligibility also considers the customer's relationship with Microsoft and payment history. Enterprise relationships, including EA and MCA-E agreements, are factors in assigning higher tiers.

#### Can I opt out of automatic upgrades?

Yes. You can keep your subscription in its current tier by setting its tier upgrade policy to `NoAutoUpgrade`.

Some customers use quota to constrain spending. However, quota isn't the recommended tool for managing costs. For guidance, see [Cost management](https://learn.microsoft.com/en-us/azure/foundry/concepts/manage-costs).

Before you run the Bash example:

- Install the [Azure CLI](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli) and sign in with `az login`.
- Replace `{YOUR-SUBSCRIPTION-ID}` with your Azure subscription ID.

The following command sets the subscription's tier upgrade policy to `NoAutoUpgrade`:

```bash
subscription_id="{YOUR-SUBSCRIPTION-ID}"
az rest --method patch \
  --url "https://management.azure.com/subscriptions/${subscription_id}/providers/Microsoft.CognitiveServices/quotaTiers/default?api-version=2025-10-01-preview" \
  --headers "Content-Type=application/json" \
  --body '{"properties":{"tierUpgradePolicy":"NoAutoUpgrade"}}'
```

Reference: [az rest](https://learn.microsoft.com/en-us/cli/azure/reference-index#az-rest), [Quota Tiers - Update](https://learn.microsoft.com/en-us/rest/api/microsoftfoundry/accountmanagement/quota-tiers/update?view=rest-microsoftfoundry-accountmanagement-2025-10-01-preview&amp;preserve-view=true).

Note

Opting out of automatic tier upgrades is a preview feature and might change or be removed.

#### Can I request more quota?

Yes, if your subscription is eligible. You can request a quota increase in the [Microsoft Foundry](https://ai.azure.com/?cid=learnDocs) portal. This experience is in public preview. If you can't submit a request in the portal, use the [quota increase request form](https://aka.ms/oai/stuquotarequest).

If approved, your subscription receives additional quota but stays in its current tier. A quota increase isn't a tier upgrade.

#### How do I check my subscription's quota tier?

Use the [Quota Tiers - Get REST API](https://learn.microsoft.com/en-us/rest/api/microsoftfoundry/accountmanagement/quota-tiers/get?view=rest-microsoftfoundry-accountmanagement-2025-10-01-preview&amp;preserve-view=true) to retrieve the subscription's current tier and upgrade policy.

# [Python](#tab/python)
Before you run the Python example:

- Install the `azure-identity` and `requests` packages with `pip install azure-identity requests`.
- Configure an identity supported by [DefaultAzureCredential](https://learn.microsoft.com/en-us/python/api/azure-identity/azure.identity.defaultazurecredential), for example, by signing in with `az login` for local development.
- Replace `{YOUR-SUBSCRIPTION-ID}` with your Azure subscription ID.

The following example retrieves and prints the subscription's quota tier:

```python
import json

import requests
from azure.identity import DefaultAzureCredential

subscription_id = "{YOUR-SUBSCRIPTION-ID}"
api_version = "2025-10-01-preview"
url = (
    f"https://management.azure.com/subscriptions/{subscription_id}"
    "/providers/Microsoft.CognitiveServices/quotaTiers/default"
    f"?api-version={api_version}"
)

with DefaultAzureCredential() as credential:
    token = credential.get_token("https://management.azure.com/.default")
    response = requests.get(
        url,
        headers={"Authorization": f"Bearer {token.token}"},
        timeout=30,
    )
    response.raise_for_status()
    print(json.dumps(response.json(), indent=2))
```

Reference: [DefaultAzureCredential](https://learn.microsoft.com/en-us/python/api/azure-identity/azure.identity.defaultazurecredential), [Quota Tiers - Get](https://learn.microsoft.com/en-us/rest/api/microsoftfoundry/accountmanagement/quota-tiers/get?view=rest-microsoftfoundry-accountmanagement-2025-10-01-preview&amp;preserve-view=true).

# [Bash](#tab/bash)
Before you run the Bash example:

- Install the [Azure CLI](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli) and sign in with `az login`.
- Replace `{YOUR-SUBSCRIPTION-ID}` with your Azure subscription ID.

The following command retrieves the subscription's quota tier:

```bash
subscription_id="{YOUR-SUBSCRIPTION-ID}"
az rest --method get \
  --url "https://management.azure.com/subscriptions/${subscription_id}/providers/Microsoft.CognitiveServices/quotaTiers/default?api-version=2025-10-01-preview"
```

Reference: [az rest](https://learn.microsoft.com/en-us/cli/azure/reference-index#az-rest), [Quota Tiers - Get](https://learn.microsoft.com/en-us/rest/api/microsoftfoundry/accountmanagement/quota-tiers/get?view=rest-microsoftfoundry-accountmanagement-2025-10-01-preview&amp;preserve-view=true).

---

The response is a single object, not a `value` array. The following example response is abbreviated:

```json
{
  "name": "default",
  "type": "Microsoft.CognitiveServices/quotaTiers",
  "id": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.CognitiveServices/quotaTiers/default",
  "properties": {
    "assignmentDate": "2025-06-09T18:13:29.389Z",
    "currentTierName": "Free-Tier",
    "tierUpgradePolicy": "OnceUpgradeIsAvailable"
  }
}
```

Reference: [Quota Tiers - Get](https://learn.microsoft.com/en-us/rest/api/microsoftfoundry/accountmanagement/quota-tiers/get?view=rest-microsoftfoundry-accountmanagement-2025-10-01-preview&amp;preserve-view=true).

#### Model-specific quota limits

For Azure OpenAI model limits by tier, see [Azure OpenAI quota tier reference](../openai/quotas-limits.md#quota-tier-reference). For other Foundry Models, see the applicable model-specific quota sections in this article.

### Check quota management scope

You can find the quota management system that applies to a given model by going to the Foundry portal's **Quota** page. The value in the **Scope** column for a given model indicates how Foundry manages quota for that model. A Scope value of:

- **Global** or **Data Zone**, indicates subscription-level quota management.
- **A region** (for example, East US or West US), indicates per-region quota management for that subscription and model.

### Changes for onboarded models

For the models that are onboarded to the subscription-level quota management system:

- All Global Standard deployments of the same model and version under a subscription now draw from a single shared quota pool across all regions.
- All Data Zone Standard deployments of the same model and version under a subscription now draw from a shared quota pool within each data zone.
- Existing approved quota is retained and automatically applies at the subscription level—no action required.

This consolidation allows Microsoft Foundry to offer supported models consistently across all Foundry regions, regardless of how quota is distributed across resources or regions.

### Quota limits when a model is upgraded

When an existing model is upgraded, its new Global or Data Zone quota limit is set to the greater of:

- The applicable tier limit.
- The total quota assigned to all existing deployments of that model within the quota scope.

For example, if a model has Global Standard deployments across five regions, the new global quota limit equals the combined quota of those deployments if that total exceeds the tier limit. Otherwise, the tier limit applies.

### Grok 4.7 quotas

Grok 4.7 version `1` uses subscription-level quota management. The following table lists tokens per minute (TPM) quotas and corresponding requests per minute (RPM) limits by subscription tier. Each unit of deployment capacity provides 1,000 TPM and 1 RPM. Your deployment's rate limits depend on its configured capacity and allocated quota.

| Deployment type | Subscription tier | TPM quota | Corresponding RPM |
| --- | --- | --- | --- |
| Global Standard | Free Tier | 0 | 0 |
| Global Standard | Tier 1 | 80,000 | 80 |
| Global Standard | Tier 2 | 315,000 | 315 |
| Global Standard | Tier 3 | 1,000,000 | 1,000 |
| Global Standard | Tier 4 | 2,000,000 | 2,000 |
| Global Standard | Tier 5 | 10,000,000 | 10,000 |
| Global Standard | Tier 6 | 15,000,000 | 15,000 |
| Data Zone Standard (US) | Free Tier | 0 | 0 |
| Data Zone Standard (US) | Tier 1 | 80,000 | 80 |
| Data Zone Standard (US) | Tier 2 | 315,000 | 315 |
| Data Zone Standard (US) | Tier 3 | 1,000,000 | 1,000 |
| Data Zone Standard (US) | Tier 4 | 2,000,000 | 2,000 |
| Data Zone Standard (US) | Tier 5 | 10,000,000 | 10,000 |
| Data Zone Standard (US) | Tier 6 | 15,000,000 | 15,000 |

### Microsoft-Decision-1.1 quotas

The following table lists tokens per minute (TPM) and requests per minute (RPM) limits for Microsoft-Decision-1.1 by subscription tier and deployment type. Data Zone Standard limits apply to all US, EU, and APAC data zones. Your deployment's rate limits depend on its configured capacity and allocated quota.

| Subscription tier | Data Zone Standard TPM | Data Zone Standard RPM | Global Standard TPM | Global Standard RPM |
| --- | --- | --- | --- | --- |
| Tier 1 | 11,900,000 | 11,900 | 11,900,000 | 11,900 |
| Tier 2 | 23,800,000 | 23,800 | 23,800,000 | 23,800 |
| Tier 3 | 40,000,000 | 40,000 | 40,000,000 | 40,000 |
| Tier 4 | 45,000,000 | 45,000 | 45,000,000 | 45,000 |
| Tier 5 | 55,000,000 | 55,000 | 55,000,000 | 55,000 |
| Tier 6 | 60,000,000 | 60,000 | 65,000,000 | 65,000 |

## Quotas and limits reference

Important

This section addresses quota for models that aren't onboarded to the subscription-level quota management system. For onboarded models, see Subscription-level quota management.

The following sections provide a quick guide to the default quotas and limits that apply to Foundry Models. Quotas and limits aren't enforced at the tenant level. Instead, the highest level of quota restrictions is scoped at the Azure subscription level. Tokens per minute (TPM) and requests per minute (RPM) limits are defined per region, per subscription, and per model or deployment type.

### Resource limits (per Azure subscription, per region)

| Limit name | Limit value |
| --- | --- |
| Foundry resources per region per Azure subscription | 100 |
| Max projects per resource | 250 |
| Max deployments per resource (model deployments within a Foundry resource) | 32 |

### Rate limits

For Microsoft-Decision-1.1 rate limits, see Microsoft-Decision-1.1 quotas.

The following table lists limits for Foundry Models for the following rates:

- Tokens per minute
- Requests per minute
- Concurrent request

| Models | Tokens per minute | Requests per minute | Concurrent requests |
| --- | --- | --- | --- |
| Azure OpenAI models | Varies per model and SKU. See [limits for Azure OpenAI](../openai/quotas-limits.md). | Varies per model and SKU. See [limits for Azure OpenAI](../openai/quotas-limits.md). | Varies. See [Azure OpenAI limits](../openai/quotas-limits.md). |
| - Llama 3.3 70B Instruct- Llama-4-Maverick-17B-128E-Instruct-FP8 | 400,000 | 1,000 | 300 |
| - Flux.2-Pro | not applicable | - Low (Default): 15  - Medium: 30  - High (Enterprise): 100 | not applicable |
| - FLUX-1.1-pro - Flux.1-Kontext Pro | not applicable | 2 capacity units (6 requests per minute) | not applicable |
| Rest of models | 400,000 | 1,000 | 300 |

To increase your quota, use [Microsoft Foundry Service: Request for Quota Increase](https://aka.ms/oai/stuquotarequest) to submit your request. Due to high demand, requests to increase quota are evaluated individually. For more information on quota increase requests, see request increases to the default limits.

### Other limits

| Limit name | Limit value |
| --- | --- |
| Max number of custom headers in API requests^1^ | 10 |

^1^ Current APIs allow up to 10 custom headers, which the pipeline passes through and returns. If you exceed this header count, your request results in an HTTP 431 error. To resolve this error, reduce the header volume. **Future API versions won't pass through custom headers**. Don't depend on custom headers in future system architectures.

## Usage tiers

Global Standard deployments use Azure's global infrastructure to dynamically route customer traffic to the data center with best availability for the customer's inference requests. This infrastructure enables more consistent latency for customers with low to medium levels of traffic. Customers with high sustained levels of usage might see more variabilities in response latency.

The Usage Limit determines the level of usage beyond which customers might see larger variability in response latency. A customer's usage is defined per model and is the total tokens consumed across all deployments in all subscriptions in all regions for a given tenant.

## Request increases to the default limits

### Request a quota increase in the Foundry portal (public preview)

Use the [Microsoft Foundry](https://ai.azure.com/?cid=learnDocs) portal to request a quota increase for supported models. This experience is in public preview. Availability and capabilities might change, and the [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) apply.

Depending on the model and deployment type, you can request additional Standard (pay-as-you-go) quota, measured in tokens per minute (TPM) or requests per minute (RPM), or provisioned throughput unit (PTU) quota. Supported models include [Foundry Models sold by Azure](concepts/models-sold-directly-by-azure.md), Azure OpenAI models, and Anthropic models.

Quota increases generally aren't available for other [models from partners and community](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-from-partners). Check the model's documentation for exceptions.

**Before you begin**

- Have an Azure subscription and access to Microsoft Foundry.
- Confirm that you have permission to submit a quota request. For example, you might need the Quota Request Operator role assigned through Azure role-based access control (Azure RBAC).
- Free tier (Tier 0) subscriptions aren't eligible for quota increase requests.

**Submit a request**

1. Sign in to [Microsoft Foundry](https://ai.azure.com/?cid=learnDocs) and open your project.
2. Select **Manage**, and then select **Quota**.
3. Choose **Token per minute** (TPM) quota or **Provisioned throughput unit** (PTU) quota.
4. Select **Request quota**. Complete and submit the request.

**After you submit**

Submitting a request doesn't guarantee approval. Requests are processed in the order they're received, with priority given to customers who actively use their existing quota. A request might be denied if you aren't actively using your existing quota.

To view your requests, select **View Request** under the **Token per minute** or **Provisioned throughput unit** tab, depending on the quota type.

If your request is approved, check your available quota and allocate it to deployments as needed.

PTU quota is a limit, not a reservation of capacity. Approved quota doesn't guarantee that capacity is available in the requested region. Check capacity before deploying or purchasing a reservation. For more information, see [PTU quota and capacity](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput#quota-and-capacity).

**If you can't submit a request**

Use the [legacy quota increase request form](https://aka.ms/oai/stuquotarequest). Include a comment explaining that you couldn't submit the request in the Foundry portal.

## General best practices to stay within rate limits

To minimize issues related to rate limits, use the following techniques:

- Implement retry logic in your application.
- Avoid sharp changes in the workload. Increase the workload gradually.
- Test different load increase patterns.
- Increase the quota assigned to your deployment. Move quota from another deployment, if necessary.

## Setting client-side timeout

Set the client-side timeout explicitly based on the following guidance.

Note

If not explicitly set, the client side timeout exists as per the library used, and might not be the same limits as above.

- Reasoning models (models that generate intermediate reasoning tokens before producing a summarized response): up to 29 minutes.
- Non-reasoning models:
    - For streaming, up to 60 seconds.
    - For non-streaming requests, up to 29 minutes.

29 minutes here doesn't mean all requests take 29 minutes but rather depending on context tokens, generated tokens, and cache hit rates, requests can take up to 29 minutes.

Set a timeout that's less than these values, tuned to your traffic patterns.

For reasoning models including streaming requests, all the reasoning tokens are first generated and then summarized before sending the first response token back to the user.

You can modify the [reasoning effort](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning) parameter to control the number of reasoning tokens generated in the process.

## Troubleshooting

| Symptom | Cause | Resolution |
| --- | --- | --- |
| HTTP 429 Too Many Requests | Token-per-minute or request-per-minute limit exceeded | Implement retry logic with exponential backoff. Use the `Retry-After` header value. |
| HTTP 431 Request Header Fields Too Large | More than 10 custom headers sent | Reduce custom headers to 10 or fewer. |
| Quota page shows 0 available | Subscription or regional quota fully allocated | Move unused quota from another deployment. To increase your limit, request a quota increase. |
| Model not available in region | Model isn't deployed or supported in the selected region | Check [model availability](concepts/models-sold-directly-by-azure.md) and choose an available region. |
