# Cherry Studio Configuration

**Pay-as-you-go MiMo API** and **Token Plan** both support Cherry Studio. Refer to this guide for configuration and usage.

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

## Install Cherry Studio

Cherry Studio is a desktop AI client that supports multi-model conversations.

- Official website: https://www.cherry-ai.com

- Github: https://github.com/CherryHQ/cherry-studio

## Configure Basic Settings

**1.**  **Find provider** `Xiaomi MiMo`

Click the settings icon in the upper right corner, go to the Model Services page, and search for `Xiaomi MiMo` in the search box.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/CZhDbutx9o7LeYxOjEoc0RBQnxe.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/CZhDbutx9o7LeYxOjEoc0RBQnxe.png" width="717" height="359" alt="图片" style="margin: 16px auto;" />

**2.**  **Configure basic settings**

**Pay-as-you-go MiMo API**

Since the `Xiaomi MiMo` model service is already provided by Cherry Studio officially, you only need to provide the API Key obtained through this method. Keep the API Host unchanged.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/IfjXbN3Tcozm8MxS9XTcDWoDnLf.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/IfjXbN3Tcozm8MxS9XTcDWoDnLf.png" width="720" height="367" alt="图片" style="margin: 16px auto;" />

**Token Plan**

After successfully subscribing to Token Plan, replace with the dedicated Token Plan API Key and API Host (BASE_URL).

<div className='mdx-highlight mdx-highlight-warning' data-highlight-icon='warning'>

Token Plan is temporarily unavailable in Agent mode.

</div>

## Use Cherry Studio

Select the model you need to use from the model list, and you can have a normal conversation.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/QXSmbNqVlohMGExFuqfcvjrHnwc.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/QXSmbNqVlohMGExFuqfcvjrHnwc.png" width="726" height="307" alt="图片" style="margin: 16px auto;" />

### Enable Thinking Mode (Optional)

Click assistant settings and add a custom parameter: `"thinking": {"type": "enabled"}`.

You can also adjust temperature, context window, and other parameters as needed.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/M7Fpb4Gn4omCO4xCbmTcvzFwnKg.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/M7Fpb4Gn4omCO4xCbmTcvzFwnKg.png" width="726" height="456" alt="图片" style="margin: 16px auto;" />

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/NHoTbq2eoo1EVfxkrFRcMy8wnNe.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/NHoTbq2eoo1EVfxkrFRcMy8wnNe.png" width="722" height="541" alt="图片" style="margin: 16px auto;" />
