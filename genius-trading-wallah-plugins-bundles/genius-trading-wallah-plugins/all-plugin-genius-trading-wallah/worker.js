// GTW AI Productivity & Writing Utilities — AntiGem MCP Worker (v1.6.0)
// Pure sandbox-safe ES module for AntiGem WebView runtime. Uses chrome.storage.local for voice profiles.

const PLUGIN_ID = 'all-plugin-genius-trading-wallah';
const PLUGIN_VERSION = '1.7.0';
const SKILLS = ['ai-token-saved-with-headroom', 'email-and-application-creator-any-topic', 'voice-builder'];

const ANSI_RE = /\x1B\[[0-9;]*[A-Za-z]/g;
const KEEP_RE = /(error|exception|traceback|failed|fatal|warning|warn|assert|line \d+|:\d+:\d+|\/[\w./-]+|[A-Za-z]:\\[\w.\\/-]+)/i;

function approxTokens(s) {
  return Math.ceil(String(s).length / 4);
}

async function handleTool(tool, args = {}) {
  switch (tool) {
    case 'gtw_all_status': {
      const { gtw_voice_profiles = {} } = await chrome.storage.local.get('gtw_voice_profiles');
      return {
        plugin: PLUGIN_ID,
        version: PLUGIN_VERSION,
        skills_count: SKILLS.length,
        skills: SKILLS,
        saved_voice_profiles: Object.keys(gtw_voice_profiles).length
      };
    }

    case 'gtw_all_compress_text': {
      const text = typeof args.text === 'string' ? args.text : '';
      if (!text) throw new Error('text string is required');
      const rawLines = text.replace(ANSI_RE, '').replace(/\r\n/g, '\n').split('\n');
      const out = [];
      let prev = null;
      let repeat = 0;
      let blankRun = 0;

      const flush = () => {
        if (prev !== null) {
          out.push(repeat > 1 ? `${prev}  [×${repeat}]` : prev);
          prev = null;
          repeat = 0;
        }
      };

      for (const line of rawLines) {
        const trimmed = line.replace(/\s+$/g, '');
        if (!trimmed) {
          flush();
          blankRun++;
          if (blankRun <= 1) out.push('');
          continue;
        }
        blankRun = 0;
        if (trimmed === prev && !KEEP_RE.test(trimmed)) {
          repeat++;
        } else {
          flush();
          prev = trimmed;
          repeat = 1;
        }
      }
      flush();

      let compressed = out.join('\n').trim();
      if (args.compact_json === true) {
        try {
          compressed = JSON.stringify(JSON.parse(compressed));
        } catch {
          // leave non-JSON text untouched
        }
      }
      const beforeChars = text.length;
      const afterChars = compressed.length;
      const savedPct = beforeChars > 0 ? Number((((beforeChars - afterChars) / beforeChars) * 100).toFixed(1)) : 0;
      return {
        before_chars: beforeChars,
        after_chars: afterChars,
        before_tokens_est: approxTokens(text),
        after_tokens_est: approxTokens(compressed),
        saved_pct: savedPct,
        compressed
      };
    }

    case 'gtw_all_draft_bilingual_email': {
      const topic = typeof args.topic === 'string' ? args.topic.trim() : '';
      if (!topic) throw new Error('topic is required');
      const category = String(args.category || 'general').toLowerCase();
      const recipient = String(args.recipient || '[RECIPIENT_NAME / DEPARTMENT]').trim();
      const sender = String(args.sender || '[YOUR_NAME]').trim();
      const tone = String(args.tone || 'formal').toLowerCase();
      const keyPoints = Array.isArray(args.key_points) ? args.key_points.map(p => String(p).trim()).filter(Boolean) : [];
      const pointsEn = keyPoints.length ? keyPoints.map(p => `- ${p}`).join('\n') : '- [ADD_KEY_DETAIL_OR_REFERENCE_ID]';
      const pointsHi = keyPoints.length ? keyPoints.map(p => `- ${p}`).join('\n') : '- [मुख्य विवरण / Reference ID जोड़ें]';

      const english = [
        `Subject: ${topic}`,
        '',
        `Dear ${recipient},`,
        '',
        `I am writing regarding ${topic} (${category}, tone: ${tone}). Below are the key details for your review:`,
        pointsEn,
        '',
        'Kindly confirm receipt and share the next steps or resolution timeline at your earliest convenience.',
        '',
        'Regards,',
        sender,
        '[PHONE / EMAIL / REFERENCE_ID]'
      ].join('\n');

      const hindi = [
        `विषय: ${topic}`,
        '',
        `प्रिय ${recipient},`,
        '',
        `मैं आपको "${topic}" के संबंध में सूचित/अनुरोध कर रहा/रही हूँ। कृपया नीचे दिए गए मुख्य बिंदुओं पर ध्यान दें:`,
        pointsHi,
        '',
        'कृपया इसकी पुष्टि करें और आगे की प्रक्रिया / समाधान की समय-सीमा साझा करने की कृपा करें।',
        '',
        'सादर,',
        sender,
        '[फ़ोन नंबर / ईमेल / Reference ID]'
      ].join('\n');

      return {
        category,
        tone,
        placeholders: ['[RECIPIENT_NAME / DEPARTMENT]', '[YOUR_NAME]', '[PHONE / EMAIL / REFERENCE_ID]'],
        english_block: english,
        hindi_block: hindi
      };
    }

    case 'gtw_all_analyze_voice': {
      const samples = Array.isArray(args.samples) ? args.samples.map(s => String(s || '').trim()).filter(Boolean) : [];
      if (!samples.length) throw new Error('samples array with at least 1 writing sample is required');
      const joined = samples.join('\n');
      const sentences = joined.split(/[.!?।]+/).map(s => s.trim()).filter(Boolean);
      const words = joined.split(/\s+/).filter(Boolean);
      const avgSentenceWords = sentences.length ? Number((words.length / sentences.length).toFixed(1)) : 0;
      const devanagariChars = (joined.match(/[\u0900-\u097F]/g) || []).length;
      const latinChars = (joined.match(/[A-Za-z]/g) || []).length;
      const totalScript = devanagariChars + latinChars;
      const hindiPct = totalScript ? Number(((devanagariChars / totalScript) * 100).toFixed(1)) : 0;
      const freq = {};
      for (const w of words) {
        const clean = w.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]/g, '');
        if (clean.length >= 4) freq[clean] = (freq[clean] || 0) + 1;
      }
      const topWords = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([word, count]) => ({ word, count }));
      const qRate = sentences.length ? Number((((joined.match(/\?/g) || []).length / sentences.length) * 100).toFixed(1)) : 0;
      const exRate = sentences.length ? Number((((joined.match(/!/g) || []).length / sentences.length) * 100).toFixed(1)) : 0;
      return {
        samples_count: samples.length,
        word_count: words.length,
        sentence_count: sentences.length,
        avg_sentence_words: avgSentenceWords,
        cadence: avgSentenceWords <= 10 ? 'punchy_short' : (avgSentenceWords <= 18 ? 'balanced' : 'long_analytical'),
        hindi_script_pct: hindiPct,
        question_rate_pct: qRate,
        exclamation_rate_pct: exRate,
        top_words: topWords
      };
    }

    case 'gtw_all_save_voice_profile': {
      const name = typeof args.name === 'string' ? args.name.trim() : '';
      if (!name) throw new Error('profile name is required');
      if (!args.profile || typeof args.profile !== 'object') throw new Error('profile object is required');
      const { gtw_voice_profiles = {} } = await chrome.storage.local.get('gtw_voice_profiles');
      gtw_voice_profiles[name] = { ...args.profile, updated_at: new Date().toISOString() };
      await chrome.storage.local.set({ gtw_voice_profiles });
      return { saved: true, name, total_profiles: Object.keys(gtw_voice_profiles).length };
    }

    case 'gtw_all_get_voice_profiles': {
      const { gtw_voice_profiles = {} } = await chrome.storage.local.get('gtw_voice_profiles');
      return { count: Object.keys(gtw_voice_profiles).length, profiles: gtw_voice_profiles };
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
