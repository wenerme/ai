---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://platform.minimaxi.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

# 音乐生成 (Music Generation)

> 使用本接口，输入歌词和歌曲描述，进行歌曲生成。

> [!NOTE]
>
> **Music API 服务调整通知**
>
> 自 2026 年 8 月 20 日起，付费接口（音乐生成、歌词生成）不再面向新用户提供服务，历史付费用户可继续使用现有 API 服务；免费音乐生成接口（Music-3.0-free、Music-2.6-free、music-cover-free）停止服务。
>
> 如需使用音乐生成能力，可使用已发布在 [Hugging Face](https://huggingface.co/MiniMaxAI/MiniMax-Music3) 和 [魔搭 ModelScope](https://modelscope.cn/models/MiniMax/MiniMax-Music3) 的 MiniMax Music 3 开源模型。


## OpenAPI

````yaml api-reference/music/api/openapi.json POST /v1/music_generation
openapi: 3.1.0
info:
  title: MiniMax Music Generation API
  description: >-
    MiniMax music generation API with support for creating music from text
    prompts and lyrics
  license:
    name: MIT
  version: 1.0.0
servers:
  - url: https://api.minimax.cn
security:
  - bearerAuth: []
paths:
  /v1/music_generation:
    post:
      tags:
        - Music
      summary: Music Generation
      operationId: generateMusic
      parameters:
        - name: Content-Type
          in: header
          required: true
          description: 请求体的媒介类型，请设置为 `application/json`，确保请求数据的格式为 JSON
          schema:
            type: string
            enum:
              - application/json
            default: application/json
      requestBody:
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/GenerateMusicReq'
        required: true
      responses:
        '200':
          description: ''
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/GenerateMusicResp'
components:
  schemas:
    GenerateMusicReq:
      type: object
      required:
        - model
      properties:
        model:
          type: string
          description: |-
            使用的模型名称（仅历史付费用户可用；免费模型已于 2026 年 8 月 20 日停止服务）。可选值：

            - `music-3.0`：文本生成音乐，RPM 为 120
            - `music-2.6`：上一代文本生成音乐模型，RPM 为 120
            - `music-cover`：基于参考音频生成翻唱版本，RPM 为 120
          enum:
            - music-3.0
            - music-2.6
            - music-cover
        prompt:
          type: string
          description: >-
            音乐的描述，用于指定风格、情绪和场景。例如"流行音乐, 难过, 适合在下雨的晚上"。<br>注意：

            - `music-3.0` / `music-2.6` 纯音乐（`is_instrumental: true`）：必填，长度限制 [1,
            2000] 个字符

            - `music-3.0` / `music-2.6`（非纯音乐）：可选，长度限制 [0, 2000] 个字符

            - `music-cover`：必填，描述目标翻唱风格，长度限制 [10, 300] 个字符
          maxLength: 2000
        lyrics:
          type: string
          description: >-
            歌曲歌词，使用 `\n` 分隔每行。支持结构标签：`[Intro]`, `[Verse]`, `[Pre Chorus]`,
            `[Chorus]`, `[Interlude]`, `[Bridge]`, `[Outro]`, `[Post Chorus]`,
            `[Transition]`, `[Break]`, `[Hook]`, `[Build Up]`, `[Inst]`,
            `[Solo]`。

            <br>

            注意：

            - `music-3.0` / `music-2.6` 纯音乐（`is_instrumental: true`）：非必填

            - `music-3.0` / `music-2.6`（非纯音乐）：必填，长度限制 [1, 3500] 个字符

            - `music-cover`：可选，如不传则通过 ASR 自动从参考音频中提取歌词，长度限制 [10, 1000] 个字符

            - 当 `lyrics_optimizer: true` 且 `lyrics` 为空时，系统将根据 `prompt` 自动生成歌词
          minLength: 1
          maxLength: 3500
        stream:
          type: boolean
          description: 是否使用流式传输，默认为 `false`
          default: false
        output_format:
          type: string
          description: >-
            音频的返回格式，可选值为 `url` 或 `hex`，默认为 `hex`。当 `stream` 为 `true` 时，仅支持 `hex`
            格式。注意：url 的有效期为 24 小时，请及时下载
          enum:
            - url
            - hex
          default: hex
        audio_setting:
          $ref: '#/components/schemas/AudioSetting'
        aigc_watermark:
          type: boolean
          description: '是否在音频末尾添加水印，默认为 `false`。仅在非流式 (`stream: false`) 请求时生效'
        lyrics_optimizer:
          type: boolean
          description: |-
            是否根据 `prompt` 描述自动生成歌词。仅 `music-3.0` / `music-2.6` 支持。

            设为 `true` 且 `lyrics` 为空时，系统会根据 prompt 自动生成歌词。默认为 `false`
          default: false
        is_instrumental:
          type: boolean
          description: |-
            是否生成纯音乐（无人声）。仅 `music-3.0` / `music-2.6` 支持。

            设为 `true` 时，`lyrics` 字段非必填。默认为 `false`
          default: false
        audio_url:
          type: string
          description: >-
            参考音频的 URL 地址。仅用于 `music-cover` 模型。`audio_url` 和 `audio_base64`
            必须且只能提供其中一个。与 `cover_feature_id` 互斥。


            参考音频要求：

            - 时长：6 秒至 6 分钟

            - 大小：最大 50 MB

            - 格式：支持常见音频格式（mp3、wav、flac 等）
        audio_base64:
          type: string
          description: >-
            Base64 编码的参考音频。仅用于 `music-cover` 模型。`audio_url` 和 `audio_base64`
            必须且只能提供其中一个。与 `cover_feature_id` 互斥。


            参考音频要求：

            - 时长：6 秒至 6 分钟

            - 大小：最大 50 MB

            - 格式：支持常见音频格式（mp3、wav、flac 等）
        cover_feature_id:
          type: string
          description: >-
            [翻唱前处理](/api-reference/music-cover-preprocess) 接口返回的特征
            ID，用于**两步翻唱流程**，支持修改歌词后生成翻唱。


            仅用于 `music-cover` 模型。与 `audio_url` 和 `audio_base64` 互斥。


            - 传入时 `lyrics` 为必填（长度限制 [10, 1000] 个字符）

            - `cover_feature_id` 有效期为 24 小时

            - 相同音频内容返回相同的 `cover_feature_id`
      example:
        model: music-3.0
        prompt: 独立民谣,忧郁,内省,渴望,独自漫步,咖啡馆
        lyrics: |-
          [verse]
          街灯微亮晚风轻抚
          影子拉长独自漫步
          旧外套裹着深深忧郁
          不知去向渴望何处
          [chorus]
          推开木门香气弥漫
          熟悉的角落陌生人看
        audio_setting:
          sample_rate: 44100
          bitrate: 256000
          format: mp3
    GenerateMusicResp:
      type: object
      properties:
        data:
          $ref: '#/components/schemas/MusicData'
        base_resp:
          $ref: '#/components/schemas/BaseResp'
      example:
        data:
          audio: hex编码的音频数据
          status: 2
        trace_id: 04ede0ab069fb1ba8be5156a24b1e081
        extra_info:
          music_duration: 25364
          music_sample_rate: 44100
          music_channel: 2
          bitrate: 256000
          music_size: 813651
        analysis_info: null
        base_resp:
          status_code: 0
          status_msg: success
    AudioSetting:
      type: object
      description: 音频输出配置
      properties:
        sample_rate:
          type: integer
          description: 采样率。可选值：`16000`, `24000`, `32000`, `44100`
        bitrate:
          type: integer
          description: 比特率。可选值：`32000`, `64000`, `128000`, `256000`
        format:
          type: string
          description: 音频编码格式。
          enum:
            - mp3
            - wav
            - pcm
    MusicData:
      type: object
      properties:
        status:
          type: integer
          description: |-
            音乐合成状态：
            1: 合成中
            2: 已完成
        audio:
          type: string
          description: 当 `output_format` 为 `hex` 时返回，是音频文件的 16 进制编码字符串
    BaseResp:
      type: object
      description: 状态码及详情
      properties:
        status_code:
          type: integer
          description: |-
            状态码及其分别含义如下：

            `0`: 请求成功

            `1002`: 触发限流，请稍后再试

            `1004`: 账号鉴权失败，请检查 API-Key 是否填写正确

            `1008`: 账号余额不足

            `1026`: 输入包含敏感内容

            `2013`: 传入参数异常，请检查入参是否按要求填写

            `2049`: 无效的api key

            更多内容可查看 [错误码查询列表](/api-reference/errorcode) 了解详情
        status_msg:
          type: string
          description: 具体错误详情
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
      description: |-
        `HTTP: Bearer Auth`
         - Security Scheme Type: http
         - HTTP Authorization Scheme: Bearer API_key，用于验证账户信息，可在 [账户管理>接口密钥](https://platform.minimax.cn/user-center/basic-information/interface-key) 中查看。

````
