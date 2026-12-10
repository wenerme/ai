# Chatbox AI Configuration

**Pay-as-you-go MiMo API** and **Token Plan** both support Chatbox AI, and you may refer to this article for configuration and usage instructions.

## Preliminary Work

### Obtain Credentials

Two usage modes are supported, but the methods for obtaining the corresponding credentials vary.

<table>
<colgroup>
<col style="width: 13.5%" />
<col style="width: 19.76%" />
<col style="width: 66.74%" />
</colgroup>
<thead>
<tr>
<th><span style="display: inline-block; width: 100%; text-align: center;">Usage</span></th>
<th><span style="display: inline-block; width: 100%; text-align: center;">Description</span></th>
<th><span style="display: inline-block; width: 100%; text-align: center;">Acquisition Method (the following BASE_URL and API Key are for reference only)</span></th>
</tr>
</thead>
<tbody>
<tr>
<td><span style="display: inline-block; width: 100%; text-align: center;">Pay-as-you-go API calls</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">Pay-as-you-go pricing, ideal for light usage</span></td>
<td><ul><li>BASE_URL<ul><li>OpenAI Compatible Protocol: `https://api.xiaomimimo.com/v1`</li></ul></li><li>API Key<ul><li>Format: `sk-xxxxx`</li></ul></li></ul><br /><span style="display: inline-block; width: 100%; text-align: left;">Go to [API Keys ](https://mimo.mi.com/platform/console/api-keys)to create an API Key</span></td>
</tr>
<tr>
<td><span style="display: inline-block; width: 100%; text-align: center;">Token Plan</span></td>
<td><span style="display: inline-block; width: 100%; text-align: left;">Fixed subscription fee, with call volume limited by the selected plan</span></td>
<td><ul><li>BASE_URL<ul><li>OpenAI Compatible Protocol: `https://token-plan-cn.xiaomimimo.com/v1`</li></ul></li><li>API Key<ul><li>Format (Individual): `tp-xxxxx`</li><li>Format (Team): `ttp-xxxxx`</li></ul></li></ul><br /><span style="display: inline-block; width: 100%; text-align: left;">After successful subscription, go to [Token Plan ](https://mimo.mi.com/platform/console/plan-manage)to get your exclusive Base URL and API Key</span></td>
</tr>
</tbody>
</table>

## Install Chatbox AI

Chatbox AI is an AI Client application and intelligent assistant that supports multi-model conversations.

- Official Website Download: https://chatboxai.app/zh#download

- Github: https://github.com/chatboxai/chatbox

## Configure Basic Information

1. Go to "Settings" → "Model Providers" → "Add".

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/YK1HbhUGeoVvmCxCd8Gc33CDnPf.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/YK1HbhUGeoVvmCxCd8Gc33CDnPf.png" width="2908" height="1810" alt="图片" style="margin: 16px 0;" />

2. Search for and select "Xiaomi MiMo".

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/C4Odb3SnYo1A0Cxufd1cp0fFnle.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/C4Odb3SnYo1A0Cxufd1cp0fFnle.png" width="1280" height="837" alt="图片" style="margin: 16px 0;" />

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/UH5vbI3HIouo8AxXNRrcjjg4nBb.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/UH5vbI3HIouo8AxXNRrcjjg4nBb.png" width="2056" height="1462" alt="图片" style="margin: 16px 0;" />

3. Fill in the API key: when using the pay-as-you-go API, only enter the API Key and keep the API host unchanged; when using the Token Plan, replace both the API Key and the API host with the exclusive values displayed on the package Console.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/XBZWbJAufouhVQxnPbBcSVdfnOt.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/XBZWbJAufouhVQxnPbBcSVdfnOt.png" width="2898" height="1814" alt="图片" style="margin: 16px 0;" />

4. Click the "Check" button on the right side of the API Key. After the test succeeds, select a model from the model list to start a conversation or enable the working mode.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/OyWpbwTMAoV8JTxMgkLcBCPYn0d.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/OyWpbwTMAoV8JTxMgkLcBCPYn0d.png" width="2922" height="1816" alt="图片" style="margin: 16px 0;" />
