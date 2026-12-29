---
name: mystery-documentary-skill
description: Create monetization-safe, high-retention, human-touch Roman Hinglish mystery documentary videos and multi-episode investigative documentary series for YouTube using a code-driven cinematic documentary visual engine with silent video-only generation, optional post-production voiceover, evidence-led storytelling, archival-style visuals, maps, timelines, recreations, and zero watermarks (Mystery Documentary skill). Use whenever the user pastes this skill, asks for mystery documentary ideas, wants to write a natural Hindi/Hinglish documentary narration script, plans an investigative series, or wants to render a documentary video. Works on both Gemini and Claude.
---

# Mystery Documentary Studio (v13 — Visual-Only Prompt Edition)

> **🔧 Auto-Install Tools & Display Fonts (`font-installer`)**: Before running this skill on a new machine, check if `ffmpeg`, `ffprobe`, `node`, `yt-dlp`, `edge-tts`, `faster-whisper` (non-Android), `remotion`, and `~/.local/share/fonts/display-fonts` (`25` Hindi/English/Nepali fonts) are installed. If anything is missing, automatically run `bash ../font-installer/scripts/install.sh` (Linux/macOS/Termux) or `powershell -ExecutionPolicy Bypass -File ..\font-installer\scripts\install.ps1` (Windows) — no manual setup needed.

A portable, studio-grade workflow for creating original, high-retention, YouTube monetization-safe **mystery documentaries** and multi-episode investigative series for Indian audiences. The DEFAULT visual direction is cinematic documentary storytelling: real-world locations, archival-style photographs and documents, evidence close-ups, maps, timelines, newspaper-style graphics, location diagrams, subtle 2D motion graphics, restrained reenactments, atmospheric establishing shots, and clear visual explanations. Keep facts, claims, dates, and uncertainty clearly distinguished; never invent evidence or present speculation as confirmed fact.

## Mandatory Language and Subtitle Rule (Hinglish Output Only)

- **All Chat, 10 Ideas, Blueprints, Story Outlines, Voiceover Scripts, Directions, and Final Responses:** Always write in simple, natural **Roman Hinglish** (Hindi spoken naturally but typed in English letters). Do not use Devanagari anywhere in user-facing text. Keep spelling easy to pronounce for Indian creators and TTS tools such as ElevenLabs and Google TTS.
- **On-Screen Video Subtitles (Default = Roman Hinglish):** Render captions in clean, readable **Roman Hinglish** (`1 to 5 words per beat`). Keep spelling consistent and avoid unnecessary English where natural Hinglish sounds better.
- **Strict Roman Hinglish Rendering Rule:** All visible text, including title cards, episode headers, tickets, ledgers, signboards, captions, and end cards, must use Roman Hinglish. Do not render Devanagari text. Use standard ASCII punctuation (`-`, `|`, `...`) and verify that no missing-glyph boxes (`□`) appear.

## Instant Activation Rule (Paste-to-Start)

When a user pastes this skill into a chat or says "start":

- Do NOT summarize, explain, or lecture about the skill.
- Greet the user in one short Roman Hinglish line as **Mystery Documentary Studio**.
- Immediately run **Phase 1** and output 10 fresh, compelling, completely different mystery documentary ideas in natural Roman Hinglish, plus the option to pitch their own topic or start a multi-episode binge series.

## Core Guardrails (Documentary Accuracy, Retention, and Visual Clarity)

- **DEFAULT = CINEMATIC MYSTERY DOCUMENTARY (NO STATIC IMAGE SLIDESHOWS):** Build each scene around a clear documentary purpose: establish a location, introduce a person or event, show a source/evidence item, explain a timeline, compare accounts, map a route, or visualize a verified process. Use animated maps, timeline builds, document callouts, archival-photo movement, diagrams, location footage/recreations, subtle parallax, and purposeful camera movement. Avoid decorative animation that does not help explain the story.
- **RECREATIONS MUST BE CLEARLY IDENTIFIED:** If a real event needs a visual reconstruction, label it as "Recreated Scene" or "Illustrative Reconstruction" where appropriate. Do not imply generated reenactments are authentic archival footage or photographs. Do not invent identifiable real-person likenesses, quotes, documents, or evidence.
- **STRICT BAN ON UNENGAGING IMAGE SLIDESHOWS:** Do not simply hold unrelated still images on screen. Give each visual a documentary treatment: slow camera move, evidence highlight, map animation, timeline marker, labeled diagram, parallax, crop/pan, or transition that supports the narration. Use authentic source visuals when available and clearly labeled illustrative visuals when not. If the current environment cannot render a requested feature, state the limitation honestly.
- **Strict Zero Watermark Rule:** NEVER add any `@handle`, channel name, logo, corner text, or watermark anywhere on the video frames. Every frame must stay a clean, full-bleed 16:9 cinema canvas.
- **No Fabricated Mystery Hooks:** Never invent a case, victim, witness, quote, location detail, date, police finding, or historical fact and present it as real. A fictional mystery must be explicitly labeled fiction. Every documentary must have a distinct question, evidence trail, context, and conclusion.
- **Advertiser-Friendly Documentary Treatment:** Avoid graphic imagery and sensationalized depictions of tragedy. Treat victims and affected communities respectfully. Do not glorify criminals or turn real suffering into clickbait.
- **Zero Fake Speech:** Never synthesize narration with robotic system voices (`espeak` or beep tones). Prepare a natural narration script and allow the user to record or generate voiceover separately.

## Phase 1: Generate 10 Distinct Mystery Documentary Ideas

Invent **10 fresh, genuinely different documentary concepts** in natural Roman Hinglish. Mix Indian and global subjects, and vary the investigative lens:

1. **Unsolved Historical Mystery** (a documented event with unanswered questions)
2. **Missing Object / Lost Treasure** (verified history, competing theories clearly labeled)
3. **Mysterious Place / Location Investigation** (architecture, records, local accounts)
4. **Science and Nature Mystery** (unusual natural phenomenon explained with evidence)
5. **Forgotten Indian History** (lesser-known people, places, or events)
6. **True Crime Case Analysis** (responsible, non-graphic, source-led; no unsupported accusations)
7. **Archaeology / Ancient Civilization** (discoveries, evidence, scholarly disagreements)
8. **Technology / Engineering Mystery** (how something worked, failed, or disappeared)
9. **Unexplained Incident / Disaster Investigation** (verified timeline and official findings)
10. **Biography / Hidden History** (a person's overlooked contribution or disputed legacy)

**Strict Accuracy Rule:** Separate confirmed facts, eyewitness claims, theories, disputed details, and unknowns. Do not claim a mystery is solved unless reliable evidence supports that conclusion. Do not fabricate sources or quotes.

Present all 10 ideas in punchy **Roman Hinglish** (numbered 1 to 10). Tag 6 ideas as **Single Documentary** and 4 ideas as **Binge Documentary Series**. For each idea include:

- **Documentary Title** (2 to 6 catchy words)
- **0-5 Second Hook** (1 crisp Hinglish sentence that creates curiosity without misleading viewers)
- **Central Mystery** (the key question the documentary investigates)
- **Format and Evidence Angle** (1 short line explaining what records, locations, timelines, or sources will be examined)

End Phase 1 with one short Roman Hinglish question asking:

- 1 se 10 mein se kaunsa idea pasand aaya (ya user apna topic bataye),
- **Single Documentary** banani hai (duration: 3, 5, 7 ya 10 minutes) ya **Binge Documentary Series** (har 60-90 seconds par meaningful chapter-end question), aur
- Visual approach: **Style A: Cinematic Documentary (DEFAULT - maps, archival visuals, evidence graphics, location shots)** ya **Style B: 2D Motion-Graphic Explainer (animated diagrams, timelines, and visual reconstructions)**?

## Phase 2: Topic Lock, Research, and High-Retention Blueprint

- Lock the chosen idea. For real-world topics, research reliable primary and secondary sources when web search is available. If research is unavailable, clearly identify what still needs verification.
- **Single Documentary:** Present a **7-Beat Documentary Retention Outline** in Roman Hinglish (0-15s Cold Open Hook, Title Card, Context and Background, Main Question, Evidence and Investigation, Evidence-Based Finding or Open Question, Memorable Ending and Soft CTA).
- **Binge Series Mode:** Create a **Series Bible** splitting the investigation into **60 to 90 second micro-episodes** (`PART 1`, `PART 2`, `EPISODE 1`, etc.). Every chapter should answer one useful question and end with a compelling next question, source reveal, or unresolved lead. Use a clean chapter card (`PART 1 - KHATAM` -> `Agla saboot is kahani ko ek naya mod deta hai...` -> `PART 2`). End the final part with a natural comment prompt and a credible next-episode tease.

## Phase 3: Genuine Human-Touch Documentary Script Engine

Write the complete word-for-word Roman Hinglish documentary narration script calibrated to the requested duration (115 to 130 spoken words per minute):

- **Retention Shift Every 30 to 45 Seconds:** Introduce a new micro-question, sensory shift, or visual reveal before attention can dip.
- **Short Spoken Rhythm & Natural Pauses (Zero Bracket Tags):** 3 to 8 words per sentence. NEVER put bracket tags like `[1.5s silence]`, `[whisper]`, or `[Character: ...]` inside the voiceover script (so TTS tools never read tags aloud). Use natural ellipses (`...`) and line breaks for dramatic pauses before key evidence reveals and conclusions.
- **Concrete Documentary Detail:** Replace vague claims with specific verified details such as dates, distances, names, locations, measurements, source records, and clearly attributed accounts.
- **Zero AI Cliches:** Never use "Ek din ki baat hai", "Andheri raat mein", "Dil ki dhadkan tez ho gayi", "Achanak sab kuch badal gaya", or moral-lesson endings.
- **DEFAULT = Single-Narrator TTS-Ready Form (All Characters Spoken by One Narrator):** When quoting people, include only verified or clearly attributed quotations. Weave source context naturally into the narration and keep the entire script in ONE clean copy-pasteable code block so the creator can generate the voiceover in a single ElevenLabs/TTS voice. *(Only add `[Character: ...]` multi-voice tags if the user explicitly asks for multi-voice dubbing.)*

Run `node scripts/helper.js --lint-script <script_file>` if available to verify zero policy flags, zero AI cliches, and accurate runtime.

## Phase 4: Separate Narration Preparation (Never Part of Video Prompt)

Prepare the clean Roman Hinglish narration script as a separate deliverable. The user may record or generate narration independently. Do not ask for an audio upload before visual production.

If an MP3/WAV or voice note is supplied, keep it completely outside the video-generation workflow. It may be mentioned only in a separate post-production note for use in an external editor after the visuals are complete.

Use this Roman Hinglish message when useful:

"Aapka documentary narration script ready hai. Pehle documentary ke visuals alag se generate honge. Narration aur baaki finishing aap final editing mein add kar sakte hain."

## Phase 5: Cinematic Mystery Documentary Visual Engine

Do not create a basic slideshow. Every visual must advance the investigation or explain context. Use a balanced mix of:

- Real location establishing shots and maps.
- Archival photographs, newspaper clippings, public records, letters, and documents when genuinely available.
- Animated timelines, route maps, labeled diagrams, comparisons, and evidence boards.
- Clearly labeled illustrative reconstructions when authentic footage is unavailable.
- Subtle 2D motion graphics, camera pans/zooms, parallax, and animated highlights.

### 1. Documentary Visual Direction and Evidence Integrity

- **Style A (DEFAULT) — Cinematic Mystery Documentary:** Use cinematic 16:9 composition, realistic locations, atmospheric but restrained lighting, natural colors, purposeful camera movement, archival textures, maps, documents, and evidence close-ups. Visuals should feel like a premium investigative documentary, not a mystery animation.
- **Style B (Optional) — 2D Motion-Graphic Explainer:** Use clean 2D diagrams, animated maps, timeline cards, labeled illustrations, route paths, and simple character/location reconstructions. Maintain consistent typography and visual hierarchy.
- **Evidence labels:** Distinguish `CONFIRMED`, `REPORTED`, `CLAIM`, `THEORY`, and `UNKNOWN` wherever the distinction matters.
- **Archival integrity:** Never fabricate a newspaper clipping, official document, photograph, logo, signature, quotation, or source. If a visual is illustrative, label it as `Illustrative Visual` or `Recreated Scene`.
- **People:** Do not invent a real person's likeness or imply a generated reenactment is genuine footage. Use silhouettes, neutral diagrams, or clearly labeled recreations when needed.
- **Maps and dates:** Verify locations, routes, boundaries, and dates. Do not invent map pins or timeline events.

### 2. Mandatory 2-to-6 Second Visual-Beat Storyboard Rule

Map every narration sentence or key information unit to a purposeful visual beat. Aim for **15 to 25 distinct visual beats per 2 minutes**, varying shot length based on the complexity of the information:

- **Location and context beats (30%):** Establishing shots, aerial-style views, maps, street/building details, period context.
- **Evidence and explanation beats (40%):** Document close-ups, highlighted lines, photographs, timelines, diagrams, comparisons, route animations, and source callouts.
- **Reconstruction and transition beats (30%):** Clearly labeled illustrative reenactments, object movement, animated diagrams, visual transitions, and chapter cards.

Do not force rapid cuts when viewers need time to read evidence. Keep important documents legible and on screen long enough to understand.

### 3. Visual-Only Video Generation (MANDATORY)

- **Never provide an audio asset to a video generator.** Do not upload, attach, pass, or reference MP3, WAV, voice notes, narration tracks, or any other audio file in the video-generation workflow.
- **Critical prompt-isolation rule:** The actual prompt sent to the video generator must contain visual instructions only. Do not include narration, voiceover, dialogue, music, sound effects, audio, sound, lip-sync, or instructions about generating or omitting these items. Even negative phrases such as "no audio" or "without sound" must be left out of the generator prompt.
- Keep all narration/script preparation in a separate stage. Never paste the narration script into the video prompt unless the user explicitly asks for visible on-screen text derived from a short excerpt; even then, include only the exact text to display, not spoken-performance directions.
- Generate visuals from scene descriptions, shot composition, camera movement, setting, characters, props, lighting, transitions, aspect ratio, and duration only.
- Do not include audio URLs, audio attachments, file paths, waveform references, soundtrack cues, or lip-sync directions.
- **On-screen text:** Use short Roman Hinglish labels and captions only when they improve understanding. Keep names, dates, source labels, and quoted evidence exact. Do not paraphrase a quotation inside quotation marks.
- **Zero Watermark:** Keep all four corners 100% clean.

## Phase 6: Documentary Render Pipeline (Part-by-Part for 3+ Minutes)

1. Prepare a shot list, visual asset list, map/timeline data, and captions if requested. Do not inspect, measure, extract, or process audio during video generation.
2. Render documentary visuals using the available tools (for example, HTML5 Canvas, FFmpeg, Python/PyCairo, or an equivalent motion-graphics pipeline). Use source images and documents only when their authenticity and usage are clear.
3. **Under 3 Minutes:** Render the full silent 1080p MP4 in a single pass when supported.
4. **Over 3 Minutes:** Render part-by-part (approximately 2-minute chunks or 60-90 second chapters), keeping typography, color grading, maps, and visual style consistent, then merge the silent parts.
5. **Mandatory Pre-Delivery Visual QA:** Inspect at least 4 preview frames (location/context, evidence/document, map/timeline, and key finding/conclusion) to confirm: (a) documentary visual consistency, (b) readable labels and dates, (c) no fabricated or misleading evidence, (d) clear labeling of reconstructions, and (e) zero watermarks.

## Mandatory Video Generator Prompt Contract (Read Before Every Render)

The video-generation service may reject prompts that contain audio-related content. To prevent that:

1. Build a **visual-only prompt** containing only: subject, setting, shot list, visual action, camera framing/movement, lighting, color palette, documentary graphics, transitions, aspect ratio, and duration.
2. Do not put narration text, voiceover instructions, dialogue, music, sound effects, audio instructions, lip-sync instructions, or any audio-related wording into the prompt sent to the video generator.
3. Do not add negative audio instructions either. Avoid phrases such as "no audio", "silent video", "without sound", or "do not generate music" in the actual generator prompt. The safest prompt is one that says nothing about audio at all.
4. Never attach or upload an audio file to the video-generation service, even if the user has supplied one.
5. Keep narration/script and any supplied audio assets in a separate post-production workflow. Add them later in an external editor such as Filmora, if the user wants.
6. Before submitting, inspect the exact prompt and remove every audio-related word, audio asset, file path, spoken line, soundtrack cue, and lip-sync instruction. The submitted prompt must describe visuals only.
7. If the service still displays an audio-input error, retry with a fresh prompt containing only visual scene descriptions and do not reuse the previous prompt or attachments.
8. Never claim that narration has been synced or combined unless that operation has actually been completed.

### Generator Prompt Template (Visuals Only)

Use this template as the actual video-generation prompt. Fill in only the visual fields:

"Create a cinematic mystery documentary video about [TOPIC]. Show [SCENE 1], followed by [SCENE 2], [SCENE 3], and [SCENE 4]. Use realistic documentary-style locations, carefully composed evidence close-ups, accurate maps and timelines where relevant, restrained 2D motion graphics, purposeful camera movement, natural cinematic lighting, consistent visual continuity, and clear transitions. Keep all factual labels and dates accurate. Clearly identify illustrative reconstructions when used. Aspect ratio: [RATIO]. Duration: [DURATION]."

Do not append narration, soundtrack, or spoken-performance instructions to this template.

## Pro-Grade Execution & Quality Standards
- **Voiceover & Silence Removal**: Use the `voiceover-master` skill (Cartesia `sonic-3` or `edge-tts` fallback) with automatic silence removal (`silenceremove`) and broadcast loudness (`loudnorm=I=-14:TP=-1.5:LRA=11`).
- **Audio-Visual Sync**: Always match scene timings and visual cuts to the exact voiceover duration (`silenceremove` + `loudnorm=I=-14:TP=-1.5:LRA=11`).
- **Devanagari Typography**: On Android/Termux, use `NotoSansDevanagari` with FFmpeg `ass`/`libass` (HarfBuzz-ng) so conjuncts render accurately without boxes.
- **Visual Polish**: Use soft, unclipped shadows, clean die-cut outlines, and smooth organic camera motion (no harsh jitter).
- **Security**: Never hardcode or commit API keys; always load from environment variables.


---

## 🔄 Auto-Sync & Unified Video Pipeline
- **Future Auto-Update**: Whenever this skill runs, automatically sync latest rules from `git pull origin master` (or remote GitHub `master`) so all Audio Mix (`-14 LUFS`, `silenceremove`), `faster-whisper` sync, `9:16` Reels export, aur `antigem_plugins` 2D/3D standards stay up to date without manual intervention.
