# Vercel AI Gateway Supported Providers and Models

> List of all 539 models available through the [Vercel AI Gateway](https://vercel.com/ai-gateway).
> The [model list API](https://ai-gateway.vercel.sh/v1/models) returns 575 model IDs as JSON, including separate IDs for batch, fast, and free tiers. No API key required.
> [Token Pass](https://vercel.com/get/token-pass), a monthly subscription for featured open-weight models, covers `deepseek/deepseek-v4.1-flash-1214`, `zai/glm-5.3-flash`, `deepseek/deepseek-v4.1-flash-1017`, `deepseek/deepseek-v4.1-flash`, `zai/glm-5.3`, `amazon/ergo-1.0`, `moonshotai/kimi-k3.1-pro`, `moonshotai/kimi-k3`.
> For API documentation, see https://vercel.com/docs/ai-gateway

| Model | Type | Context | Input | Output | Providers | Tags |
|-------|------|---------|-------|--------|-----------|------|
| alibaba/happywan | video | 0 | $0.00/1M | $0.00/1M | alibaba | text-to-video, image-to-video, reference-to-video, audio-generation, vision, video-input, audio-input |
| alibaba/happywan-prime | video | 0 | $0.00/1M | $0.00/1M | alibaba | text-to-video, image-to-video, reference-to-video, audio-generation, vision, video-input, audio-input |
| alibaba/qwen-3-14b | chat | 41.0K | $0.12/1M | $0.24/1M | deepinfra | reasoning, tool-use, structured-output, open-weights |
| alibaba/qwen-3-30b | chat | 41.0K | $0.12/1M | $0.50/1M | deepinfra | reasoning, tool-use, structured-output, open-weights |
| alibaba/qwen-3-32b | chat | 128K | $0.08/1M | $0.28/1M | bedrock, deepinfra | reasoning, tool-use, structured-output, open-weights |
| alibaba/qwen3-coder-30b-a3b | chat | 262.1K | $0.15/1M | $0.60/1M | bedrock | tool-use, structured-output, open-weights |
| alibaba/qwen3-coder-next | chat | 256K | $0.50/1M | $1.20/1M | bedrock | tool-use, structured-output, open-weights |
| alibaba/qwen3-embedding-0.6b | embedding | 32.8K | $0.01/1M | $0.00/1M | deepinfra | open-weights |
| alibaba/qwen3-embedding-4b | embedding | 32.8K | $0.02/1M | $0.00/1M | deepinfra | open-weights |
| alibaba/qwen3-embedding-8b | embedding | 41K | $0.01/1M | $0.00/1M | deepinfra, nebius, fireworks | open-weights |
| alibaba/qwen3-next-80b-a3b-instruct | chat | 262.1K | $0.09/1M | $1.10/1M | deepinfra | tool-use, structured-output, open-weights |
| alibaba/qwen3-vl-235b-a22b-instruct | chat | 262.1K | $0.20/1M | $0.88/1M | deepinfra | tool-use, vision, structured-output, open-weights |
| alibaba/qwen3-vl-instruct | chat | 262.1K | $0.20/1M | $0.88/1M | deepinfra | implicit-caching, tool-use, vision, open-weights |
| alibaba/qwen3.5-flash | chat | 1M | $0.10/1M | $0.40/1M | alibaba | vision, file-input, reasoning, tool-use, explicit-caching |
| alibaba/qwen3.5-plus | chat | 1M | $0.40/1M | $2.40/1M | alibaba | vision, file-input, reasoning, tool-use, explicit-caching |
| alibaba/qwen3.6-27b | chat | 256K | $0.60/1M | $3.60/1M | alibaba | reasoning, tool-use, file-input, vision, open-weights |
| alibaba/qwen3.6-35b-a3b | chat | 262.1K | $0.10/1M | $0.90/1M | parasail, alibaba | implicit-caching, reasoning, tool-use, open-weights |
| alibaba/qwen3.6-plus | chat | 1M | $0.50/1M | $3.00/1M | alibaba | reasoning, tool-use, vision, file-input, explicit-caching |
| alibaba/qwen3.7-flash | chat | 991K | $0.03/1M | $0.13/1M | alibaba | reasoning, tool-use, implicit-caching, file-input, vision, explicit-caching, structured-output |
| alibaba/qwen3.7-max | chat | 991K | $2.50/1M | $7.50/1M | alibaba | implicit-caching, reasoning, tool-use, explicit-caching, structured-output |
| alibaba/qwen3.7-plus | chat | 1M | $0.40/1M | $1.60/1M | alibaba | reasoning, tool-use, implicit-caching, file-input, vision, explicit-caching |
| alibaba/qwen3.8-2.4t-a95b | chat | 262.1K | $2.00/1M | $6.00/1M | fireworks, novita | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| alibaba/qwen3.8-27b | chat | 1M | $0.15/1M | $1.49/1M | cerebras, deepinfra, alibaba, parasail, novita, wafer | implicit-caching, reasoning, tool-use, vision, structured-output, open-weights |
| alibaba/qwen3.8-flash | chat | 991K | $0.15/1M | $0.47/1M | alibaba | reasoning, tool-use, implicit-caching, file-input, vision, explicit-caching, structured-output |
| alibaba/qwen3.8-max | chat | 1M | $2.00/1M | $6.00/1M | alibaba, fireworks | reasoning, tool-use, implicit-caching, vision, explicit-caching, structured-output |
| alibaba/qwen3.8-max-0902 | chat | 991K | $2.00/1M | $6.00/1M | alibaba | reasoning, tool-use, vision, file-input, implicit-caching, explicit-caching, structured-output |
| alibaba/qwen3.8-max-prime | chat | 1M | $4.00/1M | $12.00/1M | alibaba | implicit-caching, reasoning, structured-output, tool-use, vision, explicit-caching |
| alibaba/qwen3.8-omni-flash | chat | 1M | $0.15/1M | $0.47/1M | alibaba | audio-input, implicit-caching, reasoning, structured-output, tool-use, video-input, vision |
| alibaba/qwen4-35b-a3b | chat | 1.0M | $0.06/1M | $0.36/1M | alibaba, callstack, modal, deepinfra | reasoning, tool-use, structured-output, vision, video-input, implicit-caching, explicit-caching, open-weights |
| alibaba/qwen4-max | chat | 1M | $1.50/1M | $4.50/1M | alibaba, fireworks | reasoning, tool-use, implicit-caching, vision, structured-output, open-weights |
| alibaba/wan-v2.5-t2v-preview | video | 0 | $0.00/1M | $0.00/1M | alibaba | text-to-video |
| alibaba/wan-v2.6-i2v | video | 0 | $0.00/1M | $0.00/1M | alibaba | image-to-video |
| alibaba/wan-v2.6-i2v-flash | video | 0 | $0.00/1M | $0.00/1M | alibaba | image-to-video |
| alibaba/wan-v2.6-r2v | video | 0 | $0.00/1M | $0.00/1M | alibaba | reference-to-video |
| alibaba/wan-v2.6-r2v-flash | video | 0 | $0.00/1M | $0.00/1M | alibaba | reference-to-video |
| alibaba/wan-v2.6-t2v | video | 0 | $0.00/1M | $0.00/1M | alibaba | text-to-video |
| alibaba/wan-v2.7-r2v | video | 0 | $0.00/1M | $0.00/1M | alibaba | reference-to-video |
| alibaba/wan-v2.7-t2v | video | 0 | $0.00/1M | $0.00/1M | alibaba | text-to-video |
| alibaba/wan-v3.0-video | video | 0 | $0.00/1M | $0.00/1M | alibaba | text-to-video, image-to-video, reference-to-video, audio-generation, vision, video-input, audio-input |
| alibaba/wan-v3.0-video-prime | video | 0 | $0.00/1M | $0.00/1M | alibaba | text-to-video, image-to-video, reference-to-video, audio-generation, vision, video-input, audio-input |
| amazon/ergo-1.0 | chat | 1.0M | $0.77/1M | $2.29/1M | bedrock, morph, inference-net, boundless, wafer | explicit-caching, implicit-caching, reasoning, structured-output, tool-use, open-weights |
| amazon/nova-2-lite | chat | 1M | $0.33/1M | $2.75/1M | bedrock | file-input, reasoning, tool-use, vision, structured-output |
| amazon/nova-lite | chat | 300K | $0.06/1M | $0.24/1M | bedrock | file-input, tool-use, vision, structured-output |
| amazon/nova-micro | chat | 128K | $0.04/1M | $0.14/1M | bedrock | tool-use, structured-output |
| amazon/nova-pro | chat | 300K | $0.80/1M | $3.20/1M | bedrock | file-input, tool-use, vision, structured-output |
| amazon/titan-embed-text-v2 | embedding | 0 | $0.02/1M | $0.00/1M | bedrock |  |
| anthropic/claude-fable-5 | chat | 1M | $10.00/1M | $50.00/1M | anthropic, bedrock, vertexAnthropic | reasoning, tool-use, explicit-caching, file-input, vision, structured-output, web-search |
| anthropic/claude-fable-5.1 | chat | 1M | $10.00/1M | $50.00/1M | anthropic, bedrock, vertexAnthropic | reasoning, tool-use, explicit-caching, file-input, vision, structured-output, web-search |
| anthropic/claude-fable-5.2 | chat | 1M | $8.00/1M | $40.00/1M | anthropic, bedrock, vertexAnthropic | explicit-caching, fast, file-input, reasoning, structured-output, tool-use, vision, web-search |
| anthropic/claude-fable-5.2-fast | chat | 1M | $16.00/1M | $80.00/1M | anthropic | explicit-caching, file-input, reasoning, structured-output, tool-use, vision, web-search |
| anthropic/claude-haiku-4.5 | chat | 200K | $1.00/1M | $5.00/1M | anthropic, bedrock, vertexAnthropic, claudeaws | explicit-caching, file-input, reasoning, tool-use, vision, structured-output, web-search |
| anthropic/claude-haiku-5.5 | chat | 1M | $0.10/1M | $0.50/1M | anthropic, vertexAnthropic, bedrock, claudeaws | explicit-caching, file-input, reasoning, tool-use, vision, structured-output, web-search |
| anthropic/claude-opus-4.5 | chat | 200K | $5.00/1M | $25.00/1M | anthropic, bedrock, vertexAnthropic | explicit-caching, file-input, reasoning, tool-use, vision, structured-output, web-search |
| anthropic/claude-opus-4.6 | chat | 1M | $5.00/1M | $25.00/1M | anthropic, bedrock, vertexAnthropic | tool-use, reasoning, vision, file-input, explicit-caching, structured-output, web-search |
| anthropic/claude-opus-4.7 | chat | 1M | $5.00/1M | $25.00/1M | anthropic, bedrock, vertexAnthropic | tool-use, reasoning, vision, file-input, explicit-caching, structured-output, web-search |
| anthropic/claude-opus-4.8 | chat | 1M | $5.00/1M | $25.00/1M | anthropic, bedrock, vertexAnthropic, claudeaws | tool-use, reasoning, vision, file-input, explicit-caching, fast, structured-output, web-search |
| anthropic/claude-opus-4.8-fast | chat | 1M | $10.00/1M | $50.00/1M | anthropic | tool-use, reasoning, vision, file-input, explicit-caching, structured-output, web-search |
| anthropic/claude-opus-5 | chat | 1M | $5.00/1M | $25.00/1M | anthropic, bedrock, vertexAnthropic, claudeaws | tool-use, reasoning, vision, file-input, explicit-caching, fast, structured-output, web-search |
| anthropic/claude-opus-5-fast | chat | 1M | $10.00/1M | $50.00/1M | anthropic | tool-use, reasoning, vision, file-input, explicit-caching, structured-output, web-search |
| anthropic/claude-opus-5.5 | chat | 1M | $4.00/1M | $20.00/1M | anthropic, vertexAnthropic, claudeaws, bedrock | explicit-caching, fast, file-input, reasoning, tool-use, vision, structured-output, web-search |
| anthropic/claude-opus-5.5-fast | chat | 1M | $8.00/1M | $40.00/1M | anthropic | explicit-caching, file-input, reasoning, tool-use, vision, structured-output, web-search |
| anthropic/claude-opus-5.6 | chat | 1M | $4.00/1M | $20.00/1M | anthropic, vertexAnthropic, bedrock | explicit-caching, file-input, reasoning, structured-output, tool-use, vision, web-search |
| anthropic/claude-sonnet-4.5 | chat | 1M | $3.00/1M | $15.00/1M | bedrock | file-input, reasoning, tool-use, vision, explicit-caching, structured-output |
| anthropic/claude-sonnet-4.6 | chat | 1M | $3.00/1M | $15.00/1M | anthropic, vertexAnthropic, bedrock, claudeaws | file-input, reasoning, tool-use, vision, explicit-caching, structured-output, web-search |
| anthropic/claude-sonnet-5 | chat | 1M | $2.00/1M | $10.00/1M | anthropic, vertexAnthropic, bedrock, claudeaws | reasoning, tool-use, explicit-caching, file-input, vision, structured-output, web-search |
| anthropic/claude-sonnet-5.5 | chat | 1M | $2.00/1M | $10.00/1M | anthropic, vertexAnthropic, bedrock, claudeaws | explicit-caching, file-input, reasoning, tool-use, vision, structured-output, web-search |
| anthropic/claude-sonnet-5.6 | chat | 1M | $2.00/1M | $10.00/1M | anthropic, vertexAnthropic, claudeaws, bedrock | explicit-caching, file-input, reasoning, structured-output, tool-use, vision, web-search |
| assemblyai/stt-3.7 | transcription | 0 | $0.21/hr | — | assemblyai | transcription |
| assemblyai/stt-3.7-realtime | transcription | 0 | $0.30/hr | — | assemblyai | websockets |
| assemblyai/stt-3.7-realtime-agent | transcription | 0 | $0.45/hr | — | assemblyai | websockets |
| assemblyai/tts-1 | speech | 0 | $15.00/1M | $0.00/1M | assemblyai | speech |
| assemblyai/tts-1.1 | speech | 0 | $15.00/1M | $0.00/1M | assemblyai | speech |
| assemblyai/universal-2 | transcription | 0 | $0.15/hr | — | assemblyai | transcription |
| assemblyai/universal-3.6-pro-realtime | transcription | 0 | $0.45/hr | — | assemblyai | websockets |
| baseten/bison-1 | decision | 131.1K | $0.10/1M | $0.00/1M | baseten | decision, vision, open-weights |
| baseten/elephant-1 | decision | 16.4K | $0.04/1M | $0.00/1M | baseten | decision, open-weights |
| baseten/groundhog-1 | decision | 131.1K | $0.04/1M | $0.00/1M | baseten | decision, vision, open-weights |
| baseten/joey-1 | decision | 16.4K | $0.01/1M | $0.00/1M | baseten | decision |
| baseten/mammoth-1 | decision | 16.4K | $0.10/1M | $0.00/1M | baseten | decision, open-weights |
| bfl/flux-2-flex | image | 0 | $0.00/1M | $0.00/1M | bfl | image-generation |
| bfl/flux-2-klein-4b | image | 0 | $0.00/1M | $0.00/1M | bfl | image-generation, open-weights |
| bfl/flux-2-klein-9b | image | 0 | $0.00/1M | $0.00/1M | bfl | image-generation, open-weights |
| bfl/flux-2-max | image | 67.3K | $0.00/1M | $0.00/1M | bfl | image-generation |
| bfl/flux-2-pro | image | 67.3K | $0.00/1M | $0.00/1M | bfl | image-generation |
| bfl/flux-3-image | image | 0 | $0.00/1M | $0.00/1M | bfl | image-generation, image-editing |
| bfl/flux-3-image-klein | image | 0 | $0.00/1M | $0.00/1M | bfl | image-editing, image-generation, open-weights |
| bfl/flux-3-video | video | 0 | $0.00/1M | $0.00/1M | bfl | video-generation, text-to-video, image-to-video, video-editing |
| bfl/flux-3.1-image | image | 0 | $0.00/1M | $0.00/1M | bfl | image-generation, image-editing |
| bfl/flux-3.1-video | video | 0 | $0.00/1M | $0.00/1M | bfl | video-generation, text-to-video, image-to-video, reference-to-video, video-editing, audio-generation, vision, video-input, audio-input |
| bfl/flux-kontext-max | image | 512 | $0.00/1M | $0.00/1M | bfl | image-generation |
| bfl/flux-kontext-pro | image | 512 | $0.00/1M | $0.00/1M | bfl, prodia | image-generation |
| bfl/flux-pro-1.0-fill | image | 0 | $0.00/1M | $0.00/1M | bfl | image-generation |
| bfl/flux-pro-1.1 | image | 0 | $0.00/1M | $0.00/1M | bfl | image-generation |
| bfl/flux-pro-1.1-ultra | image | 0 | $0.00/1M | $0.00/1M | bfl | image-generation |
| browserbase/fetch | tool | 0 | $0.00/1M | $0.00/1M | browserbase | tool |
| browserbase/search | tool | 0 | $0.00/1M | $0.00/1M | browserbase | tool, web-search |
| bytedance/seed-2.1-turbo | chat | 262.1K | $0.50/1M | $2.50/1M | bytedance | reasoning, tool-use, video-input, vision |
| bytedance/seedance-2.0 | video | 0 | $0.00/1M | $0.00/1M | bytedance, tencent | video-generation, vision, image-to-video, text-to-video, reference-to-video |
| bytedance/seedance-2.0-fast | video | 0 | $0.00/1M | $0.00/1M | bytedance | vision, video-generation, text-to-video, image-to-video, reference-to-video |
| bytedance/seedance-2.0-mini | video | 0 | $0.00/1M | $0.00/1M | bytedance | vision, video-generation, text-to-video, image-to-video, reference-to-video |
| bytedance/seedance-2.5 | video | 0 | $0.00/1M | $0.00/1M | bytedance, tencent | video-generation, vision, image-to-video, text-to-video, reference-to-video |
| bytedance/seedance-2.5-flash | video | 0 | $0.00/1M | $0.00/1M | bytedance | video-generation, vision, image-to-video, text-to-video, reference-to-video |
| bytedance/seedance-2.6 | video | 0 | $0.00/1M | $0.00/1M | bytedance | video-generation, vision, image-to-video, text-to-video, reference-to-video |
| bytedance/seedance-2.6-flash | video | 0 | $0.00/1M | $0.00/1M | bytedance | video-generation, vision, image-to-video, text-to-video, reference-to-video |
| bytedance/seedance-v1.0-pro | video | 0 | $0.00/1M | $0.00/1M | bytedance | video-generation, text-to-video |
| bytedance/seedance-v1.0-pro-fast | video | 0 | $0.00/1M | $0.00/1M | bytedance | video-generation, text-to-video |
| bytedance/seedream-4.0 | image | 0 | $0.00/1M | $0.00/1M | bytedance | image-generation |
| bytedance/seedream-4.5 | image | 0 | $0.00/1M | $0.00/1M | bytedance | image-generation |
| bytedance/seedream-5.0-lite | image | 0 | $0.00/1M | $0.00/1M | bytedance | image-generation |
| bytedance/seedream-5.0-pro | image | 0 | $0.00/1M | $0.00/1M | bytedance | image-generation |
| bytedance/seedream-5.5 | image | 0 | $0.00/1M | $0.00/1M | bytedance | image-generation, file-input |
| callstack/apex | chat | 262.1K | $0.50/1M | $3.00/1M | callstack | implicit-caching, reasoning, vision, tool-use |
| cohere/command-a | chat | 256K | $2.50/1M | $10.00/1M | cohere | tool-use, structured-output, open-weights |
| cohere/embed-v4.0 | embedding | 128K | $0.12/1M | $0.00/1M | cohere, bedrock |  |
| cohere/embed-v5.0-fast | embedding | 128K | $0.08/1M | $0.00/1M | cohere |  |
| cohere/embed-v5.0-pro | embedding | 128K | $0.12/1M | $0.00/1M | cohere |  |
| cohere/rerank-v3.5 | reranking | 4.1K | $0.00/1M | $0.00/1M | bedrock | reranking |
| cohere/rerank-v4-fast | reranking | 32K | $0.00/1M | $0.00/1M | cohere | reranking |
| cohere/rerank-v4-pro | reranking | 32K | $0.00/1M | $0.00/1M | cohere | reranking |
| cohere/rerank-v5-fast | reranking | 32.8K | $0.02/1M | $0.00/1M | cohere | reranking |
| cohere/rerank-v5-pro | reranking | 32.8K | $0.05/1M | $0.00/1M | cohere | reranking |
| convaiinnovations/laya | decision | 8.2K | $0.01/1M | $0.00/1M | boundless | decision |
| deepgram/aura-2 | speech | 0 | $30.00/1M | $0.00/1M | deepgram | speech |
| deepgram/flux-general-en | transcription | 0 | $0.39/hr | — | deepgram | websockets |
| deepgram/flux-general-multi | transcription | 0 | $0.47/hr | — | deepgram | websockets |
| deepgram/flux-tts | speech | 0 | $45.00/1M | $0.00/1M | deepgram | websocket-speech |
| deepgram/nova-3 | transcription | 0 | $0.29/hr | — | deepgram | websockets |
| deepgram/nova-3-medical | transcription | 0 | $0.26/hr | — | deepgram | transcription |
| deepseek/deepseek-r1 | chat | 128K | $1.35/1M | $5.40/1M | bedrock | reasoning, tool-use, open-weights |
| deepseek/deepseek-v3.1 | chat | 163.8K | $0.25/1M | $0.95/1M | deepinfra | implicit-caching, reasoning, tool-use, structured-output, open-weights |
| deepseek/deepseek-v3.2 | chat | 163.8K | $0.26/1M | $0.38/1M | deepinfra, bedrock | implicit-caching, tool-use, open-weights |
| deepseek/deepseek-v3.2-thinking | chat | 163.8K | $0.26/1M | $0.38/1M | bedrock, deepinfra | reasoning, tool-use, structured-output, open-weights |
| deepseek/deepseek-v4-flash | chat | 1.0M | $0.06/1M | $0.18/1M | novita, deepinfra, azure, alibaba, baseten, wafer | implicit-caching, reasoning, tool-use, open-weights |
| deepseek/deepseek-v4-flash-0731 | chat | 1.0M | $0.06/1M | $0.14/1M | baseten, deepinfra, novita, alibaba, wafer, runware, morph, parasail, digitalocean, streamlake, relace | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| deepseek/deepseek-v4-flash-vision-exp | chat | 1.0M | $0.22/1M | $0.65/1M | deepinfra | reasoning, tool-use, implicit-caching, vision, structured-output, open-weights |
| deepseek/deepseek-v4-pro | chat | 1.0M | $0.66/1M | $1.98/1M | deepseek, novita, deepinfra, baseten, azure, alibaba | reasoning, tool-use, implicit-caching, open-weights |
| deepseek/deepseek-v4-pro-0813 | chat | 1.0M | $0.66/1M | $1.98/1M | deepseek, baseten, alibaba, parasail, digitalocean, streamlake, deepinfra, novita, tencent | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| deepseek/deepseek-v4.1-flash | chat | 1.0M | $0.04/1M | $0.30/1M | deepseek, novita, deepinfra, morph, fireworks, parasail, baseten, wafer, modal, particle, togetherai, alibaba, relace, inference-net, vertex, pareto, digitalocean, tencent | reasoning, tool-use, implicit-caching, vision, structured-output, open-weights |
| deepseek/deepseek-v4.1-flash-1017 | chat | 1.0M | $0.05/1M | $0.29/1M | deepinfra, inference-net, morph, parasail, baseten, relace, pareto, fireworks, alibaba, wafer, novita, togetherai, particle, runware, boundless, digitalocean, streamlake, sail-research, nebius, telnyx, mistral, vertex, subconscious | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| deepseek/deepseek-v4.1-flash-1017-fast | chat | 1.0M | $0.60/1M | $2.40/1M | baseten | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| deepseek/deepseek-v4.1-flash-1017-ultrafast | chat | 1.0M | $1.20/1M | $4.80/1M | fireworks | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| deepseek/deepseek-v4.1-flash-1214 | chat | 1.0M | $0.05/1M | $0.22/1M | deepseek, relace, inference-net, parasail, boundless, fireworks, pareto, deepinfra, particle, baseten, modal, wafer, runware, togetherai, subconscious, digitalocean, sail-research | reasoning, tool-use, implicit-caching, file-input, vision, open-weights |
| deepseek/deepseek-v4.1-flash-1214-fast | chat | 1.0M | $0.50/1M | $2.00/1M | baseten, modal | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| deepseek/deepseek-v4.1-flash-1214-ultrafast | chat | 1.0M | $0.38/1M | $1.50/1M | fireworks | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| deepseek/deepseek-v4.1-flash-fast | chat | 1.0M | $0.60/1M | $2.40/1M | baseten | reasoning, tool-use, implicit-caching, vision, structured-output, open-weights |
| deepseek/fetch | tool | 0 | $0.00/1M | $0.00/1M | deepseek | tool |
| deepseek/search | tool | 0 | $0.00/1M | $0.00/1M | deepseek | tool, web-search |
| elevenlabs/eleven-flash-v2 | speech | 0 | $40.00/1M | $0.00/1M | elevenlabs | websocket-speech |
| elevenlabs/eleven-flash-v2.5 | speech | 0 | $40.00/1M | $0.00/1M | elevenlabs | websocket-speech |
| elevenlabs/eleven-multilingual-v2 | speech | 0 | $80.00/1M | $0.00/1M | elevenlabs | websocket-speech |
| elevenlabs/eleven-realtime-v1-max | realtime | 0 | $1.80/1M | $9.00/1M | elevenlabs | realtime |
| elevenlabs/eleven-realtime-v1-mini | realtime | 0 | $0.20/1M | $6.00/1M | elevenlabs | realtime |
| elevenlabs/eleven-v3 | speech | 0 | $80.00/1M | $0.00/1M | elevenlabs | websocket-speech |
| elevenlabs/eleven-v3-conversational | speech | 0 | $40.00/1M | $0.00/1M | elevenlabs | websocket-speech |
| elevenlabs/eleven-v4 | speech | 0 | $80.00/1M | $0.00/1M | elevenlabs | websocket-speech |
| elevenlabs/eleven-v4-turbo | speech | 0 | $40.00/1M | $0.00/1M | elevenlabs | websocket-speech |
| elevenlabs/music-v2 | speech | 0 | $0.00/1M | $0.00/1M | elevenlabs | music |
| elevenlabs/music-v2.5 | speech | 0 | $0.00/1M | $0.00/1M | elevenlabs | music |
| elevenlabs/scribe-v2 | transcription | 0 | $0.20/hr | — | elevenlabs | transcription |
| elevenlabs/scribe-v2-realtime | transcription | 0 | $0.22/hr | — | elevenlabs | websockets |
| elevenlabs/sound-effects-v2 | speech | 0 | $0.00/1M | $0.00/1M | elevenlabs | sound-effects |
| elorian/glimpse | chat | 220K | $0.60/1M | $3.00/1M | elorian | implicit-caching, reasoning, video-input, vision |
| exa/search | tool | 0 | $0.00/1M | $0.00/1M | exa | tool, web-search |
| fireworks/ember-1 | chat | 1.0M | $3.00/1M | $15.00/1M | fireworks | implicit-caching, reasoning, tool-use, vision |
| fish-audio/drama-3 | speech | 0 | $50.00/1M | $0.00/1M | fish-audio | speech |
| fish-audio/s1 | speech | 0 | $15.00/1M | $0.00/1M | fish-audio | speech |
| fish-audio/s2-pro | speech | 0 | $15.00/1M | $0.00/1M | fish-audio | speech |
| fish-audio/s2.1-pro | speech | 0 | $15.00/1M | $0.00/1M | fish-audio | speech |
| fish-audio/s3-pro | speech | 0 | Free | Free | fish-audio | free |
| fish-audio/s3-pro-free | speech | 0 | Free | Free | fish-audio | free |
| fish-audio/transcribe-1 | transcription | 0 | $0.36/hr | — | fish-audio | transcription |
| fish-audio/transcribe-2-pro | transcription | 0 | Free | Free | fish-audio | free |
| google/gemini-2.5-flash | chat | 1M | $0.30/1M | $2.50/1M | vertex | file-input, reasoning, tool-use, vision, implicit-caching, structured-output, web-search |
| google/gemini-2.5-flash-image | chat | 32.8K | $0.30/1M | $2.50/1M | google, vertex | image-generation, vision |
| google/gemini-2.5-flash-lite | chat | 1.0M | $0.10/1M | $0.40/1M | vertex, google | file-input, reasoning, tool-use, vision, implicit-caching, structured-output, web-search |
| google/gemini-2.5-pro | chat | 1.0M | $1.25/1M | $10.00/1M | vertex | file-input, reasoning, tool-use, vision, tiered-cost, implicit-caching, structured-output, web-search |
| google/gemini-3-flash | chat | 1M | $0.50/1M | $3.00/1M | vertex, google | reasoning, tool-use, file-input, vision, tiered-cost, implicit-caching, structured-output, web-search |
| google/gemini-3-pro-image | chat | 65.5K | $2.00/1M | $12.00/1M | google, vertex | image-generation, implicit-caching, vision, structured-output, web-search |
| google/gemini-3.1-flash-image | chat | 131.1K | $0.50/1M | $3.00/1M | vertex, google | image-generation, reasoning, vision, structured-output, web-search |
| google/gemini-3.1-flash-lite | chat | 1M | $0.25/1M | $1.50/1M | google, vertex | reasoning, tool-use, implicit-caching, file-input, vision, structured-output, web-search |
| google/gemini-3.1-flash-lite-image | chat | 65.5K | $0.25/1M | $1.50/1M | google, vertex | image-generation, implicit-caching, reasoning, vision, web-search |
| google/gemini-3.1-pro-preview | chat | 1M | $2.00/1M | $12.00/1M | google, vertex | file-input, tool-use, reasoning, vision, tiered-cost, implicit-caching, structured-output, web-search |
| google/gemini-3.5-flash | chat | 1M | $1.50/1M | $9.00/1M | vertex | reasoning, file-input, vision, tool-use, implicit-caching, video-input, structured-output, web-search |
| google/gemini-3.5-flash-lite | chat | 1M | $0.30/1M | $2.50/1M | google, vertex | reasoning, tool-use, implicit-caching, file-input, vision, video-input, structured-output, web-search |
| google/gemini-3.5-transcribe | transcription | 0 | $2/1M | $12/1M | google | transcription |
| google/gemini-3.5-transcribe-live | transcription | 0 | $0.54/hr | — | google | websockets |
| google/gemini-3.6-flash | chat | 1M | $0.75/1M | $3.75/1M | google | reasoning, file-input, tool-use, vision, implicit-caching, video-input, structured-output, web-search |
| google/gemini-3.7-flash | chat | 1M | $0.75/1M | $3.75/1M | vertex | reasoning, file-input, vision, tool-use, implicit-caching, video-input, structured-output, web-search |
| google/gemini-3.8-flash | chat | 1M | $0.75/1M | $3.75/1M | google, vertex | reasoning, file-input, vision, tool-use, implicit-caching, video-input, structured-output, web-search |
| google/gemini-3.8-flash-lite-tts | speech | 8.2K | $0.50/1M | $6.00/1M | google, vertex | speech |
| google/gemini-3.8-flash-tts | speech | 8.2K | $0.50/1M | $9.00/1M | google, vertex | speech |
| google/gemini-3.8-live | realtime | 0 | $0.75/1M | $4.50/1M | google | websockets |
| google/gemini-3.8-live-extended-thinking | realtime | 0 | $0.75/1M | $4.50/1M | google | websockets |
| google/gemini-4-argon | chat | 1M | $4.00/1M | $20.00/1M | google, vertex | reasoning, file-input, vision, tool-use, implicit-caching, video-input, structured-output, web-search |
| google/gemini-4-carbon | chat | 1M | $4.00/1M | $20.00/1M | google, vertex | reasoning, file-input, vision, tool-use, implicit-caching, video-input, structured-output, web-search |
| google/gemini-4-hydrogen | chat | 1M | $1.50/1M | $7.50/1M | google, vertex | reasoning, file-input, vision, tool-use, implicit-caching, video-input, structured-output, web-search |
| google/gemini-4-neon | chat | 1M | $3.00/1M | $15.00/1M | vertex, google | reasoning, file-input, vision, tool-use, implicit-caching, video-input, structured-output, fast, web-search |
| google/gemini-4-neon-fast | chat | 1M | $6.00/1M | $30.00/1M | vertex | reasoning, file-input, vision, tool-use, implicit-caching, video-input, structured-output, web-search |
| google/gemini-decision-1 | decision | 262.1K | $0.10/1M | $0.00/1M | google | decision, vision, file-input |
| google/gemini-decision-2 | decision | 262.1K | $0.10/1M | $0.00/1M | google, vertex | decision, vision, file-input |
| google/gemini-embedding-001 | embedding | 0 | $0.15/1M | $0.00/1M | google, vertex |  |
| google/gemini-embedding-2 | embedding | 0 | $0.20/1M | $0.00/1M | google, vertex |  |
| google/gemini-helium | chat | 1.0M | $1.50/1M | $7.50/1M | google, vertex | reasoning, file-input, vision, tool-use, implicit-caching, video-input, structured-output, web-search |
| google/gemini-live-1 | realtime | 0 | $0.75/1M | $4.50/1M | google | implicit-caching, websockets |
| google/gemini-live-duplex-1 | realtime | 0 | $1.50/1M | $7.50/1M | google | implicit-caching, websockets |
| google/gemini-nano-banana-2.1 | chat | 131.1K | $1.50/1M | $7.50/1M | google, vertex | image-generation, reasoning, vision, structured-output, web-search |
| google/gemini-nano-banana-3 | chat | 131.1K | $1.50/1M | $7.50/1M | vertex, google | image-generation, reasoning, vision, web-search |
| google/gemini-omni-1.2-flash | chat | 1.0M | $1.50/1M | $9.00/1M | google, vertex | file-input, reasoning, vision, video-generation, video-input |
| google/gemini-omni-flash-preview | chat | 1M | $1.50/1M | $9.00/1M | vertex | file-input, reasoning, vision, video-generation, video-input, structured-output |
| google/gemini-transcribe-1 | transcription | 0 | $1.25/1M | $7.50/1M | google | transcription |
| google/gemini-transcribe-live-1 | transcription | 0 | $0.38/hr | — | google | websockets |
| google/gemma-4-26b-a4b-it | chat | 262.1K | $0.13/1M | $0.40/1M | parasail, vertex | tool-use, vision, structured-output, open-weights |
| google/gemma-4-31b-it | chat | 262.1K | $0.14/1M | $0.40/1M | parasail, friendli | tool-use, vision, structured-output, open-weights |
| google/text-embedding-005 | embedding | 0 | $0.03/1M | $0.00/1M | vertex |  |
| google/text-multilingual-embedding-002 | embedding | 0 | $0.03/1M | $0.00/1M | vertex |  |
| google/veo-3.1-fast-generate-001 | video | 0 | $0.00/1M | $0.00/1M | vertex | text-to-video, image-to-video |
| google/veo-3.1-generate-001 | video | 0 | $0.00/1M | $0.00/1M | vertex | text-to-video, image-to-video |
| google/veo-3.1-lite-generate-001 | video | 0 | $0.00/1M | $0.00/1M | vertex | text-to-video |
| heygen/heygen-decision-1 | decision | 131.1K | $0.14/1M | $0.00/1M | heygen | decision, vision, video-input |
| heygen/heygen-decision-1-turbo | decision | 262.1K | $0.09/1M | $0.00/1M | heygen | decision, vision, video-input |
| heygen/heygen-video-1 | video | 0 | $0.00/1M | $0.00/1M | heygen | text-to-video, image-to-video, vision, video-generation |
| humansand/ampersand-v0.1 | chat | 1M | $1.00/1M | $5.20/1M | humansand | implicit-caching, reasoning, tool-use |
| inception/mercury-3 | chat | 1M | $0.10/1M | $0.35/1M | inception | implicit-caching, reasoning, structured-output, tool-use |
| inclusionai/ling-3.0-flash | chat | 256K | $0.02/1M | $0.06/1M | novita | reasoning, tool-use, implicit-caching, open-weights |
| inclusionai/ling-3.0-flash-fin | chat | 256K | $0.07/1M | $0.22/1M | novita | reasoning, tool-use, open-weights |
| inclusionai/ling-3.0-flash-sante | chat | 256K | $0.07/1M | $0.22/1M | novita | reasoning, tool-use, implicit-caching, open-weights |
| inclusionai/ling-3.0-flash-vl | chat | 256K | $0.07/1M | $0.22/1M | novita | reasoning, tool-use, video-input, vision, open-weights |
| inclusionai/ling-3.1-flash | chat | 262.1K | $0.30/1M | $0.90/1M | novita | reasoning, tool-use, implicit-caching, open-weights |
| inclusionai/ling-3.1-flash-1019 | chat | 1M | $0.30/1M | $0.90/1M | novita | implicit-caching, reasoning, tool-use, open-weights |
| inference-net/schematron-v2-small | chat | 128K | $0.05/1M | $0.23/1M | inference-net | structured-output |
| inference-net/schematron-v2-turbo | chat | 128K | $0.03/1M | $0.15/1M | inference-net | structured-output |
| interfaze/interfaze-beta | chat | 1M | $1.50/1M | $3.50/1M | interfaze | file-input, reasoning, tool-use, vision, structured-output |
| inworld/inworld-stt-1 | transcription | 0 | $0.10/hr | — | inworld | transcription |
| inworld/inworld-stt-1.5 | transcription | 0 | $0.10/hr | — | inworld | transcription |
| inworld/inworld-tts-2 | speech | 0 | $20.00/1M | $0.00/1M | inworld | speech |
| inworld/inworld-tts-2-flash | speech | 0 | $15.00/1M | $0.00/1M | inworld | speech |
| juice/juice-1 | chat | 32K | $4.00/1M | $22.00/1M | juice | reasoning, vision |
| klingai/kling-4.0 | video | 0 | $0.00/1M | $0.00/1M | klingai | video-generation, text-to-video, image-to-video, reference-to-video, audio-generation |
| klingai/kling-4.0-flash | video | 0 | $0.00/1M | $0.00/1M | klingai | video-generation, text-to-video, image-to-video, reference-to-video, audio-generation |
| klingai/kling-4.5-preview | video | 0 | $0.00/1M | $0.00/1M | klingai | video-generation, text-to-video, image-to-video, audio-generation |
| klingai/kling-image-4.0 | image | 0 | $0.00/1M | $0.00/1M | klingai | image-generation, file-input |
| klingai/kling-v2.5-turbo-i2v | video | 0 | $0.00/1M | $0.00/1M | klingai | image-to-video, audio-generation |
| klingai/kling-v2.5-turbo-t2v | video | 0 | $0.00/1M | $0.00/1M | klingai | text-to-video, audio-generation |
| klingai/kling-v2.6-i2v | video | 0 | $0.00/1M | $0.00/1M | klingai | image-to-video, audio-generation |
| klingai/kling-v2.6-motion-control | video | 0 | $0.00/1M | $0.00/1M | klingai | motion-control |
| klingai/kling-v2.6-t2v | video | 0 | $0.00/1M | $0.00/1M | klingai | text-to-video, audio-generation |
| klingai/kling-v3.0-i2v | video | 0 | $0.00/1M | $0.00/1M | klingai | image-to-video, multi-shot, audio-generation |
| klingai/kling-v3.0-motion-control | video | 0 | $0.00/1M | $0.00/1M | klingai | video-generation, motion-control |
| klingai/kling-v3.0-t2v | video | 0 | $0.00/1M | $0.00/1M | klingai | text-to-video, multi-shot, audio-generation |
| langchain/raven-1 | decision | 5M | Free | Free | langchain | decision, free |
| liquid/d1.2 | decision | 65.5K | $0.02/1M | $0.00/1M | liquid | decision, vision |
| liquid/d1.2-ultra | decision | 65.5K | $0.04/1M | $0.00/1M | liquid | decision, vision |
| liquid/d1.3-ultra | decision | 65.5K | $0.04/1M | $0.00/1M | liquid | decision, vision |
| liquid/lfm2.5-24b-a2b | chat | 128K | $0.05/1M | $0.70/1M | liquid | implicit-caching, reasoning, structured-output, tool-use |
| meituan/longcat-2.5 | chat | 1.0M | $0.30/1M | $1.20/1M | meituan | implicit-caching, reasoning, structured-output, tool-use, vision |
| meta/llama-3.1-70b | chat | 128K | $0.72/1M | $0.72/1M | bedrock | tool-use, open-weights |
| meta/llama-3.1-8b | chat | 128K | $0.22/1M | $0.22/1M | bedrock | tool-use, open-weights |
| meta/llama-3.3-70b | chat | 128K | $0.72/1M | $0.72/1M | bedrock | tool-use, open-weights |
| meta/llama-4-maverick | chat | 128K | $0.24/1M | $0.97/1M | bedrock | tool-use, vision, open-weights |
| meta/llama-4-scout | chat | 131.1K | $0.17/1M | $0.66/1M | deepinfra, bedrock | tool-use, vision, structured-output, open-weights |
| meta/llama-guard-4-12b | chat | 163.8K | $0.18/1M | $0.18/1M | deepinfra | vision, open-weights |
| meta/muse-ember | chat | 1.0M | $0.10/1M | $0.50/1M | meta | reasoning, tool-use, implicit-caching, file-input, vision, structured-output, web-search |
| meta/muse-ember-1.1 | chat | 1.0M | $0.07/1M | $0.35/1M | meta | reasoning, tool-use, implicit-caching, file-input, vision, structured-output, web-search |
| meta/muse-glimmer-1.5 | chat | 1.0M | $0.30/1M | $1.20/1M | deepinfra | file-input, implicit-caching, reasoning, structured-output, tool-use, video-input, vision, open-weights |
| meta/muse-glimmer-30b | chat | 131.1K | $0.35/1M | $1.50/1M | togetherai | vision, implicit-caching, reasoning, tool-use, structured-output |
| meta/muse-image-1.0 | image | 0 | $0.00/1M | $0.00/1M | meta | image-generation, vision |
| meta/muse-image-2.0 | image | 0 | $0.00/1M | $0.00/1M | meta | image-generation, vision |
| meta/muse-realtime-voice-1.0 | realtime | 0 | $0.00/1M | $0.00/1M | meta | audio-input, websockets |
| meta/muse-spark-1.1 | chat | 1.0M | $1.25/1M | $4.25/1M | meta | reasoning, tool-use, implicit-caching, file-input, vision, structured-output, web-search |
| meta/muse-spark-1.2 | chat | 1.0M | $1.25/1M | $4.25/1M | meta | reasoning, tool-use, implicit-caching, file-input, vision, structured-output, web-search |
| meta/muse-spark-1.3 | chat | 1.0M | $1.25/1M | $4.25/1M | meta | reasoning, tool-use, implicit-caching, file-input, vision, structured-output, web-search |
| meta/muse-spark-open | chat | 1.0M | $1.25/1M | $4.25/1M | fireworks, baseten, togetherai, modal, nebius | implicit-caching, reasoning, structured-output, tool-use, vision |
| meta/muse-video-2.0 | video | 0 | $0.00/1M | $0.00/1M | meta | text-to-video, image-to-video, reference-to-video, vision, video-input |
| meta/muse-wonder-1.0 | chat | 1.0M | $4.00/1M | $20.00/1M | meta | reasoning, tool-use, implicit-caching, file-input, vision, structured-output, web-search |
| microsoft/decision-1.1 | decision | 0 | $0.04/1M | $0.00/1M | azure | decision |
| microsoft/mai-image-2.6 | image | 0 | $5.00/1M | $38.00/1M | azure | image-generation |
| microsoft/mai-image-2.6-flash | image | 0 | $1.75/1M | $19.00/1M | azure | image-generation |
| microsoft/mai-image-2.7 | image | 0 | $5.00/1M | $34.00/1M | azure | image-generation |
| microsoft/mai-image-2.7-flash | image | 0 | $1.75/1M | $10.00/1M | azure | image |
| microsoft/mai-transcribe-2 | transcription | 0 | $0.10/hr | — | azure | transcription |
| microsoft/mai-transcribe-2-streaming | transcription | 0 | $0.54/hr | — | azure | websockets |
| microsoft/mai-transcribe-2.5 | transcription | 0 | $0.10/hr | — | azure | transcription |
| microsoft/mai-voice-2 | speech | 0 | $22.00/1M | $0.00/1M | azure | speech |
| microsoft/mai-voice-2-flash | speech | 0 | $15.00/1M | $0.00/1M | azure | speech |
| microsoft/mai-voice-2.1 | speech | 0 | $22.00/1M | $0.00/1M | azure | speech |
| microsoft/mai-voice-2.1-flash | speech | 0 | $15.00/1M | $0.00/1M | azure | speech |
| microsoft/microsoft-decision-1 | decision | 32.8K | $0.04/1M | $0.00/1M | azure | decision |
| minimax/minimax-h3 | video | 0 | $0.00/1M | $0.00/1M | minimax | video-generation, image-to-video, text-to-video, reference-to-video, vision, open-weights |
| minimax/minimax-h3-image | image | 0 | $2.30/1M | $3.80/1M | minimax | image-generation, vision, image-editing, open-weights |
| minimax/minimax-h3-image-highspeed | image | 0 | $2.30/1M | $7.60/1M | minimax | image-generation, vision, image-editing, open-weights |
| minimax/minimax-h3-max | video | 0 | $0.00/1M | $0.00/1M | minimax | video-generation, text-to-video, image-to-video, vision, open-weights |
| minimax/minimax-m2.1 | chat | 204.8K | $0.30/1M | $1.20/1M | bedrock | reasoning, tool-use, structured-output, open-weights |
| minimax/minimax-m2.5 | chat | 1M | $0.30/1M | $1.20/1M | bedrock | reasoning, tool-use, structured-output, open-weights |
| minimax/minimax-m3 | chat | 1.0M | $0.30/1M | $1.20/1M | minimax, fireworks, nebius | implicit-caching, reasoning, tool-use, vision, file-input, structured-output, open-weights |
| minimax/minimax-m3.1-flash | chat | 1.0M | $0.10/1M | $0.50/1M | minimax, fireworks, togetherai, inference-net, parasail, digitalocean | implicit-caching, reasoning, tool-use, vision, structured-output, open-weights |
| minimax/minimax-m4 | chat | 1.0M | $0.80/1M | $3.10/1M | minimax, fireworks, modal | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| mistral/codestral | chat | 128K | $0.30/1M | $0.90/1M | mistral | tool-use, structured-output |
| mistral/codestral-embed | embedding | 0 | $0.15/1M | $0.00/1M | mistral |  |
| mistral/ministral-14b | chat | 262.1K | $0.20/1M | $0.20/1M | mistral | file-input, tool-use, vision, structured-output, open-weights |
| mistral/ministral-3b | chat | 131.1K | $0.10/1M | $0.10/1M | mistral | tool-use, vision, open-weights |
| mistral/ministral-8b | chat | 262.1K | $0.15/1M | $0.15/1M | mistral | tool-use, vision, structured-output, open-weights |
| mistral/mistral-5-flash | chat | 1.0M | $0.21/1M | $0.60/1M | mistral | file-input, implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| mistral/mistral-5-nano | chat | 1.0M | $0.10/1M | $0.30/1M | mistral | file-input, implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| mistral/mistral-embed | embedding | 0 | $0.10/1M | $0.00/1M | mistral |  |
| mistral/mistral-large-3 | chat | 262.1K | $0.50/1M | $1.50/1M | mistral | tool-use, vision, structured-output, open-weights |
| mistral/mistral-large-4 | chat | 1.0M | $0.70/1M | $2.10/1M | mistral | reasoning, structured-output, tool-use, vision |
| mistral/mistral-medium-3.5 | chat | 262.1K | $1.50/1M | $7.50/1M | mistral | reasoning, tool-use, vision, structured-output |
| mistral/mistral-nemo | chat | 131.1K | $0.03/1M | $0.03/1M | deepinfra | tool-use, structured-output, open-weights |
| mistral/mistral-small | chat | 262.1K | $0.15/1M | $0.60/1M | mistral | tool-use, vision, structured-output, open-weights |
| mistral/voxtral-mini-transcribe-3 | transcription | 65.5K | $0.21/hr | — | mistral | transcription |
| mistral/voxtral-mini-transcribe-3.1 | transcription | 65.5K | $0.21/hr | — | mistral | transcription |
| mistral/voxtral-mini-transcribe-realtime-3.1 | transcription | 65.5K | $0.48/hr | — | mistral | websockets |
| mistral/voxtral-mini-tts-3 | speech | 4.1K | $13.00/1M | $0.00/1M | mistral | speech |
| mistral/voxtral-mini-tts-3.1 | speech | 4.1K | $13.00/1M | $0.00/1M | mistral | speech |
| mistral/voxtral-small-transcribe-3 | transcription | 65.5K | $0.24/hr | — | mistral | transcription |
| mistral/voxtral-small-transcribe-3.1 | transcription | 65.5K | $0.24/hr | — | mistral | transcription |
| mixedbread/toast-1 | chat | 131K | $0.30/1M | $0.72/1M | mixedbread | implicit-caching, tool-use, structured-output |
| modaic/mo | decision | 262.1K | $0.04/1M | $0.00/1M | modaic | decision, vision |
| moonshotai/kimi-k2.5 | chat | 256K | $0.60/1M | $3.00/1M | bedrock | reasoning, vision, tool-use, structured-output, open-weights |
| moonshotai/kimi-k2.6 | chat | 262.1K | $0.75/1M | $3.40/1M | moonshotai, novita, parasail, digitalocean | implicit-caching, reasoning, tool-use, vision, video-input, open-weights |
| moonshotai/kimi-k2.7-code | chat | 256K | $0.95/1M | $4.00/1M | moonshotai | reasoning, tool-use, implicit-caching, file-input, vision, video-input, structured-output, open-weights |
| moonshotai/kimi-k2.7-code-highspeed | chat | 262.1K | $1.90/1M | $8.00/1M | moonshotai | reasoning, tool-use, vision, file-input, implicit-caching, video-input, structured-output, open-weights |
| moonshotai/kimi-k3 | chat | 1.0M | $1.18/1M | $9.00/1M | moonshotai, fireworks, baseten, morph, nebius, togetherai, digitalocean, modal, wafer, alibaba, deepinfra, parasail, inference-net, bedrock | reasoning, tool-use, implicit-caching, file-input, vision, video-input, structured-output, open-weights |
| moonshotai/kimi-k3-fast | chat | 1M | $4.50/1M | $22.50/1M | fireworks, morph | reasoning, tool-use, implicit-caching, file-input, vision, structured-output, open-weights |
| moonshotai/kimi-k3.1-pro | chat | 1.0M | $0.70/1M | $3.94/1M | moonshotai, togetherai, inference-net, nebius, morph, alibaba, baseten, modal, fireworks, parasail, runware, wafer, deepinfra, boundless, relace, digitalocean, pareto, particle | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| moonshotai/kimi-k3.1-pro-highspeed | chat | 1.0M | $4.00/1M | $20.00/1M | moonshotai, bedrock, alibaba, fireworks | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| morph/morph-v3-fast | chat | 81.9K | $0.80/1M | $1.20/1M | morph | structured-output |
| morph/morph-v3-large | chat | 81.9K | $0.90/1M | $1.90/1M | morph | structured-output |
| nace-ai/drex-max-v2 | decision | 262.1K | $0.04/1M | $0.00/1M | nace-ai | decision, vision |
| nvidia/nemotron-3-super-120b-a12b | chat | 256K | $0.15/1M | $0.65/1M | bedrock | reasoning, tool-use, structured-output, open-weights |
| nvidia/nemotron-3-ultra-550b-a55b | chat | 1M | $0.50/1M | $2.20/1M | deepinfra, baseten, fireworks | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| nvidia/nemotron-3.5-lightning | chat | 262.1K | $0.06/1M | $0.16/1M | deepinfra | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| nvidia/nemotron-3.5-lightning-free | chat | 1M | Free | Free | nvidia | reasoning, tool-use, structured-output, implicit-caching, open-weights, free |
| nvidia/nemotron-3.5-super-vl | chat | 1.0M | $0.15/1M | $0.50/1M | baseten, togetherai, deepinfra | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| nvidia/nemotron-nano-12b-v2-vl | chat | 131.1K | $0.20/1M | $0.60/1M | bedrock | vision, reasoning, tool-use, open-weights |
| nvidia/nemotron-nano-9b-v2 | chat | 131.1K | $0.06/1M | $0.23/1M | bedrock | reasoning, tool-use, open-weights |
| openai/gpt-4.1 | chat | 1.0M | $2.00/1M | $8.00/1M | azure, openai | file-input, implicit-caching, tool-use, vision, structured-output, web-search |
| openai/gpt-4.1-fast | chat | 1.0M | $3.50/1M | $14.00/1M | openai | file-input, tool-use, vision, implicit-caching, structured-output, web-search |
| openai/gpt-4.1-mini | chat | 1.0M | $0.40/1M | $1.60/1M | azure, openai | file-input, implicit-caching, tool-use, vision, structured-output, web-search |
| openai/gpt-4.1-mini-fast | chat | 1.0M | $0.70/1M | $2.80/1M | openai | file-input, tool-use, vision, implicit-caching, structured-output, web-search |
| openai/gpt-4.1-nano | chat | 1.0M | $0.10/1M | $0.40/1M | azure | file-input, implicit-caching, tool-use, vision, structured-output, web-search |
| openai/gpt-4o | chat | 128K | $2.50/1M | $10.00/1M | azure, openai | file-input, implicit-caching, tool-use, vision, structured-output, web-search |
| openai/gpt-4o-fast | chat | 128K | $4.25/1M | $17.00/1M | openai | file-input, tool-use, vision, implicit-caching, structured-output, web-search |
| openai/gpt-4o-mini | chat | 128K | $0.15/1M | $0.60/1M | azure, openai | file-input, implicit-caching, tool-use, vision, structured-output, web-search |
| openai/gpt-4o-mini-fast | chat | 128K | $0.25/1M | $1.00/1M | openai | file-input, tool-use, vision, implicit-caching, structured-output, web-search |
| openai/gpt-4o-mini-transcribe | transcription | 0 | $3/1M | $5/1M | openai | transcription |
| openai/gpt-4o-transcribe | transcription | 0 | $6/1M | $10/1M | openai | transcription |
| openai/gpt-5 | chat | 400K | $1.25/1M | $10.00/1M | azure | file-input, implicit-caching, reasoning, tool-use, vision, structured-output, web-search |
| openai/gpt-5-codex | chat | 400K | $1.25/1M | $10.00/1M | azure | file-input, implicit-caching, reasoning, tool-use, vision, structured-output, web-search |
| openai/gpt-5-mini | chat | 400K | $0.25/1M | $2.00/1M | azure | file-input, implicit-caching, reasoning, tool-use, vision, structured-output, web-search |
| openai/gpt-5-nano | chat | 400K | $0.05/1M | $0.40/1M | azure | file-input, implicit-caching, reasoning, tool-use, vision, structured-output, web-search |
| openai/gpt-5.1-codex | chat | 400K | $1.25/1M | $10.00/1M | azure | file-input, implicit-caching, reasoning, tool-use, vision, structured-output, web-search |
| openai/gpt-5.1-codex-max | chat | 400K | $1.25/1M | $10.00/1M | azure | file-input, implicit-caching, reasoning, tool-use, vision, structured-output, web-search |
| openai/gpt-5.1-codex-mini | chat | 400K | $0.25/1M | $2.00/1M | azure | file-input, implicit-caching, reasoning, tool-use, vision, structured-output, web-search |
| openai/gpt-5.1-thinking | chat | 400K | $1.25/1M | $10.00/1M | openai, azure | tool-use, implicit-caching, file-input, reasoning, vision, fast, structured-output, web-search |
| openai/gpt-5.1-thinking-fast | chat | 400K | $2.50/1M | $20.00/1M | openai | tool-use, implicit-caching, file-input, reasoning, vision, structured-output, web-search |
| openai/gpt-5.2 | chat | 400K | $1.75/1M | $14.00/1M | azure, openai | file-input, implicit-caching, reasoning, tool-use, vision, structured-output, web-search, websockets |
| openai/gpt-5.2-codex | chat | 400K | $1.75/1M | $14.00/1M | azure | file-input, implicit-caching, reasoning, tool-use, vision, structured-output, web-search |
| openai/gpt-5.2-fast | chat | 400K | $3.50/1M | $28.00/1M | openai | tool-use, vision, file-input, reasoning, implicit-caching, structured-output, web-search, websockets |
| openai/gpt-5.2-pro | chat | 400K | $21.00/1M | $168.00/1M | openai | tool-use, vision, reasoning, file-input, structured-output, web-search |
| openai/gpt-5.3-codex | chat | 400K | $1.75/1M | $14.00/1M | openai, azure | reasoning, tool-use, file-input, vision, implicit-caching, fast, structured-output, web-search, websockets |
| openai/gpt-5.3-codex-fast | chat | 400K | $3.50/1M | $28.00/1M | openai | reasoning, tool-use, file-input, vision, implicit-caching, structured-output, web-search, websockets |
| openai/gpt-5.4 | chat | 1.1M | $2.50/1M | $15.00/1M | openai, azure | reasoning, tool-use, vision, file-input, implicit-caching, fast, structured-output, web-search, websockets |
| openai/gpt-5.4-fast | chat | 1.1M | $5.00/1M | $30.00/1M | openai | reasoning, tool-use, vision, file-input, implicit-caching, structured-output, web-search, websockets |
| openai/gpt-5.4-mini | chat | 400K | $0.75/1M | $4.50/1M | openai, azure | reasoning, tool-use, vision, file-input, implicit-caching, fast, structured-output, web-search, websockets |
| openai/gpt-5.4-mini-fast | chat | 400K | $1.50/1M | $9.00/1M | openai | reasoning, tool-use, vision, file-input, implicit-caching, structured-output, web-search, websockets |
| openai/gpt-5.4-nano | chat | 400K | $0.20/1M | $1.25/1M | openai, azure | reasoning, tool-use, implicit-caching, vision, file-input, structured-output, web-search, websockets |
| openai/gpt-5.4-pro | chat | 1.1M | $30.00/1M | $180.00/1M | openai, azure | reasoning, tool-use, vision, file-input, structured-output, web-search |
| openai/gpt-5.5 | chat | 1M | $5.00/1M | $30.00/1M | openai, azure, bedrock | file-input, implicit-caching, reasoning, tool-use, vision, fast, structured-output, web-search, websockets |
| openai/gpt-5.5-fast | chat | 1M | $12.50/1M | $75.00/1M | openai | file-input, implicit-caching, reasoning, tool-use, vision, structured-output, web-search, websockets |
| openai/gpt-5.5-pro | chat | 1M | $30.00/1M | $180.00/1M | openai | reasoning, tool-use, file-input, vision, structured-output, web-search, websockets |
| openai/gpt-5.6-luna | chat | 1.1M | $0.20/1M | $1.20/1M | openai, azure, bedrock | reasoning, file-input, tool-use, vision, implicit-caching, fast, explicit-caching, structured-output, web-search, websockets |
| openai/gpt-5.6-luna-fast | chat | 1.1M | $0.40/1M | $2.40/1M | openai | reasoning, file-input, tool-use, vision, implicit-caching, explicit-caching, structured-output, web-search, websockets |
| openai/gpt-5.6-sol | chat | 1.1M | $5.00/1M | $30.00/1M | openai, azure, bedrock | reasoning, tool-use, implicit-caching, file-input, vision, fast, explicit-caching, structured-output, web-search, websockets |
| openai/gpt-5.6-sol-fast | chat | 1.1M | $10.00/1M | $60.00/1M | openai | reasoning, tool-use, implicit-caching, file-input, vision, explicit-caching, structured-output, web-search, websockets |
| openai/gpt-5.6-terra | chat | 1.1M | $2.00/1M | $12.00/1M | openai, azure, bedrock | reasoning, file-input, tool-use, vision, implicit-caching, fast, explicit-caching, structured-output, web-search, websockets |
| openai/gpt-5.6-terra-fast | chat | 1.1M | $4.00/1M | $24.00/1M | openai | reasoning, file-input, tool-use, vision, implicit-caching, explicit-caching, structured-output, web-search, websockets |
| openai/gpt-6-astra | chat | 1.1M | $10.00/1M | $50.00/1M | openai, azure, bedrock | fast, file-input, implicit-caching, reasoning, tool-use, vision, explicit-caching, structured-output, web-search, websockets |
| openai/gpt-6-astra-fast | chat | 1.1M | $20.00/1M | $100.00/1M | openai | file-input, implicit-caching, reasoning, tool-use, vision, explicit-caching, structured-output, web-search, websockets |
| openai/gpt-6-luna | chat | 1.1M | $0.10/1M | $0.50/1M | openai, azure, bedrock | explicit-caching, fast, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-6-luna-decisions | decision | 1.1M | $0.10/1M | $0.00/1M | openai | decision |
| openai/gpt-6-luna-fast | chat | 1.1M | $0.20/1M | $1.00/1M | openai | explicit-caching, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-6-sol | chat | 1.1M | $2.00/1M | $10.00/1M | openai, azure, bedrock | explicit-caching, fast, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-6-sol-fast | chat | 1.1M | $4.00/1M | $20.00/1M | openai | explicit-caching, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-6.1-sol | chat | 1.1M | $2.00/1M | $10.00/1M | openai, bedrock, azure | explicit-caching, fast, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-6.1-sol-fast | chat | 1.1M | $4.00/1M | $20.00/1M | openai | explicit-caching, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-6.1-terra | chat | 1.1M | $1.00/1M | $5.00/1M | openai, azure, bedrock | explicit-caching, fast, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-6.1-terra-fast | chat | 1.1M | $2.00/1M | $10.00/1M | openai | explicit-caching, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-6.2-astra | chat | 1.1M | $8.00/1M | $40.00/1M | openai, bedrock, azure | explicit-caching, fast, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-6.2-astra-fast | chat | 1.1M | $16.00/1M | $80.00/1M | openai | explicit-caching, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-6.2-sol | chat | 1.1M | $2.00/1M | $10.00/1M | openai, bedrock, azure | explicit-caching, fast, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-6.2-sol-fast | chat | 1.1M | $4.00/1M | $20.00/1M | openai | explicit-caching, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-6.3-astra | chat | 1.1M | $8.00/1M | $40.00/1M | openai, bedrock, azure | explicit-caching, fast, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-6.3-astra-fast | chat | 1.1M | $16.00/1M | $80.00/1M | openai | explicit-caching, file-input, implicit-caching, reasoning, structured-output, tool-use, vision, web-search |
| openai/gpt-image-2 | image | 0 | $5.00/1M | $30.00/1M | openai | image-generation, implicit-caching |
| openai/gpt-image-2.5-flare | image | 0 | $5.00/1M | $30.00/1M | openai | image-generation, implicit-caching |
| openai/gpt-image-2.5-sunburst | image | 0 | $5.00/1M | $30.00/1M | openai | image-generation, implicit-caching |
| openai/gpt-image-2.6-flare | image | 0 | $5.00/1M | $30.00/1M | openai | image-generation, implicit-caching |
| openai/gpt-image-2.6-sunburst | image | 0 | $5.00/1M | $30.00/1M | openai | image-generation, implicit-caching |
| openai/gpt-live-1 | realtime | 0 | $0.00/1M | $0.00/1M | openai | audio-input |
| openai/gpt-live-1.1 | realtime | 0 | $0.00/1M | $0.00/1M | openai | audio-input |
| openai/gpt-live-1.2 | realtime | 0 | $0.00/1M | $0.00/1M | openai | audio-input |
| openai/gpt-live-transcribe | transcription | 0 | $1.02/hr | — | openai | websockets |
| openai/gpt-oss-120b | chat | 131.1K | $0.35/1M | $0.75/1M | baseten, bedrock, groq, parasail, nebius, cerebras | reasoning, tool-use, structured-output, open-weights |
| openai/gpt-oss-20b | chat | 131.1K | $0.07/1M | $0.30/1M | bedrock, groq, deepinfra, parasail | reasoning, tool-use, structured-output, open-weights |
| openai/gpt-oss-safeguard-120b | chat | 128K | $0.15/1M | $0.60/1M | bedrock | reasoning, tool-use, structured-output, open-weights |
| openai/gpt-oss-safeguard-20b | chat | 131.1K | $0.17/1M | $0.36/1M | groq, bedrock | implicit-caching, reasoning, tool-use, structured-output, open-weights |
| openai/gpt-realtime-1.5 | realtime | 0 | $4.00/1M | $16.00/1M | openai | realtime |
| openai/gpt-realtime-2 | realtime | 0 | $4.00/1M | $24.00/1M | openai | websockets |
| openai/gpt-realtime-2.1 | realtime | 128K | $4.00/1M | $24.00/1M | openai | realtime |
| openai/gpt-realtime-mini | realtime | 0 | $0.60/1M | $2.40/1M | openai | realtime |
| openai/gpt-realtime-whisper | transcription | 0 | $1.02/hr | — | openai | websockets |
| openai/gpt-transcribe | transcription | 0 | $0.27/hr | — | openai | websockets |
| openai/o3-mini | chat | 200K | $1.10/1M | $4.40/1M | azure | implicit-caching, reasoning, tool-use, structured-output, web-search |
| openai/text-embedding-3-large | embedding | 0 | $0.13/1M | $0.00/1M | azure, openai |  |
| openai/text-embedding-3-small | embedding | 0 | $0.02/1M | $0.00/1M | azure, openai |  |
| openai/text-embedding-ada-002 | embedding | 0 | $0.10/1M | $0.00/1M | azure, openai |  |
| openai/tts-1 | speech | 0 | $15.00/1M | $0.00/1M | openai | speech |
| openai/tts-1-hd | speech | 0 | $30.00/1M | $0.00/1M | openai | speech |
| openai/whisper-1 | transcription | 0 | $0.36/hr | — | openai | translation, transcription, open-weights |
| paperinstruments/ultramarine-1-flash | chat | 1.0M | $0.15/1M | $0.50/1M | fireworks | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| parallel/parallel-decisions-fast | decision | 32K | $0.00/1M | $0.00/1M | parallel | decision |
| parallel/search | tool | 0 | $0.00/1M | $0.00/1M | parallel | tool, web-search |
| particle/particle-1 | chat | 1.0M | $0.07/1M | $0.50/1M | particle | implicit-caching, reasoning, tool-use, vision |
| perplexity/pplx-decider-flash-v1.2 | decision | 262.1K | $0.01/1M | $0.00/1M | perplexity | decision, vision |
| perplexity/pplx-decider-flash-v1.3 | decision | 262.1K | $0.01/1M | $0.00/1M | perplexity | decision, vision, open-weights |
| perplexity/pplx-decider-v1.2 | decision | 262.1K | $0.02/1M | $0.00/1M | perplexity | decision, vision |
| perplexity/pplx-decider-v1.3 | decision | 262.1K | $0.02/1M | $0.00/1M | perplexity | decision, vision, open-weights |
| perplexity/pplx-embed-v1-0.6b | embedding | 32K | $0.004/1M | $0.00/1M | perplexity | open-weights |
| perplexity/pplx-embed-v1-4b | embedding | 32K | $0.03/1M | $0.00/1M | perplexity | open-weights |
| perplexity/search | tool | 0 | $0.00/1M | $0.00/1M | perplexity | tool, web-search |
| perplexity/sonar | chat | 127K | $0.25/1M | $2.50/1M | perplexity | vision, structured-output, reasoning, web-search |
| quiverai/arrow-2 | chat | 131.1K | $4.00/1M | $20.00/1M | quiverai | tool-use, reasoning, vision, image-generation, implicit-caching |
| quiverai/arrow-2-telos | chat | 131.1K | $6.00/1M | $30.00/1M | quiverai | tool-use, reasoning, vision, image-generation, implicit-caching |
| quiverai/arrow-2.5 | chat | 131.1K | $4.00/1M | $20.00/1M | quiverai | tool-use, vision, implicit-caching, reasoning |
| quiverai/arrow-2.5-telos | chat | 131.1K | $6.00/1M | $30.00/1M | quiverai | tool-use, vision, reasoning, implicit-caching |
| recraft/recraft-v2 | image | 0 | $0.00/1M | $0.00/1M | recraft | image-generation |
| recraft/recraft-v3 | image | 0 | $0.00/1M | $0.00/1M | recraft | image-generation |
| recraft/recraft-v4 | image | 0 | $0.00/1M | $0.00/1M | recraft | image-generation |
| recraft/recraft-v4-pro | image | 0 | $0.00/1M | $0.00/1M | recraft | image-generation |
| recraft/recraft-v4.1 | image | 0 | $0.00/1M | $0.00/1M | recraft | image-generation |
| recraft/recraft-v4.1-flash | image | 0 | $0.00/1M | $0.00/1M | recraft | image-generation |
| recraft/recraft-v4.1-flash-v2 | image | 0 | $0.00/1M | $0.00/1M | recraft | image-generation |
| recraft/recraft-v4.1-pro | image | 0 | $0.00/1M | $0.00/1M | recraft | image-generation |
| recraft/recraft-v4.1-utility | image | 0 | $0.00/1M | $0.00/1M | recraft | image-generation |
| recraft/recraft-v4.1-utility-pro | image | 0 | $0.00/1M | $0.00/1M | recraft | image-generation |
| recursive/flint-v1.1 | chat | 262.1K | Free | Free | recursive | reasoning, structured-output, tool-use, open-weights, free |
| reflection/beam | chat | 1.0M | $0.13/1M | $0.40/1M | reflection, baseten, nebius | implicit-caching, reasoning, structured-output, tool-use, open-weights |
| reflection/beam-contributor | chat | 1.0M | Free | Free | reflection | implicit-caching, reasoning, structured-output, tool-use, open-weights, free |
| sakana/fugu-max | chat | 1M | $2.00/1M | $6.00/1M | sakana | reasoning, tool-use, vision, implicit-caching, structured-output |
| sakana/fugu-ultra | chat | 1M | $5.00/1M | $30.00/1M | sakana | vision, tool-use, reasoning, structured-output |
| sakana/fugu-ultra-v2 | chat | 1M | $5.00/1M | $30.00/1M | sakana | reasoning, tool-use, vision, implicit-caching, structured-output |
| sakana/namazu | chat | 256K | $1.90/1M | $6.00/1M | sakana | vision, file-input, implicit-caching, reasoning, structured-output, tool-use, web-search |
| scaledown/extract-1 | extraction | 1M | $0.05/1M | $0.00/1M | scaledown | file-input, vision |
| scaledown/scaledown-classify-1 | decision | 0 | $0.05/1M | $0.00/1M | scaledown | decision, file-input, vision |
| scaledown/scaledown-summarize-1 | chat | 1M | $0.05/1M | $0.00/1M | scaledown |  |
| scaledown/toolcall | chat | 1M | Free | Free | scaledown | tool-use, free |
| spacexai/grok-4.20-multi-agent | chat | 2M | $1.25/1M | $2.50/1M | xai | reasoning, tool-use, implicit-caching, vision, file-input, structured-output, web-search |
| spacexai/grok-4.20-multi-agent-beta | chat | 2M | $1.25/1M | $2.50/1M | xai | reasoning, tool-use, implicit-caching, vision, file-input, structured-output, web-search |
| spacexai/grok-4.20-non-reasoning | chat | 2M | $1.25/1M | $2.50/1M | xai, vertex | tool-use, implicit-caching, vision, file-input, structured-output, web-search |
| spacexai/grok-4.20-non-reasoning-beta | chat | 2M | $1.25/1M | $2.50/1M | xai | tool-use, implicit-caching, vision, file-input, structured-output, web-search |
| spacexai/grok-4.20-reasoning | chat | 2M | $1.25/1M | $2.50/1M | xai, vertex | reasoning, vision, tool-use, file-input, implicit-caching, structured-output, web-search |
| spacexai/grok-4.20-reasoning-beta | chat | 2M | $1.25/1M | $2.50/1M | xai | reasoning, tool-use, vision, file-input, implicit-caching, structured-output, web-search |
| spacexai/grok-4.3 | chat | 1M | $1.25/1M | $2.50/1M | xai, vertex | reasoning, tool-use, implicit-caching, file-input, vision, structured-output, web-search |
| spacexai/grok-4.5 | chat | 500K | $2.00/1M | $6.00/1M | xai | reasoning, tool-use, implicit-caching, file-input, vision, structured-output, web-search |
| spacexai/grok-4.6 | chat | 500K | $2.00/1M | $6.00/1M | xai, bedrock | reasoning, tool-use, implicit-caching, vision, structured-output, web-search |
| spacexai/grok-4.7 | chat | 524.3K | $2.00/1M | $6.00/1M | xai, vertex, bedrock | reasoning, tool-use, implicit-caching, vision, structured-output, web-search |
| spacexai/grok-imagine-image | image | 0 | $0.00/1M | $0.00/1M | xai | image-generation |
| spacexai/grok-imagine-image-2.0 | image | 0 | $0.00/1M | $0.00/1M | xai | image-generation |
| spacexai/grok-imagine-video | video | 0 | $0.00/1M | $0.00/1M | xai | image-to-video, text-to-video, video-editing, audio-generation |
| spacexai/grok-imagine-video-1.5 | video | 0 | $0.00/1M | $0.00/1M | xai | image-to-video, reference-to-video, text-to-video |
| spacexai/grok-imagine-video-1.5-lite | video | 0 | $0.00/1M | $0.00/1M | xai | image-to-video, text-to-video |
| spacexai/grok-stt | transcription | 0 | $0.20/hr | — | xai | websockets |
| spacexai/grok-tts | speech | 0 | $15.00/1M | $0.00/1M | xai | speech |
| spacexai/grok-voice-3.0 | realtime | 0 | $0.00/1M | $0.00/1M | xai | audio-input, reasoning, tool-use, websockets |
| stealth/glyph-cluster | chat | 256K | Free | Free | stealth | reasoning, tool-use, implicit-caching, free |
| stepfun/step-3.7-flash | chat | 256K | $0.20/1M | $1.15/1M | stepfun | implicit-caching, reasoning, tool-use, vision, structured-output, open-weights |
| stepfun/step-5 | chat | 1M | $1.00/1M | $2.70/1M | stepfun | implicit-caching, reasoning, structured-output, tool-use, video-input, vision |
| stepfun/step-5-preview | chat | 1M | $1.00/1M | $2.70/1M | stepfun, tencent | implicit-caching, vision, structured-output, open-weights |
| subquadratic/subq-savant-1.4 | chat | 4.2M | $0.05/1M | $0.25/1M | subquadratic | file-input, implicit-caching, reasoning, structured-output, tool-use, vision |
| subquadratic/subq-savant-1.5 | chat | 4.2M | $0.05/1M | $0.25/1M | subquadratic | implicit-caching, reasoning, structured-output, tool-use, vision |
| subquadratic/subq-snap-1.3 | decision | 393.2K | $0.02/1M | $0.00/1M | subquadratic | decision, vision |
| tako/search | tool | 0 | $0.00/1M | $0.00/1M | tako | tool, web-search |
| tencent/hy-mt2-lite | chat | 8K | $0.04/1M | $0.18/1M | tencent | open-weights |
| tencent/hy-mt2-plus | chat | 8K | $0.07/1M | $0.29/1M | tencent | structured-output, open-weights |
| tencent/hy-mt2-pro | chat | 8K | $0.07/1M | $0.29/1M | tencent | structured-output, open-weights |
| tencent/hy3 | chat | 262.1K | $0.13/1M | $0.53/1M | novita, tencent | reasoning, tool-use, implicit-caching, open-weights |
| tencent/hy4 | chat | 1.0M | $0.42/1M | $1.25/1M | tencent, togetherai, deepinfra | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| tencent/hy4-flash | chat | 262.1K | $0.07/1M | $0.28/1M | fireworks | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| tencent/hy4-preview | chat | 1.0M | $0.83/1M | $2.50/1M | tencent | reasoning, tool-use, implicit-caching, open-weights |
| tencent/hy4.1-flash | chat | 1.0M | $0.07/1M | $0.28/1M | tencent | implicit-caching, reasoning, structured-output, tool-use, video-input, vision, open-weights |
| thinkingmachines/inkling-2-mini | chat | 1.0M | $0.03/1M | $0.14/1M | deepinfra, fireworks, boundless | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| thinkingmachines/inkling-2-small | chat | 1.0M | $0.30/1M | $1.00/1M | togetherai, modal, nebius, deepinfra, fireworks | implicit-caching, reasoning, structured-output, tool-use, vision, open-weights |
| thinkingmachines/inkling-small | chat | 1M | $0.30/1M | $1.20/1M | deepinfra, thinkingmachines | reasoning, tool-use, vision, file-input, implicit-caching, structured-output, open-weights |
| topaz/proteus | video | 0 | $0.00/1M | $0.00/1M | topaz | video-editing |
| topaz/starlight-precise-2.6 | video | 0 | $0.00/1M | $0.00/1M | topaz | video-editing |
| topaz/wonder-3.5 | image | 0 | $0.00/1M | $0.00/1M | topaz | image-editing |
| typesafe-ai/jev | decision | 32K | $0.04/1M | $0.00/1M | typesafe-ai | decision |
| typesafe-ai/jev-1.13.0 | decision | 32K | $0.04/1M | $0.00/1M | typesafe-ai, digitalocean | decision, vision |
| typesafe-ai/jev-1.14.0 | decision | 32K | $0.04/1M | $0.00/1M | typesafe-ai | decision, vision |
| typesafe-ai/jev-1.16.0 | decision | 32K | $0.02/1M | $0.00/1M | typesafe-ai | decision, vision |
| upstage/solar-mini-4.5 | chat | 524.3K | $0.03/1M | $0.12/1M | upstage | implicit-caching, reasoning, structured-output, tool-use |
| upstage/solar-pro-4 | chat | 524.3K | $0.15/1M | $0.60/1M | upstage | implicit-caching, reasoning, tool-use |
| voyage/rerank-2.5 | reranking | 32K | $0.05/1M | $0.00/1M | voyage | reranking |
| voyage/rerank-2.5-lite | reranking | 32K | $0.02/1M | $0.00/1M | voyage | reranking |
| voyage/rerank-3 | reranking | 32K | $0.05/1M | $0.00/1M | voyage | reranking |
| voyage/rerank-3-lite | reranking | 32K | $0.02/1M | $0.00/1M | voyage | reranking |
| voyage/voyage-3-large | embedding | 0 | $0.18/1M | $0.00/1M | voyage |  |
| voyage/voyage-3.5 | embedding | 0 | $0.06/1M | $0.00/1M | voyage |  |
| voyage/voyage-3.5-lite | embedding | 0 | $0.02/1M | $0.00/1M | voyage |  |
| voyage/voyage-4 | embedding | 32K | $0.06/1M | $0.00/1M | voyage |  |
| voyage/voyage-4-large | embedding | 32K | $0.12/1M | $0.00/1M | voyage |  |
| voyage/voyage-4-lite | embedding | 32K | $0.02/1M | $0.00/1M | voyage |  |
| voyage/voyage-code-2 | embedding | 0 | $0.12/1M | $0.00/1M | voyage |  |
| voyage/voyage-code-3 | embedding | 0 | $0.18/1M | $0.00/1M | voyage |  |
| voyage/voyage-finance-2 | embedding | 0 | $0.12/1M | $0.00/1M | voyage |  |
| voyage/voyage-law-2 | embedding | 0 | $0.12/1M | $0.00/1M | voyage |  |
| xiaomi/mimo-v2.6-flash | chat | 1.0M | $0.11/1M | $0.22/1M | xiaomi, deepinfra, novita, boundless, tencent | audio-input, implicit-caching, reasoning, structured-output, tool-use, video-input, vision, open-weights |
| xiaomi/mimo-v2.6-pro | chat | 1.0M | $0.39/1M | $0.78/1M | xiaomi, deepinfra, novita, tencent | audio-input, implicit-caching, reasoning, structured-output, tool-use, video-input, vision, open-weights |
| xiaomi/mimo-v2.6-pro-ultraspeed | chat | 1.0M | $4.35/1M | $8.70/1M | xiaomi | audio-input, implicit-caching, reasoning, structured-output, tool-use, video-input, vision, open-weights |
| zai/glm-4.5 | chat | 128K | $0.60/1M | $2.20/1M | zai | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| zai/glm-4.5-air | chat | 128K | $0.20/1M | $1.10/1M | zai | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| zai/glm-4.5v | chat | 66K | $0.60/1M | $1.80/1M | zai | implicit-caching, reasoning, tool-use, vision, structured-output, open-weights |
| zai/glm-4.6 | chat | 204.8K | $0.60/1M | $2.20/1M | zai, deepinfra, novita | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| zai/glm-4.7 | chat | 204.8K | $0.40/1M | $1.75/1M | zai, novita, deepinfra, bedrock | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| zai/glm-4.7-flash | chat | 200K | $0.07/1M | $0.40/1M | zai, bedrock | implicit-caching, reasoning, tool-use, structured-output, open-weights |
| zai/glm-4.7-flashx | chat | 200K | $0.06/1M | $0.40/1M | zai | reasoning, tool-use, implicit-caching, open-weights |
| zai/glm-5 | chat | 202.8K | $1.00/1M | $3.20/1M | zai, bedrock, novita | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| zai/glm-5-turbo | chat | 202.8K | $1.20/1M | $4.00/1M | zai | reasoning, tool-use, implicit-caching |
| zai/glm-5.1 | chat | 204.8K | $1.38/1M | $4.40/1M | zai, novita | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| zai/glm-5.2 | chat | 1.0M | $0.56/1M | $1.80/1M | zai, baseten, wafer, deepinfra, parasail, togetherai, streamlake, novita, alibaba, digitalocean, nebius, friendli, runware, tencent | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| zai/glm-5.2-fast | chat | 1M | $2.10/1M | $6.60/1M | baseten, alibaba | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| zai/glm-5.3 | chat | 1.0M | $0.07/1M | $1.32/1M | zai, deepinfra, friendli, baseten, fireworks, modal, parasail, togetherai, digitalocean, morph, novita, wafer, runware, streamlake, crusoe, alibaba, inference-net, relace, bedrock, tencent, sail-research, telnyx, mistral, piris, scx-ai | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| zai/glm-5.3-fast | chat | 1.0M | $2.10/1M | $6.60/1M | baseten, alibaba | reasoning, tool-use, implicit-caching, structured-output, open-weights |
| zai/glm-5.3-flash | chat | 1.0M | $0.06/1M | $0.22/1M | zai, baseten, novita, deepinfra, wafer, modal, togetherai, morph, parasail, friendli, digitalocean, fireworks, runware, particle, streamlake, boundless, inference-net, tencent, pareto, sail-research, telnyx, nebius, mistral, piris | reasoning, tool-use, implicit-caching, vision, structured-output, open-weights |
| zai/glm-5.3-flashx | chat | 1M | $0.37/1M | $1.25/1M | zai | reasoning, tool-use, implicit-caching, vision, structured-output, open-weights |
| zai/glm-5.3-flashx-legal | chat | 1M | $0.37/1M | $1.25/1M | zai | implicit-caching, reasoning, structured-output, tool-use, vision |
| zai/glm-5.4 | chat | 1.0M | $1.40/1M | $4.40/1M | zai, baseten, modal, friendli, scx-ai, mistral, bedrock, nebius | implicit-caching, reasoning, structured-output, tool-use, vision |
| zai/glm-5v-turbo | chat | 200K | $1.20/1M | $4.00/1M | zai | reasoning, tool-use, implicit-caching, vision, file-input, structured-output |

---

## Detailed Model Information

### alibaba/happywan

HappyWan is Alibaba's all-in-one reference video generation model. It supports text-to-video, first/last-frame image-to-video, reference-to-video from image, video, and audio references, video editing, and video extension, with 480P, 720P, and 1080P output, optional synchronized audio, and clips of 2 to 45 seconds.

- **Video cost:** $0.05/1M
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/happywan>

### alibaba/happywan-prime

HappyWan Prime is the fast version of Alibaba's HappyWan all-in-one reference video generation model, completing tasks faster with the same capabilities: text-to-video, first/last-frame image-to-video, reference-to-video from image, video, and audio references, video editing, and video extension, with 480P, 720P, and 1080P output, optional synchronized audio, and clips of 2 to 45 seconds.

- **Video cost:** $0.07/1M
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/happywan-prime>

### alibaba/qwen-3-14b

Qwen3 is the latest generation of large language models in Qwen series, offering a comprehensive suite of dense and mixture-of-experts (MoE) models. Built upon extensive training, Qwen3 delivers groundbreaking advancements in reasoning, instruction-following, agent capabilities, and multilingual support

- **Max output tokens:** 16.4K
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen-3-14b>

### alibaba/qwen-3-30b

Qwen3 is the latest generation of large language models in Qwen series, offering a comprehensive suite of dense and mixture-of-experts (MoE) models. Built upon extensive training, Qwen3 delivers groundbreaking advancements in reasoning, instruction-following, agent capabilities, and multilingual support

- **Max output tokens:** 16.4K
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen-3-30b>

### alibaba/qwen-3-32b

Qwen3-32B is a world-class model with comparable quality to DeepSeek R1 while outperforming GPT-4.1 and Claude Sonnet 3.7. It excels in code-gen, tool-calling, and advanced reasoning, making it an exceptional model for a wide range of production use cases.

- **Max output tokens:** 16.4K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen-3-32b>

### alibaba/qwen3-coder-30b-a3b

Efficient coding specialist balancing performance with cost-effectiveness for daily development tasks while maintaining strong tool integration capabilities.

- **Max output tokens:** 8.2K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3-coder-30b-a3b>

### alibaba/qwen3-coder-next

Qwen3-Coder-Next is an open-weight language model built specifically for coding, with strong performance on large-scale software engineering and agentic coding benchmarks. It uses a hybrid Mixture-of-Experts architecture to offer high capability at relatively modest active parameter counts, improving efficiency for real-world deployments. The model is trained on diverse code and natural language data so it can handle tasks like code generation, refactoring, debugging, repository-level reasoning, and technical explanation across multiple programming languages. It is also optimized for tool use and function calling, making it suitable as the core of coding agents that interact with shells, editors, issue trackers, and other developer tools.

- **Max output tokens:** 256K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3-coder-next>

### alibaba/qwen3-embedding-0.6b

The Qwen3 Embedding model series is the latest proprietary model of the Qwen family, specifically designed for text embedding and ranking tasks. Building upon the dense foundational models of the Qwen3 series, it provides a comprehensive range of text embeddings and reranking models in various sizes (0.6B, 4B, and 8B).

- **Max output tokens:** 32.8K
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3-embedding-0.6b>

### alibaba/qwen3-embedding-4b

The Qwen3 Embedding model series is the latest proprietary model of the Qwen family, specifically designed for text embedding and ranking tasks. Building upon the dense foundational models of the Qwen3 series, it provides a comprehensive range of text embeddings and reranking models in various sizes (0.6B, 4B, and 8B).

- **Max output tokens:** 32.8K
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3-embedding-4b>

### alibaba/qwen3-embedding-8b

The Qwen3 Embedding model series is the latest proprietary model of the Qwen family, specifically designed for text embedding and ranking tasks. Building upon the dense foundational models of the Qwen3 series, it provides a comprehensive range of text embeddings and reranking models in various sizes (0.6B, 4B, and 8B).

- **Max output tokens:** 41K
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3-embedding-8b>

### alibaba/qwen3-next-80b-a3b-instruct

A new generation of open-source, non-thinking mode model powered by Qwen3. This version demonstrates superior Chinese text understanding, augmented logical reasoning, and enhanced capabilities in text generation tasks over the previous iteration (Qwen3-235B-A22B-Instruct-2507).

- **Max output tokens:** 32.8K
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3-next-80b-a3b-instruct>

### alibaba/qwen3-vl-235b-a22b-instruct



- **Max output tokens:** 262.1K
- **Cached input cost:** $0.11/1M
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3-vl-235b-a22b-instruct>

### alibaba/qwen3-vl-instruct

The Qwen3 series VL models has been comprehensively upgraded in areas such as visual coding and spatial perception. Its visual perception and recognition capabilities have significantly improved, supporting the understanding of ultra-long videos, and its OCR functionality has undergone a major enhancement.

- **Max output tokens:** 262.1K
- **Cached input cost:** $0.11/1M
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3-vl-instruct>

### alibaba/qwen3.5-flash

The Qwen3.5 native vision-language Flash models are built on a hybrid architecture that integrates a linear attention mechanism with a sparse mixture-of-experts model, achieving higher inference efficiency. Compared to the 3 series, these models deliver a leap forward in performance for both pure text and multimodal tasks, offering fast response times while balancing inference speed and overall performance.

- **Max output tokens:** 64K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.5-flash>

### alibaba/qwen3.5-plus

The Qwen3.5 native vision-language series Plus models are built on a hybrid architecture that integrates linear attention mechanisms with sparse mixture-of-experts models, achieving higher inference efficiency. In a variety of task evaluations, the 3.5 series consistently demonstrates performance on par with state-of-the-art leading models. Compared to the 3 series, these models show a leap forward in both pure-text and multimodal capabilities.

- **Max output tokens:** 64K
- **Cached input cost:** $0.04/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.5-plus>

### alibaba/qwen3.6-27b

The Qwen3.6 35B-A3B native vision-language model is built on a hybrid architecture that integrates linear attention mechanisms with a sparse mixture-of-experts framework, achieving higher inference efficiency. Compared with the 3.5-35B-A3B, this model demonstrates significantly improved agentic coding capabilities, mathematical and code reasoning abilities, spatial intelligence, as well as object localization and object detection performance.

- **Max output tokens:** 256K
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.6-27b>

### alibaba/qwen3.6-35b-a3b

Qwen 3.6 35B A3B is a mixture-of-experts model with 35 billion total parameters and 3 billion active parameters, built for coding, reasoning, and tool-based workflows.

- **Max output tokens:** 65.5K
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.6-35b-a3b>

### alibaba/qwen3.6-plus

The Qwen3.6 native vision-language Plus series models demonstrate exceptional performance on par with the current state-of-the-art models, with a significant improvement in overall results compared to the 3.5 series. The models have been markedly enhanced in code-related capabilities such as agentic coding, front-end programming, and Vibe coding, as well as in multi-modal general object recognition, OCR, and object localization.

- **Max output tokens:** 64K
- **Cached input cost:** $0.05/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.6-plus>

### alibaba/qwen3.7-flash

The Qwen3.7 native vision-language Flash model series delivers a comprehensive upgrade over 3.6-Flash in multimodal understanding and agent execution. This model particularly excels in enhanced multimodal foundations with stronger universal object recognition, further improved real-world perception and spatial intelligence, significantly upgraded multimodal agent capabilities for Search Agent and CI Agent scenarios with more stable end-to-end task execution, as well as optimized multimodal coding for a smoother vibe coding experience.

- **Max output tokens:** 64K
- **Cached input cost:** $0.006/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.7-flash>

### alibaba/qwen3.7-max

Qwen3.7 is a next‑generation flagship model designed for the agent‑centric era, with its core strengths lying in the breadth and depth of its agent‑level capabilities: it excels at programming, office and productivity tasks, and long‑term autonomous execution.

- **Max output tokens:** 64K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.7-max>

### alibaba/qwen3.7-plus

Among the Qwen3.7 series, the cost-effective Plus model builds on its robust text capabilities while delivering a comprehensive upgrade to its vision‑language abilities, all while preserving its full‑stack agent‑level intelligence for coding, tool use, and productivity workflows.

- **Max output tokens:** 64K
- **Cached input cost:** $0.08/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.7-plus>

### alibaba/qwen3.8-2.4t-a95b

Open-weights release of the Qwen3.8 flagship (2.4T MoE, ~95B active); thinking always on with reasoning_effort low/medium/xhigh. The hosted Qwen 3.8 Max (vision, non-thinking, 1M default context) is Alibaba-only.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.25/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.8-2.4t-a95b>

### alibaba/qwen3.8-27b

Alibaba's 27B dense multimodal model for agentic coding, tool use, research, and long-running workflows.

- **Max output tokens:** 262.1K
- **Cached input cost:** $0.04/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.8-27b>

### alibaba/qwen3.8-flash

Qwen3.8-Flash is Qwen’s fast, cost-efficient multimodal model, combining advanced reasoning and generation with a native 1M-token context window. Built for coding, agentic workflows, and visual understanding, it handles large codebases, long documents, charts, videos, and desktop applications.

- **Max output tokens:** 128K
- **Cached input cost:** $0.02/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.8-flash>

### alibaba/qwen3.8-max

Qwen 3.8 Max is a 2.4-trillion-parameter MoE model delivering a comprehensive leap in coding and professional work. Autonomously codes and delivers complete projects spanning 10+ days. Handles hundreds of specialized tasks across legal, financial, design, and other professional domains, producing production-grade results end-to-end in a single conversation. Native visual understanding runs through the full cycle of planning, execution, and verification, enabling deep semantic analysis of ultra-long documents and extended video content. In long-horizon tasks, plans autonomously, iterates through closed feedback loops, and continuously evolves.

- **Max output tokens:** 128K
- **Cached input cost:** $0.25/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.8-max>

### alibaba/qwen3.8-max-0902

Qwen3.8-Max-0902 is an upgraded snapshot of qwen3.8-max.

- **Max output tokens:** 128K
- **Cached input cost:** $0.25/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.8-max-0902>

### alibaba/qwen3.8-max-prime

Qwen 3.8 Max Prime is the high-speed edition of Qwen 3.8 Max, retaining its 2.4-trillion-parameter MoE architecture and full capabilities while delivering 1.5–2× higher output throughput. Built for coding, office automation, and long-running agent workflows, it supports autonomous multi-day development, professional knowledge work, and visual understanding with a 1M-token context window.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.8-max-prime>

### alibaba/qwen3.8-omni-flash

Qwen3.8-Omni-Flash is Alibaba’s native multimodal model for understanding text, images, audio, and video and generating text. Built on Qwen3.8-Flash-Next, it supports a 1M-token context window, reasoning, and tool calling for coding, knowledge work, and multimedia analysis.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.02/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen3.8-omni-flash>

### alibaba/qwen4-35b-a3b

Qwen 4 35B A3B is the first open-weight model in the Qwen 4 family: a natively multimodal mixture-of-experts model with 35 billion total and about 3 billion active parameters. It takes text, image, and video input with a 1M-token context window, and is built for agentic coding, professional knowledge work, long-document analysis, and high-volume serving.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.003/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen4-35b-a3b>

### alibaba/qwen4-max

Qwen 4 Max brings deeper knowledge, richer world understanding, and stronger coding and agentic capabilities. It is built for real-world tasks, from complex coding and knowledge work to front-end builds and professional software workflows.

- **Max output tokens:** 384K
- **Cached input cost:** $0.07/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/qwen4-max>

### alibaba/wan-v2.5-t2v-preview



- **Video cost:** $0.05/1M
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/wan-v2.5-t2v-preview>

### alibaba/wan-v2.6-i2v



- **Video cost:** $0.10/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/wan-v2.6-i2v>

### alibaba/wan-v2.6-i2v-flash



- **Video cost:** $0.05/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/wan-v2.6-i2v-flash>

### alibaba/wan-v2.6-r2v



- **Video cost:** $0.10/1M
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/wan-v2.6-r2v>

### alibaba/wan-v2.6-r2v-flash



- **Video cost:** $0.05/1M
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/wan-v2.6-r2v-flash>

### alibaba/wan-v2.6-t2v



- **Video cost:** $0.10/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/wan-v2.6-t2v>

### alibaba/wan-v2.7-r2v



- **Video cost:** $0.10/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/wan-v2.7-r2v>

### alibaba/wan-v2.7-t2v



- **Video cost:** $0.10/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/wan-v2.7-t2v>

### alibaba/wan-v3.0-video

All-in-one video generation model supporting text-to-video, image-to-video, first/last-frame, and omni-modal reference-based generation (image, video, and audio references) with synchronized audio, at up to 30 seconds per clip.

- **Video cost:** $0.05/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/wan-v3.0-video>

### alibaba/wan-v3.0-video-prime

Wan 3.0 Video Prime is Alibaba’s high-speed, all-in-one AI video generation model for creating polished clips from text, images, video, and audio references. It produces videos up to 30 seconds long with synchronized dialogue, music, and sound effects, while accelerated generation makes it ideal for rapid creative iteration and production workflows.

- **Video cost:** $0.07/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/alibaba/wan-v3.0-video-prime>

### amazon/ergo-1.0

Amazon Ergo 1.0 on Amazon Bedrock, served through Global cross-Region inference by default and US Geo cross-Region inference through the geo-us endpoint. It has a 1,048,576-token context window, up to 131,072 output tokens, adjustable reasoning effort (low through max), tool calling, structured outputs, and implicit and explicit prompt caching. Text input only.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Token Pass:** included
- **Details:** <https://vercel.com/ai-gateway/models/amazon/ergo-1.0>

### amazon/nova-2-lite

Nova 2 Lite is a fast, cost-effective reasoning model for everyday workloads that can process text, images, and videos to generate text.

- **Max output tokens:** 1M
- **Cached input cost:** $0.08/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/amazon/nova-2-lite>

### amazon/nova-lite

A very low cost multimodal model that is lightning fast for processing image, video, and text inputs.

- **Max output tokens:** 8.2K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/amazon/nova-lite>

### amazon/nova-micro

A text-only model that delivers the lowest latency responses at very low cost.

- **Max output tokens:** 8.2K
- **Cached input cost:** $0.0088/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/amazon/nova-micro>

### amazon/nova-pro

A highly capable multimodal model with the best combination of accuracy, speed, and cost for a wide range of tasks.

- **Max output tokens:** 8.2K
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/amazon/nova-pro>

### amazon/titan-embed-text-v2

Amazon Titan Text Embeddings V2 is a light weight, efficient multilingual embedding model supporting 1024, 512, and 256 dimensions.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/amazon/titan-embed-text-v2>

### anthropic/claude-fable-5

Claude Fable 5 is a Mythos-class model with robust safeguards. It can handle long-running, complex, and asynchronous tasks where previous models would have needed more frequent check-ins.

- **Max output tokens:** 128K
- **Cached input cost:** $1.00/1M
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-fable-5>

### anthropic/claude-fable-5.1

Claude Fable 5.1 improves on Fable 5 across long-running agentic coding, knowledge work, and research, following instructions precisely over sessions that run unattended for hours.

- **Max output tokens:** 128K
- **Cached input cost:** $0.25/1M
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-fable-5.1>

### anthropic/claude-fable-5.2

Claude Fable 5.2 supports agentic coding, knowledge work, and research with always-on adaptive thinking and adjustable reasoning effort from low through max.

- **Max output tokens:** 128K
- **Cached input cost:** $0.20/1M
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-fable-5.2>

### anthropic/claude-fable-5.2-fast

Claude Fable 5.2 supports agentic coding, knowledge work, and research with always-on adaptive thinking and adjustable reasoning effort from low through max.

- **Max output tokens:** 128K
- **Cached input cost:** $0.20/1M
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-fable-5.2-fast>

### anthropic/claude-haiku-4.5

Claude Haiku 4.5 matches Sonnet 4's performance on coding, computer use, and agent tasks at substantially lower cost and faster speeds. It delivers near-frontier performance and Claude’s unique character at a price point that works for scaled sub-agent deployments, free tier products, and intelligence-sensitive applications with budget constraints.

- **Max output tokens:** 64K
- **Cached input cost:** $0.10/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-haiku-4.5>

### anthropic/claude-haiku-5.5

Claude Haiku 5.5 brings adaptive reasoning to Anthropic’s low-cost Haiku family for everyday tasks, tool use, and scaled sub-agent deployments. It is the first Haiku with adjustable effort levels, letting developers balance reasoning depth and token usage for each task, with the option to turn thinking off for simpler requests.

- **Max output tokens:** 128K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-haiku-5.5>

### anthropic/claude-opus-4.5

Claude Opus 4.5 is Anthropic’s latest model in the Opus series, meant for demanding reasoning tasks and complex problem solving. This model has improvements in general intelligence and vision compared to previous iterations. In addition, it is suited for difficult coding tasks and agentic workflows, especially those with computer use and tool use, and can effectively handle context usage and external memory files.

- **Max output tokens:** 64K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-opus-4.5>

### anthropic/claude-opus-4.6

Opus 4.6 is the world’s best model for coding and professional work, built to power agents that take on whole categories of real-world work. It excels across the entire SDLC, breaking through on hard problems, identifying complex bugs, and demonstrating deeper codebase understanding. It also delivers a step-change in knowledge work, with near-production-ready documents, presentations, and spreadsheets on the first pass.

- **Max output tokens:** 128K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-opus-4.6>

### anthropic/claude-opus-4.7

Opus 4.7 builds on the coding and agentic strengths of Opus 4.6 with stronger performance on complex, multi-step tasks and more reliable agentic execution. It also brings improved performance on knowledge work, from drafting documents to building presentations and analyzing data.

- **Max output tokens:** 128K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-opus-4.7>

### anthropic/claude-opus-4.8

Opus 4.8 is a focused upgrade to Opus 4.7 and is Anthropic's best generally available model for coding, agentic tasks, and enterprise workflows. It builds on the strengths of previous Opus models with stronger performance on complex, multi-step coding tasks. Anthropic recommends using it on long-horizon coding and agentic tasks. It is also stronger on professional work, including document drafting, data analysis, and presentations.

- **Max output tokens:** 128K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-opus-4.8>

### anthropic/claude-opus-4.8-fast

Opus 4.8 is a focused upgrade to Opus 4.7 and is Anthropic's best generally available model for coding, agentic tasks, and enterprise workflows. It builds on the strengths of previous Opus models with stronger performance on complex, multi-step coding tasks. Anthropic recommends using it on long-horizon coding and agentic tasks. It is also stronger on professional work, including document drafting, data analysis, and presentations.

- **Max output tokens:** 128K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-opus-4.8-fast>

### anthropic/claude-opus-5

Claude Opus 5 is the latest model in Anthropic's Opus family and a step-change improvement over Opus 4.8. It delivers major gains over Opus 4.8 in agentic coding, professional knowledge work, and long-horizon reasoning, and it is stronger per token across effort levels.

- **Max output tokens:** 128K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-opus-5>

### anthropic/claude-opus-5-fast

Claude Opus 5 is the latest model in Anthropic's Opus family and a step-change improvement over Opus 4.8. It delivers major gains over Opus 4.8 in agentic coding, professional knowledge work, and long-horizon reasoning, and it is stronger per token across effort levels.

- **Max output tokens:** 128K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-opus-5-fast>

### anthropic/claude-opus-5.5

Claude Opus 5.5 is a step-change improvement over Opus 5 for agentic coding, long-running agentic tasks, knowledge work, communication, and vision. It is more token-efficient per completed task and reports progress, findings, and next steps in clear language.

- **Max output tokens:** 128K
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-opus-5.5>

### anthropic/claude-opus-5.5-fast

Claude Opus 5.5 is a step-change improvement over Opus 5 for agentic coding, long-running agentic tasks, knowledge work, communication, and vision. It is more token-efficient per completed task and reports progress, findings, and next steps in clear language.

- **Max output tokens:** 128K
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-opus-5.5-fast>

### anthropic/claude-opus-5.6

Claude Opus 5.6 is Anthropic's Opus model for agentic coding, long-running agentic tasks and knowledge work, with a 1M-token context window, adaptive thinking with adjustable effort, tool use, structured outputs, and image and PDF input.

- **Max output tokens:** 128K
- **Cached input cost:** $0.20/1M
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-opus-5.6>

### anthropic/claude-sonnet-4.5

Claude Sonnet 4.5 is the newest model in the Sonnet series, offering improvements and updates over Sonnet 4.

- **Max output tokens:** 64K
- **Cached input cost:** $0.30/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-sonnet-4.5>

### anthropic/claude-sonnet-4.6

Claude Sonnet 4.6 is the most capable Sonnet-class model yet, with frontier performance across coding, agents, and professional work. It excels at iterative development, complex codebase navigation, end-to-end project management with memory, polished document creation, and confident computer use for web QA and workflow automation.

- **Max output tokens:** 128K
- **Cached input cost:** $0.30/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-sonnet-4.6>

### anthropic/claude-sonnet-5

Sonnet 5 is an upgrade to Sonnet 4.6, with gains across agentic coding and professional work. It builds on the strengths of previous Sonnet models, bringing top-tier intelligence at Sonnet pricing for coding, agents, and everyday professional work at scale.

- **Max output tokens:** 128K
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-sonnet-5>

### anthropic/claude-sonnet-5.5

Claude Sonnet 5.5 is a step-change improvement over Sonnet 5 for well-scoped everyday work like building features, fixing bugs, and creating polished documents, slides, and spreadsheets. It also writes more clearly than Sonnet 5.

- **Max output tokens:** 128K
- **Cached input cost:** $0.10/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-sonnet-5.5>

### anthropic/claude-sonnet-5.6

Claude Sonnet 5.6 is Anthropic's Sonnet model for everyday coding and knowledge work, with a 1M-token context window, adaptive thinking with adjustable effort, tool use, structured outputs, and image and PDF input.

- **Max output tokens:** 128K
- **Cached input cost:** $0.10/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/anthropic/claude-sonnet-5.6>

### assemblyai/stt-3.7

AssemblyAI's flagship pre-recorded speech-to-text model. Transcribes audio in 32 languages and returns the transcript, its duration, and word-level timestamps.

- **Transcription duration cost:** $0.21/hr
- **Details:** <https://vercel.com/ai-gateway/models/assemblyai/stt-3.7>

### assemblyai/stt-3.7-realtime

AssemblyAI's streaming speech-to-text model for live captions, meeting notetakers, and agent assist. Streams partial and final transcripts over WebSocket with word-level timestamps, and is billed per second of session time.

- **Transcription WebSocket cost:** $0.30/hr
- **Details:** <https://vercel.com/ai-gateway/models/assemblyai/stt-3.7-realtime>

### assemblyai/stt-3.7-realtime-agent

AssemblyAI's most accurate streaming speech-to-text model for voice agents, with fast turn detection and context carried over from the agent's replies. Streams partial and final transcripts over WebSocket, and is billed per second of session time.

- **Transcription WebSocket cost:** $0.45/hr
- **Details:** <https://vercel.com/ai-gateway/models/assemblyai/stt-3.7-realtime-agent>

### assemblyai/tts-1

AssemblyAI's text-to-speech model. Generates speech in English, Spanish, German, Italian, Portuguese, and French from a library of more than 4,000 voices.

- **Details:** <https://vercel.com/ai-gateway/models/assemblyai/tts-1>

### assemblyai/tts-1.1

AssemblyAI's text-to-speech model for voice agents. Generates natural speech in 25 languages from a library of thousands of voices, and watermarks every clip it produces.

- **Details:** <https://vercel.com/ai-gateway/models/assemblyai/tts-1.1>

### assemblyai/universal-2

AssemblyAI's broad-coverage pre-recorded speech-to-text model for 99 languages, including those STT-3.7 does not cover. Returns the transcript, its duration, and word-level timestamps.

- **Transcription duration cost:** $0.15/hr
- **Details:** <https://vercel.com/ai-gateway/models/assemblyai/universal-2>

### assemblyai/universal-3.6-pro-realtime

AssemblyAI's previous flagship streaming speech-to-text model, with native code-switching across 32 languages. Streams partial and final transcripts over WebSocket, and is billed per second of session time.

- **Transcription WebSocket cost:** $0.45/hr
- **Details:** <https://vercel.com/ai-gateway/models/assemblyai/universal-3.6-pro-realtime>

### baseten/bison-1

Bison-1 is a 31B decision model from Baseten's Base Labs, post-trained from Gemma 4 31B for classification, routing, and scoring. It answers choice, yes/no, and ordered scoring questions about text and images with probabilities over predefined options rather than generated text, with a 131,072-token context window.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/baseten/bison-1>

### baseten/elephant-1

Elephant-1 is a 9B decision model from Baseten's Base Labs for classification, routing, and scoring. It evaluates structured context against choice, yes/no, and ordered scoring questions and returns answer probabilities and confidence in a single forward pass, without generating free-form text. Applications can use these probabilities to select answers or set confidence thresholds.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/baseten/elephant-1>

### baseten/groundhog-1

Groundhog-1 is a 26B mixture-of-experts decision model (about 4B active parameters) from Baseten's Base Labs, post-trained from Gemma 4 26B A4B for classification, routing, and scoring. It answers choice, yes/no, and ordered scoring questions about text and images with probabilities over predefined options rather than generated text, with a 131,072-token context window at low latency and cost.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/baseten/groundhog-1>

### baseten/joey-1

Joey-1 is a 2B decision model from Baseten's Base Labs for classification, routing, and scoring. It evaluates text context against choice, yes/no, and ordered scoring questions, returning answer probabilities and confidence in a single forward pass without generating free-form text.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/baseten/joey-1>

### baseten/mammoth-1

Mammoth-1 is a 27B decision model from Baseten's Base Labs, fine-tuned from Qwen3.5-27B for classification, routing, and scoring. It answers multiple-choice, yes/no, and ordered scoring questions with probabilities over predefined options rather than generated text. Shared-prefix caching reuses context across questions, while per-option probabilities support confidence thresholds and escalation decisions.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/baseten/mammoth-1>

### bfl/flux-2-flex

FLUX.2 is a completely new base model trained for visual intelligence, not just pixel generation, setting a new standard for both image generation and image editing. With FLUX.2 models you can expect the highest quality, higher resolutions (up to 4MP), and new capabilities like multi-ref images. FLUX.2 [flex] supports customizable image generation and editing with adjustable steps and guidance. It's better at typography and text rendering. It supports up to 10 reference images (up to 14 MP total input).
This provider gives the option to change the moderation level for inputs and outputs. The control is under safety tolerance and is by default 2 on a range from 0 (more strict) through 6 (more permissive).

- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-2-flex>

### bfl/flux-2-klein-4b

FLUX.2 [klein] is Black Forest Labs' fastest image model yet - it unifies image generation and editing in a single, compact model. Delivering state-of-the-art quality with end-to-end inference in less than a second. Enabling interactive workflows, real-time previews, and latency-critical applications.

- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-2-klein-4b>

### bfl/flux-2-klein-9b

FLUX.2 [klein] is Black Forest Labs' fastest image model yet - it unifies image generation and editing in a single, compact model. Delivering state-of-the-art quality with end-to-end inference in less than a second. Enabling interactive workflows, real-time previews, and latency-critical applications.

- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-2-klein-9b>

### bfl/flux-2-max

FLUX.2 [max] offers image generation and image editing with the highest quality available. It delivers state-of-the-art image generation and advanced image editing with exceptional realism, precision, and consistency. Built for professional use, FLUX.2 [max] produces production-ready outputs for marketing teams, creatives, filmmakers, and creators around the world.

- **Max output tokens:** 67.3K
- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-2-max>

### bfl/flux-2-pro

FLUX.2 is a completely new base model trained for visual intelligence, not just pixel generation, setting a new standard for both image generation and image editing. With FLUX.2 models you can expect the highest quality, higher resolutions (up to 4MP), and new capabilities like multi-ref images. FLUX.2 [pro] supports generation, editing, and multiple reference images (up to 9 MP total input).
This provider gives the option to change the moderation level for inputs and outputs. The control is under safety tolerance and is by default 2 on a range from 0 (more strict) through 6 (more permissive).

- **Max output tokens:** 67.3K
- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-2-pro>

### bfl/flux-3-image

FLUX 3 Image is Black Forest Labs’ image generation and editing model. It supports text-to-image generation, editing with up to 10 reference images, and layouts specified with bounding boxes, across five resolution classes from 768 × 768 to 4K.

- **Image cost:** $0.05/1M
- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-3-image>

### bfl/flux-3-image-klein

FLUX 3 Image Klein is Black Forest Labs’ smaller, faster image generation and editing model, with 5.6 billion parameters and open weights. It supports text-to-image generation, image editing, multiple reference images, and layouts specified with bounding boxes. The hosted API produces images across five resolution classes from 768 × 768 to 4K.

- **Image cost:** $0.009/1M
- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-3-image-klein>

### bfl/flux-3-video

FLUX 3 is a new multimodal foundation model that learns from images, videos, and audio within a unified architecture.

- **Video cost:** $0.15/1M
- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-3-video>

### bfl/flux-3.1-image

FLUX 3.1 Image is Black Forest Labs’ image generation and editing model, served in its quality mode for typography, fine detail and multi-reference consistency. It supports text-to-image generation and editing with up to 10 reference images, at output sizes from about 1 megapixel up to 4K (about 16 megapixels).

- **Image cost:** $0.01/1M
- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-3.1-image>

### bfl/flux-3.1-video

FLUX 3.1 Video is Black Forest Labs’ video generation and editing model with synchronized audio. It supports text-to-video, image-to-video from a start frame, and Omni Reference generation and editing that mixes up to 8 image, video and audio references, producing 5 to 20 second clips from 720p to 4K in quality (default) or fast mode.

- **Video cost:** $0.06/1M
- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-3.1-video>

### bfl/flux-kontext-max

FLUX.1 Kontext creates images from text prompts with unique capabilities for character consistency and advanced editing. It also edits images using simple text prompts. No complex workflows or fine-tuning needed.
This provider gives the option to change the moderation level for inputs and outputs. The control is under safety tolerance and is by default 2 on a range from 0 (more strict) through 6 (more permissive).

- **Image cost:** $0.08/1M
- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-kontext-max>

### bfl/flux-kontext-pro

FLUX.1 Kontext creates images from text prompts with unique capabilities for character consistency and advanced editing. It also edits images using simple text prompts. No complex workflows or fine-tuning needed.
This provider gives the option to change the moderation level for inputs and outputs. The control is under safety tolerance and is by default 2 on a range from 0 (more strict) through 6 (more permissive).

- **Image cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-kontext-pro>

### bfl/flux-pro-1.0-fill

A state-of-the-art inpainting model, enabling editing and expansion of real and generated images given a text description and a binary mask.
This provider gives the option to change the moderation level for inputs and outputs. The control is under safety tolerance and is by default 2 on a range from 0 (more strict) through 6 (more permissive).

- **Image cost:** $0.05/1M
- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-pro-1.0-fill>

### bfl/flux-pro-1.1

FLUX1.1 [pro] is the standard for text-to-image generation with fast, reliable and consistently stunning results.
This provider gives the option to change the moderation level for inputs and outputs. The control is under safety tolerance and is by default 2 on a range from 0 (more strict) through 6 (more permissive).

- **Image cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-pro-1.1>

### bfl/flux-pro-1.1-ultra

FLUX1.1 [pro] Ultra delivers ultra-fast, ultra high-resolution image creation - with more pixels in every picture. Generate varying aspect ratios from text, at 4MP resolution fast.
This provider gives the option to change the moderation level for inputs and outputs. The control is under safety tolerance and is by default 2 on a range from 0 (more strict) through 6 (more permissive).

- **Image cost:** $0.06/1M
- **Details:** <https://vercel.com/ai-gateway/models/bfl/flux-pro-1.1-ultra>

### browserbase/fetch

Fetch the contents of a URL with Browserbase, optionally through proxies, returning the upstream response body unchanged or content extracted as Markdown or JSON. Use it as a built-in tool through the AI Gateway to let any model read a page it already has a URL for.

- **Details:** <https://vercel.com/ai-gateway/models/browserbase/fetch>

### browserbase/search

Search the web with Browserbase's Search API for fast, structured web discovery, returning result titles, URLs, and metadata without opening a browser session. Use it as a built-in tool through the AI Gateway to give any model access to real-time web information.

- **Details:** <https://vercel.com/ai-gateway/models/browserbase/search>

### bytedance/seed-2.1-turbo

Seed 2.1 Turbo is ByteDance’s multimodal language model supporting text, image, and video inputs with text output. It offers a 262,144-token context window, reasoning, function calling, and structured JSON output.

- **Max output tokens:** 262.1K
- **Cached input cost:** $0.10/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seed-2.1-turbo>

### bytedance/seedance-2.0

Built with a unified multimodal audio-video joint generation architecture, Seedance 2.0 supports four input modalities: text, image, audio, and video. Compared with Version 1.5, Seedance 2.0 delivers a substantial leap in generation quality. It achieves a higher usability rate for complex interaction and motion scenes, with significant improvements in physical accuracy, visual realism, and controllability, making it well-suited for high-quality creation scenarios.

- **Video cost:** $7.00/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedance-2.0>

### bytedance/seedance-2.0-fast

Seedance 2.0 Fast is a new-generation multimodal video creation model, inheriting the core functions and advantages of Seedance 2.0, with faster speed.

- **Video cost:** $5.60/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedance-2.0-fast>

### bytedance/seedance-2.0-mini

Seedance 2.0 Mini is a cost-effective multimodal video creation model, retaining the core functions and advantages of Seedance 2.0 at a lower price.

- **Video cost:** $3.50/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedance-2.0-mini>

### bytedance/seedance-2.5

Seedance 2.5 is a next-generation audio-video joint generation model, built for 30-second storytelling with precise reference control and powerful editing capabilities.

- **Video cost:** $10.70/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedance-2.5>

### bytedance/seedance-2.5-flash

Seedance 2.5 Flash is a lower-cost variant of Seedance 2.5 for joint audio-video generation. It generates video from text, image, video, and audio references, and supports video editing, video extension, and first-and-last-frame control, producing 4 to 30 second clips at 480p or 720p and 24 fps.

- **Video cost:** $7.00/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedance-2.5-flash>

### bytedance/seedance-2.6

Seedance 2.6 is ByteDance's flagship joint audio-video generation model. It generates video with synchronized audio from text, a first-frame image, or image and video references, producing 4 to 30 second clips at 720p, 1080p or 4K and 24 fps.

- **Video cost:** $11.70/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedance-2.6>

### bytedance/seedance-2.6-flash

Seedance 2.6 Flash is the lower-cost edition of Seedance 2.6 for joint audio-video generation. It generates video with synchronized audio from text, a first-frame image, or image and video references, producing 4 to 30 second clips at 480p, 720p or 1080p and 24 fps.

- **Video cost:** $3.76/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedance-2.6-flash>

### bytedance/seedance-v1.0-pro

A video generation model that supports multi-shot storytelling. It excels in semantic understanding and instruction following, producing smooth, detailed, and cinematic 1080P HD videos.

- **Video cost:** $0.02/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedance-v1.0-pro>

### bytedance/seedance-v1.0-pro-fast

Seedance 1.0 Pro Fast delivers top performance at an unbeatable price, balancing quality, speed, and cost. Built on Seedance 1.0 Pro’s core strengths, it’s faster and more cost-efficient for creators.

- **Video cost:** $0.0097/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedance-v1.0-pro-fast>

### bytedance/seedream-4.0

Seedream 4.0 is a SOTA multimodal image creation model built on leading architecture. It breaks through the boundaries of traditional text-to-image models by natively supporting text, single-image, and multi-image inputs. Users can freely combine text and images to achieve diverse creative modes within a single model—such as multi-image blending, image editing, and sequentially batch image generation, featuring subject consistency, making image creation more free and controllable.

- **Image cost:** $0.03/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedream-4.0>

### bytedance/seedream-4.5

Seedream 4.5 is the latest in-house image generation model developed by ByteDance. Compared with Seedream 4.0, it delivers comprehensive improvements—especially in editing consistency, including better preservation of subject details, lighting, and color tone. It also enhances portrait refinement and small-text rendering. The model’s multi-image composition capabilities have been significantly strengthened, and both reasoning performance and visual aesthetics continue to advance, enabling more accurate and artistically expressive image generation.

- **Image cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedream-4.5>

### bytedance/seedream-5.0-lite

ByteDance-Seedream-5.0-lite is the latest image generation model released by BytePlus. For the first time, it introduces web-connected retrieval, enabling the model to fuse real-time online information to significantly improve the timeliness and relevance of generated images. The model’s reasoning and comprehension capabilities are further upgraded, allowing it to accurately interpret complex prompts and visual inputs. In addition, ByteDance-Seedream-5.0-lite delivers notable improvements in global knowledge coverage, reference consistency, and professional-grade scene generation, making it well suited for enterprise-level visual creation workflows.

- **Image cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedream-5.0-lite>

### bytedance/seedream-5.0-pro

Seedream-5.0-Pro, ByteDance's newest image generation model, delivers comprehensive upgrades for complex, lifelike image creation and editing, ushering in a new phase of controllable visual production. It stands out with precise editing control, robust commercial applicability and natural rendering results.

- **Image cost:** $0.09/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedream-5.0-pro>

### bytedance/seedream-5.5

Seedream 5.5 is ByteDance’s image generation and editing model for creating visuals from text and reference images. It supports precise edits, subject consistency, and text rendering for design, marketing, and creative workflows.

- **Image cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/bytedance/seedream-5.5>

### callstack/apex

Apex is Callstack’s agentic coding model for mobile and web development, optimized for React Native, React, and Next.js. With a 256K context window, it supports feature development, debugging, code reviews, testing, and large refactors.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.20/1M
- **Details:** <https://vercel.com/ai-gateway/models/callstack/apex>

### cohere/command-a

Command A is Cohere's most performant model to date, excelling at tool use, agents, retrieval augmented generation (RAG), and multilingual use cases. Command A has a context length of 256K, only requires two GPUs to run, and has 150% higher throughput compared to Command R+ 08-2024.

- **Max output tokens:** 8K
- **Details:** <https://vercel.com/ai-gateway/models/cohere/command-a>

### cohere/embed-v4.0

A model that allows for text, images, or mixed content to be classified or turned into embeddings.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/cohere/embed-v4.0>

### cohere/embed-v5.0-fast

Cohere's lightweight embedding model optimized for low latency and high throughput in interactive search, agent loops, and high-volume retrieval. Embed 5 Fast supports text, images, and mixed content, over 100 languages, and a 128,000-token context window, with output dimensions from 256 to 2,048. It shares an embedding space with Embed 5 Pro.

- **Details:** <https://vercel.com/ai-gateway/models/cohere/embed-v5.0-fast>

### cohere/embed-v5.0-pro

Cohere's most capable embedding model for quality-critical enterprise retrieval across text, images, and mixed content such as PDFs. Embed 5 Pro supports over 100 languages and a 128,000-token context window, with output dimensions from 256 to 2,048. It shares an embedding space with Embed 5 Fast, enabling Pro indexing with Fast querying.

- **Details:** <https://vercel.com/ai-gateway/models/cohere/embed-v5.0-pro>

### cohere/rerank-v3.5

A model that allows for re-ranking English Language documents and semi-structured data (JSON).

- **Max output tokens:** 4.1K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/cohere/rerank-v3.5>

### cohere/rerank-v4-fast

A light version of Rerank 4 Pro, this is a multilingual model that allows for re-ranking English and non-english documents and semi-structured data (JSON). This model is better suited for low latency and high throughput use-cases than its pro variant.

- **Max output tokens:** 32K
- **Details:** <https://vercel.com/ai-gateway/models/cohere/rerank-v4-fast>

### cohere/rerank-v4-pro

A multilingual model that allows for re-ranking English and non-english documents and semi-structured data (JSON). This model is better suited for state-of-the-art quality and complex use-cases than its fast variant.

- **Max output tokens:** 32K
- **Details:** <https://vercel.com/ai-gateway/models/cohere/rerank-v4-pro>

### cohere/rerank-v5-fast

Cohere Rerank 5 Fast is a multilingual text reranking model optimized for low latency and high throughput in search and agent workflows. It ranks documents and semi-structured data across more than 100 languages, with calibrated relevance scores and a 32,768-token context window per query-document pair.

- **Max output tokens:** 32.8K
- **Details:** <https://vercel.com/ai-gateway/models/cohere/rerank-v5-fast>

### cohere/rerank-v5-pro

Cohere Rerank 5 Pro is a multilingual text reranking model for complex queries and long or domain-specific documents. It ranks documents and semi-structured data across more than 100 languages, with calibrated relevance scores and a 32,768-token context window per query-document pair.

- **Max output tokens:** 32.8K
- **Details:** <https://vercel.com/ai-gateway/models/cohere/rerank-v5-pro>

### convaiinnovations/laya

Laya is Convai Innovations’ System One evaluation model for fast, structured decisions. It evaluates shared state against choice, score, and yes/no questions and returns typed answers with probabilities in a single forward pass. It supports classification, routing, guardrail checks, and rubric-based assessment without generating free-form text.

- **Details:** <https://vercel.com/ai-gateway/models/convaiinnovations/laya>

### deepgram/aura-2

Deepgram's text-to-speech model for enterprise voice applications. Pick a voice and a language (English, Spanish, Dutch, French, German, Italian or Japanese) with the voice and language options.

- **Details:** <https://vercel.com/ai-gateway/models/deepgram/aura-2>

### deepgram/flux-general-en

Deepgram's conversational speech-to-text model for voice agents. Transcribes live English audio over a streaming connection and detects when the speaker has finished a turn. Streaming only.

- **Transcription WebSocket cost:** $0.39/hr
- **Details:** <https://vercel.com/ai-gateway/models/deepgram/flux-general-en>

### deepgram/flux-general-multi

Deepgram's conversational speech-to-text model for voice agents, multilingual. Transcribes live audio over a streaming connection, accepts language hints, and detects when the speaker has finished a turn. Streaming only.

- **Transcription WebSocket cost:** $0.47/hr
- **Details:** <https://vercel.com/ai-gateway/models/deepgram/flux-general-multi>

### deepgram/flux-tts

Deepgram's conversational text-to-speech model, built for voice agents. Pick a voice and a language with the voice and language options; an expressivity setting controls how animated the delivery is. Generates audio from a complete text, or live over a streaming connection as text arrives.

- **Details:** <https://vercel.com/ai-gateway/models/deepgram/flux-tts>

### deepgram/nova-3

Deepgram's general-purpose speech-to-text model. Transcribes more than 50 languages from pre-recorded audio, or live over a streaming connection, and returns the transcript, its duration, and word-level timestamps.

- **Transcription duration cost:** $0.26/hr
- **Transcription WebSocket cost:** $0.29/hr
- **Details:** <https://vercel.com/ai-gateway/models/deepgram/nova-3>

### deepgram/nova-3-medical

Deepgram's speech-to-text model tuned for clinical vocabulary, including drug names and medical acronyms, for pre-recorded English audio. Returns the transcript, its duration, and word-level timestamps.

- **Transcription duration cost:** $0.26/hr
- **Details:** <https://vercel.com/ai-gateway/models/deepgram/nova-3-medical>

### deepseek/deepseek-r1

DeepSeek-R1 provides customers a state-of-the-art reasoning model, optimized for general reasoning tasks, math, science, and code generation.

- **Max output tokens:** 8.2K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-r1>

### deepseek/deepseek-v3.1

DeepSeek-V3.1 is post-trained on the top of DeepSeek-V3.1-Base, which is built upon the original V3 base checkpoint through a two-phase long context extension approach, following the methodology outlined in the original DeepSeek-V3 report. We have expanded our dataset by collecting additional long documents and substantially extending both training phases. The 32K extension phase has been increased 10-fold to 630B tokens, while the 128K extension phase has been extended by 3.3x to 209B tokens. Additionally, DeepSeek-V3.1 is trained using the UE8M0 FP8 scale data format to ensure compatibility with microscaling data formats.

- **Max output tokens:** 128K
- **Cached input cost:** $0.13/1M
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v3.1>

### deepseek/deepseek-v3.2

DeepSeek-V3.2: Official successor to V3.2-Exp.

- **Max output tokens:** 8K
- **Cached input cost:** $0.13/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v3.2>

### deepseek/deepseek-v3.2-thinking



- **Max output tokens:** 8K
- **Cached input cost:** $0.13/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v3.2-thinking>

### deepseek/deepseek-v4-flash



- **Max output tokens:** 1.0M
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v4-flash>

### deepseek/deepseek-v4-flash-0731

DeepSeek-V4 series incorporate several key upgrades in architecture and optimization: (1) a hybrid attention architecture that combines Compressed Sparse Attention (CSA)
and Heavily Compressed Attention (HCA) to improve long-context efficiency; (2) ManifoldConstrained Hyper-Connections (mHC) that enhance conventional residual connections; (3)
and the Muon optimizer for faster convergence and greater training stability

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v4-flash-0731>

### deepseek/deepseek-v4-flash-vision-exp

DeepSeek-V4-Flash-Vision-Exp is an experimental multimodal model that combines the agentic reasoning, coding, and world knowledge capabilities of DeepSeek-V4-Flash with advanced visual understanding. It delivers major gains on vision-dependent agent workflows while performing strongly across leading coding, repository, data science, automation, and multimodal benchmarks.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.0069/1M
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v4-flash-vision-exp>

### deepseek/deepseek-v4-pro

DeepSeek-V4 series incorporate several key upgrades in architecture and optimization: (1) a hybrid attention architecture that combines Compressed Sparse Attention (CSA)
and Heavily Compressed Attention (HCA) to improve long-context efficiency; (2) ManifoldConstrained Hyper-Connections (mHC) that enhance conventional residual connections; (3)
and the Muon optimizer for faster convergence and greater training stability

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.02/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v4-pro>

### deepseek/deepseek-v4-pro-0813

This is the 8/13 updated weights version of DeepSeek V4 Pro.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.02/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v4-pro-0813>

### deepseek/deepseek-v4.1-flash

DeepSeek V4.1 Flash is an AI model from DeepSeek designed for fast, efficient multimodal interactions. It combines native multimodal capabilities with a new architecture focused on stronger performance, faster responses, and lower computational cost.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.0015/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Token Pass:** included
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v4.1-flash>

### deepseek/deepseek-v4.1-flash-1017

DeepSeek-V4.1-Flash-1017 is a minor update to DeepSeek-V4.1-Flash, delivering substantial improvements across reasoning, coding, agentic tasks, and visual benchmarks. Alongside these gains, the model reduces task execution time and output length, enabling users to complete tasks faster and at lower cost and advancing the performance–cost Pareto frontier across multiple agent harnesses.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.0015/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Token Pass:** included
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v4.1-flash-1017>

### deepseek/deepseek-v4.1-flash-1017-fast

Higher-throughput variant of DeepSeek V4.1 Flash 1017 served by Baseten for multimodal reasoning, tool calling, and structured output, with automatic prefix caching.

- **Max output tokens:** 262.1K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v4.1-flash-1017-fast>

### deepseek/deepseek-v4.1-flash-1017-ultrafast

DeepSeek V4.1 Flash 1017 Ultrafast serves the October 17, 2026 update of DeepSeek V4.1 Flash through Fireworks' accelerated serverless endpoint. It supports text and image input, configurable reasoning, tool calling, structured outputs, and automatic prefix caching. Available in public preview without a waitroom or session time limit.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.02/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v4.1-flash-1017-ultrafast>

### deepseek/deepseek-v4.1-flash-1214

12/14 snapshot of DeepSeek V4.1 Flash, with stronger long-horizon agent performance, parallel tool calls that shorten end-to-end task time, and improved computer use.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.0015/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Token Pass:** included
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v4.1-flash-1214>

### deepseek/deepseek-v4.1-flash-1214-fast

Higher-throughput variant of DeepSeek V4.1 Flash 1214, running the same weights on an endpoint tuned for sustained high-speed output in long agentic coding and computer-use sessions.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v4.1-flash-1214-fast>

### deepseek/deepseek-v4.1-flash-1214-ultrafast

DeepSeek V4.1 Flash 1214 Ultrafast serves the December 14, 2026 update of DeepSeek V4.1 Flash on an accelerated serverless endpoint. It supports text and image input, configurable reasoning, tool calling, structured outputs, and automatic prefix caching. Available in public preview.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.0075/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v4.1-flash-1214-ultrafast>

### deepseek/deepseek-v4.1-flash-fast

Higher-throughput variant of DeepSeek V4.1 Flash for responsive coding, reasoning, and agentic workloads.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/deepseek/deepseek-v4.1-flash-fast>

### deepseek/fetch

Fetch a URL with DeepSeek and return its content as Markdown. Use it as an AI Gateway tool with any model that supports tool calling.

- **Details:** <https://vercel.com/ai-gateway/models/deepseek/fetch>

### deepseek/search

Search the web with DeepSeek and return ranked results with titles, URLs, snippets, and optional page content. Use it as an AI Gateway tool with any model that supports tool calling.

- **Details:** <https://vercel.com/ai-gateway/models/deepseek/search>

### elevenlabs/eleven-flash-v2

English-only text-to-speech optimized for ultra-low latency in real-time applications. Accepts up to 30,000 characters per request and is billed per input character.

- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/eleven-flash-v2>

### elevenlabs/eleven-flash-v2.5

Ultra-low-latency text-to-speech for real-time applications in 32 languages. Accepts up to 40,000 characters per request and is billed per input character.

- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/eleven-flash-v2.5>

### elevenlabs/eleven-multilingual-v2

Lifelike text-to-speech with consistent voice quality for long-form audio in 29 languages. Accepts up to 10,000 characters per request and is billed per input character.

- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/eleven-multilingual-v2>

### elevenlabs/eleven-realtime-v1-max

A speech-to-speech voice agent optimized for complex instructions, reasoning, and multi-step tool use, with speech recognition, turn-taking, and voice generation tuned as one system. Supports more than 90 languages through an OpenAI-compatible Realtime WebSocket API. Billed for connected session duration plus input and output tokens.

- **Cached input cost:** $0.18/1M
- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/eleven-realtime-v1-max>

### elevenlabs/eleven-realtime-v1-mini

A speech-to-speech voice agent optimized for fast, natural conversation, with speech recognition, turn-taking, interruption handling, and voice generation tuned as one system. Supports more than 90 languages through an OpenAI-compatible Realtime WebSocket API. Billed for connected session duration plus input and output tokens.

- **Cached input cost:** $0.02/1M
- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/eleven-realtime-v1-mini>

### elevenlabs/eleven-v3

Emotionally rich text-to-speech with inline audio tags for delivery and expression, supporting more than 70 languages. Accepts up to 5,000 characters per request and is billed per input character, including audio tags.

- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/eleven-v3>

### elevenlabs/eleven-v3-conversational

A low-latency Eleven v3 variant tuned for conversational agents, with expressive audio tags and support for more than 70 languages. Accepts up to 5,000 characters per request and is billed per input character.

- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/eleven-v3-conversational>

### elevenlabs/eleven-v4

ElevenLabs' expressive text-to-speech model with audio tags for emotion and delivery, multilingual speech, and multi-speaker dialogue support. Accepts up to 10,000 characters per request and is billed per input character.

- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/eleven-v4>

### elevenlabs/eleven-v4-turbo

A low-latency Eleven v4 variant for real-time and conversational applications, with expressive audio tags and multilingual speech. Accepts up to 10,000 characters per request and is billed per input character.

- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/eleven-v4-turbo>

### elevenlabs/music-v2

Music generation from text prompts, billed per second of generated audio.

- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/music-v2>

### elevenlabs/music-v2.5

Music generation from text prompts, billed per second of generated audio.

- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/music-v2.5>

### elevenlabs/scribe-v2

Multilingual speech-to-text with speaker diarization, word-level timestamps, and audio event tagging. Supports more than 90 languages and is billed per second of input audio.

- **Transcription duration cost:** $0.20/hr
- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/scribe-v2>

### elevenlabs/scribe-v2-realtime

Real-time speech-to-text over WebSocket with manual or voice-activity-based commits, optional word timestamps, and language detection. Supports PCM and mu-law audio and is billed per second of streamed audio.

- **Transcription WebSocket cost:** $0.22/hr
- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/scribe-v2-realtime>

### elevenlabs/sound-effects-v2

Sound effects generation from text prompts, billed per second of generated audio.

- **Details:** <https://vercel.com/ai-gateway/models/elevenlabs/sound-effects-v2>

### elorian/glimpse

Glimpse is Elorian's visual reasoning model for image and video understanding, with a 220,000-token context window. It tracks objects across motion and viewpoints, interprets spatial relationships, and reasons about physical cause and effect. Designed for scientific chart analysis, video captioning, robotics planning, and visual counting, it combines multimodal understanding with an agent trained to use code and visual inspection tools.

- **Max output tokens:** 4.1K
- **Cached input cost:** $0.06/1M
- **Details:** <https://vercel.com/ai-gateway/models/elorian/glimpse>

### exa/search

Search the web with Exa's neural search API, returning LLM-optimized, ranked results with content excerpts. Use it as a built-in tool through the AI Gateway to give any model access to real-time web information.

- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/exa/search>

### fireworks/ember-1

Ember-1 is Fireworks’ research-preview reasoning model built on Kimi K3 for coding and agentic workflows. It supports image input, function calling, and a 1M-token context window. Fireworks reports approximately 40% fewer generated tokens while maintaining comparable quality across its evaluations, helping reduce the cost of workloads with extensive reasoning.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.30/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/fireworks/ember-1>

### fish-audio/drama-3

Drama 3 is Fish Audio’s text-to-speech model, currently in preview, that lets you direct voice performances using natural-language instructions. It supports control over emotion, pacing, pauses, and vocal sounds, with tags that apply effects to specific words. Multi-speaker dialogue and directions written in different languages make it well suited to expressive voiceovers, character dialogue, and audio storytelling.

- **Details:** <https://vercel.com/ai-gateway/models/fish-audio/drama-3>

### fish-audio/s1

Fish Audio S1 is trained on over 2 million hours of audio with online RLHF (GRPO). It achieves 0.8% WER and 0.4% CER on Seed TTS Eval. S1 supports open-domain emotion, tone, and special effect markers.

- **Details:** <https://vercel.com/ai-gateway/models/fish-audio/s1>

### fish-audio/s2-pro

Fish Audio S2 is the second-generation TTS model from Fish Audio. It's trained on over 10 million hours of audio across approximately 80 languages, and it introduces inline tag control: natural-language instructions embedded directly in your script at any position, giving you fine-grained direction over how speech is delivered at the word or phrase level.

- **Details:** <https://vercel.com/ai-gateway/models/fish-audio/s2-pro>

### fish-audio/s2.1-pro

S2.1 Pro is Fish Audio's current state-of-the-art voice model — the best model we have, now available to every developer for free via API. It is a neural speech synthesis model designed for production-grade AI voice generation, with particular strengths in low-latency streaming, multilingual TTS, and voice cloning. 

- **Details:** <https://vercel.com/ai-gateway/models/fish-audio/s2.1-pro>

### fish-audio/s3-pro

S3 Pro is Fish Audio's text-to-speech model for voice agents. It is faster, more natural and more accurate than S2.1 Pro, at the same price.

- **Details:** <https://vercel.com/ai-gateway/models/fish-audio/s3-pro>

### fish-audio/s3-pro-free

S3 Pro Free is the same S3 Pro text-to-speech model on Fish Audio's free endpoint. It is slower and less reliable, with no latency or uptime guarantees, so it is not suited to realtime use.

- **Details:** <https://vercel.com/ai-gateway/models/fish-audio/s3-pro-free>

### fish-audio/transcribe-1

Turn spoken audio into accurate text — with timed segments — using Fish Audio’s ASR model. Send an audio file, get back the transcript, its duration, and timestamped segments.

- **Transcription duration cost:** $0.36/hr
- **Details:** <https://vercel.com/ai-gateway/models/fish-audio/transcribe-1>

### fish-audio/transcribe-2-pro

Transcribe 2 Pro is Fish Audio's batch speech-to-text model for recordings, with better accuracy and speaker diarization. Send an audio file and get back the transcript, its duration, and timestamped segments, with speaker markers for multi-speaker audio.

- **Details:** <https://vercel.com/ai-gateway/models/fish-audio/transcribe-2-pro>

### google/gemini-2.5-flash

Gemini 2.5 Flash is a thinking model that offers great, well-rounded capabilities. It is designed to offer a balance between price and performance with multimodal support and a 1M token context window.

- **Max output tokens:** 65.5K
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-2.5-flash>

### google/gemini-2.5-flash-image

Nano Banana (Gemini 2.5 Flash Image) is Google's first fully hybrid reasoning model, letting developers turn thinking on or off and set thinking budgets to balance quality, cost, and latency. Upgraded for rapid creative workflows, it can generate interleaved text and images and supports conversational, multi‑turn image editing in natural language. It’s also locale‑aware, enabling culturally and linguistically appropriate image generation for audiences worldwide.

- **Max output tokens:** 65.5K
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-2.5-flash-image>

### google/gemini-2.5-flash-lite

Gemini 2.5 Flash-Lite is a balanced, low-latency model with configurable thinking budgets and tool connectivity (e.g., Google Search grounding and code execution). It supports multimodal input and offers a 1M-token context window.

- **Max output tokens:** 65.5K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-2.5-flash-lite>

### google/gemini-2.5-pro

Gemini 2.5 Pro is our most advanced reasoning Gemini model, capable of solving complex problems. Gemini 2.5 Pro can comprehend vast datasets and challenging problems from different information sources, including text, audio, images, video, and even entire code repositories.

- **Max output tokens:** 65.5K
- **Cached input cost:** $0.13/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-2.5-pro>

### google/gemini-3-flash

Google's most intelligent model built for speed, combining frontier intelligence with superior search and grounding.

- **Max output tokens:** 65K
- **Cached input cost:** $0.05/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3-flash>

### google/gemini-3-pro-image

Nano Banana Pro (Gemini 3 Pro Image) builds on Nano Banana's generation capabilities into a new era of studio-quality, functional design to help you create and edit high-fidelity, production-ready visuals with unparalleled precision and control. Improvements include enhanced world knowledge and reasoning, dynamic text and translation, and studio level controls.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3-pro-image>

### google/gemini-3.1-flash-image

Gemini 3.1 Flash Image is optimized for image understanding and generation and offers a balance of price and performance.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.05/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.1-flash-image>

### google/gemini-3.1-flash-lite

Gemini 3.1 Flash Lite outperforms 2.5 Flash Lite on overall quality and lands close to 2.5 Flash performance across key capability areas. It is a workhorse model for high-volume use cases, with improvements across audio input/ASR, RAG snippet ranking, translation, data extraction, and code completion.

- **Max output tokens:** 65K
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.1-flash-lite>

### google/gemini-3.1-flash-lite-image

Gemini 3.1 Flash-Lite Image (Nano Banana 2 Lite) is Google's fastest image generation model enabling rapid creation and iteration.

- **Max output tokens:** 4.1K
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.1-flash-lite-image>

### google/gemini-3.1-pro-preview

Improved SWE and agentic capabilities, improved token efficiency and thinking, and expanded thinking levels.

- **Max output tokens:** 64K
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.1-pro-preview>

### google/gemini-3.5-flash

Google's latest model, highly optimized for coding proficiency and parallel agentic execution loops. Defaults to medium thinking effort for faster and more cost-efficient responses.

- **Max output tokens:** 64K
- **Cached input cost:** $0.15/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.5-flash>

### google/gemini-3.5-flash-lite

Gemini 3.5 Flash Lite features upgraded agentic capabilities, making the model ideal for subagents in complex workflows.

- **Max output tokens:** 65K
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.5-flash-lite>

### google/gemini-3.5-transcribe

Transcription by google

- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.5-transcribe>

### google/gemini-3.5-transcribe-live

Live transcription by Google

- **Transcription duration cost:** $0.54/hr
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.5-transcribe-live>

### google/gemini-3.6-flash

Gemini 3.6 Flash delivers higher quality across coding, agentic workflows, and web development with reduced token consumption and fewer model calls compared to previous model iterations.

- **Max output tokens:** 64K
- **Cached input cost:** $0.07/1M
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.6-flash>

### google/gemini-3.7-flash

Gemini 3.7 Flash is the high-efficiency, cost-effective powerhouse of the Gemini 3 family. It delivers Pro-level agentic capabilities, major leaps in code generation and terminal execution. 3.7 Flash serves as the primary agentic workhorse in the Gemini 3 family, bridging the gap between deep-reasoning Pro models and high-throughput Flash-Lite models while delivering high token efficiency and multi-step multimodal processing.

- **Max output tokens:** 65.5K
- **Cached input cost:** $0.07/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.7-flash>

### google/gemini-3.8-flash

Gemini 3.8 Flash is the next iteration in the Gemini 3 model family, featuring algorithmic improvements to its core reasoning foundation. It supports customizable thinking configurations to control the mix of quality, cost and latency.

- **Max output tokens:** 65.5K
- **Cached input cost:** $0.07/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.8-flash>

### google/gemini-3.8-flash-lite-tts

Gemini 3.8 Flash-Lite TTS is Google’s text-to-speech model optimized for high-volume, cost-efficient audio generation across more than 100 languages. It combines expressive speech with fine-grained control over tone, pacing, and line-by-line delivery, supporting long-form narration and native two-speaker conversations. Built for scale, it helps developers and creators power multilingual dubbing, audio content production, and expressive voice agents.

- **Max output tokens:** 16.4K
- **Cached input cost:** $0.13/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.8-flash-lite-tts>

### google/gemini-3.8-flash-tts

Gemini 3.8 Flash TTS is Google’s text-to-speech model for expressive voice generation and custom character design across more than 100 languages. It creates original voices from natural language prompts and offers granular control over acting cues, pacing, accents, and conversational reactions. Long-form audio and native two-speaker dialogue make it well suited to immersive audiobooks, games, podcasts, and interactive media

- **Max output tokens:** 16.4K
- **Cached input cost:** $0.13/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.8-flash-tts>

### google/gemini-3.8-live

Gemini 3.8 Live is Google's model for real-time audio conversations. It supports spoken interactions for developers building voice assistants, conversational experiences, and applications that respond to users through audio.

- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.8-live>

### google/gemini-3.8-live-extended-thinking

Gemini 3.8 Live Extended Thinking is Google's real-time audio model with extended thinking capabilities. It combines spoken interaction with additional reasoning for voice assistants and other conversational applications.

- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-3.8-live-extended-thinking>

### google/gemini-4-argon

Gemini 4 Argon is Google’s multimodal reasoning model, supporting text, image, and file inputs with configurable reasoning levels. It combines tool calling, structured outputs, and Google Search and Maps grounding to support document analysis and agent workflows. Long-form generation supports continuation across requests, allowing applications to resume output beyond a single request’s token limit.

- **Max output tokens:** 1M
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-4-argon>

### google/gemini-4-carbon

Gemini 4 Carbon is Google’s reasoning model for complex software engineering, sustained agentic workflows, and cybersecurity defense. It combines a 1M-token context window with multimodal understanding, tool calling, and structured outputs for working across large codebases and documents. Carbon emphasizes reliable execution of multi-step plans, clearer handling of uncertainty, and identifying, validating, and remediating security vulnerabilities.

- **Max output tokens:** 1M
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-4-carbon>

### google/gemini-4-hydrogen

Gemini 4 Hydrogen is Google's fast multimodal model for reasoning, coding, and agentic workflows. It supports understanding text, images, video, and documents, with tool calling and structured outputs for building responsive applications.

- **Max output tokens:** 1M
- **Cached input cost:** $0.07/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-4-hydrogen>

### google/gemini-4-neon

Gemini 4 Neon is Google's fast multimodal reasoning model for coding, agentic workflows, and complex tasks, delivering high-quality results with low latency. It accepts text, images, video, and documents, with tool calling and structured outputs for building responsive applications.

- **Max output tokens:** 1M
- **Cached input cost:** $0.15/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-4-neon>

### google/gemini-4-neon-fast

Gemini 4 Neon is Google's fast multimodal reasoning model for coding, agentic workflows, and complex tasks, delivering high-quality results with low latency. It accepts text, images, video, and documents, with tool calling and structured outputs for building responsive applications.

- **Max output tokens:** 1M
- **Cached input cost:** $0.27/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-4-neon-fast>

### google/gemini-decision-1

Gemini Decisions is Google's evaluation model for classification, routing, and scoring. It answers structured questions with Boolean probabilities, choices, and scores, returning confidence values and probability distributions to help applications interpret the results. Developers can use it to triage support requests, categorize content, and evaluate inputs against defined criteria.

- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-decision-1>

### google/gemini-decision-2

Gemini Decision 2 is Google's next-generation evaluation model for classification, routing, and scoring, delivering higher accuracy and lower latency than Gemini Decision 1. It answers up to 1,000 structured Boolean, Choice, and Score questions per call with calibrated probabilities and confidence values across text, images, video, audio, and PDFs (with configurable visual resolution) up to a 262,144-token context window.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-decision-2>

### google/gemini-embedding-001

State-of-the-art embedding model with excellent performance across English, multilingual and code tasks.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-embedding-001>

### google/gemini-embedding-2

Google’s first fully multimodal Embedding model that is capable of mapping text, image, video, audio, and PDFs and their interleaved combinations thereof into a single, unified vector space. Built on the Gemini architecture, it supports 100+ languages.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-embedding-2>

### google/gemini-helium

Gemini Helium is Google's fast multimodal model for reasoning, coding, and agentic workflows, succeeding Gemini 4 Hydrogen. It supports understanding text, images, video, and documents, with tool calling, structured outputs, and grounding with Google Search.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.07/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-helium>

### google/gemini-live-1

Gemini Live 1 is Google's turn-based model for real-time voice conversations. It responds with natural spoken audio, accepts text, streaming audio and live camera or screen frames, and offers adjustable background reasoning for tool calls and multi-step tasks.

- **Cached input cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-live-1>

### google/gemini-live-duplex-1

Gemini Live Duplex 1 (Research Preview) is Google's full-duplex model for real-time voice and vision conversations. It listens, sees and speaks at the same time, handling overlapping speech, backchannels and barge-in, takes live camera or screen frames alongside streaming audio, and runs tool calls in the background without pausing the conversation.

- **Cached input cost:** $0.07/1M
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-live-duplex-1>

### google/gemini-nano-banana-2.1

Gemini Nano Banana 2.1 is optimized for image understanding and generation and offers a balance of price and performance.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.15/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-nano-banana-2.1>

### google/gemini-nano-banana-3

Gemini Nano Banana 3 generates and edits images from text and image prompts, with selectable thinking levels to trade latency for spatial reasoning and output sizes up to 4K.

- **Max output tokens:** 65.5K
- **Cached input cost:** $0.15/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-nano-banana-3>

### google/gemini-omni-1.2-flash

Gemini Omni 1.2 Flash is Google’s multimodal model for video generation and visual content creation. It combines text, image, and video inputs with text and video outputs, helping developers build creative applications that work across multiple media formats.

- **Max output tokens:** 260.6K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-omni-1.2-flash>

### google/gemini-omni-flash-preview

Gemini Omni Flash (Preview) is a multimodal model designed for video, image, and text tasks. It is optimized for video generation, offering video output alongside text responses in a single model.

- **Max output tokens:** 57.9K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-omni-flash-preview>

### google/gemini-transcribe-1

Gemini Transcribe 1 is Google's speech-to-text model for pre-recorded audio up to 8 hours long. It returns word-level timestamps, separates up to 8 speakers, accepts a custom vocabulary of up to 1,000 terms, and transcribes 93 languages.

- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-transcribe-1>

### google/gemini-transcribe-live-1

Gemini Transcribe Live 1 is Google's low-latency streaming speech-to-text model on the Live API. It transcribes 8 kHz and 16 kHz PCM audio in real time over a WebSocket session, accepts a custom vocabulary of up to 1,000 terms, and supports 88 languages.

- **Transcription duration cost:** $0.38/hr
- **Details:** <https://vercel.com/ai-gateway/models/google/gemini-transcribe-live-1>

### google/gemma-4-26b-a4b-it

Gemma is a family of open models built by Google DeepMind. Gemma 4 models are multimodal, handling text and image input (with audio supported on small models) and generating text output. This release includes open-weights models in both pre-trained and instruction-tuned variants. Gemma 4 features a context window of up to 256K tokens and maintains multilingual support in over 140 languages.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemma-4-26b-a4b-it>

### google/gemma-4-31b-it

Gemma 4 31B is engineered to tackle the most demanding enterprise workloads and complex reasoning tasks. With an expansive 256K-token context window, the 31B model can effortlessly ingest entire codebases, and massive sets of images in a single prompt.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.06/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/gemma-4-31b-it>

### google/text-embedding-005

English-focused text embedding model optimized for code and English language tasks.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/text-embedding-005>

### google/text-multilingual-embedding-002

Multilingual text embedding model optimized for cross-lingual tasks across many languages.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/text-multilingual-embedding-002>

### google/veo-3.1-fast-generate-001

Veo 3.1 Fast is a specialized, high-speed variant of Google DeepMind’s Veo 3.1 text-to-video model, optimized for rapid generation of 8-second, high-fidelity videos. It is designed to create cinematic, 1080p, or 720p content with improved prompt adherence and native audio, making it ideal for creating quick, high-quality video clips, social media content, and ad creatives.

- **Video cost:** $0.10/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/veo-3.1-fast-generate-001>

### google/veo-3.1-generate-001

Veo 3.1 is Google's state-of-the-art model for generating high-fidelity, 8-second 720p, 1080p or 4k videos featuring stunning realism and natively generated audio.

- **Video cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/veo-3.1-generate-001>

### google/veo-3.1-lite-generate-001

Veo 3.1 Lite Preview is a high-efficiency, developer-first video model providing high-fidelity video generation, editing, and cinematic control. It leverages the state-of-the-art Veo 3.1 model to democratize professional-grade video AI by offering a scalable, programmable interface for creators and enterprises.

- **Video cost:** $0.03/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/google/veo-3.1-lite-generate-001>

### heygen/heygen-decision-1

HeyGen Decision 1 is HeyGen's decision model for classification, routing, and scoring. It evaluates text, structured JSON, up to four images, and one video against yes/no questions, custom choices, and ordered rubrics, returning typed answers with probabilities. It answers up to 400 questions over shared content per request with a 128K context window.

- **Details:** <https://vercel.com/ai-gateway/models/heygen/heygen-decision-1>

### heygen/heygen-decision-1-turbo

HeyGen Decision 1 Turbo is a lower-cost, longer-context variant of HeyGen Decision 1 for high-volume classification, routing, and scoring. It evaluates text, structured JSON, up to four images, and one video against yes/no questions, custom choices, and ordered rubrics, returning typed answers with probabilities. It supports a 256K context window and is in preview.

- **Details:** <https://vercel.com/ai-gateway/models/heygen/heygen-decision-1-turbo>

### heygen/heygen-video-1

HeyGen Video generates 5–15 second clips with synchronized dialogue, ambience, and sound effects from text, a first-frame image, or image and video references. It supports 480p, 768p, 1080p, and 2K output. Reference mode charges for input video seconds plus output video seconds; image and audio references have no additional charge.

- **Video cost:** $0.02/1M
- **Details:** <https://vercel.com/ai-gateway/models/heygen/heygen-video-1>

### humansand/ampersand-v0.1

Ampersand v0.1 is a collaborator model from Humans& for shared goals, group conversations, and long-running collaboration. Its Responses API supports text, reasoning, client-side function tools, and implicit prompt caching.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.20/1M
- **Details:** <https://vercel.com/ai-gateway/models/humansand/ampersand-v0.1>

### inception/mercury-3

Mercury 3 is Inception’s most capable model for agentic workflows and real-time applications. It is one of the world’s fastest models, powered by diffusion.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.01/1M
- **Details:** <https://vercel.com/ai-gateway/models/inception/mercury-3>

### inclusionai/ling-3.0-flash

Ling 3.0 Flash is designed with token efficiency and production-scale agentic inference as key priorities, enabling developers to complete more useful work within constrained token, latency, and serving-cost budgets.

- **Max output tokens:** 32K
- **Cached input cost:** $0.0042/1M
- **Details:** <https://vercel.com/ai-gateway/models/inclusionai/ling-3.0-flash>

### inclusionai/ling-3.0-flash-fin

Ling 3.0 Flash Fin is InclusionAI’s finance-enhanced MoE language model, combining 124 billion total parameters with approximately 5.1 billion active parameters for efficient financial reasoning. Its 256K context window, function calling, and support for complex, multi-step investment workflows make it ideal for financial research, analysis, long-horizon planning, and execution, while retaining strong capabilities in coding and mathematics.

- **Max output tokens:** 32K
- **Cached input cost:** $0.01/1M
- **Details:** <https://vercel.com/ai-gateway/models/inclusionai/ling-3.0-flash-fin>

### inclusionai/ling-3.0-flash-sante

Ling-3.0-Flash-Sante is inclusionAI’s language model specialized for health and medicine, built on a Mixture-of-Experts architecture with 124 billion total parameters and approximately 5.1 billion active per token. With a 256K context window and function calling, it supports medical knowledge reasoning, evidence-based retrieval, and complex medical workflows while retaining general reasoning, coding, and agentic capabilities.

- **Max output tokens:** 32K
- **Cached input cost:** $0.01/1M
- **Details:** <https://vercel.com/ai-gateway/models/inclusionai/ling-3.0-flash-sante>

### inclusionai/ling-3.0-flash-vl

Ling 3.0 Flash VL builds on Ling 3.0 Flash with stronger language capabilities, native visual perception, and visual agent capabilities. It supports text, image, and video inputs with text output, reasoning, and function calling.

- **Max output tokens:** 32K
- **Cached input cost:** $0.01/1M
- **Details:** <https://vercel.com/ai-gateway/models/inclusionai/ling-3.0-flash-vl>

### inclusionai/ling-3.1-flash

Ling 3.1 Flash is InclusionAI's hybrid reasoning language model for coding, multi-step analysis, and tool-using agents. It has 560B total parameters with 25B activated parameters and supports long-context text workflows.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.06/1M
- **Details:** <https://vercel.com/ai-gateway/models/inclusionai/ling-3.1-flash>

### inclusionai/ling-3.1-flash-1019

Ling 3.1 Flash 1019 is InclusionAI's updated hybrid reasoning language model for coding, multi-step analysis, and tool-using agents. Its mixture-of-experts architecture has 560B total parameters with 25B active per token, and its 1M-token context window supports long-document analysis and extended agentic workflows.

- **Max output tokens:** 262.1K
- **Cached input cost:** $0.06/1M
- **Details:** <https://vercel.com/ai-gateway/models/inclusionai/ling-3.1-flash-1019>

### inference-net/schematron-v2-small

Schematron V2 Small is a specialized model from Inference.net for extracting structured data from HTML. It uses a supplied JSON Schema to produce conforming JSON and is designed for complex schemas and long pages.

- **Max output tokens:** 4.1K
- **Cached input cost:** $0.05/1M
- **Details:** <https://vercel.com/ai-gateway/models/inference-net/schematron-v2-small>

### inference-net/schematron-v2-turbo

Schematron V2 Turbo is a specialized model from Inference.net for extracting structured data from HTML. It uses a supplied JSON Schema to produce conforming JSON and is optimized for high-throughput extraction.

- **Max output tokens:** 8.2K
- **Cached input cost:** $0.03/1M
- **Details:** <https://vercel.com/ai-gateway/models/inference-net/schematron-v2-turbo>

### interfaze/interfaze-beta

Interfaze is an AI model built on a new architecture that merges specialized DNN/CNN models with LLMs for developer tasks that require deterministic output and high consistency like OCR, scraping, classification, STT and more.

- **Max output tokens:** 32K
- **Details:** <https://vercel.com/ai-gateway/models/interfaze/interfaze-beta>

### inworld/inworld-stt-1

Inworld's speech-to-text model for multilingual transcription with word-level timestamps.

- **Transcription duration cost:** $0.10/hr
- **Details:** <https://vercel.com/ai-gateway/models/inworld/inworld-stt-1>

### inworld/inworld-stt-1.5

Inworld's speech-to-text model for multilingual transcription in 30 languages with word-level timestamps, custom vocabulary prompts, and lower word error rates on conversational English than STT-1.

- **Transcription duration cost:** $0.10/hr
- **Details:** <https://vercel.com/ai-gateway/models/inworld/inworld-stt-1.5>

### inworld/inworld-tts-2

Inworld's flagship text-to-speech model, with inline steering, delivery modes and timestamps.

- **Details:** <https://vercel.com/ai-gateway/models/inworld/inworld-tts-2>

### inworld/inworld-tts-2-flash

Inworld's fastest and most cost-efficient text-to-speech model.

- **Details:** <https://vercel.com/ai-gateway/models/inworld/inworld-tts-2-flash>

### juice/juice-1

Juice 1 is Juice AI's web design and HTML generation model. Given a natural-language prompt and optional reference images, it designs a finished, self-contained HTML page with bespoke generated photography, illustrations, cutouts, and inline SVG. It supports streaming and single-response generation as well as multi-turn conversational edits, making it well suited to coding agents, developers, and product teams building landing pages, customer portals, and UI screens.

- **Max output tokens:** 32K
- **Details:** <https://vercel.com/ai-gateway/models/juice/juice-1>

### klingai/kling-4.0

Kling 4.0 unified text-to-video, multi-keyframe image-to-video, and Omni multi-reference video model with native audio, supporting 720p, 1080p, and 4K resolutions and 3 to 30 second durations.

- **Video cost:** $0.16/1M
- **Details:** <https://vercel.com/ai-gateway/models/klingai/kling-4.0>

### klingai/kling-4.0-flash

Kling 4.0 Flash fast unified text-to-video, first-frame image-to-video, and Omni multi-reference video model with native audio at 720p for 3 to 20 second clips.

- **Video cost:** $0.09/1M
- **Details:** <https://vercel.com/ai-gateway/models/klingai/kling-4.0-flash>

### klingai/kling-4.5-preview

Kling 4.5 Preview text-to-video and first/last-frame image-to-video model with native audio, supporting 480p draft and 1080p outputs and 3 to 45 second durations.

- **Video cost:** $0.07/1M
- **Details:** <https://vercel.com/ai-gateway/models/klingai/kling-4.5-preview>

### klingai/kling-image-4.0

Kling Image 4.0 text-to-image and multi-reference image generation model supporting up to 10 reference images and elements, native 2K/4K/8K resolutions, and single or coordinated series outputs.

- **Image cost:** $0.06/1M
- **Details:** <https://vercel.com/ai-gateway/models/klingai/kling-image-4.0>

### klingai/kling-v2.5-turbo-i2v

Kling 2.5 Turbo is a major update to the AI video generation model focused on significantly improving speed, video quality, temporal stability, and creative control for creators, making professional-grade AI-generated video faster, more coherent, and easier to direct from text prompts.

- **Video cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/klingai/kling-v2.5-turbo-i2v>

### klingai/kling-v2.5-turbo-t2v

Kling 2.5 Turbo is a major update to the AI video generation model focused on significantly improving speed, video quality, temporal stability, and creative control for creators, making professional-grade AI-generated video faster, more coherent, and easier to direct from text prompts.

- **Video cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/klingai/kling-v2.5-turbo-t2v>

### klingai/kling-v2.6-i2v

Kling 2.6 introduces a groundbreaking "Native Audio" capability, enabling the generation of complete videos in a single go, including natural voice, action sound effects, and environmental ambient sounds, providing an immersive "what you see if what you hear" experience. 

- **Video cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/klingai/kling-v2.6-i2v>

### klingai/kling-v2.6-motion-control

Kling 2.6 introduces a groundbreaking "Native Audio" capability, enabling the generation of complete videos in a single go, including natural voice, action sound effects, and environmental ambient sounds, providing an immersive "what you see if what you hear" experience. 

- **Video cost:** $0.07/1M
- **Details:** <https://vercel.com/ai-gateway/models/klingai/kling-v2.6-motion-control>

### klingai/kling-v2.6-t2v

Kling 2.6 introduces a groundbreaking "Native Audio" capability, enabling the generation of complete videos in a single go, including natural voice, action sound effects, and environmental ambient sounds, providing an immersive "what you see if what you hear" experience. 

- **Video cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/klingai/kling-v2.6-t2v>

### klingai/kling-v3.0-i2v

Build upon an All-in-One product framework, the Kling 3.0 model series supports full multimodal input and output spanning text, images, audio, and video, bringing the understanding, generation, and editing of video together in one streamlined AI workflow. The models integrate multiple tasks, including text-to-video, image-to-video, reference-to-video, and in-video editing, into a single, native multimodal architecture, enabling the models to follow complex narrative logic, deliver precise shot control, and maintain strong prompt adherence.

- **Video cost:** $0.17/1M
- **Details:** <https://vercel.com/ai-gateway/models/klingai/kling-v3.0-i2v>

### klingai/kling-v3.0-motion-control

Kling 3.0 delivers a major leap in character fidelity for motion-driven generation, with stable facial features across multi-angle and long-duration motion, accurate complex emotions from multi-image face references, identity preservation through partial occlusions (hats, hands, fans), and steady clarity as the camera zooms, pans, or tracks.

- **Video cost:** $0.13/1M
- **Details:** <https://vercel.com/ai-gateway/models/klingai/kling-v3.0-motion-control>

### klingai/kling-v3.0-t2v

Build upon an All-in-One product framework, the Kling 3.0 model series supports full multimodal input and output spanning text, images, audio, and video, bringing the understanding, generation, and editing of video together in one streamlined AI workflow. The models integrate multiple tasks, including text-to-video, image-to-video, reference-to-video, and in-video editing, into a single, native multimodal architecture, enabling the models to follow complex narrative logic, deliver precise shot control, and maintain strong prompt adherence.

- **Video cost:** $0.17/1M
- **Details:** <https://vercel.com/ai-gateway/models/klingai/kling-v3.0-t2v>

### langchain/raven-1

raven-1 is LangChain's trajectory model for AI agent evaluation. It answers yes/no, multiple-choice, and score questions about entire agent trajectories of up to 5 million tokens, returning probabilities and evidence spans that point to the messages and tool calls behind each result. LangChain reports about 90% of Claude Opus 5.5's evaluation accuracy at roughly 450x lower cost, making it practical to evaluate every production trajectory instead of a sample.

- **Details:** <https://vercel.com/ai-gateway/models/langchain/raven-1>

### liquid/d1.2

Liquid d1.2 is a decision model for classification, routing, and scoring across text and images. It answers typed yes/no, multiple-choice, and scale questions about shared state in a single forward pass and returns structured answers with calibrated probabilities, without generating output tokens.

- **Details:** <https://vercel.com/ai-gateway/models/liquid/d1.2>

### liquid/d1.2-ultra

Liquid d1.2-ultra is Liquid AI's most accurate decision model for classification, routing, and scoring across text and images. It answers typed yes/no, multiple-choice, and scale questions in a single forward pass and returns calibrated probabilities without generating output tokens, for demanding tasks such as document review and visual inspection.

- **Details:** <https://vercel.com/ai-gateway/models/liquid/d1.2-ultra>

### liquid/d1.3-ultra

Liquid d1.3-ultra is a decision model for classification, routing, and scoring across text and images. It answers typed yes/no, multiple-choice, and scale questions in a single forward pass and returns calibrated probabilities without generating output tokens, with a 65,536-token input limit per question, images included.

- **Details:** <https://vercel.com/ai-gateway/models/liquid/d1.3-ultra>

### liquid/lfm2.5-24b-a2b

LFM2.5-24B-A2B is a text-generation model from Liquid AI with a 128,000-token context window.

- **Max output tokens:** 8.2K
- **Cached input cost:** $0.03/1M
- **Details:** <https://vercel.com/ai-gateway/models/liquid/lfm2.5-24b-a2b>

### meituan/longcat-2.5

LongCat 2.5 is Meituan’s native multimodal model for coding and long-running agent workflows. It combines visual understanding with multi-step reasoning and tool use to work across complex codebases and full-project development. Its 1M-token context window supports tasks involving large documents, codebases, and text and image inputs.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.006/1M
- **Details:** <https://vercel.com/ai-gateway/models/meituan/longcat-2.5>

### meta/llama-3.1-70b

An update to Meta Llama 3 70B Instruct that includes an expanded 128K context length, multilinguality and improved reasoning capabilities.

- **Max output tokens:** 8.2K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/llama-3.1-70b>

### meta/llama-3.1-8b

An update to Meta Llama 3 8B Instruct that includes an expanded 128K context length, multilinguality and improved reasoning capabilities.

- **Max output tokens:** 8.2K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/llama-3.1-8b>

### meta/llama-3.3-70b

Where performance meets efficiency. This model supports high-performance conversational AI designed for content creation, enterprise applications, and research, offering advanced language understanding capabilities, including text summarization, classification, sentiment analysis, and code generation.

- **Max output tokens:** 8.2K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/llama-3.3-70b>

### meta/llama-4-maverick

As a general purpose LLM, Llama 4 Maverick contains 17 billion active parameters, 128 experts, and 400 billion total parameters, offering high quality at a lower price compared to Llama 3.3 70B.

- **Max output tokens:** 8.2K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/llama-4-maverick>

### meta/llama-4-scout

The Llama 4 collection of models are natively multimodal AI models that enable text and multimodal experiences. These models leverage a mixture-of-experts architecture to offer industry-leading performance in text and image understanding. Llama 4 Scout, a 17 billion parameter model with 16 experts. Served by DeepInfra.

- **Max output tokens:** 8.2K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/llama-4-scout>

### meta/llama-guard-4-12b

Llama Guard 4 is Meta's 12-billion-parameter multimodal safety classifier, pruned from Llama 4 Scout and fine-tuned to classify prompts and model responses, including ones that contain images. It answers safe or unsafe and lists the content categories a message violates. Served by DeepInfra.

- **Max output tokens:** 163.8K
- **Details:** <https://vercel.com/ai-gateway/models/meta/llama-guard-4-12b>

### meta/muse-ember

Muse Ember is Meta’s multimodal language model for conversational, reasoning, and agentic applications. It supports text and image understanding, tool calling, structured outputs, and document input, with a 1,048,576-token context window for working with large prompts and extended conversations. Implicit prompt caching supports reuse of shared input across requests.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.004/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/muse-ember>

### meta/muse-ember-1.1

Muse Ember 1.1 is Meta's multimodal language model for conversational, reasoning, and agentic applications, succeeding Muse Ember 1.0. It supports text and image understanding, tool calling, structured outputs, and document input, with a 1,048,576-token context window and six reasoning levels from minimal to max. Implicit prompt caching supports reuse of shared input across requests.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.002/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/muse-ember-1.1>

### meta/muse-glimmer-1.5

Muse Glimmer 1.5 is Meta's 30-billion-parameter open-weight multimodal model for agentic coding and tool use, served by DeepInfra. It accepts text, image, video and PDF input, reasons by default with low, medium, high or xhigh effort, and supports tool calling, structured outputs and implicit prompt caching across a 1,048,576-token context window.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/meta/muse-glimmer-1.5>

### meta/muse-glimmer-30b



- **Max output tokens:** 131.1K
- **Cached input cost:** $0.04/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/muse-glimmer-30b>

### meta/muse-image-1.0

Muse Image is the first image generation model from Meta Superintelligence Labs, it uses advanced reasoning to understand complex prompts, seamlessly blending multiple photos into high-quality creations you can download and share anywhere.


- **Image cost:** $0.01/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/muse-image-1.0>

### meta/muse-image-2.0

Muse Image 2.0 is Meta's image generation and editing model. It generates images from text and edits or combines up to 10 input images, with clean lettering and people and products that stay recognizable across images. Outputs any aspect ratio from 1:4 to 4:1, up to about 4.6 million pixels.

- **Image cost:** $0.01/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/muse-image-2.0>

### meta/muse-realtime-voice-1.0

Muse Realtime Voice 1.0 is Meta's speech-to-speech model for natural spoken conversation in agentic apps. It streams audio in and spoken replies out over a WebSocket, speaks 11 languages with over 200 voices, and hands lookups, reasoning and actions to your own agent or a Muse model while the conversation continues.

- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/muse-realtime-voice-1.0>

### meta/muse-spark-1.1

Muse Spark 1.1 is strongest at agentic performance, tool use, and computer use. It does well on long-running tasks with 1M token context window, can delegate execution to sub-agents running in parallel, and is trained to use computer interfaces on desktop, mobile, or browser.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.15/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/muse-spark-1.1>

### meta/muse-spark-1.2

A coding-optimized model purpose-built for agentic workflows. Improvements to code generation, debugging, and codebase understanding — with a 1M context window that handles your entire project in one session.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.15/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/muse-spark-1.2>

### meta/muse-spark-1.3

Muse Spark 1.3 is Meta’s multimodal reasoning model for long-horizon agentic and coding workflows. With a 1M-token context window, reliable tool calling, higher first-attempt accuracy, and native understanding of video, images, and documents, it helps developers build capable coding agents and AI development workflows with fewer unnecessary turns and cleaner output.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.15/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/muse-spark-1.3>

### meta/muse-spark-open

Muse Spark Open is Meta’s open-weight reasoning model for coding and agentic workflows. Its sparse mixture-of-experts architecture has 816 billion total parameters with approximately 42 billion active per token, combining code generation, tool use, and image understanding. A one-million-token context window supports repository analysis, multi-file changes, debugging, and long-running agent tasks.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.15/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/muse-spark-open>

### meta/muse-video-2.0

Muse Video 2.0 is Meta's video generation model. It generates 720p clips with audio, 4 to 30 seconds long, from text plus up to 20 reference images, 5 reference videos and 5 voice or music clips, continues a clip from its final frame, and edits existing video.

- **Video cost:** $0.08/1M
- **Details:** <https://vercel.com/ai-gateway/models/meta/muse-video-2.0>

### meta/muse-wonder-1.0

Muse Wonder is Meta’s model for frontier coding, long-running agents, and advanced computer use. It plans long tasks, delegates work to sub-agents, and recovers from errors.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/meta/muse-wonder-1.0>

### microsoft/decision-1.1

Microsoft Decision-1.1 is a text decision model from Microsoft AI for classification, routing, and evaluation. It answers yes/no questions, selects among predefined options, and scores inputs against custom criteria, returning calibrated probabilities and confidence values. With support for multiple questions per request and a 32,768-token context window, it helps developers triage support requests, guide automated workflows, and evaluate AI responses against a rubric.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/microsoft/decision-1.1>

### microsoft/mai-image-2.6

MAI-Image-2.6 is a diffusion-based generative model designed for both high-quality text-to-image synthesis and precise, controllable image-to-image editing. It progressively transforms random noise into a coherent image aligned with a given text prompt, leveraging a flow-matching loss to learn a continuous transformation between the noise distribution and the data distribution. MAI-Image-2.6 excels at precise, surgical edits with consistency - enabling users and developers to make targeted object edits, adapt layouts, update text, clean up artifacts like motion blur, and preserve visual consistency across iterations.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/microsoft/mai-image-2.6>

### microsoft/mai-image-2.6-flash

MAI-Image-2.6 is a diffusion-based generative model designed for both high-quality text-to-image synthesis and precise, controllable image-to-image editing. It progressively transforms random noise into a coherent image aligned with a given text prompt, leveraging a flow-matching loss to learn a continuous transformation between the noise distribution and the data distribution. MAI-Image-2.6 excels at precise, surgical edits with consistency - enabling users and developers to make targeted object edits, adapt layouts, update text, clean up artifacts like motion blur, and preserve visual consistency across iterations.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/microsoft/mai-image-2.6-flash>

### microsoft/mai-image-2.7

MAI-Image-2.7 is Microsoft AI's diffusion model for text-to-image generation and precise image editing, with output up to 2048x2048 and transparent backgrounds.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/microsoft/mai-image-2.7>

### microsoft/mai-image-2.7-flash

A faster, lower-cost variant of MAI-Image-2.7 with the same generation and editing capabilities, including output up to 2048x2048 and transparent backgrounds.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/microsoft/mai-image-2.7-flash>

### microsoft/mai-transcribe-2

MAI-Transcribe 2 is a multilingual speech-to-text model from Microsoft AI, ranked #1 on the FLEURS multilingual benchmark. It supports 60 languages with automatic language identification, code switching for mixed-language speech, speaker diarization, word-level timestamps, keyword biasing for domain-specific terminology, and configurable verbatim or clean transcription styles. It is suited for captions, call transcription, subtitling, accessibility, and other voice-enabled applications, and is faster than MAI-Transcribe-1.5 on long-form audio.

- **Transcription duration cost:** $0.10/hr
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/microsoft/mai-transcribe-2>

### microsoft/mai-transcribe-2-streaming

MAI-Transcribe-2-Streaming is a low-latency, "speech in, text out" realtime transcription API. Audio can be sent to the model as a continuous stream over a WebSocket connection and transcripts are returned incrementally as the speaker talks, with no need to wait for the utterance to finish. Intermediate results (aka Partials) update the current transcription; final results confirm a segment.

- **Transcription WebSocket cost:** $0.54/hr
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/microsoft/mai-transcribe-2-streaming>

### microsoft/mai-transcribe-2.5

MAI-Transcribe-2.5 is a multilingual speech-to-text model from Microsoft AI and the successor to MAI-Transcribe 2. It transcribes recorded audio for captions, call transcription, subtitling, accessibility, and other voice-enabled applications.

- **Transcription duration cost:** $0.10/hr
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/microsoft/mai-transcribe-2.5>

### microsoft/mai-voice-2

Microsoft AI's highest-fidelity text-to-speech model, with expressive multilingual voices and consistent speakers across long-form narration. Served through Azure Speech (preview).

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/microsoft/mai-voice-2>

### microsoft/mai-voice-2-flash

Microsoft AI's low-latency text-to-speech model for voice agents and assistants, with the expressive multilingual voices of MAI-Voice-2 at twice the speed.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/microsoft/mai-voice-2-flash>

### microsoft/mai-voice-2.1

MAI-Voice-2.1 is our highest-fidelity, most expressive text-to-speech model, delivering rich, natural speech across 23 languages. It extends the MAI-Voice family with broad multilingual coverage, gated instant voice cloning, and strong long-form generation capabilities. With its detailed prosody, nuanced expressiveness, and studio-grade audio quality, MAI-Voice-2.1 is ideal for experiences where maximum voice quality and fidelity are required - long-form narration, brand-defining audio etc.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/microsoft/mai-voice-2.1>

### microsoft/mai-voice-2.1-flash

MAI-Voice-2.1-Flash is a text-to-speech model built for fast, low-latency generation. It produces high- fidelity, natural, and expressive speech across 23 languages and supports gated instant voice cloning, all while being optimized for real-time responsiveness. Its human-like intonation, rhythm, and emotional nuance make it ideal for voice agents, assistants, and other interactive scenarios where latency and cost are critical.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/microsoft/mai-voice-2.1-flash>

### microsoft/microsoft-decision-1

Microsoft Decision-1 is a text decision model from Microsoft AI for classification, routing, and evaluation. It answers yes/no questions, selects among predefined options, and scores inputs against custom criteria, returning calibrated probabilities and confidence values. With support for multiple questions per request and a 32,768-token context window, it helps developers triage support requests, guide automated workflows, and evaluate AI responses against a rubric.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/microsoft/microsoft-decision-1>

### minimax/minimax-h3

H3 is a next-generation open-weights, general-purpose multimodal video model. Rather than being limited to specialized tasks such as generating, editing, or referencing, H3 understands multimodal contexts that bring together text, images, video, and audio. This enables it to interpret creative intent in a unified way and deliver more natural, coherent generation and expression.

- **Video cost:** $0.08/1M
- **Details:** <https://vercel.com/ai-gateway/models/minimax/minimax-h3>

### minimax/minimax-h3-image

MiniMax H3 Image generates images from text and edits images using up to 16 reference images. It supports custom dimensions and aspect ratios, outputs up to 20 megapixels, and JPEG, PNG, and WebP formats.

- **Details:** <https://vercel.com/ai-gateway/models/minimax/minimax-h3-image>

### minimax/minimax-h3-image-highspeed

MiniMax H3 Image Highspeed is the faster variant of MiniMax H3 Image for text-to-image generation and image editing. It supports up to 16 reference images, custom dimensions and aspect ratios, outputs up to 20 megapixels, and JPEG, PNG, and WebP formats.

- **Details:** <https://vercel.com/ai-gateway/models/minimax/minimax-h3-image-highspeed>

### minimax/minimax-h3-max

MiniMax H3 Max is a next-generation general-purpose multimodal video model ranking #1 for overall quality, prompt understanding, and aesthetics in all evaluations, while generating a 5-second video in under 3 seconds.

- **Video cost:** $0.05/1M
- **Details:** <https://vercel.com/ai-gateway/models/minimax/minimax-h3-max>

### minimax/minimax-m2.1

MiniMax 2.1 is MiniMax's latest model, optimized specifically for robustness in coding, tool use, instruction following, and long-horizon planning.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.15/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/minimax/minimax-m2.1>

### minimax/minimax-m2.5

MiniMax M2.5 is an agent-native frontier model trained explicitly to reason efficiently, decompose tasks optimally, and complete complex workflows under real-world time and cost constraints. It achieves task completion speeds comparable to or faster than leading proprietary frontier models by combining high inference throughput with reinforcement learning focused on token-efficient reasoning and better decision-making in agentic scaffolds. M2.5 is well-suited for production agents handling full-stack software projects, research and analysis workflows, long-horizon planning, and multi-tool orchestration, delivering intelligence for organizations that need both high-quality reasoning and predictable, low latency.

- **Max output tokens:** 8.2K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/minimax/minimax-m2.5>

### minimax/minimax-m3

MiniMax-M3 is a frontier-class foundation model that unites the three capabilities defining today's frontier: a 1M-token context window, frontier coding and agentic performance, and native multimodality — the first open-weight model to deliver all three in a single system.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.06/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/minimax/minimax-m3>

### minimax/minimax-m3.1-flash

MiniMax-M3.1-Flash is MiniMax's M-series language model for agent reasoning, tool use, coding, and long-context tasks, with a 1,000,000-token context window. Compared with MiniMax-M3, it adds always-on reasoning and adjustable reasoning effort, allowing developers to tune reasoning effort for different tasks.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.005/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/minimax/minimax-m3.1-flash>

### minimax/minimax-m4

MiniMax M4 is MiniMax's 3T-parameter flagship model with a 1M-token context window, built for long-horizon coding across large codebases. It reasons on every request with adjustable reasoning effort, supports tool use, and accepts text and image input.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.05/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/minimax/minimax-m4>

### mistral/codestral

Mistral's cutting-edge language model for coding released end of July 2025, Codestral specializes in low-latency, high-frequency tasks such as fill-in-the-middle (FIM), code correction and test generation.

- **Max output tokens:** 4K
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/codestral>

### mistral/codestral-embed

Code embedding model that can embed code databases and repositories to power coding assistants.

- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/codestral-embed>

### mistral/ministral-14b

Ministral 3 14B is the largest model in the Ministral 3 family, offering state-of-the-art capabilities and performance comparable to its larger Mistral Small 3.2 24B counterpart. Optimized for local deployment, it delivers high performance across diverse hardware, including local setups.

- **Max output tokens:** 256K
- **Cached input cost:** $0.02/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/ministral-14b>

### mistral/ministral-3b

A compact, efficient model for on-device tasks like smart assistants and local analytics, offering low-latency performance.

- **Max output tokens:** 4K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/ministral-3b>

### mistral/ministral-8b

A more powerful model with faster, memory-efficient inference, ideal for complex workflows and demanding edge applications.

- **Max output tokens:** 4K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/ministral-8b>

### mistral/mistral-5-flash

Mistral 5 Flash is a mixture-of-experts model from Mistral with 422B total and 24B active parameters, in preview. It always reasons, with low, high, or max effort, and supports a 1M-token context window, image and PDF input, tool calling, structured outputs, and prompt caching.

- **Max output tokens:** 262.1K
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/mistral-5-flash>

### mistral/mistral-5-nano

Mistral 5 Nano is a compact mixture-of-experts model from Mistral with 95B total and 7B active parameters, in preview. It always reasons, with low, high, or max effort, and supports a 1M-token context window, image and PDF input, tool calling, structured outputs, and prompt caching.

- **Max output tokens:** 262.1K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/mistral-5-nano>

### mistral/mistral-embed

General-purpose text embedding model for semantic search, similarity, clustering, and RAG workflows.

- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/mistral-embed>

### mistral/mistral-large-3

Mistral Large 3 2512 is Mistral’s most capable model to date. It has a sparse mixture-of-experts architecture with 41B active parameters (675B total).

- **Max output tokens:** 256K
- **Cached input cost:** $0.05/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/mistral-large-3>

### mistral/mistral-large-4

Mistral Large 4 is Mistral AI's open-weight, natively multimodal model, available in public preview with 1.05 trillion total parameters and 49 billion active parameters. It leads aggregated benchmarks among open-weight models from the US and Europe, with strengths in cyber defense, manufacturing, finance, and visual grounding. This model uses the latest weights from Mistral.

- **Max output tokens:** 262.1K
- **Cached input cost:** $0.07/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/mistral-large-4>

### mistral/mistral-medium-3.5

Mistral's frontier-class multimodal model optimized for agentic and coding use cases.

- **Max output tokens:** 256K
- **Cached input cost:** $0.15/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/mistral-medium-3.5>

### mistral/mistral-nemo

12B model trained jointly by Mistral AI and NVIDIA, it significantly outperforms existing models smaller or similar in size.

- **Max output tokens:** 131.1K
- **Details:** <https://vercel.com/ai-gateway/models/mistral/mistral-nemo>

### mistral/mistral-small

Mistral Small currently runs Mistral Small 4, a multimodal model combining instruction following, reasoning, and coding with a 262,144-token context window.

- **Max output tokens:** 4K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/mistral-small>

### mistral/voxtral-mini-transcribe-3

Fast, cost-efficient multilingual transcription with speaker diarization and vocabulary biasing, designed for high-volume audio processing.

- **Transcription duration cost:** $0.21/hr
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/voxtral-mini-transcribe-3>

### mistral/voxtral-mini-transcribe-3.1

Fast, cost-efficient multilingual transcription in 54 languages with speaker diarization, named speaker references, language hints and vocabulary biasing, designed for high-volume audio processing.

- **Transcription duration cost:** $0.21/hr
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/voxtral-mini-transcribe-3.1>

### mistral/voxtral-mini-transcribe-realtime-3.1

Realtime streaming transcription in 46 languages and dialects with sub-500ms latency, end-of-turn detection, on-demand flush, language hints and context biasing, for live captions and voice agents. Streaming only.

- **Transcription WebSocket cost:** $0.48/hr
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/voxtral-mini-transcribe-realtime-3.1>

### mistral/voxtral-mini-tts-3

Generates natural, expressive speech with preset or cloned voices and inline controls for emotion and pace.

- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/voxtral-mini-tts-3>

### mistral/voxtral-mini-tts-3.1

Generates natural, expressive speech in 39 languages and 50+ dialects with 43 preset or cloned voices and inline controls for emotion, pace and pauses.

- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/voxtral-mini-tts-3.1>

### mistral/voxtral-small-transcribe-3

Mistral’s flagship transcription model, optimized for multilingual accuracy, speaker diarization, and domain-specific vocabulary.

- **Transcription duration cost:** $0.24/hr
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/voxtral-small-transcribe-3>

### mistral/voxtral-small-transcribe-3.1

Mistral's flagship transcription model, optimized for multilingual accuracy in 54 languages, speaker diarization with named speaker references, language hints and domain-specific vocabulary.

- **Transcription duration cost:** $0.24/hr
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/mistral/voxtral-small-transcribe-3.1>

### mixedbread/toast-1

Built for knowledge-intensive questions, multi-step retrieval, and evidence synthesis. Toast 1 can work with any backend exposed through function calling.

- **Max output tokens:** 4K
- **Cached input cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/mixedbread/toast-1>

### modaic/mo

Mo is Modaic's System One decision model for zero-shot judgments over text, JSON, and images. It answers boolean, choice, and score questions with typed answers, per-option probabilities, and calibrated confidence, supporting classification, routing, rubric scoring, and review workflows. It reads a 262,144-token context and up to four images per request.

- **Details:** <https://vercel.com/ai-gateway/models/modaic/mo>

### moonshotai/kimi-k2.5

kimi-k2.5 is Kimi's most versatile model to date, featuring a native multimodal architecture that supports both visual and text input, thinking and non-thinking modes, and dialogue and agent tasks.

- **Max output tokens:** 256K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/moonshotai/kimi-k2.5>

### moonshotai/kimi-k2.6

Kimi K2.6 demonstrates particularly strong performance in long-horizon coding tasks and produces professional-grade design with code and vision.

- **Max output tokens:** 262.1K
- **Cached input cost:** $0.16/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/moonshotai/kimi-k2.6>

### moonshotai/kimi-k2.7-code

Kimi-K2.7-Code is a coding model from Moonshot AI. It has  improved coding & agent performance over K2.6, more reasoning efficiency with less overthinking, and improved instruction following for long-horizon coding.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.19/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/moonshotai/kimi-k2.7-code>

### moonshotai/kimi-k2.7-code-highspeed

Kimi K2.7 Code HighSpeed is the high-speed version of Kimi K2.7 Code, the same model as Kimi K2.7 Code, but with an output speed of approximately 180 Tokens/s and up to 260 Tokens/s in short context scenarios, delivering a more extreme coding experience.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.38/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/moonshotai/kimi-k2.7-code-highspeed>

### moonshotai/kimi-k3

Kimi’s flagship model for long-horizon coding and end-to-end knowledge work, with a 1M-token context window.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.12/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Token Pass:** included
- **Details:** <https://vercel.com/ai-gateway/models/moonshotai/kimi-k3>

### moonshotai/kimi-k3-fast

Fast version of Kimi’s flagship model for long-horizon coding and end-to-end knowledge work, with a 1M-token context window.

- **Max output tokens:** 1M
- **Cached input cost:** $0.45/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/moonshotai/kimi-k3-fast>

### moonshotai/kimi-k3.1-pro

Kimi K3.1 Pro is a frontier model from Moonshot AI for complex reasoning, coding, and agentic workflows, with support for vision, tool use, structured outputs, and long-context tasks.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.09/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Token Pass:** included
- **Details:** <https://vercel.com/ai-gateway/models/moonshotai/kimi-k3.1-pro>

### moonshotai/kimi-k3.1-pro-highspeed

Kimi K3.1 Pro Highspeed is the high-speed variant of Moonshot AI’s frontier Kimi K3.1 Pro model for complex reasoning, coding, and agentic workflows, with vision, tool use, structured outputs, and long-context support.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/moonshotai/kimi-k3.1-pro-highspeed>

### morph/morph-v3-fast

Morph offers a specialized AI model that applies code changes suggested by frontier models (like Claude or GPT-4o) to your existing code files FAST - 4500+ tokens/second. It acts as the final step in the AI coding workflow. Supports 16k input tokens and 16k output tokens.

- **Max output tokens:** 16.4K
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/morph/morph-v3-fast>

### morph/morph-v3-large

Morph offers a specialized AI model that applies code changes suggested by frontier models (like Claude or GPT-4o) to your existing code files FAST - 2500+ tokens/second. It acts as the final step in the AI coding workflow. Supports 16k input tokens and 16k output tokens.

- **Max output tokens:** 16.4K
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/morph/morph-v3-large>

### nace-ai/drex-max-v2

Drex Max v2 is Nace AI's multimodal evaluation model for boolean, choice, and score questions over text and images. It returns structured answers and probability distributions, with gains over v1.2 on expert questions, tool selection, and agent run review. Its 262,144-token limit applies to the whole packed request, including shared state, images, all questions, formatting, and decision markers.

- **Details:** <https://vercel.com/ai-gateway/models/nace-ai/drex-max-v2>

### nvidia/nemotron-3-super-120b-a12b

NVIDIA Nemotron 3 Super is a 120B-parameter open hybrid MoE model, activating just 12B parameters for maximum compute efficiency and accuracy in complex multi-agent applications. It delivers up to 7x higher throughput, providing fast, cost-efficient inference for agentic tasks. Additionally, a long context window gives the model long-term memory, preventing AI agents from losing focus on long, multi-step tasks and ensuring high-accuracy results. Fully open with weights, datasets, and recipes, Super allows easy customization and secure deployment anywhere.

- **Max output tokens:** 32K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/nvidia/nemotron-3-super-120b-a12b>

### nvidia/nemotron-3-ultra-550b-a55b

A 550B parameter (55B active) open reasoning model from NVIDIA, built for long-running agent workflows. It uses a hybrid Mamba-Transformer MoE architecture and supports a 1M token context window.

- **Max output tokens:** 262K
- **Cached input cost:** $0.10/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/nvidia/nemotron-3-ultra-550b-a55b>

### nvidia/nemotron-3.5-lightning

NVIDIA Nemotron 3.5 Lightning is NVIDIA's fastest open model for always-on agents and high-volume specialized tasks. It delivers a substantial leap in agentic capability over its predecessor Nemotron 3 Nano, with up to 4x higher throughput on a 1M-token context.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.03/1M
- **Details:** <https://vercel.com/ai-gateway/models/nvidia/nemotron-3.5-lightning>

### nvidia/nemotron-3.5-lightning-free

Nemotron 3.5 Lightning is an open-weight reasoning and chat model for long-running agents, sub-agent work, chatbots, and RAG systems. The model has 30B parameters with 3B active per token, in a hybrid Mixture-of-Experts design that interleaves Mamba-2 and MoE layers with a few attention layers. It has a 1M token context window and supports tool calling and structured outputs. The provider may retain prompts and responses for model improvement.

- **Max output tokens:** 65K
- **Details:** <https://vercel.com/ai-gateway/models/nvidia/nemotron-3.5-lightning-free>

### nvidia/nemotron-3.5-super-vl

NVIDIA Nemotron 3.5 Super VL is a vision-language model for reasoning, coding, tool use, and document understanding. Its hybrid Mamba-2, attention, and Mixture-of-Experts architecture has 120B total parameters with 12B active per token. Baseten serves text and image inputs with up to one million tokens of context for long conversations and agent workflows.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.02/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/nvidia/nemotron-3.5-super-vl>

### nvidia/nemotron-nano-12b-v2-vl

The model is an auto-regressive vision language model that uses an optimized transformer architecture. The model enables multi-image reasoning and video understanding, along with strong document intelligence, visual Q&A and summarization capabilities.

- **Max output tokens:** 131.1K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/nvidia/nemotron-nano-12b-v2-vl>

### nvidia/nemotron-nano-9b-v2

NVIDIA-Nemotron-Nano-9B-v2 is a large language model (LLM) trained from scratch by NVIDIA, and designed as a unified model for both reasoning and non-reasoning tasks. It responds to user queries and tasks by first generating a reasoning trace and then concluding with a final response. The model's reasoning capabilities can be controlled via a system prompt. If the user prefers the model to provide its final answer without intermediate reasoning traces, it can be configured to do so.\

- **Max output tokens:** 131.1K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/nvidia/nemotron-nano-9b-v2>

### openai/gpt-4.1

GPT 4.1 is OpenAI's flagship model for complex tasks. It is well suited for problem solving across domains.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-4.1>

### openai/gpt-4.1-fast

GPT 4.1 is OpenAI's flagship model for complex tasks. It is well suited for problem solving across domains.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.88/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-4.1-fast>

### openai/gpt-4.1-mini

GPT 4.1 mini provides a balance between intelligence, speed, and cost that makes it an attractive model for many use cases.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.10/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-4.1-mini>

### openai/gpt-4.1-mini-fast

GPT 4.1 mini provides a balance between intelligence, speed, and cost that makes it an attractive model for many use cases.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.17/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-4.1-mini-fast>

### openai/gpt-4.1-nano

GPT-4.1 nano is the fastest, most cost-effective GPT 4.1 model.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-4.1-nano>

### openai/gpt-4o

GPT-4o from OpenAI has broad general knowledge and domain expertise allowing it to follow complex instructions in natural language and solve difficult problems accurately. It matches GPT-4 Turbo performance with a faster and cheaper API.

- **Max output tokens:** 16.4K
- **Cached input cost:** $1.25/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-4o>

### openai/gpt-4o-fast

GPT-4o from OpenAI has broad general knowledge and domain expertise allowing it to follow complex instructions in natural language and solve difficult problems accurately. It matches GPT-4 Turbo performance with a faster and cheaper API.

- **Max output tokens:** 16.4K
- **Cached input cost:** $2.13/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-4o-fast>

### openai/gpt-4o-mini

GPT-4o mini from OpenAI is their most advanced and cost-efficient small model. It is multi-modal (accepting text or image inputs and outputting text) and has higher intelligence than gpt-3.5-turbo but is just as fast.

- **Max output tokens:** 16.4K
- **Cached input cost:** $0.07/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-4o-mini>

### openai/gpt-4o-mini-fast

GPT-4o mini from OpenAI is their most advanced and cost-efficient small model. It is multi-modal (accepting text or image inputs and outputting text) and has higher intelligence than gpt-3.5-turbo but is just as fast.

- **Max output tokens:** 16.4K
- **Cached input cost:** $0.13/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-4o-mini-fast>

### openai/gpt-4o-mini-transcribe

GPT-4o mini Transcribe is a speech-to-text model that uses GPT-4o mini to transcribe audio. It offers improvements to word error rate and better language recognition and accuracy compared to original Whisper models. Use it for more accurate transcripts.

- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-4o-mini-transcribe>

### openai/gpt-4o-transcribe

GPT-4o Transcribe is a speech-to-text model that uses GPT-4o to transcribe audio. It offers improvements to word error rate and better language recognition and accuracy compared to original Whisper models. Use it for more accurate transcripts.

- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-4o-transcribe>

### openai/gpt-5

GPT-5 is OpenAI's flagship language model that excels at complex reasoning, broad real-world knowledge, code-intensive, and multi-step agentic tasks.

- **Max output tokens:** 128K
- **Cached input cost:** $0.13/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5>

### openai/gpt-5-codex

GPT-5-Codex is a version of GPT-5 optimized for agentic coding tasks in Codex or similar environments.

- **Max output tokens:** 128K
- **Cached input cost:** $0.13/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5-codex>

### openai/gpt-5-mini

GPT-5 mini is a cost optimized model that excels at reasoning/chat tasks. It offers an optimal balance between speed, cost, and capability.

- **Max output tokens:** 128K
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5-mini>

### openai/gpt-5-nano

GPT-5 nano is a high throughput model that excels at simple instruction or classification tasks.

- **Max output tokens:** 128K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5-nano>

### openai/gpt-5.1-codex

GPT-5.1-Codex is a version of GPT-5.1 optimized for agentic coding tasks in Codex or similar environments.

- **Max output tokens:** 128K
- **Cached input cost:** $0.13/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.1-codex>

### openai/gpt-5.1-codex-max

GPT‑5.1-Codex-Max is purpose-built for agentic coding.

- **Max output tokens:** 128K
- **Cached input cost:** $0.13/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.1-codex-max>

### openai/gpt-5.1-codex-mini

GPT-5.1 Codex mini is a smaller, faster, and cheaper version of GPT-5.1 Codex.

- **Max output tokens:** 128K
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.1-codex-mini>

### openai/gpt-5.1-thinking

An upgraded version of GPT-5 that adapts thinking time more precisely to the question to spend more time on complex questions and respond more quickly to simpler tasks.

- **Max output tokens:** 128K
- **Cached input cost:** $0.13/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.1-thinking>

### openai/gpt-5.1-thinking-fast

An upgraded version of GPT-5 that adapts thinking time more precisely to the question to spend more time on complex questions and respond more quickly to simpler tasks.

- **Max output tokens:** 128K
- **Cached input cost:** $0.25/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.1-thinking-fast>

### openai/gpt-5.2

GPT-5.2 is OpenAI's best general-purpose model, part of the GPT-5 flagship model family. It's their most intelligent model yet for both general and agentic tasks.

- **Max output tokens:** 128K
- **Cached input cost:** $0.17/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.2>

### openai/gpt-5.2-codex

GPT‑5.2-Codex is a version of GPT‑5.2⁠ further optimized for agentic coding in Codex, including improvements on long-horizon work through context compaction, stronger performance on large code changes like refactors and migrations, improved performance in Windows environments, and significantly stronger cybersecurity capabilities.

- **Max output tokens:** 128K
- **Cached input cost:** $0.17/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.2-codex>

### openai/gpt-5.2-fast

GPT-5.2 is OpenAI's best general-purpose model, part of the GPT-5 flagship model family. It's their most intelligent model yet for both general and agentic tasks.

- **Max output tokens:** 128K
- **Cached input cost:** $0.35/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.2-fast>

### openai/gpt-5.2-pro

Version of GPT-5.2 that produces smarter and more precise responses.

- **Max output tokens:** 128K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.2-pro>

### openai/gpt-5.3-codex

GPT-5.3-Codex advances both the frontier coding performance of GPT‑5.2-Codex and the reasoning and professional knowledge capabilities of GPT‑5.2, together in one model, which is also 25% faster. This enables it to take on long-running tasks that involve research, tool use, and complex execution.

- **Max output tokens:** 128K
- **Cached input cost:** $0.17/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.3-codex>

### openai/gpt-5.3-codex-fast

GPT-5.3-Codex advances both the frontier coding performance of GPT‑5.2-Codex and the reasoning and professional knowledge capabilities of GPT‑5.2, together in one model, which is also 25% faster. This enables it to take on long-running tasks that involve research, tool use, and complex execution.

- **Max output tokens:** 128K
- **Cached input cost:** $0.35/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.3-codex-fast>

### openai/gpt-5.4

GPT-5.4 is OpenAI's best general-purpose model, part of the GPT-5 flagship model family. It's their most intelligent model yet for both general and agentic tasks.

- **Max output tokens:** 128K
- **Cached input cost:** $0.25/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.4>

### openai/gpt-5.4-fast

GPT-5.4 is OpenAI's best general-purpose model, part of the GPT-5 flagship model family. It's their most intelligent model yet for both general and agentic tasks.

- **Max output tokens:** 128K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.4-fast>

### openai/gpt-5.4-mini

GPT-5.4 Mini brings the strengths of GPT-5.4 to a faster, more efficient model designed for high-volume workloads.

- **Max output tokens:** 128K
- **Cached input cost:** $0.07/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.4-mini>

### openai/gpt-5.4-mini-fast

GPT-5.4 Mini brings the strengths of GPT-5.4 to a faster, more efficient model designed for high-volume workloads.

- **Max output tokens:** 128K
- **Cached input cost:** $0.15/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.4-mini-fast>

### openai/gpt-5.4-nano

GPT-5.4 Nano is designed for tasks where speed and cost matter most like classification, data extraction, ranking, and sub-agents.

- **Max output tokens:** 128K
- **Cached input cost:** $0.02/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.4-nano>

### openai/gpt-5.4-pro

GPT-5.4 Pro uses more compute to think harder and provide consistently better answers. It's designed to tackle tough problems.

- **Max output tokens:** 128K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.4-pro>

### openai/gpt-5.5

GPT‑5.5 understands what you’re trying to do faster and can carry more of the work itself. It excels at writing and debugging code, researching online, analyzing data, creating documents and spreadsheets, operating software, and moving across tools until a task is finished. Instead of carefully managing every step, you can give GPT‑5.5 a messy, multi-part task and trust it to plan, use tools, check its work, navigate through ambiguity, and keep going.

- **Max output tokens:** 272K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.5>

### openai/gpt-5.5-fast

GPT‑5.5 understands what you’re trying to do faster and can carry more of the work itself. It excels at writing and debugging code, researching online, analyzing data, creating documents and spreadsheets, operating software, and moving across tools until a task is finished. Instead of carefully managing every step, you can give GPT‑5.5 a messy, multi-part task and trust it to plan, use tools, check its work, navigate through ambiguity, and keep going.

- **Max output tokens:** 128K
- **Cached input cost:** $1.25/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.5-fast>

### openai/gpt-5.5-pro



- **Max output tokens:** 128K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.5-pro>

### openai/gpt-5.6-luna

GPT-5.6 Luna is a fast, affordable GPT-5.6 model that brings strong capability at the lowest cost in the series.

- **Max output tokens:** 128K
- **Cached input cost:** $0.02/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.6-luna>

### openai/gpt-5.6-luna-fast

GPT-5.6 Luna is a fast, affordable GPT-5.6 model that brings strong capability at the lowest cost in the series.

- **Max output tokens:** 128K
- **Cached input cost:** $0.04/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.6-luna-fast>

### openai/gpt-5.6-sol

GPT-5.6 Sol is the flagship of OpenAI's GPT-5.6 series, its most capable model for long-horizon agentic work across coding, biology, and cybersecurity.

- **Max output tokens:** 128K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.6-sol>

### openai/gpt-5.6-sol-fast

GPT-5.6 Sol is the flagship of OpenAI's GPT-5.6 series, its most capable model for long-horizon agentic work across coding, biology, and cybersecurity.

- **Max output tokens:** 128K
- **Cached input cost:** $1.00/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.6-sol-fast>

### openai/gpt-5.6-terra

GPT-5.6 Terra is a balanced GPT-5.6 model for everyday work, with performance comparable to the previous generation at half the cost.

- **Max output tokens:** 128K
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.6-terra>

### openai/gpt-5.6-terra-fast

GPT-5.6 Terra is a balanced GPT-5.6 model for everyday work, with performance comparable to the previous generation at half the cost.

- **Max output tokens:** 128K
- **Cached input cost:** $0.40/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-5.6-terra-fast>

### openai/gpt-6-astra

GPT-6 Astra is OpenAI's most capable model for complex reasoning, coding, computer use, research, and document creation.

- **Max output tokens:** 128K
- **Cached input cost:** $1.00/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6-astra>

### openai/gpt-6-astra-fast

GPT-6 Astra is OpenAI's most capable model for complex reasoning, coding, computer use, research, and document creation.

- **Max output tokens:** 128K
- **Cached input cost:** $2.00/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6-astra-fast>

### openai/gpt-6-luna

GPT-6 Luna is OpenAI's efficient reasoning model for focused, high-volume tasks. It accepts text and images, generates text, and supports a 1,050,000-token context window with up to 128,000 output tokens. Configurable reasoning effort, structured outputs, prompt caching, and Responses API tools support cost-sensitive applications, coding tasks, and automated workflows.

- **Max output tokens:** 128K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6-luna>

### openai/gpt-6-luna-decisions

GPT-6 Luna Decisions evaluates classification and scoring questions against shared text and image input using OpenAI's Decisions API. It supports predicate, choice, and score questions with probabilities and confidence values.

- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6-luna-decisions>

### openai/gpt-6-luna-fast

GPT-6 Luna is OpenAI's efficient reasoning model for focused, high-volume tasks. It accepts text and images, generates text, and supports a 1,050,000-token context window with up to 128,000 output tokens. Configurable reasoning effort, structured outputs, prompt caching, and Responses API tools support cost-sensitive applications, coding tasks, and automated workflows.

- **Max output tokens:** 128K
- **Cached input cost:** $0.02/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6-luna-fast>

### openai/gpt-6-sol

GPT-6 Sol is OpenAI's reasoning model for complex coding and agentic workflows. It accepts text and images, generates text, and supports a 1,050,000-token context window with up to 128,000 output tokens. Configurable reasoning effort, structured outputs, prompt caching, and Responses API tools make it suited to software development and multi-step automation.

- **Max output tokens:** 128K
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6-sol>

### openai/gpt-6-sol-fast

GPT-6 Sol is OpenAI's reasoning model for complex coding and agentic workflows. It accepts text and images, generates text, and supports a 1,050,000-token context window with up to 128,000 output tokens. Configurable reasoning effort, structured outputs, prompt caching, and Responses API tools make it suited to software development and multi-step automation.

- **Max output tokens:** 128K
- **Cached input cost:** $0.40/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6-sol-fast>

### openai/gpt-6.1-sol

GPT-6.1 Sol is OpenAI's reasoning model for complex coding, computer use, and professional work. It accepts text and images, generates text, and supports a 1,050,000-token context window with up to 128,000 output tokens. Configurable reasoning effort, structured outputs, prompt caching, and Responses API tools support multi-step workflows.

- **Max output tokens:** 128K
- **Cached input cost:** $0.10/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6.1-sol>

### openai/gpt-6.1-sol-fast

GPT-6.1 Sol is OpenAI's reasoning model for complex coding, computer use, and professional work. It accepts text and images, generates text, and supports a 1,050,000-token context window with up to 128,000 output tokens. Configurable reasoning effort, structured outputs, prompt caching, and Responses API tools support multi-step workflows.

- **Max output tokens:** 128K
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6.1-sol-fast>

### openai/gpt-6.1-terra

GPT-6.1 Terra is OpenAI’s model for visual reasoning, precise computer use, and natural writing. It accepts text and images and generates text, with configurable reasoning effort, structured outputs, tool calling through the Responses API, and implicit and explicit prompt caching.

- **Max output tokens:** 128K
- **Cached input cost:** $0.05/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6.1-terra>

### openai/gpt-6.1-terra-fast

GPT-6.1 Terra is OpenAI’s model for visual reasoning, precise computer use, and natural writing. It accepts text and images and generates text, with configurable reasoning effort, structured outputs, tool calling through the Responses API, and implicit and explicit prompt caching.

- **Max output tokens:** 128K
- **Cached input cost:** $0.10/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6.1-terra-fast>

### openai/gpt-6.2-astra

GPT-6.2 Astra is OpenAI's frontier reasoning model for coding and professional work. It can build and revise software, use a computer, and work with documents. It accepts text and images, generates text, and supports a 1,050,000-token context window with up to 128,000 output tokens, along with structured outputs, prompt caching, and Responses API tools such as web search.

- **Max output tokens:** 128K
- **Cached input cost:** $0.40/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6.2-astra>

### openai/gpt-6.2-astra-fast

GPT-6.2 Astra is OpenAI's frontier reasoning model for coding and professional work. It can build and revise software, use a computer, and work with documents. It accepts text and images, generates text, and supports a 1,050,000-token context window with up to 128,000 output tokens, along with structured outputs, prompt caching, and Responses API tools such as web search.

- **Max output tokens:** 128K
- **Cached input cost:** $0.80/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6.2-astra-fast>

### openai/gpt-6.2-sol

GPT-6.2 Sol is OpenAI's reasoning model for text, images, and tool use. It accepts text and images, generates text, and supports a 1,050,000-token context window with up to 128,000 output tokens. Structured outputs, prompt caching, and Responses API tools such as web search and computer use support multi-step workflows.

- **Max output tokens:** 128K
- **Cached input cost:** $0.10/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6.2-sol>

### openai/gpt-6.2-sol-fast

GPT-6.2 Sol is OpenAI's reasoning model for text, images, and tool use. It accepts text and images, generates text, and supports a 1,050,000-token context window with up to 128,000 output tokens. Structured outputs, prompt caching, and Responses API tools such as web search and computer use support multi-step workflows.

- **Max output tokens:** 128K
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6.2-sol-fast>

### openai/gpt-6.3-astra

GPT-6.3 Astra is OpenAI's flagship reasoning model for complex coding, visual design, and research. It can follow a project's conventions, check its work, and try a different approach when a check fails. It accepts text and images, generates text, and supports a 1,050,000-token context window with up to 128,000 output tokens, along with structured outputs, prompt caching, and Responses API tools such as web search.

- **Max output tokens:** 128K
- **Cached input cost:** $0.40/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6.3-astra>

### openai/gpt-6.3-astra-fast

GPT-6.3 Astra is OpenAI's flagship reasoning model for complex coding, visual design, and research. It can follow a project's conventions, check its work, and try a different approach when a check fails. It accepts text and images, generates text, and supports a 1,050,000-token context window with up to 128,000 output tokens, along with structured outputs, prompt caching, and Responses API tools such as web search.

- **Max output tokens:** 128K
- **Cached input cost:** $0.80/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-6.3-astra-fast>

### openai/gpt-image-2

GPT Image 2 is OpenAI's state-of-the-art image generation model for fast, high-quality image generation and editing. It supports flexible image sizes and high-fidelity image inputs.

- **Cached input cost:** $1.25/1M
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-image-2>

### openai/gpt-image-2.5-flare

GPT Image 2.5 Flare generates images from text and image inputs, optimized for fast, high-quality everyday image generation.

- **Cached input cost:** $1.25/1M
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-image-2.5-flare>

### openai/gpt-image-2.5-sunburst

GPT Image 2.5 Sunburst generates and edits images from text and image inputs, with a focus on precise editing.

- **Cached input cost:** $1.25/1M
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-image-2.5-sunburst>

### openai/gpt-image-2.6-flare

GPT Image 2.6 Flare is an OpenAI image generation and editing model for interactive workflows using text and image inputs.

- **Cached input cost:** $1.25/1M
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-image-2.6-flare>

### openai/gpt-image-2.6-sunburst

GPT Image 2.6 Sunburst is an OpenAI image generation model that creates and edits images from text and image inputs.

- **Cached input cost:** $1.25/1M
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-image-2.6-sunburst>

### openai/gpt-live-1

Our premier model for natural, expressive voice conversations with smooth interruption handling.

- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-live-1>

### openai/gpt-live-1.1

GPT-Live-1.1 is OpenAI's full-duplex voice model for multilingual conversations. It can listen while it speaks, transcribes speech more accurately than GPT-Live-1, and keeps a more consistent accent and voice across languages, with function calling and delegation of reasoning or tool use to a backend.

- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-live-1.1>

### openai/gpt-live-1.2

GPT-Live-1.2 is OpenAI's full-duplex voice model. It can listen while it speaks, reasons through spoken requests and follows instructions more reliably than GPT-Live-1.1, and sounds more natural across languages, with adjustable speech eagerness and delegation of reasoning or tool use to a backend.

- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-live-1.2>

### openai/gpt-live-transcribe

GPT Live Transcribe is a low-latency streaming speech-to-text model for live audio, with tunable latency, context, keyword hints, and multiple language hints. Priced by audio duration.

- **Transcription duration cost:** $1.02/hr
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-live-transcribe>

### openai/gpt-oss-120b

Extremely capable general-purpose LLM with strong, controllable reasoning capabilities

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.35/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-oss-120b>

### openai/gpt-oss-20b

A compact, open-weight language model optimized for low-latency and resource-constrained environments, including local and edge deployments.

- **Max output tokens:** 32.8K
- **Cached input cost:** $0.02/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-oss-20b>

### openai/gpt-oss-safeguard-120b

GPT OSS Safeguard 120B is OpenAI’s open-weight safety model for content moderation and guardrail enforcement. It helps teams evaluate content against custom safety policies and build scalable, adaptable protections for production AI applications.

- **Max output tokens:** 16K
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-oss-safeguard-120b>

### openai/gpt-oss-safeguard-20b

OpenAI's first open weight reasoning model specifically trained for safety classification tasks. Fine-tuned from GPT-OSS, this model helps classify text content based on customizable policies, enabling bring-your-own-policy Trust & Safety AI where your own taxonomy, definitions, and thresholds guide classification decisions.

- **Max output tokens:** 65.5K
- **Cached input cost:** $0.09/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-oss-safeguard-20b>

### openai/gpt-realtime-1.5

GPT-Realtime-1.5 is our flagship audio model for voice agents and customer support.

- **Cached input cost:** $0.40/1M
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-realtime-1.5>

### openai/gpt-realtime-2

GPT Realtime 2 is our most capable realtime voice model. It supports speech-to-speech interactions with configurable reasoning effort, stronger instruction following, and more reliable tool use for complex voice-agent workflows.

- **Cached input cost:** $0.40/1M
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-realtime-2>

### openai/gpt-realtime-2.1

GPT-Realtime-2.1 updates GPT-Realtime-2 with improved alphanumeric recognition, silence and noise handling, and interruption behavior. It supports speech-to-speech interactions with configurable reasoning effort, instruction following, and tool use for complex voice-agent workflows.

- **Max output tokens:** 32K
- **Cached input cost:** $0.40/1M
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-realtime-2.1>

### openai/gpt-realtime-mini

GPT-Realtime mini is capable of responding to audio and text inputs in realtime over WebRTC, WebSocket, or SIP connections.

- **Cached input cost:** $0.06/1M
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-realtime-mini>

### openai/gpt-realtime-whisper

GPT Realtime Whisper is a streaming speech-to-text model for applications that need low-latency transcript deltas from live audio. It is designed for realtime use cases where developers need to tune latency and accuracy. GPT Realtime Whisper is priced by audio duration rather than text tokens.

- **Transcription duration cost:** $1.02/hr
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-realtime-whisper>

### openai/gpt-transcribe

GPT Transcribe is a high-accuracy speech-to-text model for completed audio files, streamed file transcripts, and committed turns in Realtime sessions. It supports context, keyword hints, and multiple language hints. Priced by audio duration.

- **Transcription duration cost:** $0.27/hr
- **Details:** <https://vercel.com/ai-gateway/models/openai/gpt-transcribe>

### openai/o3-mini

o3-mini is OpenAI's most recent small reasoning model, providing high intelligence at the same cost and latency targets of o1-mini.

- **Max output tokens:** 100K
- **Cached input cost:** $0.55/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/o3-mini>

### openai/text-embedding-3-large

OpenAI's most capable embedding model for both english and non-english tasks.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/text-embedding-3-large>

### openai/text-embedding-3-small

OpenAI's improved, more performant version of their ada embedding model.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/text-embedding-3-small>

### openai/text-embedding-ada-002

OpenAI's legacy text embedding model.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/openai/text-embedding-ada-002>

### openai/tts-1

TTS is a model that converts text to natural sounding spoken text.

- **Details:** <https://vercel.com/ai-gateway/models/openai/tts-1>

### openai/tts-1-hd

TTS is a model that converts text to natural sounding spoken text. The tts-1-hd model is optimized for high quality text-to-speech use cases.

- **Details:** <https://vercel.com/ai-gateway/models/openai/tts-1-hd>

### openai/whisper-1

Whisper is a general-purpose speech recognition model, trained on a large dataset of diverse audio. You can also use it as a multitask model to perform multilingual speech recognition as well as speech translation and language identification.

- **Transcription duration cost:** $0.36/hr
- **Details:** <https://vercel.com/ai-gateway/models/openai/whisper-1>

### paperinstruments/ultramarine-1-flash

Ultramarine 1 Flash is an open-weight multimodal reasoning model from Paper Instruments, post-trained from GLM-5.3 Flash for knowledge work in enterprise operations, finance, law, and consulting. It supports long-context document analysis and agentic workflows.

- **Max output tokens:** 131K
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/paperinstruments/ultramarine-1-flash>

### parallel/parallel-decisions-fast

Decisions Fast is Parallel AI’s evaluation model for fast classification and scoring grounded in live web evidence. It answers yes/no, multiple-choice, and ordered scoring questions with probabilities and citations. Each request supports up to 100 related questions sharing the same context and retrieved evidence, with flat per-request pricing.

- **Details:** <https://vercel.com/ai-gateway/models/parallel/parallel-decisions-fast>

### parallel/search

Search the web with Parallel's Search API for LLM-optimized excerpts. Every mode costs the same ($5 per 1,000 searches, plus $1 per 1,000 results beyond 10): turbo and fast trade excerpt depth for lower latency (turbo supports English and Japanese only), basic is the balanced default, and advanced is the most thorough. Legacy one-shot and agentic modes still work, running as basic and advanced.

- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/parallel/search>

### particle/particle-1

Particle-1 is Particle AI’s model for agentic coding and software engineering, post-trained on DeepSeek V4.1 Flash to complete tasks with fewer tokens. It supports text and image inputs, reasoning, tool use, and implicit prompt caching.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/particle/particle-1>

### perplexity/pplx-decider-flash-v1.2

Perplexity Decider Flash V1.2 is a 4B multimodal decision model for high-volume classification, routing, labeling, and filtering. It evaluates text, structured JSON, and images against yes/no questions, custom choices, and ordered rubrics, returning typed answers with probabilities. It supports a 256K context window.

- **Details:** <https://vercel.com/ai-gateway/models/perplexity/pplx-decider-flash-v1.2>

### perplexity/pplx-decider-flash-v1.3

Perplexity Decider Flash V1.3 is a multimodal decision model for high-volume classification, routing, labeling, and filtering. It evaluates text, structured JSON, and images against yes/no questions, custom choices, and ordered rubrics, returning typed answers with probabilities. It supports a 256K context window.

- **Details:** <https://vercel.com/ai-gateway/models/perplexity/pplx-decider-flash-v1.3>

### perplexity/pplx-decider-v1.2

Perplexity Decider V1.2 is a 27B multimodal decision model for classification, routing, and scoring. It evaluates text, structured JSON, and images against yes/no questions, custom choices, and ordered rubrics, returning typed answers with probabilities. It supports multiple questions over shared content and a 256K context window.

- **Details:** <https://vercel.com/ai-gateway/models/perplexity/pplx-decider-v1.2>

### perplexity/pplx-decider-v1.3

Perplexity Decider V1.3 is a multimodal decision model for classification, routing, and scoring. It evaluates text, structured JSON, and images against yes/no questions, custom choices, and ordered rubrics, returning typed answers with probabilities. It supports multiple questions over shared content and a 256K context window.

- **Details:** <https://vercel.com/ai-gateway/models/perplexity/pplx-decider-v1.3>

### perplexity/pplx-embed-v1-0.6b

pplx-embed-v1 is a state-of-the-art text embedding model optimized for real-world, web-scale retrieval tasks.

- **Details:** <https://vercel.com/ai-gateway/models/perplexity/pplx-embed-v1-0.6b>

### perplexity/pplx-embed-v1-4b

pplx-embed-v1 is a state-of-the-art text embedding model optimized for real-world, web-scale retrieval tasks.

- **Details:** <https://vercel.com/ai-gateway/models/perplexity/pplx-embed-v1-4b>

### perplexity/search

Search the web using Perplexity's Search API for real-time information, news, research papers, and articles. Provides ranked search results with advanced filtering options including domain, language, date range, and recency filters.

- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/perplexity/search>

### perplexity/sonar

Perplexity's lightweight offering with search grounding, quicker and cheaper than Sonar Pro.

- **Max output tokens:** 8K
- **Details:** <https://vercel.com/ai-gateway/models/perplexity/sonar>

### quiverai/arrow-2

SVG generation model with agentic refinement and tool calling.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.40/1M
- **Details:** <https://vercel.com/ai-gateway/models/quiverai/arrow-2>

### quiverai/arrow-2-telos

Higher-refinement Arrow 2 variant combining Arrow's speed with frontier-model reasoning.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.60/1M
- **Details:** <https://vercel.com/ai-gateway/models/quiverai/arrow-2-telos>

### quiverai/arrow-2.5

Preview SVG generation model from QuiverAI that generates, edits, vectorizes and animates SVGs, including icon generation and editing, from text, image or SVG input.

- **Max output tokens:** 65.5K
- **Cached input cost:** $0.40/1M
- **Details:** <https://vercel.com/ai-gateway/models/quiverai/arrow-2.5>

### quiverai/arrow-2.5-telos

Higher-refinement variant of QuiverAI's preview Arrow 2.5 SVG generation model, generating, editing, vectorizing and animating SVGs, including icon generation and editing, from text, image or SVG input.

- **Max output tokens:** 125K
- **Cached input cost:** $0.60/1M
- **Details:** <https://vercel.com/ai-gateway/models/quiverai/arrow-2.5-telos>

### recraft/recraft-v2

Recraft V2 is an image generation model released in March 2024 and the first model trained from scratch by Recraft. With 20 billion parameters, it was a breakthrough in human anatomical accuracy and the first to support brand consistency and brand color inputs. It also introduced vector image generation (SVG output), as well as minimalistic icon and illustration styles.

- **Image cost:** $0.02/1M
- **Details:** <https://vercel.com/ai-gateway/models/recraft/recraft-v2>

### recraft/recraft-v3

V3 introduced major advances in photorealism and text rendering. It was the first Recraft model to generate mid-size text accurately and, as of 2025, is the only model capable of placing text at specific positions in an image.

- **Image cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/recraft/recraft-v3>

### recraft/recraft-v4

The model delivers strong photorealism, including realistic skin rendering and natural textures, while avoiding common synthetic artifacts. It produces more distinctive lighting, composition, diverse subjects, contemporary styling, and carefully considered scene elements. For illustration, it generates original characters and forms with sophisticated and unexpected color combinations.

- **Image cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/recraft/recraft-v4>

### recraft/recraft-v4-pro

The model delivers strong photorealism, including realistic skin rendering and natural textures, while avoiding common synthetic artifacts. It produces more distinctive lighting, composition, diverse subjects, contemporary styling, and carefully considered scene elements. For illustration, it generates original characters and forms with sophisticated and unexpected color combinations.

- **Image cost:** $0.25/1M
- **Details:** <https://vercel.com/ai-gateway/models/recraft/recraft-v4-pro>

### recraft/recraft-v4.1

V4.1 is built on the same visual aesthetic and the same eye for what looks right, just pushed further across every dimension. The photorealism is more natural. The gradients are dreamier. Illustration styles are now possible that simply weren't before. And this is a model that reads a short prompts easier and creates something worth stopping for.

- **Image cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/recraft/recraft-v4.1>

### recraft/recraft-v4.1-flash

Recraft V4.1 Flash is a fast, low-cost model with quality close to Recraft V4.1, built for high-volume generation and rapid iteration. Strong use cases include photography, portraits, atmosphere, complex scenes, mixed media, and logo concepts.

- **Image cost:** $0.007/1M
- **Details:** <https://vercel.com/ai-gateway/models/recraft/recraft-v4.1-flash>

### recraft/recraft-v4.1-flash-v2

Recraft V4.1 Flash V2 is the next version of Recraft's Flash line: a fast, low-cost raster image model with quality close to Recraft V4.1, built for high-volume generation and rapid iteration. It generates raster images only and does not support styles.

- **Image cost:** $0.007/1M
- **Details:** <https://vercel.com/ai-gateway/models/recraft/recraft-v4.1-flash-v2>

### recraft/recraft-v4.1-pro

V4.1 is built on the same visual aesthetic and the same eye for what looks right, just pushed further across every dimension. The photorealism is more natural. The gradients are dreamier. Illustration styles are now possible that simply weren't before. And this is a model that reads a short prompts easier and creates something worth stopping for. V4.1 Pro generates higher-resolution images for when the idea deserves more room.

- **Image cost:** $0.21/1M
- **Details:** <https://vercel.com/ai-gateway/models/recraft/recraft-v4.1-pro>

### recraft/recraft-v4.1-utility

V4.1 is built on the same visual aesthetic and the same eye for what looks right, just pushed further across every dimension. The photorealism is more natural. The gradients are dreamier. Illustration styles are now possible that simply weren't before. And this is a model that reads a short prompts easier and creates something worth stopping for. V4.1 Utility is designed for when restraint is the aesthetic choice, with flat lighting, front-facing composition, and simple, controlled scenes.

- **Image cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/recraft/recraft-v4.1-utility>

### recraft/recraft-v4.1-utility-pro

V4.1 is built on the same visual aesthetic and the same eye for what looks right, just pushed further across every dimension. The photorealism is more natural. The gradients are dreamier. Illustration styles are now possible that simply weren't before. And this is a model that reads a short prompts easier and creates something worth stopping for. V4.1 Utility is designed for when restraint is the aesthetic choice, with flat lighting, front-facing composition, and simple, controlled scenes.

- **Image cost:** $0.21/1M
- **Details:** <https://vercel.com/ai-gateway/models/recraft/recraft-v4.1-utility-pro>

### recursive/flint-v1.1

Flint v1.1 is an updated release of Recursive's open-weight mixture-of-experts model for agentic coding, with 40 billion total parameters and 2.5 billion active per token. It returns its reasoning alongside the answer and supports tool calling and structured outputs.

- **Max output tokens:** 262.1K
- **Details:** <https://vercel.com/ai-gateway/models/recursive/flint-v1.1>

### reflection/beam

Beam is Reflection’s reasoning model for coding and agentic workflows, combining strong coding capabilities with fast, low-latency inference.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/reflection/beam>

### reflection/beam-contributor

Beam 1.0 Contributor is Reflection's Beam reasoning model for coding and agentic workflows, offered free under contributor terms: Reflection may use prompts and outputs to improve its models.

- **Max output tokens:** 131.1K
- **Details:** <https://vercel.com/ai-gateway/models/reflection/beam-contributor>

### sakana/fugu-max

Fugu Max orchestrates our largest pool of models to push the cost–performance Pareto frontier. It dynamically finds efficient combinations of expert agents, aiming to improve model performance and cost efficiency together.

- **Max output tokens:** 1M
- **Cached input cost:** $0.25/1M
- **Details:** <https://vercel.com/ai-gateway/models/sakana/fugu-max>

### sakana/fugu-ultra

Fugu Ultra coordinates a deeper pool of expert agents to maximize answer quality on hard, high-stakes problems. Fugu Ultra focuses on maximizing performance, for a higher cost. It routes between one to three agents, depending on the problem.

- **Max output tokens:** 1M
- **Cached input cost:** $0.50/1M
- **Details:** <https://vercel.com/ai-gateway/models/sakana/fugu-ultra>

### sakana/fugu-ultra-v2

Fugu Ultra coordinates a deeper pool of expert agents to maximize answer quality on hard, high-stakes problems. Fugu Ultra focuses on maximizing performance, for a higher cost.

- **Max output tokens:** 1M
- **Cached input cost:** $0.50/1M
- **Details:** <https://vercel.com/ai-gateway/models/sakana/fugu-ultra-v2>

### sakana/namazu

Sakana Namazu is a Japanese-specialized LLM that combines a deep understanding of Japanese culture and business customs with high-performance language capabilities. Built on the open model Kimi K2.6 and refined with Sakana AI's in-house data for Japanese language and business workflows, it handles complex tasks using web search and code execution. Unlike Fugu, which orchestrates multiple frontier models, Sakana Namazu provides a single in-house model as an API.

- **Max output tokens:** 256K
- **Cached input cost:** $0.30/1M
- **Details:** <https://vercel.com/ai-gateway/models/sakana/namazu>

### scaledown/extract-1

ScaleDown Extract-1 is a task-specific model for extracting structured data from unstructured text using a custom JSON schema. It identifies domain-specific entities with confidence scores, character offsets, and surrounding context, and supports nested objects and arrays for workflows such as invoice processing, contract analysis, and record parsing.

- **Details:** <https://vercel.com/ai-gateway/models/scaledown/extract-1>

### scaledown/scaledown-classify-1

ScaleDown Classify-1 is a task-specific small language model for text classification. It assigns text to custom labels and returns probability scores, supporting intent detection, content categorization, and routing workflows. Its deterministic, encoder-only approach produces consistent classification results without sampling variability.

- **Details:** <https://vercel.com/ai-gateway/models/scaledown/scaledown-classify-1>

### scaledown/scaledown-summarize-1

ScaleDown Summarize-1 is a task-specific language model for abstractive summarization of long documents, transcripts, and conversations. It rewrites source text into concise summaries and accepts instructions for format, language, length, and focus, making it useful for document processing, meeting summaries, and support workflows.

- **Max output tokens:** 1K
- **Details:** <https://vercel.com/ai-gateway/models/scaledown/scaledown-summarize-1>

### scaledown/toolcall

ScaleDown Toolcall is a task-specific model for tool selection. Given a conversation and up to 64 function tool definitions, it returns exactly one tool call in the OpenAI tool_calls format, constrained to the supplied tools so the function name always exists and the arguments validate against that tool's JSON schema. It never returns text, and streaming is not supported.

- **Details:** <https://vercel.com/ai-gateway/models/scaledown/toolcall>

### spacexai/grok-4.20-multi-agent

Multiple agents collaborate in parallel to perform deep research tasks.

- **Max output tokens:** 2M
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-4.20-multi-agent>

### spacexai/grok-4.20-multi-agent-beta

Multiple agents collaborate in parallel to perform deep research tasks.

- **Max output tokens:** 2M
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-4.20-multi-agent-beta>

### spacexai/grok-4.20-non-reasoning

Grok 4.20 Beta is the newest flagship model from xAI with industry-leading speed and agentic tool calling capabilities. It combines the lowest hallucination rate on the market with strict prompt adherence, delivering consistently precise and truthful responses.

- **Max output tokens:** 2M
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-4.20-non-reasoning>

### spacexai/grok-4.20-non-reasoning-beta

Grok 4.20 Beta is the newest flagship model from xAI with industry-leading speed and agentic tool calling capabilities. It combines the lowest hallucination rate on the market with strict prompt adherance, delivering consistently precise and truthful responses.

- **Max output tokens:** 2M
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-4.20-non-reasoning-beta>

### spacexai/grok-4.20-reasoning

Grok 4.20 Beta is the newest flagship model from xAI with industry-leading speed and agentic tool calling capabilities. It combines the lowest hallucination rate on the market with strict prompt adherence, delivering consistently precise and truthful responses.

- **Max output tokens:** 2M
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-4.20-reasoning>

### spacexai/grok-4.20-reasoning-beta

Grok 4.20 Beta is the newest flagship model from xAI with industry-leading speed and agentic tool calling capabilities. It combines the lowest hallucination rate on the market with strict prompt adherance, delivering consistently precise and truthful responses.

- **Max output tokens:** 2M
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-4.20-reasoning-beta>

### spacexai/grok-4.3

Grok 4.3 is a new model matching the scale of Grok 4.20 with an improved architecture and a December 2025 knowledge cutoff.

- **Max output tokens:** 1M
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-4.3>

### spacexai/grok-4.5

SpaceXAI's smartest model with frontier performance on coding, knowledge work, and STEM.

- **Max output tokens:** 500K
- **Cached input cost:** $0.30/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-4.5>

### spacexai/grok-4.6

Grok 4.6 builds on Grok 4.5 with a particular focus on long-running agents and more ambitious interactive and visual work. It stays with complex tasks across many steps, whether researching a topic, analyzing information, working across a codebase, or turning an idea into a polished application or work artifact.

- **Max output tokens:** 500K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-4.6>

### spacexai/grok-4.7

Grok 4.7 is SpaceXAI’s advanced AI model for coding and professional knowledge work, built to tackle complex, multi-hour tasks with improved self-verification and long-context handling. It strengthens software engineering, document creation, and presentation workflows while maintaining Grok 4.6’s speed and pricing.

- **Max output tokens:** 524.3K
- **Cached input cost:** $0.50/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-4.7>

### spacexai/grok-imagine-image

Generate high-quality images from text prompts with xAI's imagine API.

- **Image cost:** $0.02/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-imagine-image>

### spacexai/grok-imagine-image-2.0



- **Image cost:** $0.06/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-imagine-image-2.0>

### spacexai/grok-imagine-video

State-of-the-art video generation across quality, cost, and latency. Grok Imagine is x.AI's most powerful video-audio generative model yet. Bring an image to life, start from a simple text prompt, or even refine a complex cinematic sequence.

- **Video cost:** $0.05/1M
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-imagine-video>

### spacexai/grok-imagine-video-1.5



- **Video cost:** $0.08/1M
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-imagine-video-1.5>

### spacexai/grok-imagine-video-1.5-lite

Grok Imagine Video 1.5 Lite is xAI's lightweight video generation model for turning text prompts and images into clips with native audio. It supports videos from 1 to 15 seconds in 480p, 720p, and 1080p, with seven aspect ratios for formats including widescreen 16:9 and vertical 9:16.

- **Video cost:** $0.02/1M
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-imagine-video-1.5-lite>

### spacexai/grok-stt

Transcribe audio to text in 25 languages with batch and streaming modes.

- **Transcription duration cost:** $0.10/hr
- **Transcription WebSocket cost:** $0.20/hr
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-stt>

### spacexai/grok-tts

Generate speech with 5 expressive voices, speech tags, and telephony codecs.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-tts>

### spacexai/grok-voice-3.0

Grok Voice 3.0 is xAI’s realtime speech-to-speech model for interactive voice agents. It streams audio and text bidirectionally, supports multilingual conversations and function calling, and includes reasoning enabled by default for complex instructions and nuanced dialogue.

- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/spacexai/grok-voice-3.0>

### stealth/glyph-cluster

Glyph Cluster is an anonymous reasoning model in early access. Prompts and outputs will be retained by the provider.

- **Max output tokens:** 256K
- **Details:** <https://vercel.com/ai-gateway/models/stealth/glyph-cluster>

### stepfun/step-3.7-flash

StepFun’s flagship multimodal reasoning model. Powered by a 198B-parameter / 11B-activation sparse MoE architecture, with native support for image and video understanding.

- **Max output tokens:** 256K
- **Cached input cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/stepfun/step-3.7-flash>

### stepfun/step-5

Step 5 is StepFun's flagship model for agentic work, including software engineering, knowledge work, web design, and interactive applications. It accepts text, image, and video input with a 1M-token context window, and supports tool calling, structured outputs, prompt caching, and adjustable reasoning effort from low to max.

- **Max output tokens:** 64K
- **Cached input cost:** $0.10/1M
- **Details:** <https://vercel.com/ai-gateway/models/stepfun/step-5>

### stepfun/step-5-preview

Step 5 Preview is StepFun’s flagship AI model for agentic coding, professional knowledge work, and financial analysis. Built on a sparse Mixture-of-Experts architecture with 600B total parameters and 27B active per token, it combines a 1M-token context window with vision input. From building interactive applications and debugging code to conducting research and producing analytical reports, it supports complex workflows that require sustained reasoning, tool use, and iterative refinement.

- **Max output tokens:** 1M
- **Cached input cost:** $0.10/1M
- **Details:** <https://vercel.com/ai-gateway/models/stepfun/step-5-preview>

### subquadratic/subq-savant-1.4

SubQ Savant 1.4 is Subquadratic's long-context reasoning model. It reads up to 4,194,304 tokens in one request, always reasons before it answers, and supports tool calling, JSON schema structured outputs, and image and PDF input.

- **Max output tokens:** 4.2M
- **Cached input cost:** $0.005/1M
- **Details:** <https://vercel.com/ai-gateway/models/subquadratic/subq-savant-1.4>

### subquadratic/subq-savant-1.5

SubQ Savant 1.5 is Subquadratic's long-context reasoning model. It reads up to 4,194,304 tokens in one request, always reasons before it answers, and supports tool calling, JSON schema structured outputs, and image input.

- **Max output tokens:** 4.2M
- **Cached input cost:** $0.005/1M
- **Details:** <https://vercel.com/ai-gateway/models/subquadratic/subq-savant-1.5>

### subquadratic/subq-snap-1.3

SubQ Snap 1.3 is Subquadratic's decision model for classification, routing, and scoring across text and images. It answers typed yes/no, multiple-choice, and scale questions about shared state and returns calibrated probabilities without generating output tokens, with better calibration and lower latency than Snap 1.2 and a 393,216-token context window.

- **Details:** <https://vercel.com/ai-gateway/models/subquadratic/subq-snap-1.3>

### tako/search

Search Tako's curated knowledge graph and the live web for source-grounded data cards, citations, and visualizations. Use it as a built-in tool through the AI Gateway to give any model access to structured data and current web information.

- **Details:** <https://vercel.com/ai-gateway/models/tako/search>

### tencent/hy-mt2-lite

Hy-MT2-Lite is Tencent Cloud Hunyuan’s lightweight 1.8B translation model, combining efficient performance with an 8K-token context window and broad multilingual coverage. It supports translation across 33 languages and five ethnic Chinese and dialect variants, delivering strong results on benchmarks including FLORES-200 and WMT25. Designed for professional and real-world business use, it reliably follows instructions for structured, delimiter-preserving, context-aware, glossary-guided, and style-specific translation.

- **Max output tokens:** 4K
- **Details:** <https://vercel.com/ai-gateway/models/tencent/hy-mt2-lite>

### tencent/hy-mt2-plus

Hy-MT2-Plus is Tencent Cloud Hunyuan’s 7B translation model, offering an 8K-token context window and broad multilingual coverage. Optimized for translation across 33 languages and five ethnic Chinese and dialect variants, it delivers industry-leading performance on benchmarks including FLORES-200 and WMT25. It excels in professional domains and real-world business scenarios, with strong instruction-following for structured, delimiter-preserving, context-aware, glossary-guided, and style-specific translation.

- **Max output tokens:** 4K
- **Details:** <https://vercel.com/ai-gateway/models/tencent/hy-mt2-plus>

### tencent/hy-mt2-pro

Hy-MT2-Pro is Tencent Cloud Hunyuan’s flagship translation model, featuring 30B-A3B parameters and an 8K-token context window. It delivers bidirectional translation across 33 core language pairs, plus five minority-language and dialect pairs. With industry-leading performance on FLORES-200 and WMT25, it excels in specialized domains and real-world business scenarios while supporting structured, contextual, terminology-aware, style-specific, and delimiter-preserving translation.

- **Max output tokens:** 4K
- **Details:** <https://vercel.com/ai-gateway/models/tencent/hy-mt2-pro>

### tencent/hy3

Built for real-world business scenarios, Hy3 features a 295B/21B active MoE architecture, native 256K context support, and three reasoning modes. It enhances coding, long-form comprehension, multi-turn dialogue, and agentic task execution, balancing reliability, efficiency, and cost across both high-frequency interactions and complex workflows.

- **Max output tokens:** 262.1K
- **Cached input cost:** $0.03/1M
- **Details:** <https://vercel.com/ai-gateway/models/tencent/hy3>

### tencent/hy4

Tencent Hy4 is a text model for coding, reasoning, and agentic workflows. It supports tool calling, structured outputs, and prompt caching, with a 1M-token context window for tasks such as software engineering, document analysis, and office automation.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.02/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/tencent/hy4>

### tencent/hy4-flash

Tencent Hy4 Flash is a multimodal Mixture-of-Experts model in the Hy4 family (220B total, ~12B active parameters) built for coding, reasoning, tool calling, structured outputs, and image understanding. Fireworks serves it serverlessly with a 262K context window and prompt caching.

- **Max output tokens:** 64K
- **Cached input cost:** $0.003/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/tencent/hy4-flash>

### tencent/hy4-preview

Tencent Hy4 preview is Tencent Hy’s open-source large language model, featuring 770B total parameters, 49B active parameters, and a context window exceeding 1 million tokens. Built for real-world productivity, it supports long-horizon coding, cross-document analysis, office content creation, game development, and scientific reasoning, making it well-suited to complex agents and multi-step professional workflows.

- **Max output tokens:** 64K
- **Cached input cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/tencent/hy4-preview>

### tencent/hy4.1-flash

Tencent Hy4.1 Flash is the upgraded Hy4 Flash: scaled-up post-training brings major gains in knowledge work, frontend development and computer use. With roughly a quarter of the active parameters of the flagship Hy4, it runs faster and costs less while performing on par with flagship open-source models on everyday tasks, and suits high-volume workloads such as coding assistance, agent workflows, document and chart understanding, and daily office work. It supports deep reasoning, tool calling, structured outputs, prompt caching, and image and video input, with a 1M-token context window.

- **Max output tokens:** 64K
- **Cached input cost:** $0.003/1M
- **Details:** <https://vercel.com/ai-gateway/models/tencent/hy4.1-flash>

### thinkingmachines/inkling-2-mini

Inkling 2 Mini is Thinking Machines Lab's small multimodal Mixture-of-Experts model, with 26.4 billion total parameters and 3.4 billion active per token. Its looped architecture runs the middle layers three times per token for stronger reasoning at low cost, and it accepts text and image input with a 1M-token context window.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.0068/1M
- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/thinkingmachines/inkling-2-mini>

### thinkingmachines/inkling-2-small

Inkling 2 Small is Thinking Machines Lab’s second-generation multimodal Mixture-of-Experts model, with 594 billion total parameters and 17 billion active per token. It combines text and image understanding with controllable reasoning for coding, tool use, and professional knowledge work.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.03/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/thinkingmachines/inkling-2-small>

### thinkingmachines/inkling-small

Inkling-Small is a lighter-weight model with 12B active parameters, trained with a similar recipe, to Inkling that achieves strong performance with even lower cost and latency.

- **Max output tokens:** 1M
- **Cached input cost:** $0.06/1M
- **Details:** <https://vercel.com/ai-gateway/models/thinkingmachines/inkling-small>

### topaz/proteus

Proteus is Topaz Labs’ video enhancement model for detail-preserving upscaling, denoising, and restoration. It enhances an existing video with automatic adjustments or fine control over detail recovery, compression artifacts, noise, blur, and grain. An input video and output resolution are required, supporting workflows that improve footage quality while preserving its source characteristics.

- **Video cost:** $0.08/1M
- **Details:** <https://vercel.com/ai-gateway/models/topaz/proteus>

### topaz/starlight-precise-2.6

Starlight Precise 2.6 is Topaz Labs’ generative video enhancement model for upscaling and restoration with high fidelity. It improves faces, textures, and fine details while maintaining temporal consistency across frames. An input video and accurate source metadata are required, making it suited to refining generated footage and restoring archival video for higher-resolution delivery.

- **Video cost:** $0.09/1M
- **Details:** <https://vercel.com/ai-gateway/models/topaz/starlight-precise-2.6>

### topaz/wonder-3.5

Wonder 3.5 is Topaz Labs’ image enhancement model for generative upscaling and detail recovery. It repairs and enhances an existing JPEG, PNG, or TIFF image, with controls for enhancement strength, output dimensions, and grain. An input image is required, making it suited to restoring low-quality photos and refining images for larger displays or print.

- **Image cost:** $0.08/1M
- **Details:** <https://vercel.com/ai-gateway/models/topaz/wonder-3.5>

### typesafe-ai/jev

Jev is TypeSafe AI’s System One decision model for fast, structured decisions in software. It evaluates shared state against typed questions and returns choices, scores, and boolean probabilities, supporting classification, routing, rubric-based assessment, and automated verification. Multiple questions can be evaluated in parallel within a single request.

- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/typesafe-ai/jev>

### typesafe-ai/jev-1.13.0

Jev 1.13.0 is TypeSafe AI’s System One evaluation model for fast, structured decisions in software. It evaluates shared state against typed questions and returns choices, scores, and boolean probabilities, supporting classification, routing, rubric-based assessment, and automated verification. Multiple questions can be evaluated in parallel within a single request.

- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/typesafe-ai/jev-1.13.0>

### typesafe-ai/jev-1.14.0

Jev 1.14.0 is TypeSafe AI’s System One evaluation model for fast, structured decisions in software. It evaluates shared state against typed questions and returns choices, scores, and boolean probabilities, supporting classification, routing, rubric-based assessment, and automated verification. Multiple questions can be evaluated in parallel within a single request.

- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/typesafe-ai/jev-1.14.0>

### typesafe-ai/jev-1.16.0

Jev 1.16.0 is TypeSafe AI's System One evaluation model for fast, structured decisions in software. It evaluates shared state against typed questions and returns choices, scores, and boolean probabilities, supporting classification, routing, rubric-based assessment, and automated verification. Multiple questions can be evaluated in parallel within a single request.

- **Zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/typesafe-ai/jev-1.16.0>

### upstage/solar-mini-4.5

Solar Mini 4.5 is Upstage's compact, cost-efficient model for agentic work at scale, with 34B total and 3B active parameters. It reads up to 524,288 tokens, can reason before it answers at a selectable effort, and supports tool calling and JSON schema structured outputs in English, Korean, and Japanese.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.003/1M
- **Details:** <https://vercel.com/ai-gateway/models/upstage/solar-mini-4.5>

### upstage/solar-pro-4

Solar Pro 4 is Upstage's flagship model for agentic work. It reads up to 524,288 tokens, can reason before it answers at a selectable effort, and calls tools, with particular strength in document-based work, coding, and business tasks across English, Korean, and Japanese.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.03/1M
- **Details:** <https://vercel.com/ai-gateway/models/upstage/solar-pro-4>

### voyage/rerank-2.5

A generalist reranker optimized for quality with instruction-following and multilingual support.

- **Max output tokens:** 32K
- **Details:** <https://vercel.com/ai-gateway/models/voyage/rerank-2.5>

### voyage/rerank-2.5-lite

A generalist reranker optimized for both latency and quality with instruction-following and multilingual support.

- **Max output tokens:** 32K
- **Details:** <https://vercel.com/ai-gateway/models/voyage/rerank-2.5-lite>

### voyage/rerank-3

A general-purpose reranker optimized for retrieval accuracy.

- **Max output tokens:** 32K
- **Details:** <https://vercel.com/ai-gateway/models/voyage/rerank-3>

### voyage/rerank-3-lite

A fast, cost-effective reranker optimized for latency-sensitive retrieval.

- **Max output tokens:** 32K
- **Details:** <https://vercel.com/ai-gateway/models/voyage/rerank-3-lite>

### voyage/voyage-3-large

Voyage AI's embedding model with the best general-purpose and multilingual retrieval quality.

- **Details:** <https://vercel.com/ai-gateway/models/voyage/voyage-3-large>

### voyage/voyage-3.5

Voyage AI's embedding model optimized for general-purpose and multilingual retrieval quality.

- **Details:** <https://vercel.com/ai-gateway/models/voyage/voyage-3.5>

### voyage/voyage-3.5-lite

Voyage AI's embedding model optimized for latency and cost.

- **Details:** <https://vercel.com/ai-gateway/models/voyage/voyage-3.5-lite>

### voyage/voyage-4

Optimized for general-purpose and multilingual retrieval quality. All embeddings created with the 4 series are compatible with each other.

- **Details:** <https://vercel.com/ai-gateway/models/voyage/voyage-4>

### voyage/voyage-4-large

The best general-purpose and multilingual retrieval quality. All embeddings created with the 4 series are compatible with each other.

- **Details:** <https://vercel.com/ai-gateway/models/voyage/voyage-4-large>

### voyage/voyage-4-lite

Optimized for latency and cost. All embeddings created with the 4 series are compatible with each other.

- **Details:** <https://vercel.com/ai-gateway/models/voyage/voyage-4-lite>

### voyage/voyage-code-2

Voyage AI's embedding model optimized for code retrieval (17% better than alternatives). This is the previous generation of code embeddings models.

- **Details:** <https://vercel.com/ai-gateway/models/voyage/voyage-code-2>

### voyage/voyage-code-3

Voyage AI's embedding model optimized for code retrieval.

- **Details:** <https://vercel.com/ai-gateway/models/voyage/voyage-code-3>

### voyage/voyage-finance-2

Voyage AI's embedding model optimized for finance retrieval and RAG.

- **Details:** <https://vercel.com/ai-gateway/models/voyage/voyage-finance-2>

### voyage/voyage-law-2

Voyage AI's embedding model optimized for legal retrieval and RAG.

- **Details:** <https://vercel.com/ai-gateway/models/voyage/voyage-law-2>

### xiaomi/mimo-v2.6-flash

MiMo V2.6 Flash is Xiaomi's efficient multimodal reasoning model for coding, automation, and everyday agent workflows. It accepts text, images, audio, and video within a 1M-token context window, with up to 128K tokens of output. Deep thinking, tool calling, JSON mode, and prompt caching make it suitable for applications that need multimodal understanding at a lower token cost.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.0022/1M
- **Details:** <https://vercel.com/ai-gateway/models/xiaomi/mimo-v2.6-flash>

### xiaomi/mimo-v2.6-pro

MiMo V2.6 Pro is Xiaomi's flagship multimodal reasoning model for complex software engineering, long-running agent tasks, and professional workflows. It supports text, image, audio, and video inputs with a 1M-token context window and up to 128K tokens of output. Deep thinking, tool calling, JSON mode, and prompt caching support applications that combine large inputs with multi-step reasoning.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.0032/1M
- **Details:** <https://vercel.com/ai-gateway/models/xiaomi/mimo-v2.6-pro>

### xiaomi/mimo-v2.6-pro-ultraspeed

MiMo V2.6 Pro UltraSpeed is Xiaomi's accelerated inference offering for MiMo V2.6 Pro, designed for interactive agents and workflows where response latency matters. It combines multimodal understanding of text, images, audio, and video with a 1M-token context window and up to 128K tokens of output. It supports deep thinking, tool calling, JSON mode, and prompt caching.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.04/1M
- **Details:** <https://vercel.com/ai-gateway/models/xiaomi/mimo-v2.6-pro-ultraspeed>

### zai/glm-4.5

GLM-4.5 and GLM-4.5-Air are our latest flagship models, purpose-built as foundational models for agent-oriented applications. Both leverage a Mixture-of-Experts (MoE) architecture. GLM-4.5 has a total parameter count of 355B with 32B active parameters per forward pass, while GLM-4.5-Air adopts a more streamlined design with 106B total parameters and 12B active parameters.

- **Max output tokens:** 96K
- **Cached input cost:** $0.11/1M
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-4.5>

### zai/glm-4.5-air

GLM-4.5 and GLM-4.5-Air are our latest flagship models, purpose-built as foundational models for agent-oriented applications. Both leverage a Mixture-of-Experts (MoE) architecture. GLM-4.5 has a total parameter count of 355B with 32B active parameters per forward pass, while GLM-4.5-Air adopts a more streamlined design with 106B total parameters and 12B active parameters.

- **Max output tokens:** 96K
- **Cached input cost:** $0.03/1M
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-4.5-air>

### zai/glm-4.5v

Built on the GLM-4.5-Air base model, GLM-4.5V inherits proven techniques from GLM-4.1V-Thinking while achieving effective scaling through a powerful 106B-parameter MoE architecture.

- **Max output tokens:** 16K
- **Cached input cost:** $0.11/1M
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-4.5v>

### zai/glm-4.6

As the latest iteration in the GLM series, GLM-4.6 achieves comprehensive enhancements across multiple domains, including real-world coding, long-context processing, reasoning, searching, writing, and agentic applications.

- **Max output tokens:** 202.8K
- **Cached input cost:** $0.11/1M
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-4.6>

### zai/glm-4.7

GLM-4.7 is Z.ai’s latest flagship model, with major upgrades focused on two key areas: stronger coding capabilities and more stable multi-step reasoning and execution.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.08/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-4.7>

### zai/glm-4.7-flash

GLM-4.7-Flash balances high performance with efficiency, making it the perfect lightweight deployment option. Beyond coding, it is also recommended for creative writing, translation, long-context tasks, and roleplay.

- **Max output tokens:** 131K
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-4.7-flash>

### zai/glm-4.7-flashx

 GLM-4.7-Flash balances high performance with efficiency, making it the perfect lightweight deployment option. 

- **Max output tokens:** 128K
- **Cached input cost:** $0.01/1M
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-4.7-flashx>

### zai/glm-5

GLM-5 is Zai’s new-generation flagship foundation model, designed for Agentic Engineering, capable of providing reliable productivity in complex system engineering and long-range Agent tasks. In terms of Coding and Agent capabilities, GLM-5 has achieved state-of-the-art (SOTA) performance in open source, with its usability in real programming scenarios approaching that of Claude Opus 4.5.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.20/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **HIPAA compliant:** available
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-5>

### zai/glm-5-turbo

GLM 5 Turbo is a foundation model deeply optimized for the OpenClaw scenario. It has been specifically optimized for the core requirements of OpenClaw tasks since the training phase, enhancing key capabilities such as tool invocation, command following, timed and persistent tasks, and long-chain execution.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.24/1M
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-5-turbo>

### zai/glm-5.1

GLM-5.1 delivers a major leap in coding capability, with particularly significant gains in handling long-horizon tasks. Unlike previous models built around minute-level interactions, GLM-5.1 can work independently and continuously on a single task for more than 8 hours—autonomously planning, executing, and improving itself throughout the process—ultimately delivering complete, engineering-grade results.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.26/1M
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-5.1>

### zai/glm-5.2

GLM-5.2 delivers powerful coding capabilities, usable 1M-context support, and continued strengths in long-horizon tasks.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.10/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-5.2>

### zai/glm-5.2-fast

Fast version of GLM 5.2 with 120-250 TPS.

- **Max output tokens:** 128K
- **Cached input cost:** $0.21/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-5.2-fast>

### zai/glm-5.3

GLM 5.3 delivers comprehensive advancements in complex software engineering and agent capabilities. It uses the same base model as GLM-5.2, with all improvements driven by post-training.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.07/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Token Pass:** included
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-5.3>

### zai/glm-5.3-fast

Speed-optimized version of Z.AI’s GLM-5.3 agentic coding model, built for responsive, real-time workloads. It supports advanced coding, long-horizon task execution, testing, vulnerability discovery, and cybersecurity analysis, making it ideal for developer tools, coding agents, and complex multi-step engineering workflows.

- **Max output tokens:** 262.1K
- **Cached input cost:** $0.21/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-5.3-fast>

### zai/glm-5.3-flash

GLM-5.3-Flash is Z.ai’s native multimodal coding model, featuring 320B total parameters, 18B activated parameters, and a 1M-token context window. Its efficient hybrid attention architecture supports visual coding, tool use, and end-to-end professional workflows across code, browsers, documents, and graphical interfaces.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.01/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Token Pass:** included
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-5.3-flash>

### zai/glm-5.3-flashx

GLM-5.3-FlashX is the high-speed serving option for Z.ai’s native multimodal coding model, featuring 320B total parameters, 18B activated parameters, and a 1M-token context window. Its efficient hybrid attention architecture supports visual coding, tool use, and end-to-end professional workflows across code, browsers, documents, and graphical interfaces.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.07/1M
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-5.3-flashx>

### zai/glm-5.3-flashx-legal

GLM 5.3 FlashX Legal is Z.ai’s model optimized for legal workflows, including contract review, evidence analysis, and compliance research. It helps teams analyze legal documents, cross-check records, and prepare structured findings for further review.

- **Max output tokens:** 131.1K
- **Cached input cost:** $0.07/1M
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-5.3-flashx-legal>

### zai/glm-5.4

GLM-5.4 is Z.ai's flagship model and the first built on its Loop Transformer architecture, which runs a shared block of GLM-5 base layers for two passes to reason more deeply without adding parameters. It is built for coding and agentic work, accepts text and image input, and supports thinking mode, tool calling, structured output, and context caching with a 1M-token context window and up to 128K output tokens.

- **Max output tokens:** 1.0M
- **Cached input cost:** $0.14/1M
- **Zero data retention:** available
- **Audited zero data retention:** available
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-5.4>

### zai/glm-5v-turbo

GLM-5V-Turbo is Z.AI’s first multimodal coding foundation model, built for vision-based coding tasks. It can natively process multimodal inputs such as images, video, and text, while also excelling at long-horizon planning, complex coding, and action execution. Deeply optimized for agent workflows, it works seamlessly with agents such as Claude Code and OpenClaw to complete the full loop of “understand the environment → plan actions → execute tasks”.

- **Max output tokens:** 128K
- **Cached input cost:** $0.24/1M
- **Details:** <https://vercel.com/ai-gateway/models/zai/glm-5v-turbo>


If you encounter incorrect information, can’t find what you need, need a capability Vercel doesn’t currently offer, or have any other feedback to report, please do it by following the instructions at https://vercel.com/feedback.md.
