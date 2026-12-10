# CodeBuddy Configuration

**Pay-as-you-go MiMo API** and **Token Plan** both support CodeBuddy. Refer to this guide for configuration and usage.

## Prerequisites

### Obtain Credentials 

Supports two usage methods, but the corresponding credential acquisition methods are different:

<table>
<colgroup>
<col style="width: 13.83%" />
<col style="width: 18.47%" />
<col style="width: 67.7%" />
</colgroup>
<thead>
<tr>
<th><span style="display: inline-block; width: 100%; text-align: center;">Usage Method</span></th>
<th><span style="display: inline-block; width: 100%; text-align: center;">Description</span></th>
<th><span style="display: inline-block; width: 100%; text-align: center;">Acquisition Method (BASE_URL and API Key below are examples) </span></th>
</tr>
</thead>
<tbody>
<tr>
<td><span style="display: inline-block; width: 100%; text-align: left;">Pay-as-you-go MiMo API</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">Charged based on actual usage, suitable for light use</span></td>
<td><ul><li>BASE_URL<ul><li>OpenAI Compatibility Protocol: `https://api.xiaomimimo.com/v1`</li></ul></li><li>API Key<ul><li>Format: `sk-xxxxx`</li></ul></li></ul><br /><span style="display: inline-block; width: 100%; text-align: left;">Go to [API Keys](https://mimo.mi.com/platform/console/api-keys) to create an API Key</span></td>
</tr>
<tr>
<td><span style="display: inline-block; width: 100%; text-align: left;">Token Plan</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">Fixed subscription fee, with limited calls based on the package</span></td>
<td><ul><li>BASE_URL<ul><li>OpenAI Compatibility Protocol: `https://token-plan-cn.xiaomimimo.com/v1`</li></ul></li><li>API Key<ul><li>Format (Individual): `tp-xxxxx`</li><li>Format (Team): `ttp-xxxxx`</li></ul></li></ul><br /><span style="display: inline-block; width: 100%; text-align: left;">After successful subscription, go to [Token Plan](https://mimo.mi.com/platform/console/plan-manage) to obtain the exclusive Base URL and API Key </span></td>
</tr>
</tbody>
</table>

## Use CodeBuddy IDE

### Install CodeBuddy

Visit the [CodeBuddy website](https://www.codebuddy.ai/home) to download and install the IDE, which supports major operating systems (Windows, macOS).

### Configure MiMo Model

**1. Configure Custom Model**

Create or modify the configuration file `models.json` to add custom models. Example configuration:

- **macOS:**  `~/.codebuddy/models.json`

- **Windows:**  `User Directory\.codebuddy\models.json`

`BASE_URL` and `MIMO_API_KEY` should be modified according to your credential acquisition method.

```json
{
  "models": [
    {
      "id": "mimo-v2.6-pro",
      "name": "mimo-v2.6-pro",
      "vendor": "MiMo",
      "apiKey": "MIMO_API_KEY",
      "url": "BASE_URL/chat/completions",
      "supportsToolCall": true,
      "supportsImages": true
    },
    {
      "id": "mimo-v2.6-flash",
      "name": "mimo-v2.6-flash",
      "vendor": "MiMo",
      "apiKey": "MIMO_API_KEY",
      "url": "BASE_URL/chat/completions",
      "supportsToolCall": true,
      "supportsImages": true
    }
  ]
}
```

**2. View and Switch Models**

After configuration, turn off `Auto mode` and open the model list to see the configured MiMo models.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/WI2lblKSeo1O4kxSL4ucFwPPn2f.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/WI2lblKSeo1O4kxSL4ucFwPPn2f.png" width="1189" height="791" alt="图片" style="margin: 16px auto;" />

### Use MiMo Model

Select the configured model to start conversations, coding, and other operations.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/Smtkbx6rYohJJ7xjG5ic18mhndI.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/Smtkbx6rYohJJ7xjG5ic18mhndI.png" width="582" height="743" alt="图片" style="margin: 16px auto;" />

## Use CodeBuddy IDE Plugin

### Install Plugin

Search for `Tencent Cloud CodeBuddy` in the VS Code extension marketplace and install the plugin.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/EjBkbNws4ox1B8xpW6lcKMAOn7f.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/EjBkbNws4ox1B8xpW6lcKMAOn7f.png" width="879" height="294" alt="图片" style="margin: 16px auto;" />

### Configure MiMo Model

Refer to the `models.json` configuration file in the "Use CodeBuddy IDE" section. If previously configured, it will be automatically loaded.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/FDBtbBSaDoa70Bx2vBBcHNEynPg.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/FDBtbBSaDoa70Bx2vBBcHNEynPg.png" width="494" height="835" alt="图片" style="margin: 16px auto;" />

## Use CodeBuddy CLI

### Install CodeBuddy CLI

**Install via npm (requires Node.js 18.20 or newer):** 

```bash
npm install -g @tencent-ai/codebuddy-code
```

**Verify installation (if a version number is displayed, the installation was successful):** 

```bash
codebuddy --version
```

### Configure MiMo Model

<div className='mdx-highlight mdx-highlight-warning' data-highlight-icon='warning'>

The `BASE_URL` and `API Key` for **Pay-as-you-go MiMo API** and **Token Plan** are different. Please configure accordingly.

</div>

Refer to the `models.json` configuration file in the "Use CodeBuddy IDE" section. If previously configured, it will be automatically loaded.

### Use CodeBuddy CLI

After configuration, navigate to your project directory and run:

```bash
codebuddy
```

After startup, use `/model` to view or switch models, and `/status` to check the current model.

## FAQ

### Model not appearing in the dropdown after configuration? 

- Check if the JSON syntax is correct

- If the `availableModels` field is configured, ensure the model id is included
