// GTW Android Mini-Apps & Storage Toolkit — AntiGem MCP Worker (v1.4.0)
// Pure sandbox-safe ES module for AntiGem WebView runtime.

const PLUGIN_ID = 'android-plugin-genius-trading-wallah';
const PLUGIN_VERSION = '1.5.0';
const SKILLS = ['disk-space-analyzer', 'download-folder-auto-sorter', 'prompt-to-mini-app-builder'];

const FOLDER_RULES = [
  { folder: '🎬 Videos', exts: ['mp4', 'mkv', 'mov', 'avi', 'webm', 'flv', 'm4v', '3gp'] },
  { folder: '📸 Photos', exts: ['jpg', 'jpeg', 'png', 'webp', 'gif', 'heic', 'bmp', 'svg'] },
  { folder: '🎵 Audio', exts: ['mp3', 'wav', 'm4a', 'ogg', 'flac', 'aac', 'opus'] },
  { folder: '📄 Documents', exts: ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'md', 'csv', 'rtf'] },
  { folder: '📦 Archives', exts: ['zip', 'rar', '7z', 'tar', 'gz', 'bz2', 'xz'] },
  { folder: '📱 APKs', exts: ['apk', 'xapk', 'aab'] },
  { folder: '💻 Code & Scripts', exts: ['py', 'js', 'mjs', 'ts', 'html', 'css', 'json', 'sh', 'bat', 'ps1', 'xml', 'yaml', 'yml'] }
];

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function fmtBytes(bytes) {
  const b = Math.max(0, Number(bytes) || 0);
  if (b >= 1073741824) return `${(b / 1073741824).toFixed(2)} GB`;
  if (b >= 1048576) return `${(b / 1048576).toFixed(2)} MB`;
  if (b >= 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${b} B`;
}

function classifyFile(name) {
  const clean = String(name || '').trim();
  const dot = clean.lastIndexOf('.');
  const ext = dot > 0 ? clean.slice(dot + 1).toLowerCase() : '';
  for (const r of FOLDER_RULES) {
    if (r.exts.includes(ext)) return r.folder;
  }
  return '📁 Others';
}

async function handleTool(tool, args = {}) {
  switch (tool) {
    case 'gtw_and_status':
      return { plugin: PLUGIN_ID, version: PLUGIN_VERSION, skills_count: SKILLS.length, skills: SKILLS, offline_first: true };

    case 'gtw_and_scaffold_mini_app': {
      const title = typeof args.title === 'string' && args.title.trim() ? args.title.trim() : 'GTW Mini Tool';
      const subtitle = typeof args.subtitle === 'string' && args.subtitle.trim() ? args.subtitle.trim() : 'Offline-first mobile web utility';
      const storageKey = title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'gtw_mini_app';
      const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <style>
    :root { --bg:#0f172a; --card:#1e293b; --text:#f8fafc; --muted:#94a3b8; --accent:#10b981; --border:#334155; }
    @media (prefers-color-scheme: light) { :root { --bg:#f8fafc; --card:#ffffff; --text:#0f172a; --muted:#475569; --accent:#059669; --border:#cbd5e1; } }
    * { box-sizing:border-box; }
    body { margin:0; font-family:system-ui,-apple-system,sans-serif; background:var(--bg); color:var(--text); padding:16px; }
    .card { max-width:520px; margin:0 auto; background:var(--card); border:1px solid var(--border); border-radius:16px; padding:20px; }
    h1 { margin:0 0 6px; font-size:1.35rem; }
    p { margin:0 0 16px; color:var(--muted); font-size:0.95rem; }
    button { min-height:44px; padding:10px 18px; border:0; border-radius:10px; background:var(--accent); color:#fff; font-weight:600; font-size:1rem; cursor:pointer; }
    #toast { margin-top:12px; min-height:20px; font-size:0.9rem; color:var(--accent); }
  </style>
</head>
<body>
  <main class="card">
    <h1>${escapeHtml(title)}</h1>
    <p>${escapeHtml(subtitle)}</p>
    <div id="app"></div>
    <button type="button" id="actionBtn">Run Action</button>
    <div id="toast" role="status" aria-live="polite"></div>
  </main>
  <script>
    const KEY = ${JSON.stringify(storageKey)};
    const toast = (msg) => { document.getElementById('toast').textContent = msg; };
    function loadState() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } }
    function saveState(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }
    document.getElementById('actionBtn').addEventListener('click', () => {
      const state = loadState();
      state.runs = (state.runs || 0) + 1;
      saveState(state);
      toast('Saved offline (run #' + state.runs + ')');
    });
  </script>
</body>
</html>`;
      return { title, filename: `${storageKey}.html`, offline_ready: true, html };
    }

    case 'gtw_and_validate_mini_app': {
      const html = typeof args.html === 'string' ? args.html : '';
      if (!html.trim()) throw new Error('html string is required');
      const issues = [];
      let score = 100;
      if (!/name=["']viewport["']/i.test(html)) { issues.push('Missing <meta name="viewport"> for mobile scaling.'); score -= 20; }
      if (/<(?:script|link|img)[^>]+(?:src|href)=["']https?:\/\//i.test(html)) { issues.push('External CDN/HTTP dependency found — violates offline-first rule.'); score -= 30; }
      if (/\b(?:alert|confirm|prompt)\s*\(/.test(html)) { issues.push('Blocking popup (alert/confirm/prompt) detected — use inline UI feedback.'); score -= 20; }
      if (/localStorage\./.test(html) && !/try\s*\{/.test(html)) { issues.push('localStorage used without try/catch guard.'); score -= 10; }
      if (/innerHTML\s*=/.test(html)) { issues.push('innerHTML assignment detected — prefer textContent or escape HTML to prevent XSS.'); score -= 10; }
      if (!/charset=["']utf-8["']/i.test(html)) { issues.push('Missing UTF-8 charset declaration.'); score -= 10; }
      return { valid: issues.length === 0, score: Math.max(0, score), issues };
    }

    case 'gtw_and_classify_downloads': {
      const files = Array.isArray(args.files) ? args.files.map(f => String(f || '').trim()).filter(Boolean) : [];
      if (!files.length) throw new Error('files array is required');
      const plan = {};
      const seenTargets = new Set();
      const moves = [];
      for (const f of files) {
        const folder = classifyFile(f);
        let target = `${folder}/${f}`;
        let idx = 1;
        while (seenTargets.has(target)) {
          const dot = f.lastIndexOf('.');
          const renamed = dot > 0 ? `${f.slice(0, dot)} (${idx})${f.slice(dot)}` : `${f} (${idx})`;
          target = `${folder}/${renamed}`;
          idx++;
        }
        seenTargets.add(target);
        plan[folder] = (plan[folder] || 0) + 1;
        moves.push({ file: f, target, action: 'move_no_delete' });
      }
      return { total_files: files.length, folder_summary: plan, moves };
    }

    case 'gtw_and_format_disk_report': {
      const items = Array.isArray(args.items) ? args.items : [];
      if (!items.length) throw new Error('items array [{path, bytes}] is required');
      const valid = items.map((it, i) => {
        const bytes = Number(it?.bytes);
        if (!Number.isFinite(bytes) || bytes < 0) throw new Error(`items[${i}].bytes must be a non-negative number`);
        return { path: String(it.path || `item_${i}`), bytes };
      }).sort((a, b) => b.bytes - a.bytes);
      const total = valid.reduce((a, b) => a + b.bytes, 0);
      const rows = valid.map(v => ({
        path: v.path,
        bytes: v.bytes,
        human: fmtBytes(v.bytes),
        pct: total > 0 ? Number(((v.bytes / total) * 100).toFixed(1)) : 0
      }));
      return { total_bytes: total, total_human: fmtBytes(total), top_items: rows.slice(0, 20) };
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
