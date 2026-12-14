# Video understanding

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

The model can use a native `video_read` tool to understand video files. The model works agentically to inspect different parts of the video file. You can either upload the video to OpenAI using the Files API, or host the video on your systems and use the API statelessly by responding to the `video_read` tool calls.

Only [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) currently supports video
  understanding.

## Analyze an uploaded video

To try out video understanding in the Responses API, first upload the [tennis rally (MP4)](https://videos.ctfassets.net/kftzwdyauwt9/312LUZ1caZyRTyJTJAsF7e/8901d99ea8142d18e8d62a562f0f1c2e/audio-video-perception-tennis-rally.mp4) using the [Files API](https://developers.openai.com/api/reference/resources/files/methods/create) and set `purpose` to `user_data`. Then, set the video file ID in the request below to the ID you get from the Files API.

Find where each shot landed

```bash
curl -fsS https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  --data-binary '{
    "model": "gpt-6.3-astra",
    "tools": [{"type": "video_read", "execution": "server"}],
    "input": [{
      "role": "user",
      "content": [
        {"type": "input_video_reference", "execution": "server", "file_id": "file-abc123"},
        {"type": "input_text", "text": "Where did each shot land? Include the timestamp of the first bounce after each hit."}
      ]
    }]
  }'
```

```typescript
import OpenAI from "openai";

const client = new OpenAI();
const response = await client.responses.create({
  model: "gpt-6.3-astra",
  tools: [{ type: "video_read", execution: "server" }],
  input: [
    {
      role: "user",
      content: [
        {
          type: "input_video_reference",
          execution: "server",
          file_id: "file-abc123",
        },
        {
          type: "input_text",
          text: "Where did each shot land? Include the timestamp of the first bounce after each hit.",
        },
      ],
    },
  ],
});
console.log(response.output_text);
```

```python
from openai import OpenAI

client = OpenAI()
video_file_id = "file-abc123"

response = client.responses.create(
    model="gpt-6.3-astra",
    tools=[{"type": "video_read", "execution": "server"}],
    input=[
        {
            "role": "user",
            "content": [
                {
                    "type": "input_video_reference",
                    "execution": "server",
                    "file_id": video_file_id,
                },
                {
                    "type": "input_text",
                    "text": "Where did each shot land? Include the timestamp of the first bounce after each hit.",
                },
            ],
        }
    ],
)
print(response.output_text)
```

```go
client := openai.NewClient()
content := []responses.ResponseUserInputContentUnionParam{
	responses.ResponseUserInputContentParamOfHostedVideoReference("file-abc123"),
	responses.ResponseUserInputContentParamOfInputText(
		"Where did each shot land? Include the timestamp of the first bounce after each hit.",
	),
}
response, err := client.Responses.New(context.Background(), responses.ResponseNewParams{
	Model: "gpt-6.3-astra",
	Tools: []responses.ToolUnionParam{responses.ToolParamOfVideoRead("server")},
	Input: responses.ResponseNewParamsInputUnion{
		OfMediaInputItemList: []responses.ResponseMediaInputItemUnionParam{
			responses.ResponseMediaInputItemParamOfUser(content, "user"),
		},
	},
})
if err != nil {
	panic(err)
}
fmt.Println(response.OutputText())
```

```java
import com.openai.models.responses.*;
import java.util.List;

var question =
    "Where did each shot land? Include the timestamp of the first bounce after each hit.";
var userMessage =
    ResponseMediaUserMessage.builder()
        .role(ResponseMediaUserMessage.Role.USER)
        .addContent(ResponseHostedVideoReference.builder().fileId("file-abc123").build())
        .addContent(ResponseInputText.builder().text(question).build())
        .build();

var params =
    ResponseCreateParams.builder()
        .model("gpt-6.3-astra")
        .addVideoReadTool(ResponseVideoReadTool.Execution.SERVER)
        .inputOfMediaInputItemList(List.of(ResponseMediaInputItem.ofUserMessage(userMessage)))
        .build();
var response = client.responses().create(params);
```

```ruby
require "openai"

client = OpenAI::Client.new
response = client.responses.create(
  model: "gpt-6.3-astra",
  tools: [
    {
      type: :video_read,
      execution: :server
    }
  ],
  input: [
    {
      role: :user,
      content: [
        {
          type: :input_video_reference,
          execution: :server,
          file_id: "file-abc123"
        },
        {
          type: :input_text,
          text: "Where did each shot land? Include the timestamp of the first bounce after each hit."
        }
      ]
    }
  ]
)
puts(response.output_text)
```


OpenAI reads the video and returns the tool calls, their results, and the answer in one response. Keep the file for follow-up questions, then [delete it](https://developers.openai.com/api/reference/resources/files/methods/delete).

## Find a moment in a long video

If the recording has narration, ask the model to use it to narrow the search. For example, “Listen for the presenter to say the price changed. Read the price on screen just before and after that point. Is each price monthly or annual?”

If the presenter mentions the change at 12:30, the model can inspect frames from 12:29 to 12:31. At two frames per second, that's four frames. Check `video_read_call` for the requested time range, frame rate, and resolution.

For hosted reads, match each call to its `video_read_call_output` by `call_id`. A read can return only audio or only frames even when the model requests both. For audio, check `output.audio.start_seconds`. For each frame in `output.frames`, check `timestamp_seconds`. If the result or its `output` is missing, or `output` is a diagnostic string, treat coverage as unknown.

## Read video in your app

To keep the original file in your own storage, have your app send the frames and audio the model requests. Use this option if your project has regional processing restrictions.

To try this with a trusted local video, run the [Python SDK example for client-side video reads](https://github.com/openai/openai-python/tree/main/examples/responses/client_side_video_understanding).

Set the execution mode to `client` on both the tool and the video reference. Replace the file ID with a `video_id` your app recognizes, such as `checkout`.

The model can ask for the video's metadata or request a segment. For metadata, return the duration, frame dimensions, frame rate, and whether the video has audio.



<a id="video-metadata"></a>



### Example metadata response



Copy the call ID from the metadata request and supply the properties of the original recording.

```json snippet=reference reason="Application response to a client video metadata call"
{
  "type": "video_metadata_call_output",
  "execution": "client",
  "call_id": "call_meta",
  "output": {
    "duration_seconds": 12,
    "width": 1920,
    "height": 1080,
    "source_fps": 30,
    "has_audio": true
  }
}
```





This call asks for audio and two frames per second from 1 to 3 seconds into the video. The end timestamp is exclusive.

```json snippet=output reason="Client video read returned in the response output"
{
  "type": "video_read_call",
  "id": "vrc_123",
  "call_id": "call_123",
  "execution": "client",
  "status": "completed",
  "video_id": "checkout",
  "start_seconds": 1,
  "end_seconds": 3,
  "modalities": ["frames", "audio"],
  "frames": { "fps": 2, "size": { "width": 768, "height": 432 } },
  "compression": 0.05
}
```

Return four 768 × 432 frames and the two-second audio clip. Copy the `call_id` into the result and supply complete data URLs in place of the shortened ones below.

```json snippet=reference reason="Matching video read result in the next Responses request"
{
  "type": "video_read_call_output",
  "call_id": "call_123",
  "execution": "client",
  "status": "completed",
  "output": {
    "frames": [
      { "timestamp_seconds": 1, "image_url": "data:image/jpeg;base64,..." },
      { "timestamp_seconds": 1.5, "image_url": "data:image/jpeg;base64,..." },
      { "timestamp_seconds": 2, "image_url": "data:image/jpeg;base64,..." },
      { "timestamp_seconds": 2.5, "image_url": "data:image/jpeg;base64,..." }
    ],
    "audio": { "start_seconds": 1, "audio_url": "data:audio/wav;base64,..." }
  }
}
```

For each completed `video_read_call`, return the requested `modalities` in one `video_read_call_output`.

- **Frames.** Sample at `frames.fps`. Apply `frames.crop` in source pixels from the top left before resizing to `frames.size`, if requested. Return inline JPEG or PNG images in strictly increasing timestamp order. Use seconds from the start of the source. Stop before `end_seconds` or the end of the video, whichever comes first. Preserve the returned `compression` value, such as `0.05`, during replay. OpenAI uses it to reduce the context needed for similar frames. It doesn't change the requested frame count or set JPEG quality.
- **Audio.** For a source with audio, return one inline WAV or M4A clip starting at the requested `start_seconds`. It must be at least 12.5 milliseconds long. Omit audio for a silent source when you return frames.
- **Unavailable media.** If you can't fulfill the read, return a brief explanation as an `output` string with the same `call_id` and `status: "completed"`. For example, suggest a shorter interval if the result is too large. Keep local paths and private decoder errors out of the message.

Each image can be up to 50 MiB before encoding. Each audio data URL can be up to 50 MiB. All inline image and audio data URLs in a request, **including replayed items and URL prefixes**, must total less than 512 MiB. Your transport can impose a lower limit.

Soundtrack clips, including those in earlier read results, also count toward the current [64 MiB limit for decoded audio](https://developers.openai.com/api/docs/guides/audio-understanding.md#formats-and-limits). If you get `audio_too_large`, start a new request with a text summary and the time range you need. Omit `previous_response_id` and earlier clips.

## Continue a video request

Send the results in call order with the same model and tools. Repeat until the model answers. What you include in the [next HTTP request](https://developers.openai.com/api/docs/guides/conversation-state.md) depends on whether you store responses.

- If you store responses, set `previous_response_id` to the ID of the response that requested the reads. Send only the new results as input.
- For stateless requests, including Zero Data Retention, set `store` to `false` and add `reasoning.encrypted_content` to `include` from the first request. Append the full response output to your previous input, followed by the new results.

For both hosted and client reads, [background mode](https://developers.openai.com/api/docs/guides/background.md) requires `store: false`. Include the history in `input` and omit `previous_response_id`.

You can use [compaction](https://developers.openai.com/api/docs/guides/compaction.md) with both hosted and client reads. Return the results of any pending client calls before compacting. Keep the original video available so the model can read it again. If the compacted history no longer includes the video reference, add it to your next user message.

## Estimate cost

You pay for the frames and audio the model processes. There's no separate [fee for a video read](https://developers.openai.com/api/docs/pricing.md#built-in-tools). If the model requests the same segment twice, count both reads. Replaying an earlier result adds input to the request without creating a new read. Check [cache usage](https://developers.openai.com/api/docs/guides/prompt-caching.md#monitor-cache-performance) to see how much of that input qualified for cached pricing.

In the [client read](#read-video-in-your-app), the four 768 × 432 frames use about 1,616 image tokens before compression. Two seconds of audio add 40 billable input tokens. Choose **Long** if the full request exceeds 272,000 input tokens.

The calculator uses [Standard input rates](https://developers.openai.com/api/docs/pricing.md#audio-understanding) for uncached frames and audio. Text input and model output cost extra.

## Data retention and file lifecycle

Hosted video processing uses a temporary copy of the uploaded video. With Zero Data Retention enabled, OpenAI deletes this copy after each read. The Files API keeps the original upload until you delete it or it expires.

To avoid uploading the original video, [handle reads in your app](#read-video-in-your-app). For more information, see [Data controls](https://developers.openai.com/api/docs/guides/your-data.md#v1responses).