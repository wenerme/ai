# Migrate to OpenAI SDK v5 for Java

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

OpenAI SDK v5 changes how Java applications read model properties and removes the retired Assistants, Threads, Evals, and Videos clients.

## Upgrade your dependency

Update the full SDK dependency to `com.openai:openai-java:5.0.0`. If your application only uses the stable Responses API, v5 also offers `com.openai:openai-java-responses`. If you use more than one OpenAI Java SDK artifact, align their versions with `com.openai:openai-java-bom`. See the [Responses package setup guide](https://github.com/openai/openai-java/blob/v5.0.0/docs/v5-migration/v5-responses-package.md) for Maven and Gradle configuration.

The SDK runs on Java 8 or later. Kotlin applications need a Kotlin compiler version of 2.3.0 or later. If your build pins Jackson or OkHttp, check the [v5 dependency versions](https://github.com/openai/openai-java/blob/v5.0.0/docs/v5-migration/README.md#java-and-kotlin-dependencies).

## Update calls and tests

1. **Read model properties.** Model property access methods such as `response.id()` now return `Optional`. Use `response.idOrThrow()` when your code requires a value. Use a method that returns `Optional` when your code can handle a missing value.
1. **Replace retired client calls.** Move Assistants and Threads workflows to [Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration.md). Remove calls to `videos()`.
1. **Move hosted evaluations to Promptfoo.** The Evals API shut down, and v5 removes `client.evals()`. Follow the [Evals migration guide](https://developers.openai.com/api/docs/guides/evals.md). Continue using `client.fineTuning().alpha().graders()` for fine-tuning graders.
1. **Rebuild and test your application.** Check comparisons and assertions involving model property access methods. For example, comparing an `Optional<String>` with a string still compiles, but the comparison returns false.

For changes to structured outputs, enums, streaming, Realtime, and other SDK surfaces, read the [OpenAI SDK v5 migration guide for Java](https://github.com/openai/openai-java/blob/v5.0.0/docs/v5-migration/README.md).