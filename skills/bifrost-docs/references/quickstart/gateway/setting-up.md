---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.getbifrost.ai/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Setting Up

> Get Bifrost running as an HTTP API gateway in 30 seconds with zero configuration. Perfect for any programming language.

![Bifrost Gateway Installation](https://mintcdn.com/bifrost/rSCLqSryHy0FlOS5/media/getting-started.png?fit=max\&auto=format\&n=rSCLqSryHy0FlOS5\&q=85\&s=a514276862de03a67ce2ca85e27448a1)

## 30-Second Setup

Get Bifrost running as a blazing-fast HTTP API gateway with **zero configuration**. Connect to any AI provider (OpenAI, Anthropic, Bedrock, and more) through a unified API that follows **OpenAI request/response format**.

### 1. Choose Your Setup Method

Both options work perfectly - choose what fits your workflow:

#### NPX Binary

<video width="100%" controls>
  <source src="https://github.com/maximhq/bifrost/raw/refs/heads/main/docs/media/run-npx.mp4" type="video/mp4" />

  Your browser does not support the video tag.
</video>

```bash theme={null}
# Install and run locally
npx -y @maximhq/bifrost

# Install a specific version
npx -y @maximhq/bifrost --transport-version v2.4.0
```

#### Docker

```bash theme={null}
# Pull and run Bifrost HTTP API
docker pull maximhq/bifrost
docker run -p 8080:8080 maximhq/bifrost

# Pull a specific version
docker pull maximhq/bifrost:v2.4.0
docker pull maximhq/bifrost:v2.4.0-amd64
docker pull maximhq/bifrost:v2.4.0-arm64
```

**For Data Persistence**

```bash theme={null}
# For configuration persistence across restarts
docker run -p 8080:8080 -v $(pwd)/data:/app/data maximhq/bifrost
```

> [!WARNING]
>
> These unversioned commands are for local evaluation. For a hosted or production deployment, pin an image version, enable authentication (the first admin account needs a [setup token](#protect-the-dashboard)) and TLS, and choose durable storage using the [deployment support matrix](https://docs.getbifrost.ai/deployment-guides/overview.md).

### 2. Configuration Flags

| Flag | Default | NPX | Docker | Description |
| - | - | - | - | - |
| port | 8080 | `-port 8080` | `-e APP_PORT=8080 -p 8080:8080` | HTTP server port |
| host | localhost | `-host 0.0.0.0` | `-e APP_HOST=0.0.0.0` | Host to bind server to |
| log-level | info | `-log-level info` | `-e LOG_LEVEL=info` | Log level (debug, info, warn, error) |
| log-style | json | `-log-style json` | `-e LOG_STYLE=json` | Log style (pretty, json) |

**Understanding App Directory**

The `-app-dir` flag determines where Bifrost stores all its data:

```bash theme={null}
# Specify custom directory
npx -y @maximhq/bifrost -app-dir ./my-bifrost-data

# If not specified, creates in your OS config directory:
# • Linux/macOS: ~/.config/bifrost
# • Windows: %APPDATA%\bifrost
```

**What's stored in app-dir:**

* `config.json` - Configuration file (optional)
* `config.db` - SQLite database for UI configuration
* `logs.db` - Request logs database

**Note:** When using Bifrost via Docker, the volume you mount will be used as the app-dir.

### 3. Open the Web Interface

Navigate to **[http://localhost:8080](http://localhost:8080)** in your browser:

```bash theme={null}
# macOS
open http://localhost:8080

# Linux
xdg-open http://localhost:8080

# Windows
start http://localhost:8080
```

🖥️ **The Web UI provides:**

* **Visual provider setup** - Add API keys with clicks, not code
* **Real-time configuration** - Changes apply immediately
* **Live monitoring** - Request logs, metrics, and analytics
* **Governance management** - Virtual keys, usage budgets, and more

### 4. Test Your First API Call

```bash theme={null}
curl -X POST http://localhost:8080/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "openai/gpt-4o-mini",
    "messages": [{"role": "user", "content": "Hello, Bifrost!"}]
  }'
```

**🎉 That's it!** Bifrost is running and ready to route AI requests.

### What Just Happened?

1. **Zero Configuration Start**: Bifrost launched without any config files - everything can be configured through the Web UI or API
2. **OpenAI-Compatible API**: All Bifrost APIs follow OpenAI request/response format for seamless integration
3. **Unified API Endpoint**: `/v1/chat/completions` works with any provider (OpenAI, Anthropic, Bedrock, etc.)
4. **Provider Resolution**: `openai/gpt-4o-mini` tells Bifrost to use OpenAI's GPT-4o Mini model. You can also use bare model names like `gpt-4o-mini`, Bifrost will automatically resolve the provider via the [Model Catalog](../../providers/provider-routing.md#default-provider-resolution)
5. **Automatic Routing**: Bifrost handles authentication, rate limiting, and request routing automatically

### Protect the Dashboard

A fresh Bifrost instance has no password. Anyone who can reach the port can open the dashboard and the admin API. Add a password before you expose Bifrost beyond your own machine.

Running Bifrost without a password is allowed. But the moment you create the first admin account, a **setup token is required**. You pick the value and set it **before you start Bifrost**. If no setup token is set, Bifrost rejects the request to create the admin account.

```bash theme={null}
# Generate a random token and keep it somewhere safe
export BIFROST_SETUP_TOKEN=$(openssl rand -hex 32)

# NPX
npx -y @maximhq/bifrost

# Docker
docker run -p 8080:8080 -v $(pwd)/data:/app/data -e BIFROST_SETUP_TOKEN maximhq/bifrost
```

Then, in the dashboard:

1. Go to **Workspace** → **Config** → **Security**
2. Turn on **Password protect the dashboard**
3. Enter an admin username and password
4. Paste your token into the **Setup token** field and save

> [!NOTE]
>
> The token is only checked when the first admin account is created. Bifrost never stores it or writes it to logs, and it stops mattering once the account exists. If you forgot to set it, stop Bifrost and start it again with `BIFROST_SETUP_TOKEN` set. You can also set `setup_token` in `config.json`. See [Setting up auth](https://docs.getbifrost.ai/quickstart/gateway/setting-up-auth.md) for the full steps.

***

## Configuration Modes

Bifrost has two user-facing configuration modes:

| Mode | When to use it | Behavior |
| - | - | - |
| Web UI / database | You want to manage configuration from the dashboard or management API | Bifrost stores configuration in SQLite or PostgreSQL. If `config.json` is also present, it seeds or reconciles the database at startup. |
| File-only `config.json` | You want declarative, restart-based configuration with no config database | Bifrost loads configuration from the file at startup. Config-backed UI/API edits are unavailable and file changes require restart. |

> [!NOTE]
>
> Omitting `config_store` does **not** mean file-only mode. If `config.json` exists and `config_store` is omitted, Bifrost creates the default SQLite config store and treats the file as DB-backed startup configuration. Set `config_store.enabled: false` only when the file should be the only configuration source.

**How DB-backed `config.json` interacts with database state:**

* Entities defined in `config.json` are stored with a
  content-based hash on first load.
* Changes made later through the UI or API are persisted to the
  database and survive pod restarts, scale-ups, and redeployments.
* Re-applying the same
  `config.json` does not overwrite those database changes, because the content hash is unchanged. If
  you edit an entity directly in `config.json`, its hash changes and the file-based definition
  overwrites the database copy.
* Set `source_of_truth: "config.json"` only when explicitly present file sections should replace
  matching DB state on startup. Missing sections leave DB rows untouched; present empty sections can
  prune matching DB rows.

For the full reconciliation rules, see [Source of Truth & Reconciliation](https://docs.getbifrost.ai/deployment-guides/config-json/source-of-truth.md).

### Mode 1: Web UI / Database Configuration

![Configuration via UI](https://mintcdn.com/bifrost/QhwzFTmnYXQflIop/media/ui-config.png?fit=max\&auto=format\&n=QhwzFTmnYXQflIop\&q=85\&s=a5a6b541a908b8d90d0984886befdc03)

**When the UI is available:**

* No `config.json` file exists (Bifrost auto-creates SQLite database)
* `config.json` exists with `config_store` omitted or enabled

### Optional: DB-backed config.json

> [!NOTE]
>
> You can view entire config schema [here](https://www.getbifrost.ai/schema)

**When to use:** Bootstrap from file, then keep runtime UI/API configuration available.

Create `config.json` in your app directory:

```json theme={null}
{
  "$schema": "https://www.getbifrost.ai/schema",
  "client": {
    "drop_excess_requests": false
  },
  "providers": {
    "openai": {
      "keys": [
        {
          "name": "openai-key-1",
          "value": "env.OPENAI_API_KEY",
          "models": ["gpt-4o-mini", "gpt-4o"],
          "weight": 1.0
        }
      ]
    }
  },
  "config_store": {
    "enabled": true,
    "type": "sqlite",
    "config": {
      "path": "./config.db"
    }
  }
}
```

**With `config_store` omitted or enabled:**

* **UI is enabled** - full real-time configuration via web interface
* **Database check** - Bifrost reconciles `config.json` against the config store using a content-based hash per entity
  * **Empty DB**: Bootstraps database with `config.json` settings, then uses DB for runtime reads
  * **Existing DB**: Compares each entity's file hash to the stored `ConfigHash`. In default split mode, unchanged file-backed entities keep the DB copy so UI/API edits are preserved. If you edit that entity in `config.json`, the file definition overwrites the DB copy for that entity.
* **Persistent storage** - all changes saved to database immediately

### Mode 2: File-only config.json

**When to use:** Advanced setups, GitOps workflows, or when UI is not needed.

Set `config_store.enabled` to `false` when `config.json` should be the only configuration source:

```json theme={null}
{
  "$schema": "https://www.getbifrost.ai/schema",
  "providers": {
    "openai": {
      "keys": [
        {
          "name": "openai-key-1",
          "value": "env.OPENAI_API_KEY",
          "models": ["gpt-4o-mini", "gpt-4o"],
          "weight": 1.0
        }
      ]
    }
  },
  "config_store": {
    "enabled": false
  }
}
```

* **Config UI/API edits are unavailable** - no config store is initialized
* **Read-only file** - Bifrost never modifies `config.json`
* **Memory-only config** - settings are loaded into memory at startup
* **Restart required** - changes to `config.json` apply after restart

**The Three Stores Explained:**

* **Config Store**: Stores provider configs, API keys, MCP settings - Required for UI functionality
* **Logs Store**: Stores request logs shown in UI - Optional, can be disabled
* **Vector Store**: Used for semantic caching - Optional, can be disabled

## PostgreSQL UTF8 Requirement

> [!NOTE]
>
> The minimum PostgreSQL version required is 16 or above.

> [!NOTE]
>
> For the log store, Bifrost creates materialized views to improve analytics performance. Ensure
> that the PostgreSQL user has the necessary permissions to perform these operations on the target
> schema.

> [!NOTE]
>
> If you are behind PgBouncer in transaction pooling mode, RDS Proxy or any proxy that does not guarantee session affinity, Bifrost migrations may fail due to concurrent session locking issues.

If you use PostgreSQL for `config_store` or `logs_store`, the target database must use `UTF8` encoding.

Use `template0` when creating the database so PostgreSQL applies UTF8 and locale settings explicitly:

```sql theme={null}
CREATE DATABASE bifrost
  WITH TEMPLATE template0
       ENCODING 'UTF8'
       LC_COLLATE '<your-locale>'
       LC_CTYPE '<your-locale>';
```

Use locale names that exist in your Postgres image/host (for example, `en_US.UTF-8`, `C.UTF-8`, or another installed UTF-8 locale).

Verify the database encoding:

```sql theme={null}
SELECT datname, pg_encoding_to_char(encoding) AS encoding
FROM pg_database
WHERE datname = 'bifrost';
```

If the database is not UTF8, Bifrost startup/migrations can fail with:

```text theme={null}
simple protocol queries must be run with client_encoding=UTF8
```

If you already created a SQL\_ASCII database, create a new UTF8 database and update your Bifrost DB config to point to it.

***

## Next Steps

Now that you have Bifrost running, explore these focused guides:

### Essential Topics

* **[Provider Configuration](provider-configuration.md)** - Multiple providers, automatic failovers & load balancing
* **[Integrations](https://docs.getbifrost.ai/integrations/what-is-an-integration.md)** - Drop-in replacements for OpenAI, Anthropic, and GenAI SDKs
* **[Multimodal Support](https://docs.getbifrost.ai/quickstart/gateway/multimodal.md)** - Support for text, images, audio, and streaming, all behind a common interface.

### Advanced Topics

* **[Tracing](https://docs.getbifrost.ai/features/observability/default.md)** - Logging requests for monitoring and debugging
* **[MCP Tools](https://docs.getbifrost.ai/mcp/overview.md)** - Enable AI models to use external tools (filesystem, web search, databases)
* **[Governance](../../features/governance/virtual-keys.md)** - Usage tracking, rate limiting, and cost control
* **[Deployment](https://docs.getbifrost.ai/deployment-guides/k8s.md)** - Production setup and scaling

***

**Happy building with Bifrost!** 🚀


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
