# Workflows — StreamCM

Defines how day-to-day development happens in this repo, including how to direct opencode, GitHub Copilot, and Codex consistently so their output doesn't diverge from each other.

---

## 1. Working With Multiple AI Agents in One Repo

Since opencode, Copilot, and Codex will all touch this codebase, the risk is style drift — each agent defaulting to slightly different patterns. To prevent that:

1. **Every agent session starts by referencing the docs, not by re-deriving conventions.** Point the agent at `project-overview.md`, `architecture.md`, `file-structure.md`, and `code-standards.md` explicitly in the prompt/context before asking for a feature.
2. **One feature, one agent, one branch.** Don't have two agents editing the same module in parallel branches — merge conflicts in generated code are harder to reason about than in hand-written code.
3. **Agents update `progress-tracker.md`** when they complete a task — treat it as the shared source of truth for "what's done," since agents don't share memory with each other.
4. **Never let an agent invent a new folder pattern.** If `file-structure.md` doesn't cover where something goes, stop and decide manually, then update the doc — don't let three agents each guess differently.
5. **Review generated code against `code-standards.md` before merging**, especially for: thin controllers, no hardcoded colors, no business logic in routes/components, typed error handling.

---

## 2. Branching Strategy

- `main` — always deployable.
- `dev` — integration branch, features merge here first.
- `feat/<short-description>` — new features.
- `fix/<short-description>` — bug fixes.
- `chore/<short-description>` — tooling, config, non-feature work.

Flow: `feat/x` → PR into `dev` → tested → `dev` → PR into `main` for release.

---

## 3. Local Development Setup

```bash
# clone and install
git clone <repo-url> streamcm && cd streamcm

# backend
cd server
cp .env.example .env
npm install
npx prisma migrate dev
npm run dev              # starts Express API

# in a separate terminal — worker process
npm run worker           # starts BullMQ transcoding/notification worker

# frontend
cd ../client
npm install
npm run dev               # starts Vite dev server

# infra (postgres + redis) via docker-compose from repo root
docker-compose up -d postgres redis
```

---

## 4. Task Workflow (how a feature gets built)

1. **Define the task** in `progress-tracker.md` under the relevant phase, with a one-line scope.
2. **Confirm architecture fit** — does it match an existing module in `architecture.md`/`file-structure.md`, or does it need a new one? If new, add the folder convention to `file-structure.md` first.
3. **Backend first** (if applicable): routes → validators → controller → service → Prisma model/migration → view/serializer → tests.
4. **Frontend**: API endpoint wrapper → TanStack Query hook → feature components → wire into page/route.
5. **Manual/agent review** against `code-standards.md` and `ui-context.md`.
6. **Update `progress-tracker.md`** — move item from "In Progress" to "Done," note any follow-ups.
7. **PR + merge** following commit conventions in `code-standards.md` §5.

---

## 5. Environment & Secrets

- All secrets in `.env` (never committed) — `.env.example` kept up to date with every new required variable.
- Required backend env vars (grows as build progresses): `DATABASE_URL`, `REDIS_URL`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `S3_BUCKET`, `S3_ACCESS_KEY`, `S3_SECRET_KEY`, `FLUTTERWAVE_SECRET_KEY`, `SMS_GATEWAY_KEY`.

---

## 6. CI (`.github/workflows/ci.yml`) — baseline checks

On every PR:
- Install deps (client + server)
- Lint (ESLint + Prettier check)
- Type-check (`tsc --noEmit`)
- Run backend unit + integration tests
- Run frontend component tests
- Build both client and server (catch build-breaking errors early)

Deployment pipeline (CD) is added once Phase 1 is functionally complete — don't over-build CI/CD before there's anything worth deploying.

---

## 7. Code Review Checklist (for humans reviewing agent-generated PRs)

- [ ] Follows folder structure in `file-structure.md`
- [ ] No business logic leaked into routes/controllers/components
- [ ] No hardcoded colors — semantic tokens only
- [ ] Error handling uses shared `apiResponse`/`AppError` pattern
- [ ] New env vars added to `.env.example`
- [ ] Tests included for new service logic
- [ ] `progress-tracker.md` updated
- [ ] Commit messages follow Conventional Commits

---

## 8. Definition of Done (per feature)

A feature is "done," not just "generated," when:
1. It matches the architecture and file structure docs.
2. It has at least minimal test coverage on the service layer.
3. It works in both light and dark theme (if it has UI).
4. It's reflected as complete in `progress-tracker.md`.
5. It's been through at least one human review pass — agent output is a first draft, not a merge-ready guarantee.