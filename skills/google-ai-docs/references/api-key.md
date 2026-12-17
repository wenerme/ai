> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Using Gemini API keys

To use the Gemini API, you must authenticate your requests. You can
authenticate using a standard or authorization API key.

[Create or view a Gemini API Key](https://aistudio.google.com/apikey)

## API key types: Standard versus Authorization {#api-keys}

API keys provide access to the Gemini API, but their security characteristics
differ. The Gemini API is transitioning from standard API keys to authorization
keys to improve security:

* **Standard API keys**: Associate requests with a Google Cloud project for
  billing and quota purposes. Standard keys don't identify a caller, which
  limits the granularity of permissions and access control they can support.

* **Authorization (auth) keys**: Bound directly to a Google Cloud service
  account. When you use an authorization key, your requests are processed
  under the identity of that bound service account, enabling granular access
  control. Authorization keys are restricted to the Generative Language API
  (Gemini API) by default and provide fast-acting leaked key enforcement that
  quickly stops the usage of leaked keys detected by our systems.


To ensure secure usage, Gemini API will move from standard keys to auth keys:

* **Auth keys default**: Starting May 28, 2026, all new API keys created in
  Google AI Studio are automatically created as auth keys.

* **Unrestricted keys rejected**: The Gemini API rejects requests
  from **unrestricted standard keys**. Standard API keys that have explicit
  restrictions applied continue to work. This restriction prevents the
  unauthorized use of keys that might be shared publicly or linked to other
  services.


> **Note:**
>
>  Requests authenticated by authorization keys are not
> recorded in Google Cloud service account usage metrics. Newly created
> authorization keys can take up to one minute to activate. If an immediate
> request returns an HTTP `401` (`UNAUTHENTICATED`) error, wait about a minute and
> retry.

## Managing API keys in Google AI Studio {#getting-started}

You can manage your projects and keys directly in [Google AI Studio](https://aistudio.google.com/apikey).

### Google Cloud projects {#google-cloud-projects}

Every Gemini API key is associated with a [Google Cloud project](https://cloud.google.com/resource-manager/docs/creating-managing-projects).
Google Cloud projects manage billing, collaborators, and permissions. Google AI
Studio provides a lightweight interface to access these projects.

* **Default project**: If you are a new user, Google AI Studio automatically
  creates a default Google Cloud project and API key after you accept the
  Terms of Service. You can rename this project by navigating to the
  **Projects** view in your dashboard.

* **Existing projects**: If you already have a Google Cloud account, AI
  Studio does not create a default project. Instead, you must import your
  existing projects.

* **Starter Tier projects**: Google-managed
  [Starter Tier projects](/docs/aistudio-deploying#starter-tier-limitations)
  for Build mode publishing don't appear on the AI Studio **Projects** page.
  To upgrade one in place, open
  `https://console.cloud.google.com/welcome?project={PROJECT_ID}` in the
  Google Cloud console.


### Importing projects {#import-projects}

By default, Google AI Studio does not display all of your Google Cloud
projects. You must import the projects you want to use:

1. Go to [Google AI Studio](https://aistudio.google.com).

2. Open the **Dashboard** from the left panel and select **Projects**.

3. Click the **Import projects** button.

4. Search for and select the Google Cloud project you want to import, then
   click **Import**.

5. Once imported, navigate to the **API Keys** page in the dashboard to
   create a key in that project.


Imported projects may need [project verification](/docs/verification) before
they can use the Gemini API free tier. You can also
[set up billing](/docs/billing#setup-billing) to use the paid tier instead.

### Troubleshooting project creation permissions {#project-permission}

If you cannot create a project in Google AI Studio, your Google Account lacks
permission or your organization blocks Google Cloud project creation.

Ask your Google Workspace or Google Cloud administrator to turn on Google Cloud
for your account and grant these permissions:

*   `resourcemanager.projects.create`: Allows creating a project under your
    Google Cloud organization. The **Project Creator** role
    (`roles/resourcemanager.projectCreator`) includes this permission.
*   `serviceusage.services.enable`: Enables the Generative Language API on the
    new project.

AI Studio creates projects at the organization level and cannot select a parent
folder. If your organization restricts project creation to a folder or to
administrators, create the project in the
[Google Cloud console](https://console.cloud.google.com/projectcreate) or ask an
administrator for an existing project. You can then
[import it into AI Studio](/docs/api-key#import-projects).

You also cannot create a project if you reach your Google Cloud project quota or
the AI Studio limit (10 created projects or 50 imported projects). For
organization policy checks and administrator steps, see
[Admin and Workspace troubleshooting](/docs/workspace#admin-troubleshooting) and
[Google Cloud IAM permissions for AI Studio](/docs/troubleshoot-ai-studio#iam-permissions).

### Troubleshooting key creation permissions {#key-permission}

If the **Create API key** button is unavailable and displays the message:
*"You do not have permission to create a key in this project"*, you lack the
required IAM permissions.

Ask your Google Cloud project or organization administrator to grant you a role
containing the following permissions (such as Project Editor):

* `resourcemanager.projects.get`: Allows AI Studio to look up the project.

* `apikeys.keys.create`: Allows key generation.

* `serviceusage.services.enable`: Ensures the Generative Language API is
  enabled.

* `iam.serviceAccounts.create`: Required to create the linked service account.

* `iam.serviceAccountApiKeyBindings.create`: Binds the service account to the
  API key.


If you cannot get administrative access, you can create a new Google Cloud
project that is not associated with an organization to generate your keys.

### Unknown keys on the Usage page {#unknown-keys}

The [Usage page](https://aistudio.google.com/usage) in Google AI Studio groups
requests it can't match to a named API key in the project under
**(unknown keys)**. This includes keys deleted more than 30 days ago, keys
without a display name, and requests made with other credentials, such as OAuth.

## Creating keys in the Google Cloud console {#cloud-console}

Google AI Studio only displays keys that are unrestricted or restricted to the
Gemini API. If you can't use AI Studio, or you want to manage all of your API
keys in one place, follow the Cloud documentation on [creating an API key](https://cloud.google.com/docs/authentication/api-keys#create).
Creating a Gemini API key requires binding it to a
[service account](https://cloud.google.com/iam/docs/service-account-overview).
Projects created outside Google AI Studio may need
[project verification](/docs/verification) before they can use the free tier.

## Setting up your environment {#setup-environment}

Once you have a key, configure your environment to use it securely in your
applications.

### Option 1: Use environment variables (Recommended) {#set-api-env-var}

Set the environment variable `GEMINI_API_KEY` or `GOOGLE_API_KEY`. The Gemini
API client libraries automatically detect and use these variables. If both are
set, `GOOGLE_API_KEY` takes precedence.

> **Note:**
>
> For API key environment variables, the [Gemini API
> CLI](/docs/cli#authentication) (`gemini-api`) reads `GEMINI_API_KEY` and ignores
> `GOOGLE_API_KEY`.

Select your operating system to set the variable:

Linux/macOS - Bash

Verify if you have a bash configuration file:

```posix-terminal
~/.bashrc
```

If not, create one and open it:

```posix-terminal
touch ~/.bashrc && open ~/.bashrc
```

Add the export command at the end of the file:

```posix-terminal
export GEMINI_API_KEY=[YOUR_API_KEY_HERE]
```

Save the file, then apply the changes:

```posix-terminal
source ~/.bashrc
```

macOS - Zsh

Verify if you have a zsh configuration file:

```posix-terminal
~/.zshrc
```

If not, create one and open it:

```posix-terminal
touch ~/.zshrc && open ~/.zshrc
```

Add the export command:

```posix-terminal
export GEMINI_API_KEY=[YOUR_API_KEY_HERE]
```

Save the file, then apply the changes:

```posix-terminal
source ~/.zshrc
```

Windows

1. Search for "Environment Variables" in the Windows search bar.
2. Click **Environment Variables** in the System Properties dialog.
3. Under **User variables** or **System variables**, click **New...**.
4. Set the variable name to `GEMINI_API_KEY` and the value to your API key.
5. Click **OK** to save. Open a new terminal session to load the variable.

### Option 2: Provide the API key explicitly in code {#provide-api-key-explicitly}

You can pass the API key explicitly when initializing the client. Only do this
if you cannot use environment variables.

Python

```python
from google import genai

client = genai.Client(api_key="YOUR_API_KEY")

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Explain how AI works in a few words"
)
print(interaction.output_text)
```

JavaScript

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: "YOUR_API_KEY" });

async function main() {
  const interaction = await ai.interactions.create({
    model: "gemini-4-hydrogen",
    input: "Explain how AI works in a few words",
  });
  console.log(interaction.output_text);
}

await main();
```

Java

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;

Client client = Client.builder().apiKey("YOUR_API_KEY").build();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-4-hydrogen"))
        .input(InteractionsInput.of("Explain how AI works in a few sentences."))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

System.out.println(interaction.outputText().orElse(""));
```

Go

```go
package main

import (
    "context"
    "fmt"
    "log"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        APIKey: "{{ '<var>YOUR_API_KEY</var>' }}",
    })
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-4-hydrogen"),
            Input: interactions.NewInteractionsInput("Explain how AI works in a few sentences."),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```



C#

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client(apiKey: "YOUR_API_KEY");

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-4-hydrogen",
    Input = InteractionsInput.CreateStr("Explain how AI works in a few sentences."),
});

Console.WriteLine(response.Interaction?.OutputText);
```

REST

```bash
curl "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H 'Content-Type: application/json' \
  -H "x-goog-api-key: YOUR_API_KEY" \
  -H "Api-Revision: 2026-05-20" \
  -X POST \
  -d '{
    "model": "gemini-4-hydrogen",
    "input": "Explain how AI works in a few words"
  }'
```

## Security and secret management {#security}

Treat your Gemini API key like a password. If compromised, others can consume
your project's quota, incur unexpected billing charges, and access private
resources.

### Critical security rules {#critical-security-rules}

* **Keep keys confidential**: Never check API keys into source control systems
  like Git.

* **Never expose keys client-side in production**: Do not hardcode API keys
  directly in web or mobile apps. Keys compiled in client-side code can be
  extracted by users. To secure client-side apps, run a backend proxy
  server to make the actual API calls.


### Secret management best practices {#secret-management}

* **Environment variables**: Read keys from environment variables rather than
  configuration files.

* **Secret Manager**: For production, store your keys in a secure secret store
  such as [Google Cloud Secret Manager](https://cloud.google.com/secret-manager).

* **Billing alerts**: Set up billing alerts in the Google Cloud console to
  notify you if usage or costs spike.


### Leak response checklist {#leak-response}

If you suspect your API key has been leaked:

1. **Generate a new key**: Create a replacement key in Google AI Studio or the
   Cloud console.

2. **Update your application**: Deploy your code using the new key.

3. **Disable or delete the compromised key**: Disable the leaked key in the
   Cloud console once the new key is verified. Do not delete the old key until
   the new key is fully active to avoid application downtime.

4. **Audit usage**: Check billing reports and aggregate API usage metrics in
   Google AI Studio and the Google Cloud console to identify unauthorized
   activity.


> **Note:**
>
> The Gemini Developer API (`generativelanguage.googleapis.com`) provides
> aggregate project and key usage metrics, not per-request Cloud Audit Data Access
> (`DATA_READ`) logs, caller IP addresses (`callerIp`), or user-agent telemetry in
> Cloud Logging. If your workload requires per-request Cloud Audit logs or IAM and
> VPC Service Controls governance, migrate to the
> [Gemini platform API](/docs/migrate-to-cloud) (`aiplatform.googleapis.com`).

## Restricting and securing your keys {#restricting-keys}

Adding restrictions to your API keys minimizes the potential damage if a key is
compromised.

### Apply request origin restrictions {#request-origin-restrictions}

Origin restrictions limit which IP addresses, websites, or applications can use
your key.

1. Go to the [Google Cloud console credentials page](https://console.cloud.google.com/apis/credentials).

2. Select your project, and click the name of the API key you want to restrict.

3. Under **Application restrictions**, select **IP addresses** (or the
   appropriate restriction type for your environment).

4. Specify the allowed IP addresses or ranges, then click **Save**.


### Securing unrestricted standard API keys {#secure-unrestricted-keys}

To continue using the Gemini API, you must secure any unrestricted keys.

#### Method A: Restrict the key to the Gemini API only (AI Studio) {#method-a-restrict-the-key-to-the-gemini-api-only-ai-studio}

If you only use the key for the Gemini API, secure it directly in AI Studio:

1. On the **API Keys** page in [Google AI Studio](https://aistudio.google.com/api-keys), locate keys marked with the
   **Unrestricted** label.

2. Hover over the label and click **Add restrictions** in the dialog.

3. Select **Restrict to Gemini API only**.

4. Click **Restrict key** to confirm.


> **Note:**
>
> To restrict an API key, you must have the `apikeys.keys.update` permission
> on the associated Google Cloud project. This permission is included in roles
> like **API Keys Admin** or **Editor**.

#### Method B: Restrict the key for other services (Google Cloud console) {#method-b-restrict-the-key-for-other-services-google-cloud-console}

If the key is shared with other Google APIs (not recommended), restrict it in
the Cloud console. **Note: Gemini API requests using this key will fail after
these restrictions are applied.**

1. Visit the [Google Cloud console credentials page](https://console.cloud.google.com/apis/credentials).

2. Select the project and the API key.

3. Under **API restrictions**, select **Restrict key**.

4. From the drop-down, select the APIs you want this key to access. Do not
   select the **Generative Language API**.

5. Click **Save**. Create a separate, restricted key in AI Studio to continue
   using the Gemini API.


### Blocked dormant keys {#blocked-keys}

Starting May 7, 2026, the Gemini API blocks unrestricted API keys that have
been dormant for an extended period. These keys show a **Blocked** tag in AI
Studio. You must generate a new key or use an existing restricted key to
continue.

## Migrate to an auth key {#migrate-to-auth-key}

Follow these steps to create a new auth API key and update your applications:

1. Go to the [AI Studio API Keys page](https://aistudio.google.com/api-keys).

2. Check the **Key Type** column to identify any keys listed as **Standard**.

3. Click **Create API key** to generate a new key. All new keys created in
   AI Studio are automatically created as auth keys.

4. Copy the new auth API key.

5. Update your application code, environment variables, and any deployment
   configurations to use the new auth API key.

6.  Test your application to confirm it works correctly with the new key. Newly
    created auth keys can take up to one minute to activate. If an initial
    request returns an HTTP `401` error, wait about a minute and retry.

7. Once verified, delete or revoke your old traffic key to prevent misuse.


> **Note:**
>
> If you don't see your keys, you may need to import your Cloud projects
> into AI Studio. Refer to the [import projects](/docs/api-key#import-projects) section
> for instructions.

## Limitations {#limitations}

Google AI Studio imposes the following project and key management limitations:

* You can create a maximum of 10 projects at a time from the Google AI Studio
  **Projects** page.

* The **API keys** and **Projects** pages display a maximum of 100 keys and 50
  projects.

* Only API keys that are unrestricted or restricted specifically to the
  Generative Language API (Gemini API) are displayed.


For advanced project management or to modify keys with other restrictions, use
the [Google Cloud console credentials page](https://console.cloud.google.com/apis/credentials).
