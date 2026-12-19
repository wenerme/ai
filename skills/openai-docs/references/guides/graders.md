# Graders

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

The [endpoints for running and validating fine-tuning
  graders](https://developers.openai.com/api/docs/deprecations.md#update-to-openais-self-serve-fine-tuning) shut
  down on December 15, 2026. [Hosted Evals](https://developers.openai.com/api/docs/guides/evals.md) shut down on
  November 30, 2026.

[Write Promptfoo assertions](https://developers.openai.com/api/docs/guides/evals.md#recreate-an-evaluation-in-promptfoo) using the criteria from your saved graders. Run the assertions on examples you graded by hand and compare the results with your manual grades.



<a id="archive"></a>



## Archived grader reference



The examples below use the retired grader endpoints.

## Overview

Graders let you compare reference answers to the corresponding model-generated answer and return a grade in the range from 0 to 1. It's sometimes helpful to give the model partial credit for an answer, rather than a binary 0 or 1.

Graders are specified in JSON format, and there are several types:

- [String check](#string-check-graders)
- [Text similarity](#text-similarity-graders)
- [Score model grader](#score-model-graders)
- [Python code execution](#python-graders)

Use this guide to learn about each grader type and see starter examples.

## Templating

The inputs to certain graders use a templating syntax to grade multiple examples with the same configuration. Any string with `{{ }}` double curly braces will be substituted with the variable value.

Each input inside the `{{}}` must include a _namespace_ and a _variable_ with the following format `{{ namespace.variable }}`. The only supported namespace values are `item` and `sample`.

All nested variables can be accessed with JSON path like syntax.

### Item namespace

The `item` namespace contains fields from your input data. Consider this row.

```json
{
  "reference_answer": "..."
}
```

Use `{{ item.reference_answer }}` to access the reference answer in your grader.

### Sample namespace

The `sample` namespace contains the following model output fields.

- `output_text`, the model output content as a string.
- `output_json`, the model output content as a JSON object, only if `response_format` is included in the sample.
- `output_tools`, the model output `tool_calls`, which have the same structure as output tool calls in the [chat completions API](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create#%28resource%29%20chat.completions%20%3E%20%28model%29%20chat_completion%20%3E%20%28schema%29%20%3E%20%28property%29%20choices%20%3E%20%28items%29%20%3E%20%28property%29%20message%20%2B%20%28resource%29%20chat.completions%20%3E%20%28model%29%20chat_completion_message%20%3E%20%28schema%29%20%3E%20%28property%29%20tool_calls).
- `choices`, the output choices, which has the same structure as output choices in the [chat completions API](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create#%28resource%29%20chat.completions%20%3E%20%28model%29%20chat_completion%20%3E%20%28schema%29%20%3E%20%28property%29%20choices).
- `output_audio`, the model audio output object containing Base64-encoded `data` and a `transcript`.

For example, to access the model output content as a string, `{{ sample.output_text }}` can be used within the grader.

## String check graders

Use these basic string operations to return a 0 or 1. String check graders are good for scoring straightforward pass or fail answers—for example, the correct name of a city, a yes or no answer, or an answer containing or starting with the correct information.

```json
{
    "type": "string_check",
    "name": string,
    "operation": "eq" | "ne" | "like" | "ilike",
    "input": string,
    "reference": string,
}
```

Operations supported for string-check-grader are:

- `eq`: Returns 1 if the input matches the reference (case-sensitive), 0 otherwise
- `neq`: Returns 1 if the input does not match the reference (case-sensitive), 0 otherwise
- `like`: Returns 1 if the input contains the reference (case-sensitive), 0 otherwise
- `ilike`: Returns 1 if the input contains the reference (not case-sensitive), 0 otherwise

## Text similarity graders

Use text similarity graders when to evaluate how close the model-generated output is to the reference, scored with various evaluation frameworks.

This is useful for open-ended text responses. For example, if your dataset contains reference answers from experts in paragraph form, it's helpful to see how close your model-generated answer is to that content, in numerical form.

```json
{
    "type": "text_similarity",
    "name": string,
    "input": string,
    "reference": string,
    "pass_threshold": number,
    "evaluation_metric": "fuzzy_match" | "bleu" | "gleu" | "meteor" | "rouge_1" | "rouge_2" | "rouge_3" | "rouge_4" | "rouge_5" | "rouge_l"
}
```

Operations supported for `string-similarity-grader` are:

- `fuzzy_match`: Fuzzy string match between input and reference, using `rapidfuzz`
- `bleu`: Computes the BLEU score between input and reference
- `gleu`: Computes the Google BLEU score between input and reference
- `meteor`: Computes the METEOR score between input and reference
- `rouge-*`: Computes the ROUGE score between input and reference

## Model graders

Using a model grader means prompting a separate model to grade the outputs of the model you're evaluating.

### Score model graders

A score model grader will take the input and return a numeric score based on the prompt within the given range.

```json
{
    "type": "score_model",
    "name": string,
    "input": Message[],
    "model": string,
    "pass_threshold": number,
    "range": number[],
    "sampling_params": {
        "seed": number,
        "top_p": number,
        "temperature": number,
        "max_completions_tokens": number,
        "reasoning_effort": "minimal" | "low" | "medium" | "high"
    }
}
```

Where each message is of the following form:

```json
{
    "role": "system" | "developer" | "user" | "assistant",
    "content": str
}

```

To use a score model grader, the input is a list of chat messages, each containing a `role` and `content`. The output of the grader will be truncated to the given `range`, and default to 0 for all non-numeric outputs.
Within each message, the same templating can be used as with other common graders to reference the ground truth or model sample.

This example calls the retired grader endpoint.

Run a score model grader

```python
import os
import requests

# get the API key from environment
api_key = os.environ["OPENAI_API_KEY"]
headers = {"Authorization": f"Bearer {api_key}"}

# Define a score-model grader.
grader = {
    "type": "score_model",
    "name": "my_score_model",
    "input": [
        {
            "role": "system",
            "content": "You are an expert grader. If the reference and model answer are exact matches, output a score of 1. If they are somewhat similar in meaning, output a score in 0.5. Otherwise, give a score of 0.",
        },
        {
            "role": "user",
            "content": "Reference: {{ item.reference_answer }}. Model answer: {{ sample.output_text }}",
        },
    ],
    "pass_threshold": 0.5,
    "model": "gpt-4.1-2025-04-14",
    "range": [0, 1],
    "sampling_params": {
        "max_completions_tokens": 32768,
        "top_p": 1,
    },
}

# validate the grader
payload = {"grader": grader}
response = requests.post(
    "https://api.openai.com/v1/fine_tuning/alpha/graders/validate",
    json=payload,
    headers=headers,
)
print("validate response:", response.text)

# run the grader with a test reference and sample
payload = {"grader": grader, "item": {"reference_answer": 1.0}, "model_sample": "0.9"}
response = requests.post(
    "https://api.openai.com/v1/fine_tuning/alpha/graders/run",
    json=payload,
    headers=headers,
)
print("run response:", response.text)
```

```ruby
require "openai"

client = OpenAI::Client.new
grader = {
  "type" => "score_model",
  "name" => "my_score_model",
  "input" => [
    {
      "role" => "system",
      "content" => "You are an expert grader. If the reference and model answer are exact matches, output a score of 1. If they are somewhat similar in meaning, output a score in 0.5. Otherwise, give a score of 0."
    }, {
      "role" => "user",
      "content" => "Reference: {{ item.reference_answer }}. Model answer: {{ sample.output_text }}"
    }
  ],
  "pass_threshold" => 0.5,
  "model" => "gpt-4.1-2025-04-14",
  "range" => [0, 1],
  "sampling_params" => {
    "max_completions_tokens" => 32768,
    "top_p" => 1
  }
}
item = { reference_answer: 1.0 }
model_sample = "0.9"

puts(client.fine_tuning.alpha.graders.validate(grader: grader).to_json)
puts(client.fine_tuning.alpha.graders.run(grader: grader, item: item, model_sample: model_sample).to_json)
```


#### Score model grader outputs

Under the hood, the `score_model` grader will query the requested model with the provided prompt and sampling parameters and will request a response in a specific response format. The response format that is used is provided below

```json
{
  "result": float,
  "steps": ReasoningStep[],
}
```

Where each reasoning step is of the form

```json
{
    description: string,
    conclusion: string
}
```

This format queries the model not just for the numeric `result` (the reward value for the query), but also provides the model some space to think through the reasoning behind the score. When you are writing your grader prompt, it may be useful to refer to these two fields by name explicitly (for example, “include reasoning about the type of chemical bonds present in the molecule in the conclusion of your reasoning step,” or “return a value of −1.0 in the `result` field if the inputs do not satisfy condition X”).

### Model grader constraints

- Only the following models are supported for the `model` parameter
  - `gpt-4o-2024-08-06`
  - `gpt-4o-mini-2024-07-18`
  - `gpt-4.1-2025-04-14`
  - `gpt-4.1-mini-2025-04-14`
  - `gpt-4.1-nano-2025-04-14`
  - `o1-2024-12-17`
  - `o3-mini-2025-01-31`
  - `o3-2025-04-16`
  - `o4-mini-2025-04-16`
- `temperature` changes not supported for reasoning models.
- `reasoning_effort` is not supported for non-reasoning models.

### How to write grader prompts

Writing grader prompts is an iterative process. The best way to iterate on a model grader prompt is to create a model grader eval. To do this, you need:

1. **Task prompts**: Write extremely detailed prompts for the desired task, with step-by-step instructions and many specific examples in context.
1. **Answers generated by a model or human expert**: Provide many high quality examples of answers, both from the model and trusted human experts.
1. **Corresponding ground truth grades for those answers**: Establish what a good grade looks like. For example, your human expert grades should be 1.

Then you can automatically evaluate how effectively the model grader distinguishes answers of different quality levels. Over time, add edge cases into your model grader eval as you discover and patch them with changes to the prompt.

For example, say you know from your human experts which answers are best:

```text
answer_1 > answer_2 > answer_3
```

Verify that the model grader's answers match that:

```text
model_grader(answer_1, reference_answer) > model_grader(answer_2, reference_answer) > model_grader(answer_3, reference_answer)
```

## Python graders

This grader allows you to execute arbitrary python code to grade the model output. The grader expects a grade function to be present that takes in two arguments and outputs a float value. Any other result (exception, invalid float value, etc.) will be marked as invalid and return a 0 grade.

```json
{
  "type": "python",
  "source": "def grade(sample, item):\n    return 1.0",
  "image_tag": "2025-05-08"
}
```

The python source code must contain a grade function that takes in exactly two arguments and returns a float value as a grade.

Define a Python grading function

```python
from typing import Any


def grade(sample: dict[str, Any], item: dict[str, Any]) -> float:
    # your logic here
    return 1.0
```


The first argument supplied to the grading function will be a dictionary populated with the model’s output for you to grade. `output_json` will only be populated if the output uses `response_format`.

```json
{
    "choices": [...],
    "output_text": "...",
    "output_json": {},
    "output_tools": [...],
    "output_audio": {}
}
```

The second argument is a dictionary of fields from the input data.

```json
{
    "reference_answer": "...",
    "my_key": {...}
}
```

The following examples call the retired grader endpoint.




For Ruby, save the `grade` function shown above, including its import, as `grader.py`. Place `grader.py` in the directory where you run the example. The supplied function returns `1.0`; replace its body with your grading logic.




Run a Python grader through the API

```typescript
import { readFileSync } from "node:fs";
import OpenAI from "openai";

const client = new OpenAI();
// Save the Python grading function as grader.py before running this program.
const grader = {
  type: "python" as const,
  name: "answer_overlap",
  source: readFileSync("grader.py", "utf8"),
};

console.log(await client.fineTuning.alpha.graders.validate({ grader }));
console.log(
  await client.fineTuning.alpha.graders.run({
    grader,
    item: { reference_answer: "fuzzy wuzzy had no hair" },
    model_sample: "fuzzy wuzzy was a bear",
  })
);
```

```python
import os
import requests

# get the API key from environment
api_key = os.environ["OPENAI_API_KEY"]
headers = {"Authorization": f"Bearer {api_key}"}

grading_function = """
from rapidfuzz import fuzz, utils

def grade(sample, item) -> float:
    output_text = sample["output_text"]
    reference_answer = item["reference_answer"]
    return fuzz.WRatio(output_text, reference_answer, processor=utils.default_process) / 100.0
"""

# Define a Python grader.
grader = {"type": "python", "source": grading_function}

# validate the grader
payload = {"grader": grader}
response = requests.post(
    "https://api.openai.com/v1/fine_tuning/alpha/graders/validate",
    json=payload,
    headers=headers,
)
print("validate request_id:", response.headers["x-request-id"])
print("validate response:", response.text)

# run the grader with a test reference and sample
payload = {
    "grader": grader,
    "item": {"reference_answer": "fuzzy wuzzy had no hair"},
    "model_sample": "fuzzy wuzzy was a bear",
}
response = requests.post(
    "https://api.openai.com/v1/fine_tuning/alpha/graders/run",
    json=payload,
    headers=headers,
)
print("run request_id:", response.headers["x-request-id"])
print("run response:", response.text)
```

```go
package main

import (
	"context"
	"fmt"
	"github.com/openai/openai-go/v3"
	"os"
)

func main() {
	client := openai.NewClient()
	ctx := context.Background()
	// Save the Python grading function in grader.py before running this program.
	source, err := os.ReadFile("grader.py")
	if err != nil {
		panic(err)
	}
	grader := openai.PythonGraderParam{Name: "word_overlap", Source: string(source)}
	validated, err := client.FineTuning.Alpha.Graders.Validate(ctx, openai.FineTuningAlphaGraderValidateParams{
		Grader: openai.FineTuningAlphaGraderValidateParamsGraderUnion{OfPythonGrader: &grader},
	})
	if err != nil {
		panic(err)
	}
	fmt.Println("validate response: " + validated.RawJSON())
	result, err := client.FineTuning.Alpha.Graders.Run(ctx, openai.FineTuningAlphaGraderRunParams{
		Grader:      openai.FineTuningAlphaGraderRunParamsGraderUnion{OfPython: &grader},
		Item:        map[string]any{"reference_answer": "fuzzy wuzzy had no hair"},
		ModelSample: "fuzzy wuzzy was a bear",
	})
	if err != nil {
		panic(err)
	}
	fmt.Println("run response: " + result.RawJSON())
}
```

```java
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.core.JsonValue;
import com.openai.models.finetuning.alpha.graders.*;
import com.openai.models.graders.gradermodels.PythonGrader;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;

// Use your configured OpenAIClient named client.
// Save the Python grading function as grader.py before running this example.
var grader =
    PythonGrader.builder()
        .name("word_overlap")
        .source(Files.readString(Path.of("grader.py")))
        .build();
System.out.println(
    client
        .fineTuning()
        .alpha()
        .graders()
        .validate(GraderValidateParams.builder().grader(grader).build()));
System.out.println(
    client
        .fineTuning()
        .alpha()
        .graders()
        .run(
            GraderRunParams.builder()
                .grader(grader)
                .item(JsonValue.from(Map.of("reference_answer", "fuzzy wuzzy had no hair")))
                .modelSample("fuzzy wuzzy was a bear")
                .build()));
```

```ruby
require "openai"

client = OpenAI::Client.new
# Save your Python grading function as grader.py before running this example.
grading_function = File.read("grader.py")
grader = {
  type: :python,
  source: grading_function
}
item = { reference_answer: "fuzzy wuzzy had no hair" }
model_sample = "fuzzy wuzzy was a bear"

puts(client.fine_tuning.alpha.graders.validate(grader: grader).to_json)
puts(client.fine_tuning.alpha.graders.run(grader: grader, item: item, model_sample: model_sample).to_json)
```


**Tip:**
You can load your grading function from a file named `grader.py` instead of embedding it in a string.




Python uses `importlib` and `inspect` to load the grading function.




Load a grader from a Python file

```typescript
import { readFileSync } from "node:fs";

// The service executes Python; TypeScript reads the grader's source file.
const grader = {
  type: "python" as const,
  name: "answer_overlap",
  source: readFileSync("grader.py", "utf8"),
};
```

```python
import importlib
import inspect

grader_module = importlib.import_module("grader")
grader = {"type": "python", "source": inspect.getsource(grader_module)}
```

```go
// Go packages the source; the hosted grader executes it in Python.
source, err := os.ReadFile("grader.py")
if err != nil {
	panic(err)
}
grader := openai.PythonGraderParam{Name: "word_overlap", Source: string(source)}
```

```java
// Java packages the source; the hosted grader executes it in Python.
var grader =
    PythonGrader.builder()
        .name("word_overlap")
        .source(Files.readString(Path.of("grader.py")))
        .build();
```

```ruby
# The grader executes in the service's Python runtime; Ruby packages its source.
grader = {
  type: :python,
  source: File.read("grader.py")
}
```


This will automatically use the entire source code of your `grader.py` file as the grader which can be helpful for longer graders.

### Technical constraints

- Your uploaded code must be less than `256kB` and will not have network access.
- The grading execution itself is limited to 2 minutes.
- At runtime you will be given a limit of 2GB of memory and 1GB of disk space to use.
- There's a limit of 2 CPU cores—any usage above this amount will result in throttling

The following third-party packages are available at execution time for the image tag `2025-05-08`

```text
numpy==2.2.4
scipy==1.15.2
sympy==1.13.3
pandas==2.2.3
rapidfuzz==3.10.1
scikit-learn==1.6.1
rouge-score==0.1.2
deepdiff==8.4.2
jsonschema==4.23.0
pydantic==2.10.6
pyyaml==6.0.2
nltk==3.9.1
sqlparse==0.5.3
rdkit==2024.9.6
scikit-bio==0.6.3
ast-grep-py==0.36.2
```

Additionally, the following NLTK corpora are available:

```text
punkt
stopwords
wordnet
omw-1.4
names
```

## Limitations and tips

Designing and creating graders is an iterative process. Start small, experiment, and continue to make changes to get better results.

### Design tips

To get the most value from your graders, use these design principles:

- **Avoid skewed data**. Datasets in which one label shows up most of the time invite the model to guess that label. Balance the set or up‑weight rare cases so the model must think.
- **Use an LLM‑as‑a-judge when code falls short**. For rich, open‑ended answers, ask another language model to grade. When building LLM graders, run multiple candidate responses and ground truths through your LLM judge to ensure grading is stable and aligned with preference. Provide few-shot examples of great, fair, and poor answers in the prompt.