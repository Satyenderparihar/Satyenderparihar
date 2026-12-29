#!/usr/bin/env node
// Real AntiGem extension-host style smoke test for ALL 4 GTW worker.js MCP servers (27 tools + error paths).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function loadWorker(pluginDir) {
  const code = fs.readFileSync(path.join(ROOT, pluginDir, 'worker.js'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, pluginDir, 'manifest.json'), 'utf8'));
  const store = {};
  let listener = null;

  const sandbox = {
    console,
    Date,
    Math,
    JSON,
    Number,
    String,
    Array,
    Object,
    Set,
    RegExp,
    Error,
    Promise,
    chrome: {
      storage: {
        local: {
          async get(key) {
            if (typeof key === 'string') return { [key]: store[key] };
            return { ...store };
          },
          async set(obj) {
            Object.assign(store, obj);
          }
        }
      },
      runtime: {
        onMessage: {
          addListener(fn) { listener = fn; }
        }
      }
    }
  };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: `${pluginDir}/worker.js` });
  assert.equal(typeof listener, 'function', `${pluginDir}: must register chrome.runtime.onMessage listener`);

  function call(tool, args = {}) {
    return new Promise((resolve) => {
      const ret = listener({ type: 'mcp_tool_call', tool, args }, { id: manifest.id }, resolve);
      assert.equal(ret, true, `${pluginDir}/${tool}: listener must return true for async reply`);
    });
  }
  return { manifest, call, store };
}

let totalCalls = 0;
function check(label, cond) {
  assert.ok(cond, label);
  totalCalls++;
}

// 1. Test video-making-plugin-genius-trading-wallah (8 tools)
{
  const { manifest, call } = loadWorker('video-making-plugin-genius-trading-wallah');
  assert.equal(manifest.mcp_tools.length, 8);

  const st = await call('gtw_vm_status');
  check('vm status version', st.version === manifest.version && st.fonts_count === 32 && st.sfx_count === 28 && st.bgm_count === 8);

  const hiFonts = await call('gtw_vm_list_fonts', { language: 'hindi' });
  check('vm hindi fonts include static bold', hiFonts.fonts.some(f => f.path.endsWith('NotoSansDevanagari-Bold.ttf')));

  const audioWhoosh = await call('gtw_vm_list_audio', { type: 'sfx', category: 'whoosh' });
  check('vm audio whoosh filter', audioWhoosh.sfx_count >= 5 && audioWhoosh.bgm_count === 0);

  const plan = await call('gtw_vm_plan_video', { topic: 'UPI history', style: 'money-explainer-reels', aspect: '9:16', language: 'hinglish', duration_sec: 60 });
  check('vm plan video', plan.resolution === '1080x1920' && plan.recommended_sfx_cues.length === 4);

  const acmd = await call('gtw_vm_build_audio_cmd', { vo_path: 'vo.wav', bgm_path: 'assets/audio/music/tech_and_corporate/tech_modern.mp3' });
  check('vm audio cmd loudnorm+sidechain', acmd.commands.some(c => c.includes('sidechaincompress') && c.includes('loudnorm=I=-14')));

  const ass = await call('gtw_vm_build_ass_captions', { aspect: '9:16', segments: [{ start: 0, end: 2.5, text: 'भारत में UPI' }, { start: 2.5, end: 5.0, text: 'कैसे बना?' }] });
  check('vm ass captions valid', ass.ass_content.includes('PlayResY: 1920') && ass.ass_content.includes('420') && ass.lines_count === 2);

  await call('gtw_vm_save_preset', { name: 'hindi_reel', preset: { voice: 'hi-IN-MadhurNeural', lufs: -14 } });
  const presets = await call('gtw_vm_get_presets');
  check('vm storage preset roundtrip', presets.count === 1 && presets.presets.hindi_reel.lufs === -14);

  const errRes = await call('gtw_vm_plan_video', {});
  check('vm rejects missing topic', errRes.isError === true);
}

// 2. Test video-editors-plugin-genius-trading-wallah (6 tools)
{
  const { manifest, call } = loadWorker('video-editors-plugin-genius-trading-wallah');
  assert.equal(manifest.mcp_tools.length, 6);

  const st = await call('gtw_ve_status');
  check('ve status', st.skills_count === 9 && st.audio.sfx_count === 28 && st.audio.bgm_count === 8);

  const aud = await call('gtw_ve_list_audio');
  check('ve list audio', aud.bgm_beds.length === 8);

  const jcDetect = await call('gtw_ve_build_jumpcut_cmd', { input_path: 'raw.mp4', mode: 'shorts' });
  check('ve jumpcut detect step', jcDetect.step === 'detect_first' && jcDetect.command.includes('silencedetect'));

  const jcCut = await call('gtw_ve_build_jumpcut_cmd', { input_path: 'raw.mp4', mode: 'shorts', segments: [{ start: 0.5, end: 3.0 }, { start: 4.0, end: 7.5 }] });
  check('ve jumpcut concat single filter_complex', jcCut.command.includes('concat=n=2:v=1:a=1'));

  const comp = await call('gtw_ve_build_compress_cmd', { input_path: 'big.mp4', preset: 'whatsapp', target_mb: 15, duration_sec: 60 });
  check('ve compress bitrate calc', comp.rate_calculation.video_kbps > 1000 && comp.command.includes('faststart'));

  const mst = await call('gtw_ve_build_master_cmd', { vo_path: 'vo.wav', bgm_path: 'bgm.mp3', mode: 'documentary' });
  check('ve master cmd', mst.commands.some(c => c.includes('loudnorm=I=-14:TP=-1:LRA=11')));

  const qa = await call('gtw_ve_build_qa_cmd', { video_path: 'final.mp4' });
  check('ve qa commands', qa.commands.length === 3 && qa.commands[2].includes('tile=3x3'));
}

// 3. Test youtube-plugin-genius-trading-wallah (7 tools)
{
  const { manifest, call } = loadWorker('youtube-plugin-genius-trading-wallah');
  assert.equal(manifest.mcp_tools.length, 7);

  const st = await call('gtw_yt_status');
  check('yt status', st.skills_count === 25);

  const chOk = await call('gtw_yt_validate_chapters', { chapters: [{ time: '00:00', title: 'Hook' }, { time: '00:25', title: 'Problem' }, { time: '01:10', title: 'Fix' }], video_duration_sec: 120 });
  check('yt valid chapters', chOk.valid === true && chOk.formatted.startsWith('00:00 Hook'));

  const chBad = await call('gtw_yt_validate_chapters', { chapters: [{ time: '00:05', title: 'Late' }, { time: '00:10', title: 'TooClose' }, { time: '00:30', title: 'End' }] });
  check('yt catches invalid chapters', chBad.valid === false && chBad.errors.length >= 2);

  const tl = await call('gtw_yt_lint_title', { title: 'Stop Making This Secret Mistake in 2026!', thumbnail_text: 'BIG TRAP' });
  check('yt lint title score', tl.score >= 80 && tl.duplicate_with_thumbnail.length === 0);

  const idea = await call('gtw_yt_score_idea', { topic: 'AI video', demand: 2, hook: 2, emotion: 2, visual: 2, gap: 1 });
  check('yt score idea verdict', idea.total_score === 9 && idea.verdict === 'Produce Now');

  const outl = await call('gtw_yt_calc_outliers', { videos: [{ title: 'A', views: 1000 }, { title: 'B', views: 1200 }, { title: 'C', views: 1000 }, { title: 'HIT', views: 5000 }] });
  check('yt outlier math', outl.median_views === 1100 && outl.ranked[0].title === 'HIT' && outl.ranked[0].is_breakout === true);

  const hk = await call('gtw_yt_score_hook', { hook: 'Hello guys welcome back to my channel' });
  check('yt fluff detector', hk.fluff_detected.length > 0 && hk.score < 60);

  const seo = await call('gtw_yt_build_seo_package', { title: 'UPI Explained', keywords: ['upi', 'finance'], save: true });
  const st2 = await call('gtw_yt_status');
  check('yt seo package saved', seo.hashtags.includes('#upi') && st2.saved_seo_packages === 1);
}

// 4. Test skill-creator-repair-installer-plugin (6 tools)
{
  const { manifest, call } = loadWorker('skill-creator-repair-installer-plugin');
  assert.equal(manifest.mcp_tools.length, 6);

  const st = await call('gtw_dev_status');
  check('dev status limits', st.antigem_limits.max_files === 5000 && st.skills_count === 11);

  const vmOk = await call('gtw_dev_validate_manifest', { manifest: JSON.parse(fs.readFileSync(path.join(ROOT, 'video-making-plugin-genius-trading-wallah/manifest.json'), 'utf8')) });
  check('dev validates real video-making manifest', vmOk.valid === true && vmOk.tools_count === 8);

  const vmBad = await call('gtw_dev_validate_manifest', { manifest: { name: 'Bad' } });
  check('dev rejects invalid manifest', vmBad.valid === false && vmBad.errors.length >= 3);

  const fmOk = await call('gtw_dev_validate_frontmatter', { content: '---\nname: demo\ndescription: Real description\n---\n\n# Demo\n' });
  const fmBad = await call('gtw_dev_validate_frontmatter', { content: '\uFEFF---\nname: demo\ndescription: Skill for demo.\n---\n' });
  check('dev frontmatter validator', fmOk.valid === true && fmBad.valid === false && fmBad.errors.length >= 2);

  const sc = await call('gtw_dev_scaffold_manifest', { id: 'my-demo-plugin', name: 'My Demo', version: '1.0.0' });
  check('dev scaffolder', sc.manifest.manifest_version === 3 && sc.starter_skill_path === 'my-demo-plugin/skills/my-demo-plugin.md');

  const conv = await call('gtw_dev_convert_skill_to_tool', { name: 'demo_run', description: 'Run demo', params: [{ name: 'input', type: 'string', required: true }] });
  check('dev skill-to-mcp converter', conv.mcp_tool.inputSchema.required[0] === 'input');

  const bump = await call('gtw_dev_bump_semver', { version: '1.8.0', bump: 'minor' });
  check('dev bump semver', bump.next === '1.9.0');
}

// 5. Test all-plugin-genius-trading-wallah (6 tools)
{
  const { manifest, call } = loadWorker('all-plugin-genius-trading-wallah');
  assert.equal(manifest.mcp_tools.length, 6);

  const comp = await call('gtw_all_compress_text', { text: 'INFO ping\nINFO ping\nINFO ping\nERROR: failed at /app/main.py:12\nINFO ping\n' });
  check('all compress preserves error & collapses repeats', comp.compressed.includes('ERROR: failed') && comp.compressed.includes('[×3]') && comp.after_chars < comp.before_chars);

  const em = await call('gtw_all_draft_bilingual_email', { topic: 'ATM Debit Refund', category: 'bank', key_points: ['Txn ID 12345'] });
  check('all bilingual email blocks', em.english_block.includes('Subject: ATM Debit Refund') && em.hindi_block.includes('विषय: ATM Debit Refund'));

  const vp = await call('gtw_all_analyze_voice', { samples: ['क्या आप जानते हैं? यह बहुत सरल है!'] });
  check('all voice analyzer detects Devanagari', vp.hindi_script_pct > 90 && vp.word_count >= 5);

  await call('gtw_all_save_voice_profile', { name: 'gtw_main', profile: { cadence: vp.cadence } });
  const list = await call('gtw_all_get_voice_profiles');
  const st = await call('gtw_all_status');
  check('all voice profile storage roundtrip', list.count === 1 && st.saved_voice_profiles === 1);
}

// 6. Test android-plugin-genius-trading-wallah (5 tools)
{
  const { manifest, call } = loadWorker('android-plugin-genius-trading-wallah');
  assert.equal(manifest.mcp_tools.length, 5);

  const st = await call('gtw_and_status');
  check('and status', st.skills_count === 3 && st.offline_first === true);

  const app = await call('gtw_and_scaffold_mini_app', { title: 'SIP Calc' });
  const qaOk = await call('gtw_and_validate_mini_app', { html: app.html });
  check('and scaffold passes own offline QA', qaOk.valid === true && qaOk.score === 100);

  const qaBad = await call('gtw_and_validate_mini_app', { html: '<script src="https://cdn.example.com/a.js"></script><script>alert(1)</script>' });
  check('and validator flags CDN & alert', qaBad.valid === false && qaBad.issues.length >= 2);

  const dl = await call('gtw_and_classify_downloads', { files: ['demo.mp4', 'demo.mp4', 'app.apk', 'notes.pdf'] });
  check('and download classifier collision-safe', dl.total_files === 4 && dl.moves[1].target.includes('(1).mp4') && dl.moves[2].target.startsWith('📱 APKs/'));

  const dr = await call('gtw_and_format_disk_report', { items: [{ path: '/a', bytes: 1000 }, { path: '/b', bytes: 3000 }] });
  check('and disk report sorts largest first', dr.top_items[0].path === '/b' && dr.top_items[0].pct === 75);
}

// 7. Test pc-plugin-genius-trading-wallah (5 tools)
{
  const { manifest, call } = loadWorker('pc-plugin-genius-trading-wallah');
  assert.equal(manifest.mcp_tools.length, 5);

  const st = await call('gtw_pc_status');
  check('pc status', st.skills_count === 5);

  const badP = await call('gtw_pc_check_safe_path', { path: 'C:\\Windows\\System32' });
  const goodP = await call('gtw_pc_check_safe_path', { path: 'D:\\Antigravity\\Downloads' });
  check('pc path guard blocks System32', badP.safe === false && goodP.safe === true);

  const dup = await call('gtw_pc_plan_duplicates', {
    files: [
      { path: 'a.mp4', size: 1024, partial_hash: 'p1', full_hash: 'f1' },
      { path: 'b.mp4', size: 1024, partial_hash: 'p1', full_hash: 'f1' },
      { path: 'c.mp4', size: 2048 }
    ]
  });
  check('pc 3-stage duplicate planner', dup.stage_summary.exact_duplicate_groups === 1 && dup.reclaimable_bytes === 1024);

  const cmd = await call('gtw_pc_build_cleanup_cmd', { os: 'windows', target_path: 'D:\\Antigravity\\Temp' });
  check('pc cleanup dry-run cmd', cmd.mode === 'dry_run_preview' && cmd.updater_cmd.includes('winget'));

  const stats = await call('gtw_pc_calc_storage_stats', { categories: [{ name: 'temp', bytes: 100 }, { name: 'dupes', bytes: 300 }] });
  check('pc storage stats math', stats.total_reclaimable_bytes === 400 && stats.breakdown[0].name === 'dupes');
}

// 8. Test canva-plugin-genius-trading-wallah (6 tools)
{
  const { manifest, call } = loadWorker('canva-plugin-genius-trading-wallah');
  assert.equal(manifest.mcp_tools.length, 6);

  await call('gtw_canva_save_brand_kit', { name: 'GTW', colors: ['#0F172A', '#10B981'], fonts: ['Montserrat'] });
  const kits = await call('gtw_canva_get_brand_kits');
  const st = await call('gtw_canva_status');
  check('canva brand kit storage', kits.count === 1 && st.saved_brand_kits === 1);

  const bc = await call('gtw_canva_check_brand', { brand_kit_name: 'GTW', design_colors: ['#0F172A', '#FF0000'], design_fonts: ['Montserrat', 'Comic Sans'] });
  check('canva brand checker catches off-brand', bc.compliant === false && bc.off_brand_colors.length === 1 && bc.off_brand_fonts[0] === 'Comic Sans');

  const rs = await call('gtw_canva_get_resize_specs', { platform: 'youtube_thumbnail' });
  check('canva resize specs', rs.width === 1280 && rs.height === 720);

  const csvOk = await call('gtw_canva_validate_bulk_csv', { csv: 'quote,author\n"Stay hungry",Steve\n"Build fast",GTW' });
  const csvBad = await call('gtw_canva_validate_bulk_csv', { csv: 'quote,author\nOnlyOneCol' });
  check('canva csv validator', csvOk.valid === true && csvOk.data_rows === 2 && csvBad.valid === false);
}

// 9. Test image-making-plugin-genius-trading-wallah (5 tools)
{
  const { manifest, call } = loadWorker('image-making-plugin-genius-trading-wallah');
  assert.equal(manifest.mcp_tools.length, 5);

  const st = await call('gtw_img_status');
  check('img status', st.skills_count === 5);

  const cs = await call('gtw_img_get_canvas_specs', { format: 'ebook_cover' });
  check('img canvas specs', cs.width === 1600 && cs.height === 2560);

  const ctHigh = await call('gtw_img_check_contrast', { foreground: '#FFFFFF', background: '#0F172A' });
  const ctLow = await call('gtw_img_check_contrast', { foreground: '#777777', background: '#888888' });
  check('img WCAG contrast calculator', ctHigh.aaa_normal_text === true && ctLow.aa_normal_text === false);

  const pr = await call('gtw_img_build_poster_prompt', { subject: 'Dramatic gold coin exploding', format: 'youtube_thumbnail', headline_text: 'BIG CRASH' });
  check('img poster prompt builder', pr.width === 1280 && pr.prompt.includes('BIG CRASH'));

  const lc = await call('gtw_img_lint_thumbnail_copy', { text: 'बड़ा सच!' });
  check('img thumbnail copy linter flags Devanagari', lc.mobile_ready === true && lc.has_devanagari === true);
}

// 10. Verify every audio path in catalog.json exists on disk!
for (const plugin of ['video-making-plugin-genius-trading-wallah', 'video-editors-plugin-genius-trading-wallah']) {
  const cat = JSON.parse(fs.readFileSync(path.join(ROOT, plugin, 'assets/audio/catalog.json'), 'utf8'));
  for (const item of [...cat.sfx, ...cat.bgm]) {
    const full = path.join(ROOT, plugin, item.path);
    assert.ok(fs.existsSync(full), `Missing audio asset: ${plugin}/${item.path}`);
  }
  totalCalls++;
}

console.log(`PASS: All 9 worker.js servers, 54 live MCP tools, error paths, storage roundtrips, and 72 audio assets passed (${totalCalls} assertions)!`);
