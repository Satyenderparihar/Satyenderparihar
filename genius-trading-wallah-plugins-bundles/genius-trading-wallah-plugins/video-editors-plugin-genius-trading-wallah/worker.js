// GTW Video Editors & Post-Production — AntiGem MCP Worker (v1.6.0)
// Pure sandbox-safe ES module for AntiGem WebView runtime.

const PLUGIN_ID = 'video-editors-plugin-genius-trading-wallah';
const PLUGIN_VERSION = '1.8.0';

const SKILLS = [
  'ai-shorts-clipper', 'audio-loudness-ducking', 'auto-silence-jumpcut', 'video-compressor-optimizer',
  'video-downloader-all-type-video', 'video-editor', 'video-watermark-cleaner', 'viral-captions-burner',
  'voiceover-master'
];

const MODES = {
  tutorial: { resolution: '1920x1080', noise_db: -35, min_silence_s: 0.45, pad_ms: 220, bgm_vol: 0.14, lufs: -14, tp: -1.0 },
  documentary: { resolution: '1920x1080', noise_db: -38, min_silence_s: 0.90, pad_ms: 400, bgm_vol: 0.18, lufs: -14, tp: -1.0 },
  shorts: { resolution: '1080x1920', noise_db: -33, min_silence_s: 0.30, pad_ms: 140, bgm_vol: 0.15, lufs: -14, tp: -1.0 }
};

const COMPRESS_PRESETS = {
  whatsapp: { width: 720, crf: 27, audio_kbps: 96, max_mb: 16 },
  telegram: { width: 1080, crf: 25, audio_kbps: 128, max_mb: 50 },
  reels: { width: 1080, crf: 20, audio_kbps: 192, max_mb: null },
  youtube: { width: 1920, crf: 19, audio_kbps: 192, max_mb: null }
};

const AUDIO_SUMMARY = {
  sfx_count: 28,
  bgm_count: 8,
  catalog_path: 'assets/audio/catalog.json',
  bgm_beds: [
    'assets/audio/music/acoustic.mp3',
    'assets/audio/music/documentary.mp3',
    'assets/audio/music/crime_and_suspense/mystery_ambient.mp3',
    'assets/audio/music/crime_and_suspense/tension_build.mp3',
    'assets/audio/music/documentary_and_history/history_serious.mp3',
    'assets/audio/music/epic_and_action/action_drums.mp3',
    'assets/audio/music/tech_and_corporate/dark_synth.mp3',
    'assets/audio/music/tech_and_corporate/tech_modern.mp3'
  ]
};

function shQuote(s) {
  return `'${String(s).replace(/'/g, `'\\''`)}'`;
}

async function handleTool(tool, args = {}) {
  switch (tool) {
    case 'gtw_ve_status':
      return {
        plugin: PLUGIN_ID,
        version: PLUGIN_VERSION,
        skills_count: SKILLS.length,
        skills: SKILLS,
        modes: MODES,
        compress_presets: COMPRESS_PRESETS,
        audio: AUDIO_SUMMARY
      };

    case 'gtw_ve_list_audio':
      return AUDIO_SUMMARY;

    case 'gtw_ve_build_jumpcut_cmd': {
      const input = typeof args.input_path === 'string' && args.input_path.trim() ? args.input_path.trim() : 'raw.mp4';
      const output = typeof args.output_path === 'string' && args.output_path.trim() ? args.output_path.trim() : 'edited_jumpcut.mp4';
      const mode = MODES[args.mode] ? args.mode : 'tutorial';
      const preset = MODES[mode];
      const segments = Array.isArray(args.segments) ? args.segments : [];
      if (!segments.length) {
        return {
          mode,
          step: 'detect_first',
          command: `ffmpeg -i ${shQuote(input)} -af "silencedetect=noise=${preset.noise_db}dB:d=${preset.min_silence_s}" -f null -`,
          note: 'Pass detected speech segments [{start, end}, ...] back to build the single filter_complex cut command.'
        };
      }
      const pad = preset.pad_ms / 1000;
      const parts = [];
      const concatInputs = [];
      segments.forEach((seg, i) => {
        const s = Math.max(0, Number(seg.start) - pad);
        const e = Number(seg.end) + pad;
        if (!Number.isFinite(s) || !Number.isFinite(e) || e <= s) throw new Error(`Invalid segment at index ${i}`);
        parts.push(`[0:v]trim=start=${s.toFixed(3)}:end=${e.toFixed(3)},setpts=PTS-STARTPTS,setsar=1[v${i}]`);
        parts.push(`[0:a]atrim=start=${s.toFixed(3)}:end=${e.toFixed(3)},asetpts=PTS-STARTPTS[a${i}]`);
        concatInputs.push(`[v${i}][a${i}]`);
      });
      parts.push(`${concatInputs.join('')}concat=n=${segments.length}:v=1:a=1[vout][aout]`);
      const fc = parts.join(';');
      return {
        mode,
        segments_count: segments.length,
        batch_warning: segments.length > 20 ? 'More than 20 segments: split into batches of 20 to avoid high RAM use.' : null,
        command: `ffmpeg -y -i ${shQuote(input)} -filter_complex ${shQuote(fc)} -map "[vout]" -map "[aout]" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart ${shQuote(output)}`
      };
    }

    case 'gtw_ve_build_compress_cmd': {
      const input = typeof args.input_path === 'string' && args.input_path.trim() ? args.input_path.trim() : 'input.mp4';
      const output = typeof args.output_path === 'string' && args.output_path.trim() ? args.output_path.trim() : 'output_optimized.mp4';
      const presetName = COMPRESS_PRESETS[args.preset] ? args.preset : 'reels';
      const p = COMPRESS_PRESETS[presetName];
      const targetMb = args.target_mb ? Number(args.target_mb) : p.max_mb;
      const durationSec = args.duration_sec ? Number(args.duration_sec) : null;
      let rateFlags = `-crf ${p.crf}`;
      let calc = null;
      if (targetMb && durationSec && durationSec > 0) {
        const totalKbps = Math.floor((targetMb * 8192) / durationSec);
        const videoKbps = Math.max(250, totalKbps - p.audio_kbps);
        rateFlags = `-b:v ${videoKbps}k -maxrate ${videoKbps}k -bufsize ${videoKbps * 2}k`;
        calc = { target_mb: targetMb, duration_sec: durationSec, total_kbps: totalKbps, video_kbps: videoKbps, audio_kbps: p.audio_kbps };
      }
      return {
        preset: presetName,
        rate_calculation: calc,
        command: `ffmpeg -y -i ${shQuote(input)} -vf "scale='min(${p.width},iw)':-2" -c:v libx264 -preset medium ${rateFlags} -profile:v high -level 4.1 -pix_fmt yuv420p -c:a aac -b:a ${p.audio_kbps}k -ar 48000 -movflags +faststart ${shQuote(output)}`
      };
    }

    case 'gtw_ve_build_master_cmd': {
      const vo = typeof args.vo_path === 'string' && args.vo_path.trim() ? args.vo_path.trim() : 'vo_raw.wav';
      const bgm = typeof args.bgm_path === 'string' ? args.bgm_path.trim() : '';
      const out = typeof args.output_path === 'string' && args.output_path.trim() ? args.output_path.trim() : 'mix_master.wav';
      const mode = MODES[args.mode] ? args.mode : 'shorts';
      const p = MODES[mode];
      const clean = `ffmpeg -y -i ${shQuote(vo)} -af "highpass=f=80,lowpass=f=14000,afftdn=nf=-25,acompressor=threshold=-18dB:ratio=3:attack=10:release=120:makeup=2,aresample=48000" vo_clean.wav`;
      const mix = bgm
        ? `ffmpeg -y -i vo_clean.wav -stream_loop -1 -i ${shQuote(bgm)} -filter_complex "[1:a]volume=${p.bgm_vol},aresample=48000[bgm];[bgm][0:a]sidechaincompress=threshold=0.03:ratio=8:attack=25:release=400[ducked];[0:a][ducked]amix=inputs=2:duration=first:dropout_transition=2,loudnorm=I=${p.lufs}:TP=${p.tp}:LRA=11[aout]" -map "[aout]" -ar 48000 -c:a pcm_s16le ${shQuote(out)}`
        : `ffmpeg -y -i vo_clean.wav -af "loudnorm=I=${p.lufs}:TP=${p.tp}:LRA=11" -ar 48000 -c:a pcm_s16le ${shQuote(out)}`;
      return { mode, target: `${p.lufs} LUFS / ${p.tp} dBTP`, commands: [clean, mix, `ffmpeg -i ${shQuote(out)} -af ebur128=peak=true -f null -`] };
    }

    case 'gtw_ve_build_qa_cmd': {
      const video = typeof args.video_path === 'string' && args.video_path.trim() ? args.video_path.trim() : 'final.mp4';
      const sheet = typeof args.sheet_path === 'string' && args.sheet_path.trim() ? args.sheet_path.trim() : 'contact_sheet.jpg';
      return {
        video_path: video,
        commands: [
          `ffprobe -v error -show_entries stream=codec_type,codec_name,pix_fmt,width,height,r_frame_rate,sample_rate,duration -of default=noprint_wrappers=1 ${shQuote(video)}`,
          `ffmpeg -i ${shQuote(video)} -af ebur128=peak=true -f null -`,
          `ffmpeg -y -i ${shQuote(video)} -vf "fps=1/4,scale=480:-1,tile=3x3" -frames:v 1 ${shQuote(sheet)}`
        ]
      };
    }

    default:
      throw new Error(`Unknown tool: ${tool}`);
  }
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || message.type !== 'mcp_tool_call') return;
  handleTool(message.tool, message.args)
    .then(result => sendResponse(result))
    .catch(err => sendResponse({ isError: true, content: [{ type: 'text', text: err?.message || String(err) }] }));
  return true;
});
