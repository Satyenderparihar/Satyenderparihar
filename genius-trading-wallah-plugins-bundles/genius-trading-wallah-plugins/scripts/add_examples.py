from pathlib import Path

master = Path(r"D:\Antigravity\genius-trading-wallah-plugins")
count = 0
for sk in master.rglob("SKILL.md"):
    txt = sk.read_text(encoding="utf-8", errors="ignore")
    if "Usage Examples" not in txt:
        name = sk.parent.name.replace("-", " ")
        addition = f'\n\n## Usage Examples (English & Hindi)\n- **English:** "Run {name} for me"\n- **Hindi / Hinglish:** "Mere liye {name} chalao"\n'
        sk.write_text(txt.rstrip() + addition, encoding="utf-8")
        count += 1
print(f"UPDATED_SKILLS: {count}")
