// GTW YouTube Growth, Short-Form & Video-to-Notes — AntiGem MCP Worker (v1.7.0)
// Pure sandbox-safe ES module. Uses chrome.storage.local to persist recent SEO packages.

const PLUGIN_ID = 'youtube-plugin-genius-trading-wallah';
const PLUGIN_VERSION = '1.9.0';

const SKILLS = [
  'claude-youtube', 'last30days-trend-scanner', 'video-link-to-notes-everything', 'viral-captions-and-ctas',
  'viral-hooks', 'viral-idea-validator', 'viral-instagram-reels', 'viral-short-form-ideas',
  'viral-short-form', 'youtube-ab-title-thumbnail-tester', 'youtube-chapters-timestamps',
  'youtube-comment-sentiment-bot', 'youtube-community-poll-engine', 'youtube-competitor-spy',
  'youtube-reel-script-to-shorts', 'youtube-seo-optimizer', 'youtube-transcript-extractor',
  'youtube-viral-topic-title-seo-growth-engine', 'yt-chapters', 'yt-dlp-research-toolkit',
  'yt-edit', 'yt-package', 'yt-retention', 'yt-script', 'yt-viral'
];

const POWER_WORDS = ['secret', 'truth', 'hidden', 'never', 'stop', 'mistake', 'exposed', 'shocking', 'viral', 'free', 'proven', 'real', 'best', 'hack', 'guide', 'how', 'why', 'rahasya', 'sach', 'galti', 'asli', 'kaise', 'kyun'];
const FLUFF_PATTERNS = [/hello\s+guys/i, /hey\s+guys/i, /welcome\s+back/i, /mera\s+naam/i, /aaj\s+ki\s+video/i, /in\s+this\s+video\s+we\s+will/i, /don't\s+forget\s+to\s+subscribe/i];

function parseTimeToSec(ts) {
  const parts = String(ts).trim().split(':').map(Number);
  if (parts.some(n => !Number.isFinite(n) || n < 0)) return NaN;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return NaN;
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function validateChapters(chapters, videoDurationSec) {
  const errors = [];
  if (!Array.isArray(chapters) || chapters.length < 3) {
    return { valid: false, errors: ['YouTube requires at least 3 chapters.'], formatted: '' };
  }
  const parsed = chapters.map((c, i) => {
    const sec = typeof c.time === 'number' ? c.time : parseTimeToSec(c.time);
    const title = String(c.title || '').trim();
    if (!Number.isFinite(sec)) errors.push(`Chapter ${i + 1}: invalid timestamp '${c.time}'`);
    if (!title) errors.push(`Chapter ${i + 1}: empty title`);
    return { sec, title };
  });
  if (parsed[0] && parsed[0].sec !== 0) errors.push('First chapter MUST start at 00:00.');
  for (let i = 1; i < parsed.length; i++) {
    if (parsed[i].sec <= parsed[i - 1].sec) errors.push(`Chapter ${i + 1} (${parsed[i].title}) is not after chapter ${i}.`);
    else if (parsed[i].sec - parsed[i - 1].sec < 10) errors.push(`Gap between chapter ${i} and ${i + 1} is under 10 seconds.`);
  }
  if (Number.isFinite(videoDurationSec) && videoDurationSec > 0 && parsed.length) {
    const last = parsed[parsed.length - 1];
    if (last.sec >= videoDurationSec) errors.push('Last chapter timestamp exceeds video duration.');
    else if (videoDurationSec - last.sec < 10) errors.push('Last chapter is shorter than 10 seconds.');
  }
  const formatted = parsed.filter(p => Number.isFinite(p.sec)).map(p => `${fmtTime(p.sec)} ${p.title}`).join('\n');
  return { valid: errors.length === 0, count: parsed.length, errors, formatted };
}

function tokenize(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9\u0900-\u097f\s]/gi, ' ').split(/\s+/).filter(w => w.length > 2);
}

async function handleTool(tool, args = {}) {
  switch (tool) {
    case 'gtw_yt_status': {
      const { gtw_yt_packages = [] } = await chrome.storage.local.get('gtw_yt_packages');
      return { plugin: PLUGIN_ID, version: PLUGIN_VERSION, skills_count: SKILLS.length, skills: SKILLS, saved_seo_packages: gtw_yt_packages.length };
    }

    case 'gtw_yt_validate_chapters':
      return validateChapters(args.chapters, args.video_duration_sec !== undefined ? Number(args.video_duration_sec) : undefined);

    case 'gtw_yt_lint_title': {
      const title = typeof args.title === 'string' ? args.title.trim() : '';
      if (!title) throw new Error('title is required');
      const thumb = typeof args.thumbnail_text === 'string' ? args.thumbnail_text.trim() : '';
      const chars = title.length;
      const warnings = [];
      let score = 50;
      if (chars <= 55) score += 20;
      else if (chars <= 70) { score += 10; warnings.push('Mobile feed may truncate after ~55 chars.'); }
      else { score -= 10; warnings.push(`Too long (${chars} chars). Keep under 55–60 chars.`); }
      if (chars > 100) warnings.push('Exceeds YouTube 100-char title limit!');
      const lower = title.toLowerCase();
      const hits = POWER_WORDS.filter(w => lower.includes(w));
      if (hits.length) score += Math.min(15, hits.length * 6);
      if (/\d/.test(title)) score += 10;
      if (/[?!]/.test(title)) score += 5;
      const words = title.split(/\s+/);
      const allCaps = words.filter(w => w.length >= 4 && w === w.toUpperCase() && /[A-Z]/.test(w));
      if (allCaps.length > 2) { score -= 10; warnings.push('Too many ALL-CAPS words.'); }
      let duplicateWords = [];
      if (thumb) {
        const tw = new Set(tokenize(thumb));
        duplicateWords = tokenize(title).filter(w => tw.has(w));
        if (duplicateWords.length >= 2) { score -= 15; warnings.push(`Title duplicates thumbnail words: ${[...new Set(duplicateWords)].join(', ')}`); }
      }
      return {
        title,
        char_count: chars,
        mobile_preview: chars > 55 ? title.slice(0, 52) + '...' : title,
        score: Math.max(0, Math.min(100, score)),
        power_words_found: hits,
        duplicate_with_thumbnail: [...new Set(duplicateWords)],
        warnings
      };
    }

    case 'gtw_yt_score_idea': {
      const dims = ['demand', 'hook', 'emotion', 'visual', 'gap'];
      let total = 0;
      const breakdown = {};
      for (const d of dims) {
        const v = Number(args[d]);
        if (!Number.isFinite(v) || v < 0 || v > 2) throw new Error(`${d} must be a number between 0 and 2`);
        breakdown[d] = v;
        total += v;
      }
      const verdict = total >= 8 ? 'Produce Now' : (total >= 5 ? 'Reframe Angle' : 'Skip');
      return { topic: String(args.topic || ''), total_score: total, out_of: 10, verdict, breakdown };
    }

    case 'gtw_yt_calc_outliers': {
      const videos = Array.isArray(args.videos) ? args.videos : [];
      if (videos.length < 3) throw new Error('Pass at least 3 videos with {title, views}');
      const valid = videos.map((v, i) => {
        const views = Number(v?.views);
        if (!Number.isFinite(views) || views < 0) throw new Error(`videos[${i}].views must be a non-negative number`);
        return { title: String(v.title || `Video ${i + 1}`), views };
      });
      const sortedViews = valid.map(v => v.views).sort((a, b) => a - b);
      const mid = Math.floor(sortedViews.length / 2);
      const median = sortedViews.length % 2 === 0 ? (sortedViews[mid - 1] + sortedViews[mid]) / 2 : sortedViews[mid];
      const ranked = valid.map(v => ({
        ...v,
        outlier_ratio: median > 0 ? Number((v.views / median).toFixed(2)) : 0,
        is_breakout: median > 0 ? (v.views / median) >= 2.5 : false
      })).sort((a, b) => b.outlier_ratio - a.outlier_ratio);
      return { count: valid.length, median_views: median, breakout_count: ranked.filter(r => r.is_breakout).length, ranked };
    }

    case 'gtw_yt_score_hook': {
      const hook = typeof args.hook === 'string' ? args.hook.trim() : '';
      if (!hook) throw new Error('hook text is required');
      const words = hook.split(/\s+/).filter(Boolean);
      const estSec = Number((words.length / 2.6).toFixed(1));
      const fluffHits = FLUFF_PATTERNS.filter(re => re.test(hook)).map(re => re.source);
      let score = 60;
      const notes = [];
      if (words.length >= 6 && words.length <= 20) score += 15;
      else notes.push(`Hook length is ${words.length} words (sweet spot: 6–20 words / ~3–7s).`);
      if (/\d/.test(hook)) score += 8;
      if (/[?!]/.test(hook)) score += 7;
      if (POWER_WORDS.some(w => hook.toLowerCase().includes(w))) score += 10;
      if (fluffHits.length) { score -= 25; notes.push('Detected slow intro/fluff phrase — jump straight into the conflict or payoff.'); }
      return { hook, word_count: words.length, estimated_sec: estSec, score: Math.max(0, Math.min(100, score)), fluff_detected: fluffHits, notes };
    }

    case 'gtw_yt_build_seo_package': {
      const title = typeof args.title === 'string' ? args.title.trim() : '';
      if (!title) throw new Error('title is required');
      const summary = String(args.summary || '').trim();
      const keywords = Array.isArray(args.keywords) ? args.keywords.map(k => String(k).trim()).filter(Boolean) : [];
      const hashtags = keywords.slice(0, 5).map(k => '#' + k.replace(/\s+/g, ''));
      const chapterRes = Array.isArray(args.chapters) ? validateChapters(args.chapters, args.video_duration_sec) : null;
      const description = [
        summary || `${title} — complete breakdown.`,
        '',
        ...(chapterRes?.formatted ? ['Chapters:', chapterRes.formatted, ''] : []),
        ...(hashtags.length ? [hashtags.join(' ')] : [])
      ].join('\n');
      const pkg = { title, description, tags: keywords.slice(0, 15), hashtags, chapters_valid: chapterRes ? chapterRes.valid : null, created_at: new Date().toISOString() };
      if (args.save === true) {
        const { gtw_yt_packages = [] } = await chrome.storage.local.get('gtw_yt_packages');
        gtw_yt_packages.unshift(pkg);
        await chrome.storage.local.set({ gtw_yt_packages: gtw_yt_packages.slice(0, 25) });
      }
      return pkg;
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
