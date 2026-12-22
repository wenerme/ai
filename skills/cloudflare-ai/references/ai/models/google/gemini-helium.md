---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Gemini Helium is Google's successor to Gemini 4 Hydrogen, combining strong coding, reasoning, and agentic performance with five configurable thinking levels across a 1M-token context window.
title: Gemini Helium
image: https://developers.cloudflare.com/og-docs.png
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/llms.txt
> Use this file to discover all available pages before exploring further.

![Google logo](https://examples.aig.cloudflare.com/provider-icons/google/brand-475df4ceb2e4354e.svg)![Google logo](https://examples.aig.cloudflare.com/provider-icons/google/brand-dark-553c4f8d640e5a3c.svg)

# Gemini Helium

Text Generation • Google

Model ID

`google/gemini-helium` Copy

Use with the [Workers AI binding](https://developers.cloudflare.com/ai-gateway/usage/worker-binding-methods/), the AI Gateway [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), or the [Unified API](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/).

Calling the provider directly? Use the provider's model name instead, including with [provider-native endpoints](https://developers.cloudflare.com/ai-gateway/usage/providers/) or the provider's own SDK. For example, Anthropic's name for `anthropic/claude-opus-4.8` is `claude-opus-4-8`.

- Third-party
- Zero data retention

Gemini Helium is Google's successor to Gemini 4 Hydrogen, combining strong coding, reasoning, and agentic performance with five configurable thinking levels across a 1M-token context window.

| Model Info | |
| --- | --- |
| Context Window [↗](https://developers.cloudflare.com/workers-ai/platform/glossary/) | 1,048,576 tokens |
| Terms and License | [link ↗](https://ai.google.dev/gemini-api/terms) |
| More information | [link ↗](https://ai.google.dev/gemini-api/docs/models/gemini-helium) |
| Zero data retention | Yes |
| Request formats | Chat Completions |

## Providers

These providers serve this model, in order of preference. To choose providers for a request, use the provider ID with [multi-provider routing](https://developers.cloudflare.com/ai-gateway/features/routing/multi-provider-routing/).

| Provider | ID | Input | Cached input | Output |
| --- | --- | --- | --- | --- |
| ![](https://examples.aig.cloudflare.com/provider-icons/google/brand-475df4ceb2e4354e.svg)![](https://examples.aig.cloudflare.com/provider-icons/google/brand-dark-553c4f8d640e5a3c.svg) [Google ↗](https://ai.google/) | `google-ai-studio` | $1.50 | $0.075 | $7.50 |
| ![](https://examples.aig.cloudflare.com/provider-icons/google/brand-475df4ceb2e4354e.svg)![](https://examples.aig.cloudflare.com/provider-icons/google/brand-dark-553c4f8d640e5a3c.svg) [Google ↗](https://ai.google/) | `google-vertex-ai` | $1.50 | $0.075 | $7.50 |

Token prices are in USD per 1M tokens.

## Usage

```ts
const response = await env.AI.run(
  'google/gemini-helium',
  {
    contents: [
      {
        parts: [
          {
            text: 'What are the key differences between optimistic and pessimistic concurrency control in distributed systems?',
          },
        ],
        role: 'user',
      },
    ],
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/gemini-helium",
  "input": {
    "contents": [
      {
        "parts": [
          {
            "text": "What are the key differences between optimistic and pessimistic concurrency control in distributed systems?"
          }
        ],
        "role": "user"
      }
    ]
  }
}'
```

```
In distributed systems, **optimistic concurrency control (OCC)** and **pessimistic concurrency control (PCC)** are two fundamentally different strategies for managing concurrent access to shared data and maintaining consistency.

Their core difference lies in **when** they handle conflicts: pessimistic control *prevents* conflicts before they happen, while optimistic control *detects and resolves* conflicts after they occur.

---

### 1. Core Philosophy & Mechanism

* **Pessimistic Concurrency Control (PCC)**
  * **Assumption:** Conflicts between concurrent operations are frequent.
  * **Mechanism:** A client acquires a **lock** (shared for reads, exclusive for writes) on a resource *before* reading or modifying it. In distributed systems, this is typically implemented via distributed lock managers (e.g., ZooKeeper, etcd) or protocols like Two-Phase Locking (2PL). Other clients attempting to access the locked resource must wait until the lock is released.

* **Optimistic Concurrency Control (OCC)**
  * **Assumption:** Conflicts are rare.
  * **Mechanism:** Clients proceed without acquiring locks. The execution happens in three phases:
    1. **Read:** Fetch data along with metadata (e.g., a version number, timestamp, or hash/ETag).
    2. **Modify:** Perform computations locally.
    3. **Validate & Commit:** Attempt to write the changes back only if the metadata matches what was originally read (often using atomic operations like *Compare-And-Swap*). If another client modified the data in the meantime, validation fails, and the transaction is aborted and typically retried.

---

### 2. Key Differences in Distributed Environments

| Dimension | Pessimistic (PCC) | Optimistic (OCC) |
| :--- | :--- | :--- |
| **Contention Handling** | Blocks other transactions using locks | Allows concurrent execution; aborts/retries on conflict |
| **Locking Overhead** | High (requires extra network round-trips to acquire/release locks) | None during read/modify phases |
| **Low Contention Performance** | Slower due to unnecessary lock coordination | Very fast; maximizes throughput and parallelism |
| **High Contention Performance** | Often better; avoids wasted work from repeated rollbacks | Degrades sharply due to retry storms ("thrashing") |
| **Deadlocks** | Possible (requires detection, prevention, or timeouts) | Impossible (no locks held), though *livelocks* or starvation can occur |
| **Fault Tolerance** | Fragile; if a node crashes or partitions while holding a lock, others stall unless leases/TTL timeouts are used | Resilient; a crashed client leaves no locks behind to block others |
| **Latency Sensitivity** | Poor for long-running or geographically distributed operations (locks held across WAN latency) | Better for long-lived user interactions (e.g., editing a form or document) |

---

### 3. Practical Considerations

#### Network Partitions and Crashes
In a distributed system, holding locks across machines is risky. With **PCC**, if a client acquires a lock and then crashes or loses network connectivity, the resource can become permanently unavailable. Distributed PCC implementations must rely on **leases** (locks with expiration times) and **fencing tokens** to prevent stale clients from corrupting data after their lease expires. **OCC** avoids blocking failures entirely since no state is locked across nodes during execution.

#### Wasted Work vs. Waiting
* **PCC** trades *concurrency* for predictability. If a transaction acquires its locks, it is guaranteed to succeed (barring hardware failure or deadlock abortion).
* **OCC** trades *predictability* for concurrency. It avoids locking bottlenecks, making it ideal for read-heavy workloads. However, if many clients modify the same "hot" key simultaneously, OCC wastes significant CPU and network resources computing changes that are repeatedly rejected.

---

### 4. Common Use Cases & Examples

* **Use Pessimistic Concurrency Control when:**
  * Contention is high (e.g., flash-sale inventory counters, high-frequency seat booking).
  * Rolling back or retrying an operation is expensive or impossible (e.g., charging a credit card).
  * Strong, strict serializability is required with minimal retry logic.
  * *Examples:* Traditional distributed relational databases using 2PL, distributed locks in etcd/ZooKeeper, leader election mechanisms.

* **Use Optimistic Concurrency Control when:**
  * Read-to-write ratios are high and conflicts are infrequent.
  * Operations span long durations or involve human interaction.
  * The system needs high availability and low latency across geo-distributed nodes.
  * *Examples:* HTTP APIs using `ETag` / `If-Match` headers, version-controlled databases (DynamoDB conditional writes, Elasticsearch version fields, MongoDB), and Google's Percolator/Spanner-style architectures (which often combine MVCC with optimistic reads or hybrid approaches).

*(Note: Many modern distributed databases use a **hybrid approach**, such as Multi-Version Concurrency Control (MVCC), allowing read-only transactions to proceed optimistically without locking while using locks or atomic validation for concurrent writes.)*
```

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "In distributed systems, **optimistic concurrency control (OCC)** and **pessimistic concurrency control (PCC)** are two fundamentally different strategies for managing concurrent access to shared data and maintaining consistency. \n\nTheir core difference lies in **when** they handle conflicts: pessimistic control *prevents* conflicts before they happen, while optimistic control *detects and resolves* conflicts after they occur.\n\n---\n\n### 1. Core Philosophy & Mechanism\n\n* **Pessimistic Concurrency Control (PCC)**\n  * **Assumption:** Conflicts between concurrent operations are frequent.\n  * **Mechanism:** A client acquires a **lock** (shared for reads, exclusive for writes) on a resource *before* reading or modifying it. In distributed systems, this is typically implemented via distributed lock managers (e.g., ZooKeeper, etcd) or protocols like Two-Phase Locking (2PL). Other clients attempting to access the locked resource must wait until the lock is released.\n\n* **Optimistic Concurrency Control (OCC)**\n  * **Assumption:** Conflicts are rare.\n  * **Mechanism:** Clients proceed without acquiring locks. The execution happens in three phases:\n    1. **Read:** Fetch data along with metadata (e.g., a version number, timestamp, or hash/ETag).\n    2. **Modify:** Perform computations locally.\n    3. **Validate & Commit:** Attempt to write the changes back only if the metadata matches what was originally read (often using atomic operations like *Compare-And-Swap*). If another client modified the data in the meantime, validation fails, and the transaction is aborted and typically retried.\n\n---\n\n### 2. Key Differences in Distributed Environments\n\n| Dimension | Pessimistic (PCC) | Optimistic (OCC) |\n| :--- | :--- | :--- |\n| **Contention Handling** | Blocks other transactions using locks | Allows concurrent execution; aborts/retries on conflict |\n| **Locking Overhead** | High (requires extra network round-trips to acquire/release locks) | None during read/modify phases |\n| **Low Contention Performance** | Slower due to unnecessary lock coordination | Very fast; maximizes throughput and parallelism |\n| **High Contention Performance** | Often better; avoids wasted work from repeated rollbacks | Degrades sharply due to retry storms (\"thrashing\") |\n| **Deadlocks** | Possible (requires detection, prevention, or timeouts) | Impossible (no locks held), though *livelocks* or starvation can occur |\n| **Fault Tolerance** | Fragile; if a node crashes or partitions while holding a lock, others stall unless leases/TTL timeouts are used | Resilient; a crashed client leaves no locks behind to block others |\n| **Latency Sensitivity** | Poor for long-running or geographically distributed operations (locks held across WAN latency) | Better for long-lived user interactions (e.g., editing a form or document) |\n\n---\n\n### 3. Practical Considerations\n\n#### Network Partitions and Crashes\nIn a distributed system, holding locks across machines is risky. With **PCC**, if a client acquires a lock and then crashes or loses network connectivity, the resource can become permanently unavailable. Distributed PCC implementations must rely on **leases** (locks with expiration times) and **fencing tokens** to prevent stale clients from corrupting data after their lease expires. **OCC** avoids blocking failures entirely since no state is locked across nodes during execution.\n\n#### Wasted Work vs. Waiting\n* **PCC** trades *concurrency* for predictability. If a transaction acquires its locks, it is guaranteed to succeed (barring hardware failure or deadlock abortion).\n* **OCC** trades *predictability* for concurrency. It avoids locking bottlenecks, making it ideal for read-heavy workloads. However, if many clients modify the same \"hot\" key simultaneously, OCC wastes significant CPU and network resources computing changes that are repeatedly rejected.\n\n---\n\n### 4. Common Use Cases & Examples\n\n* **Use Pessimistic Concurrency Control when:**\n  * Contention is high (e.g., flash-sale inventory counters, high-frequency seat booking).\n  * Rolling back or retrying an operation is expensive or impossible (e.g., charging a credit card).\n  * Strong, strict serializability is required with minimal retry logic.\n  * *Examples:* Traditional distributed relational databases using 2PL, distributed locks in etcd/ZooKeeper, leader election mechanisms.\n\n* **Use Optimistic Concurrency Control when:**\n  * Read-to-write ratios are high and conflicts are infrequent.\n  * Operations span long durations or involve human interaction.\n  * The system needs high availability and low latency across geo-distributed nodes.\n  * *Examples:* HTTP APIs using `ETag` / `If-Match` headers, version-controlled databases (DynamoDB conditional writes, Elasticsearch version fields, MongoDB), and Google's Percolator/Spanner-style architectures (which often combine MVCC with optimistic reads or hybrid approaches).\n\n*(Note: Many modern distributed databases use a **hybrid approach**, such as Multi-Version Concurrency Control (MVCC), allowing read-only transactions to proceed optimistically without locking while using locks or atomic validation for concurrent writes.)*",
            "thoughtSignature": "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"
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "usageMetadata": {
    "
... response truncated ...
```

## Examples

<details>

<summary>**Agentic Coding** — Coding task with a system instruction</summary>



```ts
const response = await env.AI.run(
  'google/gemini-helium',
  {
    contents: [
      {
        parts: [
          { text: 'Write a Python function that merges two sorted lists into one sorted list.' },
        ],
        role: 'user',
      },
    ],
    systemInstruction: {
      parts: [
        {
          text: 'You are an expert software engineering agent. Write concise, correct, well-documented code.',
        },
      ],
    },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/gemini-helium",
  "input": {
    "contents": [
      {
        "parts": [
          {
            "text": "Write a Python function that merges two sorted lists into one sorted list."
          }
        ],
        "role": "user"
      }
    ],
    "systemInstruction": {
      "parts": [
        {
          "text": "You are an expert software engineering agent. Write concise, correct, well-documented code."
        }
      ]
    }
  }
}'
```

````
Here is a Python function that merges two sorted lists using the two-pointer technique in $O(n + m)$ time and $O(n + m)$ space:

```python
from typing import TypeVar

T = TypeVar("T")


def merge_sorted_lists(list1: list[T], list2: list[T]) -> list[T]:
    """Merge two sorted lists into a single new sorted list.

    Args:
        list1: A list sorted in ascending order.
        list2: A list sorted in ascending order.

    Returns:
        A new list containing all elements from list1 and list2 in ascending order.
    """
    merged: list[T] = []
    i = j = 0

    while i < len(list1) and j < len(list2):
        if list1[i] <= list2[j]:
            merged.append(list1[i])
            i += 1
        else:
            merged.append(list2[j])
            j += 1

    # Append any remaining elements from either list
    merged.extend(list1[i:])
    merged.extend(list2[j:])

    return merged
```

### Example Usage

```python
print(merge_sorted_lists([1, 3, 5], [2, 4, 6]))  # [1, 2, 3, 4, 5, 6]
print(merge_sorted_lists([1, 2, 2], [2, 3]))     # [1, 2, 2, 2, 3]
print(merge_sorted_lists([], [1, 2, 3]))         # [1, 2, 3]
```

> **Note:** In production code, you can also use the standard library's `heapq.merge`:
> ```python
> import heapq
> merged = list(heapq.merge(list1, list2))
> ```
> It achieves the same $O(n + m)$ time complexity and works lazily over any number of sorted iterables.
````

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "Here is a Python function that merges two sorted lists using the two-pointer technique in $O(n + m)$ time and $O(n + m)$ space:\n\n```python\nfrom typing import TypeVar\n\nT = TypeVar(\"T\")\n\n\ndef merge_sorted_lists(list1: list[T], list2: list[T]) -> list[T]:\n    \"\"\"Merge two sorted lists into a single new sorted list.\n\n    Args:\n        list1: A list sorted in ascending order.\n        list2: A list sorted in ascending order.\n\n    Returns:\n        A new list containing all elements from list1 and list2 in ascending order.\n    \"\"\"\n    merged: list[T] = []\n    i = j = 0\n\n    while i < len(list1) and j < len(list2):\n        if list1[i] <= list2[j]:\n            merged.append(list1[i])\n            i += 1\n        else:\n            merged.append(list2[j])\n            j += 1\n\n    # Append any remaining elements from either list\n    merged.extend(list1[i:])\n    merged.extend(list2[j:])\n\n    return merged\n```\n\n### Example Usage\n\n```python\nprint(merge_sorted_lists([1, 3, 5], [2, 4, 6]))  # [1, 2, 3, 4, 5, 6]\nprint(merge_sorted_lists([1, 2, 2], [2, 3]))     # [1, 2, 2, 2, 3]\nprint(merge_sorted_lists([], [1, 2, 3]))         # [1, 2, 3]\n```\n\n> **Note:** In production code, you can also use the standard library's `heapq.merge`:\n> ```python\n> import heapq\n> merged = list(heapq.merge(list1, list2))\n> ```\n> It achieves the same $O(n + m)$ time complexity and works lazily over any number of sorted iterables.",
            "thoughtSignature": "EuEJCt4JAVjVB3uOH/i7xImqaahBRjNB7YVe9cy7S18Du0RpSqoKBWXrUNstkUUgYhgH2yyqt05teRcuZ/VDL8J+VKSD+BoRdA9Cc3px3GvhY1koM7hgumoCDKeWPfcf8uFijEc8+TPOTdA80OfGtFGii67JOjsn+ba0VGDNDH4SojYC7oxs6GAPsrHckHPp9Gyp2WyGe1cpx7MJug/so/JaiYqcEEnuI9MPSbol+QWu+GlU5VdOsgq9krQm9X9bneu5ypWzLguX5WMGvEzkWFw8+BkLYoNHvr7LXsWjo4QdXioO+dLGDQ6i4n/BzNIv7Kox27KVy4XHZ8TpsJPhzVFZuH35wnMpyM0zhSkBnjPwZS5U5wGfwqqWX0iY4sOQRtO8aoGMllXjOSVWHJU1Q7hk3fgwFlSa6YPfRnu6hC3o25CRgTD/FoOtRN24m33owOUFqv6n2//3gdw3Pm0e2lQmv3GOWXfXc9seQv8StDeFhg1gsIFIoefXu2/DM4rJcq6nyMzYruFRTlg/rqNpovLL2BLSNLPWv87GBZjK7o7895f9j/5qqI60L4mCTpylXoWdqz/K8wGIBplZ3ML/RidmQjNCKrxq87CCfd6/PKb3BdXu03aTwyUPUb+FI6dTwtxwOoFePUsjFzKkUJ8Z4pMzjzIeJ40m6NBsYgjtpvYnaC7Ty6VvNSawz/cDyrFCvrJ8f4cESJ4ZSwsy9m/x64Wmmob6YF+44T2Rodrov035SFXjcl0eKiTqXqZRX627Q6Se3Fkff63v3Q4bRYSSzSoGLGWPrTKOzQ6cMcP4vY7bGy05Nx2agGotjvdh1bYvAhvNsXXVOFhBiG9bCmXif9KeLsnpWeRGKvcXQ7qJVDj2psBDS9475dbfbXLB/rSaB5g1DX4FrT7ktceWBrzmVIESMOKszsjLw/qWz7TwptEzsXiAasgXhW8ZjPmwAFR4/w/1D44l1h9W38kdCFpNpyxTCrUEnirUMDx8OpwdxdU0NR/aRHoZSC8pT20ndA/6sVOaW2M5CYnFn0jdwsHmV8TzOSq49yOhagiLXIxr8S4UGvgxmCq6AP5bWEz4K4iKqlr+Zo/CcArzXR1Lvu/4+IgpUPVlIuCQsdQZ0cXTDqUt14eemiE/1Wia1XrGH3xqt58/l6P8TrUsanAzSvtoeiaV8ouTqrw6Fq0JCKmdABBQMEf/ZN8LTB9BfTqqzL8eXCsGj3nv8Spiv8GKIOfbQQdjoKN6wGcggJepMUwc7L7v8OG4hDSsKNKR9yYiBeqY6uHxBCBjdcGLCWpMHYP+B1tn/m0OsfnnvUKncdmY1JNkzGrfoT1WPpIDcQnJ+jrDny+DQOUoW/fWOAsZowAYtB4deFjy16t66y3mZcsnV8ZvR8vqREOMLBHxFRTaSXiJE51Ya48Gy5WTK5ewWE52LGfZ2HFfrf7mN6ceqwQ2UdJoY9E4877n3hdO//3lzrj3C69R2zpW7EvQnAmivlkq04a6cDtVekP7sYS3yHrcc5YchrCK+XG4mo+DyW6zpNMcMGzBmO5enjE2ONCMb3z+Pvx0U1+BnOEPUkGAFliZvdFw9mbaLKshz4rjAfqZ86/1NKaE8MGk68ui+9ro6VVoIONJPthyGsTdgpG2vITz8FLbQX3bdAH7ciTGezFVBKtibCFAww=="
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0,
      "citationMetadata": {
        "citationSources": [
          {
            "startIndex": 606,
            "endIndex": 924,
            "uri": "https://github.com/s-m-quadri/geca-labs",
            "license": "GPL - 3.0"
          }
        ]
      }
    }
  ],
  "usageMetadata": {
    "promptTokenCount": 71,
    "candidatesTokenCount": 474,
    "totalTokenCount": 814,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 71
      }
    ],
    "candidatesTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 474
      }
    ],
    "thoughtsTokenCount": 269,
    "serviceTier": "standard"
  },
  "modelVersion": "gemini-helium",
  "responseId": "028la8erOY-IqtsPx5WP6Qc"
}
```

</details>

<details>

<summary>**Structured Output (Minimal Thinking)** — Low-latency structured JSON output with thinkingLevel set to minimal</summary>



```ts
const response = await env.AI.run(
  'google/gemini-helium',
  {
    contents: [
      {
        parts: [
          { text: 'Classify the sentiment of: "Shipping was fast and the build quality is solid."' },
        ],
        role: 'user',
      },
    ],
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        properties: {
          confidence: { type: 'number' },
          sentiment: { enum: ['positive', 'neutral', 'negative'], type: 'string' },
        },
        required: ['sentiment', 'confidence'],
        type: 'object',
      },
      thinkingConfig: { thinkingLevel: 'minimal' },
    },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/gemini-helium",
  "input": {
    "contents": [
      {
        "parts": [
          {
            "text": "Classify the sentiment of: \"Shipping was fast and the build quality is solid.\""
          }
        ],
        "role": "user"
      }
    ],
    "generationConfig": {
      "responseMimeType": "application/json",
      "responseSchema": {
        "properties": {
          "confidence": {
            "type": "number"
          },
          "sentiment": {
            "enum": [
              "positive",
              "neutral",
              "negative"
            ],
            "type": "string"
          }
        },
        "required": [
          "sentiment",
          "confidence"
        ],
        "type": "object"
      },
      "thinkingConfig": {
        "thinkingLevel": "minimal"
      }
    }
  }
}'
```

```
{
  "sentiment": "positive",
  "confidence": 0.98
}
```

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "{\n  \"sentiment\": \"positive\",\n  \"confidence\": 0.98\n}",
            "thoughtSignature": "EqcBCqQBAVjVB3vvlapw2iERjOSNiL5IhprDMIbsS3AEvBi2H5qL7zoznf2j9xe4iWjJC4L+8CU708x/qY7gGOUmvaWJwJrHvwTGpVKh3IBejmSOApkxgH7QZyaJ/Ibzf0rUqyVn1+Mw+4xPZIn7kvfZK7cFWdGieOPs3OQNNbo4mBc+wmU9iMNr9O74hmXYc/mFPDZJVzkI5rKT/QeqbPXeC3K3P6mD5ls="
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "usageMetadata": {
    "promptTokenCount": 234,
    "candidatesTokenCount": 34,
    "totalTokenCount": 268,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 234
      }
    ],
    "candidatesTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 34
      }
    ],
    "serviceTier": "standard"
  },
  "modelVersion": "gemini-helium",
  "responseId": "1m8la9DRN_SkmtkPyOvO0QY"
}
```

</details>

<details>

<summary>**Spatial Reasoning** — A reasoning puzzle with thinkingLevel set to high</summary>



```ts
const response = await env.AI.run(
  'google/gemini-helium',
  {
    contents: [
      {
        parts: [
          {
            text: 'A cube is painted red on all faces, then cut into 27 equal smaller cubes. How many of the smaller cubes have exactly two red faces?',
          },
        ],
        role: 'user',
      },
    ],
    generationConfig: { thinkingConfig: { thinkingLevel: 'high' } },
  },
)
console.log(response)
```

```bash
curl https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
  "model": "google/gemini-helium",
  "input": {
    "contents": [
      {
        "parts": [
          {
            "text": "A cube is painted red on all faces, then cut into 27 equal smaller cubes. How many of the smaller cubes have exactly two red faces?"
          }
        ],
        "role": "user"
      }
    ],
    "generationConfig": {
      "thinkingConfig": {
        "thinkingLevel": "high"
      }
    }
  }
}'
```

```
**12** smaller cubes have exactly two red faces.

### Explanation:
Cutting the cube into 27 equal smaller cubes creates a $3 \times 3 \times 3$ grid. The smaller cubes with exactly two painted faces are located along the **edges** of the original cube, excluding the corners:

* A cube has **12 edges**.
* Each edge is made of 3 smaller cubes: 2 corner cubes (3 red faces) and **1 middle cube** (2 red faces).

$$12 \text{ edges} \times 1 \text{ cube per edge} = 12 \text{ cubes}$$

*(For verification: 8 corner cubes have 3 red faces, 12 edge cubes have 2, 6 face-center cubes have 1, and 1 hidden interior cube has 0 — totaling $8 + 12 + 6 + 1 = 27$.)*
```

```json
{
  "candidates": [
    {
      "content": {
        "parts": [
          {
            "text": "**12** smaller cubes have exactly two red faces.\n\n### Explanation:\nCutting the cube into 27 equal smaller cubes creates a $3 \\times 3 \\times 3$ grid. The smaller cubes with exactly two painted faces are located along the **edges** of the original cube, excluding the corners:\n\n* A cube has **12 edges**.\n* Each edge is made of 3 smaller cubes: 2 corner cubes (3 red faces) and **1 middle cube** (2 red faces).\n\n$$12 \\text{ edges} \\times 1 \\text{ cube per edge} = 12 \\text{ cubes}$$\n\n*(For verification: 8 corner cubes have 3 red faces, 12 edge cubes have 2, 6 face-center cubes have 1, and 1 hidden interior cube has 0 — totaling $8 + 12 + 6 + 1 = 27$.)*",
            "thoughtSignature": "EsAMCr0MAVjVB3vhj9lcaunZDTNX2m8fva7mvBqi8zVgOeNE97LI1QAAOgsX0j5cvmmeY0mex4RgASuwc+zn4giCQ5jtiigb7UfSGZbxq6tfGenGDHNl39tIgOO//sUaF9dj70IWOdojRMF2fzcA3naJ+pp8bWm31voO1IYbMQmY/P3aWCIfH9FsMWSbSZDrZU7TPO5QsYr2LifOqWEKc24u4as8SU/7Jf2XnIuMuupi9A+3H51P3O76YQiK95wNQxaIsX9AkjNJv8E2PJZzGW94utnvpF/Xu4V75TK+emDN5c1aFJiKjs4hOt0wRxSWK+xLsgT1hn1Ia1fBBp30WIh5m7dVy4Tbhcc923BwUDblqv6Zw+Sc9zAGOBk02gZ49LAtGvpIfo+kXCqbJjc7lWl13KLmP0V3pNCM35eHFJ9PHsP4wPzEz9Tp/yd17s/6ewc8Blz4M9MPiTDunnshreBPDQJcoPz0s/J3lcMdV1lT++Iei5HHjhWx51IixyRnfeXtXR+t1/UljnqFShfjramZuFB58rFfzCIOxe77VqapdNSOIx0r1FEzYN575h202aWzxIRjzGUFqMSAG6oRXv4nssrbVa92hXtMEtMkMdiJxGEQkefDhGrhFL+y0k/nWaAyd8T0ZM/OrBiZb3yEO80vOsoibkH0smkDZ1f6O1UijI/2bR92g3ATUDE6qq98N6uViKNBvEZtBA4w5uAmvurhNQ4iGUdOHqQFUcb5HRhSAjoa0k/ECaavGN4z77WPZ5YiUI0SzLa7Ocg2xmRlspPWq79EHuhp6fbSZEYGrBTNTZpXXPETdZVGaoWhLegsSupGNw/Ad9FivAwSOjGXRfe2wUflbrPE9bUapl202CPOPLG0GkOH3jGfxi0lxhWwtMLz+RGm/5BHMEbqpm/gCBdTX52o+jfXAZhNSFE2XjU/cN31U6HITh7511BQtGJvLu3BN+vwFKv0kZETJGormt/9FpftliATJuwVV3vID6m8nkiT1qzj44qWI94n1C85GNinj3TFD7e30JZkQuENifHcZSEggUujsTMV6bwJ2hvlRMpalt/5ZD+pz1/kAXpXiSouu3B5IdSMVFSHFa/Cp6otXODHCdz3Qf6V24F9hl7SqLQLUKf7kj9AzLlt8L/2j3gk2nnw+HZSSP2yt+GhBHO+8Fq/A7jPm9gOc86vxJWp8rd44ddeTW2Cdao4KChbUp2WNYv/qbgk1/bNlSOj7pF7GqScfrvGm6+ot6rIpEvFYttSXdyvFN7rbzXS2l4Mp7qoxyYzuN1q4Pc3cBUVjzja/6r6xM2aWeCxpdL0f7WI/LsWN/0jSYpubkBff6sdcNJspc6PCYyrCwvQ/DW3EEml0Ckp4Aril9gRMyN/iH8m/kTZEIOipHckKZuOGD9Nfp/CpsYBd0t/v2xLWM7Plnbe2vG7suUUfI+w3xFHGmGPxHQqV/HQz029t2aBQfVn3Urczn9Wo+KSoZaD3//vXC6amt/P/pqBvOrP5317uYtjEV0A4SsWfD63iXX8D9NarrzWa098UKaprxPf6pmZtdU2nNe1izSotI4UXslMbZppNnM0KgKFRZBsw4y+IInYrXuqQbzI3sNkxcK3LuIDFl7G2BtUaULxGW5oHl78fO4u99bDAlkRocXC4m+Ze+swBOQDycbe8lobFWzjysKbu76Sdv4rbgCfacTD6RkBSGGbmPrFGLRhNnQ93sP+Dal7V4AORir7AuGWBKRY6nDYtgOQk52Ff8UVOVW9bKueP/IdgqjkeYYeII4ob9W1+Rcm9Fr8esjEkTtGuJKNh1yprxoW/R0BJc18I13WqXHMPnQCePqEvoZtnSal2zZRDLB1XIXWnjxBoafWsRifZgz2qoyoVI6yeLvVEcVvv7JMPEX2Su/oPfj3M9qchloKhz40IsQUwI2JW5Yx9eFvXi924s2gkl6UsQIhkStfOG3OO1utPivTot1WyyBZhLqQHUJ+zMhrhOLUONyAgkppeN8STW5eLArLWF2txcX8YOdqunZqWwsESY0YRf3UlyUIaG/etWB8JCpDemUDmDnjZ/dnjeYLmOnYIxb6S1OiwWqTy7Tj6uwfzPULF6YvZFQju2dbz8ufp0HQ/59iEi/9gsKnOk3Etw=="
          }
        ],
        "role": "model"
      },
      "finishReason": "STOP",
      "index": 0
    }
  ],
  "usageMetadata": {
    "promptTokenCount": 65,
    "candidatesTokenCount": 202,
    "totalTokenCount": 732,
    "promptTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 65
      }
    ],
    "candidatesTokensDetails": [
      {
        "modality": "TEXT",
        "tokenCount": 202
      }
    ],
    "thoughtsTokenCount": 465,
    "serviceTier": "standard"
  },
  "modelVersion": "gemini-helium",
  "responseId": "128la-bnO8zSz7IPwJbMqAk"
}
```

</details>

## Parameters

Schema variant

Generate ContentChat Completions

▶contents\[]

`array`required

▶systemInstruction{}

`object`

▶generationConfig{}

`object`

▶safetySettings\[]

`array`

▶tools\[]

`array`

toolConfig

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

▶candidates\[]

`array`

▶usageMetadata{}

`object`

modelVersion

`string`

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

## API Schemas (Raw)

Input [Open](https://developers.cloudflare.com/ai/models/google/gemini-helium/schema-input.json) [Download](https://developers.cloudflare.com/ai/models/google/gemini-helium/schema-input.json)

Output [Open](https://developers.cloudflare.com/ai/models/google/gemini-helium/schema-output.json) [Download](https://developers.cloudflare.com/ai/models/google/gemini-helium/schema-output.json)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/ai/models/google/gemini-helium/#page","headline":"Gemini Helium","description":"Gemini Helium is Google's successor to Gemini 4 Hydrogen, combining strong coding, reasoning, and agentic performance with five configurable thinking levels across a 1M-token context window.","url":"https://developers.cloudflare.com/ai/models/google/gemini-helium/","inLanguage":"en","image":"https://developers.cloudflare.com/og-docs.png","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
