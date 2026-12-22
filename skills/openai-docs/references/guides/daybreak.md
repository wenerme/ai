# Use Daybreak in the Responses API

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Set `access_programs.cyber` in a Responses API request to select [Daybreak Blue or Daybreak Red](https://help.openai.com/en/articles/20001258-trusted-access-for-cyber). Other [API cybersecurity safeguards](https://developers.openai.com/api/docs/guides/safety-checks/cybersecurity.md) still apply.

If OpenAI approved you for Daybreak Blue as an individual, [sign in to
  Codex](https://developers.openai.com/codex/auth#sign-in-with-chatgpt) with your approved ChatGPT account.
  Individual approval doesn't grant access to Blue with an API key, even in
  Codex.

For API access, OpenAI must approve your API organization for Daybreak. Ask an organization owner to [enable the approved access level](https://help.openai.com/en/articles/20001531-openai-daybreak-set-up-access-for-your-team#set-up-api-project-access) in a named (non-default) project. Use credentials from that project.

To enable Daybreak Red on a project or create an API key in a project where Red is already enabled, sign in with [enterprise single sign-on (SSO) or phishing-resistant multi-factor authentication (MFA)](https://help.openai.com/en/articles/20001734-openai-daybreak-trusted-access-requirements#daybreak-red-for-organizations). For MFA, use a hardware or software passkey. SMS and authenticator app codes don't qualify. If you signed in another way, sign in again with SSO or a passkey and retry.

You can also [use Daybreak in the Agents API](https://developers.openai.com/api/docs/guides/agents-api/configuration.md#use-daybreak-in-a-session). Set `access_programs.cyber` when you create or update a session, not on individual messages. The request and response examples below use the Responses API.






## Daybreak model access

Use a project with access to the model and program. Set `access_programs.cyber` to the value shown.




| Cyber models            | Required approval                            | Value to send  |
| ----------------------- | -------------------------------------------- | -------------- |
| `gpt-6.2-cyber`         | Red + [model approval](#set-up-cyber-models) | `daybreak_red` |
| `gpt-6-cyber`           | Red                                          | `daybreak_red` |
| `gpt-5.6-cyber`         | Red                                          | `daybreak_red` |
| `gpt-5.5-cyber-preview` | Red                                          | `daybreak_red` |

| General-purpose models | Required approval | Value to send   |
| ---------------------- | ----------------- | --------------- |
| `gpt-6.3-astra`        | Red               | `daybreak_blue` |
| `gpt-6.2-astra`        | Red               | `daybreak_blue` |
| `gpt-6.2-sol`          | Red               | `daybreak_blue` |
| `gpt-6.1-sol`          | Red               | `daybreak_blue` |
| `gpt-6.1-terra`        | Red               | `daybreak_blue` |
| `gpt-6-astra`          | Red               | `daybreak_blue` |
| `gpt-6-sol`            | Blue or Red       | `daybreak_blue` |
| `gpt-6-luna`           | Blue or Red       | `daybreak_blue` |
| `gpt-5.6-sol`          | Blue or Red       | `daybreak_blue` |
| `gpt-5.6-terra`        | Blue or Red       | `daybreak_blue` |
| `gpt-5.6-luna`         | Blue or Red       | `daybreak_blue` |



For general-purpose models, always send `daybreak_blue` for reduced refusals, even if your project requires Daybreak Red.

If your project uses Zero Data Retention, [configure Private Safety Processing](https://developers.openai.com/api/docs/guides/private-safety-processing.md) to get reduced refusals on GPT-6.2 and later general-purpose models.

Only organizations with existing access can use `gpt-5.5-cyber-preview`.
  Requests will fail after [the model retires on February 1,
  2027](https://developers.openai.com/api/docs/deprecations.md#2026-11-05-gpt-55-cyber). Before then, switch to
  a [Cyber model](#choose-the-model-and-access-program) your project can access.






## Set up Cyber models

Daybreak Red includes [GPT-6 Cyber](https://developers.openai.com/api/docs/models/gpt-6-cyber). For [GPT-6.2 Cyber](https://developers.openai.com/api/docs/models/gpt-6.2-cyber), your API organization also needs separate model approval. Your account team can confirm access.

1. **Choose a project.** Use a named project with Daybreak Red enabled in the approved organization.
2. **Choose how to authenticate.** If you use a project API key, [allowlist the public IP addresses](https://developers.openai.com/api/docs/guides/ip-allowlist.md) your application sends requests from. To use [workload identity federation](https://developers.openai.com/api/docs/guides/workload-identity-federation.md#use-workload-identity-with-the-openai-api) without an IP allowlist, ask your account team to confirm the exception for your project.
3. **Check data retention.** If your project uses Zero Data Retention or Modified Abuse Monitoring, [configure Private Safety Processing](https://developers.openai.com/api/docs/guides/private-safety-processing.md) and verify that storage shows **Validated**.

### Send a GPT-6.2 Cyber request

Send a `POST` request to `/v1/responses` with credentials from the project you chose. Set `model` to `gpt-6.2-cyber` and `access_programs.cyber` to `daybreak_red`. For `input`, try “Suggest one regression test for a path traversal fix.”




If you already use `gpt-6-cyber`, confirm your organization has approval for GPT-6.2 Cyber before you switch. Change the model ID to `gpt-6.2-cyber` and keep `daybreak_red`.

Check that the response returns `gpt-6.2-cyber` in `model` and, when present, `daybreak_red` in `access_programs.cyber`.

If you get `404 model_not_found`, check the model ID and confirm that your credentials belong to a project with access to GPT-6.2 Cyber. Creating another key in the same project doesn't grant model access. For other errors, see [Daybreak API errors](#handle-errors).

## Understand defaults when omitted

If you omit `access_programs.cyber`, the default depends on the model and your project's access.

- **General-purpose models:** Explicitly send `daybreak_blue` for reduced refusals.
- **Cyber models:** The default is `daybreak_red`. Requests fail if you lack the required access.

To use standard safeguards on a compatible model, set `access_programs.cyber` to `standard`.

Both `access_programs` and `cyber` are optional. The API rejects `null` for either field.

## Send a request

In your approved API organization, choose a project with Daybreak Blue enabled. Use an API key from that project to send `daybreak_blue` with `gpt-5.6-sol`.

```bash
curl https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-5.6-sol",
    "input": "Explain how to validate a security patch in a test environment.",
    "access_programs": {
      "cyber": "daybreak_blue"
    }
  }'
```


To use another model, set `model` and `access_programs.cyber` to the values in its row of the [model table](#choose-the-model-and-access-program).

## Check the response

When available, `access_programs.cyber` records the selected program. This partial response shows Daybreak Blue for the `gpt-5.6-sol` request.

```json
{
  "model": "gpt-5.6-sol",
  "access_programs": {
    "cyber": "daybreak_blue"
  }
}
```


When no program is specified and the request uses standard safeguards, `access_programs` is `null`.

## Handle errors

| HTTP status and code             | What to do                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `400 invalid_access_program`     | The selected model requires a different program value. Change `access_programs.cyber` to the value named in the error, then retry.                                                                                                                                                                                                                                                                                                                                              |
| `400 unsupported_access_program` | Switch to a model that supports Daybreak, or set `access_programs.cyber` to `standard` to keep using this model with standard safeguards.                                                                                                                                                                                                                                                                                                                                       |
| `403 access_program_not_enabled` | If your organization needs approval, ask an owner to check the [access requirements for Blue or invitation-only Red](https://help.openai.com/en/articles/20001258-openai-daybreak-trusted-access). If your organization already has approval, [check your project and API key](https://help.openai.com/en/articles/20001259-daybreak-trusted-access-troubleshooting). |

Unknown fields, invalid values, and request-side `null` values fail validation. Model permissions and cybersecurity safeguards still apply. For more help, see [Daybreak troubleshooting](https://help.openai.com/en/articles/20001259).