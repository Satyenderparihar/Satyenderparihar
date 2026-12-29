// GTW Video Making & Animation Studio — AntiGem MCP Worker (v1.8.0)
// Pure sandbox-safe ES module for AntiGem WebView runtime. Uses chrome.storage.local for presets.

const PLUGIN_ID = 'video-making-plugin-genius-trading-wallah';
const PLUGIN_VERSION = '1.11.0';

const SKILLS = [
  '3d-shorts-skill', 'anil-digital-services', 'documentary-2d-animation', 'evidence-board-doc',
  'font-installer', 'growkaz-cutout-tales', 'hindi-historical-documentary-neon4', 'horror-2d-animation',
  'kids-motivation-2d', 'money-explainer-reels', 'moneyprinter-turbo-shorts', 'mystery-documentary-skill',
  'shadow-puppet-theatre', 'story-shorts-3d', 'video-making', 'video-making-plugin'
];

const FONTS = [
  { language: 'hindi', family: 'Noto Sans Devanagari', style: 'Bold (Static)', path: 'skills/font-installer/assets/fonts/hindi/NotoSansDevanagari-Bold.ttf' },
  { language: 'hindi', family: 'Baloo 2', style: 'Bold', path: 'skills/font-installer/assets/fonts/hindi/Baloo2-Bold.ttf' },
  { language: 'hindi', family: 'Baloo 2', style: 'ExtraBold', path: 'skills/font-installer/assets/fonts/hindi/Baloo2-ExtraBold.ttf' },
  { language: 'hindi', family: 'Khand', style: 'Bold', path: 'skills/font-installer/assets/fonts/hindi/Khand-Bold.ttf' },
  { language: 'hindi', family: 'Kalam', style: 'Bold', path: 'skills/font-installer/assets/fonts/Kalam-Bold.ttf' },
  { language: 'hindi', family: 'Yatra One', style: 'Regular', path: 'skills/font-installer/assets/fonts/hindi/YatraOne-Regular.ttf' },
  { language: 'hindi', family: 'Kruti Dev 501', style: 'Bold', path: 'skills/font-installer/assets/fonts/hindi/Kruti Dev 501 Bold.ttf' },
  { language: 'hindi', family: 'Noto Sans Devanagari', style: 'Variable', path: 'skills/font-installer/assets/fonts/hindi/NotoSansDevanagari-VF.ttf' },
  { language: 'hindi', family: 'Noto Serif Devanagari', style: 'Variable', path: 'skills/font-installer/assets/fonts/hindi/NotoSerifDevanagari-VF.ttf' },
  { language: 'english', family: 'Anton', style: 'Regular', path: 'skills/font-installer/assets/fonts/english/Anton-Regular.ttf' },
  { language: 'english', family: 'Aquawax', style: 'Black', path: 'skills/font-installer/assets/fonts/english/Aquawax-Black.ttf' },
  { language: 'english', family: 'Classic Tomato', style: 'Regular', path: 'skills/font-installer/assets/fonts/english/Classic tomato.ttf' },
  { language: 'english', family: 'Inter', style: 'SemiBold', path: 'skills/font-installer/assets/fonts/english/Inter-SemiBold.ttf' },
  { language: 'english', family: 'Inter Display', style: 'ExtraBold', path: 'skills/font-installer/assets/fonts/english/InterDisplay-ExtraBold.otf' },
  { language: 'english', family: 'Inter Display', style: 'Black', path: 'skills/font-installer/assets/fonts/english/InterDisplay-Black.otf' },
  { language: 'english', family: 'Liberation Sans', style: 'Bold', path: 'skills/font-installer/assets/fonts/english/LiberationSans-Bold.ttf' },
  { language: 'english', family: 'Lora', style: 'Bold', path: 'skills/font-installer/assets/fonts/english/Lora-Bold.ttf' },
  { language: 'english', family: 'Manrope', style: 'SemiBold', path: 'skills/font-installer/assets/fonts/english/Manrope-SemiBold.ttf' },
  { language: 'english', family: 'Manrope', style: 'Bold', path: 'skills/font-installer/assets/fonts/english/Manrope-Bold.ttf' },
  { language: 'english', family: 'Merriweather', style: 'Bold', path: 'skills/font-installer/assets/fonts/english/Merriweather-Bold.ttf' },
  { language: 'english', family: 'Metropolis', style: 'Bold', path: 'skills/font-installer/assets/fonts/english/Metropolis-Bold.otf' },
  { language: 'english', family: 'Montserrat', style: 'Bold', path: 'skills/font-installer/assets/fonts/english/Montserrat-Bold.ttf' },
  { language: 'english', family: 'Montserrat', style: 'ExtraBold', path: 'skills/font-installer/assets/fonts/english/Montserrat-ExtraBold.ttf' },
  { language: 'english', family: 'Noto Serif', style: 'Regular', path: 'skills/font-installer/assets/fonts/english/NotoSerif-Regular.ttf' },
  { language: 'english', family: 'Patrick Hand', style: 'Regular', path: 'skills/font-installer/assets/fonts/english/PatrickHand-Regular.ttf' },
  { language: 'english', family: 'Playfair Display', style: 'Bold', path: 'skills/font-installer/assets/fonts/english/PlayfairDisplay-Bold.ttf' },
  { language: 'english', family: 'Space Mono', style: 'Bold', path: 'skills/font-installer/assets/fonts/english/SpaceMono-Bold.ttf' },
  { language: 'english', family: 'The Godfather', style: 'Regular', path: 'skills/font-installer/assets/fonts/english/TheGodfather.TTF' },
  { language: 'nepali', family: '0001 ARAP BK', style: 'Regular', path: 'skills/font-installer/assets/fonts/nepali font/0001 ARAP  BK.ttf' },
  { language: 'nepali', family: 'Aakriti', style: 'Bold', path: 'skills/font-installer/assets/fonts/nepali font/Aakriti Bold.ttf' },
  { language: 'nepali', family: 'Aakriti', style: 'Regular', path: 'skills/font-installer/assets/fonts/nepali font/Aakriti.ttf' },
  { language: 'nepali', family: 'ams.aaditya', style: 'Regular', path: 'skills/font-installer/assets/fonts/nepali font/ams.aaditya.ttf' }
];

const SFX = [
  { category: 'camera', name: 'camera_flash', path: 'assets/audio/sfx/camera/camera_flash.mp3', rec_db: -12 },
  { category: 'camera', name: 'camera_shutter', path: 'assets/audio/sfx/camera/camera_shutter.mp3', rec_db: -12 },
  { category: 'click', name: 'transition_click', path: 'assets/audio/sfx/click/transition_click.mp3', rec_db: -14 },
  { category: 'impact', name: 'boom_impact', path: 'assets/audio/sfx/impact/boom_impact.mp3', rec_db: -10 },
  { category: 'impact', name: 'dramatic_hit_1', path: 'assets/audio/sfx/impact/dramatic_hit_1.mp3', rec_db: -10 },
  { category: 'impact', name: 'dramatic_hit_2', path: 'assets/audio/sfx/impact/dramatic_hit_2.mp3', rec_db: -10 },
  { category: 'impact', name: 'punch_hit', path: 'assets/audio/sfx/impact/punch_hit.mp3', rec_db: -12 },
  { category: 'impact', name: 'snap_hit', path: 'assets/audio/sfx/impact/snap_hit.mp3', rec_db: -13 },
  { category: 'pop', name: 'icon_pop_up_ui_sfx_05', path: 'assets/audio/sfx/pop/icon_pop_up_ui_sfx_05.mp3', rec_db: -15 },
  { category: 'pop', name: 'pop_up', path: 'assets/audio/sfx/pop/pop_up.mp3', rec_db: -14 },
  { category: 'pop', name: 'soft_pop', path: 'assets/audio/sfx/pop/soft_pop.mp3', rec_db: -16 },
  { category: 'riser', name: 'bass_riser', path: 'assets/audio/sfx/riser/bass_riser.mp3', rec_db: -12 },
  { category: 'riser', name: 'emotional_swell', path: 'assets/audio/sfx/riser/emotional_swell.mp3', rec_db: -14 },
  { category: 'riser', name: 'glitch_riser', path: 'assets/audio/sfx/riser/glitch_riser.mp3', rec_db: -12 },
  { category: 'riser', name: 'riser_deep', path: 'assets/audio/sfx/riser/riser_deep.mp3', rec_db: -12 },
  { category: 'riser', name: 'smooth_riser', path: 'assets/audio/sfx/riser/smooth_riser.mp3', rec_db: -14 },
  { category: 'riser', name: 'suspense_riser', path: 'assets/audio/sfx/riser/suspense_riser.mp3', rec_db: -11 },
  { category: 'ui', name: 'alert_ping', path: 'assets/audio/sfx/ui/alert_ping.mp3', rec_db: -15 },
  { category: 'ui', name: 'chime_reveal', path: 'assets/audio/sfx/ui/chime_reveal.mp3', rec_db: -14 },
  { category: 'ui', name: 'clock_tick', path: 'assets/audio/sfx/ui/clock_tick.mp3', rec_db: -16 },
  { category: 'ui', name: 'slide_in_ui_sfx_02', path: 'assets/audio/sfx/ui/slide_in_ui_sfx_02.mp3', rec_db: -15 },
  { category: 'ui', name: 'typing_ui', path: 'assets/audio/sfx/ui/typing_ui.mp3', rec_db: -16 },
  { category: 'whoosh', name: 'cinematic_whoosh', path: 'assets/audio/sfx/whoosh/cinematic_whoosh.mp3', rec_db: -12 },
  { category: 'whoosh', name: 'fast_whoosh', path: 'assets/audio/sfx/whoosh/fast_whoosh.mp3', rec_db: -13 },
  { category: 'whoosh', name: 'fire_whoosh', path: 'assets/audio/sfx/whoosh/fire_whoosh.mp3', rec_db: -11 },
  { category: 'whoosh', name: 'low_slow_whoosh', path: 'assets/audio/sfx/whoosh/low_slow_whoosh.mp3', rec_db: -13 },
  { category: 'whoosh', name: 'paper_whoosh', path: 'assets/audio/sfx/whoosh/paper_whoosh.mp3', rec_db: -14 },
  { category: 'whoosh', name: 'whip_whoosh', path: 'assets/audio/sfx/whoosh/whip_whoosh.mp3', rec_db: -12 }
];

const BGM = [
  { mood: 'general', name: 'acoustic', path: 'assets/audio/music/acoustic.mp3' },
  { mood: 'general', name: 'documentary', path: 'assets/audio/music/documentary.mp3' },
  { mood: 'crime_and_suspense', name: 'mystery_ambient', path: 'assets/audio/music/crime_and_suspense/mystery_ambient.mp3' },
  { mood: 'crime_and_suspense', name: 'tension_build', path: 'assets/audio/music/crime_and_suspense/tension_build.mp3' },
  { mood: 'documentary_and_history', name: 'history_serious', path: 'assets/audio/music/documentary_and_history/history_serious.mp3' },
  { mood: 'epic_and_action', name: 'action_drums', path: 'assets/audio/music/epic_and_action/action_drums.mp3' },
  { mood: 'tech_and_corporate', name: 'dark_synth', path: 'assets/audio/music/tech_and_corporate/dark_synth.mp3' },
  { mood: 'tech_and_corporate', name: 'tech_modern', path: 'assets/audio/music/tech_and_corporate/tech_modern.mp3' }
];

function shQuote(s) {
  return `'${String(s).replace(/'/g, `'\\''`)}'`;
}

function fmtAssTime(sec) {
  const clamped = Math.max(0, Number(sec) || 0);
  const h = Math.floor(clamped / 3600);
  const m = Math.floor((clamped % 3600) / 60);
  const s = Math.floor(clamped % 60);
  const cs = Math.min(99, Math.round((clamped - Math.floor(clamped)) * 100));
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

function sanitizeAssText(s) {
  return String(s).replace(/[\r\n]+/g, ' ').replace(/[{}]/g, '').trim();
}

function pickMoodBgm(style) {
  const st = String(style || '').toLowerCase();
  if (st.includes('horror') || st.includes('mystery') || st.includes('evidence')) return BGM.find(b => b.name === 'tension_build');
  if (st.includes('history') || st.includes('documentary') || st.includes('shadow')) return BGM.find(b => b.name === 'history_serious');
  if (st.includes('money') || st.includes('tech') || st.includes('anil')) return BGM.find(b => b.name === 'tech_modern');
  if (st.includes('action') || st.includes('3d')) return BGM.find(b => b.name === 'action_drums');
  return BGM.find(b => b.name === 'acoustic');
}

async function handleTool(tool, args = {}) {
  switch (tool) {
    case 'gtw_vm_status': {
      const { gtw_vm_presets = {} } = await chrome.storage.local.get('gtw_vm_presets');
      return {
        plugin: PLUGIN_ID,
        version: PLUGIN_VERSION,
        skills_count: SKILLS.length,
        skills: SKILLS,
        fonts_count: FONTS.length,
        sfx_count: SFX.length,
        bgm_count: BGM.length,
        saved_presets_count: Object.keys(gtw_vm_presets).length,
        loudness_target: '-14 LUFS / -1.0 dBTP'
      };
    }

    case 'gtw_vm_list_fonts': {
      const lang = String(args.language || 'all').toLowerCase();
      if (!['all', 'hindi', 'english', 'nepali'].includes(lang)) {
        throw new Error("language must be 'all', 'hindi', 'english', or 'nepali'");
      }
      const list = lang === 'all' ? FONTS : FONTS.filter(f => f.language === lang);
      return { language: lang, count: list.length, fonts: list };
    }

    case 'gtw_vm_list_audio': {
      const type = String(args.type || 'all').toLowerCase();
      const filter = args.category ? String(args.category).toLowerCase() : '';
      if (!['all', 'sfx', 'bgm'].includes(type)) throw new Error("type must be 'all', 'sfx', or 'bgm'");
      const sfx = type === 'bgm' ? [] : SFX.filter(s => !filter || s.category.includes(filter) || s.name.includes(filter));
      const bgm = type === 'sfx' ? [] : BGM.filter(b => !filter || b.mood.includes(filter) || b.name.includes(filter));
      return { sfx_count: sfx.length, bgm_count: bgm.length, sfx, bgm };
    }

    case 'gtw_vm_plan_video': {
      const topic = typeof args.topic === 'string' ? args.topic.trim() : '';
      if (!topic) throw new Error('topic is required');
      const style = SKILLS.includes(args.style) ? args.style : 'documentary-2d-animation';
      const aspect = ['9:16', '16:9', '1:1'].includes(args.aspect) ? args.aspect : '9:16';
      const language = ['hindi', 'hinglish', 'english', 'nepali'].includes(String(args.language || '').toLowerCase())
        ? String(args.language).toLowerCase() : 'hinglish';
      const duration = Math.min(1800, Math.max(15, Number(args.duration_sec) || (aspect === '9:16' ? 60 : 300)));
      const bgm = pickMoodBgm(style);
      const font = language === 'nepali'
        ? FONTS.find(f => f.language === 'nepali' && f.style === 'Bold')
        : (language === 'english' ? FONTS.find(f => f.family === 'Montserrat' && f.style === 'ExtraBold') : FONTS.find(f => f.family === 'Noto Sans Devanagari' && f.style === 'Bold (Static)'));
      const beatLen = aspect === '9:16' ? 3.5 : 6;
      const beats = Math.max(3, Math.round(duration / beatLen));
      return {
        topic,
        style,
        aspect,
        resolution: aspect === '9:16' ? '1080x1920' : (aspect === '16:9' ? '1920x1080' : '1080x1080'),
        language,
        duration_sec: duration,
        estimated_beats: beats,
        recommended_voice: language === 'english' ? 'en-US-ChristopherNeural' : 'hi-IN-MadhurNeural',
        recommended_font: font,
        recommended_bgm: bgm,
        recommended_sfx_cues: [
          { at_sec: 0, sfx: 'assets/audio/sfx/impact/dramatic_hit_1.mp3', purpose: 'Hook hit' },
          { at_sec: Math.round(duration * 0.25), sfx: 'assets/audio/sfx/whoosh/cinematic_whoosh.mp3', purpose: 'Act 1 transition' },
          { at_sec: Math.round(duration * 0.65), sfx: 'assets/audio/sfx/riser/suspense_riser.mp3', purpose: 'Build-up before climax' },
          { at_sec: Math.round(duration * 0.72), sfx: 'assets/audio/sfx/impact/boom_impact.mp3', purpose: 'Reveal impact' }
        ],
        audio_target: { lufs: -14, true_peak_dbtp: -1.0, bgm_duck_volume: aspect === '9:16' ? 0.15 : 0.16, max_pause_sec: aspect === '9:16' ? 0.32 : 0.45 },
        qa_steps: ['Preflight font-installer (32 fonts)', 'Synthesize & tighten VO', 'Generate .ass captions (never drawtext)', 'Mix & normalize -14 LUFS', 'Run ffprobe + ebur128 + contact_sheet.jpg']
      };
    }

    case 'gtw_vm_build_audio_cmd': {
      const vo = typeof args.vo_path === 'string' && args.vo_path.trim() ? args.vo_path.trim() : 'vo_raw.wav';
      const out = typeof args.out_path === 'string' && args.out_path.trim() ? args.out_path.trim() : 'mix_master.wav';
      const bgm = typeof args.bgm_path === 'string' ? args.bgm_path.trim() : '';
      const tighten = args.tighten_silence !== false;
      const vol = Math.min(0.5, Math.max(0.05, Number(args.bgm_volume) || 0.15));
      const commands = [];
      let currentVo = vo;
      if (tighten) {
        commands.push(`ffmpeg -y -i ${shQuote(vo)} -af "silenceremove=start_periods=1:start_threshold=-38dB:stop_periods=-1:stop_duration=0.35:stop_threshold=-38dB" vo_tight.wav`);
        currentVo = 'vo_tight.wav';
      }
      commands.push(`ffmpeg -y -i ${shQuote(currentVo)} -af "highpass=f=80,lowpass=f=14000,afftdn=nf=-25,acompressor=threshold=-18dB:ratio=3:attack=10:release=120:makeup=2,aresample=48000" vo_clean.wav`);
      if (bgm) {
        commands.push(`ffmpeg -y -i vo_clean.wav -stream_loop -1 -i ${shQuote(bgm)} -filter_complex "[1:a]volume=${vol},aresample=48000[bgm];[bgm][0:a]sidechaincompress=threshold=0.03:ratio=8:attack=25:release=400[ducked];[0:a][ducked]amix=inputs=2:duration=first:dropout_transition=2,loudnorm=I=-14:TP=-1.0:LRA=11[aout]" -map "[aout]" -ar 48000 -c:a pcm_s16le ${shQuote(out)}`);
      } else {
        commands.push(`ffmpeg -y -i vo_clean.wav -af "loudnorm=I=-14:TP=-1.0:LRA=11" -ar 48000 -c:a pcm_s16le ${shQuote(out)}`);
      }
      commands.push(`ffmpeg -i ${shQuote(out)} -af ebur128=peak=true -f null -`);
      return { vo_path: vo, bgm_path: bgm || null, out_path: out, commands };
    }

    case 'gtw_vm_build_ass_captions': {
      const segments = Array.isArray(args.segments) ? args.segments : [];
      if (!segments.length) throw new Error('segments array with {start, end, text} items is required');
      const aspect = ['9:16', '16:9'].includes(args.aspect) ? args.aspect : '9:16';
      const w = aspect === '9:16' ? 1080 : 1920;
      const h = aspect === '9:16' ? 1920 : 1080;
      const font = typeof args.font === 'string' && args.font.trim() ? args.font.trim() : 'Noto Sans Devanagari';
      const fontSize = Number(args.font_size) || (aspect === '9:16' ? 76 : 58);
      const marginV = aspect === '9:16' ? 420 : 72;
      const marginL = aspect === '9:16' ? 90 : 80;
      const marginR = aspect === '9:16' ? 120 : 80;

      const events = segments.map((seg, i) => {
        if (typeof seg?.text !== 'string' || !seg.text.trim()) throw new Error(`segments[${i}].text is required`);
        const start = Number(seg.start);
        const end = Number(seg.end);
        if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) {
          throw new Error(`segments[${i}] requires finite end > start`);
        }
        return `Dialogue: 0,${fmtAssTime(start)},${fmtAssTime(end)},Default,,0,0,0,,${sanitizeAssText(seg.text)}`;
      });

      const ass = [
        '[Script Info]',
        'ScriptType: v4.00+',
        `PlayResX: ${w}`,
        `PlayResY: ${h}`,
        'WrapStyle: 2',
        'ScaledBorderAndShadow: yes',
        '',
        '[V4+ Styles]',
        'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
        `Style: Default,${font},${fontSize},&H00FFFFFF,&H0000FFFF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,6,2,2,${marginL},${marginR},${marginV},1`,
        '',
        '[Events]',
        'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text',
        ...events,
        ''
      ].join('\n');
      return { aspect, resolution: `${w}x${h}`, font, lines_count: events.length, ass_content: ass };
    }

    case 'gtw_vm_save_preset': {
      const name = typeof args.name === 'string' ? args.name.trim() : '';
      if (!name) throw new Error('preset name is required');
      if (!args.preset || typeof args.preset !== 'object') throw new Error('preset object is required');
      const { gtw_vm_presets = {} } = await chrome.storage.local.get('gtw_vm_presets');
      gtw_vm_presets[name] = { ...args.preset, updated_at: new Date().toISOString() };
      await chrome.storage.local.set({ gtw_vm_presets });
      return { saved: true, name, total_presets: Object.keys(gtw_vm_presets).length };
    }

    case 'gtw_vm_get_presets': {
      const { gtw_vm_presets = {} } = await chrome.storage.local.get('gtw_vm_presets');
      return { count: Object.keys(gtw_vm_presets).length, presets: gtw_vm_presets };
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
