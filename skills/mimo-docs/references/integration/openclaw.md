# OpenClaw Configuration

**Pay-as-you-go MiMo API** and **Token Plan** are both supported for use in OpenClaw. Please refer to this article for configuration and usage.

## Preparatory Work

### Obtain Credentials 

Supports two usage methods, but the corresponding credential acquisition methods are different:

<table>
<colgroup>
<col style="width: 12.1%" />
<col style="width: 21.01%" />
<col style="width: 66.89%" />
</colgroup>
<thead>
<tr>
<th><span style="display: inline-block; width: 100%; text-align: center;">Usage</span></th>
<th><span style="display: inline-block; width: 100%; text-align: center;">Description</span></th>
<th><span style="display: inline-block; width: 100%; text-align: center;">Acquisition Method (BASE_URL and API Key below are both examples)</span></th>
</tr>
</thead>
<tbody>
<tr>
<td><span style="display: inline-block; width: 100%; text-align: center;">Pay-as-you-go API calls</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">Charged based on actual usage, suitable for light use</span></td>
<td><ul><li>BASE_URL<ul><li>OpenAI Compatibility Protocol:`https://api.xiaomimimo.com/v1`</li></ul></li><li>API Key<ul><li>Format:`sk-xxxxx`</li></ul></li></ul><br /><span style="display: inline-block; width: 100%; text-align: left;">Go to [API Keys](https://mimo.mi.com/platform/console/api-keys) to create an API Key</span></td>
</tr>
<tr>
<td><span style="display: inline-block; width: 100%; text-align: left;">Token Plan</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">Fixed subscription fee, with limited calls based on the package</span></td>
<td><ul><li>BASE_URL<ul><li>OpenAI Compatibility Protocol: `https://token-plan-cn.xiaomimimo.com/v1`</li></ul></li><li>API Key<ul><li>Format (Individual): `tp-xxxxx`</li><li>Format (Team): `ttp-xxxxx`</li></ul></li></ul><br /><span style="display: inline-block; width: 100%; text-align: left;">After successful subscription, go to [ Token Plan ](https://mimo.mi.com/platform/console/plan-manage) to obtain the exclusive Base URL and API Key </span></td>
</tr>
</tbody>
</table>

<div className='mdx-highlight mdx-highlight-warning' data-highlight-icon='warning'>

When OpenClaw uses MiMo under the Anthropic protocol, due to the absence of `reasoning_content` in the assistant containing tool calls, the API will return a 400 error. For details, see [Multi-turn Conversation Pass-through Requirements](../quick-start/usage-guide/text-generation/deep-thinking.md#:~:text=.-,Multi%2Dturn%20Conversation%20Pass%2Dthrough%20Requirements,-When%20deep%20thinking).

</div>

## Install OpenClaw

Precondition:[ Node.js 22 or later](https://nodejs.org/en/download/)

macOS/Linux：

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

Windows (PowerShell)：

```bash
iwr -useb https://openclaw.ai/install.ps1 | iex
```

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/REhPbbQdboOaYGxjPLGctYlWnQ3.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/REhPbbQdboOaYGxjPLGctYlWnQ3.png" width="627" height="140" alt="图片" style="margin: 16px auto;" />

## Configure  and use  MiMo model 

<div className='mdx-highlight mdx-highlight-info' data-highlight-icon='info'>

**Tips**

- **OpenClaw supports the preconfigured settings of the MiMo pay-as-you-go API, which can be configured via Method 1 Interactive Configuration Wizard.** 

- **OpenClaw has not yet added the MiMo Token Plan preset configuration, so you need to manually modify the configuration file through Method 2.**

</div>

### Method 1: Interactive Configuration Wizard 

After the installation is complete, the configuration process will automatically start. You can also run the following command to start the configuration: 

```bash
openclaw onboard --install-daemon
```

**1. Configure the provider**

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/IpIabnDm5oUDiPxvYAOc5dDTnZb.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/IpIabnDm5oUDiPxvYAOc5dDTnZb.png" width="500" height="231" alt="图片" style="margin: 16px auto;" />

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/W8fqbjCgOobyIRxJOZ6cqJITnkd.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/W8fqbjCgOobyIRxJOZ6cqJITnkd.png" width="534" height="516" alt="图片" style="margin: 16px auto;" />

- I understand this is personal-by-default and shared/multi-user use requires lock-down. Continue? ➡️ Yes

- Set Mode ➡️ QuickStart

- Configuration Processing ➡️ View and Update

- Model/auth provider ➡️ Xiaomi

**2. Configure the model and API Key**

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/TV8ibGegho4NiCxL0TtcJjKbnEU.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/TV8ibGegho4NiCxL0TtcJjKbnEU.png" width="522" height="487" alt="图片" style="margin: 16px auto;" />

Enter the API Key of the MiMo Open Platform, browse all models, and select the latest v2.5 series models. 

**3.**  **Continue to complete the subsequent configuration**

- Select channels, select search providers, configure skills, etc.

- Complete Setup

**4. Test Robot**

- How do you want to hatch your bot? ➡️ You can chat with the bot in TUI/Web UI

   - TUI: Enter `openclaw tui`, and if the conversation is successful, it indicates successful configuration

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/FWlKbzCP3osYMWxMRbmcw9G9nvg.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/FWlKbzCP3osYMWxMRbmcw9G9nvg.png" width="549" height="198" alt="图片" style="margin: 16px auto;" />

   - Web UI: Access the Web UI by opening the `Web UI (with token)` link displayed in the terminal 

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/TiIfbRfGFoNqBBx3sIScd9OnnpO.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/TiIfbRfGFoNqBBx3sIScd9OnnpO.png" width="595" height="147" alt="图片" style="margin: 16px auto;" />

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/PY6hblwODo2dvYxLyVxc4TkvnJg.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/PY6hblwODo2dvYxLyVxc4TkvnJg.png" width="2940" height="1596" alt="图片" style="margin: 16px auto;" />

### Method 2: Modify the Configuration File 

 Copy the following content in full to the configuration file`~/.openclaw/openclaw.json` (replace BASE_URL and API Key as needed in actual use):

<div className='mdx-highlight mdx-highlight-warning' data-highlight-icon='warning'>

**Token Plan only supports configuration via Method 2. When using Token Plan, you need to delete the** `"auth"` **field in the configuration file, and you need to add a provider to distinguish it from the pre-set MiMo gateway.**

</div>

**Token Plan** **Configuration Example:**  

**Delete the** `"auth"` **field**  

```json
 "auth": {
    "profiles": {
      "xiaomi:default": {
        "provider": "xiaomi",
        "mode": "api_key"
      }
    }
  }
```

Add a new provider under the models.provider path. Do not set the provider name to `xiaomi`, to distinguish it from the pre-set MiMo gateway. For example, set it to `xiaomi-coding`

The corresponding default agent configuration also needs to add the corresponding model, with the format ` provider name/model name `, for example ` xiaomi-coding/mimo-v2.6-pro `

```json
{
  "models": {
    "mode": "merge",
    "providers": {
      "xiaomi-coding": {
        "baseUrl": "BASE_URL",
        "apiKey": "API_KEY",
        "api": "openai-completions",
        "models": [
          {
            "id": "mimo-v2.6-pro",
            "name": "mimo-v2.6-pro",
            "reasoning": true,
            "input": [
              "text",
              "image"
            ],
            "contextWindow": 1048576,
            "maxTokens": 131072
          },
          {
            "id": "mimo-v2.6-flash",
            "name": "mimo-v2.6-flash",
            "reasoning": true,
            "input": [
              "text",
              "image"
            ],
            "contextWindow": 1048576,
            "maxTokens": 131072
          }
        ]
      }
    }
  },
  "agents": {
    "defaults": {
      "model": {
        "primary": "xiaomi-coding/mimo-v2.6-pro"
      },
      "models": {
        "xiaomi-coding/mimo-v2.6-flash": {},
        "xiaomi-coding/mimo-v2.6-pro": {}
      }
    }
  }
}
```

**Example of Pay-as-you-go API Configuration** 

```json
 {
   "auth": {
    "profiles": {
      "xiaomi:default": {
        "provider": "xiaomi",
        "mode": "api_key"
      }
    }
  },
  "models": {
    "mode": "merge",
    "providers": {
      "xiaomi": {
        "baseUrl": "BASE_URL",
        "apiKey": "API_KEY",
        "api": "openai-completions",
        "models": [
          {
            "id": "mimo-v2.6-pro",
            "name": "mimo-v2.6-pro",
            "reasoning": true,
            "input": [
              "text",
              "image"
            ],
            "contextWindow": 1048576,
            "maxTokens": 131072
          },
          {
            "id": "mimo-v2.6-flash",
            "name": "mimo-v2.6-flash",
            "reasoning": true,
            "input": [
              "text",
              "image"
            ],
            "contextWindow": 1048576,
            "maxTokens": 131072
          }
        ]
      }
    }
  },
  "agents": {
    "defaults": {
      "model": {
        "primary": "xiaomi/mimo-v2.6-pro"
      },
      "models": {
        "xiaomi/mimo-v2.6-flash": {},
        "xiaomi/mimo-v2.6-pro": {}
      }
    }
  }
}
```

## Connect to More Channels 

OpenClaw provides more channels for you to interact with the robot, such as Web UI, Discord, Feishu, etc. You can refer to the official documentation to set up these channels:[Chat Channels - OpenClaw](https://docs.openclaw.ai/channels).
