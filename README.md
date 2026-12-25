# PitchForge

PitchForge turns bounded GitHub repository evidence into an editable product-video storyboard. It is intentionally honest in local development: no media job is represented as complete until the provider reports it.

## Run locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open `http://localhost:3000`. Without credentials, the landing page, repository workflow, local in-memory persistence, and storyboard editor are available. Real GitHub analysis requires network access. Real Gemini analysis, Hedra submission, Cloudinary storage, Clerk authentication, and MongoDB persistence each activate only when their corresponding environment variables are set.

## Provider configuration

- `MONGODB_URI`: durable projects and embedded scenes.
- `CLERK_SECRET_KEY` and `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: authenticated ownership. The app uses `development-user` only when Clerk is deliberately absent.
- `GEMINI_API_KEY`: evidence-grounded JSON project briefs and storyboards.
- `GITHUB_TOKEN`: optional higher GitHub API rate limits/private-repository OAuth token handling.
- `HEDRA_API_KEY`: server-only Hedra SDK access. PitchForge reads the live catalog before selecting a model; it never hardcodes a model identifier or input schema.
- `CLOUDINARY_URL`: provider-output storage.

## Production notes

Deploy the Next.js app with Node.js route handlers. Configure a durable job queue and FFmpeg worker for final assembly; the export route intentionally refuses to claim an MP4 is available until that worker completes. Implement Hedra's current documented webhook signature verification before enabling inbound webhooks in production.

## Verify

```bash
pnpm build
```
