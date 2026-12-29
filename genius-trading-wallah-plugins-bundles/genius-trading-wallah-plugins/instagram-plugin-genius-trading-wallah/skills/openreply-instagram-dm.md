---
name: openreply-instagram-dm
description: Configure, deploy, and customize the bundled OpenReply self-hosted Instagram comment-to-DM automation app (Next.js, Prisma, PostgreSQL, Redis, Meta API / Zernio worker).
---

# OpenReply — Instagram Comment-to-DM Automation

The full OpenReply source code is bundled inside `openreply/` in this plugin.

## Key Capabilities
- Watch comments on Instagram posts/reels for keyword triggers (e.g., `LINK`).
- Send automatic private DM replies via the official Meta API (or optional Zernio provider).
- Optionally post public replies under matching comments.
- Self-hosted dashboard, queues, logs, and inbox (`app/`, `components/`, `worker/`, `prisma/`, `docs/`).

## Quick Setup
1. See `openreply/README.md` and `openreply/docs/setup.md`.
2. Copy `openreply/.env.example` to `.env` (never commit `.env` or secrets).
3. Configure PostgreSQL, Redis, Meta app (or Zernio), and run the web app + background worker.
