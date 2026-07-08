# Progress Tracker — StreamCM

This document tracks the features, tasks, and rollout phases of StreamCM. It acts as the shared source of truth for all developers and AI agents.

---

## Rollout Overview

| Phase | Description | Status |
|---|---|---|
| **Phase 1 (MVP)** | Auth, Catalog, Playback, Creator Studio, Moderation, Recommendations | **Mostly Implemented** |
| **Phase 2** | HLS Transcoding, Notifications, Analytics Dashboard | *Pending* |
| **Phase 3** | Billing and Subscription Expansion | *Pending* |
| **Phase 4** | DRM, Regional Expansion | *Pending* |

---

## Detailed Task Breakdown

### Phase 1: MVP

- [x] **Infrastructure Setup**
  - [x] Initialize monorepo root config (`README.md`, `.gitignore`, `docker-compose.yml`)
  - [x] Setup `server/` workspace with modular TypeScript routes and services
  - [x] Setup `client/` workspace with Vite, Tailwind, and feature-based UI structure
- [x] **Authentication (`auth`)**
  - [x] Local register/login flow with client and server wiring
  - [x] Frontend auth panel and routed login experience
- [x] **Content Catalog (`catalog`)**
  - [x] Catalog list and detail API
  - [x] Home page UI displaying catalog cards
  - [x] Search functionality in the catalog experience
- [x] **Creator Studio (`creator-studio`)**
  - [x] Upload session API and creator workspace UI
  - [x] Upload-related route/controller/service modules
- [x] **Video Playback (`player`)**
  - [x] Watch-style experience with quality selection and resume prompt
  - [x] Playback progress persistence hooks
- [x] **Moderation and Recommendations**
  - [x] Moderation queue API and UI
  - [x] Recommendations API and feed experience
- [ ] **Billing (`billing`)**
  - [ ] Subscription and transaction flow scaffolding
  - [ ] Payment integration remains out of scope for this local MVP

---

## Open Questions

- Whether to continue toward a production-grade version with real DB persistence, media processing, and full auth.
- Whether to connect the repository to a remote GitHub origin.

---

## Deviations / Bug Fixes (flagged)

- **`server/worker/index.ts` added as a placeholder.** `docker-compose.yml` runs `npm --prefix server run worker`, but no such script/file existed, so the `worker` container failed immediately on start. Added a minimal stub (logs + idles) matching the `worker/` path already planned in `docs/file-structure.md`. This is NOT the real transcode/notification worker — that's still Phase 2 work. Replace when BullMQ + FFmpeg integration begins.
- **`@types/express` pinned from `^5.0.0` to `^4.17.21`.** The installed runtime is `express@4.x`, but the v5 type definitions were resolved, causing 5 `tsc` build errors (`req.params`/`req.query` typed as `string | string[]`). Pinned types to match the actual installed major version.
- **Removed unused root dependencies `openai` and `dotenv`.** Neither was imported anywhere in `client/` or `server/`.

