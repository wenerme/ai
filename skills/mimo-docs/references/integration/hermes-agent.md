# Hermes Agent Configuration

**Pay-as-you-go MiMo API** and **Token Plan** both support Hermes Agent. Refer to this guide for configuration and usage.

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

## Install Hermes Agent

Hermes Agent supports Linux, macOS, WSL2 (Windows), Windows (native) and other platforms. For more information, please refer to [Hermes Agent Official Documentation](https://hermes-agent.nousresearch.com/docs/).

> For WSL2 (Windows), follow the instructions at [Install WSL](https://learn.microsoft.com/en-us/windows/wsl/install) to install WSL2, then run the commands below inside WSL2.

**Installation Command:** 

- Linux / macOS / WSL2 (Windows)

   ```bash
   curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash
   ```

- Windows (native)

   ```bash
   iex (irm https://hermes-agent.nousresearch.com/install.ps1)
   ```

**After installation, reload the terminal environment:** 

```bash
source ~/.bashrc   # or source ~/.zshrc
```

**Verify installation (if a version number is displayed, the installation was successful):** 

```bash
hermes --version
```

After installation, the following interface will appear:

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/W4fGbCda3oY4p1xVYEWcuYDEnVb.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/W4fGbCda3oY4p1xVYEWcuYDEnVb.png" width="629" height="200" alt="图片" style="margin: 16px auto;" />

## Configure a Predefined Provider

**1. Select Quick Setup**

Choose Quick setup for initial configuration.

> If not configured initially, you can re-enter the setup wizard via `hermes setup`.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/FYpYbwqCYotKcMxhGV7cwwiWnph.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/FYpYbwqCYotKcMxhGV7cwwiWnph.png" width="1846" height="278" alt="图片" style="margin: 16px auto;" />

**2. Select Provider** `Xiaomi MiMo`

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/Na9xbtQJfoBX1ixeTbVcAIpbnNe.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/Na9xbtQJfoBX1ixeTbVcAIpbnNe.png" width="1773" height="778" alt="图片" style="margin: 16px auto;" />

**3. Fill in Configuration**

Set API Key, Base URL, and default model as guided. The API Key and Base URL should be filled according to your **credential type**.

<img src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/OQi0bTVxroKFoXxWoeRcXanVnig.png" data-preview-src="https://aistudio-cdn.xiaomimimo.com/xiaomimimo-static/mimo-docs-figures/display/OQi0bTVxroKFoXxWoeRcXanVnig.png" width="1388" height="581" alt="图片" style="margin: 16px auto;" />

Follow the remaining steps as needed.

<div className='mdx-highlight mdx-highlight-info' data-highlight-icon='info'>

**If you previously configured Pay-as-you-go MiMo API and need to switch to Token Plan:** 

- **Method 1:**  Edit `~/.hermes/.env` file, replace `XIAOMI_API_KEY` and `XIAOMI_BASE_URL` with Token Plan credentials (open a new terminal after configuration).

- **Method 2:**  Use a custom provider for configuration.

</div>

## Configure a Custom Provider

### Configure Basic Settings

Replace `BASE_URL` and `MIMO_API_KEY` in the following methods with your actual credentials.

**Method 1: Interactive Settings (Recommended)** 

Run the following command, select `custom` for the provider option, and complete the configuration following the interactive prompts.

```bash
hermes model
```

**Method 2: Quick configuration via terminal commands**

<div className='mdx-highlight mdx-highlight-warning' data-highlight-icon='warning'>

Here `model.provider` can only be set to `custom`. Custom names like `xiaomi-coding` will be invalid.

</div>

```bash
hermes config set model.provider custom
hermes config set model.base_url BASE_URL
hermes config set model.api_key MIMO_API_KEY
hermes config set model.default mimo-v2.6-pro
```

After configuration, you can view the settings in `~/.hermes/config.yaml`.

**Method 3: Manually edit configuration file**

Edit `~/.hermes/config.yaml` manually:

```bash
model:
  provider: custom
  base_url: BASE_URL
  api_key: MIMO_API_KEY
  default: mimo-v2.6-pro
```

### Verify Configuration

After configuration, run the following command to verify:

```bash
hermes doctor
```

## Use Hermes Agent

After configuration, run the following command to start:

```bash
hermes            # Classic CLI mode
hermes --tui      # Modern TUI mode
```
