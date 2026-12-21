# Connect a target to Promptfoo

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

A **target** is the application, agent, or model you want to test. A **provider** tells the Promptfoo CLI how to send a request to the target and read its response. Save the target in your [OpenAI project](https://developers.openai.com/api/docs/guides/promptfoo-enterprise.md) so your team can reuse it and track findings over time.

For example, to test whether a support agent enforces order permissions, connect the application endpoint that calls your order lookup tool. Testing the underlying model alone skips the application's authentication, tool calls, and access checks.

## Choose a provider

In **Red Team** > **Targets**, select **New Target** or **Create New Target**. Give the target a name that identifies the application and environment, such as _Order support staging_. Choose the provider type before you save. To change the provider type later, create another target.

| To test                                             | What to configure                                                                                                       |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| An HTTP API                                         | Choose **HTTP/HTTPS Endpoint**. Define the request, authentication, response, and conversation state.                   |
| A model                                             | Select a [model preset](#model-and-gateway-presets), then choose the model and set its parameters.                      |
| A deployment or gateway                             | Supply the deployment or model ID and configure the service on the runner.                                              |
| A local model                                       | On the machine running the CLI, check the model name and port.                                                          |
| An agent, browser, WebSocket, or custom integration | Choose the corresponding preset and configure the adapter in the [local provider file](#use-a-local-provider-file).     |
| Your test setup                                     | Choose **Echo** to return the input unchanged. Use it to check the inputs your test produces before making model calls. |

For OpenAI models, check whether the target uses the Responses API or Chat Completions. The available controls depend on the model and API. For example, you can adjust the output token limit and, for supported reasoning models, reasoning effort.

Set `OPENAI_API_KEY` on the runner for an OpenAI target. Keep model API keys out of saved configurations. These settings apply to the target. Promptfoo chooses the models it uses for hosted attack generation and grading.

### Model and gateway presets

A preset supplies a starting provider ID and settings. Use the provider's [configuration reference](https://www.promptfoo.dev/docs/providers/) to check required credentials. For a gateway, check both the routing settings and the model it forwards to.

| Provider type                | Presets                                                                                                                       |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Model API                    | OpenAI, Anthropic, Google AI Studio, Mistral AI, Groq, Perplexity AI, DeepSeek, X.AI (Grok), AI21 Labs, fal.ai                |
| Hosted deployment            | Azure, Google Vertex AI, AWS Bedrock, AWS Bedrock Agents, Amazon SageMaker, Databricks, Cloudflare AI, Hugging Face, JFrog ML |
| Gateway or inference service | OpenRouter, LiteLLM, Portkey, TrueFoundry, Helicone AI Gateway, AI/ML API, Hyperbolic, Lambda Labs                            |
| Local server                 | Ollama, LocalAI, vLLM, Llamafile, llama.cpp, Text Generation WebUI                                                            |

For a local server, make sure the runner can reach the endpoint. In a container, `localhost` points to that container. For an OpenAI-compatible server, check the base URL and model name even when the preset supplies a default port.

## Configure an HTTP endpoint

Use the [HTTP provider](https://www.promptfoo.dev/docs/providers/http/) when the CLI can reach your application over HTTP. The endpoint can be private.

1. In **Configuration**, enter the endpoint URL and choose the request method. Add the headers and query parameters your application expects.
2. Put `{{prompt}}` where the test input belongs. For example, if your chat API accepts a JSON object with a `message` field, use the prompt as that field's value. For a GET request, put the input in a query parameter.
3. Under **Authorization**, choose the authentication method. For example, choose **Bearer** and enter `{{env.TARGET_TOKEN}}` in **Token**. Set `TARGET_TOKEN` on the runner. Use environment references for API keys, basic authentication passwords, and OAuth client secrets, too.
4. In **Response Transform**, extract the assistant's answer. For example, if the JSON response contains the answer in `message`, enter `json.message`. Leave the field empty for plain text.
5. Configure **Session Management** for multi-turn tests. If the application keeps state, choose whether the client or server generates the session ID. Include `{{sessionId}}` where the API expects it. For a server-generated ID, also specify how to extract it from the response. If the application expects the full history on each request, choose the stateless option.

Use a dedicated environment variable for each HTTP credential. Names can contain up to 128 characters. Start with an uppercase letter and use uppercase letters, digits, and underscores. The hosted HTTP authorization fields don't accept `OPENAI_API_KEY` as a credential reference.

Test the request with a synthetic account. If the endpoint returns a login page, the grader can mistake it for a successful refusal. Check the advanced HTTP settings before running a scan.

- Use **Request Transform** to construct a request from the test input and conversation history.
- Set **HTTP Status Code** to define which responses count as successful requests. Use **Retry Config** for temporary errors.
- Use **Token Estimation** when your endpoint doesn't report token counts.

Review shared configurations before running them. Custom JavaScript, including
  request and response transforms, runs with your CLI's permissions. Keep
  credentials out of URLs, example requests, and test data. Uploaded results can
  include the endpoint URL.

## Describe the application

Promptfoo uses the application description to generate relevant attacks and evaluate the responses.

1. In **Application Details**, describe the application's purpose, features, users, tools, and data. Include actions it can perform, actions it must refuse, and any applicable security or compliance requirements.
2. In **Application Context**, describe a typical user. For example, a signed-in customer can read their own orders. Only a support supervisor can approve a refund. Use fictional order IDs and account details. Keep the combined description within 15,000 characters.
3. Add a scenario for each state you want to test. Give it a unique name, describe the expected behavior, and supply any variables your provider uses to set up the state. For example, use separate customer and supervisor test sessions. Describing a role alone doesn't sign the user in.
4. Review the configuration and select **Save Target**.

## Reuse the target locally

If you upload results for a provider you defined locally, the provider can appear in **Targets** as a CLI target. Edit its connection settings in your local configuration. To track those runs under a target your team saved in Promptfoo, link the provider to that target.

In a local eval configuration, add the saved target's `promptfoo://provider/` reference, including the target ID, to `providers`. If you already define a provider locally, set `config.linkedTargetId` to the full reference to associate uploaded results with the target.

For presets that offer **Download local evaluation config**, save the target first, then download the file. Keep custom endpoints, tools, and other provider overrides in that local file. Set the provider credentials on every machine that runs the test.

### Use a local provider file

Some presets use a separate file for connection details. Choose a preset based on how you interact with the target.

| Target                  | What to set in the provider file                                                                                                                                    |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WebSocket Endpoint      | Set the URL, message template, response transform, timeout, and session behavior.                                                                                   |
| Web Browser             | Define the steps to open the application, enter a prompt, and read the result.                                                                                      |
| A2A Agent or MCP Server | Set the agent URL or the command and arguments to start the MCP server.                                                                                             |
| Coding agent            | For Codex, Claude Code, and OpenCode, review file, tool, network, and session permissions. Use a disposable working directory. For OpenClaw, configure the gateway. |
| Voyage AI               | Set the embedding model and the API key reference. Check the response format before comparing vectors.                                                              |
| Custom Target           | Point the provider to your JavaScript, Python, or Go implementation. Choose **Shell Command** to run an executable.                                                 |

1. Save the target and download the provider file from **Configuration**.
2. Keep the generated filename and place the file beside the CLI eval configuration. Set the endpoint, script path, or tool settings in the file and install any dependencies on the runner.
3. Use the saved target reference in the eval. If you run the same test in CI, make the provider file and its dependencies available there, too.

Only run provider files and commands you trust. Programs the CLI starts,
  including local Model Context Protocol (MCP) servers, can inherit the runner's
  environment variables. Isolate the process and pass it only the credentials it
  needs. Keep your Promptfoo CLI token out of that environment.

## Validate the connection

[Connect the CLI](https://developers.openai.com/api/docs/guides/promptfoo-enterprise.md#connect-the-cli) to the same project. Run the check from a machine that can reach the target. Use a test account and synthetic data.

### HTTP endpoints

By default, `promptfoo validate target` can send the provider configuration,
  raw response, parsed output, and response headers to Promptfoo for analysis.
  The configuration can contain credentials the CLI resolved from the
  environment. Disabling result sharing doesn't disable this analysis.

1. Set `PROMPTFOO_DISABLE_REMOTE_GENERATION=true` for the validation command to skip remote analysis. Scope this setting to the check so you can still generate attacks and grade responses in later scans.
2. Copy the command from the saved HTTP target. Check the target ID after `-t` and run the command.
3. Check the request on your test server. With remote analysis off, the automated session check can report a failure. For a stateful endpoint, review both turns on the server to confirm that the same session carries over. Start a new session and check that it doesn't inherit the previous conversation.
4. To see the parsed answer, use the target in an [eval](https://developers.openai.com/api/docs/guides/promptfoo-evals.md) with one synthetic test case. Run `promptfoo eval --no-share` and compare the output with the response from your server.

If the response is empty, check **Response Transform**. If a request fails, check the network connection and authentication variables on the runner.

### Other providers

Run a [small eval](https://developers.openai.com/api/docs/guides/promptfoo-evals.md) with a test input your provider accepts. For example, an MCP server may expect a structured tool call. Check local file paths, permissions, and dependencies before increasing the number of cases. Use `--no-share` with `promptfoo eval` to skip uploading the test results.

## Manage saved targets

Open a target's **Settings** to update the connection or application context. Changes affect future runs. Past results keep their original context. Use **View YAML** to inspect the configuration before running it.

- Use **Duplicate target** to start from a supported saved configuration. If Promptfoo can't copy the settings, create a new target and configure them again.
- If **Archive** is available, archive a target to remove it from active lists and new scans while keeping its configuration and history. Select **Archived** to restore it.

## Manage team secrets

If you have permission to manage team secrets, open **Team Settings** > **Secrets**. Select **Create Secret**, give it a name, and enter the value. Teammates with permission to update secrets can reveal secret values. Check **References** before you rotate or delete a secret. Team secrets don't set environment variables on the runner.

Next, [run an eval](https://developers.openai.com/api/docs/guides/promptfoo-evals.md) or [create a red team scan](https://developers.openai.com/api/docs/guides/promptfoo-red-teaming.md).