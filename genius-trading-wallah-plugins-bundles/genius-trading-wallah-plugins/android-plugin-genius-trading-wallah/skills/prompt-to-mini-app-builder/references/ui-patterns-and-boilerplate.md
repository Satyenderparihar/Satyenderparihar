# Single-File Mini-App UI Patterns & Boilerplate

## 1. CSS Theme Variables (Dark / Light Mode)
```css
:root {
  --bg: #0f172a;
  --surface: #1e293b;
  --text: #f8fafc;
  --muted: #94a3b8;
  --accent: #38bdf8;
  --danger: #f43f5e;
  --radius: 12px;
}
[data-theme="light"] {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --muted: #64748b;
  --accent: #0284c7;
}
```

## 2. Mobile-First Touch Rules
- Minimum button/input height: `44px`.
- Use `clamp()` for responsive headings and `max-width: 720px; margin: 0 auto;` for clean centering.
- Never use `alert()`, `confirm()`, or `prompt()` — render inline status banners instead.

## 3. Safe `localStorage` Helper
```js
const STORE_KEY = "mini_app_state_v1";
const loadState = (fallback) => {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const saveState = (state) => {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {}
};
```
