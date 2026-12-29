// GTW · Token Saver, GSD Workflow & Security Reliability — AntiGem MCP Worker (v1.2.0)
// Pure sandbox-safe ES module for AntiGem WebView runtime.

const PLUGIN_ID = 'token-saved-plugin-genius-trading-wallah';
const PLUGIN_VERSION = '1.2.0';
const SKILLS = ["headroom-token-saver", "get-shit-done-workflow", "accidental-data-loss-prevention", "gravitas", "gravitas-highstakes", "gravitas-python", "gravitas-typescript", "managing-python-dependencies", "reverse-engineer-anything", "review-agent", "security-best-practices", "security-threat-model"];

async function handleTool(tool, args) {
  switch (tool) {
    case 'gtw_token_saved_status':
      return {
        plugin: PLUGIN_ID,
        name: "GTW \u00b7 Token Saver, GSD Workflow & Security Reliability",
        version: PLUGIN_VERSION,
        sources: {
          headroom: 'headroom/',
          get_shit_done: 'get-shit-done/',
          gravitas_security_skills: 'gravitas-security-skills/'
        },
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
