---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://docs.bfl.ml/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# FLUX.2 Text to Image

> FLUX.2 is the recommended model for text-to-image generation. Generate high-fidelity images with advanced control, exact colors, and flexible aspect ratios.

**FLUX.2** brings enterprise-grade efficiency and professional precision to text-to-image generation. It closes the gap between generated and real imagery with accurate hands, faces, and textures—all while respecting brand guidelines through hex-code color steering. **\[max]** offers the highest quality with grounding search for real-time information.

> [!TIP]
>
> **Try it live** — Test FLUX.2 \[max], \[pro], \[flex] and \[klein] in the [playground](https://playground.bfl.ai). \[klein] is also available on [Hugging Face](https://huggingface.co/black-forest-labs).

## Examples

### Photorealistic

![Cinematic landscape with sentient tree](https://cdn.sanity.io/images/2gpum2i6/production/4088463e10bb2a5d7591d30b26bdb5f8775d6167-1440x752.png)

At high noon on a blustery day, capture the surreal presence of a sentient tree, seemingly rooted underwater just off a tumultuous ocean shore. Employ a sweeping panning shot, bathing the scene in cinematic natural light and a stark palette of winter whites and greys, as if glimpsing a spectral sentinel through a watery veil.

### Typography & Design

![Samsung Galaxy S25 Ultra product advertisement](https://cdn.sanity.io/images/2gpum2i6/production/7730d0482ee19d0d3207b5cbbb55074c3b66d554-1456x1920.png)

Samsung Galaxy S25 Ultra product advertisement, 'Ultra-strong titanium' headline, 'Shielded in a strong titanium frame, your Galaxy S25 Ultra always stays protected' subtext, close-up of phone edge showing titanium frame, dark gradient background, clean minimalist tech aesthetic, professional product photography

> [accordion] Photorealism & Detail
>
> ![Cinematic lighting portrait](https://cdn.sanity.io/images/2gpum2i6/production/98f466fde69d875943d47cc6238c401d09780537-1440x1152.png)
>
> Cinematic lighting
>
> ![Realistic skin texture close-up](https://cdn.sanity.io/images/2gpum2i6/production/e62db22fa2b77c59d28d02d71133623bf1153cdc-1920x1920.jpg)
>
> Realistic skin texture and lighting
>
> ![Hyper-realistic close-up portrait](https://cdn.sanity.io/images/2gpum2i6/production/20370abfd1d798f34419ccd241a068ca1c997ed2-1552x656.png)
>
> Hyper-realistic close up
>
> ![Product photography quality output](https://cdn.sanity.io/images/2gpum2i6/production/8be740a34ccb79731d3c4f59e67b73ca871b1d06-1552x656.png)
>
> Product photography quality

> [accordion] Typography & Design
>
> ![Freiburg infographic with clean typography](https://cdn.sanity.io/images/2gpum2i6/production/2355f71eb41d1da454ef3c1b820b3d7ce644bd16-1920x1920.jpg)
>
> Data visualization with clean typography
>
> ![Ad creative with embedded text](https://cdn.sanity.io/images/2gpum2i6/production/216bd6da356153b3b3c9d3cce90225fab86fdc43-1440x960.jpg)
>
> Ad creative with embedded text
>
> ![Magazine cover layout](https://cdn.sanity.io/images/2gpum2i6/production/00ddd4ce8b582891f3b174462dc635dac4e45d46-1456x1920.jpg)
>
> Magazine cover layout
>
> ![Automotive advertisement with headline](https://cdn.sanity.io/images/2gpum2i6/production/dd06b0f7b82ba5776e09d6827605733dcb5a7526-1456x1920.jpg)
>
> Automotive ad with headline

> [accordion] Grounding Search
>
> FLUX.2 \[max] searches the web when prompted, so you can generate visuals grounded in real-time information — sports scores, weather, or historical events.
>
> ![Football game score generated from real-time data](https://cdn.sanity.io/images/2gpum2i6/production/5d9c090250ee74dcd77a9b600bafeb6e53c0f692-1680x1680.jpg)
>
> Score of a previous football game
>
> ![Real-time weather visualization for Freiburg](https://cdn.sanity.io/images/2gpum2i6/production/d7b0dd9dfc0236ad763cda9de4b17dea9f455b90-1936x1952.jpg)
>
> The weather in real-time of Freiburg
>
> ![Historical event recreation — Fall of the Berlin Wall](https://cdn.sanity.io/images/2gpum2i6/production/23784cfd7989338315503484278d66ede410de02-2032x1808.jpg)
>
> Re-create historical events: 'GC4Q+2V Berlin, Nov. 9th 1989'
>
> ![Starlink satellite launch visualization](https://cdn.sanity.io/images/2gpum2i6/production/13aa8ee65ef34a6a6b43f9417ff0de9dfda7b503-2032x1968.jpg)
>
> Next Starlink satellite launch

> [accordion] Exact Color Control
>
> Specify brand colors via hex codes with precision matching — no approximation.
>
> ![Vase with gradient hex colors and pink flowers](https://cdn.sanity.io/images/2gpum2i6/production/3a3bf9b588602adf581f7293611b0e59fd50eadb-1552x1520.png)
>
> Hex colors applied to vase and flowers
>
> A vase on a table in living room, the color of the vase is a gradient of color, starting with color #02eb3c and finishing with color #edfa3c. The flowers inside the vase have the color #ff0088
>
> ![Eyeshadow palette with precise hex colors](https://cdn.sanity.io/images/2gpum2i6/production/0dc0c7638df1869005b1a502211e5f0bf967dfdc-1024x768.jpg)
>
> Brand color matching
>
> Luxury eyeshadow palette with 6 pans: top row #B76E79, #E8D5B7, #8B4789; bottom row #CD7F32, #F8F6F0, #800020

> [accordion] Structured Prompting
>
> Use JSON-structured prompts for precise control over generation — ideal for production workflows and automation.
>
> ```json Example: Structured Prompting theme={null}
> {
>   "subject": "Mona Lisa painting by Leonardo da Vinci",
>   "background": "museum gallery wall, ornate gold frame",
>   "lighting": "soft gallery lighting, warm spotlights",
>   "style": "digital art, high contrast",
>   "camera_angle": "eye level view",
>   "composition": "centered, portrait orientation"
> }
> ```
>
> ![Mona Lisa in museum — eye level view](https://cdn.sanity.io/images/2gpum2i6/production/bc12fcb7269c9449f2cbc3b1d1f54c59da4850e3-1456x1424.jpg)
>
> Eye Level View
>
> ![Mona Lisa in museum — worm's eye view](https://cdn.sanity.io/images/2gpum2i6/production/8c3fa60821f9e0f30de348f7827547cb82b564c9-1456x1424.jpg)
>
> Worm's Eye View

> [accordion] Creative & Culture
>
> ![Comic book panel 1](https://cdn.sanity.io/images/2gpum2i6/production/ff4d90d49054184073fcf25b86ac9bcb96f0eb41-1440x832.jpg)
>
> Consistent comic book style across panels
>
> ![Comic book panel 2](https://cdn.sanity.io/images/2gpum2i6/production/7b767ce5259d743e8e98e408e47f9c75fb285882-1440x832.jpg)
>
> Consistent comic book style across panels
>
> ![Comic book panel 3](https://cdn.sanity.io/images/2gpum2i6/production/c146397a89b81fad8af3c246132bcf6163f68af3-1328x800.jpg)
>
> Consistent comic book style across panels
>
> ![Comic book panel 4](https://cdn.sanity.io/images/2gpum2i6/production/2630c974542af56eb8d894f394c340fdf2fd2004-1440x832.jpg)
>
> Consistent comic book style across panels

## API Integration

### Create Request

```bash create_request.sh theme={null}
request=$(curl -X POST \
  'https://api.bfl.ai/v1/flux-2-pro-preview' \
  -H 'accept: application/json' \
  -H "x-key: ${BFL_API_KEY}" \
  -H 'Content-Type: application/json' \
  -d '{
    "prompt": "A serene mountain landscape at golden hour, soft diffused light filtering through clouds",
    "width": 1024,
    "height": 1024
  }')
echo $request
request_id=$(echo $request | jq -r .id)
polling_url=$(echo $request | jq -r .polling_url)
```

```python create_request.py theme={null}
import os
import requests

response = requests.post(
    'https://api.bfl.ai/v1/flux-2-pro-preview',
    headers={
        'accept': 'application/json',
        'x-key': os.environ.get("BFL_API_KEY"),
        'Content-Type': 'application/json',
    },
    json={
        'prompt': 'A serene mountain landscape at golden hour, soft diffused light filtering through clouds',
        'width': 1024,
        'height': 1024,
    },
).json()

request_id = response["id"]
polling_url = response["polling_url"]
```

### Poll for Result

```bash poll_result.sh theme={null}
while true; do
  sleep 0.5
  result=$(curl -s -X 'GET' \
    "${polling_url}" \
    -H 'accept: application/json' \
    -H "x-key: ${BFL_API_KEY}")

  status=$(echo $result | jq -r .status)
  echo "Status: $status"

  if [ "$status" == "Ready" ]; then
    echo "Result: $(echo $result | jq -r .result.sample)"
    break
  elif [ "$status" == "Error" ] || [ "$status" == "Failed" ]; then
    echo "Generation failed: $result"
    break
  fi
done
```

```python poll_result.py theme={null}
import time
import os
import requests

while True:
  time.sleep(0.5)
  result = requests.get(
      polling_url,
      headers={
          'accept': 'application/json',
          'x-key': os.environ.get("BFL_API_KEY"),
      },
      params={'id': request_id}
  ).json()

  if result['status'] == 'Ready':
      print(f"Image ready: {result['result']['sample']}")
      break
  elif result['status'] in ['Error', 'Failed']:
      print(f"Generation failed: {result}")
      break
```

> [!WARNING]
>
> Signed URLs are only valid for 10 minutes. Please retrieve your result within this timeframe.

For all available parameters, endpoints, and model options, see the [API Reference](https://docs.bfl.ml/api-reference).


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
