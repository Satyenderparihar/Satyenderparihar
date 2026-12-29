# 12-Gate Visual, Audio & Output QA Checklist

Run **every gate** before delivering any rendered MP4. Never claim a render is done without checking the actual output file!

| Gate | Check | Pass Criteria | How to Verify |
| :---: | :--- | :--- | :--- |
| **G01** | Streams & Codec | H.264 (`yuv420p`) + AAC `48 kHz`, expected resolution (`1080×1920` or `1920×1080`) & fps (`24/30/60`) | `ffprobe -v error -show_streams final.mp4` |
| **G02** | A/V Frame Lock | `\|video_dur - audio_dur\| <= 0.05 s`, zero frozen tail or abrupt cut | Compare `v:0` and `a:0` durations via `ffprobe` |
| **G03** | Broadcast Loudness | Integrated **`-14 LUFS ± 1.0`**, True Peak **`<= -1.0 dBTP`**, zero clipping | `ffmpeg -i final.mp4 -af ebur128=peak=true -f null -` |
| **G04** | Dead-Air Pacing | No unintended long pauses (`<= 0.32 s` Shorts, `<= 0.45 s` Tutorials) | `silencedetect` pass on VO / final audio |
| **G05** | BGM Ducking | Speech is crystal clear above BGM; music gently rises only in pauses | Spot-listen / inspect RMS delta |
| **G06** | Devanagari / Hindi Shaping | **No broken matras, half-letters, or tofu boxes** — rendered via `.ass` (`libass` + HarfBuzz), **NEVER** FFmpeg `drawtext` | Visual check of extracted Hindi caption frame |
| **G07** | Mobile Safe Margins | `9:16`: captions inside safe center/lower-middle (`MarginV=420`), clear of right-side icons & bottom title bar. `16:9`: 8% title-safe border | Contact sheet overlay inspection |
| **G08** | Visual Contact Sheet | Zero clipped faces, zero overlapping text/props, zero empty dead frames | Extract 6–12 frames (`fps=1/N,tile=3x2`) and inspect |
| **G09** | 3-Second Hook | Opening frame has movement, high contrast, and clear curiosity/benefit hook | Inspect `t=0.5s`, `t=1.5s`, `t=3.0s` |
| **G10** | Readability & Contrast | High contrast captions (bold outline/box), max 2 lines, comfortable reading speed | Check worst-case bright/busy background frame |
| **G11** | Clean Output | Zero stray watermarks, zero leftover debug labels, `-movflags +faststart` enabled | `ffprobe` + contact sheet check |
| **G12** | Zero-Leak Hygiene | No API keys, tokens, or private user credentials printed in logs, overlays, or JSON | Quick check of logs & generated metadata |

## Quick Contact-Sheet Generator (One Command)

```bash
ffmpeg -y -i final.mp4 -vf "fps=1/4,scale=480:-1,tile=3x3" -frames:v 1 contact_sheet.jpg
```

Inspect `contact_sheet.jpg` before reporting completion. If any gate fails: fix the root cause, re-render, and re-verify the failing gate.
