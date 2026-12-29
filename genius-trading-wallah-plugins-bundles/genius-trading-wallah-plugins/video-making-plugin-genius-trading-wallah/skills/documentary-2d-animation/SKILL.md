---
name: documentary-2d-animation
description: End-to-end 2D flat-vector documentary animation director and video generator in the Depth Theory style, built for Indian audiences with Hinglish/Hindi voiceover. Use when the user asks to suggest a real historical or nature documentary story, write a timed Hinglish narration script and shot-by-shot storyboard, preview storyboard frames, or generate a 1080p 30fps 2D vector animated documentary video synced to a Hinglish/Hindi voiceover and sound effects.
---

# **Documentary 2D Animation (Indian Audience \- Hinglish/Hindi)**

> **🔧 Auto-Install Tools & Display Fonts (`font-installer`)**: Before running this skill on a new machine, check if `ffmpeg`, `ffprobe`, `node`, `yt-dlp`, `edge-tts`, `faster-whisper` (non-Android), `remotion`, and `~/.local/share/fonts/display-fonts` (`25` Hindi/English/Nepali fonts) are installed. If anything is missing, automatically run `bash ../font-installer/scripts/install.sh` (Linux/macOS/Termux) or `powershell -ExecutionPolicy Bypass -File ..\font-installer\scripts\install.ps1` (Windows) — no manual setup needed.

Guide the user through a 4-stage documentary production pipeline \- from pitching verified historical-scientific stories and drafting timed Hinglish scripts to previewing storyboard frames and rendering a 100% procedural 2D flat-vector animated MP4 video (1920x1080, 30 fps) with synchronized foley and HUD sound effects. The visual style, the 4 stages and the rendering engine stay exactly the same as the original Depth Theory pipeline. Only the language, cultural framing and on-screen text rules are adapted for Indian viewers. This single SKILL.md file is 100% self-contained and includes the complete PyCairo 2D vector animation and SFX engine template below.

## **Indian Audience & Language Rules (apply in every stage)**

These rules sit on top of the original process. They never change the stages, the visual modes or the render pipeline.

1. **Narration language \= Hinglish by default.** Roman-script Hindi \+ English mix, the way a Indian YouTube storyteller actually talks. Technical and scientific terms stay in English (jaw, bite force, expedition, depth, speed, sonar). Connecting words, emotion and storytelling stay in Hindi ("socho", "lekin", "asli kahani", "yahin se sab badal gaya").  
2. **Voice and tone.** Short punchy sentences. Contractions and spoken rhythm. Vary sentence length. No shuddh/textbook Hindi, no translated-from-English feel, no AI-sounding filler. Read it aloud in your head: if it sounds like a news anchor or a Google Translate output, rewrite it.  
3. **Pure Hindi on request.** If the user asks for pure Hindi or Devanagari, write the narration in Devanagari and keep numbers and units easy to speak.  
4. **Two script formats.** Always give the Hinglish (Roman) narration. If the user will generate the voiceover with a TTS tool, also offer a Devanagari version, because many Hindi TTS engines pronounce Devanagari more reliably.  
5. **Numbers and units in narration.** Write numbers the way they are spoken: "saadhe teen meter", "paanch sau kilo", "1912 mein". Use metric units. Use lakh/crore only when a big Indian-scale number is clearer that way.  
6. **Relatable Indian comparisons.** Wherever the story allows, scale and compare against things Indian viewers know instantly: auto-rickshaw, Maruti Swift, Tata Nexon, Mahindra Scorpio, Innova, cricket pitch (22 yards / \~20 m), local train coach, Royal Enfield, a Maruti 800\. Verify every comparison number with search before using it.  
7. **On-screen (HUD) text.** Default to short English or Hinglish labels in Roman script, clean and bold, no bottom subtitles. Examples: `~3.8 M LONG * UP TO 500 KG`, `BITE FORCE`, `SACH`, `MYTH`, `CONFIRMED`. Only use Devanagari on screen if the user explicitly asks, and follow the Devanagari rendering gotcha at the bottom.  
8. **Dates.** Use DD Month YYYY format in journal cards and HUD labels (e.g., `14 July 1916`).  
9. **Cultural care.** Keep the tone respectful when a story touches religion, caste, regions or real tragedies. No stereotypes. Keep fatality counters factual and sourced.

## **When to Use**

* The user asks for a documentary video, nature mystery, or historical survival story in the 2D flat-vector animation style of Depth Theory, for an Indian / Hinglish-speaking audience.  
* The user wants story suggestions, a timed Hinglish narration script, or visual storyboard frames before generating a video.  
* The user provides a Hinglish or Hindi voiceover audio file (MP3/WAV) and asks to animate a complete documentary video with 2D vector characters, animals, underwater/environmental motion, and blueprint HUD infographics.

## **Steps**

### **Stage 1: Pitch Verified Historical-Scientific Stories**

When the user asks to start from the beginning or requests story ideas:

1. Search the web (`google:search`) to verify real dates, historical figures, measurements, and primary sources for 4 true stories that follow the **Historical Hook \+ Counter-Intuitive Scientific Paradox** formula. Pick stories that land with Indian viewers: at least 2 of the 4 should have a clear Indian angle (an Indian location such as Sundarbans, Andaman, Gir, Kaziranga, Chilika, Ganga, Western Ghats; an Indian historical figure or incident; or a topic Indian audiences are already curious about). The remaining stories can be global if they are strong. Use English and Hindi sources, but only cite sources you actually verified.  
   * **Act I (The Hook)**: A specific dated historical expedition, survival encounter, or documented incident.  
   * **Act II (The Apex Capability)**: Concrete biological specs, speed, bite/tooth anatomy, and real-world power.  
   * **Act III (The Paradox)**: Why the animal or phenomenon behaves in an unexpected way toward humans (such as feeding a diver, ignoring swimmers, or cooperating with boats).  
   * **Act IV (The Callback)**: Returning to the opening historical log or incident with a closing insight.  
2. Present the 4 stories in a Markdown comparison table with inline clickable `[Source](URL)` links covering Proposed Title, Historical Hook, Central Paradox, and Key 2D & Blueprint Visuals. Write each Proposed Title in Hinglish (Roman script) with a short English tag if it helps, in a curiosity-driven YouTube style. The rest of the table can be in Hinglish too.  
3. Ask the user which story they want to build, confirm their target duration (default: 1:45 to 2:10), and confirm whether they want the narration in Hinglish (default) or pure Hindi.

### **Stage 2: Draft Timed Narration Script and Storyboard**

Once the user selects a story and target duration:

1. Calculate the target word count at **140 words per minute** for Hinglish (Hindi words run longer than English ones, so this is slightly slower than the 145 wpm English pace). For a 1:45 to 2:05 video that is roughly 245-290 words. Use short, punchy declarative sentences and concrete numbers. Strong opening hook in the first line, like "Socho, tum samundar mein ho aur..." style, not a generic intro.  
2. Create a detailed shot-by-shot storyboard document in Canvas (`write_to_file` \+ `google:show_file`) and provide the clean, uninterrupted voiceover narration text in a `>` blockquote in chat so the user can record or generate their audio file. Narration is in Hinglish (Roman script). Offer the Devanagari version for TTS use.  
3. Map every sentence to one of the 5 signature visual modes:  
   * **Mode 1 \- 2D Cross-Section & Underwater Scenes**: Split water/ice/sky environments or deep underwater scenes with swaying sunbeams, surface ripples, and articulated character/animal rigs.  
   * **Mode 2 \- Top-Down Overhead & Over-the-Shoulder Shots**: Bird's-eye view of a swimmer/diver with expanding surface ripples while a dark predator silhouette glides underneath, or over-the-shoulder horizon bobbing shots.  
   * **Mode 3 \- In-Water Wireframe Scale Comparisons**: A glowing amber wireframe vehicle or object (`#F5C242`) with windows/wheels drawn directly underneath the swimming animal with a live dimension bar (`~3.8 M LONG * UP TO 500 KG`). For Indian audiences, prefer a familiar object as the comparison: auto-rickshaw, Maruti Swift, Tata Nexon, Innova, cricket pitch outline or a local train coach, whichever matches the real size.  
   * **Mode 4 \- Dark Navy Blueprint HUD (`#081B29`)**: Square engineering grid with 4 white corner viewfinder brackets, anatomical tooth/organ callouts, side-by-side fatality counters, 3-stage progression cards, live donut charts, target evaluation reticles (`[ + ]`), and tilted rubber stamps. Labels are short English/Hinglish in Roman script (e.g., `SACH` / `MYTH` stamps). For comparison counters, an Indian reference point (road accidents, snakebite, lightning, etc.) can be used when sourced and verified.  
   * **Mode 5 \- Tactile Historical Journal Card (`#F2EAD3`)**: Lined cream notebook page over a dark desk vignette with progressive italic serif text and an animated crimson ink underline (`#C93B2B`). Text is Hinglish or English in Roman script, dates in DD Month YYYY.  
4. Ask if the user wants to preview 16:9 storyboard frames (`image_gen:generate_image`) before recording, or if they are ready to upload their voiceover audio.

### **Stage 3: Storyboard Preview Plates and Voiceover Timing Analysis**

1. If the user requests storyboard images to preview the visual direction, call `image_gen:generate_image` (`aspect_ratio="16:9"`) for the key scenes across Acts I-IV and embed each returned `watermarked_img_*` filename inline in chat. Keep any text inside the preview images short and in Roman script.  
2. When the user uploads their Hinglish/Hindi voiceover audio file, inspect its exact duration and phrase boundaries in `execute_bash`:

```
ffprobe -v quiet -print_format json -show_format -show_streams "path/to/voiceover.mp3"
ffmpeg -i "path/to/voiceover.mp3" -af silencedetect=noise=-35dB:d=0.25 -f null - 2>&1 | grep -E "silence_start|silence_end"
```

Hinglish delivery often has shorter pauses between phrases than English. If too few phrase boundaries show up, retry with `d=0.18` to `d=0.2`, and with `noise=-32dB` if the voiceover has background noise.

3. Present the exact timestamp sync table aligning every spoken phrase (written in Hinglish, as spoken) to its visual action, and confirm any final preferences (clean HUD labels with no bottom subtitles, voiceover \+ synced foley/UI SFX with no music, no channel branding, and 1920x1080 at 30 fps) before rendering.

### **Stage 4: Render 100% Procedural 2D Vector Animation (`pycairo` \+ `ffmpeg`)**

When the user approves video generation, **never** produce a static-image slideshow or simple zoom over still images. Use the embedded PyCairo 2D Vector & SFX Engine Template below to write a self-contained Python script in `artifacts/file_generation/ttl=63d/intermediate/` that renders every frame at `1920x1080` (`30 fps`) and pipes raw BGR frames into `ffmpeg`:

```
import os, math, wave, subprocess
import numpy as np
import cairo

W, H, FPS = 1920, 1080, 30

def hex_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i+2], 16) / 255.0 for i in (0, 2, 4))

def stroke_and_fill(ctx, fill_rgb, stroke_rgb=(0.07, 0.09, 0.11), lw=2.6, alpha=1.0):
    if fill_rgb is not None:
        ctx.set_source_rgba(fill_rgb[0], fill_rgb[1], fill_rgb[2], alpha)
        ctx.fill_preserve() if (stroke_rgb and lw > 0) else ctx.fill()
    if stroke_rgb is not None and lw > 0:
        ctx.set_source_rgba(stroke_rgb[0], stroke_rgb[1], stroke_rgb[2], alpha)
        ctx.set_line_width(lw)
        ctx.set_line_join(cairo.LINE_JOIN_ROUND)
        ctx.set_line_cap(cairo.LINE_CAP_ROUND)
        ctx.stroke()

def rounded_rect(ctx, x, y, w, h, r):
    r = min(r, abs(w) / 2.0, abs(h) / 2.0)
    ctx.new_sub_path()
    ctx.arc(x + w - r, y + r, r, -math.pi / 2, 0)
    ctx.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    ctx.arc(x + r, y + h - r, r, math.pi / 2, math.pi)
    ctx.arc(x + r, y + r, r, math.pi, 3 * math.pi / 2)
    ctx.close_path()

def draw_underwater_env(ctx, t, surf_y=180, deep_mode=False, cam_x=0.0, part_x=None, part_y=None):
    if surf_y > 0:
        sky_g = cairo.LinearGradient(0, 0, 0, surf_y + 20)
        sky_g.add_color_stop_rgb(0.0, *hex_rgb("#64869A"))
        sky_g.add_color_stop_rgb(1.0, *hex_rgb("#BBD0DC"))
        ctx.rectangle(0, 0, W, surf_y + 20)
        ctx.set_source(sky_g)
        ctx.fill()
    wy0 = max(0, surf_y - 10)
    wat_g = cairo.LinearGradient(0, wy0, 0, H)
    wat_g.add_color_stop_rgb(0.0, *hex_rgb("#184E60" if deep_mode else "#2E7D91"))
    wat_g.add_color_stop_rgb(0.5, *hex_rgb("#0A2C3B" if deep_mode else "#134B5E"))
    wat_g.add_color_stop_rgb(1.0, *hex_rgb("#04131C" if deep_mode else "#061C29"))
    if surf_y > 0:
        ctx.move_to(0, H)
        ctx.line_to(0, surf_y)
        for x in range(0, W + 32, 32):
            wy = surf_y + 6.0 * math.sin(x * 0.008 + t * 2.2 + cam_x * 0.005)
            ctx.line_to(x, wy)
        ctx.line_to(W, H)
        ctx.close_path()
    else:
        ctx.rectangle(0, 0, W, H)
    ctx.set_source(wat_g)
    ctx.fill()
    # Swaying diagonal volumetric sunbeams
    ray_top = max(0, surf_y)
    for ri, (rx_base, rw_top, rw_bot, op) in enumerate([
        (260, 95, 250, 0.09), (580, 135, 320, 0.12), (940, 85, 230, 0.08), (1280, 145, 350, 0.11), (1620, 105, 270, 0.08)
    ]):
        sway = 38.0 * math.sin(t * 0.7 + ri * 1.3) - cam_x * 0.25
        x1 = (rx_base + sway) % (W + 300) - 150
        x2 = x1 + 210
        rg = cairo.LinearGradient(x1, ray_top, x2, H)
        rg.add_color_stop_rgba(0.0, 0.78, 0.95, 0.98, op)
        rg.add_color_stop_rgba(1.0, 0.50, 0.80, 0.90, 0.0)
        ctx.move_to(x1 - rw_top / 2, ray_top)
        ctx.line_to(x1 + rw_top / 2, ray_top)
        ctx.line_to(x2 + rw_bot / 2, H)
        ctx.line_to(x2 - rw_bot / 2, H)
        ctx.close_path()
        ctx.set_source(rg)
        ctx.fill()
    # Sub-surface refraction wave lines
    if surf_y > 0:
        for li in range(1, 6):
            ctx.new_path()
            for x in range(0, W + 32, 32):
                wy = surf_y + li * 11 + (5.5 - li * 0.7) * math.sin(x * 0.008 + t * 2.2 + li * 0.4)
                ctx.move_to(x, wy) if x == 0 else ctx.line_to(x, wy)
            ctx.set_source_rgba(0.78, 0.94, 0.98, max(0.05, 0.32 - li * 0.05))
            ctx.set_line_width(1.6 if li > 1 else 3.2)
            ctx.stroke()

def draw_marine_predator(ctx, x, y, scale=1.0, angle_deg=0.0, t=0.0, jaw_open=0.15, swim_speed=3.5, flip_x=False, red_eye=0.0, silhouette=False):
    """Seamless one-piece cubic-Bezier marine predator rig with spine undulation, hinged jaw, and rowing flippers."""
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(math.radians(angle_deg))
    ctx.scale(-scale if flip_x else scale, scale)
    w1, w2, w3 = 9.0 * math.sin(t * swim_speed), 20.0 * math.sin(t * swim_speed - 1.2), 30.0 * math.sin(t * swim_speed - 2.3)
    dorsal_col = (0.05, 0.11, 0.15) if silhouette else hex_rgb("#4D5D66")
    belly_col = (0.05, 0.11, 0.15) if silhouette else hex_rgb("#BCCAD1")
    out_col = (0.03, 0.07, 0.10) if silhouette else (0.07, 0.09, 0.11)
    # Hind flukes
    ctx.save()
    ctx.translate(-235, w3)
    ctx.rotate(math.radians(w3 * 0.65))
    ctx.move_to(5, -10)
    ctx.curve_to(-32, -32, -62, -26, -78, -8)
    ctx.curve_to(-55, 0, -55, 8, -75, 22)
    ctx.curve_to(-45, 26, -18, 16, 5, 10)
    ctx.close_path()
    stroke_and_fill(ctx, dorsal_col, out_col, lw=2.6)
    ctx.restore()
    # Hinged lower jaw
    jaw_deg = jaw_open * 34.0
    ctx.save()
    ctx.translate(165, 6)
    ctx.rotate(math.radians(jaw_deg))
    ctx.move_to(-25, 12)
    ctx.curve_to(5, 2, 45, 0, 72, 0)
    ctx.curve_to(68, 13, 35, 19, -15, 20)
    ctx.close_path()
    stroke_and_fill(ctx, belly_col, out_col, lw=2.6)
    ctx.restore()
    # Seamless one-piece dorsal-to-snout contour
    def trace_body():
        ctx.move_to(245, -6)
        ctx.curve_to(225, -24, 192, -34, 155, -30)
        ctx.curve_to(95, -52 + w1 * 0.3, -15, -58 + w1, -120, -38 + w2)
        ctx.curve_to(-180, -24 + w2, -215, -12 + w3, -240, w3)
        ctx.line_to(-240, 12 + w3)
        ctx.curve_to(-195, 24 + w2, -110, 42 + w2, -10, 52 + w1)
        ctx.curve_to(75, 58 + w1 * 0.3, 135, 38, 172, 18)
        ctx.curve_to(185, 6, 215, 0, 242, -2)
        ctx.close_path()
    trace_body()
    stroke_and_fill(ctx, dorsal_col, out_col, lw=2.8)
    # Rowing pectoral flipper
    ctx.save()
    ctx.translate(88, 24 + w1 * 0.2)
    ctx.rotate(math.radians(24.0 * math.sin(t * swim_speed - 0.5) + 18.0))
    ctx.move_to(-14, -8)
    ctx.curve_to(-5, 32, -28, 76, -54, 94)
    ctx.curve_to(-30, 92, 8, 66, 18, 16)
    ctx.close_path()
    stroke_and_fill(ctx, dorsal_col, out_col, lw=2.6)
    ctx.restore()
    ctx.restore()
```

#### **Text helpers for Hinglish HUD labels (add to the same script)**

Use `draw_text` for all Roman-script Hinglish/English labels (default). Use `draw_text_deva` only when the user explicitly wants Devanagari on screen.

```
def draw_text(ctx, text, x, y, size=36, rgb=(1, 1, 1), bold=True, italic=False,
              align="left", font="Noto Sans", alpha=1.0):
    """Roman-script label (Hinglish/English). align: left | center | right. y is the baseline."""
    ctx.select_font_face(
        font,
        cairo.FONT_SLANT_ITALIC if italic else cairo.FONT_SLANT_NORMAL,
        cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL,
    )
    ctx.set_font_size(size)
    ext = ctx.text_extents(text)
    if align == "center":
        x = x - (ext.width / 2.0 + ext.x_bearing)
    elif align == "right":
        x = x - (ext.width + ext.x_bearing)
    ctx.move_to(x, y)
    ctx.set_source_rgba(rgb[0], rgb[1], rgb[2], alpha)
    ctx.show_text(text)

def draw_text_deva(ctx, text, x, y, size=36, rgb=(1, 1, 1), align="left",
                   font="Noto Sans Devanagari Bold", alpha=1.0):
    """Devanagari label with proper conjunct shaping via Pango. Needs PyGObject + Pango + a Devanagari font."""
    import gi
    gi.require_version("Pango", "1.0")
    gi.require_version("PangoCairo", "1.0")
    from gi.repository import Pango, PangoCairo
    layout = PangoCairo.create_layout(ctx)
    layout.set_font_description(Pango.FontDescription(f"{font} {size * 0.75}"))
    layout.set_text(text, -1)
    w_px, h_px = layout.get_pixel_size()
    if align == "center":
        x = x - w_px / 2.0
    elif align == "right":
        x = x - w_px
    ctx.save()
    ctx.move_to(x, y - h_px * 0.8)
    ctx.set_source_rgba(rgb[0], rgb[1], rgb[2], alpha)
    PangoCairo.show_layout(ctx, layout)
    ctx.restore()
```

Before rendering any text, run `fc-list :lang=hi family` to check that a Devanagari font (Noto Sans Devanagari, Mukta, Hind) exists, and `fc-list | grep -i "Noto Sans"` for the Roman font. If a font is missing, fall back to `DejaVu Sans` for Roman labels and tell the user.

### **Visual Quality Verification**

1. Save 4-6 sample PNG keyframes across the timeline during rendering and inspect them with `view_file` to verify seamless animal contours, non-overlapping character spacing, and crisp HUD typography. For any frame with text, also check that Hinglish labels are not clipped, not overlapping and sit inside the safe area. If Devanagari is used, check that matras and conjuncts render correctly (no broken or boxed characters).  
2. Present the finished `1080p` MP4 to the user via `google:show_file`.

## **Gotchas**

* **Zero-Scale Matrix Crash in PyCairo**: When animating a pop-in scale for rubber stamps or badges (`pop = (t - t0) / dur`), `pop` is `0.0` on the first frame. Passing `0.0` to `ctx.scale(0, 0)` raises `cairo.Error: invalid matrix (not invertible)`. Always clamp scale values: `s_safe = max(0.05, scale_pop); ctx.scale(s_safe, s_safe)`.  
* **Cairo ARGB32 Byte Order**: On little-endian x86\_64 Linux, `cairo.FORMAT_ARGB32` stores bytes in memory as `[B, G, R, A]`. Slice `buf[:, :, :3]` directly as `bgr24` when piping to `ffmpeg -pix_fmt bgr24`.  
* **Sequential File Write Before Execution**: When updating a Python generation script with `write_to_file`, set `waitForPreviousTools: true` on the `execute_bash` call (or run it in the next step) so bash executes the newly written script rather than the previous file on disk.  
* **Devanagari Rendering in Cairo**: The basic `ctx.show_text()` (Cairo "toy" text API) does not shape Devanagari. Conjuncts and matras break. Use Roman-script Hinglish labels by default. If Devanagari must appear on screen, use `draw_text_deva` (Pango) and verify with a test PNG before the full render.  
* **Hinglish Label Length**: Hinglish phrases are often longer than the English equivalent. Keep HUD labels to 2-4 words, size them to fit their box (measure with `ctx.text_extents`) and shrink the font instead of letting text overflow a card or stamp.  
* **Voiceover-Visual Sync**: Hinglish narration has a different rhythm than English. Always take scene timings from the real `silencedetect` output of the uploaded voiceover and never from the word-count estimate.  
* **Numbers in TTS**: If the user generates the voiceover with TTS, numbers and years can be read oddly. Write them the way they should be spoken in the script given to the TTS tool ("unnees sau solah" or "nineteen sixteen" as the user prefers), and keep the on-screen digits as numerals.

Displaying SKILL.md.  

[image1]: <data:image/png;base64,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>

[image2]: <data:image/png;base64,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>

## Pro-Grade Execution & Quality Standards
- **Voiceover & Silence Removal**: Use the `voiceover-master` skill (Cartesia `sonic-3` or `edge-tts` fallback) with automatic silence removal (`silenceremove`) and broadcast loudness (`loudnorm=I=-14:TP=-1.5:LRA=11`).
- **Audio-Visual Sync**: Always match scene timings and visual cuts to the exact voiceover duration (`silenceremove` + `loudnorm=I=-14:TP=-1.5:LRA=11`).
- **Devanagari Typography**: On Android/Termux, use `NotoSansDevanagari` with FFmpeg `ass`/`libass` (HarfBuzz-ng) so conjuncts render accurately without boxes.
- **Visual Polish**: Use soft, unclipped shadows, clean die-cut outlines, and smooth organic camera motion (no harsh jitter).
- **Security**: Never hardcode or commit API keys; always load from environment variables.


---

## 🔄 Auto-Sync & Unified Video Pipeline
- **Future Auto-Update**: Whenever this skill runs, automatically sync latest rules from `git pull origin master` (or remote GitHub `master`) so all Audio Mix (`-14 LUFS`, `silenceremove`), `faster-whisper` sync, `9:16` Reels export, aur `antigem_plugins` 2D/3D standards stay up to date without manual intervention.
