---
name: "skill-to-mcp-converter"
description: "Convert any SKILL.md workflow into a runnable Python or Node.js MCP server template (and AntiGem manifest.json mcp_tools declaration) with typed JSON schemas and safe error handling."
---

# Skill-to-MCP Server Converter

Turn repeatable Markdown skill workflows into structured, callable MCP tools compatible with AntiGem, Claude Code, and Antigravity.

## Conversion Workflow
1. **Extract Deterministic Operations:** Separate repeatable actions (inputs/outputs, CLI wrappers, validators, API queries) from pure prose guidance.
2. **Design Clean Tool Schemas:** Define concise `snake_case` tool names, clear descriptions, and strict JSON Schema (`inputSchema` with `type`, `properties`, `required`, `additionalProperties: false`).
3. **Pick Runtime:**
   - **AntiGem WebView Extension MCP:** Add `mcp_tools` + `worker.js` message listener (`chrome.runtime.onMessage` handling `message.type === 'mcp_tool_call'`) in `manifest.json`.
   - **Local Stdio / HTTP MCP Server:** FastMCP (Python) or `@modelcontextprotocol/sdk` (Node.js) listening on `127.0.0.1` only.
4. **Security Rules:** Validate all paths/args, never execute unsanitized shell strings, never hardcode API keys (read from `~/.gtw/credentials.json` or env), and return structured `{isError: true, content: [...]}` errors.
5. **Verify:** Smoke-test `tools/list`, one valid tool call, and one invalid-input error path.
