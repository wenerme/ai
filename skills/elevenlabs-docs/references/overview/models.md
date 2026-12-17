# Models

> Learn about the models that power the ElevenLabs API.

## Flagship models

### Text to Speech

#### [Eleven v4](models.md#eleven-v4)

Our most emotive, high quality speech synthesis model

Exceptional voice cloning capabilities

90+ languages supported

100,000 character limit

Support for natural multi-speaker dialogue

#### [Eleven v4 Turbo](models.md#eleven-v4-turbo)

Our most emotive, real-time speech synthesis model

Ultra-low latency (median latency of \~100ms†)

Exceptional voice cloning capabilities

90+ languages supported

Audio tags for fine-grained control

#### [Eleven v3](models.md#eleven-v3)

Our emotionally rich, expressive speech synthesis model

Dramatic delivery and performance

70+ languages supported

5,000 character limit

Support for natural multi-speaker dialogue

#### [Eleven v3 Conversational](models.md#eleven-v3-conversational)

Our expressive, realtime speech synthesis model

Low latency (\~165ms†)

Dramatic delivery and performance

70+ languages supported

Audio tags for fine-grained control

#### [Eleven Multilingual v2](models.md#multilingual-v2)

Lifelike, consistent quality speech synthesis model

Natural-sounding output

29 languages supported

10,000 character limit

Most stable on long-form generations

#### [Eleven Flash v2.5](models.md#flash-v25)

Our fast, affordable speech synthesis model

Ultra-low latency (\~100ms†)

32 languages supported

40,000 character limit

Faster model, 50% lower price per character for API generations

### Speech to Text

#### [Scribe v3](models.md#scribe-v3)

Our most accurate speech recognition model for recorded audio

27% fewer word errors than Scribe v2 on FLEURS

Speaker diarization, up to 32 speakers

Speaker names inferred from the conversation

Numbers as digits or words

Secondary languages for mixed-language audio

Keyterm prompting, up to 1,000 terms

Entity detection and transcript editing

Precise word-level timestamps

#### [Scribe v3 Live](models.md#scribe-v3-live)

Our most accurate real-time speech recognition model

44% lower semantic WER than Scribe v2 Realtime on FLEURS

Turn prediction from conversation context

Multilingual mode for mid-sentence language switches

Keyterm library, up to 10,000 terms

Entity detection and transcript editing

Precise word-level timestamps

Entity detection, 65 entity types

Entity redaction

Transcript editing with natural-language instructions

#### [Scribe v2 Medical](models.md#scribe-v2-medical)

Speech recognition fine-tuned for clinical audio

35% fewer transcription errors on clinical audio than Scribe v2

Same accuracy on everyday speech as Scribe v2

Same features, languages, pricing, and API as Scribe v2

#### [Scribe v3 Live Medical](models.md#scribe-v3-live-medical)

Real-time speech recognition for healthcare voice agents

Available in ElevenAgents only

Built for patient, member and provider calls

Support for 90+ languages

Turn prediction from conversation context

ASR keywords for provider, clinic and drug names

### Voice agents

#### [Eleven Realtime v1 Mini](models.md#eleven-realtime)

Our Realtime model for fast, natural conversation

Complete voice agent with speech recognition, turn-taking, LLM, and voice, tuned as one
system

Optimized for speed and natural conversational flow

Natural turn-taking and interruption handling

90+ languages supported

Available in ElevenAgents and via the OpenAI-compatible Realtime API

#### [Eleven Realtime v1 Max](models.md#eleven-realtime)

Our Realtime model for complex tasks

Complete voice agent with speech recognition, turn-taking, LLM, and voice, tuned as one
system

Optimized for precise, thoughtful responses across multi-step tasks

Tool calling for lookups and actions during a conversation

90+ languages supported

Available in ElevenAgents and via the OpenAI-compatible Realtime API

### Music

#### [Eleven Music v2.5](models.md#eleven-music)

Our most advanced music model

Improved quality and prompt adherence

Richer melodies, deeper arrangements, and more layered instruments.

Same workflows and support: composition plans, audio reference, and inpainting

#### [Eleven Music v2](models.md#eleven-music)

Studio-grade music with natural language prompts in any style

Complete control over genre, style, and structure

Vocals or just instrumental

Multilingual, including English, Spanish, German, Japanese and more

Edit the sound and lyrics of individual sections or the whole song

### Dubbing

#### [Dubbing v2.5](https://elevenlabs.io/docs/overview/capabilities/dubbing#dubbing-v25)

Our most advanced dubbing model, and the first that can sing

Dubs sung vocals in the same pass as dialogue and narration

Full mix in, full mix out, with no stem separation

Speech and background levels follow the source

Preserves emotion, intonation and each speaker's voice

Supports the same languages as Dubbing v2

[Pricing](https://elevenlabs.io/pricing/api)

## Models overview

The ElevenLabs API offers a range of audio models optimized for different use cases, quality levels, and performance requirements.

| Model ID                     | Description                                                                                                                                                                            | Languages                                                                                                                                                                     |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `eleven_v4`                  | Our most emotionally rich, expressive speech synthesis model                                                                                                                           | [90+ languages](models.md#supported-languages)                                                                                                                    |
| `eleven_v4_turbo`            | Our most expressive, real-time speech synthesis model (\~100ms†)                                                                                                                       | [90+ languages](models.md#supported-languages)                                                                                                                    |
| `eleven_v3`                  | Human-like and expressive speech generation                                                                                                                                            | [70+ languages](models.md#supported-languages-2)                                                                                                                  |
| `eleven_v3_conversational`   | Our most expressive, realtime speech synthesis model (\~165ms†)                                                                                                                        | [70+ languages](models.md#supported-languages-2)                                                                                                                  |
| `eleven_ttv_v4`              | Our most expressive voice design and remixing model, built for Eleven v4 (Text to Voice)                                                                                               | [Eleven v4 languages](models.md#supported-languages)                                                                                                              |
| `eleven_ttv_v3`              | Human-like and expressive voice design model (Text to Voice)                                                                                                                           | [70+ languages](models.md#supported-languages-2)                                                                                                                  |
| `eleven_multilingual_v2`     | Our lifelike model with rich emotional expression                                                                                                                                      | `en`, `ja`, `zh`, `de`, `hi`, `fr`, `ko`, `pt`, `it`, `es`, `id`, `nl`, `tr`, `fil`, `pl`, `sv`, `bg`, `ro`, `ar`, `cs`, `el`, `fi`, `hr`, `ms`, `sk`, `da`, `ta`, `uk`, `ru` |
| `eleven_flash_v2_5`          | Ultra-fast model optimized for real-time use (\~100ms†)                                                                                                                                | All `eleven_multilingual_v2` languages plus: `hu`, `no`, `vi`                                                                                                                 |
| `eleven_flash_v2`            | Ultra-fast model optimized for real-time use (\~135ms†)                                                                                                                                | `en`                                                                                                                                                                          |
| `eleven_voice_changer_v2`    | Voice Changer v2. Converts recorded speech or singing into another voice, keeping the original timing and emotion (Speech to Speech)                                                   | Multilingual                                                                                                                                                                  |
| `eleven_multilingual_ttv_v2` | State-of-the-art multilingual voice designer model (Text to Voice)                                                                                                                     | `en`, `ja`, `zh`, `de`, `hi`, `fr`, `ko`, `pt`, `it`, `es`, `id`, `nl`, `tr`, `fil`, `pl`, `sv`, `bg`, `ro`, `ar`, `cs`, `el`, `fi`, `hr`, `ms`, `sk`, `da`, `ta`, `uk`, `ru` |
| `scribe_v2_realtime`         | Real-time speech recognition model                                                                                                                                                     | [90+ languages](https://elevenlabs.io/docs/overview/capabilities/speech-to-text#supported-languages)                                                                                               |
| `scribe_v2`                  | Our previous state-of-the-art speech recognition model, succeeded by `scribe_v3`                                                                                                       | [90+ languages](https://elevenlabs.io/docs/overview/capabilities/speech-to-text#supported-languages)                                                                                               |
| `scribe_v2_medical`          | Speech recognition model specialized for medical and clinical audio                                                                                                                    | [90+ languages](https://elevenlabs.io/docs/overview/capabilities/speech-to-text#supported-languages)                                                                                               |
| `eleven_text_to_sound_v3`    | Sound effects generation from text prompts, with closer prompt following and better vocal and musical sounds than `eleven_text_to_sound_v2`.                                           | N/A                                                                                                                                                                           |
| `eleven_realtime_v1_mini`    | Complete voice agent model configuration, optimized for fast, natural conversation                                                                                                     | [90+ languages](models.md#supported-languages)                                                                                                                    |
| `eleven_realtime_v1_max`     | Complete voice agent model configuration, optimized for complex, multi-step tasks                                                                                                      | [90+ languages](models.md#supported-languages)                                                                                                                    |
| `music_v2_5`                 | Our most advanced music model. Studio-grade generation from text prompts, composition plans and previously generated songs, with improved quality and prompt adherence over `music_v2` | `en`, `es`, `de`, `ja`, and more                                                                                                                                              |
| `music_v2`                   | Studio-grade music generation from text prompts, composition plans and previously generated songs                                                                                      | `en`, `es`, `de`, `ja`, and more                                                                                                                                              |

† Median, excluding application & network latency. See [how latency is measured](https://elevenlabs.io/docs/eleven-api/concepts/latency-methodology).

### Deprecated models

> **Error**
>
> The `music_v1` model is deprecated and will be removed on **January 31, 2027**. The
> `eleven_text_to_sound_v2` model is deprecated and will be removed on **March 1, 2027**. Please
> migrate to the replacement models below for continued service. If your requests don't set
> `model_id`, set it explicitly to the replacement model.

> **Warning**
>
> The `eleven_turbo_v2_5` and `eleven_turbo_v2` models are functionally equivalent to the
> `eleven_flash_v2_5` and `eleven_flash_v2` models respectively, except the latency on the Flash
> models is lower on average. We recommend using the Flash models over Turbo models in all use
> cases.

> **Warning**
>
> The Voice Changer v1 models, `eleven_multilingual_sts_v2` and `eleven_english_sts_v2`, are
> deprecated. They keep working until a removal date is announced. API requests that don't set
> `model_id` use `eleven_english_sts_v2`. To use [Voice Changer v2](#voice-changer-v2), set
> `model_id` to `eleven_voice_changer_v2`.

| Model ID                     | Description                                                     | Languages                                                                                                                                                                                       | Replacement model suggestion |
| ---------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `eleven_turbo_v2_5`          | First generation low-latency model (outclassed by Flash models) | `en`, `ja`, `zh`, `de`, `hi`, `fr`, `ko`, `pt`, `it`, `es`, `id`, `nl`, `tr`, `fil`, `pl`, `sv`, `bg`, `ro`, `ar`, `cs`, `el`, `fi`, `hr`, `ms`, `sk`, `da`, `ta`, `uk`, `ru`, `hu`, `no`, `vi` | `eleven_flash_v2_5`          |
| `eleven_turbo_v2`            | First generation low-latency model (outclassed by Flash models) | `en`                                                                                                                                                                                            | `eleven_flash_v2`            |
| `eleven_multilingual_sts_v2` | Voice Changer v1 Multilingual (Speech to Speech)                | `en`, `ja`, `zh`, `de`, `hi`, `fr`, `ko`, `pt`, `it`, `es`, `id`, `nl`, `tr`, `fil`, `pl`, `sv`, `bg`, `ro`, `ar`, `cs`, `el`, `fi`, `hr`, `ms`, `sk`, `da`, `ta`, `uk`, `ru`                   | `eleven_voice_changer_v2`    |
| `eleven_english_sts_v2`      | Voice Changer v1 English (Speech to Speech)                     | `en`                                                                                                                                                                                            | `eleven_voice_changer_v2`    |
| `scribe_v1`                  | First generation speech recognition (outclassed by v2 models)   | [90+ languages](https://elevenlabs.io/docs/overview/capabilities/speech-to-text#supported-languages)                                                                                                                 | `scribe_v2`                  |
| `music_v1`                   | First generation music generation (outclassed by v2 models)     | `en`, `es`, `de`, `ja`, and more                                                                                                                                                                | `music_v2_5`                 |
| `eleven_text_to_sound_v2`    | Sound effects generation from text prompts (outclassed by v3)   | N/A                                                                                                                                                                                             | `eleven_text_to_sound_v3`    |

## Eleven v4

Eleven v4 is our state of the art speech synthesis model, delivering our highest quality audio, expressiveness, and control over how voices are performed. Eleven v4 supports high-fidelity voice cloning with reliable speaker preservation across long text generations.

This model works well in the following scenarios:

* **Character Voiceovers**: Ideal for gaming and animation due to its emotional range.
* **Emotional Dialogue**: Generate natural, lifelike dialogue with high emotional range and contextual understanding.
* **Audiobook Production**: Perfect for long-form narration with complex emotional delivery.
* **Multilingual Projects**: Maintains consistent voice quality across language switches.

Eleven v4 is available via the [Text to Dialogue API](https://elevenlabs.io/docs/api-reference/text-to-dialogue/convert).

### Supported languages

The Eleven v4 model family supports 90+ languages, including:

*Acehnese (ace), Afrikaans (af), Amharic (am), Antillean Creole (gcf), Arabic (ar), Armenian (hy), Assamese (as), Asturian (ast), Azerbaijani (az), Balinese (ban), Baoulé (bci), Bashkir (ba), Basque (eu), Belarusian (be), Bengali (bn), Betawi (bew), Bhili (bhb), Bikol (bik), Bosnian (bs), Bulgarian (bg), Burmese (my), Cantonese (yue), Catalan (ca), Cebuano (ceb), Croatian (hr), Czech (cs), Danish (da), Dogri (doi), Dutch (nl), English (en), Estonian (et), Ewe (ee), Fang (fan), Filipino (fil), Finnish (fi), French (fr), Fula (Pulaar) (ff), Galician (gl), Georgian (ka), German (de), Greek (el), Gujarati (gu), Hausa (ha), Hebrew (he), Hindi (hi), Hungarian (hu), Icelandic (is), Ilocano (ilo), Indonesian (id), Irish (ga), Italian (it), Jamaican Creole (jam), Japanese (ja), Javanese (jv), Kabyle (kab), Kamba (kam), Kannada (kn), Kashmiri (ks), Kazakh (kk), Khmer (km), Kinyarwanda (rw), Konkani (kok), Korean (ko), Kyrgyz (ky), Lao (lo), Latvian (lv), Lithuanian (lt), Luganda (lg), Luhya (luy), Luxembourgish (lb), Macedonian (mk), Makasar (mak), Malagasy (mg), Malay (ms), Malayalam (ml), Maltese (mt), Mandarin Chinese (zh), Māori (mi), Marathi (mr), Mongolian (mn), Morisyen (mfe), Nepali (ne), Norwegian (no), Occitan (oc), Odia (or), Okinawan (ryu), Papiamento (pap), Pashto (ps), Persian (fa), Polish (pl), Portuguese (pt), Punjabi (pa), Romanian (ro), Russian (ru), Sasak (sas), Serbian (sr), Shona (sn), Sindhi (sd), Sinhala (si), Slovak (sk), Slovenian (sl), Somali (so), Sorani Kurdish (ckb), Spanish (es), Sukuma (suk), Sundanese (su), Swahili (sw), Swedish (sv), Tajik (tg), Tamil (ta), Tatar (tt), Telugu (te), Thai (th), Tibetan (bo), Tigrinya (ti), Tswana (tn), Turkish (tr), Ukrainian (uk), Urdu (ur), Uyghur (ug), Uzbek (uz), Vietnamese (vi), Welsh (cy), Wolof (wo), Yoruba (yo), Zaza (zza), Zulu (zu).*

> **Note**
>
> The `language_code` parameter accepts [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1)
> two-letter codes for most languages. Languages without an ISO 639-1 code use [ISO 639-3](https://en.wikipedia.org/wiki/ISO_639-3) three-letter codes, such as Asturian (`ast`),
> Cantonese (`yue`), Cebuano (`ceb`), Filipino (`fil`), Kamba (`kam`), and Sorani Kurdish (`ckb`).

## Eleven v4 Turbo

Eleven v4 Turbo is our state of the art model for real-time speech synthesis, delivering high quality audio, expressiveness, and control over how voices are performed. Eleven v4 Turbo supports high-fidelity voice cloning and has a median latency of \~100ms. See [how latency is measured](https://elevenlabs.io/docs/eleven-api/concepts/latency-methodology).

This model works well in the following scenarios:

* **Support agents**: Power voice agents that resolve customer queries in realtime.
* **AI assistants**: Generate natural, lifelike dialogue with high emotional range and contextual understanding.
* **Interactive characters**: Excellent for audio experiences with expressive characters.

Eleven v4 Turbo is available via the [Text to Dialogue websocket](https://elevenlabs.io/docs/eleven-api/guides/how-to/websockets/realtime-tdd).

### Supported languages

The Eleven v4 model family supports 90+ languages, including:

*Acehnese (ace), Afrikaans (af), Amharic (am), Antillean Creole (gcf), Arabic (ar), Armenian (hy), Assamese (as), Asturian (ast), Azerbaijani (az), Balinese (ban), Baoulé (bci), Bashkir (ba), Basque (eu), Belarusian (be), Bengali (bn), Betawi (bew), Bhili (bhb), Bikol (bik), Bosnian (bs), Bulgarian (bg), Burmese (my), Cantonese (yue), Catalan (ca), Cebuano (ceb), Croatian (hr), Czech (cs), Danish (da), Dogri (doi), Dutch (nl), English (en), Estonian (et), Ewe (ee), Fang (fan), Filipino (fil), Finnish (fi), French (fr), Fula (Pulaar) (ff), Galician (gl), Georgian (ka), German (de), Greek (el), Gujarati (gu), Hausa (ha), Hebrew (he), Hindi (hi), Hungarian (hu), Icelandic (is), Ilocano (ilo), Indonesian (id), Irish (ga), Italian (it), Jamaican Creole (jam), Japanese (ja), Javanese (jv), Kabyle (kab), Kamba (kam), Kannada (kn), Kashmiri (ks), Kazakh (kk), Khmer (km), Kinyarwanda (rw), Konkani (kok), Korean (ko), Kyrgyz (ky), Lao (lo), Latvian (lv), Lithuanian (lt), Luganda (lg), Luhya (luy), Luxembourgish (lb), Macedonian (mk), Makasar (mak), Malagasy (mg), Malay (ms), Malayalam (ml), Maltese (mt), Mandarin Chinese (zh), Māori (mi), Marathi (mr), Mongolian (mn), Morisyen (mfe), Nepali (ne), Norwegian (no), Occitan (oc), Odia (or), Okinawan (ryu), Papiamento (pap), Pashto (ps), Persian (fa), Polish (pl), Portuguese (pt), Punjabi (pa), Romanian (ro), Russian (ru), Sasak (sas), Serbian (sr), Shona (sn), Sindhi (sd), Sinhala (si), Slovak (sk), Slovenian (sl), Somali (so), Sorani Kurdish (ckb), Spanish (es), Sukuma (suk), Sundanese (su), Swahili (sw), Swedish (sv), Tajik (tg), Tamil (ta), Tatar (tt), Telugu (te), Thai (th), Tibetan (bo), Tigrinya (ti), Tswana (tn), Turkish (tr), Ukrainian (uk), Urdu (ur), Uyghur (ug), Uzbek (uz), Vietnamese (vi), Welsh (cy), Wolof (wo), Yoruba (yo), Zaza (zza), Zulu (zu).*

> **Note**
>
> The `language_code` parameter accepts [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1)
> two-letter codes for most languages. Languages without an ISO 639-1 code use [ISO 639-3](https://en.wikipedia.org/wiki/ISO_639-3) three-letter codes, such as Asturian (`ast`),
> Cantonese (`yue`), Cebuano (`ceb`), Filipino (`fil`), Kamba (`kam`), and Sorani Kurdish (`ckb`).

## Eleven v3

Eleven v3 is our previous generation speech synthesis model which produces natural, life-like speech with high emotional range and contextual understanding across multiple languages.

With Eleven v3 comes a new Text to Dialogue API, which allows you to generate natural, lifelike dialogue with high emotional range and contextual understanding across multiple languages. Eleven v3 can also be used with the Text to Speech API to generate natural, lifelike speech with high emotional range and contextual understanding across multiple languages.

Read more about the Text to Dialogue API [here](https://elevenlabs.io/docs/overview/capabilities/text-to-dialogue).

### Supported languages

The Eleven v3 model supports 70+ languages, including:

*Afrikaans (af), Arabic (ar), Armenian (hy), Assamese (as), Asturian (ast), Azerbaijani (az), Belarusian (be), Bengali (bn), Bosnian (bs), Bulgarian (bg), Burmese (my), Cantonese (yue), Catalan (ca), Cebuano (ceb), Chichewa (ny), Croatian (hr), Czech (cs), Danish (da), Dutch (nl), English (en), Estonian (et), Filipino (fil), Finnish (fi), French (fr), Galician (gl), Georgian (ka), German (de), Greek (el), Gujarati (gu), Hausa (ha), Hebrew (he), Hindi (hi), Hungarian (hu), Icelandic (is), Indonesian (id), Irish (ga), Italian (it), Japanese (ja), Javanese (jv), Kannada (kn), Kazakh (kk), Kirghiz (ky), Korean (ko), Latvian (lv), Lingala (ln), Lithuanian (lt), Luxembourgish (lb), Macedonian (mk), Malay (ms), Malayalam (ml), Maltese (mt), Mandarin Chinese (zh), Māori (mi), Marathi (mr), Mongolian (mn), Nepali (ne), Norwegian (no), Occitan (oc), Odia (or), Pashto (ps), Persian (fa), Polish (pl), Portuguese (pt), Punjabi (pa), Romanian (ro), Russian (ru), Serbian (sr), Sindhi (sd), Slovak (sk), Slovenian (sl), Somali (so), Spanish (es), Swahili (sw), Swedish (sv), Tajik (tg), Tamil (ta), Telugu (te), Thai (th), Turkish (tr), Ukrainian (uk), Urdu (ur), Uzbek (uz), Vietnamese (vi), Welsh (cy), Yoruba (yo).*

> **Note**
>
> The `language_code` parameter accepts [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1)
> two-letter codes for most languages. Languages without an ISO 639-1 code use [ISO 639-3](https://en.wikipedia.org/wiki/ISO_639-3) three-letter codes: Asturian (`ast`), Cantonese
> (`yue`), Cebuano (`ceb`), and Filipino (`fil`).

## Eleven v3 Conversational

Eleven v3 Conversational is our previous generation model for realtime speech synthesis. It produces natural, life-like speech with high emotional range and contextual understanding across multiple languages.

With Eleven v3 Conversational comes a new Text to Dialogue WebSocket, which allows you to generate natural, lifelike dialogue with high emotional range and contextual understanding across multiple languages.

With Eleven v3 Conversational comes a new Text to Dialogue WebSocket, which allows you to generate natural, lifelike dialogue with high emotional range and contextual understanding across multiple languages.

Read more about the Text to Dialogue WebSocket [here](https://elevenlabs.io/docs/eleven-api/guides/how-to/websockets/realtime-tdd).

### Supported languages

The Eleven v3 model supports 70+ languages, including:

*Afrikaans (af), Arabic (ar), Armenian (hy), Assamese (as), Asturian (ast), Azerbaijani (az), Belarusian (be), Bengali (bn), Bosnian (bs), Bulgarian (bg), Burmese (my), Cantonese (yue), Catalan (ca), Cebuano (ceb), Chichewa (ny), Croatian (hr), Czech (cs), Danish (da), Dutch (nl), English (en), Estonian (et), Filipino (fil), Finnish (fi), French (fr), Galician (gl), Georgian (ka), German (de), Greek (el), Gujarati (gu), Hausa (ha), Hebrew (he), Hindi (hi), Hungarian (hu), Icelandic (is), Indonesian (id), Irish (ga), Italian (it), Japanese (ja), Javanese (jv), Kannada (kn), Kazakh (kk), Kirghiz (ky), Korean (ko), Latvian (lv), Lingala (ln), Lithuanian (lt), Luxembourgish (lb), Macedonian (mk), Malay (ms), Malayalam (ml), Maltese (mt), Mandarin Chinese (zh), Māori (mi), Marathi (mr), Mongolian (mn), Nepali (ne), Norwegian (no), Occitan (oc), Odia (or), Pashto (ps), Persian (fa), Polish (pl), Portuguese (pt), Punjabi (pa), Romanian (ro), Russian (ru), Serbian (sr), Sindhi (sd), Slovak (sk), Slovenian (sl), Somali (so), Spanish (es), Swahili (sw), Swedish (sv), Tajik (tg), Tamil (ta), Telugu (te), Thai (th), Turkish (tr), Ukrainian (uk), Urdu (ur), Uzbek (uz), Vietnamese (vi), Welsh (cy), Yoruba (yo).*

> **Note**
>
> The `language_code` parameter accepts [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1)
> two-letter codes for most languages. Languages without an ISO 639-1 code use [ISO 639-3](https://en.wikipedia.org/wiki/ISO_639-3) three-letter codes: Asturian (`ast`), Cantonese
> (`yue`), Cebuano (`ceb`), and Filipino (`fil`).

## Multilingual v2

Eleven Multilingual v2 is a previous generation emotionally-aware speech synthesis model. It produces natural, lifelike speech with high emotional range and contextual understanding across multiple languages.

The model delivers consistent voice quality and personality across all supported languages while maintaining the speaker's unique characteristics and accent.

This model excels in scenarios requiring high-quality, emotionally nuanced speech:

* **Character Voiceovers**: Ideal for gaming and animation due to its emotional range.
* **Professional Content**: Well-suited for corporate videos and e-learning materials.
* **Multilingual Projects**: Maintains consistent voice quality across language switches.
* **Stable Quality**: Produces consistent, high-quality audio output.

While it has a higher latency & cost per character than Flash models, it delivers superior quality for projects where lifelike speech is important.

Our multilingual v2 models support 29 languages:

*English (USA, UK, Australia, Canada), Japanese, Chinese, German, Hindi, French (France, Canada), Korean, Portuguese (Brazil, Portugal), Italian, Spanish (Spain, Mexico), Indonesian, Dutch, Turkish, Filipino, Polish, Swedish, Bulgarian, Romanian, Arabic (Saudi Arabia, UAE), Czech, Greek, Finnish, Croatian, Malay, Slovak, Danish, Tamil, Ukrainian & Russian.*

## Flash v2.5

Eleven Flash v2.5 is a low-latency speech synthesis model designed for real-time applications and Agents Platform. It delivers high-quality speech with a median latency of \~100ms† across 32 languages.

The model balances speed and quality, making it ideal for interactive applications while maintaining natural-sounding output and consistent voice characteristics across languages.

This model is particularly well-suited for:

* **Agents Platform**: Perfect for real-time voice agents and chatbots.
* **Interactive Applications**: Ideal for games and applications requiring immediate response.
* **Large-Scale Processing**: Efficient for bulk text-to-speech conversion.

With its lower price point for API generations and low latency, Flash v2.5 is the cost-effective option for anyone needing fast, reliable speech synthesis across multiple languages.

Flash v2.5 supports 32 languages - all languages from v2 models plus:

*Hungarian, Norwegian & Vietnamese*

† Median, excluding application & network latency. See [how latency is measured](https://elevenlabs.io/docs/eleven-api/concepts/latency-methodology).

### Considerations

#### Text normalization with numbers

When using Flash v2.5, numbers aren't normalized by default in a way you might expect. For example, phone numbers might be read out in way that isn't clear for the user. Dates and currencies are affected in a similar manner.

By default, normalization is disabled for Flash v2.5 to maintain low latency. You can enable text normalization for Flash v2.5 by setting the `apply_text_normalization` parameter to "on" in your request.

The Multilingual v2 model does a better job of normalizing numbers, so we recommend using it for phone numbers and other cases where number normalization is important.

For low-latency or Agents Platform applications, best practice is to have your LLM [normalize the text](https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices#text-normalization) before passing it to the TTS model, or use the `apply_text_normalization` parameter.

## Model selection guide

For guidance on which model best fits your requirements and use case, see the [model selection guide](https://elevenlabs.io/docs/eleven-api/choosing-the-right-model).

#### Requirements

#### Quality

Use `eleven_v4` or `eleven_multilingual_v2`

Best for high-fidelity audio output with rich emotional expression

#### Low-latency

Use `eleven_v4_turbo`

Optimized for real-time applications (\~100ms median latency)

#### Use case

#### Content creation

Use `eleven_v4` or `eleven_multilingual_v2`

Ideal for professional content, audiobooks & video narration.

#### Agents Platform

Use `eleven_v4_turbo`, `eleven_flash_v2_5`, `eleven_flash_v2` or `eleven_multilingual_v2`

Perfect for real-time conversational applications. Use `eleven_v4_turbo` for the most expressive delivery.

#### Voice changer

Use `eleven_voice_changer_v2`

Converts recorded speech or singing into another voice

## Character limits

The maximum number of characters supported in a single text-to-speech request varies by model.

| Model ID                 | Character limit | Approximate audio duration |
| ------------------------ | --------------- | -------------------------- |
| `eleven_v4`              | 100,000         | \~100 minutes              |
| `eleven_v3`              | 5,000           | \~5 minutes                |
| `eleven_flash_v2_5`      | 40,000          | \~40 minutes               |
| `eleven_flash_v2`        | 30,000          | \~30 minutes               |
| `eleven_multilingual_v2` | 10,000          | \~10 minutes               |
| `eleven_multilingual_v1` | 10,000          | \~10 minutes               |
| `eleven_english_sts_v2`  | 10,000          | \~10 minutes               |
| `eleven_english_sts_v1`  | 10,000          | \~10 minutes               |

> **Note**
>
> For longer content, consider splitting the input into multiple requests.

## Scribe v3

Scribe v3 is our most accurate speech recognition model for recorded audio. It is the successor to [Scribe v2](#scribe-v2) and uses the same [Speech to Text API](https://elevenlabs.io/docs/api-reference/speech-to-text/convert) (`POST /v1/speech-to-text`). Pass `scribe_v3` as `model_id`.

This model is well-suited for:

* **Meeting and note-taking tools**: Speaker-labeled transcripts of recorded meetings and calls
* **Media**: Subtitles and captions with speaker labels and word-level timestamps
* **Education**: Recorded lectures with accented or mixed-language speech
* **Contact centers**: Recorded calls for quality assurance and analytics

Compared with Scribe v2, Scribe v3 provides:

* Fewer transcription errors. On the FLEURS benchmark across 102 languages, Scribe v3 lowers the word error rate (WER) from 16.94% to 12.38%, 27% fewer word errors than Scribe v2, and improves on every language tested.
* More accurate speaker labels on multi-speaker audio.
* The `numbers_format` parameter, which writes numbers as digits (`42`) or words (`forty-two`).
* The `secondary_language_codes` parameter, which lists other languages expected in the audio alongside `language_code` to improve accuracy on mixed-language audio.

See [number and language options](https://elevenlabs.io/docs/eleven-api/guides/how-to/speech-to-text/batch/number-and-language-options) to use the new parameters.

> **Note**
>
> ElevenLabs computes FLEURS WER per clip and then averages per language. This produces higher
> figures than the corpus-level WER that is commonly published, so the numbers are not comparable
> with results computed another way.

Scribe v3 keeps the Scribe v2 feature set:

* Support for 90+ languages
* Speaker diarization, up to 32 speakers
* Speaker names inferred from the conversation
* Word-level or character-level timestamps
* Audio event tagging
* [Keyterm prompting](https://elevenlabs.io/docs/eleven-api/guides/how-to/speech-to-text/batch/keyterm-prompting), up to 1,000 terms
* [Entity detection](https://elevenlabs.io/docs/eleven-api/guides/how-to/speech-to-text/batch/entity-detection)
* [Transcript editing](https://elevenlabs.io/docs/eleven-api/guides/how-to/speech-to-text/batch/transcript-editing)
* No verbatim mode
* Export to additional formats such as SRT, DOCX and PDF
* [Webhooks](https://elevenlabs.io/docs/eleven-api/guides/how-to/speech-to-text/batch/webhooks) for asynchronous results

### Upgrading from Scribe v2

Change `model_id` from `scribe_v2` to `scribe_v3`. Existing request parameters work without changes. Scribe v2 remains available.

## Scribe v3 Live

Scribe v3 Live is our most accurate real-time speech recognition model. It is the successor to [Scribe v2 Realtime](#scribe-v2-realtime) and uses the same [realtime WebSocket](https://elevenlabs.io/docs/api-reference/speech-to-text/v-1-speech-to-text-realtime) (`wss://api.elevenlabs.io/v1/speech-to-text/realtime`). Pass `scribe_v3_live` as the `model_id` query parameter.

Scribe v3 Live is a speech to text model. It is separate from [Eleven Realtime](#eleven-realtime), the speech to speech models for voice agents.

This model is well-suited for:

* **Voice agents and contact centers**: Committing a turn when the caller has finished speaking, not at the first pause
* **Live captioning**: Real-time transcripts with word-level timestamps
* **Education and language learning**: Speakers with accents and speakers who switch languages
* **Dictation and assistants**: Domain vocabulary through keyterms

Compared with Scribe v2 Realtime, Scribe v3 Live provides:

* Fewer transcription errors. On the FLEURS benchmark across 73 languages, Scribe v3 Live has a 44% lower semantic WER than Scribe v2 Realtime. On Earnings-22 (accented English financial calls), WER drops from 5.99% to 3.91%, and on VoxPopuli (European Parliament speech) from 2.13% to 1.71%.
* [Turn prediction](https://elevenlabs.io/docs/eleven-api/guides/how-to/speech-to-text/realtime/transcripts-and-commit-strategies#turn-prediction). With `commit_strategy=turn_prediction`, the server commits a segment when the model predicts that the speaker has finished their turn, instead of waiting for silence alone.
* [Multilingual mode](https://elevenlabs.io/docs/eleven-api/guides/how-to/speech-to-text/realtime/language-options#multilingual-mode). With `multilang_mode=true`, each language is transcribed in its own script, including switches in the middle of a sentence.
* A [keyterm library](https://elevenlabs.io/docs/eleven-api/guides/how-to/speech-to-text/batch/keyterm-prompting#keyterm-library) of up to 10,000 terms that the model uses only when it hears a likely match, in addition to the 100 standard keyterms.
* [Realtime diarization](https://elevenlabs.io/docs/eleven-api/guides/how-to/speech-to-text/realtime/diarization). With `diarize=true`, draft speaker labels appear in partial transcripts, and each committed transcript is followed by a separate diarized transcript without delaying the committed text.
* [Speaker names](https://elevenlabs.io/docs/eleven-api/guides/how-to/speech-to-text/realtime/diarization#speaker-names). With `infer_speaker_names=true`, speakers are named from what is said in the conversation.

Scribe v3 Live keeps the Scribe v2 Realtime feature set:

* Support for 90+ languages, with automatic language detection
* Streaming support: send audio in chunks while receiving transcripts in real time
* Multiple audio formats: PCM (8 kHz to 48 kHz) and μ-law encoding
* Manual and Voice Activity Detection (VAD) commit strategies
* Word-level timestamps
* `secondary_languages` to limit language detection to a set of languages
* Keyterm prompting, up to 100 terms
* Entity detection
* Transcript editing
* Background audio filtering

### Upgrading from Scribe v2 Realtime

Change `model_id` from `scribe_v2_realtime` to `scribe_v3_live`. The default commit strategy is still `manual`, so existing integrations behave the same until you set `commit_strategy` to `turn_prediction`. Scribe v2 Realtime remains available.

> **Note**
>
> The official SDKs don't support turn prediction, multilingual mode or the keyterm library yet. To
> use them, connect to the WebSocket API directly.

## Scribe v2

Scribe v2 is our previous state-of-the-art speech recognition model, succeeded by [Scribe v3](#scribe-v3). It is designed for accurate transcription across 90+ languages. It provides precise word-level timestamps and advanced features like speaker diarization and dynamic audio tagging.

This model excels in scenarios requiring accurate speech-to-text conversion:

* **Transcription Services**: Perfect for converting audio/video content to text
* **Meeting Documentation**: Ideal for capturing and documenting conversations
* **Content Analysis**: Well-suited for audio content processing and analysis
* **Multilingual Recognition**: Supports accurate transcription across 90+ languages

Key features:

* Accurate transcription with word-level timestamps
* Speaker diarization for multi-speaker audio
* Dynamic audio tagging for enhanced context
* Support for 90+ languages
* Entity detection
* Keyterm prompting
* Transcript editing

Read more about Scribe v2 [here](https://elevenlabs.io/docs/overview/capabilities/speech-to-text).

## Scribe v2 Realtime

Scribe v2 Realtime is our previous state-of-the-art live speech recognition model, succeeded by [Scribe v3 Live](#scribe-v3-live). It transcribes over 90 languages with a median time to committed transcript of \~150ms. See [how latency is measured](https://elevenlabs.io/docs/eleven-api/concepts/latency-methodology).

This model excels in conversational use cases:

* **Live meeting transcription**: Perfect for realtime transcription
* **AI Agents**: Ideal for live conversations
* **Multilingual Recognition**: Supports accurate transcription across 90+ languages with automatic language recognition

Key features:

* Ultra-low latency: Get committed transcripts with a median latency of \~150 milliseconds
* Streaming support: Send audio in chunks while receiving transcripts in real-time
* Multiple audio formats: Support for PCM (8kHz to 48kHz) and μ-law encoding
* Voice Activity Detection (VAD): Automatic speech segmentation based on silence detection
* Manual commit control: Full control over when to finalize transcript segments
* Entity detection
* Entity redaction
* Transcript editing

Read more about Scribe v2 Realtime [here](https://elevenlabs.io/docs/overview/capabilities/speech-to-text).

## Scribe v2 Medical

Scribe v2 Medical is a batch speech recognition model specialized for medical and clinical audio. It is a fine-tune of Scribe v2 that improves recognition of drug names, anatomy, pathology, and clinical dictation while matching Scribe v2's accuracy on everyday speech. It uses the same Speech to Text API as Scribe v2 and is billed at the same rate. Pass `scribe_v2_medical` as `model_id`.

> **Note**
>
> ### Intended purpose
>
> Scribe v2 Medical is a batch Speech-to-Text API model for developers and
> organizations to integrate into applications that convert clinical audio, including
> clinician-patient conversations, dictation, intake and care-coordination calls, into draft
> transcripts for documentation and related administrative workflows. The resulting text is intended
> for review and correction by a healthcare professional or other authorized user before use. Scribe
> v2 Medical is not intended to interpret clinical information or provide diagnoses, treatment
> recommendations, clinical decisions or other clinical guidance.

This model is well-suited for:

* **Clinical documentation**: Ambient encounters and notes where medical terms surface mid-conversation
* **Dictation**: Dense sequences of medications, dosages, and findings
* **Intake and coordination calls**: Patients describing their own conditions, often over the phone
* **Compliance workflows**: Combine with [entity detection](https://elevenlabs.io/docs/eleven-api/guides/how-to/speech-to-text/batch/entity-detection) for PHI categories

Key features:

* Same request shape as Scribe v2 (`keyterms`, `entity_detection`, `no_verbatim`, diarization, timestamps)
* Improved recognition of medication names, anatomy, and pathology terms
* No regression on everyday speech versus Scribe v2
* Support for 90+ languages
* Speaker diarization for multi-speaker audio
* Dynamic audio tagging
* Entity detection, including PHI categories

Scribe v2 Medical is a batch model. For live transcription, use Scribe v2 Realtime.

Scribe v2 Medical is eligible for HIPAA, with Business Associate Agreements available to Enterprise customers as well as Zero Retention Mode (ZRM). With ZRM enabled, audio input and text output are deleted immediately after each request completes. ElevenLabs retains nothing, and your application receives the full API response and retains transcripts under your own controls.

> **Info**
>
> Companies requiring HIPAA compliance must contact [ElevenLabs Sales](https://elevenlabs.io/contact-sales) to sign a Business Associate Agreement (BAA) before
> sending protected health information.

Read more about Speech to Text [here](https://elevenlabs.io/docs/overview/capabilities/speech-to-text).

## Scribe v3 Live Medical

Scribe v3 Live Medical is a real-time speech recognition model for healthcare voice agents in ElevenAgents. It transcribes patient, member and provider calls so that an agent can act on what it hears, such as a medication, dosage or diagnosis, while the caller is still on the line.

> **Info**
>
> Scribe v3 Live Medical is available in ElevenAgents only. It is not available through the Speech
> to Text API. For medical transcription through the API, use [Scribe v2 Medical](#scribe-v2-medical).

> **Info**
>
> Companies requiring HIPAA compliance must contact [ElevenLabs Sales](https://elevenlabs.io/contact-sales) to sign a Business Associate Agreement (BAA) before
> sending protected health information.

> **Note**
>
> ### Intended purpose
>
> Scribe v3 Live Medical is a speech recognition model for organizations that build ElevenAgents voice
> agents to handle live clinical calls, such as patient, member and provider calls. Its transcripts are
> drafts and are intended for review by a healthcare professional or other authorized user before
> clinical use. Scribe v3 Live Medical is not intended to interpret clinical information or provide
> diagnoses, treatment recommendations, clinical decisions or other clinical guidance.

The model is intended for intake and scheduling calls, member calls about claims and prior authorization, medical information lines and follow-up calls.

Key features:

* Support for 90+ languages. The model transcribes speech in the language it is spoken and does not translate.
* ASR keywords to boost transcription of terms such as provider, clinic and drug names.
* [Turn prediction](#turn-prediction), which uses conversation context to decide when a caller has finished speaking.

### Turn prediction

Silence-based voice activity detection can end a caller's turn during a natural pause. Turn prediction uses the context of the conversation rather than silence alone to decide when the caller has finished, so an agent waits while a caller reads out a member ID, date of birth or phone number.

### Select Scribe v3 Live Medical

Open your agent's **Settings**, go to **Automatic Speech Recognition** and select **Scribe v3 Live Medical** from the **ASR model** dropdown. The option requires the `turn_v3` turn model.

## SFX v3

SFX v3 (`eleven_text_to_sound_v3`) is our newest sound effects model. It uses the same [Sound Effects API](https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert) as `eleven_text_to_sound_v2`: set `model_id` to `eleven_text_to_sound_v3` to use it. `eleven_text_to_sound_v2` is still the default but is deprecated and will be removed on March 1, 2027.

Compared with `eleven_text_to_sound_v2`, SFX v3:

* Follows several instructions in one prompt, such as "Football crowd cheering, hearing a ball drop, crowd booing".
* Handles prompts that include music or vocals, such as "Gospel choir singing hello".
* Produces more natural-sounding results.
* Is less likely to clip on high-frequency sounds such as gongs, chimes and whistles.

Results vary by prompt, so compare both models on your own prompts before switching.

SFX v3 supports looping. Set `loop` to `true` to generate a sound effect that loops smoothly.

In ElevenCreative, SFX v3 is available in Sound Effects, Flows and Studio.

Read more about sound effects [here](https://elevenlabs.io/docs/overview/capabilities/sound-effects).

## Voice Changer v2

Voice Changer v2 (`eleven_voice_changer_v2`) is our newest Voice Changer model. It converts a recorded performance, spoken or sung, into a different voice while keeping the timing and emotion of the original. It uses the same [Voice Changer API](https://elevenlabs.io/docs/api-reference/speech-to-speech/convert) as Voice Changer v1. To use it, set `model_id` to `eleven_voice_changer_v2`: API requests that don't set `model_id` use `eleven_english_sts_v2`.

Compared with Voice Changer v1, Voice Changer v2:

* Produces output that sounds closer to the target voice.
* Follows rhythm, pitch, and finer inflections more closely, with more natural breaths and laughs.
* Converts singing, following the melody of the source while applying the timbre of the target voice.
* Renders audio at 48kHz. Request a 48kHz `output_format`, such as `wav_48000`, to receive it at that sample rate. The default `output_format`, `mp3_44100_128`, is 44.1kHz.

Whispers, laughs, breaths and pauses in the source performance carry through to the new voice. Any voice in your library can be the target, including cloned and designed voices.

This model works well in the following scenarios:

* **Game dialogue**: Record a line once and hear it in different character voices.
* **Post-production**: Replace or re-voice dialogue while keeping the actor's delivery.
* **Music and creator tools**: Convert a sung performance into another voice.

Voice Changer v2 converts speech to speech and singing to singing (turning speech into a song is not currently supported). Singing conversion does not capture every vocal dynamic, such as falsetto, and results vary by style. Generate a few takes and keep the best one.

Optional controls set the mode (`speech` or `singing`), pitch, accent, melody and cadence of the output. They work only with `eleven_voice_changer_v2`. See [Voice Changer v2 controls](https://elevenlabs.io/docs/overview/capabilities/voice-changer#voice-changer-v2-controls) for each field, its range and its default.

Voice Changer v2 is designed for recorded audio. For real-time voice conversations, use [ElevenAgents](https://elevenlabs.io/docs/eleven-agents/overview).

Read more about Voice Changer [here](https://elevenlabs.io/docs/overview/capabilities/voice-changer).

## Voice Changer v1

Voice Changer v1 is the previous generation of voice changer models. It covers two models:

* **Voice Changer v1 Multilingual** (`eleven_multilingual_sts_v2`): Multilingual voice changer model. It often outperforms `eleven_english_sts_v2`, even for English content.
* **Voice Changer v1 English** (`eleven_english_sts_v2`): English-only voice changer model.

Both IDs end in `_v2` because the models were built on Multilingual v2 text to speech. The IDs are unchanged and keep working, and the API also accepts `eleven_voice_changer_v1_multilingual` and `eleven_voice_changer_v1_english` for them. Both models are [deprecated](#deprecated-models).

Our multilingual v2 models support 29 languages:

*English (USA, UK, Australia, Canada), Japanese, Chinese, German, Hindi, French (France, Canada), Korean, Portuguese (Brazil, Portugal), Italian, Spanish (Spain, Mexico), Indonesian, Dutch, Turkish, Filipino, Polish, Swedish, Bulgarian, Romanian, Arabic (Saudi Arabia, UAE), Czech, Greek, Finnish, Croatian, Malay, Slovak, Danish, Tamil, Ukrainian & Russian.*

## Eleven Realtime

Eleven Realtime is a new class of Speech to Speech models for building natural voice agents. Each Realtime model is a complete voice agent: speech recognition, voice activity detection and turn-taking, LLM, and text to speech, selected and tuned by ElevenLabs to work together as one system. Select a Realtime model and you get a well-performing agent from a single choice, with no components to configure.

Two Realtime models are available.

**Eleven Realtime v1 Mini** (`eleven_realtime_v1_mini`) is optimized for fast, natural conversation and works well in the following scenarios:

* **AI assistants**: Fast, expressive dialogue where the conversation itself is the product.
* **Educational tutors**: Natural back-and-forth that keeps up with the learner's pace.
* **Interactive characters**: Expressive characters for games and entertainment.

**Eleven Realtime v1 Max** (`eleven_realtime_v1_max`) is optimized for complex tasks and works well in the following scenarios:

* **Customer support**: Resolving queries that require following a process and looking up information.
* **Lead qualification**: Structured conversations that gather information and decide next steps.
* **Multi-step workflows**: Tasks that call tools to look things up or take actions.

Key features:

* Speech recognition, turn-taking, language model, and voice in one model choice
* Natural turn-taking and interruption handling
* Tool calling
* Customizable voices from the ElevenLabs voice library
* Support for 90+ languages
* Switch between v1 Mini and v1 Max with a model selection, not an integration change

Eleven Realtime is available in two places:

* **ElevenAgents**: Set the agent's **Voice mode** to **Realtime**, then choose a model. In the API, CLI and SDKs, set `conversation_config.realtime_model`. Agents stay in Custom mode until you switch them. See [Realtime models](https://elevenlabs.io/docs/eleven-agents/customization/realtime-models).
* **Realtime API**: Designed to be compatible with OpenAI's Realtime API over WebSocket. Set the session `model` when you mint a client secret. It defaults to `eleven_realtime_v1_mini`. If you are already using OpenAI's Realtime API, see the [migration guide](https://elevenlabs.io/docs/eleven-agents/guides/openai-realtime-compatibility).

> **Note**
>
> Realtime models are rolling out gradually, so they may not be available in your workspace yet.

In ElevenAgents, a Realtime agent is billed the standard ElevenAgents per-minute rate plus input, cached input and output tokens at the Realtime model's rates. Through the Realtime API, you pay per minute of connected audio plus tokens. Eleven Realtime v1 Max costs more per token than v1 Mini. See [API pricing](https://elevenlabs.io/pricing/api) for current rates.

### Benchmarks

Artificial Analysis evaluated both models independently at launch in October 2026:

| Benchmark           | What it measures                                                          | v1 Mini | v1 Max |
| ------------------- | ------------------------------------------------------------------------- | ------- | ------ |
| Big Bench Audio     | Reasoning, from 1,000 questions asked by voice                            | 75.9%   | 98.8%  |
| Full-Duplex-Bench   | Conversational dynamics: pauses, turn-taking, interruptions, backchannels | 95.8%   | 94.1%  |
| Speech Agent Arena  | Human preference in blind side-by-side live conversations                 | 988     | 998    |
| Tool use            | Share of tool-use tasks completed                                         | 60.3%   | 87.1%  |
| Time to first audio | Average time before the model starts speaking                             | 0.62s   | 0.57s  |

Both models respond at about the same speed. Choose v1 Max when the agent relies on multi-step tool calls or follows long or complex instructions. See the [Artificial Analysis Speech to Speech leaderboard](https://artificialanalysis.ai/speech-to-speech) for current results.

### Supported languages

Realtime models support 90+ languages. See the [Eleven v4 language list](models.md#supported-languages).

Read more about Eleven Realtime [here](https://elevenlabs.io/docs/overview/capabilities/eleven-realtime).

## Eleven Music

Eleven Music is our studio-grade music generation model. It allows you to generate music with natural language prompts in any style.

This model is excellent for the following scenarios:

* **Game Soundtracks**: Create immersive soundtracks for games
* **Podcast Backgrounds**: Enhance podcasts with professional music
* **Marketing**: Add background music to ad reels

Key features:

* Complete control over genre, style, and structure
* Vocals or just instrumental
* Multilingual, including English, Spanish, German, Japanese and more
* Edit the sound and lyrics of individual sections or the whole song

Read more about Eleven Music [here](https://elevenlabs.io/docs/overview/capabilities/music).

## Concurrency and priority

Your subscription plan determines how many requests can be processed simultaneously and the priority level of your requests in the queue.
Speech to Text has an elevated concurrency limit.
Once the concurrency limit is met, subsequent requests are processed in a queue alongside lower-priority requests.
In practice this typically only adds \~50ms of latency.

To estimate the concurrency limit your traffic needs, use the [concurrency estimator](https://elevenlabs.io/docs/overview/administration/workspaces/concurrency-estimator).

| Plan       | Concurrency Limit  (Multilingual v2) | Concurrency Limit  (Flash) | STT Concurrency Limit | Realtime STT Concurrency limit | Music Concurrency limit | SFX Concurrency limit | Priority level |
| ---------- | ------------------------------------ | -------------------------- | --------------------- | ------------------------------ | ----------------------- | --------------------- | -------------- |
| Free       | 2                                    | 4                          | 8                     | 6                              | 0                       | 4                     | 3              |
| Starter    | 3                                    | 6                          | 12                    | 9                              | 2                       | 4                     | 4              |
| Creator    | 5                                    | 10                         | 20                    | 15                             | 2                       | 6                     | 5              |
| Pro        | 10                                   | 20                         | 40                    | 30                             | 2                       | 6                     | 5              |
| Scale      | 15                                   | 30                         | 60                    | 45                             | 5                       | 8                     | 5              |
| Business   | 15                                   | 30                         | 60                    | 45                             | 5                       | 8                     | 5              |
| Enterprise | Elevated                             | Elevated                   | Elevated              | Elevated                       | Highest                 | Elevated              | 6              |

> **Note**
>
> Startup grants recipients receive Scale level benefits.

The response headers include `current-concurrent-requests` and `maximum-concurrent-requests` which you can use to monitor your concurrency.

### API requests per minute vs concurrent requests

It's important to understand that **API requests per minute** and **concurrent requests** are different metrics that depend on your usage patterns.

API requests per minute can be different from concurrent requests since it depends on the length of time for each request and how the requests are batched.

**Example 1: Spaced requests**
If you had 180 requests per minute that each took 1 second to complete and you sent them each 0.33 seconds apart, the max concurrent requests would be 3 and the average would be 3 since there would always be 3 in flight.

**Example 2: Batched requests**
However, if you had a different usage pattern such as 180 requests per minute that each took 3 seconds to complete but all fired at once, the max concurrent requests would be 180 and the average would be 9 (first 3 seconds of the minute saw 180 requests at once, final 57 seconds saw 0 requests).

Since our system cares about concurrency, requests per minute matter less than how long each of the requests take and the pattern of when they are sent.

How endpoint requests are made impacts concurrency limits:

* With HTTP, each request counts individually toward your concurrency limit.
* With the Text to Speech WebSocket, only the time where our model is generating audio counts towards your concurrency limit. This means that for most of the time, an open websocket doesn't count towards your concurrency limit at all.
* The Text to Dialogue WebSockets work differently: each open connection reserves one dialogue session from a separate pool for as long as it stays open, and audio generated over the connection does not count towards your standard concurrency limit. This is designed to be simpler to reason about as one connection is one session, and your dialogue session limits are sized to adjust to this new concurrency methodology. See [Text to Dialogue concurrency](#text-to-dialogue-concurrency).

### Understanding concurrency limits

The concurrency limit associated with your plan should not be interpreted as the maximum number of simultaneous conversations, phone calls character voiceovers, etc that can be handled at once.
The actual number depends on several factors, including the specific AI voices used and the characteristics of the use case.

As a general rule of thumb, a concurrency limit of 5 can typically support up to approximately 100 simultaneous audio broadcasts.

This is because of the speed it takes for audio to be generated relative to the time it takes for the TTS request to be processed.
The diagram below is an example of how 4 concurrent calls with different users can be facilitated while only hitting 2 concurrent requests.

![Concurrency limits](https://elevenlabs.io/docs/_fern-files/_img/dcc5e3bd18993a9f862bd526f3dc1b32cfa89003a58ded6f4f6a7bda1bd5a2ea.webp)

#### Building AI Voice Agents

Where TTS is used to facilitate dialogue, a concurrency limit of 5 can support about 100 broadcasts for balanced conversations between AI agents and human participants.

For use cases in which the AI agent speaks less frequently than the human, such as customer support interactions, more than 100 simultaneous conversations could be supported.

#### Character voiceovers

Generally, more than 100 simultaneous character voiceovers can be supported for a concurrency limit of 5.

The number can vary depending on the character’s dialogue frequency, the length of pauses, and in-game actions between lines.

#### Live Dubbing

Concurrent dubbing streams generally follow the provided heuristic.

If the broadcast involves periods of conversational pauses (e.g. because of a soundtrack, visual scenes, etc), more simultaneous dubbing streams than the suggestion may be possible.

If you exceed your plan's concurrency limits at any point and you are on the Enterprise plan, model requests may still succeed, albeit slower, on a best efforts basis depending on available capacity.

> **Note**
>
> To increase your concurrency limit & queue priority, [upgrade your subscription plan](https://elevenlabs.io/pricing/api).
>
> Enterprise customers can request a higher concurrency limit by contacting their account manager.

### Text to Dialogue concurrency

Text to Dialogue requests are metered in two different ways depending on how you call the API:

* **HTTP endpoints** ([Create dialogue](https://elevenlabs.io/docs/api-reference/text-to-dialogue/convert) and [Stream dialogue](https://elevenlabs.io/docs/api-reference/text-to-dialogue/stream)) count toward your plan's standard concurrency limit while audio is being generated, like any other Text to Speech request.
* **WebSocket endpoints** such as the [Text to Dialogue WebSocket](https://elevenlabs.io/docs/api-reference/text-to-dialogue/ttd-websocket) are metered as **dialogue sessions**. An open connection holds a dialogue session for as long as it stays open, whether or not audio is currently being generated.

Session-based metering keeps capacity planning simple: one connection is one session, so your usage doesn't fluctuate with generation activity. Because a session is held for the whole connection rather than only while audio is generating, your dialogue session limits are sized to adjust to this new concurrency methodology.

| Plan       | WebSocket Sessions |
| ---------- | ------------------ |
| Free       | 14                 |
| Starter    | 21                 |
| Creator    | 35                 |
| Pro        | 70                 |
| Scale      | 105                |
| Business   | 105                |
| Enterprise | Elevated           |

If you open a connection while all of your workspace's dialogue sessions are in use, the new connection is rejected with a `too_many_concurrent_requests` error. To free sessions, close connections you no longer need — a connection also closes automatically after 20 seconds of inactivity unless you send `keep_alive` messages.

To monitor dialogue sessions, view the **Concurrent requests** metric in the Usage view of [usage analytics](https://elevenlabs.io/app/developers/analytics/usage) (or open **MCP and API** in the sidebar and select the **Monitoring** tab). Dialogue sessions are reported as their own series, **TTD Websocket Sessions**, separate from your other concurrent requests.

### Scale testing concurrency limits

Scale testing can be useful to identify client side scaling issues and to verify concurrency limits are set correctly for your usecase.

It is heavily recommended to test end-to-end workflows as close to real world usage as possible, simulating and measuring how many users can be supported is the recommended methodology for achieving this. It is important to:

* Simulate users, not raw requests
* Simulate typical user behavior such as waiting for audio playback, user speaking or transcription to finish before making requests
* Ramp up the number of users slowly over a period of minutes
* Introduce randomness to request timings and to the size of requests
* Capture latency metrics and any returned error codes from the API

For example, to test an agent system designed to support 100 simultaneous conversations you would create up to 100 individual "users" each simulating a conversation. Conversations typically consist of a repeating cycle of \~10 seconds of user talking, followed by the TTS API call for \~150 characters, followed by \~10 seconds of audio playback to the user. Therefore, each user should follow the pattern of making a websocket Text-to-Speech API call for 150 characters of text every 20 seconds, with a small amount of randomness introduced to the wait period and the number of characters requested. The test would consist of spawning one user per second until 100 exist and then testing for 10 minutes in total to test overall stability.

#### Scale testing script example

This example uses [locust](https://locust.io/) as the testing framework with direct API calls to the ElevenLabs API.

It follows the example listed above, testing a conversational agent system with each user sending 1 request every 20 seconds.

**`Python`**

```python title="Python" {12}
import json
import random
import time
import gevent
import locust
from locust import User, task, events, constant_throughput
import websocket

# Averages up to 10 seconds of audio when played, depends on the voice speed
DEFAULT_TEXT = (
    "Hello, this is a test message. I am testing if a long input will cause issues for the model "
    "like this sentence. "
)

TEXT_ARRAY = [
    "Hello.",
    "Hello, this is a test message.",
    DEFAULT_TEXT,
    DEFAULT_TEXT * 2,
    DEFAULT_TEXT * 3
]

# Custom command line arguments
@events.init_command_line_parser.add_listener
def on_parser_init(parser):
    parser.add_argument("--api-key", default="YOUR_API_KEY", help="API key for authentication")
    parser.add_argument("--encoding", default="mp3_22050_32", help="Encoding")
    parser.add_argument("--text", default=DEFAULT_TEXT, help="Text to use")
    parser.add_argument("--use-text-array", default="false", help="Text to use")
    parser.add_argument("--voice-id", default="aria", help="Text to use")


class WebSocketTTSUser(User):
    # Each user will send a request every 20 seconds, regardless of how long each request takes
    wait_time = constant_throughput(0.05)

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.api_key = self.environment.parsed_options.api_key
        self.voice_id = self.environment.parsed_options.voice_id
        self.text = self.environment.parsed_options.text
        self.encoding = self.environment.parsed_options.encoding
        self.use_text_array = self.environment.parsed_options.use_text_array
        if self.use_text_array:
            self.text = random.choice(TEXT_ARRAY)
        self.all_recieved = False

    @task
    def tts_task(self):
        # Do jitter waiting of up to 1 second
        # Users appear to be spawned every second so this ensures requests are not aligned
        gevent.sleep(random.random())

        max_wait_time = 10

        # Connection details
        uri = f"{self.environment.host}/v1/text-to-speech/{self.voice_id}/stream-input?auto_mode=true&output_format={self.encoding}"
        headers = {"xi-api-key": self.api_key}

        ws = None
        self.all_recieved = False
        try:
            init_msg = {"text": " "}
            # Use proper header format for websocket - this is case sensitive!
            ws = websocket.create_connection(uri, header=headers)
            ws.send(json.dumps(init_msg))

            # Start measuring after websocket initiated but before any messages are sent
            send_request_time = time.perf_counter()
            ws.send(json.dumps({"text": self.text}))

            # Send to flush and receive the audio
            ws.send(json.dumps({"text": ""}))

            def _receive():
                t_first_response = None
                audio_size = 0
                try:
                    while True:
                        # Wait up to 10 seconds for a response
                        ws.settimeout(max_wait_time)
                        response = ws.recv()
                        response_data = json.loads(response)

                        if "audio" in response_data and response_data["audio"]:
                            audio_size = audio_size + len(response_data["audio"])

                        if t_first_response is None:
                            t_first_response = time.perf_counter()
                            first_byte_ms = (
                                t_first_response - send_request_time
                            ) * 1000
                            if audio_size is None:
                                # The first response should always have audio
                                locust.events.request.fire(
                                    request_type="websocket",
                                    name="Bad Response (no audio)",
                                    response_time=first_byte_ms,
                                    response_length=audio_size,
                                    exception=Exception("Response has no audio"),
                                )
                                break

                        if "isFinal" in response_data and response_data["isFinal"]:
                            # Fire this event once finished streaming, but report the important TTFB metric
                            locust.events.request.fire(
                                request_type="websocket",
                                name="TTS Stream Success (First Byte)",
                                response_time=first_byte_ms,
                                response_length=audio_size,
                                exception=None,
                            )
                            break

                except websocket.WebSocketTimeoutException:
                    locust.events.request.fire(
                        request_type="websocket",
                        name="TTS Stream Timeout",
                        response_time=max_wait_time * 1000,
                        response_length=audio_size,
                        exception=Exception("Timeout waiting for response"),
                    )
                except Exception as e:
                    # Typically JSON decode error if the server returns HTTP backoff error
                    locust.events.request.fire(
                        request_type="websocket",
                        name="TTS Stream Failure",
                        response_time=0,
                        response_length=0,
                        exception=e,
                    )
                finally:
                    self.all_recieved = True

            gevent.spawn(_receive)

            # Sleep until recieved so new tasks aren't spawned
            while not self.all_recieved:
                gevent.sleep(1)

        except websocket.WebSocketTimeoutException:
            locust.events.request.fire(
                request_type="websocket",
                name="TTS Stream Timeout",
                response_time=max_wait_time * 1000,
                response_length=0,
                exception=Exception("Timeout waiting for response"),
            )
        except Exception as e:
            locust.events.request.fire(
                request_type="websocket",
                name="TTS Stream Failure",
                response_time=0,
                response_length=0,
                exception=e,
            )
        finally:
            # Try and close the websocket gracefully
            try:
                if ws:
                    ws.close()
            except Exception:
                pass

```
