---
name: aws-bedrock-docs
description: Use when integrating Amazon Bedrock hosted inference, choosing bedrock-runtime or bedrock-mantle, calling Converse or OpenAI-compatible Responses, or checking model compatibility, lifecycle, regional quotas, and pricing.
---

# Amazon Bedrock Developer Documentation

Curated official [Amazon Bedrock User Guide](https://docs.aws.amazon.com/bedrock/latest/userguide/llms.txt), API Reference, and AWS General Reference.

1. Check the [API compatibility matrix](references/bedrock/latest/userguide/models-api-compatibility.md) and the provider's [model card](references/bedrock/latest/userguide/model-cards.md). The matrix combines endpoint families; confirm the chosen model, region, and endpoint together.
2. For requests and errors, read [Converse](references/bedrock/latest/APIReference/API_runtime_Converse.md) or [Responses](references/bedrock/latest/userguide/inference-responses-api.md). Verify endpoint and authentication requirements rather than treating `bedrock-runtime` and `bedrock-mantle` as interchangeable.
3. Consult the [lifecycle policy](references/bedrock/latest/userguide/model-lifecycle.md), [legacy lifecycle schedule](references/bedrock/latest/userguide/model-lifecycle-legacy.md), [document history](references/bedrock/latest/userguide/bedrock-ug-doc-history.md), and [endpoints and quotas](references/general/latest/gr/bedrock.md). For prices, use [Amazon Bedrock pricing](https://aws.amazon.com/bedrock/pricing/) or the official [Bedrock offer index](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonBedrock/current/region_index.json). Pricing feeds are not mirrored here.

See the [reference index](references/index.md) for exact upstream URLs.
