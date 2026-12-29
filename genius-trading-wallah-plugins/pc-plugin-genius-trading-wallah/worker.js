// GTW PC Optimizer & Duplicate Finder — AntiGem MCP Worker (v1.4.0)
// Pure sandbox-safe ES module for AntiGem WebView runtime. Enforces dry-run & zero-deletion safety.

const PLUGIN_ID = 'pc-plugin-genius-trading-wallah';
const PLUGIN_VERSION = '1.5.0';
const SKILLS = ['duplicate-file-finder-any-device', 'pc-disk-cleaner', 'pc-optimizer-master', 'pc-ram-booster', 'pc-system-updater'];

const BLOCKED_PATTERNS = [
  /^[a-z]:\\?$/i,
  /^\/$/,
  /^c:\\windows(\\|$)/i,
  /^c:\\program files/i,
  /^\/(?:bin|sbin|usr|etc|boot|proc|sys|dev|system|library)(\/|$)/i,
  /(?:^|[\\/])\.git(?:[\\/]|$)/i
];

function fmtBytes(b) {
  const n = Math.max(0, Number(b) || 0);
  if (n >= 1073741824) return `${(n / 1073741824).toFixed(2)} GB`;
  if (n >= 1048576) return `${(n / 1048576).toFixed(2)} MB`;
  if (n >= 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${n} B`;
}

function isPathSafe(p) {
  const s = String(p || '').trim();
  if (!s) return { safe: false, reason: 'Empty path.' };
  if (s.includes('..')) return { safe: false, reason: 'Path traversal (..) is not allowed.' };
  for (const re of BLOCKED_PATTERNS) {
    if (re.test(s)) return { safe: false, reason: `Protected system/repo path matched: ${re.source}` };
  }
  return { safe: true, reason: 'Safe user-level path (always run dry-run preview first).' };
}

async function handleTool(tool, args = {}) {
  switch (tool) {
    case 'gtw_pc_status':
      return { plugin: PLUGIN_ID, version: PLUGIN_VERSION, skills_count: SKILLS.length, skills: SKILLS, safety_mode: 'dry-run + reversible quarantine' };

    case 'gtw_pc_check_safe_path':
      return { path: String(args.path || ''), ...isPathSafe(args.path) };

    case 'gtw_pc_plan_duplicates': {
      const files = Array.isArray(args.files) ? args.files : [];
      if (!files.length) throw new Error('files array [{path, size, partial_hash?, full_hash?}] is required');
      const bySize = {};
      for (const f of files) {
        const size = Number(f?.size);
        if (!f?.path || !Number.isFinite(size) || size < 0) throw new Error('Each file requires valid path and non-negative size');
        (bySize[size] ||= []).push(f);
      }
      const exactGroups = [];
      const needPartial = [];
      const needFull = [];
      let reclaimable = 0;

      for (const [sizeStr, grp] of Object.entries(bySize)) {
        if (grp.length < 2) continue;
        const size = Number(sizeStr);
        if (grp.some(f => !f.partial_hash)) {
          needPartial.push({ size, count: grp.length, paths: grp.map(x => x.path) });
          continue;
        }
        const byPart = {};
        for (const f of grp) (byPart[f.partial_hash] ||= []).push(f);
        for (const pgrp of Object.values(byPart)) {
          if (pgrp.length < 2) continue;
          if (pgrp.some(f => !f.full_hash)) {
            needFull.push({ size, count: pgrp.length, paths: pgrp.map(x => x.path) });
            continue;
          }
          const byFull = {};
          for (const f of pgrp) (byFull[f.full_hash] ||= []).push(f);
          for (const [hash, fgrp] of Object.entries(byFull)) {
            if (fgrp.length < 2) continue;
            const keep = fgrp[0].path;
            const dupes = fgrp.slice(1).map(x => x.path);
            reclaimable += size * dupes.length;
            exactGroups.push({ hash, size, keep, move_to_quarantine: dupes });
          }
        }
      }
      return {
        stage_summary: { total_scanned: files.length, exact_duplicate_groups: exactGroups.length, need_partial_hash: needPartial.length, need_full_hash: needFull.length },
        reclaimable_bytes: reclaimable,
        reclaimable_human: fmtBytes(reclaimable),
        exact_groups: exactGroups,
        need_partial_hash: needPartial,
        need_full_hash: needFull
      };
    }

    case 'gtw_pc_build_cleanup_cmd': {
      const os = String(args.os || 'windows').toLowerCase();
      const target = String(args.target_path || (os === 'windows' ? '$env:TEMP' : '/tmp')).trim();
      const check = target === '$env:TEMP' || target === '/tmp' ? { safe: true } : isPathSafe(target);
      if (!check.safe) throw new Error(check.reason);
      if (os === 'windows') {
        return {
          os: 'windows',
          mode: 'dry_run_preview',
          preview_cmd: `Get-ChildItem -Path "${target}" -Recurse -File -ErrorAction SilentlyContinue | Sort-Object Length -Descending | Select-Object -First 25 FullName, @{N='MB';E={[math]::Round($_.Length/1MB,2)}}`,
          updater_cmd: 'winget upgrade --all --include-unknown'
        };
      }
      return {
        os: os === 'macos' ? 'macos' : 'linux',
        mode: 'dry_run_preview',
        preview_cmd: `du -ah "${target}" 2>/dev/null | sort -hr | head -n 25`,
        updater_cmd: os === 'macos' ? 'brew update && brew outdated' : 'sudo apt-get update && apt list --upgradable'
      };
    }

    case 'gtw_pc_calc_storage_stats': {
      const cats = Array.isArray(args.categories) ? args.categories : [];
      if (!cats.length) throw new Error('categories array [{name, bytes}] is required');
      const total = cats.reduce((a, c) => a + Math.max(0, Number(c?.bytes) || 0), 0);
      const breakdown = cats.map(c => {
        const b = Math.max(0, Number(c?.bytes) || 0);
        return { name: String(c.name || 'other'), bytes: b, human: fmtBytes(b), pct: total > 0 ? Number(((b / total) * 100).toFixed(1)) : 0 };
      }).sort((a, b) => b.bytes - a.bytes);
      return { total_reclaimable_bytes: total, total_reclaimable_human: fmtBytes(total), breakdown };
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
