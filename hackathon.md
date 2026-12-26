# Hackathon log

- **Project:** PitchForge
- **Event:** Build Break
- **What it does:** Transforms bounded public GitHub repository evidence into an editable, cinematic product-video storyboard and submits real media work only when configured providers confirm it.
- **Live app:** not deployed
- **Repo:** none
- **Frontend:** not deployed
- **Convex deployment:** not deployed
- **Components:** none
- **Partner stack:** convex, sentry, hedra
- **Convex features:** schema, tables, indexes, queries, mutations
- **Auth:** Clerk
- **AI models:** Gemini 2.0 Flash
- **Started:** 2026-12-25T20:13:33Z
- **Last updated:** 2026-12-25T21:00:06Z

## Partner evidence

- **Convex:** project schema, ownership-scoped queries, and mutations for durable project state (`convex/schema.ts`, `convex/projects.ts`, `lib/store.ts`)
- **Sentry:** Next.js error, trace, and privacy-first operational telemetry (`instrumentation.ts`, `instrumentation-client.ts`, `lib/telemetry.ts`)
- **Hedra:** server-only SDK integration retrieves the live model catalog and submits/polls provider jobs (`lib/hedra.ts`, `app/api/jobs/[id]/route.ts`)

## Log

### 2026-12-25 - working tree
Built the initial PitchForge workflow: a premium Next.js landing page, dashboard,
repository intake, bounded GitHub inspection, evidence-grounded Gemini analysis,
and editable storyboard generation (`app/page.tsx`, `lib/github.ts`,
`lib/gemini.ts`, `components/storyboard.tsx`). Source timestamps are used because
this project has no Git history yet. Added server-only Hedra SDK services and
truthful development-mode behavior when provider credentials are unavailable (`lib/hedra.ts`).

### 2026-12-25 - working tree
Replaced Mongoose persistence with Convex schema, indexes, and ownership-scoped
project queries and mutations; the app remains in explicit local-memory mode until
a Convex deployment is configured (`convex/schema.ts`, `convex/projects.ts`, `lib/store.ts`).
Added privacy-first Sentry error and trace instrumentation plus aggregate workflow
metrics for repository analysis, storyboarding, and media submission (`instrumentation.ts`, `lib/telemetry.ts`).
