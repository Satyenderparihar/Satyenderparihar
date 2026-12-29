// GTW Image, Poster, Cover & Thumbnail Studio — AntiGem MCP Worker (v1.4.0)
// Pure sandbox-safe ES module for AntiGem WebView runtime.

const PLUGIN_ID = 'image-making-plugin-genius-trading-wallah';
const PLUGIN_VERSION = '1.6.0';
const SKILLS = ['image-making', 'img-to-script', 'pdf-ebook-cover-generator', 'poster-maker', 'thumbnail-director'];

const CANVAS_SPECS = {
  youtube_thumbnail: { width: 1280, height: 720, aspect: '16:9', max_words: 4, max_mb: 2, safe_note: 'Avoid bottom-right YouTube timestamp badge.' },
  shorts_cover: { width: 1080, height: 1920, aspect: '9:16', max_words: 4, max_mb: 2, safe_note: 'Center key subject & text inside 4:5 middle band.' },
  ebook_cover: { width: 1600, height: 2560, aspect: '1:1.6', max_words: 8, max_mb: 10, safe_note: 'Keep title in upper third with clean bleed margin.' },
  poster_a4: { width: 2480, height: 3508, aspect: '1:1.41', max_words: 12, max_mb: 15, safe_note: '300 DPI print-ready; reserve 8% outer bleed margin.' },
  instagram_square: { width: 1080, height: 1080, aspect: '1:1', max_words: 6, max_mb: 5, safe_note: '64px inner margin.' },
  instagram_portrait: { width: 1080, height: 1350, aspect: '4:5', max_words: 6, max_mb: 5, safe_note: '72px inner margin.' }
};

function parseHex(h) {
  const m = String(h || '').trim().replace(/^#/, '');
  const full = m.length === 3 ? m.split('').map(c => c + c).join('') : m;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) throw new Error(`Invalid hex color: ${h}`);
  return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
}

function relLuminance([r, g, b]) {
  const f = (v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

async function handleTool(tool, args = {}) {
  switch (tool) {
    case 'gtw_img_status':
      return { plugin: PLUGIN_ID, version: PLUGIN_VERSION, skills_count: SKILLS.length, skills: SKILLS, formats: Object.keys(CANVAS_SPECS) };

    case 'gtw_img_get_canvas_specs': {
      const format = String(args.format || 'all').toLowerCase();
      if (format !== 'all' && !CANVAS_SPECS[format]) {
        throw new Error(`Unknown format '${format}'. Valid: ${Object.keys(CANVAS_SPECS).join(', ')}`);
      }
      return format === 'all' ? { formats: CANVAS_SPECS } : { format, ...CANVAS_SPECS[format] };
    }

    case 'gtw_img_check_contrast': {
      const fg = relLuminance(parseHex(args.foreground));
      const bg = relLuminance(parseHex(args.background));
      const ratio = Number(((Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05)).toFixed(2));
      return {
        foreground: String(args.foreground).toUpperCase(),
        background: String(args.background).toUpperCase(),
        contrast_ratio: ratio,
        aa_normal_text: ratio >= 4.5,
        aa_large_text: ratio >= 3.0,
        aaa_normal_text: ratio >= 7.0,
        thumbnail_verdict: ratio >= 7.0 ? 'Excellent mobile pop' : (ratio >= 4.5 ? 'Good readable contrast' : 'Too low — darken background or brighten text')
      };
    }

    case 'gtw_img_build_poster_prompt': {
      const subject = typeof args.subject === 'string' && args.subject.trim() ? args.subject.trim() : '';
      if (!subject) throw new Error('subject is required');
      const format = CANVAS_SPECS[args.format] ? args.format : 'youtube_thumbnail';
      const spec = CANVAS_SPECS[format];
      const style = String(args.style || 'high-contrast editorial cinematic').trim();
      const palette = String(args.palette || 'deep navy background with electric gold & crisp white accents').trim();
      const mood = String(args.mood || 'bold, dramatic, curiosity-inducing').trim();
      const textHint = args.headline_text ? `Reserve clean negative space for bold headline "${String(args.headline_text).trim()}" (${spec.safe_note}).` : `Leave clean negative space for overlay typography (${spec.safe_note}).`;
      const prompt = [
        `${subject}, ${style}, ${mood}.`,
        `Color palette: ${palette}.`,
        `Composition: ${spec.aspect} (${spec.width}x${spec.height}), sharp focal point, rim lighting, subtle depth separation, crisp mobile readability.`,
        textHint,
        'Negative: no watermarks, no blurry faces, no distorted hands, no tiny unreadable text, no cluttered borders.'
      ].join(' ');
      return { format, width: spec.width, height: spec.height, aspect: spec.aspect, prompt };
    }

    case 'gtw_img_lint_thumbnail_copy': {
      const text = typeof args.text === 'string' ? args.text.trim() : '';
      if (!text) throw new Error('text is required');
      const words = text.split(/\s+/).filter(Boolean);
      const hasDevanagari = /[\u0900-\u097F]/.test(text);
      const warnings = [];
      if (words.length > 4) warnings.push(`Too many words (${words.length}). Aim for 2–4 punchy words on thumbnails.`);
      if (text.length > 28) warnings.push(`Headline is ${text.length} chars — may shrink too small at 160px mobile width.`);
      if (hasDevanagari) warnings.push('Devanagari detected: render via HTML+Chrome, HarfBuzz/Pillow(raqm), or ASS — never plain FFmpeg drawtext.');
      return { text, word_count: words.length, char_count: text.length, has_devanagari: hasDevanagari, mobile_ready: words.length <= 4 && text.length <= 28, warnings };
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
