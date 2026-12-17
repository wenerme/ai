# API Authentication

## API Keys

> **Tip**
>
> Skip the key. Let your coding agent set it up.
>
> Paste this into Claude Code, Grok Build or Codex. It signs you in or creates an account, creates a key, and adds the SDK to your project.
>
> Add ElevenLabs to my project: run `npx -y @elevenlabs/cli@latest onboard init` and follow what it prints.
>
> [See how it works](../eleven-api/quickstart.md#set-up-with-your-coding-agent), or read the [`onboard` command's source](https://github.com/elevenlabs/cli/tree/main/cli/elevenlabs/workflow/onboard) to see exactly what it tells your agent.

The ElevenLabs API uses API keys for authentication. Every request to the API must include your API key, used to authenticate your requests and track usage quota.

Each API key can be configured with the following restrictions:

1. **Scope restriction:** Set access restrictions by limiting which API endpoints the key can access.
2. **Credit quota:** Define custom credit limits to control usage.
3. **IP allowlisting:** Restrict the key to specific IP addresses or CIDR ranges. Requests from non-allowlisted IPs are rejected with a `403` error. [Learn more](https://elevenlabs.io/docs/overview/administration/workspaces/api-keys#ip-allowlisting).

**Remember that your API key is a secret.** Do not share it with others or expose it in any client-side code (browsers, apps).

All API requests should include your API key in an `xi-api-key` HTTP header as follows:

```bash
xi-api-key: ELEVENLABS_API_KEY
```

### Making requests

You can paste the command below into your terminal to run your first API request. Make sure to replace `$ELEVENLABS_API_KEY` with your secret API key.

```bash
curl 'https://api.elevenlabs.io/v1/models' \
  -H 'Content-Type: application/json' \
  -H 'xi-api-key: $ELEVENLABS_API_KEY'
```

Example with the `elevenlabs` Python package:

```python
from elevenlabs.client import ElevenLabs

elevenlabs = ElevenLabs(
  api_key='YOUR_API_KEY',
)
```

Example with the `elevenlabs` Node.js package:

```javascript
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

const elevenlabs = new ElevenLabsClient({
  apiKey: "YOUR_API_KEY",
});
```

### Single use tokens

For certain endpoints, you can use single use tokens to authenticate your requests. These tokens are valid for a limited time and can be used to connect to the API without exposing your API key, for example from the client side.

See the [Single use tokens](https://elevenlabs.io/docs/api-reference/tokens/create) documentation for more information.
