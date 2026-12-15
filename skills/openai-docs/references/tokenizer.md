# Tokenizer

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Choose a model family, then enter text or select **Show example**. Each highlighted block is one [token](https://developers.openai.com/api/docs/concepts.md#tokens). Switch to **Token IDs** to see the number for each token.

In English, one token averages about four characters, and 100 tokens correspond to about 75 words. The count varies by language and model.

To tokenize text in code, use [tiktoken](https://github.com/openai/tiktoken) for Python or the community-maintained [js-tiktoken](https://www.npmjs.com/package/js-tiktoken) for JavaScript. To include message formatting, tools, and files, [count input tokens for the full API request](https://developers.openai.com/api/docs/guides/token-counting.md).