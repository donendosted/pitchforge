# PitchForge

PitchForge turns bounded GitHub repository evidence into an editable product-video storyboard. It is intentionally honest in local development: no media job is represented as complete until the provider reports it.

## Run locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open `http://localhost:3000`. Without credentials, the landing page, repository workflow, local in-memory persistence, and storyboard editor are available. Real GitHub analysis requires network access. Real Gemini analysis, Hedra submission, Cloudinary storage, Clerk authentication, Convex persistence, and Sentry observability each activate only when their corresponding environment variables are set.

## Provider configuration

- `NEXT_PUBLIC_CONVEX_URL`: durable real-time projects and embedded scenes. Run `pnpm convex:dev` once to create or select a Convex deployment; it generates `convex/_generated/` locally.
- `CLERK_SECRET_KEY` and `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: authenticated ownership. The app uses `development-user` only when Clerk is deliberately absent.
- `GEMINI_API_KEY`: evidence-grounded JSON project briefs and storyboards.
- `GITHUB_TOKEN`: optional higher GitHub API rate limits/private-repository OAuth token handling.
- `HEDRA_API_KEY`: server-only Hedra SDK access. PitchForge reads the live catalog before selecting a model; it never hardcodes a model identifier or input schema.
- `CLOUDINARY_URL`: provider-output storage.
- `NEXT_PUBLIC_SENTRY_DSN`: errors and 10% production tracing. PitchForge deliberately excludes repository content, prompts, media URLs, request bodies, cookies, query strings, user identity, and AI inputs/outputs from Sentry.
- `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN`: CI-only source-map uploads. Set the first two to `dosverse` and `pitchforge`; create and store the auth token only in your deployment provider's encrypted environment settings.
- `SENTRY_ENVIRONMENT=production` and a unique `SENTRY_RELEASE` (for example, the deployed Git SHA): release health, regression detection, and deploy correlation.

### Production Sentry checklist

Before deploying, add `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_ENVIRONMENT`, `SENTRY_RELEASE`, `SENTRY_ORG`, `SENTRY_PROJECT`, and `SENTRY_AUTH_TOKEN` to the deployment provider. The Sentry build wrapper uploads source maps only when the CI-only auth token is present; do not add that token to `.env.local` or commit it. PitchForge sends error-triggered Session Replay at a 10% rate with text, inputs, and media explicitly masked; baseline replay capture is disabled.

## Production notes

Deploy the Next.js app with Node.js route handlers. Configure a durable job queue and FFmpeg worker for final assembly; the export route intentionally refuses to claim an MP4 is available until that worker completes. Implement Hedra's current documented webhook signature verification before enabling inbound webhooks in production.

## Verify

```bash
pnpm build
```
