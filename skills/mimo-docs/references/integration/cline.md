# Cline Configuration

**Pay-as-you-go MiMo API** and **Token Plan** both support Cline. Refer to this guide for configuration and usage.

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

## Use Cline CLI

### Install Cline CLI

**Prerequisites:**  Node.js 20 or later is required (Node.js 22 recommended).

**Installation command:** 

```bash
npm install -g cline
```

**Verify installation (if a version number is displayed, the installation was successful):** 

```bash
cline --version
```

### Configure Basic Settings

Cline CLI uses the `cline auth` command to configure API providers. Run the following command to configure MiMo model:

```bash
cline auth -p openai -k MIMO_API_KEY -b BASE_URL -m mimo-v2.6-pro
```

Parameter descriptions:

- `-p openai`: Select OpenAI-compatible provider

- `-k`: Enter the API Key obtained from the corresponding usage method

- `-b`: Enter the BASE_URL obtained from the corresponding usage method

- `-m`: Enter the model ID, e.g. `mimo-v2.6-pro`

<div className='mdx-highlight mdx-highlight-info' data-highlight-icon='info'>

For more detailed configuration information, visit the [Cline CLI Official Documentation](https://docs.cline.bot/cline-cli/cli-reference).

</div>

You can also configure via the interactive wizard by running `cline auth` and following the prompts.

### Use Cline CLI

After completing the configuration, open a new terminal and run the following command to start Cline CLI.

> If you prefer the classic terminal interface, select `Exit` and run `cline --tui` to return to the familiar command-line environment.

```bash
cline
```

After starting, you can use MiMo models in Cline CLI.

## Use Cline IDE Plugin

### Install Plugin

Search for and install the **Cline** plugin in the VS Code Extensions marketplace.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/NDc4bUVoUotWXgx28ghcCoG7nRb.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/NDc4bUVoUotWXgx28ghcCoG7nRb.png" width="677" height="85" alt="图片" style="margin: 16px auto;" />

### Configure Basic Settings

Open the Cline plugin in VS Code and fill in the following configuration:

- Required settings:

   - **API Provider**: Select `OpenAI Compatible`

   - **Base URL**: Fill in the BASE_URL obtained through the corresponding usage method

   - **API Key**: API Key obtained from the corresponding usage method

   - **Model ID**: Enter the model name `mimo-v2.6-pro`

- Optional settings:

   - Set **Context Window Size** to `1048576`

   - Set **Temperature** to `1.0`, adjustable based on task requirements

Other parameters not mentioned can be adjusted as needed.

### Use Cline Plugin

After successful configuration, enter your request in the input box, for example to generate code:

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/ALYmbrBaEoyUztxcoHVcBVLLnfb.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/ALYmbrBaEoyUztxcoHVcBVLLnfb.png" width="681" height="450" alt="图片" style="margin: 16px auto;" />
