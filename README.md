# nxt-lvl-media-core-api

Shared backend core for three programs:

- music studio
- movie maker
- video editor

This repository contains a modular TypeScript/Fastify API scaffold with a Prisma schema for multi-tenant media workflows.

## What this backend handles

1. Auth + Accounts
- Single account model across all programs.
- Organization/workspace membership.
- Roles: owner, editor, viewer, admin.
- Program access flags: music_studio, movie_maker, video_editor.

2. Project System
- Shared projects with owner, collaborators, and lifecycle status.
- Program-aware project type (`music_studio`, `movie_maker`, `video_editor`).

3. Media Asset Library
- Metadata in PostgreSQL (Prisma), binary files in Cloudflare R2.
- Supports audio, video, images, thumbnails, subtitles, stems, SFX, AI clips, and exports.
- Includes a shared R2 path helper that follows:

```txt
programs/media-core/orgs/{orgId}/users/{userId}/projects/{projectId}/{area}/...
```

4. Timeline / Composition Data
- Shared JSON composition model for tracks, clips, effects, transitions, captions, and keyframes.

5. Rendering / Export Jobs
- Queue-style render job model with status progression:
- `queued -> processing -> completed|failed`
- Progress, retries, callback URL, and final file link fields are included.

6. AI Job System
- Shared AI job table for generation/enhancement flows.
- Prompt, provider, linked input/output assets, cost estimates, and status tracking.

7. Payments / Usage
- Usage snapshots track storage, render/export minutes, AI credits, project count, and seats.

8. Collaboration
- Comments, version history, edit locks, activity logs, invite links.

9. Templates + Presets
- Shared template records for intros, lower thirds, transitions, beat templates, export presets, caption styles, and starter kits.

## Project structure

```txt
src/
	modules/
		auth/
		organizations/
		projects/
		assets/
		timelines/
		renderJobs/
		aiJobs/
		billingUsage/
		collaboration/
		templates/
		exports/
	programs/
		music-studio/
		movie-maker/
		video-editor/
	common/
prisma/
```

`modules` hold shared backend behavior.
`programs` hold app-specific rules and constraints.

## Current scaffold status

- API server with module registration and health routes.
- Typed route stubs per module for immediate extension.
- Shared domain enums and R2 path utility.
- Prisma schema covering the shared media core domain.

## Quick start

1. Install dependencies

```bash
npm install
```

2. Copy env config

```bash
cp .env.example .env
```

3. Generate Prisma client

```bash
npm run prisma:generate
```

4. Run database migrations (after setting `DATABASE_URL`)

```bash
npm run prisma:migrate
```

5. Start development server

```bash
npm run dev
```

## API endpoints (starter)

- `GET /health`
- `GET /v1/auth/health`
- `GET /v1/auth/me`
- `GET /v1/organizations/`
- `GET /v1/projects/:projectId`
- `GET /v1/assets/:assetId`
- `GET /v1/assets/sample-r2-path`
- `GET /v1/timelines/:projectId`
- `GET /v1/render-jobs/:jobId`
- `GET /v1/ai-jobs/:jobId`
- `GET /v1/billing-usage/:organizationId`
- `GET /v1/collaboration/:projectId/activity`
- `GET /v1/templates/`
- `GET /v1/exports/:exportId`

## Next build steps

- Add JWT/session auth and role-based guards.
- Wire modules to Prisma repositories and service layer.
- Add a real queue backend (e.g., Redis + BullMQ) for render/AI jobs.
- Add R2 signed upload/download URL endpoints.
- Add webhooks/callback dispatching and retry policy.
- Add Stripe usage sync adapters and billing plans.
- Add OpenAPI generation and contract tests.