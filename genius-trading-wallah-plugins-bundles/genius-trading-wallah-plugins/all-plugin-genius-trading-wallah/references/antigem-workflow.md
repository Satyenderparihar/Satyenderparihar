# AntiGem Workflow & Quality Guide (Productivity & Writing Utilities)

- **Headroom Token Compression:** Strip repetitive logs/JSON noise **without** dropping error messages, stack traces, file paths, or exact numbers. Verify compressed output preserves facts.
- **Bilingual Email & Application Drafting:** Always output **two clean, separate copy-friendly Markdown blocks** (English + Hindi Devanagari), verify official recipient/subject/reference fields, and clearly mark any placeholders (`[DATE]`, `[ID]`) the user must fill.
- **Brand Voice Builder:** Extract concrete tone markers, sentence length, banned phrases, Hindi/Hinglish/English mix, and 3 golden examples from the user's samples — never generic fluff.
- **Zero-Leak Rule:** Never store passwords, bank numbers, Aadhaar/PAN, or API tokens in reusable templates or repo files.

- **Portable CLI:** `python3 scripts/gtw_utils.py compress-log|analyze-voice|self-test`
