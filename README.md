# Skilltree AI 🌳

**Turn any video or topic into a skill tree you can actually learn from.**

Paste a YouTube tutorial or type any topic — Skilltree AI generates a
Duolingo-style course: a visual skill tree of bite-size nodes, each with a
lesson, quiz, flashcards, an explain-it-back exercise, and a practical
challenge. XP, streaks, mastery scores, and spaced-repetition review turn
passive watching into durable learning.

## Quick start

```bash
npm install
cp .env.example .env     # works as-is, no API keys required
npm run db:setup         # push schema + generate client + seed demo data
npm run dev
```

Open http://localhost:3000 and either:

- click **View demo path** (one-click login to a seeded account with 5 paths
  at realistic progress), or
- sign up and paste a topic/YouTube URL.

**Demo account:** `demo@skilltree.ai` / `demo1234`

## No API key needed

The AI layer is a provider abstraction (`src/lib/ai/`). Without keys it runs
on a deterministic mock provider backed by hand-authored knowledge packs
(AI Startups, Python, Mechanical Watches, Fitness & Nutrition, Personal
Finance) plus a template engine for arbitrary topics. Add a key to go live:

```bash
ANTHROPIC_API_KEY=sk-ant-...   # preferred
# or
OPENAI_API_KEY=sk-...
```

## Commands

| Command             | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Dev server                            |
| `npm run build`     | Production build                      |
| `npm run start`     | Serve the production build            |
| `npm test`          | Vitest: 76 unit + integration tests   |
| `npm run typecheck` | `tsc --noEmit`                        |
| `npm run db:setup`  | Push schema, generate client, seed    |
| `npm run db:seed`   | Re-seed the demo account              |

## Architecture

- **Next.js App Router + TypeScript + Tailwind v4**, custom shadcn-style
  component kit (`src/components/ui`)
- **Prisma 7 + SQLite** (better-sqlite3 driver adapter) — `prisma/schema.prisma`
- **Auth**: scrypt-hashed credentials + DB-backed sessions in HttpOnly cookies
  (`src/lib/auth`)
- **Domain logic** as pure, tested functions: spaced repetition, mastery,
  XP/levels/streaks, unlock progression (`src/lib/learning`)
- **AI providers**: `mock` / `anthropic` / `openai` behind one task-level
  interface (`src/lib/ai/provider.ts`); live providers fall back to mock on
  any failure, so the product never breaks
- **YouTube pipeline**: `src/lib/sources/youtube.ts` — video-ID parsing is
  real; transcript fetching is a clearly marked production seam (currently a
  synthesized brief so the flow never blocks)

See `docs/PLAN.md` for the full product + technical plan.

## Privacy

Learning data belongs to the user: JSON export and path deletion are built
in (Settings). No trackers, keys stay server-side, every query is scoped to
the session user.
