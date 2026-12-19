---
title: Azure OpenAI in Microsoft Foundry Models Quotas and Limits - Microsoft Foundry | Microsoft Learn
description: This article features detailed descriptions and best practices on the quotas and limits for Azure OpenAI.
canonicalUrl: https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits
updated_at: 2026-08-20T22:12:00.0000000Z
platformId: 30d951f7-9b26-2126-0c95-da15f0bb1105
---

# Azure OpenAI in Microsoft Foundry Models Quotas and Limits - Microsoft Foundry

This article contains a quick reference and a detailed description of the quotas and limits for Azure OpenAI.

## Scope of quota

Quotas and limits aren't enforced at the tenant level. Instead, the highest level of quota restrictions is scoped at the Azure subscription level.

## Subscription-level quota management

Important

Subscription-level quota management in Microsoft Foundry started after **May 7, 2026**.

Starting with Realtime Translate and Realtime Whisper, and soon all models, Foundry tracks quota for deployments at the subscription level rather than per resource or per region. This approach brings consistency and predictability to how quota is managed across deployments, since all resources and regions in a subscription share the same quota pool.

This change consolidates quota into shared pools:

- **Global Standard**: Deployments of the same model and version share one quota pool across all regions in a subscription. Standard and [Flex processing](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/flex-processing) requests use this pool.
- **Data Zone Standard**: Deployments of the same model and version share one quota pool per data zone (for example, US or EU).

To learn more about quota allocation at the subscription level, see [Microsoft Foundry Models quotas and limits](../foundry-models/quotas-limits.md).

## Quota tiers

Microsoft is introducing quota tiers to improve the Foundry Models experience and reduce friction as workloads scale. Quotas now increase automatically with usage, helping avoid rate limit errors while also creating a fairer environment for all users. Seven tiers are available: Free Tier and Tiers 1 through 6 - with Tier 6 offering the highest quotas. A customer's initial assigned tier is based on their current usage of that model and their current relationship with Microsoft, such as Enterprise Agreement (EA or MCA-E) status. 

### What's changing for me?

Quota-tier eligibility is evaluated at the Azure subscription level and can depend on usage, payment history, and the subscription’s Azure offer. Some models or deployment types have offer-specific quota limits. To request more quota, submit the quota request form. If the request is approved, the subscription’s current tier stays the same and the approved quota is added.

### How will a customer automatically move from one tier to another, for example what are the tier change criteria?

Automatic tier upgrades primarily depend on customer consumption trends across Foundry Models over time. If a customer's usage increases such that their current quota tier limits their ability to use Foundry Models, the system automatically upgrades the customer to the next higher tier. The system also considers a customer's relationship with Microsoft. Customers with Enterprise relationships (including EA and MCA-E) with Microsoft are assigned higher quota tiers. In addition, Microsoft also considers a customer's payment history to determine eligibility for automatic upgrades. 

### Can I opt out of auto upgrades?

Yes, you can opt out of auto upgrades to stay in your current tier regardless of changes in your consumption. Some customers use quota to manage their billing. Using quota to manage billing isn't the Azure best practice, but if your system is configured that way, you might not want to break it. To learn more about billing management and best practices, see [Cost Management](https://learn.microsoft.com/en-us/azure/foundry/concepts/manage-costs).

To opt out, you can set the following flag to `NoAutoUpgrade`:

```bash
curl -X PATCH \
  "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.CognitiveServices/quotaTiers/default?api-version=2025-10-01-preview" \
  -H "Authorization: Bearer <YOUR_ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "properties": {
      "tierUpgradePolicy": "NoAutoUpgrade"
    }
  }'
```

Note

The opt out feature is preview and may be subject to change/removal in the future.

### Can I request more quota?

Eligibility for a quota increase depends on your subscription's current quota tier and access to the requested model.

Subscriptions in the **Free tier (Tier 0)** aren't eligible for quota increases. Use the models and quota available at your current tier. For information about moving to a higher tier, see [tier upgrade criteria](quotas-limits.md#how-will-a-customer-automatically-move-from-one-tier-to-another-for-example-what-are-the-tier-change-criteria).

If your subscription is eligible, you can request more quota for supported models in the [Microsoft Foundry](https://ai.azure.com/?cid=learnDocs) portal. This experience is in public preview. The [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) apply.

In your project, select **Manage**, and then select **Quota**. Choose **Token per minute** (TPM) or **Provisioned throughput unit** (PTU), and then select **Request quota**.

If you can't submit a request in the portal, use the [quota request form](https://aka.ms/oai/stuquotarequest). Include a comment explaining that you couldn't submit the request in the portal.

Requests are subject to review and approval. An approved increase adds quota without changing your tier or bypassing model-access requirements.

### How does quota work for Cloud Solution Provider (CSP) subscriptions?

Customers with a partner-led Cloud Solution Provider (CSP) subscription can't request quota increases above the Tier 1 default limits, and they aren't eligible for automatic tier upgrades. If you're a CSP customer and need more quota, contact your CSP partner.

Only the CSP partner can request more quota for a customer's subscription. As the partner, you need an Azure role on the customer's subscription that lets you submit quota requests, such as Owner, Contributor, or Quota Request Operator. For details about how partners get access to customer subscriptions, see [Manage subscriptions and resources under the Azure plan](https://learn.microsoft.com/en-us/partner-center/customers/azure-plan-manage).

Submit the request in the [Microsoft Foundry](https://ai.azure.com/?cid=learnDocs) portal. If you can't submit it in the portal, use the [quota request form](https://aka.ms/oai/stuquotarequest) and state that you're the CSP partner requesting quota for your customer.

### Can free trial, student, or Visual Studio subscriptions request more quota?

The following subscription offers are limited to the Free tier (Tier 0). They aren't eligible for quota increases beyond the Tier 0 default limits, and they don't qualify for tier upgrades:

- Azure free account (free trial)
- Azure for Students and Azure for Students Starter
- Visual Studio subscriptions with monthly Azure credits (formerly MSDN)
- Azure Pass

To get more quota, switch to a pay-as-you-go subscription. To upgrade a free or student account, see [Upgrade your Azure free account or Azure for Students Starter account](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/upgrade-azure-subscription). For other offers, create a new pay-as-you-go subscription.

### How do I check my subscription's quota tier?

You can currently check you quota tier with the [control plane API](https://learn.microsoft.com/en-us/rest/api/microsoftfoundry/accountmanagement/quota-tiers/get?view=rest-microsoftfoundry-accountmanagement-2025-10-01-preview&amp;tabs=HTTP&amp;preserve-view=true):

# [Bash](#tab/bash)
```bash
curl -X GET \
  "https://management.azure.com/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.CognitiveServices/quotaTiers?api-version=2025-10-01-preview" \
  -H "Authorization: Bearer $(az account get-access-token --resource https://management.azure.com --query accessToken -o tsv)" \
  -H "Content-Type: application/json"
```

# [Python](#tab/python)
```python
import requests
import json
from azure.identity import DefaultAzureCredential

subscriptionId = "{YOUR-SUBSCRIPTION-ID}"
api_version = "2025-10-01-preview" 
base_url = "https://management.azure.com"

token_credential = DefaultAzureCredential()
token = token_credential.get_token('https://management.azure.com/.default')
headers = {
    'Authorization': 'Bearer ' + token.token,
    'Content-Type': 'application/json'
}

list_url = (
    f"{base_url}/subscriptions/{subscriptionId}"
    f"/providers/Microsoft.CognitiveServices/quotaTiers"
    f"?api-version={api_version}"
)

response = requests.get(list_url, headers=headers)
print(json.dumps(response.json(), indent=2))

```

# [Output](#tab/output)
```json
{
  "value": [
    {
      "properties": {
        "currentTierName": "Tier 1",
        "assignmentDate": "2025-10-18T05:09:05.6334222Z",
        "tierUpgradePolicy": "OnceUpgradeIsAvailable"
      },
      "id": "/subscriptions/aaaaa-bbbbb-ccccc-dddd-eeeeeee/providers/Microsoft.CognitiveServices/quotaTiers/default",
      "name": "default",
      "type": "Microsoft.CognitiveServices/quotaTiers"
    }
  ]
}
```

---

### Quota tier reference

For Global Standard deployments, all `gpt-chat-latest` versions use the same tier-level TPM limit shown in each tier. Versions `2026-05-05`, `2026-05-28`, and `2026-06-24`^1^ use 10 RPM per 1,000 TPM. Versions `2026-08-06` and `2026-10-07`^2^ use 1 RPM per 1,000 TPM, so the tables list the versions separately.

For `gpt-chat-latest` version `2026-10-07`^3^, Data Zone Standard deployments also use 1 RPM per 1,000 TPM. The tables list the Data Zone Standard limits separately.

# [Tier 1](#tab/tier1)
### Tier 1

| Model Name | Deployment Type | Requests Per Minute (RPM) | Tokens Per Minute (TPM) |
| --- | --- | --- | --- |
| codex-mini | GlobalStandard | 1,000 | 1,000,000 |
| computer-use-preview | GlobalStandard | 4,500 | 450,000 |
| gpt-4.1 | DataZoneStandard | 300 | 300,000 |
| gpt-4.1 | GlobalStandard | 1,000 | 1,000,000 |
| gpt-4.1-mini | DataZoneStandard | 2,000 | 2,000,000 |
| gpt-4.1-mini | GlobalStandard | 5,000 | 5,000,000 |
| gpt-4.1-mini | Standard | 6,000 | 6,000,000 |
| gpt-4.1-nano | DataZoneStandard | 2,000 | 2,000,000 |
| gpt-4.1-nano | GlobalStandard | 5,000 | 5,000,000 |
| gpt-4o | DataZoneStandard | 300 / 10s | 300,000 |
| gpt-4o-mini | DataZoneStandard | 10,000 | 1,000,000 |
| gpt-4o-mini | GlobalStandard | 20,000 | 2,000,000 |
| gpt-5 | DataZoneStandard | 1,000 | 100,000 |
| gpt-5 | GlobalStandard | 2,500 | 250,000 |
| gpt-5-chat | GlobalStandard | 1,000 | 1,000,000 |
| gpt-5-codex | GlobalStandard | 1,000 | 1,000,000 |
| gpt-5-mini | DataZoneStandard | 300 | 300,000 |
| gpt-5-mini | GlobalStandard | 1,000 | 1,000,000 |
| gpt-5-nano | DataZoneStandard | 2,000 | 2,000,000 |
| gpt-5-nano | GlobalStandard | 5,000 | 5,000,000 |
| gpt-5-pro | GlobalStandard | 1,600 | 160,000 |
| gpt-5.1 | DataZoneStandard | 1,000 | 100,000 |
| gpt-5.1 | GlobalStandard | 2,500 | 250,000 |
| gpt-5.1 | Standard | 3,000 | 300,000 |
| gpt-5.1-chat | GlobalStandard | 10,000 | 1,000,000 |
| gpt-5.1-codex | DataZoneStandard | 3,000 | 300,000 |
| gpt-5.1-codex | GlobalStandard | 1,000 | 1,000,000 |
| gpt-5.1-codex-max | GlobalStandard | 10,000 | 1,000,000 |
| gpt-5.1-codex-mini | GlobalStandard | 1,000 | 1,000,000 |
| gpt-5.2 | DataZoneStandard | 1,000 | 100,000 |
| gpt-5.2 | GlobalStandard | 2,500 | 250,000 |
| gpt-5.2-chat | GlobalStandard | 10,000 | 1,000,000 |
| gpt-5.3-chat | GlobalStandard | 1,000 | 1,000,000 |
| gpt-5.2-codex | GlobalStandard | 10,000 | 1,000,000 |
| gpt-5.3-codex | GlobalStandard | 10,000 | 1,000,000 |
| gpt-5.4 | DataZoneStandard | 100 | 100,000 |
| gpt-5.4 | GlobalStandard | 2,500 | 250,000 |
| gpt-5.4-pro | GlobalStandard | 160 | 160,000 |
| gpt-5.4-mini | GlobalStandard | 1,000 | 1,000,000 |
| gpt-5.4-nano | DataZoneStandard | 2,000 | 2,000,000 |
| gpt-5.4-nano | GlobalStandard | 5,000 | 5,000,000 |
| gpt-5.5 | DataZoneStandard | 333 | 333,000 |
| gpt-5.5 | GlobalStandard | 1,000 | 1,000,000 |
| gpt-5.6-luna | DataZoneStandard | 100 | 100,000 |
| gpt-5.6-luna | GlobalStandard | 250 | 250,000 |
| gpt-5.6-sol | DataZoneStandard | 100 | 100,000 |
| gpt-5.6-sol | GlobalStandard | 250 | 250,000 |
| gpt-5.6-terra | DataZoneStandard | 100 | 100,000 |
| gpt-5.6-terra | GlobalStandard | 250 | 250,000 |
| gpt-6-astra | DataZoneStandard | 100 | 100,000 |
| gpt-6-astra | GlobalStandard | 250 | 250,000 |
| gpt-6-luna | DataZoneStandard | 100 | 100,000 |
| gpt-6-luna | GlobalStandard | 250 | 250,000 |
| gpt-6-sol | DataZoneStandard | 100 | 100,000 |
| gpt-6-sol | GlobalStandard | 250 | 250,000 |
| gpt-6.1-sol | DataZoneStandard | 100 | 100,000 |
| gpt-6.1-sol | GlobalStandard | 250 | 250,000 |
| gpt-6.1-terra | DataZoneStandard | 100 | 100,000 |
| gpt-6.1-terra | GlobalStandard | 250 | 250,000 |
| gpt-6.2-astra | DataZoneStandard | 100 | 100,000 |
| gpt-6.2-astra | GlobalStandard | 250 | 250,000 |
| gpt-6.2-sol | DataZoneStandard | 100 | 100,000 |
| gpt-6.2-sol | GlobalStandard | 250 | 250,000 |
| gpt-6.3-astra | DataZoneStandard | 100 | 100,000 |
| gpt-6.3-astra | GlobalStandard | 250 | 250,000 |
| gpt-chat-latest^1^ | GlobalStandard | 10,000 | 1,000,000 |
| gpt-chat-latest^2^ | GlobalStandard | 1,000 | 1,000,000 |
| gpt-chat-latest^3^ | DataZoneStandard | 333 | 333,000 |
| gpt-audio | GlobalStandard | 30000 / 10s | 30,000,000 |
| gpt-image-1 | GlobalStandard | 9 | - |
| gpt-image-1-mini | GlobalStandard | 12 | - |
| gpt-image-1.5 | DataZoneStandard | 3 | - |
| gpt-image-1.5 | GlobalStandard | 9 | - |
| gpt-image-2 | DataZoneStandard | 2 | - |
| gpt-image-2 | GlobalStandard | 6 | - |
| gpt-image-2.5-flare | GlobalStandard | 2 | - |
| gpt-image-2.5-sunburst | GlobalStandard | 2 | - |
| gpt-realtime | GlobalStandard | 200 | 100,000 |
| model-router | DataZoneStandard | 300 | 300,000 |
| model-router | GlobalStandard | 1,000 | 1,000,000 |
| o1 | DataZoneStandard | 100 | 600,000 |
| o1 | GlobalStandard | 500 | 3,000,000 |
| o3 | DataZoneStandard | 300 | 300,000 |
| o3 | GlobalStandard | 1,000 | 1,000,000 |
| o3-deep-research | GlobalStandard | 3,000 | 3,000,000 |
| o3-mini | DataZoneStandard | 200 | 2,000,000 |
| o3-mini | GlobalStandard | 500 | 5,000,000 |
| o3-pro | GlobalStandard | 160 | 1,600,000 |
| o4-mini | DataZoneStandard | 300 / 10s | 300,000 |
| o4-mini | GlobalStandard | 1,000 | 1,000,000 |
| text-embedding-3-large | DataZoneStandard | 1,000 | 1,000,000 |
| text-embedding-3-large | GlobalStandard | 1000 / 10s | 1,000,000 |
| text-embedding-3-small | DataZoneStandard | 1,000 | 1,000,000 |
| text-embedding-3-small | GlobalStandard | 1000 / 10s | 1,000,000 |

# [Tier 2](#tab/tier2)
### Tier 2

| Model Name | Deployment Type | Requests Per Minute (RPM) | Tokens Per Minute (TPM) |
| --- | --- | --- | --- |
| codex-mini | GlobalStandard | 2,000 | 2,000,000 |
| computer-use-preview | GlobalStandard | 20,000 | 2,000,000 |
| gpt-4.1 | DataZoneStandard | 1,000 | 1,000,000 |
| gpt-4.1 | GlobalStandard | 3,000 | 3,000,000 |
| gpt-4.1-mini | DataZoneStandard | 6,000 | 6,000,000 |
| gpt-4.1-mini | GlobalStandard | 16,000 | 16,000,000 |
| gpt-4.1-mini | Standard | 12,000 | 12,000,000 |
| gpt-4.1-nano | DataZoneStandard | 6,000 | 6,000,000 |
| gpt-4.1-nano | GlobalStandard | 16,000 | 16,000,000 |
| gpt-4o | DataZoneStandard | 1000 / 10s | 1,000,000 |
| gpt-4o-mini | DataZoneStandard | 30,000 | 3,000,000 |
| gpt-4o-mini | GlobalStandard | 90,000 | 9,000,000 |
| gpt-5 | DataZoneStandard | 3,330 | 333,000 |
| gpt-5 | GlobalStandard | 10,000 | 1,000,000 |
| gpt-5-chat | GlobalStandard | 2,000 | 2,000,000 |
| gpt-5-codex | GlobalStandard | 2,000 | 2,000,000 |
| gpt-5-mini | DataZoneStandard | 670 | 670,000 |
| gpt-5-mini | GlobalStandard | 2,000 | 2,000,000 |
| gpt-5-nano | DataZoneStandard | 6,000 | 6,000,000 |
| gpt-5-nano | GlobalStandard | 16,000 | 16,000,000 |
| gpt-5-pro | GlobalStandard | 3,500 | 350,000 |
| gpt-5.1 | DataZoneStandard | 3,330 | 333,000 |
| gpt-5.1 | GlobalStandard | 10,000 | 1,000,000 |
| gpt-5.1 | Standard | 6,700 | 670,000 |
| gpt-5.1-chat | GlobalStandard | 20,000 | 2,000,000 |
| gpt-5.1-codex | DataZoneStandard | 6,700 | 670,000 |
| gpt-5.1-codex | GlobalStandard | 2,000 | 2,000,000 |
| gpt-5.1-codex-max | GlobalStandard | 20,000 | 2,000,000 |
| gpt-5.1-codex-mini | GlobalStandard | 2,000 | 2,000,000 |
| gpt-5.2 | DataZoneStandard | 3,330 | 333,000 |
| gpt-5.2 | GlobalStandard | 10,000 | 1,000,000 |
| gpt-5.2-chat | GlobalStandard | 20,000 | 2,000,000 |
| gpt-5.3-chat | GlobalStandard | 2,000 | 2,000,000 |
| gpt-5.2-codex | GlobalStandard | 20,000 | 2,000,000 |
| gpt-5.3-codex | GlobalStandard | 20,000 | 2,000,000 |
| gpt-5.4 | DataZoneStandard | 333 | 333,000 |
| gpt-5.4 | GlobalStandard | 10,000 | 1,000,000 |
| gpt-5.4-pro | GlobalStandard | 350 | 350,000 |
| gpt-5.4-mini | GlobalStandard | 2,000 | 2,000,000 |
| gpt-5.4-nano | DataZoneStandard | 6,000 | 6,000,000 |
| gpt-5.4-nano | GlobalStandard | 16,000 | 16,000,000 |
| gpt-5.5 | DataZoneStandard | 667 | 667,000 |
| gpt-5.5 | GlobalStandard | 2,000 | 2,000,000 |
| gpt-5.6-luna | DataZoneStandard | 333 | 333,000 |
| gpt-5.6-luna | GlobalStandard | 1,000 | 1,000,000 |
| gpt-5.6-sol | DataZoneStandard | 333 | 333,000 |
| gpt-5.6-sol | GlobalStandard | 1,000 | 1,000,000 |
| gpt-5.6-terra | DataZoneStandard | 333 | 333,000 |
| gpt-5.6-terra | GlobalStandard | 1,000 | 1,000,000 |
| gpt-6-astra | DataZoneStandard | 333 | 333,000 |
| gpt-6-astra | GlobalStandard | 1,000 | 1,000,000 |
| gpt-6-luna | DataZoneStandard | 333 | 333,000 |
| gpt-6-luna | GlobalStandard | 1,000 | 1,000,000 |
| gpt-6-sol | DataZoneStandard | 333 | 333,000 |
| gpt-6-sol | GlobalStandard | 1,000 | 1,000,000 |
| gpt-6.1-sol | DataZoneStandard | 333 | 333,000 |
| gpt-6.1-sol | GlobalStandard | 1,000 | 1,000,000 |
| gpt-6.1-terra | DataZoneStandard | 333 | 333,000 |
| gpt-6.1-terra | GlobalStandard | 1,000 | 1,000,000 |
| gpt-6.2-astra | DataZoneStandard | 333 | 333,000 |
| gpt-6.2-astra | GlobalStandard | 1,000 | 1,000,000 |
| gpt-6.2-sol | DataZoneStandard | 333 | 333,000 |
| gpt-6.2-sol | GlobalStandard | 1,000 | 1,000,000 |
| gpt-6.3-astra | DataZoneStandard | 333 | 333,000 |
| gpt-6.3-astra | GlobalStandard | 1,000 | 1,000,000 |
| gpt-chat-latest^1^ | GlobalStandard | 20,000 | 2,000,000 |
| gpt-chat-latest^2^ | GlobalStandard | 2,000 | 2,000,000 |
| gpt-chat-latest^3^ | DataZoneStandard | 667 | 667,000 |
| gpt-audio | GlobalStandard | 30000 / 10s | 30,000,000 |
| gpt-image-1 | GlobalStandard | 18 | - |
| gpt-image-1-mini | GlobalStandard | 27 | - |
| gpt-image-1.5 | DataZoneStandard | 5 | - |
| gpt-image-1.5 | GlobalStandard | 15 | - |
| gpt-image-2 | DataZoneStandard | 4 | - |
| gpt-image-2 | GlobalStandard | 12 | - |
| gpt-image-2.5-flare | GlobalStandard | 4 | - |
| gpt-image-2.5-sunburst | GlobalStandard | 4 | - |
| gpt-realtime | GlobalStandard | 200 | 100,000 |
| model-router | DataZoneStandard | 670 | 670,000 |
| model-router | GlobalStandard | 2,000 | 2,000,000 |
| o1 | DataZoneStandard | 225 | 1,350,000 |
| o1 | GlobalStandard | 1,000 | 6,000,000 |
| o3 | DataZoneStandard | 670 | 670,000 |
| o3 | GlobalStandard | 2,000 | 2,000,000 |
| o3-deep-research | GlobalStandard | 7,000 | 7,000,000 |
| o3-mini | DataZoneStandard | 350 | 3,500,000 |
| o3-mini | GlobalStandard | 1,000 | 10,000,000 |
| o3-pro | GlobalStandard | 350 | 3,500,000 |
| o4-mini | DataZoneStandard | 670 / 10s | 670,000 |
| o4-mini | GlobalStandard | 2,000 | 2,000,000 |
| text-embedding-3-large | DataZoneStandard | 2,000 | 2,000,000 |
| text-embedding-3-large | GlobalStandard | 2000 / 10s | 2,000,000 |
| text-embedding-3-small | DataZoneStandard | 2,000 | 2,000,000 |
| text-embedding-3-small | GlobalStandard | 2000 / 10s | 2,000,000 |

# [Tier 3](#tab/tier3)
### Tier 3

| Model Name | Deployment Type | Requests Per Minute (RPM) | Tokens Per Minute (TPM) |
| --- | --- | --- | --- |
| codex-mini | GlobalStandard | 4,000 | 4,000,000 |
| computer-use-preview | GlobalStandard | 70,000 | 7,000,000 |
| gpt-4.1 | DataZoneStandard | 3,000 | 3,000,000 |
| gpt-4.1 | GlobalStandard | 9,000 | 9,000,000 |
| gpt-4.1-mini | DataZoneStandard | 16,000 | 16,000,000 |
| gpt-4.1-mini | GlobalStandard | 46,000 | 46,000,000 |
| gpt-4.1-mini | Standard | 30,000 | 30,000,000 |
| gpt-4.1-nano | DataZoneStandard | 16,000 | 16,000,000 |
| gpt-4.1-nano | GlobalStandard | 46,000 | 46,000,000 |
| gpt-4o | DataZoneStandard | 3000 / 10s | 3,000,000 |
| gpt-4o-mini | DataZoneStandard | 70,000 | 7,000,000 |
| gpt-4o-mini | GlobalStandard | 330,000 | 33,000,000 |
| gpt-5 | DataZoneStandard | 11,000 | 1,100,000 |
| gpt-5 | GlobalStandard | 25,000 | 2,500,000 |
| gpt-5-chat | GlobalStandard | 3,000 | 3,000,000 |
| gpt-5-codex | GlobalStandard | 4,000 | 4,000,000 |
| gpt-5-mini | DataZoneStandard | 1,000 | 1,000,000 |
| gpt-5-mini | GlobalStandard | 4,000 | 4,000,000 |
| gpt-5-nano | DataZoneStandard | 16,000 | 16,000,000 |
| gpt-5-nano | GlobalStandard | 46,000 | 46,000,000 |
| gpt-5-pro | GlobalStandard | 7,000 | 700,000 |
| gpt-5.1 | DataZoneStandard | 11,000 | 1,100,000 |
| gpt-5.1 | GlobalStandard | 25,000 | 2,500,000 |
| gpt-5.1 | Standard | 10,000 | 1,000,000 |
| gpt-5.1-chat | GlobalStandard | 30,000 | 3,000,000 |
| gpt-5.1-codex | DataZoneStandard | 10,000 | 1,000,000 |
| gpt-5.1-codex | GlobalStandard | 4,000 | 4,000,000 |
| gpt-5.1-codex-max | GlobalStandard | 40,000 | 4,000,000 |
| gpt-5.1-codex-mini | GlobalStandard | 4,000 | 4,000,000 |
| gpt-5.2 | DataZoneStandard | 11,000 | 1,100,000 |
| gpt-5.2 | GlobalStandard | 25,000 | 2,500,000 |
| gpt-5.2-chat | GlobalStandard | 30,000 | 3,000,000 |
| gpt-5.3-chat | GlobalStandard | 3,000 | 3,000,000 |
| gpt-5.2-codex | GlobalStandard | 40,000 | 4,000,000 |
| gpt-5.3-codex | GlobalStandard | 40,000 | 4,000,000 |
| gpt-5.4 | DataZoneStandard | 1,000 | 1,000,000 |
| gpt-5.4 | GlobalStandard | 25,000 | 2,500,000 |
| gpt-5.4-pro | GlobalStandard | 700 | 700,000 |
| gpt-5.4-mini | GlobalStandard | 4,000 | 4,000,000 |
| gpt-5.4-nano | DataZoneStandard | 16,000 | 16,000,000 |
| gpt-5.4-nano | GlobalStandard | 46,000 | 46,000,000 |
| gpt-5.5 | DataZoneStandard | 1,333 | 1,333,000 |
| gpt-5.5 | GlobalStandard | 4,000 | 4,000,000 |
| gpt-5.6-luna | DataZoneStandard | 1,100 | 1,100,000 |
| gpt-5.6-luna | GlobalStandard | 2,500 | 2,500,000 |
| gpt-5.6-sol | DataZoneStandard | 1,100 | 1,100,000 |
| gpt-5.6-sol | GlobalStandard | 2,500 | 2,500,000 |
| gpt-5.6-terra | DataZoneStandard | 1,100 | 1,100,000 |
| gpt-5.6-terra | GlobalStandard | 2,500 | 2,500,000 |
| gpt-6-astra | DataZoneStandard | 1,100 | 1,100,000 |
| gpt-6-astra | GlobalStandard | 2,500 | 2,500,000 |
| gpt-6-luna | DataZoneStandard | 1,100 | 1,100,000 |
| gpt-6-luna | GlobalStandard | 2,500 | 2,500,000 |
| gpt-6-sol | DataZoneStandard | 1,100 | 1,100,000 |
| gpt-6-sol | GlobalStandard | 2,500 | 2,500,000 |
| gpt-6.1-sol | DataZoneStandard | 1,100 | 1,100,000 |
| gpt-6.1-sol | GlobalStandard | 2,500 | 2,500,000 |
| gpt-6.1-terra | DataZoneStandard | 1,100 | 1,100,000 |
| gpt-6.1-terra | GlobalStandard | 2,500 | 2,500,000 |
| gpt-6.2-astra | DataZoneStandard | 1,100 | 1,100,000 |
| gpt-6.2-astra | GlobalStandard | 2,500 | 2,500,000 |
| gpt-6.2-sol | DataZoneStandard | 1,100 | 1,100,000 |
| gpt-6.2-sol | GlobalStandard | 2,500 | 2,500,000 |
| gpt-6.3-astra | DataZoneStandard | 1,100 | 1,100,000 |
| gpt-6.3-astra | GlobalStandard | 2,500 | 2,500,000 |
| gpt-chat-latest^1^ | GlobalStandard | 30,000 | 3,000,000 |
| gpt-chat-latest^2^ | GlobalStandard | 3,000 | 3,000,000 |
| gpt-chat-latest^3^ | DataZoneStandard | 1,000 | 1,000,000 |
| gpt-audio | GlobalStandard | 30000 / 10s | 30,000,000 |
| gpt-image-1 | GlobalStandard | 30 | - |
| gpt-image-1-mini | GlobalStandard | 54 | - |
| gpt-image-1.5 | DataZoneStandard | 10 | - |
| gpt-image-1.5 | GlobalStandard | 30 | - |
| gpt-image-2 | DataZoneStandard | 6 | - |
| gpt-image-2 | GlobalStandard | 18 | - |
| gpt-image-2.5-flare | GlobalStandard | 6 | - |
| gpt-image-2.5-sunburst | GlobalStandard | 6 | - |
| gpt-realtime | GlobalStandard | 200 | 100,000 |
| model-router | DataZoneStandard | 1,000 | 1,000,000 |
| model-router | GlobalStandard | 4,000 | 4,000,000 |
| o1 | DataZoneStandard | 450 | 2,700,000 |
| o1 | GlobalStandard | 2,000 | 12,000,000 |
| o3 | DataZoneStandard | 1,000 | 1,000,000 |
| o3 | GlobalStandard | 4,000 | 4,000,000 |
| o3-deep-research | GlobalStandard | 13,000 | 13,000,000 |
| o3-mini | DataZoneStandard | 900 | 9,000,000 |
| o3-mini | GlobalStandard | 2,000 | 20,000,000 |
| o3-pro | GlobalStandard | 715 | 7,150,000 |
| o4-mini | DataZoneStandard | 1000 / 10s | 1,000,000 |
| o4-mini | GlobalStandard | 4,000 | 4,000,000 |
| text-embedding-3-large | DataZoneStandard | 4,000 | 4,000,000 |
| text-embedding-3-large | GlobalStandard | 4000 / 10s | 4,000,000 |
| text-embedding-3-small | DataZoneStandard | 4,000 | 4,000,000 |
| text-embedding-3-small | GlobalStandard | 4000 / 10s | 4,000,000 |

# [Tier 4](#tab/tier4)
### Tier 4

| Model Name | Deployment Type | Requests Per Minute (RPM) | Tokens Per Minute (TPM) |
| --- | --- | --- | --- |
| codex-mini | GlobalStandard | 7,000 | 7,000,000 |
| computer-use-preview | GlobalStandard | 160,000 | 16,000,000 |
| gpt-4.1 | DataZoneStandard | 6,000 | 6,000,000 |
| gpt-4.1 | GlobalStandard | 18,000 | 18,000,000 |
| gpt-4.1-mini | DataZoneStandard | 31,000 | 31,000,000 |
| gpt-4.1-mini | GlobalStandard | 90,000 | 90,000,000 |
| gpt-4.1-mini | Standard | 75,000 | 75,000,000 |
| gpt-4.1-nano | DataZoneStandard | 31,000 | 31,000,000 |
| gpt-4.1-nano | GlobalStandard | 90,000 | 90,000,000 |
| gpt-4o | DataZoneStandard | 6000 / 10s | 6,000,000 |
| gpt-4o-mini | DataZoneStandard | 130,000 | 13,000,000 |
| gpt-4o-mini | GlobalStandard | 780,000 | 78,000,000 |
| gpt-5 | DataZoneStandard | 60,000 | 6,000,000 |
| gpt-5 | GlobalStandard | 180,000 | 18,000,000 |
| gpt-5-chat | GlobalStandard | 4,000 | 4,000,000 |
| gpt-5-codex | GlobalStandard | 7,000 | 7,000,000 |
| gpt-5-mini | DataZoneStandard | 2,000 | 2,000,000 |
| gpt-5-mini | GlobalStandard | 7,000 | 7,000,000 |
| gpt-5-nano | DataZoneStandard | 31,000 | 31,000,000 |
| gpt-5-nano | GlobalStandard | 90,000 | 90,000,000 |
| gpt-5-pro | GlobalStandard | 11,500 | 1,150,000 |
| gpt-5.1 | DataZoneStandard | 20,000 | 2,000,000 |
| gpt-5.1 | GlobalStandard | 70,000 | 7,000,000 |
| gpt-5.1 | Standard | 20,000 | 2,000,000 |
| gpt-5.1-chat | GlobalStandard | 40,000 | 4,000,000 |
| gpt-5.1-codex | DataZoneStandard | 20,000 | 2,000,000 |
| gpt-5.1-codex | GlobalStandard | 7,000 | 7,000,000 |
| gpt-5.1-codex-max | GlobalStandard | 70,000 | 7,000,000 |
| gpt-5.1-codex-mini | GlobalStandard | 7,000 | 7,000,000 |
| gpt-5.2 | DataZoneStandard | 20,000 | 2,000,000 |
| gpt-5.2 | GlobalStandard | 70,000 | 7,000,000 |
| gpt-5.2-chat | GlobalStandard | 40,000 | 4,000,000 |
| gpt-5.3-chat | GlobalStandard | 4,000 | 4,000,000 |
| gpt-5.2-codex | GlobalStandard | 70,000 | 7,000,000 |
| gpt-5.3-codex | GlobalStandard | 70,000 | 7,000,000 |
| gpt-5.4 | DataZoneStandard | 2,000 | 2,000,000 |
| gpt-5.4 | GlobalStandard | 70,000 | 7,000,000 |
| gpt-5.4-pro | GlobalStandard | 1,150 | 1,150,000 |
| gpt-5.4-mini | GlobalStandard | 7,000 | 7,000,000 |
| gpt-5.4-nano | DataZoneStandard | 31,000 | 31,000,000 |
| gpt-5.4-nano | GlobalStandard | 90,000 | 90,000,000 |
| gpt-5.5 | DataZoneStandard | 2,333 | 2,333,000 |
| gpt-5.5 | GlobalStandard | 7,000 | 7,000,000 |
| gpt-5.6-luna | DataZoneStandard | 2,333 | 2,333,000 |
| gpt-5.6-luna | GlobalStandard | 7,000 | 7,000,000 |
| gpt-5.6-sol | DataZoneStandard | 2,333 | 2,333,000 |
| gpt-5.6-sol | GlobalStandard | 7,000 | 7,000,000 |
| gpt-5.6-terra | DataZoneStandard | 2,333 | 2,333,000 |
| gpt-5.6-terra | GlobalStandard | 7,000 | 7,000,000 |
| gpt-6-astra | DataZoneStandard | 2,333 | 2,333,000 |
| gpt-6-astra | GlobalStandard | 7,000 | 7,000,000 |
| gpt-6-luna | DataZoneStandard | 2,333 | 2,333,000 |
| gpt-6-luna | GlobalStandard | 7,000 | 7,000,000 |
| gpt-6-sol | DataZoneStandard | 2,333 | 2,333,000 |
| gpt-6-sol | GlobalStandard | 7,000 | 7,000,000 |
| gpt-6.1-sol | DataZoneStandard | 2,333 | 2,333,000 |
| gpt-6.1-sol | GlobalStandard | 7,000 | 7,000,000 |
| gpt-6.1-terra | DataZoneStandard | 2,333 | 2,333,000 |
| gpt-6.1-terra | GlobalStandard | 7,000 | 7,000,000 |
| gpt-6.2-astra | DataZoneStandard | 2,333 | 2,333,000 |
| gpt-6.2-astra | GlobalStandard | 7,000 | 7,000,000 |
| gpt-6.2-sol | DataZoneStandard | 2,333 | 2,333,000 |
| gpt-6.2-sol | GlobalStandard | 7,000 | 7,000,000 |
| gpt-6.3-astra | DataZoneStandard | 2,333 | 2,333,000 |
| gpt-6.3-astra | GlobalStandard | 7,000 | 7,000,000 |
| gpt-chat-latest^1^ | GlobalStandard | 40,000 | 4,000,000 |
| gpt-chat-latest^2^ | GlobalStandard | 4,000 | 4,000,000 |
| gpt-chat-latest^3^ | DataZoneStandard | 1,333 | 1,333,000 |
| gpt-audio | GlobalStandard | 30000 / 10s | 30,000,000 |
| gpt-image-1 | GlobalStandard | 45 | - |
| gpt-image-1-mini | GlobalStandard | 84 | - |
| gpt-image-1.5 | DataZoneStandard | 15 | - |
| gpt-image-1.5 | GlobalStandard | 45 | - |
| gpt-image-2 | DataZoneStandard | 8 | - |
| gpt-image-2 | GlobalStandard | 24 | - |
| gpt-image-2.5-flare | GlobalStandard | 8 | - |
| gpt-image-2.5-sunburst | GlobalStandard | 8 | - |
| gpt-realtime | GlobalStandard | 200 | 100,000 |
| model-router | DataZoneStandard | 2,000 | 2,000,000 |
| model-router | GlobalStandard | 7,000 | 7,000,000 |
| o1 | DataZoneStandard | 700 | 4,200,000 |
| o1 | GlobalStandard | 4,000 | 24,000,000 |
| o3 | DataZoneStandard | 2,000 | 2,000,000 |
| o3 | GlobalStandard | 7,000 | 7,000,000 |
| o3-deep-research | GlobalStandard | 21,000 | 21,000,000 |
| o3-mini | DataZoneStandard | 1,000 | 10,000,000 |
| o3-mini | GlobalStandard | 4,000 | 40,000,000 |
| o3-pro | GlobalStandard | 1,150 | 11,500,000 |
| o4-mini | DataZoneStandard | 2000 / 10s | 2,000,000 |
| o4-mini | GlobalStandard | 7,000 | 7,000,000 |
| text-embedding-3-large | DataZoneStandard | 7,000 | 7,000,000 |
| text-embedding-3-large | GlobalStandard | 7000 / 10s | 7,000,000 |
| text-embedding-3-small | DataZoneStandard | 7,000 | 7,000,000 |
| text-embedding-3-small | GlobalStandard | 7000 / 10s | 7,000,000 |

# [Tier 5](#tab/tier5)
### Tier 5

| Model Name | Deployment Type | Requests Per Minute (RPM) | Tokens Per Minute (TPM) |
| --- | --- | --- | --- |
| codex-mini | GlobalStandard | 10,000 | 10,000,000 |
| computer-use-preview | GlobalStandard | 300,000 | 30,000,000 |
| gpt-4.1 | DataZoneStandard | 10,000 | 10,000,000 |
| gpt-4.1 | GlobalStandard | 30,000 | 30,000,000 |
| gpt-4.1-mini | DataZoneStandard | 50,000 | 50,000,000 |
| gpt-4.1-mini | GlobalStandard | 150,000 | 150,000,000 |
| gpt-4.1-mini | Standard | 150,000 | 150,000,000 |
| gpt-4.1-nano | DataZoneStandard | 50,000 | 50,000,000 |
| gpt-4.1-nano | GlobalStandard | 150,000 | 150,000,000 |
| gpt-4o | DataZoneStandard | 10000 / 10s | 10,000,000 |
| gpt-4o-mini | DataZoneStandard | 200,000 | 20,000,000 |
| gpt-4o-mini | GlobalStandard | 1,500,000 | 150,000,000 |
| gpt-5 | DataZoneStandard | 100,000 | 10,000,000 |
| gpt-5 | GlobalStandard | 300,000 | 30,000,000 |
| gpt-5-chat | GlobalStandard | 5,000 | 5,000,000 |
| gpt-5-codex | GlobalStandard | 10,000 | 10,000,000 |
| gpt-5-mini | DataZoneStandard | 3,000 | 3,000,000 |
| gpt-5-mini | GlobalStandard | 10,000 | 10,000,000 |
| gpt-5-nano | DataZoneStandard | 50,000 | 50,000,000 |
| gpt-5-nano | GlobalStandard | 150,000 | 150,000,000 |
| gpt-5-pro | GlobalStandard | 16,000 | 1,600,000 |
| gpt-5.1 | DataZoneStandard | 30,000 | 3,000,000 |
| gpt-5.1 | GlobalStandard | 100,000 | 10,000,000 |
| gpt-5.1 | Standard | 30,000 | 3,000,000 |
| gpt-5.1-chat | GlobalStandard | 50,000 | 5,000,000 |
| gpt-5.1-codex | DataZoneStandard | 30,000 | 3,000,000 |
| gpt-5.1-codex | GlobalStandard | 10,000 | 10,000,000 |
| gpt-5.1-codex-max | GlobalStandard | 100,000 | 10,000,000 |
| gpt-5.1-codex-mini | GlobalStandard | 10,000 | 10,000,000 |
| gpt-5.2 | DataZoneStandard | 30,000 | 3,000,000 |
| gpt-5.2 | GlobalStandard | 100,000 | 10,000,000 |
| gpt-5.2-chat | GlobalStandard | 50,000 | 5,000,000 |
| gpt-5.3-chat | GlobalStandard | 5,000 | 5,000,000 |
| gpt-5.2-codex | GlobalStandard | 100,000 | 10,000,000 |
| gpt-5.3-codex | GlobalStandard | 100,000 | 10,000,000 |
| gpt-5.4 | DataZoneStandard | 3,000 | 3,000,000 |
| gpt-5.4 | GlobalStandard | 100,000 | 10,000,000 |
| gpt-5.4-pro | GlobalStandard | 1,600 | 1,600,000 |
| gpt-5.4-mini | GlobalStandard | 10,000 | 10,000,000 |
| gpt-5.4-nano | DataZoneStandard | 50,000 | 50,000,000 |
| gpt-5.4-nano | GlobalStandard | 150,000 | 150,000,000 |
| gpt-5.5 | DataZoneStandard | 3,000 | 3,000,000 |
| gpt-5.5 | GlobalStandard | 10,000 | 10,000,000 |
| gpt-5.6-luna | DataZoneStandard | 3,333 | 3,333,000 |
| gpt-5.6-luna | GlobalStandard | 10,000 | 10,000,000 |
| gpt-5.6-sol | DataZoneStandard | 3,333 | 3,333,000 |
| gpt-5.6-sol | GlobalStandard | 10,000 | 10,000,000 |
| gpt-5.6-terra | DataZoneStandard | 3,333 | 3,333,000 |
| gpt-5.6-terra | GlobalStandard | 10,000 | 10,000,000 |
| gpt-6-astra | DataZoneStandard | 3,333 | 3,333,000 |
| gpt-6-astra | GlobalStandard | 10,000 | 10,000,000 |
| gpt-6-luna | DataZoneStandard | 3,333 | 3,333,000 |
| gpt-6-luna | GlobalStandard | 10,000 | 10,000,000 |
| gpt-6-sol | DataZoneStandard | 3,333 | 3,333,000 |
| gpt-6-sol | GlobalStandard | 10,000 | 10,000,000 |
| gpt-6.1-sol | DataZoneStandard | 3,333 | 3,333,000 |
| gpt-6.1-sol | GlobalStandard | 10,000 | 10,000,000 |
| gpt-6.1-terra | DataZoneStandard | 3,333 | 3,333,000 |
| gpt-6.1-terra | GlobalStandard | 10,000 | 10,000,000 |
| gpt-6.2-astra | DataZoneStandard | 3,333 | 3,333,000 |
| gpt-6.2-astra | GlobalStandard | 10,000 | 10,000,000 |
| gpt-6.2-sol | DataZoneStandard | 3,333 | 3,333,000 |
| gpt-6.2-sol | GlobalStandard | 10,000 | 10,000,000 |
| gpt-6.3-astra | DataZoneStandard | 3,333 | 3,333,000 |
| gpt-6.3-astra | GlobalStandard | 10,000 | 10,000,000 |
| gpt-chat-latest^1^ | GlobalStandard | 50,000 | 5,000,000 |
| gpt-chat-latest^2^ | GlobalStandard | 5,000 | 5,000,000 |
| gpt-chat-latest^3^ | DataZoneStandard | 1,667 | 1,667,000 |
| gpt-audio | GlobalStandard | 30000 / 10s | 30,000,000 |
| gpt-image-1 | GlobalStandard | 60 | - |
| gpt-image-1-mini | GlobalStandard | 120 | - |
| gpt-image-1.5 | DataZoneStandard | 20 | - |
| gpt-image-1.5 | GlobalStandard | 60 | - |
| gpt-image-2 | DataZoneStandard | 10 | - |
| gpt-image-2 | GlobalStandard | 30 | - |
| gpt-image-2.5-flare | GlobalStandard | 10 | - |
| gpt-image-2.5-sunburst | GlobalStandard | 10 | - |
| gpt-realtime | GlobalStandard | 200 | 100,000 |
| model-router | DataZoneStandard | 3,000 | 3,000,000 |
| model-router | GlobalStandard | 10,000 | 10,000,000 |
| o1 | DataZoneStandard | 1,000 | 6,000,000 |
| o1 | GlobalStandard | 5,000 | 30,000,000 |
| o3 | DataZoneStandard | 3,000 | 3,000,000 |
| o3 | GlobalStandard | 10,000 | 10,000,000 |
| o3-deep-research | GlobalStandard | 30,000 | 30,000,000 |
| o3-mini | DataZoneStandard | 2,000 | 20,000,000 |
| o3-mini | GlobalStandard | 5,000 | 50,000,000 |
| o3-pro | GlobalStandard | 1,600 | 16,000,000 |
| o4-mini | DataZoneStandard | 3000 / 10s | 3,000,000 |
| o4-mini | GlobalStandard | 10,000 | 10,000,000 |
| text-embedding-3-large | DataZoneStandard | 10,000 | 10,000,000 |
| text-embedding-3-large | GlobalStandard | 10000 / 10s | 10,000,000 |
| text-embedding-3-small | DataZoneStandard | 10,000 | 10,000,000 |
| text-embedding-3-small | GlobalStandard | 10000 / 10s | 10,000,000 |

# [Tier 6](#tab/tier6)
### Tier 6

| Model Name | Deployment Type | Requests Per Minute (RPM) | Tokens Per Minute (TPM) |
| --- | --- | --- | --- |
| codex-mini | GlobalStandard | 15,000 | 15,000,000 |
| computer-use-preview | GlobalStandard | 450,000 | 45,000,000 |
| gpt-4.1 | DataZoneStandard | 15,000 | 15,000,000 |
| gpt-4.1 | GlobalStandard | 45,000 | 45,000,000 |
| gpt-4.1-mini | DataZoneStandard | 75,000 | 75,000,000 |
| gpt-4.1-mini | GlobalStandard | 225,000 | 225,000,000 |
| gpt-4.1-mini | Standard | 225,000 | 225,000,000 |
| gpt-4.1-nano | DataZoneStandard | 75,000 | 75,000,000 |
| gpt-4.1-nano | GlobalStandard | 225,000 | 225,000,000 |
| gpt-4o | DataZoneStandard | 15000 / 10s | 15,000,000 |
| gpt-4o-mini | DataZoneStandard | 300,000 | 30,000,000 |
| gpt-4o-mini | GlobalStandard | 2,250,000 | 225,000,000 |
| gpt-5 | DataZoneStandard | 150,000 | 15,000,000 |
| gpt-5 | GlobalStandard | 450,000 | 45,000,000 |
| gpt-5-chat | GlobalStandard | 8,000 | 8,000,000 |
| gpt-5-codex | GlobalStandard | 15,000 | 15,000,000 |
| gpt-5-mini | DataZoneStandard | 4,000 | 4,000,000 |
| gpt-5-mini | GlobalStandard | 15,000 | 15,000,000 |
| gpt-5-nano | DataZoneStandard | 75,000 | 75,000,000 |
| gpt-5-nano | GlobalStandard | 225,000 | 225,000,000 |
| gpt-5-pro | GlobalStandard | 24,000 | 2,400,000 |
| gpt-5.1 | DataZoneStandard | 40,000 | 4,000,000 |
| gpt-5.1 | GlobalStandard | 150,000 | 15,000,000 |
| gpt-5.1 | Standard | 40,000 | 4,000,000 |
| gpt-5.1-chat | GlobalStandard | 80,000 | 8,000,000 |
| gpt-5.1-codex | DataZoneStandard | 40,000 | 4,000,000 |
| gpt-5.1-codex | GlobalStandard | 15,000 | 15,000,000 |
| gpt-5.1-codex-max | GlobalStandard | 150,000 | 15,000,000 |
| gpt-5.1-codex-mini | GlobalStandard | 15,000 | 15,000,000 |
| gpt-5.2 | DataZoneStandard | 40,000 | 4,000,000 |
| gpt-5.2 | GlobalStandard | 150,000 | 15,000,000 |
| gpt-5.2-chat | GlobalStandard | 80,000 | 8,000,000 |
| gpt-5.3-chat | GlobalStandard | 8,000 | 8,000,000 |
| gpt-5.2-codex | GlobalStandard | 150,000 | 15,000,000 |
| gpt-5.3-codex | GlobalStandard | 150,000 | 15,000,000 |
| gpt-5.4 | DataZoneStandard | 4,000 | 4,000,000 |
| gpt-5.4 | GlobalStandard | 150,000 | 15,000,000 |
| gpt-5.4-pro | GlobalStandard | 2,400 | 2,400,000 |
| gpt-5.4-mini | GlobalStandard | 15,000 | 15,000,000 |
| gpt-5.4-nano | DataZoneStandard | 75,000 | 75,000,000 |
| gpt-5.4-nano | GlobalStandard | 225,000 | 225,000,000 |
| gpt-5.5 | DataZoneStandard | 5,000 | 5,000,000 |
| gpt-5.5 | GlobalStandard | 15,000 | 15,000,000 |
| gpt-5.6-luna | DataZoneStandard | 5,000 | 5,000,000 |
| gpt-5.6-luna | GlobalStandard | 15,000 | 15,000,000 |
| gpt-5.6-sol | DataZoneStandard | 5,000 | 5,000,000 |
| gpt-5.6-sol | GlobalStandard | 15,000 | 15,000,000 |
| gpt-5.6-terra | DataZoneStandard | 5,000 | 5,000,000 |
| gpt-5.6-terra | GlobalStandard | 15,000 | 15,000,000 |
| gpt-6-astra | DataZoneStandard | 5,000 | 5,000,000 |
| gpt-6-astra | GlobalStandard | 15,000 | 15,000,000 |
| gpt-6-luna | DataZoneStandard | 5,000 | 5,000,000 |
| gpt-6-luna | GlobalStandard | 15,000 | 15,000,000 |
| gpt-6-sol | DataZoneStandard | 5,000 | 5,000,000 |
| gpt-6-sol | GlobalStandard | 15,000 | 15,000,000 |
| gpt-6.1-sol | DataZoneStandard | 5,000 | 5,000,000 |
| gpt-6.1-sol | GlobalStandard | 15,000 | 15,000,000 |
| gpt-6.1-terra | DataZoneStandard | 5,000 | 5,000,000 |
| gpt-6.1-terra | GlobalStandard | 15,000 | 15,000,000 |
| gpt-6.2-astra | DataZoneStandard | 5,000 | 5,000,000 |
| gpt-6.2-astra | GlobalStandard | 15,000 | 15,000,000 |
| gpt-6.2-sol | DataZoneStandard | 5,000 | 5,000,000 |
| gpt-6.2-sol | GlobalStandard | 15,000 | 15,000,000 |
| gpt-6.3-astra | DataZoneStandard | 5,000 | 5,000,000 |
| gpt-6.3-astra | GlobalStandard | 15,000 | 15,000,000 |
| gpt-chat-latest^1^ | GlobalStandard | 80,000 | 8,000,000 |
| gpt-chat-latest^2^ | GlobalStandard | 8,000 | 8,000,000 |
| gpt-chat-latest^3^ | DataZoneStandard | 2,667 | 2,667,000 |
| gpt-audio | GlobalStandard | 45000 / 10s | 45,000,000 |
| gpt-image-1 | GlobalStandard | 90 | - |
| gpt-image-1-mini | GlobalStandard | 180 | - |
| gpt-image-1.5 | DataZoneStandard | 30 | - |
| gpt-image-1.5 | GlobalStandard | 90 | - |
| gpt-image-2 | DataZoneStandard | 12 | - |
| gpt-image-2 | GlobalStandard | 36 | - |
| gpt-image-2.5-flare | GlobalStandard | 12 | - |
| gpt-image-2.5-sunburst | GlobalStandard | 12 | - |
| gpt-realtime | GlobalStandard | 300 | 150,000 |
| model-router | DataZoneStandard | 4,000 | 4,000,000 |
| model-router | GlobalStandard | 15,000 | 15,000,000 |
| o1 | DataZoneStandard | 2,000 | 12,000,000 |
| o1 | GlobalStandard | 8,000 | 48,000,000 |
| o3 | DataZoneStandard | 4,000 | 4,000,000 |
| o3 | GlobalStandard | 15,000 | 15,000,000 |
| o3-deep-research | GlobalStandard | 45,000 | 45,000,000 |
| o3-mini | DataZoneStandard | 3,000 | 30,000,000 |
| o3-mini | GlobalStandard | 8,000 | 80,000,000 |
| o3-pro | GlobalStandard | 2,400 | 24,000,000 |
| o4-mini | DataZoneStandard | 4000 / 10s | 4,000,000 |
| o4-mini | GlobalStandard | 15,000 | 15,000,000 |
| text-embedding-3-large | DataZoneStandard | 15,000 | 15,000,000 |
| text-embedding-3-large | GlobalStandard | 15000 / 10s | 15,000,000 |
| text-embedding-3-small | DataZoneStandard | 15,000 | 15,000,000 |
| text-embedding-3-small | GlobalStandard | 15000 / 10s | 15,000,000 |

# [Tier 0](#tab/tier0)
### Tier 0

| Model Name | Deployment Type | Requests Per Minute (RPM) | Tokens Per Minute (TPM) |
| --- | --- | --- | --- |
| gpt-4.1-mini | GlobalStandard | 200 | 200,000 |
| gpt-5-mini | GlobalStandard | 0 | 0 |
| o4-mini | GlobalStandard | 100 | 100,000 |
| text-embedding-3-small | GlobalStandard | 1000 / 10s | 1,000,000 |

---

## Quotas and limits reference

The following section provides you with a quick guide to the default quotas and limits that apply to Azure OpenAI:

| Limit name | Limit value |
| --- | --- |
| Azure OpenAI resources per region, per Azure subscription | 30. |
| Default GPT-image-1 quota limits | 9 requests per minute |
| Default GPT-image-1-mini quota limits | 12 requests per minute |
| Default GPT-image-1.5 quota limits | 9 requests per minute |
| Default GPT-image-2 quota limits | 9 requests per minute |
| Default Sora quota limits | 60 requests per minute. |
| Default Sora 2 quota limits | 2 job requests^1^ per minute |
| Default speech-to-text audio API quota limits | 3 requests per minute. |
| Maximum prompt tokens per request | Varies per model. For more information, see [Azure OpenAI models](../foundry-models/concepts/models-sold-directly-by-azure.md). |
| Maximum standard deployments per resource | 32. |
| Maximum fine-tuned model deployments | 10. |
| Total number of training jobs per resource | 100. |
| Maximum simultaneously running training jobs per resource | Standard and global training: 3;  Developer training: 5 |
| Maximum training jobs queued | 20. |
| Maximum files per resource (fine-tuning) | 100. |
| Total size of all files per resource (fine-tuning) | 1 GB. |
| Maximum training job time (job fails if exceeded) | 720 hours. |
| Maximum training job size `(tokens in training file) x (# of epochs)` | 2 billion. |
| Maximum size of all files per upload (Azure OpenAI on your data) | 16 MB. |
| Maximum number of inputs in array with `/embeddings` | 2,048. |
| Maximum tokens per `/embeddings` request (sum across all inputs) | 300,000. |
| Maximum number of `/chat/completions` messages | 2,048. |
| Maximum number of `/chat/completions` functions | 128. |
| Maximum number of `/chat/completions` tools | 128. |
| Maximum number of provisioned throughput units per deployment | 100,000. |
| Maximum files per assistant or thread | 10,000 when using the API or the [Microsoft Foundry portal](https://ai.azure.com/?cid=learnDocs). |
| Maximum file size for assistants and fine-tuning | 512 MB via the API200 MB via the [Foundry portal](https://ai.azure.com/?cid=learnDocs). |
| Maximum file upload requests per resource | 30 requests per second. |
| Maximum size for all uploaded files for assistants | 200 GB. |
| Assistants token limit | 2,000,000 token limit. |
| `GPT-4o` and `GPT-4.1` maximum images per request (number of images in the messages array or conversation history) | 50. |
| `GPT-4 vision-preview` and `GPT-4 turbo-2024-04-09` default maximum tokens | 16.  Increase the `max_tokens` parameter value to avoid truncated responses. `GPT-4o` maximum tokens defaults to 4,096. |
| Maximum number of custom headers in API requests^2^ | 10. |
| Message character limit | 1,048,576. |
| Message size for audio files | 20 MB. |

^1^ The Sora 2 RPM quota only counts video job requests. Other types of requests aren't rate-limited.

^2^ Our current APIs allow up to 10 custom headers, which are passed through the pipeline and returned. Some customers now exceed this header count, which results in HTTP 431 errors. There's no solution for this error, other than to reduce header volume. In future API versions, we won't pass through custom headers. We recommend that customers don't depend on custom headers in future system architectures.

Note

Quota limits are subject to change.

## Batch limits

| Limit name | Limit value |
| --- | --- |
| Maximum batch input files (no expiration) | 500 |
| Maximum batch input files (expiration set) | 10,000 |
| Maximum input file size | 200 MB |
| Maximum input file size - [Bring your own storage (BYOS)](https://learn.microsoft.com/en-us/azure/foundry-classic/openai/how-to/batch-blob-storage) | 1 GB |
| Maximum requests per file | 100,000 |

Note

Set expiration for input files to increase the per-resource limit and manage stored files. Batch input file limits don't apply to output files, such as `result.jsonl` and `error.jsonl`. To avoid Files API input file limits, use [Batch with Azure Blob Storage](https://learn.microsoft.com/en-us/azure/foundry-classic/openai/how-to/batch-blob-storage).

## Batch quota

The table shows the batch quota limit. Quota values for global batch are represented in terms of enqueued tokens. When you submit a file for batch processing, the number of tokens in the file is counted. Until the batch job reaches a terminal state, those tokens count against your total enqueued token limit.

### Global batch

| Model | Enterprise and MCA-E | Default | Monthly credit card-based subscriptions | MSDN subscriptions | Azure for Students, free trials |
| --- | --- | --- | --- | --- | --- |
| `gpt-4.1` | 5B | 200M | 50M | 90K | N/A |
| `gpt-4.1 mini` | 15B | 1B | 50M | 90K | N/A |
| `gpt-4.1-nano` | 15B | 1B | 50M | 90K | N/A |
| `gpt-4o` | 5B | 200M | 50M | 90K | N/A |
| `gpt-4o-mini` | 15B | 1B | 50M | 90K | N/A |
| `gpt-4-turbo` | 300M | 80M | 40M | 90K | N/A |
| `gpt-4` | 150M | 30M | 5M | 100K | N/A |
| `o3-mini` | 15B | 1B | 50M | 90K | N/A |
| `o4-mini` | 15B | 1B | 50M | 90K | N/A |
| `gpt-5` | 5B | 200M | 50M | 90K | N/A |
| `gpt-5.1` | 5B | 200M | 50M | 90K | N/A |
| `gpt-5.2` | 5B | 200M | 50M | N/A | N/A |
| `gpt-5.4` | 5B | 200M | 50M | N/A | N/A |
| `gpt-5.4-mini` | 5B | 200M | 50M | N/A | N/A |
| `gpt-5.4-nano` | 5B | 200M | 50M | N/A | N/A |
| `gpt-5.5` | 5B | 200M | 50M | 90K | N/A |

B = billion | M = million | K = thousand

### Data zone batch

| Model | Enterprise and MCA-E | Default | Monthly credit card-based subscriptions | MSDN subscriptions | Azure for Students, free trials |
| --- | --- | --- | --- | --- | --- |
| `gpt-4.1` | 500M | 30M | 30M | 90K | N/A |
| `gpt-4.1-mini` | 1.5B | 100M | 50M | 90K | N/A |
| `gpt-4o` | 500M | 30M | 30M | 90K | N/A |
| `gpt-4o-mini` | 1.5B | 100M | 50M | 90K | N/A |
| `o3-mini` | 1.5B | 100M | 50M | 90K | N/A |
| `gpt-5` | 5B | 200M | 50M | 90K | N/A |
| `gpt-5.1` | 5B | 200M | 50M | 90K | N/A |
| `gpt-5.4` | 5B | 200M | 50M | N/A | N/A |
| `gpt-5.4-mini` | 5B | 200M | 50M | N/A | N/A |
| `gpt-5.5` | 5B | 200M | 50M | 90K | N/A |

## gpt-oss

| Model | Tokens per minute (TPM) | Requests per minute (RPM) |
| --- | --- | --- |
| `gpt-oss-120b` | 5 M | 5 K |

## GPT-Live concurrent session limits

Rate limits for the GPT-Live API are the maximum number of concurrent sessions per subscription, based on your tier.

| Tier | Maximum concurrent sessions |
| --- | --- |
| Default (non-tiered) | 10 |
| Tier 1 | 25 |
| Tier 2 | 50 |
| Tier 3 | 200 |
| Tier 4 | 300 |
| Tier 5 | 500 |

## Usage tiers

Global Standard deployments use the global infrastructure of Azure. They dynamically route customer traffic to the data center with the best availability for the customer's inference requests. Similarly, Data Zone Standard deployments allow you to use the global infrastructure of Azure to dynamically route traffic to the data center within the Microsoft-defined data zone with the best availability for each request. This practice enables more consistent latency for customers with low to medium levels of traffic. Customers with high sustained levels of usage might see greater variability in response latency.

Azure OpenAI usage tiers are designed to provide consistent performance for most customers with low to medium levels of traffic. Each usage tier defines the maximum throughput (tokens per minute) you can expect with predictable latency. When your usage stays within your assigned tier, latency remains stable and response times are consistent.

### What happens if you exceed your usage tier?

- If your request throughput exceeds your usage tier—especially during periods of high demand—your response latency may increase significantly.
- Latency can vary and, in some cases, may be more than two times higher than when operating within your usage tier.
- This variability is most noticeable for customers with high sustained usage or bursty traffic patterns.

### Recommended actions if you exceed your usage tier

If you encounter 429 errors or notice increased latency variability, take the following steps:

- Request a quota increase: visit the Azure portal to request a higher quota for your subscription.
- Consider upgrading to a premium offer (PTU): for latency-critical or high-volume workloads, upgrade to Provisioned Throughput Units (PTU). PTU provides dedicated resources, guaranteed capacity, and predictable latency—even at scale. This is the best choice for mission-critical applications that require consistent performance.
- Monitor your usage: regularly review your usage metrics in the Azure portal to ensure you're operating within your tier limits. Adjust your workload or deployment strategy as needed.

You might receive **429 (Too Many Requests)** responses even when token usage metrics appear below your quota. For an explanation of why this happens, see [Why you might see 429s even when token usage metrics are below quota](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota#why-you-might-see-429s-even-when-token-usage-metrics-are-below-quota).

The usage limit determines the level of usage above which customers might see larger variability in response latency. A customer's usage is defined per model. It's the total number of tokens consumed across all deployments in all subscriptions in all regions for a given tenant.

Note

Usage tiers apply only to Standard, Data Zone Standard, and Global Standard deployment types. Usage tiers don't apply to global batch and provisioned throughput deployments.

### Global Standard, Data Zone Standard, and Standard

| Model | Usage tiers per month |
| --- | --- |
| `gpt-5` | 32 billion tokens |
| `gpt-5-mini` | 160 billion tokens |
| `gpt-5-nano` | 800 billion tokens |
| `gpt-5-chat` | 32 billion tokens |
| `gpt-4` + `gpt-4-32k` (all versions) | 6 billion tokens |
| `gpt-4o` | 12 billion tokens |
| `gpt-4o-mini` | 85 billion tokens |
| `o3-mini` | 50 billion tokens |
| `o1` | 4 billion tokens |
| `o4-mini` | 50 billion tokens |
| `o3` | 5 billion tokens |
| `gpt-4.1` | 30 billion tokens |
| `gpt-4.1-mini` | 150 billion tokens |
| `gpt-4.1-nano` | 550 billion tokens |
| `gpt-5.1` | 86 billion tokens |
| `gpt-5.1-codex` | 86 billion tokens |
| `gpt-5.2` | 60 billion tokens |
| `gpt-5.3-codex` | 60 billion tokens |
| `gpt-5.4` | 50 billion tokens |
| `gpt-5.4-mini` | 165 billion tokens |
| `gpt-5.4-nano` | 605 billion tokens |
| `gpt-5.5` | 25 billion tokens |
| `gpt-5.6-sol` | 25 billion tokens |

### General best practices to remain within rate limits

To minimize issues related to rate limits, it's a good idea to use the following techniques:

- Implement retry logic in your application.
- Avoid sharp changes in the workload. Increase the workload gradually.
- Test different load increase patterns.
- Increase the quota assigned to your deployment. Move quota from another deployment, if necessary.

For detailed best practices, retry-with-backoff code samples, and a 429 troubleshooting guide, see [Manage Azure OpenAI in Microsoft Foundry Models quota](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota#rate-limit-best-practices).

## Request quota increases

### Request a quota increase in the Foundry portal (public preview)

Use the [Microsoft Foundry](https://ai.azure.com/?cid=learnDocs) portal to request a quota increase for supported models. This experience is in public preview. Availability and capabilities might change, and the [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) apply.

Depending on the model and deployment type, you can request additional Standard (pay-as-you-go) quota, measured in tokens per minute (TPM) or requests per minute (RPM), or provisioned throughput unit (PTU) quota. Supported models include [Foundry Models sold by Azure](../foundry-models/concepts/models-sold-directly-by-azure.md), Azure OpenAI models, and Anthropic models.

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

## Regional quota capacity limits

You can view quota availability by region for your subscription in the [Foundry portal](https://ai.azure.com/resource/quota).

To check quota and capacity programmatically, see [Programmatically check quota and capacity](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota#programmatically-check-quota-and-capacity) in the quota management guide. That section covers two complementary REST APIs: the **Usages API** for checking consumption against limits, and the **Model Capacities API** for checking available deployment capacity by model and region.

Note

Currently, both the Foundry portal and the capacity APIs return quota and capacity information for models that are [retired](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements) and no longer available for new deployments.
