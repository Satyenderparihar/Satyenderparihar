// GTW Skill & Plugin Creator Toolkit — AntiGem MCP Worker (v1.3.0)
// Pure sandbox-safe ES module. Real validators, scaffolders, and semver tools for AntiGem v3 plugins.

const PLUGIN_ID = 'skill-creator-repair-installer-plugin';
const PLUGIN_VERSION = '1.3.0';

const SKILLS = [
  'plu', 'plugin-creator', 'plugin-cross-platform-tester', 'plugin-version-releaser',
  'skill-creator-autometically', 'skill-creator-plugin', 'skill-duplicate-merger',
  'skill-installer', 'skill-plugin-creator-repair-installer', 'skill-repair',
  'skill-to-mcp-converter'
];

const ID_RE = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
const SEMVER_RE = /^(\d+)\.(\d+)\.(\d+)(?:[-+][0-9A-Za-z.+-]+)?$/;
const TOOL_NAME_RE = /^[a-z][a-z0-9_]{1,63}$/;

async function handleTool(tool, args = {}) {
  switch (tool) {
    case 'gtw_dev_status':
      return {
        plugin: PLUGIN_ID,
        version: PLUGIN_VERSION,
        skills_count: SKILLS.length,
        skills: SKILLS,
        antigem_limits: { max_files: 5000, max_file_bytes: 33554432, max_total_bytes: 134217728 }
      };

    case 'gtw_dev_validate_manifest': {
      const m = typeof args.manifest === 'string' ? JSON.parse(args.manifest) : args.manifest;
      if (!m || typeof m !== 'object' || Array.isArray(m)) throw new Error('manifest object or JSON string is required');
      const errors = [];
      const warnings = [];
      if (m.manifest_version !== 3) errors.push('manifest_version must be 3.');
      if (!m.id || !ID_RE.test(m.id)) errors.push('id must match ^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$.');
      if (!m.name) errors.push('name is required.');
      if (!m.version || !SEMVER_RE.test(m.version)) errors.push('version must be valid semver (X.Y.Z).');
      if (!m.description) warnings.push('description is recommended.');
      if (!m.icon && !m.icons) warnings.push('icon or icons is recommended.');
      if (!m.skills && !(Array.isArray(m.mcp_tools) && m.mcp_tools.length)) {
        errors.push('Plugin must declare skills directory and/or non-empty mcp_tools.');
      }
      if (Array.isArray(m.mcp_tools) && m.mcp_tools.length) {
        if (!m.worker && !m.background?.service_worker) errors.push('mcp_tools declared without worker / background.service_worker.');
        const names = new Set();
        m.mcp_tools.forEach((t, i) => {
          if (!t?.name || !TOOL_NAME_RE.test(t.name)) errors.push(`mcp_tools[${i}].name invalid: ${t?.name}`);
          if (names.has(t?.name)) errors.push(`Duplicate mcp_tools name: ${t.name}`);
          names.add(t?.name);
          if (!t?.description) warnings.push(`mcp_tools[${i}] (${t?.name}) missing description.`);
          if (!t?.inputSchema || t.inputSchema.type !== 'object') errors.push(`mcp_tools[${i}] (${t?.name}) inputSchema.type must be 'object'.`);
        });
      }
      return { valid: errors.length === 0, errors, warnings, tools_count: Array.isArray(m.mcp_tools) ? m.mcp_tools.length : 0 };
    }

    case 'gtw_dev_validate_frontmatter': {
      const text = typeof args.content === 'string' ? args.content : '';
      if (!text) throw new Error('content string is required');
      const errors = [];
      const warnings = [];
      if (text.charCodeAt(0) === 0xFEFF) errors.push('Remove UTF-8 BOM (\\uFEFF) at start of file.');
      const clean = text.replace(/^\uFEFF/, '');
      const m = clean.match(/^---\r?\n([\s\S]*?)\r?\n---\s*\r?\n?/);
      if (!m) return { valid: false, errors: ['Missing or unclosed YAML frontmatter (--- ... ---).'], warnings };
      const fm = m[1];
      if (/^---\r?\n[\s\S]*?\r?\n---\s*\r?\n\uFEFF?---\r?\n/.test(clean)) errors.push('Duplicate YAML frontmatter block detected.');
      if (!/^name\s*:\s*\S+/m.test(fm)) errors.push("Missing 'name' field in frontmatter.");
      if (!/^description\s*:\s*\S+/m.test(fm)) errors.push("Missing 'description' field in frontmatter.");
      if (/^description\s*:\s*["']?Skill for /m.test(fm)) errors.push("Generic stub description ('Skill for ...').");
      if (fm.includes('\\\\\\"')) errors.push('Double-escaped quotes (\\\\\\") detected in frontmatter.');
      return { valid: errors.length === 0, errors, warnings };
    }

    case 'gtw_dev_scaffold_manifest': {
      const id = String(args.id || '').trim();
      if (!ID_RE.test(id)) throw new Error('Valid id (letters, digits, -, _) is required');
      const name = String(args.name || id).trim();
      const version = SEMVER_RE.test(String(args.version || '1.0.0')) ? String(args.version || '1.0.0') : '1.0.0';
      const description = String(args.description || `${name} plugin for AntiGem.`).trim();
      const author = String(args.author || 'Genius Trading Wallah (Satyenderparihar)').trim();
      const manifest = {
        manifest_version: 3, id, name, version, description, author,
        icon: 'icon.svg', icons: { '128': 'icon.png' }, skills: 'skills'
      };
      const index_entry = { path: id, id, name, version, description, icon: 'icon.svg' };
      const skill_stub = `---\nname: ${id}\ndescription: ${description}\n---\n\n# ${name}\n\n${description}\n\n## Workflow\n1. Preflight check\n2. Plan & confirm\n3. Execute\n4. Verify output\n`;
      return { manifest, index_entry, starter_skill_path: `${id}/skills/${id}.md`, starter_skill_content: skill_stub };
    }

    case 'gtw_dev_convert_skill_to_tool': {
      const toolName = String(args.name || '').trim();
      if (!TOOL_NAME_RE.test(toolName)) throw new Error('name must be snake_case (lowercase letters, digits, underscores)');
      const description = String(args.description || '').trim();
      if (!description) throw new Error('description is required');
      const params = Array.isArray(args.params) ? args.params : [];
      const properties = {};
      const required = [];
      for (const p of params) {
        if (!p?.name) continue;
        properties[p.name] = { type: p.type || 'string', description: p.description || `${p.name} parameter` };
        if (p.required) required.push(p.name);
      }
      const schema = {
        name: toolName,
        description,
        inputSchema: { type: 'object', properties, ...(required.length ? { required } : {}), additionalProperties: false }
      };
      const handler = `case '${toolName}': {\n  return { ok: true, tool: '${toolName}', received: args };\n}`;
      return { mcp_tool: schema, worker_case_template: handler };
    }

    case 'gtw_dev_bump_semver': {
      const cur = String(args.version || '').trim();
      const match = cur.match(SEMVER_RE);
      if (!match) throw new Error(`Invalid semver: ${cur}`);
      const part = String(args.bump || 'patch').toLowerCase();
      if (!['patch', 'minor', 'major'].includes(part)) throw new Error("bump must be 'patch', 'minor', or 'major'");
      let [maj, min, pat] = [Number(match[1]), Number(match[2]), Number(match[3])];
      if (part === 'major') { maj++; min = 0; pat = 0; }
      else if (part === 'minor') { min++; pat = 0; }
      else pat++;
      const next = `${maj}.${min}.${pat}`;
      return {
        previous: cur,
        bump: part,
        next,
        checklist: [
          `Update manifest.json version to "${next}"`,
          `Prepend ## v${next} entry in CHANGELOG.md`,
          'python3 scripts/sync_versions.py',
          'python3 scripts/build_skills_index.py',
          'python3 scripts/update_readme.py',
          'python3 scripts/validate_plugins.py'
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
