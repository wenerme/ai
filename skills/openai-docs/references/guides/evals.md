# Migrate from OpenAI Evals

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

The OpenAI Evals API and dashboard shut down on November 30, 2026. See the [deprecation notice](https://developers.openai.com/api/docs/deprecations.md#2026-06-03-evals-platform) for scope and the separate fine-tuning timeline.

## Recreate an evaluation in Promptfoo

Start with a few cases you can score by hand. The [Promptfoo CLI quickstart](https://developers.openai.com/api/docs/guides/promptfoo-codex.md#start-in-the-cli) creates a working `promptfooconfig.yaml` and shows how to run it and view the results.

1. **Recover the inputs you already have.** Look for exported datasets, prompts, grader definitions, and results in your repository or saved CI artifacts. If you only have application requirements, write representative inputs and the outcome you expect for each one.
2. **Configure the request.** Put the prompt in `prompts` and select an entry in `providers` for the model or application you want to evaluate. Match the prompt version, model, and settings from the original run where you have them.
3. **Translate the cases and graders.** Add each case to `tests`, with its inputs in `vars`. Turn each grading criterion into an `assert` entry. For example, an exact-match grader for a classification task can use an `equals` assertion with the expected label.
4. **Check the scores.** Run the small set and inspect individual outputs. Compare them with saved results or your hand-scored expectations. Resolve differences in the assertions before adding the rest of the dataset or using the scores in CI.

See [evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices.md) for help choosing cases and scoring criteria.