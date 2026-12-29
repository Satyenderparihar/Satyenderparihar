// GTW Canva Design & Brand Studio — AntiGem MCP Worker (v1.3.0)
// Pure sandbox-safe ES module for AntiGem WebView runtime. Uses chrome.storage.local for brand kits.

const PLUGIN_ID = 'canva-plugin-genius-trading-wallah';
const PLUGIN_VERSION = '1.4.0';
const SKILLS = [
  'canva', 'canva-brand-check', 'canva-bulk-create', 'canva-bulk-quote-maker', 'canva-cli',
  'canva-design-feedback', 'canva-edit-design', 'canva-implement-feedback', 'canva-plugin',
  'canva-resize-for-social-media'
];

const RESIZE_SPECS = {
  instagram_post: { width: 1080, height: 1080, aspect: '1:1', safe_margin_px: 64 },
  instagram_portrait: { width: 1080, height: 1350, aspect: '4:5', safe_margin_px: 72 },
  instagram_reel: { width: 1080, height: 1920, aspect: '9:16', safe_margin_px: 140 },
  youtube_thumbnail: { width: 1280, height: 720, aspect: '16:9', safe_margin_px: 48 },
  youtube_banner: { width: 2560, height: 1440, aspect: '16:9', safe_margin_px: 507 },
  linkedin_post: { width: 1200, height: 627, aspect: '1.91:1', safe_margin_px: 48 },
  facebook_cover: { width: 820, height: 312, aspect: '2.63:1', safe_margin_px: 40 },
  pinterest_pin: { width: 1000, height: 1500, aspect: '2:3', safe_margin_px: 64 },
  x_header: { width: 1500, height: 500, aspect: '3:1', safe_margin_px: 60 }
};

function parseHex(h) {
  const m = String(h || '').trim().replace(/^#/, '');
  const full = m.length === 3 ? m.split('').map(c => c + c).join('') : m;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
}

function rgbDist(a, b) {
  return Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);
}

function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
      else inQ = !inQ;
    } else if (ch === ',' && !inQ) {
      out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  out.push(cur.trim());
  return out;
}

async function handleTool(tool, args = {}) {
  switch (tool) {
    case 'gtw_canva_status': {
      const { gtw_brand_kits = {} } = await chrome.storage.local.get('gtw_brand_kits');
      return { plugin: PLUGIN_ID, version: PLUGIN_VERSION, skills_count: SKILLS.length, skills: SKILLS, saved_brand_kits: Object.keys(gtw_brand_kits).length };
    }

    case 'gtw_canva_save_brand_kit': {
      const name = typeof args.name === 'string' ? args.name.trim() : '';
      if (!name) throw new Error('brand kit name is required');
      const colors = Array.isArray(args.colors) ? args.colors.map(c => String(c).toUpperCase()) : [];
      const fonts = Array.isArray(args.fonts) ? args.fonts.map(f => String(f).trim()).filter(Boolean) : [];
      const { gtw_brand_kits = {} } = await chrome.storage.local.get('gtw_brand_kits');
      gtw_brand_kits[name] = { name, colors, fonts, updated_at: new Date().toISOString() };
      await chrome.storage.local.set({ gtw_brand_kits });
      return { saved: true, brand_kit: gtw_brand_kits[name] };
    }

    case 'gtw_canva_get_brand_kits': {
      const { gtw_brand_kits = {} } = await chrome.storage.local.get('gtw_brand_kits');
      return { count: Object.keys(gtw_brand_kits).length, brand_kits: gtw_brand_kits };
    }

    case 'gtw_canva_check_brand': {
      let kit = args.brand_kit;
      if (!kit && args.brand_kit_name) {
        const { gtw_brand_kits = {} } = await chrome.storage.local.get('gtw_brand_kits');
        kit = gtw_brand_kits[args.brand_kit_name];
      }
      if (!kit) throw new Error('Provide brand_kit object or saved brand_kit_name');
      const brandColors = (kit.colors || []).map(c => ({ hex: String(c).toUpperCase(), rgb: parseHex(c) })).filter(x => x.rgb);
      const brandFonts = new Set((kit.fonts || []).map(f => String(f).toLowerCase()));
      const offBrandColors = [];
      for (const c of (args.design_colors || [])) {
        const rgb = parseHex(c);
        if (!rgb) continue;
        let best = null;
        let bestD = Infinity;
        for (const bc of brandColors) {
          const d = rgbDist(rgb, bc.rgb);
          if (d < bestD) { bestD = d; best = bc.hex; }
        }
        if (bestD > 18) offBrandColors.push({ color: String(c).toUpperCase(), nearest_brand_color: best, distance: Number(bestD.toFixed(1)) });
      }
      const offBrandFonts = (args.design_fonts || []).filter(f => !brandFonts.has(String(f).toLowerCase()));
      return {
        compliant: offBrandColors.length === 0 && offBrandFonts.length === 0,
        off_brand_colors: offBrandColors,
        off_brand_fonts: offBrandFonts
      };
    }

    case 'gtw_canva_get_resize_specs': {
      const platform = String(args.platform || 'all').toLowerCase();
      if (platform !== 'all' && !RESIZE_SPECS[platform]) {
        throw new Error(`Unknown platform '${platform}'. Valid: ${Object.keys(RESIZE_SPECS).join(', ')}`);
      }
      return platform === 'all' ? { platforms: RESIZE_SPECS } : { platform, ...RESIZE_SPECS[platform] };
    }

    case 'gtw_canva_validate_bulk_csv': {
      const csv = typeof args.csv === 'string' ? args.csv.trim() : '';
      if (!csv) throw new Error('csv string is required');
      const lines = csv.replace(/\r\n/g, '\n').split('\n').filter(l => l.trim());
      if (lines.length < 2) return { valid: false, errors: ['CSV needs at least 1 header row and 1 data row.'] };
      const headers = parseCsvLine(lines[0]);
      const errors = [];
      const warnings = [];
      for (let r = 1; r < lines.length; r++) {
        const cols = parseCsvLine(lines[r]);
        if (cols.length !== headers.length) errors.push(`Row ${r}: expected ${headers.length} columns, got ${cols.length}.`);
        cols.forEach((v, c) => {
          if (!v) warnings.push(`Row ${r} col '${headers[c] || c}' is empty.`);
          if (v.length > 120) warnings.push(`Row ${r} col '${headers[c] || c}' is ${v.length} chars (may overflow template).`);
        });
      }
      return { valid: errors.length === 0, headers, data_rows: lines.length - 1, errors, warnings };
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
