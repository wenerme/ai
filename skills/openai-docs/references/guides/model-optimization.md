# Model optimization

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

Model outputs can change when you update your prompt or switch model snapshots. Use representative inputs to measure quality, then improve the prompt and test it again.



  - **[Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices.md)**: Systematically measure performance.
- **[Prompt engineering](https://developers.openai.com/api/docs/guides/text.md?api-mode=responses#prompt-engineering)**: Give context, instructions, and goals.



## Model optimization workflow

1. Choose examples that reflect your production workload and define what a good response looks like.
1. Write a prompt and run it against those examples to establish a baseline.
1. Change the instructions or context, then compare the results on held-out examples.

## Build evals

[Build and run evals with Promptfoo](https://developers.openai.com/api/docs/guides/promptfoo-codex.md) to establish a baseline before changing your prompts. Use test inputs like those you expect in production, and define assertions for the outputs you want.

[Learn about evals](https://developers.openai.com/api/docs/guides/evaluation-best-practices.md)

Run tests on your model outputs to ensure you're getting the right results.



## Write effective prompts

With evals in place, you can effectively iterate on [prompts](https://developers.openai.com/api/docs/guides/text.md). The prompt engineering process may be all you need in order to get great results for your use case. Different models may require different prompting techniques, but there are several best practices you can apply across the board to get better results.

- **Include relevant context** - in your instructions, include text or image content that the model will need to generate a response from outside its training data. This could include data from private databases or current, up-to-the-minute information.
- **Provide clear instructions** - your prompt should contain clear goals about what kind of output you want. Start with [`gpt-6.2-astra`](https://developers.openai.com/api/docs/models/gpt-6.2-astra) for new work, and use [reasoning model guidance](https://developers.openai.com/api/docs/guides/reasoning.md) to tune outcome-level instructions, reasoning effort, and verbosity.
- **Provide example outputs** - give the model a few examples of correct output for a given prompt (a process called few-shot learning). The model can extrapolate from these examples how it should respond for other prompts.

[Learn about prompt engineering](https://developers.openai.com/api/docs/guides/text.md)

Learn the basics of writing good prompts for the model.



## Fine-tune a model

[Eligible existing
  customers](https://developers.openai.com/api/docs/deprecations.md#update-to-openais-self-serve-fine-tuning)
  can create new training jobs until December 15, 2026, provided the base model
  is still available. Inference ends when the base model shuts down.

OpenAI models are already pre-trained to perform across a broad range of subjects and tasks. Fine-tuning lets you take an OpenAI base model, provide the kinds of inputs and outputs you expect in your application, and get a model that excels in the tasks you'll use it for.

Fine-tuning can be a time-consuming process, but it can also enable a model to consistently format responses in a certain way or handle novel inputs. You can use fine-tuning with [prompt engineering](https://developers.openai.com/api/docs/guides/text.md) to realize a few more benefits over prompting alone:

- You can provide more example inputs and outputs than could fit within the context window of a single request, enabling the model handle a wider variety of prompts.
- You can use shorter prompts with fewer examples and context data, which saves on token costs at scale and can be lower latency.
- You can train on proprietary or sensitive data without having to include it via examples in every request.
- You can train a smaller, cheaper, faster model to excel at a particular task where a larger model is not cost-effective.

Visit our [pricing page](https://openai.com/api/pricing) to learn more about how fine-tuned model training and usage are billed.

### Fine-tuning methods

These methods remain available to eligible customers during the wind-down.



<table>
<tbody>
<tr>
<th>Method</th>
<th>How it works</th>
<th>Best for</th>
<th>Use with</th>
</tr>

<tr>
<td>
[Supervised fine-tuning (SFT)](https://developers.openai.com/api/docs/guides/supervised-fine-tuning.md)
</td>
<td>
Provide examples of correct responses to prompts to guide the model's behavior.

Often uses human-generated "ground truth" responses to show the model how it should respond.

</td>
<td>
- Classification
- Nuanced translation
- Generating content in a specific format
- Correcting instruction-following failures
</td>
<td>
`gpt-4.1-2025-04-14`
`gpt-4.1-mini-2025-04-14`

</td>
</tr>

<tr>
  <td>[Vision fine-tuning](https://developers.openai.com/api/docs/guides/vision-fine-tuning.md)</td>
  <td>
    Provide image inputs for supervised fine-tuning to improve the model's
    understanding of image inputs.
  </td>
  <td>
    - Image classification - Correcting failures in instruction following for
    complex prompts
  </td>
  <td>`gpt-4o-2024-08-06`</td>
</tr>

<tr>
  <td>Direct preference optimization (DPO)</td>
  <td>
    Provide both a correct and incorrect example response for a prompt. Indicate
    the correct response to help the model perform better.
  </td>
  <td>
    - Summarizing text, focusing on the right things - Generating chat messages
    with the right tone and style
  </td>
  <td>`gpt-4.1-2025-04-14` `gpt-4.1-mini-2025-04-14`</td>
</tr>

</tbody>
</table>



### How fine-tuning works

In the OpenAI platform, you can create fine-tuned models either in the [dashboard](https://platform.openai.com/finetune) or [with the API](https://developers.openai.com/api/reference/resources/fine_tuning). This is the general shape of the fine-tuning process:

1. Collect a dataset of examples to use as training data
1. Upload that dataset to OpenAI, formatted in JSONL
1. Create a fine-tuning job using one of the methods above, depending on your goals—this begins the fine-tuning training process
1. Evaluate the results

See the [supervised fine-tuning](https://developers.openai.com/api/docs/guides/supervised-fine-tuning.md) and [vision fine-tuning](https://developers.openai.com/api/docs/guides/vision-fine-tuning.md) guides for eligible projects.

## Learn from experts

Model optimization is a complex topic, and sometimes more art than science. Check out the videos below from members of the OpenAI team on model optimization techniques.



Cost/accuracy/latency

    <iframe
      width="100%"
      height="400"
      src="https://www.youtube.com/embed/Bx6sUDRMx-8?si=i3Tl8qEjlCdOtyiU"
      title="YouTube video player"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    ></iframe>
  

  

    
Distillation

    <iframe
      width="100%"
      height="400"
      src="https://www.youtube.com/embed/CqWpJFK-hOo?si=7ztgDp1inte0vnw7"
      title="YouTube video player"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    ></iframe>
  

  

    
Optimizing LLM Performance

    <iframe
      width="100%"
      height="400"
      src="https://www.youtube-nocookie.com/embed/ahnGLM-RC1Y?si=cPQngClssVG_R2_q"
      title="YouTube video player"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    ></iframe>