---
name: "prompt-to-mini-app-builder"
description: "Builds offline-first, single-file HTML/CSS/JS mini web apps and interactive tools from a 1-line idea. Use when creating calculators, trackers, converters, dashboards, or quick UI tools."
---

# Prompt-to-Mini-App Builder (Single-File Offline-First)

**Domain:** `design` / `frontend`  
**Output Format:** Self-contained `.html` file (inline CSS + vanilla JS, zero external CDN dependencies)

---

## 1. Trigger & Scope
- Activate when the user asks to build a calculator, tracker, converter, timer, dashboard, or quick interactive web tool from a short idea.
- Do NOT activate for multi-service backend APIs or native mobile apps requiring compilation.

---

## 2. Non-Negotiable Architecture Rules

1. **100% Single-File & Offline-First**:
   - All HTML, CSS, and JavaScript MUST live in one `.html` file.
   - Zero external CDNs, zero Google Fonts links, zero external icon libraries (use clean inline SVGs or Unicode emojis).
2. **Mobile-First & Responsive**:
   - Clean viewport meta tag, touch-friendly buttons (`min-height: 44px`), and responsive grid/flex layout that works on both Android mobile and desktop browsers.
3. **Theme & Visual Polish**:
   - Modern dark/light mode toggle (defaulting to a clean, high-contrast dark or neutral theme with CSS variables).
   - Smooth micro-transitions, clear typography, and zero horizontal overflow.
4. **Local Persistence**:
   - Save user state/history in `localStorage` automatically so data survives page reloads.
   - Include a safe **Reset / Clear** button with inline confirmation (never use `alert()`, `confirm()`, or `prompt()`).
5. **Inline Validation & Feedback**:
   - Render all errors, warnings, and success states inline in the UI.

---

## 3. Build Workflow

1. **Understand**: Identify inputs, calculations/logic, outputs, and persistence needs from the 1-line prompt.
2. **Design**: Define CSS variables, responsive layout, and keyboard/touch accessibility.
3. **Implement**: Write the complete `.html` file cleanly in `D:\Antigravity\<project-name>\index.html` (Windows) or `~/Antigravity/<project-name>/index.html` (macOS/Termux).
4. **Verify**: Check for syntax errors, missing IDs, or broken event listeners, and provide a clickable `file:///` link to open it immediately.

---

## 4. Quality & Safety Rules
- Never use `eval()` or unsafe `innerHTML` with unsanitized user input.
- Never fabricate test results; verify the generated HTML structure before delivery.
- Verify output against `tests/eval_triggers.json`.

---

## Bundled Detail Files (`prompt-to-mini-app-builder/`)

Use `get_skill_file` (or read relative to this skill folder) when a task needs these resources:

- `references/ui-patterns-and-boilerplate.md`
- `tests/eval_triggers.json`
