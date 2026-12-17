---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://fal.ai/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# Quick Start: Get an API Key and Call a Model

> Create an API key in the fal dashboard, set FAL_KEY, and generate your first image with Python, JavaScript, or cURL. Or deploy your own model on fal.

fal gives you two ways to work with AI models. If you want to generate images, video, audio, or other media, the [Model APIs](model-apis/overview.md) let you call 1,000+ production-ready models with a single API call. If you have your own model to deploy, [Serverless](https://fal.ai/docs/documentation/serverless.md) gives you the full lifecycle: develop, test, deploy, and scale on the same infrastructure that powers the [marketplace](https://fal.ai/models).

Both paths start with an [API key](https://fal.ai/docs/documentation/model-apis/authentication.md) and take a few minutes. The "consume" path is for calling existing models through fal's [client libraries](https://fal.ai/docs/documentation/model-apis/inference/client-setup.md) or HTTP. The "deploy" path is for teams bringing their own models to run on fal's GPU infrastructure, using the same [fal.App](https://fal.ai/docs/documentation/development/app-setup.md) framework that powers every model on the platform.

> [tab] I want to consume a model
>
> ### What do you want to build?
>
> > [card] [Generate Images](https://fal.ai/docs/examples/image-generation/generate-images-from-text.md)
> >
> > Create images from text prompts with FLUX, Nano Banana 2, and more
>
> > [card] [Generate Videos](https://fal.ai/docs/examples/video-generation/generate-videos-from-image.md)
> >
> > Transform images into videos with Kling 3.0, Sora 2, and other models
>
> > [card] [Transcribe Audio](https://fal.ai/docs/examples/audio-speech/convert-speech-to-text.md)
> >
> > Convert speech to text with Whisper
>
> > [card] [Use LLMs](https://fal.ai/docs/examples/integrations/use-llms.md)
> >
> > Build with Llama, Mistral, and other large language models
>
> > [card] [Fast FLUX](https://fal.ai/docs/examples/image-generation/fast-flux.md)
> >
> > Ultra-fast image generation with optimized FLUX
>
> > [card] [Build a Workflow UI](https://fal.ai/docs/examples/integrations/custom-workflow-ui.md)
> >
> > Create interfaces for complex AI workflows
>
> > [card] [Next.js Integration](https://fal.ai/docs/examples/integrations/nextjs.md)
> >
> > Build full-stack AI apps with Next.js and fal
>
> > [card] [Vercel Integration](https://fal.ai/docs/examples/integrations/vercel.md)
> >
> > Deploy AI-powered apps on Vercel with fal
>
> > [card] [n8n Integration](https://fal.ai/docs/examples/integrations/n8n.md)
> >
> > Automate workflows by connecting fal models to n8n
>
> ### Quick example
>
> Generate your first image in under a minute.
>
> **1. Install the client**
>
> ```bash Python theme={null}
> pip install fal-client
> ```
>
> ```bash JavaScript theme={null}
> npm install @fal-ai/client
> ```
>
> **2. Set your API key**
>
> Get a key from the [fal dashboard](https://fal.ai/dashboard/keys) and set it as an environment variable:
>
> ```bash theme={null}
> export FAL_KEY="your-api-key-here"
> ```
>
> **3. Generate an image**
>
> ```python Python theme={null}
> import fal_client
>
> result = fal_client.subscribe("fal-ai/flux/schnell", arguments={
>     "prompt": "a futuristic cityscape at sunset"
> })
> print(result["images"][0]["url"])
> ```
>
> ```javascript JavaScript theme={null}
> import { fal } from "@fal-ai/client";
>
> const result = await fal.subscribe("fal-ai/flux/schnell", {
>   input: { prompt: "a futuristic cityscape at sunset" }
> });
> console.log(result.data.images[0].url);
> ```
>
> ```bash cURL theme={null}
> curl -X POST "https://queue.fal.run/fal-ai/flux/schnell" \
>   -H "Authorization: Key $FAL_KEY" \
>   -H "Content-Type: application/json" \
>   -d '{"prompt": "a futuristic cityscape at sunset"}'
> ```

> [tab] I want to deploy a model
>
> ### What do you want to deploy?
>
> > [card] [Text-to-Image Model](https://fal.ai/docs/examples/image-generation/deploy-text-to-image-model.md)
> >
> > Deploy Sana, FLUX, or your custom image generation model
>
> > [card] [Text-to-Video Model](https://fal.ai/docs/examples/video-generation/deploy-text-to-video-model.md)
> >
> > Deploy WAN or other video generation models
>
> > [card] [Text-to-Speech Model](https://fal.ai/docs/examples/audio-speech/deploy-text-to-speech-model.md)
> >
> > Deploy Kokoro or custom voice synthesis models
>
> > [card] [Text-to-Music Model](https://fal.ai/docs/examples/audio-speech/deploy-text-to-music-model.md)
> >
> > Deploy DiffRhythm or music generation models
>
> > [card] [ComfyUI Server](https://fal.ai/docs/examples/image-generation/deploy-comfyui-server.md)
> >
> > Run ComfyUI workflows as a serverless API
>
> > [card] [LoRA Training](https://fal.ai/docs/examples/image-generation/deploy-wan-lora-training.md)
> >
> > Fine-tune WAN video generation with LoRA training
>
> > [card] [Multi-GPU Inference](https://fal.ai/docs/examples/video-generation/deploy-multi-gpu-inference.md)
> >
> > Scale generation across multiple GPUs with streaming
>
> > [card] [3D Progressive Rendering](https://fal.ai/docs/examples/video-generation/deploy-3d-progressive-rendering.md)
> >
> > Stream real-time text-to-3D reconstruction
>
> > [card] [Real-time Video Style Transfer](https://fal.ai/docs/examples/video-generation/deploy-realtime-video-restyle.md)
> >
> > Restyle a live webcam stream with a text prompt
>
> > [card] [Real-time World Model](https://fal.ai/docs/examples/video-generation/deploy-realtime-world-model.md)
> >
> > Deploy a real-time world model powered by Matrix-Game
>
> > [card] [Custom Container](https://fal.ai/docs/examples/deploy-models-with-custom-containers.md)
> >
> > Deploy any model with custom Docker containers
>
> ### Migrating from another platform?
>
> > [card] [Migrate from Replicate](https://fal.ai/docs/documentation/development/migrate-from-replicate.md)
> >
> > Move your Replicate models to fal
>
> > [card] [Migrate from Modal](https://fal.ai/docs/documentation/development/migrate-from-modal.md)
> >
> > Move your Modal apps to fal
>
> > [card] [Migrate from RunPod](https://fal.ai/docs/documentation/development/migrate-from-runpod.md)
> >
> > Move your RunPod Serverless workers to fal
>
> > [card] [Migrate Docker Server](https://fal.ai/docs/documentation/development/migrate-external-docker-server.md)
> >
> > Move your existing Docker-based inference server to fal
>
> ### Quick example
>
> Deploy your first app in under 2 minutes.
>
> **1. Install the CLI and authenticate**
>
> ```bash theme={null}
> pip install fal
> fal auth login
> ```
>
> **2. Create your app**
>
> Create a file called `my_app.py`:
>
> ```python my_app.py theme={null}
> import fal
> from pydantic import BaseModel
>
> class Input(BaseModel):
>     prompt: str
>
> class Output(BaseModel):
>     message: str
>
> class MyApp(fal.App):
>     @fal.endpoint("/")
>     def run(self, input: Input) -> Output:
>         return Output(message=f"Hello from fal! You said: {input.prompt}")
> ```
>
> > [!NOTE]
> >
> > Declare your endpoint input as a Pydantic model. A bare scalar parameter such as
> > `def run(self, prompt: str)` is interpreted as a **query** parameter, so callers
> > sending a JSON body — which is what the clients and every example here do — get
> > an HTTP 422 response.
>
> **3. Validate with fal run**
>
> Always run this before deploying. `fal run` boots your app on a temporary worker — running `setup()` and your endpoints just like production — so errors surface here instead of as a production crashloop.
>
> ```bash theme={null}
> fal run my_app.py::MyApp
> ```
>
> **4. Deploy to production**
>
> Once `fal run` works, promote the same app to a persistent URL:
>
> ```bash theme={null}
> fal deploy my_app.py::MyApp
> ```
>
> > [card] [Deploy a real model](https://fal.ai/docs/documentation/development/getting-started/deploy-your-first-image-generator.md)
> >
> > Step-by-step guide to deploying an image generation model

***

## Next Steps

> [card] [Get Your API Key](https://fal.ai/docs/documentation/model-apis/authentication.md)
>
> Create an API key to authenticate your requests

> [card] [AI Tools](https://fal.ai/docs/documentation/model-apis/mcp.md)
>
> Use AI coding assistants to build with fal faster

> [card] [Explore Models](https://fal.ai/models)
>
> Browse 1,000+ available models
