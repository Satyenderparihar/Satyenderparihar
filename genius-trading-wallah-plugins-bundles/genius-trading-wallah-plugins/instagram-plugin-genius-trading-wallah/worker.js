// GTW Instagram Automation & OpenReply Studio — AntiGem MCP Worker (v1.0.0)
// Pure sandbox-safe ES module for AntiGem WebView runtime.

const PLUGIN_ID = 'instagram-plugin-genius-trading-wallah';
const PLUGIN_VERSION = '1.0.0';
const SKILLS = ['openreply-instagram-dm'];

async function handleTool(tool, args) {
  switch (tool) {
    case 'gtw_instagram_status':
      return {
        plugin: PLUGIN_ID,
        version: PLUGIN_VERSION,
        app: 'openreply (self-hosted Next.js + Prisma + Redis worker)',
        app_path: 'openreply/',
        skills: SKILLS,
        status: 'ready'
      };
    default:
      throw new Error(`Unknown tool: ${tool}`);
  }
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || message.type !== 'mcp_tool_call') return;
  handleTool(message.tool, message.args || {})
    .then(result => sendResponse(result))
    .catch(err => sendResponse({ isError: true, content: [{ type: 'text', text: err?.message || String(err) }] }));
  return true;
});
