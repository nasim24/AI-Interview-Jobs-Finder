# AI Interview Accelerator

Build-ready Next.js App Router starter for an interview-conversion product that:

- uploads and parses resumes
- analyzes job descriptions
- computes a match score and gap analysis
- generates an optimized resume and cover letter

## Stack

- Next.js 14 App Router
- TypeScript
- Prisma + PostgreSQL schema
- OpenAI integration with a heuristic fallback
- `pdf-parse` for PDF extraction

## Routes

- `/` landing page
- `/dashboard` upload and recent activity
- `/analyze` resume + JD analysis flow
- `/results?id=...` analysis results
- `/resume-optimizer`
- `/ats-resume-checker`
- `/job-match-score`

## API

- `POST /api/resume/upload`
- `GET /api/analyze?id=...`
- `POST /api/analyze`
- `POST /api/optimize`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env values:

```bash
cp .env.example .env
```

3. Generate Prisma client and run migrations after configuring PostgreSQL:

```bash
npm run prisma:generate
npm run prisma:migrate
```

4. Start development:

```bash
npm run dev
```

## Current implementation notes

- The UI and APIs are fully wired.
- Persistence currently uses an in-memory store for demo flow speed.
- The Prisma schema is included so you can replace the store with database writes next.
- OpenAI calls are optional. If `OPENAI_API_KEY` is missing, heuristic parsers and generators keep the app usable.
