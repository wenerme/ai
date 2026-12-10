# First API Call

The Xiaomi MiMo API Open Platform is compatible with two mainstream API formats, namely OpenAI API and Anthropic API, and you can use existing SDKs to access the model inference service.

<Process>
<ProcessNode title={`Log in to the account 【h3】`}>

Currently, the platform only provides personal account login method, and you need to use a Xiaomi account to log in.

<Container buttons={`[{"text":"Register an account","url":"https://id.mi.com/"},{"text":"Log in now","url":"https://mimo.mi.com/platform/console/balance /"}]`}>

If you already have a Xiaomi account, you can log in directly; if you do not have a Xiaomi account, you can visit [Console ](https://mimo.mi.com/platform/console/usage)to register, or register in advance at [Mi Account Center](https://id.mi.com/).


</Container>

</ProcessNode>
<ProcessNode title={`Obtain Credential 【h3】`}>

Two usage modes are supported, but the corresponding methods for obtaining credentials vary:


<UrlBase content={JSON.stringify({"cards":[{"id":"payAsYouGo","variant":"payg","icon":"code","title":"Pay-as-you-go API calls","description":"Billed by actual usage, suitable for light use.","fields":[{"label":"OpenAI API:","url":"https://api.xiaomimimo.com/v1"},{"label":"Anthropic API:","url":"https://api.xiaomimimo.com/anthropic"},{"label":"Batch inference OpenAI API:","url":"https://batch-api-cn.xiaomimimo.com/v1"}],"keys":[{"label":"API key format:","value":"sk-xxxxx"}],"actions":[{"label":"Get API Key","href":"https://mimo.mi.com/platform/console/api-keys","variant":"primary"},{"label":"Batch inference","href":"https://mimo.mi.com/platform/console/batch","variant":"secondary"}]},{"id":"tokenPlan","variant":"token","icon":"cloud","title":"Token Plan","description":"Fixed subscription fee with usage-limited plans.","fields":[{"label":"OpenAI API:","url":"https://token-plan-cn.xiaomimimo.com/v1"},{"label":"Anthropic API:","url":"https://token-plan-cn.xiaomimimo.com/anthropic"}],"keys":[{"label":"Individual API key format:","value":"tp-xxxxx"},{"label":"Team API key format:","value":"ttp-xxxxx"}],"actions":[{"label":"Subscribe","href":"https://mimo.mi.com/platform/token-plan","variant":"primary"}]}]})} />

<Container>

Please keep your API Key properly and avoid leakage that may lead to quota theft. It is recommended to configure the API Key into environment variables.


</Container>

</ProcessNode>
<ProcessNode title={`Initiate call 【h3】`}>

You can copy the following API sample code and replace the value of the API Key to make a quick call.

When using the Token Plan, please replace it with your dedicated Base URL and API Key. For details, see [Token Plan](https://mimo.mi.com/docs/en-US/tokenplan/Token%20Plan/subscription).

<Container>

It is highly recommended to use the following system prompt:

<Segmented configs={`[{"key":"A","options":[{"key":"A1","label":"Chinese"},{"key":"A2","label":"English"}]}]`}>

<Segment keys={`["A1"]`}>

```python
你是MiMo（中文名称也是MiMo），是小米公司研发的AI智能助手。
今天的日期：{date} {week}，你的知识截止日期是2024年12月。
```

</Segment>

<Segment keys={`["A2"]`}>

```bash
You are MiMo, an AI assistant developed by Xiaomi.
Today's date: {date} {week}. Your knowledge cutoff date is December 2024.
```

</Segment>

</Segmented>


</Container>

<Container>

<Segmented configs={`[{"key":"A","type":"select","options":[{"key":"A1","label":"OpenAI Chat Completion API"},{"key":"A2","label":"OpenAI Responses API"},{"key":"A3","label":"Anthropic Messages API"}]},{"key":"B","options":[{"key":"B1","label":"Python SDK"},{"key":"B2","label":"Curl"}]}]`}>

<Segment keys={`["A1","B1"]`}>

1. Install the SDK

```bash
# If the run fails, you can replace pip with pip3 and run again
pip install -U openai
```

2. Call the API

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ.get("MIMO_API_KEY"),
    base_url="https://api.xiaomimimo.com/v1"
)

completion = client.chat.completions.create(
    model="mimo-v2.6-pro",
    messages=[
        {
            "role": "system",
            "content": "You are MiMo, an AI assistant developed by Xiaomi. Today is date: Tuesday, December 16, 2025. Your knowledge cutoff date is December 2024."
        },
        {
            "role": "user",
            "content": "please introduce yourself"
        }
    ],
    max_completion_tokens=1024,
    temperature=1.0,
    top_p=0.95,
    stream=False,
    stop=None,
    frequency_penalty=0,
    presence_penalty=0
)

print(completion.model_dump_json())
```

</Segment>

<Segment keys={`["A1","B2"]`}>

##### Curl Example

```bash
curl --location --request POST 'https://api.xiaomimimo.com/v1/chat/completions' \
--header "api-key: $MIMO_API_KEY" \
--header "Content-Type: application/json" \
--data-raw '{
    "model": "mimo-v2.6-pro",
    "messages": [
        {
            "role": "system",
            "content": "You are MiMo, an AI assistant developed by Xiaomi. Today is date: Tuesday, December 16, 2025. Your knowledge cutoff date is December 2024."
        },
        {
            "role": "user",
            "content": "please introduce yourself"
        }
    ],
    "max_completion_tokens": 1024,
    "temperature": 1.0,
    "top_p": 0.95,
    "stream": false,
    "stop": null,
    "frequency_penalty": 0,
    "presence_penalty": 0
}'
```

</Segment>

<Segment keys={`["A2","B1"]`}>

1. Install the SDK

```bash
# If the run fails, you can replace pip with pip3 and run again
pip install -U openai
```

2. Call the API

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ.get("MIMO_API_KEY"),
    base_url="https://api.xiaomimimo.com/v1"
)

response = client.responses.create(
    model="mimo-v2.6-pro",
    instructions="You are MiMo, an AI assistant developed by Xiaomi. Today is date: Tuesday, December 16, 2025. Your knowledge cutoff date is December 2024.",
    input="please introduce yourself",
    max_output_tokens=1024,
    stream=False,
    reasoning={
        "effort": "none"
    }
)

print(response.model_dump_json())
```

</Segment>

<Segment keys={`["A2","B2"]`}>

##### Curl Example

```bash
curl --location --request POST 'https://api.xiaomimimo.com/v1/responses' \
--header "api-key: $MIMO_API_KEY" \
--header 'Content-Type: application/json' \
--data-raw '{
    "model": "mimo-v2.6-pro",
    "instructions": "You are MiMo, an AI assistant developed by Xiaomi. Today is date: Tuesday, December 16, 2025. Your knowledge cutoff date is December 2024.",
    "input": "please introduce yourself",
    "max_output_tokens": 1024,
    "stream": false,
    "reasoning": {
        "effort": "none"
    }
}'
```

</Segment>

<Segment keys={`["A3","B1"]`}>

1. Install the SDK

```bash
# If the run fails, you can replace pip with pip3 and run again
pip install -U anthropic
```

2. Call the API

```python
import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get("MIMO_API_KEY"),
    base_url="https://api.xiaomimimo.com/anthropic"
)

message = client.messages.create(
    model="mimo-v2.6-pro",
    max_tokens=1024,
    system="You are MiMo, an AI assistant developed by Xiaomi. Today is date: Tuesday, December 16, 2025. Your knowledge cutoff date is December 2024.",
    messages=[
        {
            "role": "user",
            "content": [
                {
                    "type": "text",
                    "text": "please introduce yourself"
                }
            ]
        }
    ],
    top_p=0.95,
    stream=False,
    temperature=1.0,
    stop_sequences=None
)

print(message.content)
```

</Segment>

<Segment keys={`["A3","B2"]`}>

##### Curl Example

```bash
curl --location --request POST 'https://api.xiaomimimo.com/anthropic/v1/messages' \
--header "api-key: $MIMO_API_KEY" \
--header "Content-Type: application/json" \
--data-raw '{
    "model": "mimo-v2.6-pro",
    "max_tokens": 1024,
    "system": "You are MiMo, an AI assistant developed by Xiaomi. Today is date: Tuesday, December 16, 2025. Your knowledge cutoff date is December 2024.",
    "messages": [
        {
            "role": "user",
            "content": [
                {
                    "type": "text",
                    "text": "please introduce yourself"
                }
            ]
        }
    ],
    "top_p": 0.95,
    "stream": false,
    "temperature": 1.0,
    "stop_sequences": null
}'
```

</Segment>

</Segmented>


</Container>

<Container>

#### Perform multi-round tool calls in thinking mode

During multi-round tool calls in thinking mode, the model will return the `tool_calls `field along with the `reasoning_content `field. To continue the conversation, it is recommended to retain all historical `messages `in each subsequent request's `reasoning_content `array for optimal performance.

```bash
curl --location --request POST 'https://api.xiaomimimo.com/v1/chat/completions' \
--header "api-key: $MIMO_API_KEY" \
--header "Content-Type: application/json" \
--data-raw '{
    "messages": [
        {
            "role": "assistant",
            "content": "Hello! I am MiMo.",
            "reasoning_content": "Okay, the user just asked me to introduce myself. That is a pretty straightforward request, but I should think about why they are asking this."
        },
        {
            "role": "user",
            "content": "What is the weather like in Hebei?"
        }
    ],
    "model": "mimo-v2.6-pro",
    "max_completion_tokens": 1024,
    "temperature": 1.0,
    "stream": false,
    "tools": [
        {
            "type": "function",
            "function": {
                "name": "get_current_weather",
                "description": "Get the current weather in a given location",
                "parameters": {
                    "type": "object",
                    "properties": {
                        "location": {
                            "type": "string",
                            "description": "The city and state, e.g. San Francisco, CA"
                        },
                        "unit": {
                            "type": "string",
                            "enum": [
                                "celsius",
                                "fahrenheit"
                            ]
                        }
                    },
                    "required": [
                        "location"
                    ]
                }
            }
        }
    ],
    "tool_choice": "auto"
}'
```


</Container>

</ProcessNode>
<ProcessNode title={`View Usage 【h3】`}>

<Container buttons={`[{"text":"View Usage","url":"https://mimo.mi.com/platform/console/usage"}]`}>

On the [Usage Info ](https://mimo.mi.com/platform/console/usage)page, you can view and export the detailed data of your account's model token usage and request counts by date.


</Container>

</ProcessNode>
</Process>

### Frequently Asked Questions

<Collapse>
<CollapseItem title={`How to handle API call errors?`}>

- 400: Error in model name, message format, tool invocation parameters, or unsupported fields.

- 401: Invalid API Key type, region address, Key status, or authentication header.

- 402: Insufficient balance.

- 404: The interface or model does not support image input capability.

- 429: The request frequency or concurrency exceeds the limit.

- 500,503: The gateway or upstream service is temporarily unavailable.

- Please refer to the [error code ](https://mimo.mi.com/docs/zh-CN/api/guidance/error-codes)for solutions.

</CollapseItem>
<CollapseItem title={`How should I fill in the API Key, Base URL and model name?`}>

- Please note to distinguish between the Token Plan API Key and the Pay-as-you-go API Key.

- The Token Plan needs to differentiate service addresses for different regions such as China, Singapore, and Europe.

- Please use lowercase model names.

- Please check the configurations that need to be modified when upgrading from the old model to the new model. For details, see [Model Deprecation](https://mimo.mi.com/docs/zh-CN/updates/deprecate).

</CollapseItem>
<CollapseItem title={`How to optimize API call costs?`}>

Prices vary across different models, for details please refer to [API Pricing ](https://mimo.mi.com/docs/zh-CN/price/pay-as-you-go)and [Token Plan Pricing](https://mimo.mi.com/docs/zh-CN/price/token-plan). Please select an appropriate model based on your task type, and choose pay-as-you-go or a suitable Token Plan according to your business volume.

</CollapseItem>
</Collapse>
