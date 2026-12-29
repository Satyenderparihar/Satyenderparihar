---
name: openreply
description: >
  100% Free Open-Source ManyChat Alternative for Instagram Automation. Use whenever
  the user wants to set up Instagram Comment-to-DM funnels, follow-gates, Story reply
  triggers, link tracking, auto-reply to comments, or deploy and configure the OpenReply
  Next.js dashboard and worker. Integrates with ig-dm, ig-reel, and ig-story.
---

# OpenReply — Open-Source Instagram Comment-to-DM Engine

OpenReply is a self-hosted, 100% free ManyChat alternative running on your own infrastructure.
It automates Instagram Comment-to-DM, Story replies, follow-gates, tracked link redirects, and multi-account management using Meta's official Graph API or Zernio.

## Architecture & Components
1. **Next.js Web App**: Serves the dashboard (`app/`), receives webhooks (`/api/webhooks/instagram`), manages campaigns and tracking links.
2. **Worker Process**: Long-running background worker (`npm run worker` / `worker/dm-worker.ts`) consuming BullMQ queue on Redis and sending DMs respecting Meta's 750/hr rate limit.
3. **Database**: PostgreSQL (Prisma ORM) for accounts, campaigns, DM logs, tracking metrics.
4. **Queue**: Redis (ioredis / BullMQ) for reliable DM dispatch and rate limit throttling.

## Key Capabilities
- **Comment-to-DM**: When a viewer comments a trigger keyword (e.g. `LINK`, `PDF`, `CLASS`) on any Reel or Post, an instant personalized DM is sent.
- **Story Reply Trigger**: DMs triggered when a viewer replies to your Instagram Story.
- **Follow Gate**: Requires the user to follow your account before the link is revealed.
- **Tracked Redirects**: Auto-generates unique tracked link buttons with real-time click and CTR analytics.
- **Official Meta Rate-Limiting**: Strict 750 sends/hour queue buffering to ensure 100% account safety.

## Commands
```bash
# Start local development server
npm run dev

# Generate Prisma client
npm run db:generate

# Start background queue worker
npm run worker
```


---

## 📱 Integrated `antigem_plugins` Instagram Automation, SEO & Safety
- **Reels Video SEO (`instagram-reels-video-seo`)**: High-retention 3-second hook, keyword-rich captions, aur trending audio/hashtag strategy.
- **Meta Safety (`instagram-meta-safety`)**: Rate-limit safe scheduling, zero spammy bulk actions, aur compliant upload rules (`instagram-upload-rules`).
- **9:16 Reel Export Preset**: `1080x1920`, `H.264`, `yuv420p`, `bt709`, `-14 LUFS` audio, aur `160px` top / `300px` bottom safe-zone clearance.
