> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Lyria prompt guide

The Gemini API offers Lyria models for music generation and editing:

* **Lyria 4 (`lyria-4`)**: 48 kHz stereo songs (~45 seconds to 5 minutes) with instrumental audio references, multi-turn editing, inpainting, outpainting, and single-stem edits. See [Generate and edit music with Lyria](/docs/music-generation).
* **Lyria 3.5 and Lyria 3 Clip**: Text- and image-to-music generation for 30-second clips or full-length songs.
* **Lyria RealTime** ([Shut down](/docs/deprecations#lyria-deprecated-models)): Experimental model for real-time music streaming over WebSockets, shut down on December 15, 2026, with no automatic rerouting. See the archived [Real-time music generation using Lyria RealTime](/docs/realtime-music-generation) reference.

Use descriptive text prompts, musical terms, and structural cues across these models.

## Prompt fundamentals {#prompt-fundamentals}

Your prompt can be a short phrase:

```prompt
A folk song about cute cats avoiding puddles, female vocals, acoustic guitar, sound of rain
```

Or a structured, detailed description:

```prompt
A 1980s-style synth-pop track with a driving beat, shimmering synthesizers, and a catchy, anthemic chorus. The song should have a retro-futuristic feel with modern production polish. Upbeat tempo around 120 BPM, clear verse-chorus structure, and a memorable instrumental hook. The lyrics describe getting ready for a party.
```

Both short and detailed prompts produce strong results. Use the following strategies to guide the model toward the exact sound you want.

## Genre and style {#genre-and-style}

Lead your prompt with the primary genre. You can combine genres to create unique hybrids:

* A fusion of metal and hip-hop
* Death metal combined with operatic vocals
* Classical chamber music with dark electronic drone elements
* Modern electronic dance music (EDM) mixed with Europop

You can also specify a musical era or regional variant:

* Early 1990s boom-bap hip-hop
* 1960s French yé-yé pop
* 1980s post-punk and new wave
* 2000s mainstream R&B
* Berlin minimal techno or Bay Area hyphy

### Genre keywords {#genre-keywords}

Use these recognized genre terms in your prompts for Lyria models:

* **Electronic & Dance**: `Acid House, Breakbeat, Chillout, Chiptune, Deep House, Drum & Bass, Dubstep, EDM, Electro Swing, Glitch Hop, Hyperpop, Minimal Techno, Moombahton, Psytrance, Synthpop, Techno, Trance, Trip Hop, Vaporwave`
* **Hip-Hop & R&B**: `808 Hip Hop, Boom-Bap, Contemporary R&B, G-funk, Grime, Lo-Fi Hip Hop, Neo-Soul, New Jack Swing, Trap Beat`
* **Rock & Alternative**: `Alternative Country, Blues Rock, Classic Rock, Funk Metal, Garage Rock, Indie Folk, Indie Pop, Post-Punk, 60s Psychedelic Rock, Shoegaze, Surf Rock`
* **Jazz, Soul & Funk**: `Acid Jazz, Afrobeat, Bossa Nova, Disco Funk, Funk, Jazz Fusion, Latin Jazz`
* **Folk & Traditional**: `Bengal Baul, Bhangra, Bluegrass, Celtic Folk, Cumbia, Indian Classical, Irish Folk, Merengue, Polka, Reggae, Reggaeton, Renaissance Music, Salsa`
* **Classical & Acoustic**: `Baroque, Orchestral Score, Piano Ballad`

## Instruments and textures {#instruments-and-textures}

Lyria selects appropriate instrumentation for the requested genre automatically. If you want specific instruments or unusual combinations, declare them explicitly:

```prompt
A dance track with a driving beat, shimmering synthesizers, and a catchy, anthemic chorus. A saxophone solo enters during the bridge.
```

Describe how instruments sound and interact to set mood and texture:

* A distorted 303 bassline cutting through crisp, tight hi-hats
* Warm, analog synth pads swelling beneath a dry, intimate acoustic guitar
* A wall of sound built from multiple layers of fuzz guitar, with distant, reverb-soaked vocals

### Instrument keywords {#instrument-keywords}

* **Keyboards & Synths**: `Buchla Synths, Clavichord, Dirty Synths, Harpsichord, Mellotron, Moog Oscillations, Ragtime Piano, Rhodes Piano, Smooth Pianos, Spacey Synths, Synth Pads`
* **Bass & Drums**: `303 Acid Bass, 808 Hip Hop Beat, Boomy Bass, Conga Drums, Drumline, Funk Drums, Precision Bass, Tabla, TR-909 Drum Machine`
* **Guitars & Strings**: `Banjo, Balalaika, Bouzouki, Cello, Charango, Dulcimer, Fiddle, Flamenco Guitar, Guitar, Harp, Koto, Lyre, Mandolin, Pipa, Shamisen, Shredding Guitar, Sitar, Slide Guitar, Viola Ensemble, Warm Acoustic Guitar`
* **Wind & Brass**: `Alto Saxophone, Bagpipes, Bass Clarinet, Didgeridoo, Harmonica, Ocarina, Trumpet, Tuba, Woodwinds`
* **Percussion**: `Bongos, Djembe, Glockenspiel, Hang Drum, Kalimba, Maracas, Marimba, Mbira, Steel Drum, Vibraphone`

## Song structure and timing {#structure-and-timing}

For Lyria 4 and Lyria 3.5, define song progression with section tags or arrows:

* `[Intro] -> [Verse 1] -> [Chorus] -> [Verse 2] -> [Chorus] -> [Bridge] -> [Outro]`
* Start with a quiet piano intro, build into an energetic verse, pause for a moment of silence, then explode into the chorus.

You can direct energy dynamics and transitions:

* Build tension through the pre-chorus, then drop to silence before an explosive chorus
* Gradual crescendo throughout the song, adding one instrument per section
* A sudden stop after the bridge, followed by an a cappella chorus

You can also prompt specific timing markers:

* Build to a beat drop at 12 seconds
* Vocal sample repeats every 4 bars
* The chorus kicks in at 22 seconds

## Lyrics and vocals {#lyrics-and-vocals}

Lyria 4 and Lyria 3.5 generate vocal tracks with lyrics by default. Provide your own lyrics, ask the model to write them, or request an instrumental track.

### Use your own lyrics {#own-lyrics}

Include your lyrics directly in the prompt beneath a `Lyrics:` header. Tag each section to guide vocal delivery:

```prompt
Lyrics:

[Intro]
Ooooh, yeah

[Verse 1]
Early morning rain on the window pane
City lights wash away the pain
Walking down this empty street again

[Chorus]
We keep moving on (moving on)
Until the morning light
Everything will be alright
```

Use parentheses for backing vocals, echoes, or ad-libs, like `(moving on)`.

### Direct generated lyrics {#generated-lyrics}

When asking Lyria 4 or Lyria 3.5 to write lyrics, outline the narrative, emotion, or key phrases:

```prompt
The lyrics describe driving down the Pacific Coast Highway at sunset. The mood is nostalgic and reflective. Include an uplifting, anthemic chorus about second chances and starting over.
```

For electronic and dance genres, request short repeating vocal hooks:

```prompt
An upbeat dance-pop track with a repetitive, high-energy vocal hook: "Feel the rhythm all night long."
```

### Vocal delivery and singer profiles {#vocal-delivery}

Specify gender, vocal range, and timbre for precise delivery:

* **Female Soprano**: Clear, crystalline timbre with an agile, soaring delivery. Bright tone capable of airy, breathy textures.
* **Female Alto**: Rich, warm, and husky lower range. Smoky timbre with a soulful, resonant chest voice.
* **Male Tenor**: Bright, piercing, and energetic. Youthful timbre with high belting power that cuts through dense mixes.
* **Male Baritone**: Deep, velvet-smooth chest voice with a warm, soothing, crooning delivery.
* **Weathered Rocker**: Raspy, gritty timbre reminiscent of 1990s alternative rock. Raw emotional intensity with strained upper notes.

### Non-lyrical vocal effects {#vocal-effects}

You can also prompt for spoken dialogue, vocal chops, and sampling effects:

* A vintage radio broadcast voice introduces the song before the beat kicks in
* A spoken voice whispers right before the drop, followed by high-energy synths
* Chopped, pitch-shifted vocal samples looping as an instrumental rhythm element

## Musical parameters {#musical-parameters}

Refine your prompt with standard musical properties:

* **Tempo (BPM)**: Set the tempo directly (e.g. `120 BPM`, `slow tempo around 72 BPM`, `fast 160 BPM`).
* **Key and Scale**: Specify the root key and tonality (e.g. `in G major`, `in D minor`, `in C pentatonic`).
* **Mood and Atmosphere**: Use descriptive emotional adjectives:
  `Ambient, Bright, Chill, Dark, Dreamy, Emotional, Ethereal, Euphoric, Funky, Groovy, Melancholic, Nostalgic, Ominous, Psychedelic, Relaxed, Soulful, Triumphant, Upbeat, Whimsical`

## Audio references, inpainting, outpainting, and editing (Lyria 4) {#editing-prompts}

With `lyria-4`, your phrasing selects how an uploaded instrumental clip is used.
Specify a loose style reference or a timeline-locked source track, and name the
exact span, boundary, or stem to change.

### Steer instrumental audio references {#audio-ref-prompts}

*   **Condition a new song on style:** Ask for a *new* composition inspired by
    the upload's mood, groove, or palette:
    ```prompt
    Using the warm analog texture and 92 BPM pocket of this instrumental reference, compose a new 2-minute neo-soul track with mellow Fender Rhodes, muted trumpet fills, and smooth male vocals.
    ```

*   **Build an arrangement around a sketch (timeline-locked):** State that the
    uploaded recording stays intact on its original timeline:
    ```prompt
    Keep this acoustic guitar riff intact on its exact timeline and build a full indie-folk band around it: brushed snare, warm upright bass, subtle Hammond organ, and intimate female vocals.
    ```

*   **Swap the lead instrument on a melodic clip:** Ask to replace the
    instrument performing the melody:
    ```prompt
    Re-perform this solo piano melody on a soaring cinematic string quartet with warm hall reverb, removing the piano completely.
    ```


### Edit and inpaint localized spans {#inpaint-prompts}

Specify exact timestamps (`M:SS` to `M:SS`) or section headers from the
generated song plan (`interaction.output_text` in the Interactions API or text
parts in `generateContent`), and state what stays unchanged:

*   **Timestamp window inpaint:**
    ```prompt
    Between 0:32 and 0:48, replace the synth lead with a gritty blues electric guitar solo while keeping everything before 0:32 and after 0:48 completely unchanged.
    ```

*   **Section-scoped arrangement edit:**
    ```prompt
    In the second Chorus, keep the lead vocal melody and lyrics identical, drop the drums to half-time, and bring in a punchy brass section.
    ```

*   **Targeted lyric edit or translation:**
    ```prompt
    Translate the Chorus into Spanish while keeping the exact same melody, tempo, vocal timbre, and backing arrangement.
    ```


### Extend, prepend, and insert sections {#outpaint-prompts}

*   **Extend the ending (append):**
    ```prompt
    Extend the end of this song by 45 seconds: drop into a stripped-back piano bridge, build through a drum roll into one bigger final chorus, and finish with a clean acoustic fade-out.
    ```

*   **Prepend an intro before `0:00`:** Use *prepend* ("replace the intro" edits
    the existing intro in place):
    ```prompt
    Prepend a 15-second atmospheric intro with distant rain and solo electric piano chords before the current track starts, keeping the existing song intact after it.
    ```

*   **Insert a section:**
    ```prompt
    Insert a 16-second percussive breakdown between the second Chorus and the Outro.
    ```


### Single-stem edits {#stem-prompts}

Request one stem change per turn. Chain turns by using `previous_interaction_id`
(or `Part.thought_signature` on `generateContent`) for multi-stem workflows:

*   **Isolate:** `Isolate only the drum kit and percussion.`
*   **Remove:** `Remove the lead guitar across the entire song while keeping vocals, bass, and drums unchanged.`
*   **Add:** `Add a warm cello counter-melody starting in Verse 2 through the final chorus.`
*   **Swap:** `Swap the synth bass for a warm, fingerpicked Motown electric bass.`

## Lyria RealTime prompts (shut down) {#realtime-prompting}

> **Warning:**
>
> Lyria RealTime (`lyria-realtime-exp`) and the
> [Live Music API](/api-reference/live-music) (`BidiGenerateMusic` endpoint) are
> [deprecated](/docs/deprecations#lyria-deprecated-models) and were shut down on
> December 15, 2026. API requests to `lyria-realtime-exp` fail, and the API
> doesn't automatically reroute requests.
>
> Remove or disable Live Music API and Google GenAI SDK `live.music.connect`
> calls. For non-real-time music generation, use
> [`lyria-4`](/docs/models/lyria-4), [`lyria-3.5`](/docs/models/lyria-3.5), or
> [`lyria-3-clip-preview`](/docs/models/lyria-3-clip-preview). See
> [Generate and edit music with Lyria](/docs/music-generation).

Lyria RealTime used weighted prompts rather than a single monolithic prompt string. That approach blended multiple musical influences dynamically and steered music continuously over a WebSocket connection.

### Weighted prompt structure {#weighted-prompts}

Each weighted prompt consisted of a descriptive text phrase and a floating-point weight:

```python
prompts = [
    types.WeightedPrompt(text="minimal techno", weight=1.0),
    types.WeightedPrompt(text="deep sub bass", weight=0.6),
    types.WeightedPrompt(text="shimmering hi-hats", weight=0.4),
]
```

### Real-time steering strategies {#steering-strategies}

* **Blending genres**: Weighted prompts blended distinct styles by assigning balanced weights:
  * `ambient synth pads (weight: 0.8)` + `lo-fi hip-hop drums (weight: 0.6)`
  * `flamenco guitar (weight: 0.7)` + `deep house groove (weight: 0.5)`

* **Dynamic transitions**: Sessions transitioned smoothly by adjusting prompt weights over time:
  1. Started with `chill jazz piano (weight: 1.0)`.
  2. Gradually added `electronic breakbeat (weight: 0.3)`.
  3. Increased `electronic breakbeat` to `0.8` while lowering `chill jazz piano` to `0.3`.

* **Layering elements**: Separating instrument tags and mood tags allowed independent weight adjustments:
  * Prompt 1: `bossa nova guitar (weight: 0.9)`
  * Prompt 2: `warm acoustic bass (weight: 0.7)`
  * Prompt 3: `subtle vinyl crackle (weight: 0.3)`


## Example prompts {#example-prompts}

### Lyria 4, Lyria 3.5, and Lyria 3 Clip examples

* **Lo-Fi Study Beat (`lyria-3-clip-preview`)**:
  ```prompt
  A 30-second lofi hip hop beat with dusty vinyl crackle, mellow Rhodes piano chords, a relaxed boom-bap drum groove at 82 BPM, and a warm upright bassline. Instrumental only.
  ```

* **Pop Anthem**:
  ```prompt
  An upbeat, feel-good indie-pop song in G major at 122 BPM. Bright acoustic guitar strumming, driving kick drum, handclaps, and warm female vocal harmonies. The lyrics describe an unforgettable summer road trip with friends.
  ```

* **Cinematic Cyberpunk**:
  ```prompt
  Dark, cinematic cyberpunk synthwave at 110 BPM in D minor. Heavy distorted bass, ominous arpeggiated analog synthesizers, distant metallic percussion, and an ethereal female vocalise swelling during the climax.
  ```


### Lyria RealTime steering set (shut down)

This archived reference example is for Lyria RealTime, which was shut down on December 15, 2026.

```python
# Initial high-energy groove
await session.set_weighted_prompts(
    prompts=[
        types.WeightedPrompt(text="techno groove", weight=1.0),
        types.WeightedPrompt(text="acid 303 bass", weight=0.8),
    ]
)

# Transition to a melodic breakdown
await session.set_weighted_prompts(
    prompts=[
        types.WeightedPrompt(text="ambient synth pads", weight=1.0),
        types.WeightedPrompt(text="subtle reverberant piano", weight=0.7),
        types.WeightedPrompt(text="techno groove", weight=0.2),
    ]
)
```

## What's next {#whats-next}

* [Generate and edit music with Lyria](/docs/music-generation): Generate and edit full songs and 30-second clips with the Interactions API or `generateContent`.
* [Real-time music generation using Lyria RealTime](/docs/realtime-music-generation) ([Shut down](/docs/deprecations#lyria-deprecated-models)): View archived reference documentation for Lyria RealTime, which was shut down on December 15, 2026.
