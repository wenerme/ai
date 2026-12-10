# MiMo Desktop Configuration

**Pay-as-you-go MiMo API** and **Token Plan** both support MiMo Desktop. Refer to this guide for configuration and usage.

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

## Install MiMo Desktop

MiMo Desktop currently supports macOS (ARM architecture) and Windows operating systems.

> The following instructions use the China mainland version of MiMo Desktop as an example. International users should refer to the corresponding version for your region.

Apply here:

- International users: https://mimo.xiaomimimo.com/desktop/

- Users in China: https://mimo.xiaomimimo.com/desktop/

## Log in to MiMo Desktop

Currently, only personal account login is available. You need to log in with a Xiaomi account. If you already have a Xiaomi account, you can log in directly. If you don't have one, you can register via the [Console](https://mimo.mi.com/platform/console/usage) or at [id.mi.com](https://id.mi.com/) beforehand.

## Use MiMo Desktop Preset Models

MiMo Desktop currently has three preset models: `mimo-v2.6-flash`, `mimo-v2.6-pro`, and `mimo-v2.6-pro-ultraspeed`.

<div className='mdx-highlight mdx-highlight-info' data-highlight-icon='info'>

If you're unsure which model to choose, select **Smart** mode. MiMo Desktop will automatically evaluate the task type, complexity, delivery requirements, and execution cost, then match the most suitable execution path for the current task.

</div>

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/Gzj3bppmTofqLsxaHdKcBdD9nrc.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/Gzj3bppmTofqLsxaHdKcBdD9nrc.png" width="1280" height="749" alt="图片" style="margin: 16px auto;" />

## Configure Custom Models

MiMo Desktop supports custom models. Using Xiaomi MiMo API as an example, MiMo Desktop has this provider pre-configured — simply enter your API Key and model name (e.g., `mimo-v2.6-pro`) to get started.

<div className='mdx-highlight mdx-highlight-warning' data-highlight-icon='warning'>

**Note**

The API Key for **Xiaomi MiMo API** (`sk-xxxxx`) and the API Key for **MiMo Token Plan** (`tp-xxxxx` or `ttp-xxxxx`) are not interchangeable. Please configure the correct one based on the service you are using.

</div>

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/DkmrbcGU8oIZD1xe65hcopHunie.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/DkmrbcGU8oIZD1xe65hcopHunie.png" width="2880" height="1544" alt="图片" style="margin: 16px auto;" />
