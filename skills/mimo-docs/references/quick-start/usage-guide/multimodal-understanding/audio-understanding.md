# Audio Understanding

The audio understanding model can answer based on the audio you provide, supporting both audio URL and Base64 encoding as input methods, and is suitable for scenarios such as audio analysis. 

## Quick Start

<div className='mdx-highlight mdx-highlight-info' data-highlight-icon='info'>

For preparations such as obtaining an API Key, please refer to [First API Call](https://mimo.mi.com/docs/quick-start/summary/first-api-call).

</div>

Quickly experience the audio understanding effect by passing the audio URL into the model. The sample code is as follows.

<Tab>
  <TabItem label={`Python SDK`}>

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
            "content": [
                {
                    "type": "input_audio",
                    "input_audio": {
                        "data": "https://example-files.cnbj1.mi-fds.com/example-files/audio/audio_example.wav"
                    }
                },
                {
                    "type": "text",
                    "text": "please describe the content of the audio"
                }
            ]
        }
    ],
    max_completion_tokens=1024
)

print(completion.model_dump_json())
```

  </TabItem>
  <TabItem label={`Curl`}>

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
            "content": [
                {
                    "type": "input_audio",
                    "input_audio": {
                        "data": "https://example-files.cnbj1.mi-fds.com/example-files/audio/audio_example.wav"
                    }
                },
                {
                    "type": "text",
                    "text": "please describe the content of the audio"
                }
            ]
        }
    ],
    "max_completion_tokens": 1024
}'
```

  </TabItem>
</Tab>

**Response**

```json
{
    "id": "020d7a2c-f8e7-4e5a-aaea-790ba908b51a_4e073cbfa8994cc1832055183ac841e5",
    "choices": [
        {
            "finish_reason": "stop",
            "index": 0,
            "message": {
                "content": "The audio features a female voice saying, \"Good morning,\" followed by the question, \"Could you tell me what the weather will be like today?\"",
                "role": "assistant",
                "tool_calls": null,
                "reasoning_content": "- The audio starts with a female voice saying \"Good morning.\"\n- Then she asks, \"Could you tell me what the weather will be like today?\"\n- The audio is very short, just a few seconds.\n- The content is a simple greeting followed by a question about the weather.\n- I'll summarize this clearly."
            }
        }
    ],
    "created": 1790007961,
    "model": "mimo-v2.6-pro",
    "object": "chat.completion",
    "usage": {
        "completion_tokens": 98,
        "prompt_tokens": 86,
        "total_tokens": 184,
        "completion_tokens_details": {
            "reasoning_tokens": 66
        },
        "prompt_tokens_details": {
            "audio_tokens": 25,
            "cached_tokens": 0
        }
    }
}
```

## Supported models

Currently, the `mimo-v2.6-flash`, `mimo-v2.6-pro`, `mimo-v2.6-pro-ultraspeed` models are supported.

## Audio Input method

Supported audio input methods are as follows:

- Audio URL Input: A publicly accessible audio URL address must be provided.

- Base64 Encoding Input: Convert the audio to a Base64-encoded string before passing it in.

### Audio URL Input

Audio files can be directly passed in via a publicly accessible audio URL address, which is suitable for scenarios where the audio files are already stored in a publicly accessible environment. The size of a single audio file cannot exceed 100 MB.

<Tab>
  <TabItem label={`Python SDK`}>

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
            "content": [
                {
                    "type": "input_audio",
                    "input_audio": {
                        "data": "https://example-files.cnbj1.mi-fds.com/example-files/audio/audio_example.wav"
                    }
                },
                {
                    "type": "text",
                    "text": "please describe the content of the audio"
                }
            ]
        }
    ],
    max_completion_tokens=1024
)

print(completion.model_dump_json())
```

  </TabItem>
  <TabItem label={`Curl`}>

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
            "content": [
                {
                    "type": "input_audio",
                    "input_audio": {
                        "data": "https://example-files.cnbj1.mi-fds.com/example-files/audio/audio_example.wav"
                    }
                },
                {
                    "type": "text",
                    "text": "please describe the content of the audio"
                }
            ]
        }
    ],
    "max_completion_tokens": 1024
}'
```

  </TabItem>
</Tab>

### Base64 Encoding Input

Convert the audio file to a Base64-encoded string and then pass it in, which is suitable for scenarios where the audio file cannot be accessed via a public network URL. The size of the converted Base64-encoded string cannot exceed 50 MB.

<div className='mdx-highlight mdx-highlight-info' data-highlight-icon='info'>

Please include the prefix before Base64 encoding: `data:{MIME_TYPE};base64,$BASE64_AUDIO`

- `{MIME_TYPE}`: The MIME type (media type) of the audio, used to identify the audio format, which needs to be replaced with the MIME value corresponding to the actual audio.

- `$BASE64_AUDIO`: A pure Base64-encoded string of the audio file (without any prefix).

</div>

> In the following example, both `{MIME_TYPE}` and `$BASE64_AUDIO` are placeholders, please replace them with actual valid data before running.

<Tab>
  <TabItem label={`Python SDK`}>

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
            "content": [
                {
                    "type": "input_audio",
                    "input_audio": {
                        "data": "data:{MIME_TYPE};base64,$BASE64_AUDIO"
                    }
                },
                {
                    "type": "text",
                    "text": "please describe the content of the audio"
                }
            ]
        }
    ],
    max_completion_tokens=1024
)

print(completion.model_dump_json())
```

  </TabItem>
  <TabItem label={`Curl`}>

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
            "content": [
                {
                    "type": "input_audio",
                    "input_audio": {
                        "data": "data:{MIME_TYPE};base64,$BASE64_AUDIO"
                    }
                },
                {
                    "type": "text",
                    "text": "please describe the content of the audio"
                }
            ]
        }
    ],
    "max_completion_tokens": 1024
}'
```

  </TabItem>
</Tab>

## Audio Restrictions

- Audio Formats: MP3, WAV, FLAC, M4A, OGG.

> Audio Formats variants are numerous, and it cannot be guaranteed that all files can be recognized. Please verify through testing that the files can be recognized normally.

- Audio Size:

   - When passed in as a URL: File size does not exceed 100 MB. 

   - When passed in as Base64 encoding: The size of the Base64 encoded string of a single audio file does not exceed 50 MB. 

- Number of audios: When multiple audio files are input, the number of audio files is limited by the model's context length, and the total number of tokens for all audio and text must be less than the model's context length.

> Note: For calculating audio tokens, please refer to [Explanation of Audio Token Usage](https://mimo.mi.com/docs/quick-start/usage-guide/multimodal-understanding/audio-understanding?target=explanation-of-audio-token-usage). For the model context length, please refer to [Pricing and Rate Limits](https://mimo.mi.com/docs/price/pay-as-you-go). 

## Explanation of Audio Token Usage

For the Token conversion of audio, please refer to the following code. The estimated results are for reference only, and the actual usage is subject to the API response. 

```bash
Total tokens ≈ Audio duration (in seconds, e.g., 10.6 seconds) * 6.25
```

## Price

- Billing: The total cost is calculated based on the number of input, input (cache hits), and output tokens; for pricing, please refer to [Pricing and Rate Limits](https://mimo.mi.com/docs/price/pay-as-you-go). 

   - Audio Token consumption can be calculated through [Explanation of Audio Token Usage](https://mimo.mi.com/docs/quick-start/usage-guide/multimodal-understanding/audio-understanding?target=explanation-of-audio-token-usage). The estimated results are for reference only, and the actual usage is subject to the API response. 

- View Bill: You can view your bill and usage on the [Billing](https://mimo.mi.com/platform/console/usage) page in the Console. 

## FAQ

### Does it support local file upload?

`mimo-v2.6-flash`, `mimo-v2.6-pro`, `mimo-v2.6-pro-ultraspeed` models don't currently support uploading local audio files. For supported upload methods, please refer to [Audio Input Method](https://mimo.mi.com/docs/quick-start/usage-guide/multimodal-understanding/audio-understanding?target=audio-input-method).
