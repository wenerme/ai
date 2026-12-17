# Model Map

Vidu currently offers models such as ViduQ3, ViduQ2, ViduQ1, and Vidu2.0, suitable for video generation, audio generation, direct audio-video output, and other domains:

## [**Video Generation**](https://platform.vidu.cn/docs/reference-to-video)

### ViduQ4 Preview

| Model | Viduq4-preview |
| --- | --- |
| Introduction | Next-gen flagship for expressive audio & video |
| Resolution | 540p, 720p, 1080p，2k，4k |
| Frame rate | 24fps |
| Duration | 1-16s selectable |
| Image-to-video | ✔️ |
| Reference-to-video | ✔️ |

### ViduQ3 Series

| Model | viduq3-pro | viduq3-mix | viduq3-drama | viduq3-ad | viduq3-turbo |
| --- | --- | --- | --- | --- | --- |
| Introduction | - Supports synchronized audio-video output - Supports intelligent shot switching - More vivid, expressive, and three-dimensional video content | - Better overall balance, suitable for general scenarios, with continuous upgrades to consistency and aesthetics - Supports synchronized audio-video output - Supports intelligent shot switching | - Model for the comic drama industry - Supports synchronized audio-video output - Best results in the Q3 series, with strong dialogue, character positioning, motion effects, and cinematic storytelling ability, and excels at film-style camera language | - Model for the advertising industry - Intelligent shot switching with reasonable pacing and good detail consistency, suitable for 5-8s short ad clips | - Supports synchronized audio-video output - Supports intelligent shot switching - Fast generation speed |
| Resolution | 540p, 720p, 1080p | 540p, 720p, 1080p | 720p, 1080p | 720p, 1080p | 540p, 720p, 1080p |
| Frame rate | 24fps | 24fps | 24fps | 24fps | 24fps |
| Duration | 1-16s selectable | 1-16s selectable | 3-15s selectable | 3-15s selectable | 1-16s selectable |
| Image-to-video | ✔️ | - | - | - | ✔️ |
| Reference-to-video | - | ✔️ | ✔️ | ✔️ | ✔️ |
| First and last frame | ✔️ | - | - | - | ✔️ |
| Text-to-video | ✔️ | - | - | - | ✔️ |
| Effects/Templates | - | - | - | - | - |

### **ViduQ2 Series**

| Model | viduq2-pro | viduq2 | viduq2-turbo |
| --- | --- | --- | --- |
| Introduction | - Better visual aesthetics - Supports video editing capability in reference-to-video scenarios | - Good dynamic effects, strong emotional expression, richer details | New model, fast speed |
| Resolution | 540p, 720p, 1080p | 540p, 720p, 1080p | 540p, 720p, 1080p |
| Frame rate | 24fps | 24fps | 24fps |
| Duration | 1-10s selectable | 1-10s selectable | 1-10s selectable |
| Image-to-video | ✔️ | - | ✔️ |
| Reference-to-video | ✔️ | ✔️ | - |
| First and last frame | ✔️ | - | ✔️ |
| Text-to-video | - | ✔️ | - |
| Effects/Templates | - | - | - |

### ViduQ1 Series

| Model | viduq1 | viduq1-classic |
| --- | --- | --- |
| Introduction | Sharp visuals | Rich and stable camera movement |
| Resolution | 1080p | 1080p |
| Frame rate | 24fps | 24fps |
| Duration | 5s | 5s |
| Image-to-video | ✔️ | ✔️ |
| Reference-to-video | ✔️ | - |
| First and last frame | ✔️ | ✔️ |
| Text-to-video | ✔️ | - |
| Effects/Templates | - | - |

### **Vidu2.0 Series**

| Model | vidu2.0 |
| --- | --- |
| Introduction | Fast generation speed |
| Resolution | 360p, 720p, 1080p |
| Frame rate | 32fps |
| Duration | 4s, 8s |
| Image-to-video | ✔️ |
| Reference-to-video | ✔️ |
| First and last frame | ✔️ |
| Text-to-video | - |
| Effects/Templates | ✔️ |

## [**Real-Time Digital Human**](https://platform.vidu.cn/docs/vidu-s1)

### Vidu S2

| Model | Avatar Real-Time Edition | Avatar Component Edition | Avatar Non-Real-Time Edition | Editing Edition |
| --- | --- | --- | --- | --- |
| Input | Digital human image + persona + user audio/video stream, etc. | Digital human audio + action text | Digital human image + digital human audio + action text | User audio/video stream + replacement image |
| Output | Real-time audio/video stream | Real-time audio/video stream | MP4 video file | Real-time audio/video stream |
| RTC | ✔️ | - | Not applicable | ✔️ |
| ASR | ✔️ | - | Not applicable | - |
| LLM | ✔️ | - | Not applicable | Not applicable |
| TTS | ✔️ | - | ✔️ | - |
| Real-time capability | Real-time streaming | Real-time streaming | Asynchronous file | Real-time streaming |
| Flexibility | Low, closed pipeline but fast to integrate | High, fully customizable model and voice selection | Medium, precise action choreography possible | Low, closed pipeline but fast to integrate |
| Typical customers | Social companionship, e-commerce shopping guides, online education, game NPCs | Existing real-time voice systems needing a digital human avatar | Bulk production of voiceover videos, course recording, marketing materials | Live streaming with real-time person/outfit/background replacement, or adding style filters |

## [**Image Generation**](https://platform.vidu.cn/docs/reference-to-image)

| Capability/Model | viduq2 | viduq1 |
| --- | --- | --- |
| Text-to-image | ✔️ | - |
| Reference-to-image | ✔️ | ✔️ |
| Image editing | ✔️ | - |
| Text-to-image | ✔️ | - |
| Effects/Templates | ✔️ | ✔️ |
| Resolution | 1080p, 2K, 4K | 1080p |
| Supported number of images | 0-7 images | 1-7 images |
| Aspect ratio | `auto`, `16:9`, `9:16`, `1:1`, `3:4`, `4:3`, `21:9`, `2:3`, `3:2` | `16:9`, `9:16`, `1:1`, `4:3`, `3:4` |

## [**Audio Generation**](https://platform.vidu.cn/docs/text-to-audio)

| Capability | Supported |
| --- | --- |
| Text-to-audio | ✔️ |
| Controllable text-to-sound-effect | ✔️ |
| Speech synthesis | ✔️ |
| Voice cloning | ✔️ |
| Duration | 2-10s |

## [**Industry Products**](https://platform.vidu.cn/docs/one-click-general-film)

### General Internet

| Capability | Introduction |
| --- | --- |
| Music MV | - Simply upload 1 music audio track + 1-7 reference images, paired with lyrics/prompts, to produce a complete narrative MV in one click - Automatically breaks down the lyrics' plot and links it into a coherent storyline, with shots closely matching the mood of the lyrics, giving the MV both "audiovisual feel" and "storytelling" - No more variable-speed and repetitive shots — coherent, smooth plot progression - Supports style parameter input (e.g. photorealistic, 3D modeling, 2D animation), with improved character consistency - Accurately reproduces the character appearance, outfit, and temperament from reference images, as well as style tone, filters, and scene elements, with support for unifying style across multiple images - Automatically achieves precise lyric-subtitle synchronization, with shot switches/action transitions matching the music's beat and melody, while also supporting subtitles |
| Motion Control | - Significantly enhanced background stability, with clearer and smoother character movement - Specially tuned for animal scenes, supporting animal dancing. - Enhanced optimization for imitating special-angle actions, such as top-down and low-angle shots. |
| Lip Sync | Input text/audio driven, generates a video with matching lip movements |
| Video Extension | Extends a Vidu video, selectable from 1-7s |
| Smart Multi-Frame | Set multiple keyframes to generate high-quality, long-duration video |
| Smart Ultra HD - Premium | Improves video resolution, supporting 1080p, 2K, and 4K respectively |
| Template-Based Final Cut | Combines multiple effects into a standard final-cut template |
| Recommended Prompts | Recommends suitable prompts based on 1-7 input images |

### Comic Drama

| Capability | Introduction |
| --- | --- |
| One-Click Narrated Comic | - Fast, batch-production tool for AI-narrated dramas - An all-in-one solution addressing the four core pain points of narrated-drama video production: high cost, low ROI, inability to scale, and poor scene continuity |
| Short Drama Final Cut | - ✅Significantly enhanced character and scene consistency - ✅More stable spatial positioning of subjects, less prone to misalignment - ✅Natural and smooth motion logic, strong continuity after shot switches, smoother plot delivery - ✅Comprehensively optimized visual quality and aesthetics - ✅Synchronized audio and visuals give premium dramas an "integrated audiovisual" feel — finished the moment it's generated, no post-production dubbing needed - ✅A single plan can cover 2-30s, up to just over 1 minute of content |

### Advertising

| Capability | Introduction |
| --- | --- |
| One-Click Ad Final Cut | - Upload one or more images to generate a marketing video of any length from 15-60s, ready for direct launch and effective customer acquisition - 💡The video follows a logical throughline of "attention-grabbing creative opening, detailed showcase in the middle, and conversion-driving conclusion," showcasing each product's unique features - 💡Automatically matches the most suitable model persona, eliminating the hassle of not having a real model shoot - 💡Supports multi-language TTS output, adapting voiceover narration for different regions at home and abroad - 💡Supports inputting a product link 🔗 (new) |
| One-Click Replication | - 【One】viral video + 【one】image gets you a similar, complete marketing video - Multi-element imitation, including camera movement, lighting, and actions, while avoiding homogenized material - Both video and audio can be imitated, achieving true viral-hit replication |
| Series Ads | - Optimized for short-video platforms: native vertical aspect ratio, with pacing aligned to viewing habits on platforms like Douyin, Kuaishou, and Xiaohongshu — ready to use on export. - Character IP builds trust: a recurring fixed character builds emotional identification with users, so products the character recommends naturally carry a sense of story and trust, rather than feeling like an ad. - High content retention: comic dramas have complete narratives, and users' habit of following the series drives ongoing return visits, giving accounts far higher fan stickiness than a single product-showcase video. - One-click output of long durations: breaks past the 15-second single-generation cap of mainstream video models, supporting direct output of complete videos up to 30 seconds |
| Trending-Topic Ads | - 【One】description of the target selling point + target product, plus 【one or more】images, gets you a trending-topic marketing video - From autonomous marketing-strategy planning to direct output of a 30-second video, the agent handles everything for you - Abstracts trending-topic effects, precisely expressing the connection between the trend and the selling point |
