# Mobile Mini-App & Storage QA Gates (Android Toolkit)

## Mini Web App Checklist (`prompt-to-mini-app-builder`)
- **Single-File & Offline:** Inline CSS + vanilla JS only — **zero** CDN links, zero build steps.
- **Mobile-First UX:** Responsive at `360px` width, touch targets `>= 44×44 px`, clean dark/light contrast, no horizontal overflow.
- **No Blocking Popups:** Never use `alert()`, `confirm()`, or `prompt()`; render inline errors/toasts cleanly.
- **Persistence & Safety:** Guard `localStorage` in `try/catch` and escape any user input rendered into DOM (prevent XSS).

## Storage & Sorting Checklist (`disk-space-analyzer`, `download-folder-auto-sorter`)
- **Read-Only Scan First:** Always show largest folders/files or planned move table **before** moving anything.
- **Zero-Deletion Law:** Move/organize into contextual folders; handle filename collisions cleanly (`file (1).ext`) — never overwrite or delete!
- **Cross-Platform:** Works on Termux/Android (`~/storage/downloads`), Windows (`%USERPROFILE%\Downloads`), macOS & Linux.

## Portable CLI
- `python3 scripts/mobile_toolkit.py sort-downloads|disk-report|audit-html|self-test`
