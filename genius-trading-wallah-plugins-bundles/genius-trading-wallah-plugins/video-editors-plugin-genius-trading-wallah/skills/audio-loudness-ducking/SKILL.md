---
name: audio-loudness-ducking
description: Normalize voiceover audio to -14 LUFS broadcast standard (-1.0 dBTP), clean background noise/hum, and dynamically sidechain-duck background music (-18 dB under speech) using FFmpeg.
---

# Audio Loudness Normalization & BGM Sidechain Ducking

Master voiceovers and music beds to YouTube / Instagram / Shorts broadcast standard without clipping or drowning speech. See `references/audio-mastering.md` and `references/qa-gates.md` for full specs.

## 1. Golden Rules
- **Target:** Integrated **`-14 LUFS`**, True Peak **`<= -1.0 dBTP`**, `LRA 7–11`, `48 kHz` stereo.
- **Ask BGM preference first** when not specified: bundled BGM, custom user track (`--bgm-audio`), or pure voiceover (`--no-bgm`).
- **Never overwrite raw audio** — write mastered output to a new file (`mix_master.wav` or `final_master.mp4`).

## 2. Step-by-Step Pipeline

### Step 1: Probe Current Levels
```bash
ffprobe -v error -show_entries stream=codec_name,sample_rate,channels,duration input.wav
ffmpeg -i input.wav -af "ebur128=peak=true" -f null - 2>&1 | tail -n 15
```

### Step 2: Clean & Compress Voiceover
```bash
ffmpeg -y -i raw_vo.wav \
  -af "highpass=f=80,lowpass=f=14000,afftdn=nf=-25,acompressor=threshold=-18dB:ratio=3:attack=10:release=120:makeup=2,aresample=48000" \
  vo_clean.wav
```

### Step 3A: Pure Voiceover Only (`--no-bgm`)
```bash
ffmpeg -y -i vo_clean.wav -af "loudnorm=I=-14:TP=-1.0:LRA=11" -ar 48000 -c:a pcm_s16le vo_master.wav
```

### Step 3B: Voiceover + Sidechain-Ducked BGM (`-18 dB` under speech)
```bash
ffmpeg -y -i vo_clean.wav -stream_loop -1 -i bgm.mp3 \
  -filter_complex "[1:a]volume=0.14,aresample=48000[bgm];[bgm][0:a]sidechaincompress=threshold=0.03:ratio=8:attack=25:release=400[ducked];[0:a][ducked]amix=inputs=2:duration=first:dropout_transition=2,loudnorm=I=-14:TP=-1.0:LRA=11[aout]" \
  -map "[aout]" -ar 48000 -c:a pcm_s16le mix_master.wav
```

### Step 4: Remux Into Video (Exact A/V Frame Lock)
```bash
ffmpeg -y -i video.mp4 -i mix_master.wav -map 0:v:0 -map 1:a:0 \
  -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart final_master.mp4
```

## 3. Mandatory Verification Gate
Re-run `ebur128` on `final_master.mp4`: confirm `I` is between `-15.0` and `-13.0 LUFS`, `Peak <= -1.0 dBTP`, and `|video_dur - audio_dur| <= 0.05 s`.


---

## 🔄 Auto-Sync & Unified Video Pipeline
- **Future Auto-Update**: Whenever this skill runs, automatically sync latest rules from `git pull origin master` (or remote GitHub `master`) so all Audio Mix (`-14 LUFS`, `silenceremove`), `faster-whisper` sync, `9:16` Reels export, aur `antigem_plugins` 2D/3D standards stay up to date without manual intervention.
