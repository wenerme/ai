# DeepSeek Harness Configuration

**Pay-as-you-go MiMo API** and **Token Plan** both support  DeepSeek Harness. Refer to this guide for configuration and usage.

<div className='mdx-highlight mdx-highlight-warning' data-highlight-icon='warning'>

**Note**

As of version `V0.2.1-rc.2`, we have observed that the **default reasoning level for the built-in MiMo provider in DeepSeek Harness disables thinking capability, which impacts MiMo’s quality and performance.** 

Under the previous configuration, this default policy automatically turned off thinking. **Starting from 2026-10-26 UTC+8, thinking capability will be enforced.**  Users affected by this change are advised to start a new session.

</div>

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

## Install and start DeepSeek Harness

### Desktop

Go to the [DeepSeek Harness website](https://www.deepseek.com/en/harness/) to download the macOS (Apple silicon) or Windows (64-bit) installer, then open it after installation.

## Add a model provider

**1. Click Settings → Models → Add model provider, then select Third-party model provider**

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/Tbembw7gjomC2uxJEKfclrw1nJg.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/Tbembw7gjomC2uxJEKfclrw1nJg.png" width="2880" height="1704" alt="图片" style="margin: 16px auto;" />

**2. Select the provider that matches your credential type, then enter its API key**

> When you select `xiaomi`, the Base URL is prefilled with the pay-as-you-go API endpoint; enter the corresponding API key. For Token Plan, select `xiaomi-token-plan-cn` / `-sgp` / `-ams` according to your subscription region.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/W03kbZhNqoyiagxHWD3cd3VQnef.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/W03kbZhNqoyiagxHWD3cd3VQnef.png" width="2880" height="1704" alt="图片" style="margin: 16px auto;" />

**3. Expand Customized settings and click Fetch available models; select the models you need, then click Save**

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/TcLTbs7cGonRTRxWk5ycJ1YHnbf.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/TcLTbs7cGonRTRxWk5ycJ1YHnbf.png" width="1131" height="1124" alt="图片" style="margin: 16px auto;" />

## Use MiMo models

Click the model selector in the input box to switch MiMo models; Click Reasoning levels to switch the thinking level.

<div className='mdx-highlight mdx-highlight-info' data-highlight-icon='info'>

Selecting `Default` turns thinking off. We recommend switching to `Low`, `Medium`, or `High` for better results.

</div>

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/KyyLbeoRNoPbT9xq5nAc2fZ7nte.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/KyyLbeoRNoPbT9xq5nAc2fZ7nte.png" width="2300" height="887" alt="图片" style="margin: 16px auto;" />
