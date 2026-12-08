> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Long context

Many Gemini models come with large context windows of 1 million or more tokens.
Historically, large language models (LLMs) were significantly limited by
the amount of text (or tokens) that could be passed to the model at one time.
The Gemini long context window unlocks many new use cases and developer
paradigms.

The code you already use for cases like [text
generation](/docs/text-generation) or [multimodal
inputs](/docs/image-understanding) will work without any changes with long
context.

This document gives you an overview of what you can achieve using models with
context windows of 1M and more tokens. The page gives a brief overview of
a context window, and explores how developers should think about long context,
various real world use cases for long context, and ways to optimize the usage
of long context.

For the context window sizes of specific models, see the
[Models](/docs/models) page.

## What is a context window?  {% id="what-is-context-window" %}

The basic way you use the Gemini models is by passing information (context)
to the model, which will subsequently generate a response. An analogy for the
context window is short term memory. There is a limited amount of information
that can be stored in someone's short term memory, and the same is true for
generative models.

In Gemini 4 (`gemini-4-carbon`, `gemini-4-argon`, `gemini-4-neon`, and `gemini-4-hydrogen`), the 1M-token context window is **shared across input, thinking, and output tokens**, and the model can generate up to 1M output tokens using [long decode](/docs/long-decode). If your input tokens plus `max_output_tokens` exceed 1,048,576 tokens, the API automatically caps the output limit to the remaining space in the context window (`1,048,576` minus your input tokens). Earlier Gemini 3 and 2.5 models use separate 1M input and 64K output budgets.

You can read more about how models work in our [generative models
guide](/docs/prompting-strategies).

## Getting started with long context  {% id="getting-started-with-long-context" %}

Earlier versions of generative models were only able to process 8,000
tokens at a time. Newer models pushed this further by accepting 32,000 or even
128,000 tokens. Gemini is the first model capable of accepting 1 million tokens.

In practice, 1 million tokens would look like:

- 50,000 lines of code (with the standard 80 characters per line)
- All the text messages you have sent in the last 5 years
- 8 average length English novels
- Transcripts of over 200 average length podcast episodes

The more limited context windows common in many other models often require
strategies like arbitrarily dropping old messages, summarizing content, using
RAG with vector databases, or filtering prompts to save tokens.

While these techniques remain valuable in specific scenarios, Gemini's extensive
context window invites a more direct approach: providing all relevant
information upfront. Because Gemini models were purpose-built with massive
context capabilities, they demonstrate powerful in-context learning. For
example, using only in-context instructional materials (a 500-page reference
grammar, a dictionary, and ≈400 parallel sentences), Gemini
[learned to translate](https://storage.googleapis.com/deepmind-media/gemini/gemini_v1_5_report.pdf)
from English to Kalamang—a Papuan language with
fewer than 200 speakers—with quality similar to a human learner using the same
materials. This illustrates the paradigm shift enabled by Gemini's long context,
empowering new possibilities through robust in-context learning.

## Long context use cases  {% id="long-context-use-cases" %}

While the standard use case for most generative models is still text input, the
Gemini model family enables a new paradigm of multimodal use cases. These
models can natively understand text, video, audio, and images. They are
accompanied by the [Gemini API that takes in multimodal file
types](/docs/files#prompt-guide) for
convenience.

### Long form text  {% id="long-form-text" %}

Text has proved to be the layer of intelligence underpinning much of the
momentum around LLMs. As mentioned earlier, much of the practical limitation of
LLMs was because of not having a large enough context window to do certain
tasks. This led to the rapid adoption of retrieval augmented generation (RAG)
and other techniques which dynamically provide the model with relevant
contextual information. Now, with larger and larger context windows, there are
new techniques becoming available which unlock new use cases.

Some emerging and standard use cases for text based long context include:

- Summarizing large corpuses of text

  -   Previous summarization options with smaller context models would require
      a sliding window or another technique to keep state of previous sections
      as new tokens are passed to the model

- Question and answering

  -   Historically this was only possible with RAG given the limited amount of
      context and models' factual recall being low

- Agentic workflows

  -   Text is the underpinning of how agents keep state of what they have done
      and what they need to do; not having enough information about the world
      and the agent's goal is a limitation on the reliability of agents


[Many-shot in-context learning](https://arxiv.org/pdf/2404.11018) is one of the
most unique capabilities unlocked by long context models. Research has shown
that taking the common "single shot" or "multi-shot" example paradigm, where the
model is presented with one or a few examples of a task, and scaling that up to
hundreds, thousands, or even hundreds of thousands of examples, can lead to
novel model capabilities. This many-shot approach has also been shown to perform
similarly to models which were fine-tuned for a specific task. For use cases
where a Gemini model's performance is not yet sufficient for a production
rollout, you can try the many-shot approach. As you might explore later in the
long context optimization section, context caching makes this type of high input
token workload much more economically feasible and even lower latency in some
cases.

### Long form video  {% id="long-form-video" %}

Video content's utility has long been constrained by the lack of accessibility
of the medium itself. It was hard to skim the content, transcripts often failed
to capture the nuance of a video, and most tools don't process image, text, and
audio together. With Gemini, the long-context text capabilities translate to
the ability to reason and answer questions about multimodal inputs with
sustained performance.

Some emerging and standard use cases for video long context include:

- Video question and answering

- Video memory, as shown with [Google's Project Astra](https://deepmind.google/technologies/gemini/project-astra/)

- Video captioning

- Video recommendation systems, by enriching existing metadata with new
  multimodal understanding

- Video customization, by looking at a corpus of data and associated video
  metadata and then removing parts of videos that are not relevant to the
  viewer

- Video content moderation

- Real-time video processing


When working with videos, it is important to consider how the [videos are
processed into tokens](/docs/tokens#video), which affects
billing and usage limits. You can learn more about prompting with video files in
the [Prompting
guide](/docs/files#prompt-guide).

### Long form audio  {% id="long-form-audio" %}

The Gemini models were the first natively multimodal large language models
that could understand audio. Historically, the typical developer workflow would
involve stringing together multiple domain specific models, like a
speech-to-text model and a text-to-text model, in order to process audio. This
led to additional latency required by performing multiple round-trip requests
and decreased performance usually attributed to disconnected architectures of
the multiple model setup.

Some emerging and standard use cases for audio context include:

- Real-time transcription and translation
- Podcast / video question and answering
- Meeting transcription and summarization
- Voice assistants

You can learn more about prompting with audio files in the [Prompting
guide](/docs/files#prompt-guide).

## Long context optimizations  {% id="long-context-optimizations" %}

The primary optimization for long-context workloads is
[context caching](/docs/caching). When an application repeatedly queries large
PDFs, codebases, or videos, resending those tokens on every turn raises input
costs.

On Gemini 4 models, [implicit caching](/docs/caching#implicit-caching) activates
once a shared prompt prefix reaches 4,096 tokens. Matching prefixes receive a
95% input token discount with no storage fees and no cache lifecycle code.
Upload reusable files once with the [Files API](/docs/files), place them before
your variable query text, and keep their order fixed across turns. For more
guidance on caching uploaded media, see
[Files API and multimodal context](/docs/caching#files-api).

The following example uploads two PDFs once and places them in a fixed order
before each question. Check `usage.total_cached_tokens` on the second call to
verify the cache hit:

{% tabs %}
  {% tab label="Python" %}
  ```python
  from google import genai
  
  client = genai.Client()
  
  # Upload reusable files once with the Files API.
  manual = client.files.upload(file="manual.pdf")
  appendix = client.files.upload(file="appendix.pdf")
  
  # Keep the system instruction and file order fixed across turns.
  system_instruction = "Answer questions concisely using only the uploaded documents."
  shared_files = [
      {"type": "document", "uri": manual.uri, "mime_type": manual.mime_type},
      {"type": "document", "uri": appendix.uri, "mime_type": appendix.mime_type},
  ]
  
  for question in [
      "Summarize the refund policy.",
      "List the regional SLA terms in the appendix.",
  ]:
      interaction = client.interactions.create(
          model="gemini-4-neon",
          system_instruction=system_instruction,
          input=[*shared_files, {"type": "text", "text": question}],
      )
      print("Answer:", interaction.output_text)
      print("Cached tokens:", interaction.usage.total_cached_tokens or 0)
  ```

  {% /tab %}

  {% tab label="JavaScript" %}
  ```javascript
  import { GoogleGenAI } from "@google/genai";
  
  const ai = new GoogleGenAI({});
  
  async function main() {
    // Upload reusable files once with the Files API.
    const manual = await ai.files.upload({
      file: "manual.pdf",
      config: { mimeType: "application/pdf" },
    });
    const appendix = await ai.files.upload({
      file: "appendix.pdf",
      config: { mimeType: "application/pdf" },
    });
  
    // Keep the system instruction and file order fixed across turns.
    const systemInstruction =
      "Answer questions concisely using only the uploaded documents.";
    const sharedFiles = [
      { type: "document", uri: manual.uri, mime_type: manual.mimeType },
      { type: "document", uri: appendix.uri, mime_type: appendix.mimeType },
    ];
  
    const questions = [
      "Summarize the refund policy.",
      "List the regional SLA terms in the appendix.",
    ];
  
    for (const question of questions) {
      const interaction = await ai.interactions.create({
        model: "gemini-4-neon",
        system_instruction: systemInstruction,
        input: [...sharedFiles, { type: "text", text: question }],
      });
      console.log("Answer:", interaction.output_text);
      console.log("Cached tokens:", interaction.usage?.total_cached_tokens ?? 0);
    }
  }
  
  await main();
  ```

  {% /tab %}

  {% tab label="REST" %}
  ```bash
  upload_pdf() {
    local path="$1"
    local num_bytes
    num_bytes=$(wc -c < "$path" | tr -d ' ')
  
    local upload_url
    upload_url=$(jq -n --arg name "$path" '{file: {display_name: $name}}' \
      | curl -s -D - -o /dev/null -X POST "https://generativelanguage.googleapis.com/upload/v1beta/files" \
          -H "x-goog-api-key: $GEMINI_API_KEY" \
          -H "X-Goog-Upload-Protocol: resumable" \
          -H "X-Goog-Upload-Command: start" \
          -H "X-Goog-Upload-Header-Content-Length: $num_bytes" \
          -H "X-Goog-Upload-Header-Content-Type: application/pdf" \
          -H "Content-Type: application/json" \
          -d @- \
      | grep -i '^x-goog-upload-url:' | awk '{print $2}' | tr -d '\r')
  
    curl -s -X POST "$upload_url" \
      -H "Content-Length: $num_bytes" \
      -H "X-Goog-Upload-Offset: 0" \
      -H "X-Goog-Upload-Command: upload, finalize" \
      --data-binary "@$path" | jq -r '.file.uri'
  }
  
  # Upload reusable files once with the Files API.
  MANUAL_URI=$(upload_pdf "manual.pdf")
  APPENDIX_URI=$(upload_pdf "appendix.pdf")
  SYSTEM_INSTRUCTION="Answer questions concisely using only the uploaded documents."
  
  # Keep the system instruction and file order fixed before each variable query.
  for QUESTION in \
    "Summarize the refund policy." \
    "List the regional SLA terms in the appendix."
  do
    jq -n \
      --arg sys "$SYSTEM_INSTRUCTION" \
      --arg manual "$MANUAL_URI" \
      --arg appendix "$APPENDIX_URI" \
      --arg q "$QUESTION" \
      '{
        model: "gemini-4-neon",
        system_instruction: $sys,
        input: [
          { type: "document", uri: $manual, mime_type: "application/pdf" },
          { type: "document", uri: $appendix, mime_type: "application/pdf" },
          { type: "text", text: $q }
        ]
      }' \
    | curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
        -H "x-goog-api-key: $GEMINI_API_KEY" \
        -H "Content-Type: application/json" \
        -d @- \
    | jq '{cached_tokens: (.usage.total_cached_tokens // 0)}'
  done
  ```

  {% /tab %}

{% /tabs %}

Gemini 3 and Gemini 2.5 models also support
[explicit caching](/docs/caching?generate-content=true#explicit-caching) on
`generateContent` if you need a custom TTL with prorated storage billing.

## Long context limitations  {% id="long-context-limitations" %}

In various sections of this guide, we talked about how Gemini models achieve
high performance across various needle-in-a-haystack retrieval evals. These
tests consider the most basic setup, where you have a single needle you are
looking for. In cases where you might have multiple "needles" or specific pieces
of information you are looking for, the model does not perform with the same
accuracy. Performance can vary to a wide degree depending on the context. This
is important to consider as there is an inherent tradeoff between getting the
right information retrieved and cost. You can get ~99% on a single query, but
you have to pay the input token cost every time you send that query. So for 100
pieces of information to be retrieved, if you needed 99% performance, you would
likely need to send 100 requests. This is a good example of where context
caching can significantly reduce the cost associated with using Gemini models
while keeping the performance high.

## FAQs  {% id="faqs" %}

### Where is the best place to put my query in the context window?  {% id="where-is-the-best-place-to-put-my-query-in-the-context-window" %}

In most cases, especially if the total context is long, the model's
performance will be better if you put your query / question at the end of the
prompt (after all the other context).

### Do I lose model performance when I add more tokens to a query?  {% id="do-i-lose-model-performance-when-i-add-more-tokens-to-a-query" %}

Generally, if you don't need tokens to be passed to the model, it is best to
avoid passing them. However, if you have a large chunk of tokens with some
information and want to ask questions about that information, the model is
highly capable of extracting that information (up to 99% accuracy in many
cases).

### How can I lower my cost with long-context queries?  {% id="how-can-i-lower-my-cost-with-long-context-queries" %}

If you have a similar set of tokens / context that you want to re-use many
times, [context caching](/docs/caching) can help reduce the costs
associated with asking questions about that information.

### Does the context length affect the model latency?  {% id="does-the-context-length-affect-the-model-latency" %}

There is some fixed amount of latency in any given request, regardless of the
size, but generally longer queries will have higher latency (time to first
token).

