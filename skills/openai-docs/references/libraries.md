# SDKs and CLI

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

This page covers the main ways to build with the [OpenAI API](https://developers.openai.com/api/reference/overview): official SDKs for application code, the [OpenAI CLI](https://developers.openai.com/api/docs/libraries/openai-cli.md) for shell-native workflows, the Agents SDK for orchestration, or your own preferred HTTP client.

## Create and export an API key

Before you begin, [create an API key in the dashboard](https://platform.openai.com/api-keys), which you'll use to securely [access the API](https://developers.openai.com/api/reference/overview). Store the key in a safe location, like a [`.zshrc` file](https://www.freecodecamp.org/news/how-do-zsh-configuration-files-work/) or another text file on your computer. Once you've generated an API key, export it as an [environment variable](https://en.wikipedia.org/wiki/Environment_variable) in your terminal.



macOS / Linux

    Export an environment variable on macOS or Linux systems

```bash
export OPENAI_API_KEY="your_api_key_here"
```

  

  

    
Windows

    Export an environment variable in PowerShell

```bash
setx OPENAI_API_KEY "your_api_key_here"
```



OpenAI SDKs are configured to automatically read your API key from the system environment.

## Install an official SDK



TypeScript

    

To use the OpenAI API in TypeScript applications running on Node.js, Deno, or Bun, you can use the official [OpenAI SDK for TypeScript](https://github.com/openai/openai-node). The same `openai` package also supports plain JavaScript. Get started by installing the SDK using [npm](https://www.npmjs.com/) or your preferred package manager:

Install the OpenAI SDK with npm

```bash
npm install openai
```



With the OpenAI SDK installed, create a file called `example.mts` and copy the example code into it. The `.mts` extension makes this TypeScript file an ES module, including in CommonJS projects:

Test a basic API request

```typescript
import OpenAI from "openai";
const client = new OpenAI();

const response = await client.responses.create({
  model: "gpt-6.3-astra",
  input: "Write a one-sentence bedtime story about a unicorn.",
});

console.log(response.output_text);
```



Execute the code with `node --experimental-strip-types example.mts` on Node.js 22.6 or later (or use the equivalent command for Deno or Bun). In a few moments, you should see the output of your API request.

To run this example as plain JavaScript, save the same code as `example.mjs` and run `node example.mjs`.

[Learn more on GitHub](https://github.com/openai/openai-node)

Discover more SDK capabilities and options on the library's GitHub README.


  

  

    
Python

    

To use the OpenAI API in Python, you can use the official [OpenAI SDK for Python](https://github.com/openai/openai-python). Get started by installing the SDK using [pip](https://pypi.org/project/pip/):

Install the OpenAI SDK with pip

```bash
pip install openai
```



With the OpenAI SDK installed, create a file called `example.py` and copy the example code into it:

Test a basic API request

```python
from openai import OpenAI

client = OpenAI()

response = client.responses.create(
    model="gpt-6.3-astra",
    input="Write a one-sentence bedtime story about a unicorn.",
)

print(response.output_text)
```



Execute the code with `python example.py`. In a few moments, you should see the output of your API request.

[Learn more on GitHub](https://github.com/openai/openai-python)

Discover more SDK capabilities and options on the library's GitHub README.


  

  

    
.NET

    

In collaboration with Microsoft, OpenAI provides an officially supported API client for C#. You can install it with the .NET CLI from [NuGet](https://www.nuget.org/).

```bash
dotnet add package OpenAI
```


An API request to the [Responses API](https://developers.openai.com/api/reference/resources/responses/methods/create) would look like this:

Test a basic API request

```csharp
using OpenAI.Responses;
#pragma warning disable OPENAI001

string key = Environment.GetEnvironmentVariable("OPENAI_API_KEY")!;
ResponsesClient client = new(key);

ResponseResult response = await client.CreateResponseAsync(
    "gpt-6.3-astra",
    "Say 'this is a test.'"
);

Console.WriteLine($"[ASSISTANT]: {response.GetOutputText()}");
```



  

  

    
Java

    

Add the OpenAI Java SDK to your project's `pom.xml`.

```xml
<dependency>
  <groupId>com.openai</groupId>
  <artifactId>openai-java</artifactId>
  <version>5.10.0</version>
</dependency>
```



If you're upgrading from v4, see [Migrate to OpenAI SDK v5 for Java](https://developers.openai.com/api/docs/guides/java-sdk-migration.md).

An API request to the [Responses API](https://developers.openai.com/api/reference/resources/responses/methods/create) looks like this:

Test a basic API request

```java
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.responses.Response;
import com.openai.models.responses.ResponseCreateParams;

public class Main {
  public static void main(String[] args) {
    OpenAIClient client = OpenAIOkHttpClient.fromEnv();

    ResponseCreateParams params =
        ResponseCreateParams.builder().input("Say this is a test").model("gpt-6.3-astra").build();

    Response response = client.responses().create(params);
    response.output().stream()
        .flatMap(item -> item.message().stream())
        .flatMap(message -> message.content().stream())
        .flatMap(content -> content.outputText().stream())
        .forEach(outputText -> System.out.println(outputText.text()));
  }
}
```



To learn more about using the OpenAI API in Java, check out the GitHub repo linked below!

[Learn more on GitHub](https://github.com/openai/openai-java)

Discover more SDK capabilities and options on the library's GitHub README.


  

  

    
Go

    

Use the Go SDK to make your first request to the [Responses API](https://developers.openai.com/api/reference/resources/responses/methods/create):

Test a basic API request

```go
package main

import (
	"context"
	"fmt"

	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/responses"
)

func main() {
	client := openai.NewClient()

	resp, err := client.Responses.New(context.TODO(), responses.ResponseNewParams{
		Model: "gpt-6.3-astra",
		Input: responses.ResponseNewParamsInputUnion{OfString: openai.String("Say this is a test")},
	})
	if err != nil {
		panic(err.Error())
	}

	fmt.Println(resp.OutputText())
}
```



To learn more about using the OpenAI API in Go, check out the GitHub repo linked below!

[Learn more on GitHub](https://github.com/openai/openai-go)

Discover more SDK capabilities and options on the library's GitHub README.


  

  

    
Ruby

    

The official [OpenAI SDK for Ruby](https://github.com/openai/openai-ruby) requires Ruby 3.3.0 or later. If you use an earlier version of the gem, read the [Ruby SDK 1.0 migration guide](https://developers.openai.com/api/docs/guides/ruby-sdk-migration.md). To get started, add the gem to your application:

Install the OpenAI SDK with Bundler

```ruby
gem "openai"
```



With the OpenAI SDK installed, create a file called `example.rb` and copy the example code into it:

Test a basic API request

```ruby
require "openai"

openai = OpenAI::Client.new

response = openai.responses.create(
  model: "gpt-6.3-astra",
  input: "Write a one-sentence bedtime story about a unicorn."
)

puts(response.output_text)
```



Execute the code with `ruby example.rb`. In a few moments, you should see the output of your API request.

[Learn more on GitHub](https://github.com/openai/openai-ruby)

Discover more SDK capabilities and options on the library's GitHub README.


  

  

    
CLI

    

To call the OpenAI API directly from your terminal, install the generated `openai` command-line tool:

Install the OpenAI CLI with Homebrew

```bash
brew install openai/tools/openai
```



Then run a basic API request from your shell:

Test a basic API request

```bash
openai responses create \
  --model "gpt-6.3-astra" \
  --input "Write a one-sentence bedtime story about a unicorn." \
  --raw-output \
  --transform 'output.#(type=="message").content.0.text'
```



Use the CLI for repeatable terminal workflows such as extracting structured data from files, generating images, creating speech, and composing API calls with shell tools like `jq`.

[OpenAI CLI guide](https://developers.openai.com/api/docs/libraries/openai-cli.md)

Learn more about CLI workflows and command patterns.



## Use the Agents SDK

Use the official OpenAI SDKs above for direct API requests. Use the Agents SDK
when your application needs code-first orchestration for agents, tools,
handoffs, guardrails, tracing, or sandbox execution.

If you are deciding between direct API requests and code-first orchestration,
see [how the Responses API compares with the Agents SDK](https://developers.openai.com/api/docs/guides/agents.md#agents-sdk-vs-responses-api).

[Agents SDK quickstart](https://developers.openai.com/api/docs/guides/agents/quickstart.md)

Build your first agent with the Agents SDK.



- [OpenAI Agents SDK for TypeScript](https://github.com/openai/openai-agents-js)
- [OpenAI Agents SDK for Python](https://github.com/openai/openai-agents-python)

## Azure OpenAI libraries

Microsoft's Azure team maintains libraries that are compatible with both the OpenAI API and Azure OpenAI services. Read the library documentation below to learn how you can use them with the OpenAI API.

- [Azure OpenAI client library for .NET](https://github.com/Azure/azure-sdk-for-net/tree/main/sdk/openai/Azure.AI.OpenAI)
- [Azure OpenAI client library for JavaScript](https://github.com/Azure/azure-sdk-for-js/tree/main/sdk/openai/openai)
- [Azure OpenAI client library for Java](https://github.com/Azure/azure-sdk-for-java/tree/main/sdk/openai/azure-ai-openai)
- [Azure OpenAI client library for Go](https://github.com/Azure/azure-sdk-for-go/tree/main/sdk/ai/azopenai)

---

## Community libraries

The libraries below are built and maintained by the broader developer community. You can also [watch our OpenAPI specification](https://github.com/openai/openai-openapi) repository on GitHub to get timely updates on when we make changes to our API.

Please note that OpenAI does not verify the correctness or security of these projects. **Use them at your own risk!**

### Clojure

- [openai-clojure](https://github.com/wkok/openai-clojure) by [wkok](https://github.com/wkok)

### Dart/Flutter

- [`openai`](https://github.com/anasfik/openai) by [anasfik](https://github.com/anasfik)

### Delphi

- [DelphiOpenAI](https://github.com/HemulGM/DelphiOpenAI) by [HemulGM](https://github.com/HemulGM)

### Elixir

- [openai.ex](https://github.com/mgallo/openai.ex) by [mgallo](https://github.com/mgallo)

### Kotlin

- [openai-kotlin](https://github.com/Aallam/openai-kotlin) by [Mouaad Aallam](https://github.com/Aallam)

### PHP

- [orhanerday/open-ai](https://packagist.org/packages/orhanerday/open-ai) by [orhanerday](https://github.com/orhanerday)
- [openai-php client](https://github.com/openai-php/client) by [openai-php](https://github.com/openai-php)

### Rust

- [async-openai](https://github.com/64bit/async-openai) by [64bit](https://github.com/64bit)

### Scala

- [openai-scala-client](https://github.com/cequence-io/openai-scala-client) by [cequence-io](https://github.com/cequence-io)

### Swift

- [AIProxySwift](https://github.com/lzell/AIProxySwift) by [Lou Zell](https://github.com/lzell)
- [OpenAIKit](https://github.com/dylanshine/openai-kit) by [dylanshine](https://github.com/dylanshine)
- [OpenAI](https://github.com/MacPaw/OpenAI/) by [MacPaw](https://github.com/MacPaw)

### Unity

- [com.openai.unity](https://github.com/RageAgainstThePixel/com.openai.unity) by [RageAgainstThePixel](https://github.com/RageAgainstThePixel)

### Unreal Engine

- [OpenAI-Api-Unreal](https://github.com/KellanM/OpenAI-Api-Unreal) by [KellanM](https://github.com/KellanM)

## Other OpenAI repositories

- [tiktoken](https://github.com/openai/tiktoken) - counting tokens
- [`simple-evals`](https://github.com/openai/simple-evals): evaluation library
- [mle-bench](https://github.com/openai/mle-bench) - library to evaluate machine learning engineer agents
- [gym](https://github.com/openai/gym) - reinforcement learning library
- [swarm](https://github.com/openai/swarm) - educational orchestration repository