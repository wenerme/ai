---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: OpenAI's most capable model for the hardest projects, from start to finish. GPT-6.3 Astra supports advanced reasoning, coding, and agentic workflows.
title: GPT-6.3 Astra
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![OpenAI logo](https://examples.aig.cloudflare.com/provider-icons/openai/brand-8ef1dd06b780b610.svg)![OpenAI logo](https://examples.aig.cloudflare.com/provider-icons/openai/brand-dark-1b7950b8f6113375.svg)

# GPT-6.3 Astra

Text Generation • OpenAI

Model ID

`openai/gpt-6.3-astra` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party
- Zero data retention

OpenAI's most capable model for the hardest projects, from start to finish. GPT-6.3 Astra supports advanced reasoning, coding, and agentic workflows.

| Model Info | |
| --- | --- |
| Context Window [↗](https://developers.cloudflare.com/workers-ai/platform/glossary/) | 1,050,000 tokens |
| Terms and License | [link ↗](https://openai.com/policies/) |
| More information | [link ↗](https://developers.openai.com/api/docs/models/gpt-6.3-astra) |
| Zero data retention | Yes |
| Request formats | Responses, Chat Completions |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Pricing |
| --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/openai/brand-8ef1dd06b780b610.svg)![](https://examples.aig.cloudflare.com/provider-icons/openai/brand-dark-1b7950b8f6113375.svg) [OpenAI ↗](https://openai.com/) | `openai` | <ul><li>Short-context input: $8.00 per 1M tokens</li><li>Short-context output: $40.00 per 1M tokens</li><li>Long-context input: $16.00 per 1M tokens</li><li>Long-context output: $60.00 per 1M tokens</li><li>Long-context cache write: $20.00 per 1M tokens</li><li>Long-context cached input: $0.80 per 1M tokens</li><li>Short-context cache write: $10.00 per 1M tokens</li><li>Short-context cached input: $0.40 per 1M tokens</li></ul> |

## Usage

```ts
const response = await env.AI.run(
  'openai/gpt-6.3-astra',
  {
    input:
      'Plan a phased migration of a high-traffic API from one database to another. Include validation gates, observability, and rollback criteria.',
    instructions: 'Return a concise sequence of actionable phases.',
    max_output_tokens: 768,
    reasoning: { effort: 'high' },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/responses \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "openai/gpt-6.3-astra",
  "input": "Plan a phased migration of a high-traffic API from one database to another. Include validation gates, observability, and rollback criteria.",
  "instructions": "Return a concise sequence of actionable phases.",
  "max_output_tokens": 768,
  "reasoning": {
    "effort": "high"
  }
}'
```

```
## Phased Database Migration Plan

**Objective:** Migrate a high-traffic API from the source database to the target database with minimal downtime, zero data loss, and controlled rollback.

**Strategy:** Incremental migration using backfill, change data capture (CDC), shadow reads, and progressive traffic shifting.

### Phase 1 — Assessment and Preparation
- Inventory schemas, queries, dependencies, transactions, and consistency requirements.
- Establish baseline performance and availability metrics.
- Define recovery time objective (RTO) and recovery point objective (RPO).
- Introduce database routing through feature flags.
- Test backups, restores, and rollback procedures.

**Validation gate:** Target database passes compatibility, recovery, and peak-load tests.

**Rollback:** Keep all production traffic on the source database.

### Phase 2 — Provision and Backfill
- Provision the target database with appropriate capacity and redundancy.
- Migrate schemas, indexes, constraints, and permissions.
- Capture a consistent source snapshot and corresponding CDC position.
- Backfill historical data in throttled, resumable batches.
- Monitor production resource utilization.

**Validation gate:** Record counts, checksums, and business-level integrity checks pass at a consistent snapshot.

**Rollback:** Stop backfill and rebuild the target if necessary.

### Phase 3 — Continuous Replication
- Enable CDC from source to target.
- Ensure changes are applied idempotently and in the required order.
- Monitor replication lag, failed events, and data drift.
- Validate inserts, updates, deletes, and transaction consistency.

**Validation gate:** Replication remains stable under peak traffic with no unexplained discrepancies.

**Rollback:** Stop replication, correct issues, and resynchronize.

### Phase 4 — Shadow Traffic
- Mirror production read requests to the target asynchronously.
- Continue serving responses exclusively from the source.
- Compare normalized results, latency, and error rates at equivalent consistency points.
- Investigate and resolve mismatches.

**Validation gate:** No critical data mismatches and acceptable performance across representative peak periods.

**Rollback:** Disable shadow traffic.

### Phase 5 — Progressive Read Cutover
Gradually route production reads to the target using stable traffic cohorts.

| Stage | Target Read Traffic | Minimum Observation |
|---|---:|---:|
| Canary | 1% | 30 minutes |
| Limited | 5% | 1 hour |
| Expansion | 25% | 2 hours |
| Majority | 50% | 4 hours |
| Full | 100% | 24 hours |

- Keep writes on the source.
- Preserve read-after-write consistency through appropriate routing.
- Advance only when validation gates pass.

**Validation gate:** Latency, errors, consistency, and resource utilization remain within agreed thresholds.

**Rollback:** Immediately route reads back to the source.

### Phase 6 — Write Cutover
- Verify a tested reverse-replication or write-replay mechanism.
- Temporarily pause writes and drain in-flight transactions.
- Confirm replication has fully caught up.
- Fence source writes to prevent split-brain.
- Promote the target to the authoritative database.
- Resume writes and enable reverse synchronization for rollback.

**Validation gate:** Zero missing acknowledged writes, successful transactions, consistent data, and stable API performance.

**Rollback:** Pause writes, synchronize outstanding target changes back to the source, verify consistency, fence the target, and
```

```json
{
  "access_programs": {
    "cyber": "standard"
  },
  "background": false,
  "billing": {
    "payer": "developer"
  },
  "completed_at": null,
  "created_at": 1797017193,
  "error": null,
  "frequency_penalty": 0,
  "id": "resp_001d9cfd6bf0869d006b1c4e69b20887d19f20b6b3952baa09",
  "image": {
    "context_compression": "disabled"
  },
  "incomplete_details": {
    "reason": "max_output_tokens"
  },
  "input_transformations": [],
  "instructions": "Return a concise sequence of actionable phases.",
  "max_output_tokens": 768,
  "max_tool_calls": null,
  "model": "gpt-6.3-astra",
  "moderation": null,
  "object": "response",
  "output": [
    {
      "content": [],
      "encrypted_content": "gAAAAABrHE5sj5Ng8tRbaPhxyYe-kCjq_c9b42tjqKXUw61tztykcVEe7h2cDDBJ9CvavZiqbg3CIz0t4Ta7Cl2A_wJxv2ySqv51JRAC0jvxuXX45GYP55ZjVAHmrQXblpyQsrG57F2grf_Y4gj3DGPd5pMaj7ViXOwWfcEqnfX17q_GLH0lwcUoECBp34S_ldKH6gpaVRGLYRuqOIM9LYlA23axjN4JiKTpzkVW3wS-AmCfTZdDgML0R0nMdNL7F7hiRnkEKNOlYLVM4qhwhrEuttUgIGweW3dbozpKKx9-IEL8YYT4Lcx8QMvGnzi5W61P_v46rCL0cx8JwAFyi0ptk--vtqolXPtb3ddO7BMoZSg75iSWzNTWUnBAZ5OnkqEQemSDRsvmCbJO2HmpdeGGz1lhkkVPYHkHvKhuOrHGsK5DJs2SVOK-hFccvg0FhyuvqFkDp65ttBoZfgWg4bvUOqGziKjvYuL8bv29enVmwv1sQ7v_oLBRKW-rlSoeIZzYOYaU7XNOcYtrBjkpSR3o_1NlqMqpYTPil_MQl5Mg10DriCqQMQKD3rTxj84EI6BI9UJ-tu8Be-QX8eWqnp2kApcw_w91KUu089-BhfgKlPL8qBST_qTsFFVpoc9LgzmrF136ZnMjco2Ik0d_xkGnpW4IFJvcYMhw3ZCxZKVaXlrZzpzM4gelvGK9ez6jHpj4boqagemD-1nADBDTfCebaVINR8Lhxe9M4HHdDZ_FYjnvQCu5G9Rx2z1xekzIqt4lVpm2wcmwhgIAsfBv3nqiIQEWv3spfUSIcL71Us7r0RggFZLq4D4AQJT42dKj_XHzz-HPt3NoGmAf66vfDaX8Zm8fvHa0bsXalrgNfyc4KrTLBfvE5yTUAfwOghfXdeW46sh3rSS7o-cOwl5L39lszi4upXJvRftLW3-PrehY1B1WPmoaf-TklicPlTVd6ybfPiD6GJVwuPa5-GHKgAsc9bjkSNHAreXoXM5gvqYbaNATmLvGbuyvrdJl5Lfpi_-nV3UqrSNEEFnGgy3ttZENJrA8rydM3ZNiZevieQy-8LdKl2z1kYXuco90ZhHsNmD8pQTA0j-cWoYunCMx7yO7ebzHOg-yaaxJeAKQMQEcN3dxmdTEKSP73fInJyDhhthMRyzWdzHo-3wTIq7gD8pIMl_9vI885lybx06zltcK_dZNBqBF77BhsK62lmaMckXvlBDqV4AH88BPqlD4W-ssC9GrtLN7vRqg7i6WuasDqsxkkiuXCWPW8kXweiqzGLNarzIGBGRpiunWOmArJmUSf9XKO8Iyzh_fkHehu041LXjW5bqFGUVHHfp5RSLui4oyziL3mLAz3wjY91D2xb5QqHopL0a5W_nRZMzeeChaYFh7Q3l1X_HimvUP_7R-tlKux7rWrxtp7obTfKuz08zmQkmqYQ-OvOkJYWckQucuGEtxax6MeEXqALYwvR2QbsGDHo04U-_NeTJ1mc8lgWT9jqQ-61a2HNflqYZ_zVWfgYkAUeBIjNc5oEr2q0nevTzFrVkGE4UskF2rrXs0SVbMmN6w7OnaPR8QgeBtxnAC-8YpXn5BBm00HoRpC52AUJ6iX3XWK20E6pcQWhR4iBxnWmZGd-b_zdXKHYPVstp4e4OjAE-tC1LY_acs3ufJQht-dsUsoUZQzYy5G5LFvl7MGmDX842rE6dbEh-q3D5cR_wUiqMv7i8jMfmss0u9cxMVw5ktpxCuDt5uV8ZrmuTIP4dxWNBSi9ocVrZiF305CIGAfY_e3_dd67Ucub-WssK2SuXT7vkeXojCQdHLPuGQRgsyadxsaI5Ll2e0OFKyKHTBuOHMkWrlgBmbbJEINmLzNE8x0lgffRuZoJocXnC-hQhiR8Xd0O396scTxKxK66GYj2qMXZFnb7gn4sAaj97FqS-5SOu5DdjO9QZWqLDZCWy3ZorsjeDxp6O6FfNzmkmYcF4geyD91tJyXP8gCgsU42tRmxw4ATl_Kj5Snz3a2BoMCTcmsyHlegCK49XjIdLtjeaiBqxV6aODyxIJpPCPjIJEe2z8NPLph95r_0vwdiSRxzSKeY-I1mBjHbj0p62_NeofeLmkKtaTcvbAEeA7VUn7t8qgWC1s0JGBW_2tMKCOEBCEGE7JoZPHBGMIdQ-MHiIsaAimdb5ZYiRaNby22GM1RoFS--42awsuoWVKIrqO0AxBv3wqguta60FbLkfFQieXSElLAP8My6JzRD06TER7bX6wWhRQZDJ70kAZ6opjlmDMzJxuDx3XJvQBMisXyKqV_0LF8soIvp-37hD3RcXUYrGv_ZjPl5KJ_oNKob0AjzUEzvHANXacjKjzxUfLFcRxE7tTd325HKkVgvCj_4c8bnuvETafXOBBMuWr_hxu-dex4-XILnaPE9_XBBUa855tV6X1UwTwLVc-9Npa82rF0HL7gU1Qn3JH5daG59lSmF7OBb7OXqhovmlF5Fi_og0vcEwj7n6QtpcSe-m9HSy5_gqVj3EJn75V3QksAnmidJxR6Gm1LdBC1FSdSKM7-ewNbXMsta18m3JsnL0POCioIIBDDYbpxpeSdV6N0vWLbXTRVYba4gCZ3jYR6w9up-JL-7ZfHcZCYUHX3q55QTDbMf-8KYfLgVlqjyPazYO6RP6S634KsA0guS9q3XlsoucRGVIN5bl6uR7QJTUscRcRdohJdiwh-8uKDxGh5AAmQUn9ZZ-pT5VzzJepvnBknETCWtxmuik8Na3f2lQoDY9aztZ93UtyDy4wqRuiPYaHkU5TsoWagcJE9ozUoT7K3gZgutmKrQkzpIbEFFRdH_NYQaeRFxBMQZdtNT0gdeBcU8qiVqnv8k1OlqYaJC1_2_niRoe9Pa7ayowZr74qIY56aCFIr2sQ8YSUsVwuUurBNnIzA5v1tbVVkHnK6n46rno1MLk_yDydUi9NQvlUfqY7CRv0SfTTsHk_ayBbdFD5B-KpiImHmTkxzsxBEws4L31zMbhH_NLSXk4Kn1tdlcyo64MlcTZ7eRfPBwr8gzZHjWx73a_ZfgJlO_23WmnJlkGKPcyA7-JYbFCEcecRnMAVGFhfIU9K9b_tewB834SuibIIDDGo8CQgiK_a2tiVezc1fdVU7wM2vB8HA-VQ6LcdjuKYK2m8aeigc0AYEGCn-F3dR4cTKyPamDhf5pPXGGqMHLfKn1ykELe3u5lw3XblatScq_GFCJGl1IfIpkgm72WhW952bXt5JNtPsZu87XRjg4Ir_TjBertLWA8NaxqwT-fdLs-FAcq4svsVeB3GtCMNaj6WwNYi2U_ECWiwYT_rlgTdcWZsjUQttVN3tFmq-pexEaVQimVyosax6wEKIM3uqZIvmJvIV7tmnLgk3bFZG9OAszGcRki2Dpie7jxoTDswgfbXNqFEiqpF3gGx8MSKprKGs5FYU2auyejHzdIxCdXRga8jzfoZc_W6xYmMz_PxypgP2Tuk1KlhfZ0kNdlNZfiFp8VCi_BAKu08Fc0SqJRzQJy5iagJVUDQmgJ3yadxPzCRz7VAW_-qTT6TZuQxQpvg8gQp6TDrn3hwla1oIjtSRSTaJmtRL9CGcCt8bS4vB5ydgV_fOsV1xuq_TUzFlCDbMXJxFz1efle3OgKQDEaEgqVwUfErXWIUK25-mIuIr2SYnghxh7HyZUJyayFU9g==",
      "id": "rs_001d9cfd6bf0869d006b1c4e6ca8e087d18bbc849b3a958260",
      "summary": [],
      "type": "reasoning"
    },
    {
      "content": [
        {
          "annotations": [],
          "logprobs": [],
          "text": "## Phased Database Migration Plan\n\n**Objective:** Migrate a high-traffic API from the source database to the target database with minimal downtime, zero data loss, and controlled rollback.\n\n**Strategy:** Incremental migration using backfill, change data capture (CDC), shadow reads, and progressive traffic shifting.\n\n### Phase 1 — Assessment and Preparation\n- Inventory schemas, queries, dependencies, transactions, and consistency requirements.\n- Establish baseline performance and availability metrics.\n- Define recovery time objective (RTO) and recovery point objective (RPO).\n- Introduce database routing through feature flags.\n- Test backups, restores, and rollback procedures.\n\n**Validation gate:** Target database passes compatibility, recovery, and peak-load tests.\n\n**Rollback:** Keep all production traffic on the source database.\n\n### Phase 2 — Provision and Backfill\n- Provision the target database with appropriate capacity and redundancy.\n- Migrate schemas, indexes, constraints, and permissions.\n- Capture a consistent source snapshot and corresponding CDC position.\n- Backfill historical data in throttled, resumable batches.\n- Monitor production resource utilization.\n\n**Validation gate:** Record counts, checksums, and business-level integrity checks pass at a consistent snapshot.\n\n**Rollback:** Stop backfill and rebuild the target if necessary.\n\n### Phase 3 — Continuous Replication\n- Enable CDC from source to target.\n- Ensure changes are applied idempotently and in the required order.\n- Monitor replication lag, failed events, and data drift.\n- Validate inserts, updates, deletes, and transaction consistency.\n\n**Validation gate:** Replication remains stable under peak traffic with no unexplained discrepancies.\n\n**Rollback:** Stop replication, correct issues, and resynchronize.\n\n### Phase 4 — Shadow Traffic\n- Mirror production read requests to the target asynchronously.\n- Continue serving responses exclusively from the source.\n- Compare normalized results, latency, and error rates at equivalent consistency points.\n- Investigate and resolve mismatches.\n\n**Validation gate:** No critical data mismatches and acceptable performance across representative peak periods.\n\n**Rollback:** Disable shadow traffic.\n\n### Phase 5 — Progressive Read Cutover\nGradually route production reads to the target using stable traffic cohorts.\n\n| Stage | Target Read Traffic | Minimum Observation |\n|---|---:|---:|\n| Canary | 1% | 30 minutes |\n| Limited | 5% | 1 hour |\n| Expansion | 25% | 2 hours |\n| Majority | 50% | 4 hours |\n| Full | 100% | 24 hours |\n\n- Keep writes on the source.\n- Preserve read-after-write consistency through appropriate routing.\n- Advance only when validation gates pass.\n\n**Validation gate:** Latency, errors, consistency, and resource utilization remain within agreed thresholds.\n\n**Rollback:** Immediately route reads back to the source.\n\n### Phase 6 — Write Cutover\n- Verify a tested reverse-replication or write-replay mechanism.\n- Temporarily pause writes and drain in-flight transactions.\n- Confirm replication has fully caught up.\n- Fence source writes to prevent split-brain.\n- Promote the target to the authoritative database.\n- Resume writes and enable reverse synchronization for rollback.\n\n**Validation gate:** Zero missing acknowledged writes, successful
... response truncated ...
```

## Examples

<details>

<summary>**Web Search (RunV2)** — Search the web and summarize current migration guidance</summary>



```ts
const response = await env.AI.run(
  'openai/gpt-6.3-astra',
  {
    input:
      'Find current best practices for migrating a high-traffic API between databases. Summarize three recommendations and cite sources.',
    max_output_tokens: 512,
    tools: [{ type: 'web_search_preview' }],
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/responses \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "openai/gpt-6.3-astra",
  "input": "Find current best practices for migrating a high-traffic API between databases. Summarize three recommendations and cite sources.",
  "max_output_tokens": 512,
  "tools": [
    {
      "type": "web_search_preview"
    }
  ]
}'
```

```
# Three best practices for migrating a high-traffic API between databases

Based on current guidance from AWS and Google Cloud, the safest approach is a **phased, low-downtime migration** that prioritizes data consistency, API availability, and reversibility.

## 1. Use continuous replication to minimize downtime

Avoid a one-time, stop-and-copy migration. Instead, run both databases concurrently while synchronizing data.

- Perform an initial snapshot and backfill historical data.
- Use **Change Data Capture (CDC)** to replicate ongoing inserts, updates, and deletes.
- Throttle backfill operations to avoid degrading production API performance.
- Monitor replication lag and verify synchronization before switching writes.

**Why it matters:** Continuous replication minimizes the final cutover window while allowing the API to continue serving production traffic. ([docs.cloud.google.com](https://docs.cloud.google.com/docs/migration/overview/migrate-modernize-overview?utm_source=openai))

**Sources:** Google Cloud — Migration and Modernization Overview; AWS — Database Migration Service Best Practices.

## 2. Validate data and gradually shift API traffic

Avoid redirecting all production requests to the new database at once.

- Use **shadow reads** to query both databases and compare results without affecting client responses.
- Conduct load testing under realistic peak-traffic conditions.
- Use feature flags and canary deployments to progressively redirect eligible read traffic.
- Monitor performance and correctness before advancing each stage.

An illustrative rollout:

| Migration stage | Read traffic to new database |
|---|---:|
| Shadow testing | 0% of client responses |
| Initial canary | 1% |
| Limited rollout | 10% |
| Expanded rollout | 50% |
| Full rollout | 100% |

Keep writes on the authoritative database until the planned write cutover, and account for replication lag when comparing results.

**Why it matters:** Gradual exposure limits the impact of unexpected performance regressions, data inconsistencies, and application compatibility issues. ([docs.aws.amazon.com](https://docs.aws.amazon.com/prescriptive-guidance/latest/database-decomposition/faq.html?utm_source=openai))

**Sources:**
```

```json
{
  "id": "resp_0e1fd212c0ca702c006b1c4e783b8c87d19cd7da35fb5dd9fc",
  "object": "response",
  "created_at": 1797017208,
  "status": "incomplete",
  "access_programs": {
    "cyber": "standard"
  },
  "background": false,
  "billing": {
    "payer": "developer"
  },
  "completed_at": null,
  "error": null,
  "frequency_penalty": 0,
  "image": {
    "context_compression": "disabled"
  },
  "incomplete_details": {
    "reason": "max_output_tokens"
  },
  "input_transformations": [],
  "instructions": null,
  "max_output_tokens": 512,
  "max_tool_calls": null,
  "model": "gpt-6.3-astra",
  "moderation": null,
  "output": [
    {
      "id": "ws_0e1fd212c0ca702c006b1c4e79657c87d1a64b4124e50e4025",
      "type": "web_search_call",
      "status": "completed",
      "action": {
        "type": "search",
        "queries": [
          "site:cloud.google.com database migration continuous replication cutover stop writes verify data best practices",
          "site:stripe.com blog online migrations dual writing shadow reads incremental migration",
          "site:docs.aws.amazon.com database migration cutover rollback performance testing best practices high traffic database migration"
        ],
        "query": "site:cloud.google.com database migration continuous replication cutover stop writes verify data best practices"
      }
    },
    {
      "id": "msg_0e1fd212c0ca702c006b1c4e7c3c5c87d1bee21edcb966ba27",
      "type": "message",
      "status": "incomplete",
      "content": [
        {
          "type": "output_text",
          "annotations": [
            {
              "type": "url_citation",
              "end_index": 998,
              "start_index": 873,
              "title": "Migration and modernization overview  |  Google Cloud Documentation",
              "url": "https://docs.cloud.google.com/docs/migration/overview/migrate-modernize-overview?utm_source=openai"
            },
            {
              "type": "url_citation",
              "end_index": 2219,
              "start_index": 2088,
              "title": "FAQ for database decomposition - AWS Prescriptive Guidance",
              "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/database-decomposition/faq.html?utm_source=openai"
            }
          ],
          "logprobs": [],
          "text": "# Three best practices for migrating a high-traffic API between databases\n\nBased on current guidance from AWS and Google Cloud, the safest approach is a **phased, low-downtime migration** that prioritizes data consistency, API availability, and reversibility.\n\n## 1. Use continuous replication to minimize downtime\n\nAvoid a one-time, stop-and-copy migration. Instead, run both databases concurrently while synchronizing data.\n\n- Perform an initial snapshot and backfill historical data.\n- Use **Change Data Capture (CDC)** to replicate ongoing inserts, updates, and deletes.\n- Throttle backfill operations to avoid degrading production API performance.\n- Monitor replication lag and verify synchronization before switching writes.\n\n**Why it matters:** Continuous replication minimizes the final cutover window while allowing the API to continue serving production traffic. ([docs.cloud.google.com](https://docs.cloud.google.com/docs/migration/overview/migrate-modernize-overview?utm_source=openai))\n\n**Sources:** Google Cloud — Migration and Modernization Overview; AWS — Database Migration Service Best Practices.\n\n## 2. Validate data and gradually shift API traffic\n\nAvoid redirecting all production requests to the new database at once.\n\n- Use **shadow reads** to query both databases and compare results without affecting client responses.\n- Conduct load testing under realistic peak-traffic conditions.\n- Use feature flags and canary deployments to progressively redirect eligible read traffic.\n- Monitor performance and correctness before advancing each stage.\n\nAn illustrative rollout:\n\n| Migration stage | Read traffic to new database |\n|---|---:|\n| Shadow testing | 0% of client responses |\n| Initial canary | 1% |\n| Limited rollout | 10% |\n| Expanded rollout | 50% |\n| Full rollout | 100% |\n\nKeep writes on the authoritative database until the planned write cutover, and account for replication lag when comparing results.\n\n**Why it matters:** Gradual exposure limits the impact of unexpected performance regressions, data inconsistencies, and application compatibility issues. ([docs.aws.amazon.com](https://docs.aws.amazon.com/prescriptive-guidance/latest/database-decomposition/faq.html?utm_source=openai))\n\n**Sources:**"
        }
      ],
      "phase": "final_answer",
      "role": "assistant"
    }
  ],
  "parallel_tool_calls": true,
  "presence_penalty": 0,
  "previous_response_id": null,
  "prompt_cache_key": null,
  "prompt_cache_retention": "24h",
  "reasoning": {
    "context": "all_turns",
    "effort": "medium",
    "mode": "standard",
    "summary": null
  },
  "safety_identifier": null,
  "service_tier": "default",
  "store": true,
  "temperature": 1,
  "text": {
    "format": {
      "type": "text"
    },
    "verbosity": "medium"
  },
  "tool_choice": "auto",
  "tool_usage": {
    "image_gen": {
      "input_tokens": 0,
      "input_tokens_details": {
        "image_tokens": 0,
        "text_tokens": 0
      },
      "output_tokens": 0,
      "output_tokens_details": {
        "image_tokens": 0,
        "text_tokens": 0
      },
      "total_tokens": 0
    },
    "web_search": {
      "num_requests": 1
    }
  },
  "tools": [
    {
      "type": "web_search_preview",
      "search_content_types": [
        "text"
      ],
      "search_context_size": "medium",
      "user_location": {
        "type": "approximate",
        "city": null,
        "country": "US",
        "region": null,
        "timezone": null
      }
    }
  ],
  "top_logprobs": 0,
  "top_p": 1,
  "truncation": "disabled",
  "usage": {
    "input_tokens": 10475,
    "input_tokens_details": {
      "cache_write_tokens": 4462,
      "cache_write_tokens_details": {
        "ttl_12h_tokens": 0,
        "ttl_30m_tokens": 4462
      },
      "cached_tokens": 0
    },
    "output_tokens": 512,
    "output_tokens_details": {
      "reasoning_tokens": 78
    },
    "total_tokens": 10987
  },
  "user": null,
  "metadata": {}
}
```

</details>

<details>

<summary>**Chat Completions Coding (RunV2)** — Generate a concise, practical coding answer through Chat Completions</summary>



```ts
const response = await env.AI.run(
  'openai/gpt-6.3-astra',
  {
    messages: [
      {
        role: 'user',
        content:
          'Write a TypeScript helper that retries an async operation up to three times with exponential backoff. Include a short usage example.',
      },
    ],
    max_completion_tokens: 768,
    reasoning_effort: 'medium',
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/v1/chat/completions \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "openai/gpt-6.3-astra",
  "messages": [
    {
      "role": "user",
      "content": "Write a TypeScript helper that retries an async operation up to three times with exponential backoff. Include a short usage example."
    }
  ],
  "max_completion_tokens": 768,
  "reasoning_effort": "medium"
}'
```

````
```typescript
async function retry<T>(
  operation: () => Promise<T>,
  maxRetries = 3,
  initialDelay = 1000
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (attempt >= maxRetries) {
        throw error;
      }

      const delay = initialDelay * 2 ** attempt;

      await new Promise<void>((resolve) => setTimeout(resolve, delay));
    }
  }
}
```

### Usage example

```typescript
async function fetchData() {
  return retry(async () => {
    const response = await fetch("https://api.example.com/data");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    return response.json();
  });
}

fetchData()
  .then((data) => console.log(data))
  .catch((error) => console.error("All attempts failed:", error));
```

### How it works

By default, the helper makes one initial attempt followed by up to three retries with exponential backoff:

| Attempt | Delay before attempt |
|---|---:|
| Initial | Immediate |
| Retry 1 | 1 second |
| Retry 2 | 2 seconds |
| Retry 3 | 4 seconds |

- Returns immediately upon success.
- Rethrows the last error if all attempts fail.
- Preserves the operation's return type using TypeScript generics.
- Allows customization of the retry count and initial delay (in milliseconds).

For example, `retry(fetchDataOperation, 3, 500)` uses delays of 500 ms, 1 second, and 2 seconds.
````

```json
{
  "access_programs": {
    "cyber": "standard"
  },
  "background": false,
  "billing": {
    "payer": "developer"
  },
  "completed_at": 1797017224,
  "created_at": 1797017219,
  "error": null,
  "frequency_penalty": 0,
  "id": "resp_0df052ca360c9a82006b1c4e82cb3c87d1a312c59cbc46fe4b",
  "image": {
    "context_compression": "disabled"
  },
  "incomplete_details": null,
  "input_transformations": [],
  "instructions": null,
  "max_output_tokens": 768,
  "max_tool_calls": null,
  "model": "gpt-6.3-astra",
  "moderation": null,
  "object": "response",
  "output": [
    {
      "content": [],
      "encrypted_content": "gAAAAABrHE6DA2Z7K9Lk8--cEZUG_LV8-gyOm0eW2tP8oKuRSNarIDBQAosG6m0_2Kn1_h0tXzkHLpveKUnfb8a_raJyfrv9tihPMXAcugJhrshpwcrqFnCJVZjzephTZLqzJSms964fB1CNJTGTWVI7SnewU81creb44V-6qqxbYzVQZ5S4H45-mXeoX90FYWdAvhBX4nXfNECOVqhHfSM46XSQZmGHWTWGJKm9Iow-9saSWiVlV0PaVNVMi6KIQDHkOOO7hVKZgnOUF0Z-5pTVROzwxwjXYPdrtmCR8mMrN6Izrw25X6LGLDF5lO3wODPQE3E4LbjvqfKxgdAN9LkzisbHyjOdvomKP7-OoD8l-mu_4dR9T0keamUfyjiKYtHv97mZiDbfUbWubZ0Vbb8rY0oP5vyfbKiMlF27Ng1vkCoeRePpxs5WUs7HsVZA2cjMLGCNtv9vUM8OxD4wiiKifRpIp78NvZDt-oO-oMiRcu3r-Iy9zfd1jiVZcesiN1zd_rS0Bnt-i2A9StZxdvIskopz64GWg6A47aWORV9MbvjDJ3Y8htvEL-omIFFxSZVx6bnjVt_4l9nGYvLHMosvSl1UzZit3hGM36BmeMtalplR_3bURIPaCP5MycgCOMvYaPU2DtNXKulwEAKPxDV0pMVqRLO5m1UqaWJeLEqszYu0t2khvVbVuFJxHQT52BgqyaNnSJCrClTuE0R_vY-8TXKxBwgf-88MFdxihhz3nVuZCdxmbVzh3xWZir2BdV3aORmNvYZyQvlxH9ST6Cegj1I6QP8brN8w1iGmGajTo7aN0waGmeQRN1Xy2si2Ivww8GFk6ybTmc7pk37Kx47zxO8Qe-0SD0q6fLZX7bSyJg4g7W8z-ccZdyDGO4xXD4zcgADdishKUYOPp0WgGB7Td86n1WOJm2iTfMWEBUgM3SVx4eRPvhStiNjvdHfHugWOwNZiMpmjjG3vHT2jBR-x0dbrbvBt8hNWsSM25_1p6o3F96NogDVQsyzyaLIlpzX9Y0woC33NEWkDVP8tSWrcsmdNDLiUJ6zuTJetpcHBCOnm6Ox7I0mNuPJgzHzTmMBTDVqrUAQ4tJltnWBh70RjS71APkqZyXsgYCcEmbv-OwhfNhw_O4dnzD9boKv2iQ2oBGgFBia3WFVQp2VF01u3SLw5OMSsojYYsbQNYMrUwOdbmb8WqVpb2W0qBz4KHZvI7enlFx9Qlcy46bvc8AHUY0i9hNSEmjGzwbJnZ5cBKEXCcWFJUJN2_ZAuAxejvOeiEKJlnA2LlyGe41ZGfxEnABhj_MRorkG_kHHvnfxD3wAr0ZQeZ9Z801cEczb5lkyXm4hrOQXlPcBnd2DIArblDhzvqzg1NCvKJ0UjNqw1hwrXOmfrJOgUtNiW0LfzXrvSNO-MgeoFXxyO_JlPzXwHOBSBx905ZR4lfX2QcdplVf-f7lRziWg5OkUMfRJ9F6pn_nx7kg-NOlb-UWCFvDSRQk3TctCw4naYd3juOfhuR-pnQjyKuYZUkVr7Nvlsb2sRoIHmaPXyv8JEaEoCLluLpp-lXzDiFBWeHLtOgxAsWFuo0XKUAMEjecHrc9wdwjayzApMyKDttMu6zD7AWNkSO-IAmXY_BopdGTaSYyviCbMRvcr4bCC8wbIEdj0JrMRYEUezEwYH_5BY225M9mEy9fTzVGdvaHQI6U47WaKmKDex67rHHBsgVCHCbh12i95Tn16cH0rKssFZU7Pny-cbfVoGk00JAZ5cmZb8J9XbWYHv-uWETfXcP4Bncpkdm1UsG7gMl0xoqTIKC-tEuJ7NGNloUgzwnz6jZleuarDY4DtvimsTA6zfIsQ7HS5-Tkd375KDlYJoq8uYRK2do41QZhTsyfiaaDfSAQkeTzSfnfaONkiL3KBBjQGPJqlquECYLoIU4jOWzHIqvC4D7Bi94BrDJkyNlzBEk-kMI-TAzi0XK3LpM4DAAbQGCDc7IgZnMdbRwLPiCx9vhsAtGXLSBD7ty6uutoFQictncxPyIzsJceiISm_hAXKSOT-MfTC4ctypNJ4foIjpupagcHTpbJIjVQptOfNF35PSAfK6HzZ00inRueIOYNMEMMJF4Op9NMNJqx0l0skOwpXkD2VHZWqnIeUW05ya83AqjGz4dBj6WK0cjkQSGZ8OnRhRmLeeJU4hXi2yFgYeGYDyQHn4jHxnov_MfMLeUqRpzS9U3XbWJFabzsy1Yrnm4xXWwGO0W9ARdMEBXB5U1-QbrvpB6VR9Hcq588vXf6RHcNZbqy6RRIihZEZ2cVwTz9d8KF3hqzs6Alu0fj0tsn9w_1NxO_w9f6ekBoiPhi2K23CXRcJdQjmfQfCvxad03KPHzY9ZoMj31d3WPUYzajJKiQAGlcAS1ut-pwrwyiqU8dod_59ROjRu3QWWGMLjbFaZ91RNWvQ8OBHk2vIajs9j7_BodhkTMnmEKiw7sdSAlrnYgQNesrsdk9qYebaLShY_gh8iVJBtK0k8l3LhVHzbilEtjfVTQBzj7qkNGUHHhMWjomHb6SWEmAe9zm5MhTFIGvOZPR-s8KXVSCYFKCFvXIn7F_sJ7h3how==",
      "id": "rs_0df052ca360c9a82006b1c4e83f99087d19ff9f062bb4bd5fc",
      "summary": [],
      "type": "reasoning"
    },
    {
      "content": [
        {
          "annotations": [],
          "logprobs": [],
          "text": "```typescript\nasync function retry<T>(\n  operation: () => Promise<T>,\n  maxRetries = 3,\n  initialDelay = 1000\n): Promise<T> {\n  for (let attempt = 0; ; attempt++) {\n    try {\n      return await operation();\n    } catch (error) {\n      if (attempt >= maxRetries) {\n        throw error;\n      }\n\n      const delay = initialDelay * 2 ** attempt;\n\n      await new Promise<void>((resolve) => setTimeout(resolve, delay));\n    }\n  }\n}\n```\n\n### Usage example\n\n```typescript\nasync function fetchData() {\n  return retry(async () => {\n    const response = await fetch(\"https://api.example.com/data\");\n\n    if (!response.ok) {\n      throw new Error(`HTTP error: ${response.status}`);\n    }\n\n    return response.json();\n  });\n}\n\nfetchData()\n  .then((data) => console.log(data))\n  .catch((error) => console.error(\"All attempts failed:\", error));\n```\n\n### How it works\n\nBy default, the helper makes one initial attempt followed by up to three retries with exponential backoff:\n\n| Attempt | Delay before attempt |\n|---|---:|\n| Initial | Immediate |\n| Retry 1 | 1 second |\n| Retry 2 | 2 seconds |\n| Retry 3 | 4 seconds |\n\n- Returns immediately upon success.\n- Rethrows the last error if all attempts fail.\n- Preserves the operation's return type using TypeScript generics.\n- Allows customization of the retry count and initial delay (in milliseconds).\n\nFor example, `retry(fetchDataOperation, 3, 500)` uses delays of 500 ms, 1 second, and 2 seconds.",
          "type": "output_text"
        }
      ],
      "id": "msg_0df052ca360c9a82006b1c4e83f98887d191d84810ed2b2e4a",
      "phase": "final_answer",
      "role": "assistant",
      "status": "completed",
      "type": "message"
    }
  ],
  "parallel_tool_calls": true,
  "presence_penalty": 0,
  "previous_response_id": null,
  "prompt_cache_key": null,
  "prompt_cache_retention": "24h",
  "reasoning": {
    "context": "all_turns",
    "effort": "medium",
    "mode": "standard",
    "summary": null
  },
  "safety_identifier": null,
  "service_tier": "default",
  "status": "completed",
  "store": true,
  "temperature": 1,
  "text": {
    "format": {
      "type": "text"
    },
    "verbosity": "medium"
  },
  "tool_choice": "auto",
  "tool_usage": {
    "image_gen": {
      "input_tokens": 0,
      "input_tokens_details": {
        "image_tokens": 0,
        "text_tokens": 0
      },
      "output_tokens": 0,
      "output_tokens_details": {
        "image_tokens": 0,
        "text_tokens": 0
      },
      "total_tokens": 0
    },
    "web_search": {
      "num_requests": 0
    }
  },
  "tools": [],
  "top_logprobs": 0,
  "top_p": 1,
  "truncation": "disabled",
  "usage": {
    "input_tokens": 31,
    "input_tokens_details": {
      "cache_write_tokens": 0,
      "cache_write_tokens_details": {
        "ttl_12h_tokens": 0,
        "ttl_30m_tokens": 0
      },
      "cached_tokens": 0
    },
    "output_tokens": 375,
    "output_tokens_details": {
      "reasoning_tokens": 14
    },
    "total_tokens": 406
  },
  "user": null,
  "metadata": {}
}
```

</details>

## Parameters

Schema variant

ResponsesChat CompletionsMessages

▶input

`one of`required

instructions

`string`

temperature

`number`minimum: 0maximum: 2

max\_output\_tokens

`number`exclusiveMinimum: 0

top\_p

`number`minimum: 0maximum: 1

stream

`boolean`

▶tools\[]

`array`

tool\_choice

▶text{}

`object`

▶reasoning{}

`object`

▶messages\[]

`array`required

temperature

`number`minimum: 0maximum: 2

max\_tokens

`number`exclusiveMinimum: 0

max\_completion\_tokens

`number`exclusiveMinimum: 0

top\_p

`number`minimum: 0maximum: 1

frequency\_penalty

`number`minimum: -2maximum: 2

presence\_penalty

`number`minimum: -2maximum: 2

stream

`boolean`

▶stream\_options{}

`object`

▶tools\[]

`array`

tool\_choice

response\_format

▶modalities\[]

`array`

▶audio{}

`object`

reasoning\_effort

`string`Optional reasoning control; availability and accepted values are model-dependent.

▶messages\[]

`array`required

max\_tokens

`number`requiredexclusiveMinimum: 0

▶system

`one of`

temperature

`number`minimum: 0maximum: 1

top\_p

`number`minimum: 0maximum: 1

top\_k

`number`exclusiveMinimum: 0

stream

`boolean`

▶metadata{}

`object`

id

`string`

object

`string`const: response

created\_at

`number`

model

`string`

▶output\[]

`array`

output\_text

`string`

status

`string`enum: in\_progress, completed, failed, incomplete

▶usage{}

`object`

id

`string`

object

`string`

created

`number`

model

`string`

▶choices\[]

`array`

▶usage{}

`object`

id

`string`

type

`string`const: message

role

`string`const: assistant

▶content\[]

`array`

model

`string`

stop\_reason

`string`

▶usage{}

`object`

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/openai/gpt-6.3-astra/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/openai/gpt-6.3-astra/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/openai/gpt-6.3-astra/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/openai/gpt-6.3-astra/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/openai/gpt-6.3-astra/#page","headline":"GPT-6.3 Astra","description":"OpenAI's most capable model for the hardest projects, from start to finish. GPT-6.3 Astra supports advanced reasoning, coding, and agentic workflows.","url":"https://developers.cloudflare.com/ai/models/openai/gpt-6.3-astra/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
