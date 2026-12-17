# Cross-provider model catalog sources

Use these third-party catalogs to find candidate model IDs, list prices, and context limits across providers.

- LiteLLM uses a [model cost map](https://docs.litellm.ai/docs/proxy/model_cost_map) for its own estimates and model metadata. Consult the [raw JSON](https://raw.githubusercontent.com/BerriAI/litellm/main/model_prices_and_context_window.json) when investigating how LiteLLM identifies or prices a model.
- models.dev offers a [public JSON catalog](https://models.dev/api.json) for comparisons by provider and model. See the [upstream repository](https://github.com/anomalyco/models.dev) for provenance and contribution details.

Record the source, retrieval date, provider, model ID, price unit, and context or output limit you used. Before relying on any entry for billing or integration, confirm the exact model, deployment, region, billing tier, and limits in the provider's own documentation. Treat absent values as unknown.
