# Qwen Code Configuration

**Pay-as-you-go MiMo API** and **Token Plan** both support Qwen Code. Refer to this guide for configuration and usage.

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
<td><ul><li>BASE_URL<ul><li>OpenAI Compatibility Protocol: `https://api.xiaomimimo.com/v1`</li><li>Anthropic Compatibility Protocol: `https://api.xiaomimimo.com/anthropic`</li></ul></li><li>API Key<ul><li>Format: `sk-xxxxx`</li></ul></li></ul><br /><span style="display: inline-block; width: 100%; text-align: left;">Go to [API Keys](https://mimo.mi.com/platform/console/api-keys) to create an API Key</span></td>
</tr>
<tr>
<td><span style="display: inline-block; width: 100%; text-align: left;">Token Plan</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">Fixed subscription fee, with limited calls based on the package</span></td>
<td><ul><li>BASE_URL<ul><li>OpenAI Compatibility Protocol: `https://token-plan-cn.xiaomimimo.com/v1`</li><li>Anthropic Compatibility Protocol: `https://token-plan-cn.xiaomimimo.com/anthropic`</li></ul></li><li>API Key<ul><li>Format (Individual): `tp-xxxxx`</li><li>Format (Team): `ttp-xxxxx`</li></ul></li></ul><br /><span style="display: inline-block; width: 100%; text-align: left;">After successful subscription, go to [Token Plan](https://mimo.mi.com/platform/console/plan-manage) to obtain the exclusive Base URL and API Key </span></td>
</tr>
</tbody>
</table>

## Use Qwen Code CLI

### Install Qwen Code CLI

**Installation commands:** 

- macOS/Linux

   ```bash
   bash -c "$(curl -fsSL https://qwen-code-assets.oss-cn-hangzhou.aliyuncs.com/installation/install-qwen.sh)" -s --source bailian
   ```

- Windows

   ```bash
   curl -fsSL -o %TEMP%\install-qwen.bat https://qwen-code-assets.oss-cn-hangzhou.aliyuncs.com/installation/install-qwen.bat && %TEMP%\install-qwen.bat --source bailian
   ```

**Verify the installation (a version number output indicates success):** 

```bash
qwen --version
```

### Configure Settings

**1.**  **Select API Key -> Custom API Key to enter custom configuration**

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/KFCmbZCRkoH1IOxx6x0cEzcEnAc.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/KFCmbZCRkoH1IOxx6x0cEzcEnAc.png" width="725" height="267" alt="图片" style="margin: 16px auto;" />

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/AlRibRrhIoD2S3x3YhRcS4JFnSd.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/AlRibRrhIoD2S3x3YhRcS4JFnSd.png" width="727" height="186" alt="图片" style="margin: 16px auto;" />

**2.**  **Edit the configuration file**

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/XPfhbXATyoSJcOx4EsaclpSTnYc.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/XPfhbXATyoSJcOx4EsaclpSTnYc.png" width="730" height="171" alt="图片" style="margin: 16px auto;" />

<div className='mdx-highlight mdx-highlight-info' data-highlight-icon='info'>

For more detailed configuration information, visit the [Qwen Code official configuration documentation](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/).

</div>

Edit or create the `settings.json` file at the following path:

- macOS/Linux: `~/.qwen/settings.json`

- Windows: `User directory\.qwen\settings.json`

Copy the following content into the configuration file (replace with your actual settings when using):

<div className='mdx-highlight mdx-highlight-warning' data-highlight-icon='warning'>

When configuring basic information, you need to first check if the `MIMO_API_KEY` environment variable exists. If it does, please clear it or replace the value with the API Key obtained through the corresponding usage method.

</div>

```bash
{
  "env": {
    "MIMO_API_KEY": "MIMO_API_KEY"
  },
  "modelProviders": {
    "openai": [
      {
        "id": "mimo-v2.6-pro",
        "name": "mimo-v2.6-pro",
        "baseUrl": "BASE_URL",
        "envKey": "MIMO_API_KEY"
      }
    ]
  },
  "security": {
    "auth": {
      "selectedType": "openai"
    }
  },
  "model": {
    "name": "mimo-v2.6-pro"
  },
  "$version": 3
}
```

### Use Qwen Code CLI

After completing the above configuration, open a new terminal and run the following command to start Qwen Code CLI:

```bash
qwen
```

Once started, you can use MiMo models in Qwen Code CLI.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/DZQYb5P6EoqfmAxCScDcRIkwnWc.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/DZQYb5P6EoqfmAxCScDcRIkwnWc.png" width="716" height="119" alt="图片" style="margin: 16px auto;" />

## Use the Qwen Code IDE Plugin

### Install the Plugin

Search for and install the **Qwen Code Companion** plugin from the VS Code Extensions marketplace.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/Fe4qbzUcnoJswXxiLw0cgpcBncb.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/Fe4qbzUcnoJswXxiLw0cgpcBncb.png" width="718" height="209" alt="图片" style="margin: 16px auto;" />

### Configure Settings

Follow the same steps as described in the Qwen Code CLI configuration section above.

### Use the Qwen Code Plugin

Click the Qwen Code icon in the top-right corner to open the dialog.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/TZEyb0zIDodYvgxHbqscutfAnff.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/TZEyb0zIDodYvgxHbqscutfAnff.png" width="717" height="78" alt="图片" style="margin: 16px auto;" />

Type or click `/`, then select `Switch model` to change the model.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/VQftbMiUKoFYYWx2Xsycbj0FnGf.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/VQftbMiUKoFYYWx2Xsycbj0FnGf.png" width="718" height="644" alt="图片" style="margin: 16px auto;" />
