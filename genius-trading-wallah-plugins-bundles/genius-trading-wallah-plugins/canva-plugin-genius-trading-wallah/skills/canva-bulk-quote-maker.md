---
name: "canva-bulk-quote-maker"
description: "Batch-generates branded social media quote posts from a CSV or list of quotes using Canva Brand Templates (autofill-design) or Python Pillow templates. Use whenever the user asks to \"make bulk quote posts\", \"create 50 quote images\", or \"quotes CSV se posts banao\"."
---

# Canva Bulk Quote Maker

Produces consistent, branded quote graphics in bulk from any CSV/list of quotes.

## Execution Workflow
1. Check if the user has a Canva Brand Template (`canva_canva` MCP -> `search-brand-templates`).
2. If yes, map `quote_text` and `author` fields and run `autofill-design` in batches.
3. If no Canva template is provided, generate clean `1080x1080` or `1080x1350` PNGs locally via Python `Pillow` with consistent brand colors and typography.

## Example Prompts
- `"Create 20 branded Instagram quote posts from this CSV"`
- `"इन 10 Hindi motivational quotes के लिए social posts बनाओ"`

## Usage Examples (English & Hindi)
- **English:** "Run canva bulk quote maker for me"
- **Hindi / Hinglish:** "Mere liye canva bulk quote maker chalao"
