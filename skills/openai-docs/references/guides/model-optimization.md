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
- **Provide clear instructions** - your prompt should contain clear goals about what kind of output you want. Start with [`gpt-6.3-astra`](https://developers.openai.com/api/docs/models/gpt-6.3-astra) for new work, and use [reasoning model guidance](https://developers.openai.com/api/docs/guides/reasoning.md) to tune outcome-level instructions, reasoning effort, and verbosity.
- **Provide example outputs** - give the model a few examples of correct output for a given prompt (a process called few-shot learning). The model can extrapolate from these examples how it should respond for other prompts.

[Learn about prompt engineering](https://developers.openai.com/api/docs/guides/text.md)

Learn the basics of writing good prompts for the model.



<a id="fine-tune-a-model"></a>
<a id="fine-tuning-methods"></a>

## Alternatives to fine-tuning

The [self-serve fine-tuning API and
  dashboard](https://developers.openai.com/api/docs/deprecations.md#update-to-openais-self-serve-fine-tuning)
  shut down on December 15, 2026. You can continue to [use existing fine-tuned
  models](https://developers.openai.com/api/docs/guides/supervised-fine-tuning.md#try-using-your-fine-tuned-model)
  for inference until their base models shut down.

If you saved your training data, try [few-shot prompting](https://developers.openai.com/api/docs/guides/prompt-engineering.md#few-shot-learning). Include a few inputs and their ideal responses in your prompt. For direct preference optimization (DPO) datasets, use the preferred response from each pair. Test the prompt on examples you didn’t include.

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