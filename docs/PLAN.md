# Skilltree AI — Product & Technical Plan

_The plan that preceded implementation. Kept in-repo as the founding document._

## 1. Product strategy

- **First user:** the self-directed learner who hoards YouTube tutorials and
  never finishes them — students, career-switchers, indie hackers,
  hobbyists. They consume passively and retain little.
- **Core pain:** watching ≠ learning. No structure, no testing, no memory,
  no sense of progress. Bookmarks become graveyards.
- **Launch wedge:** "Paste a YouTube tutorial → get a Duolingo-style course":
  skill tree, lessons, quizzes, flashcards, challenges, spaced review.
- **Why this is not just ChatGPT:** ChatGPT answers questions; it has no
  progression, no locked/unlocked structure, no mastery tracking, no spaced
  repetition, no streaks, no persistent curriculum. Skilltree's value is the
  *system around the AI*: structure + testing + memory + game loop. The AI
  is a content compiler, not the product.
- **Magic moment:** ~10 seconds after pasting a URL or topic, a personalized
  skill tree materializes — *your* curriculum, with locked nodes daring you
  to progress.
- **MVP must prove:** (a) generated trees feel genuinely worth learning
  from, (b) users complete ≥1 full node loop (lesson→quiz→explain→challenge),
  (c) they come back for review — the retention primitive works.

## 2. User experience plan

- **Journey:** Landing → paste topic/URL → instant preview tree → sign up to
  save → dashboard → skill tree → node loop (lesson → quiz → explain-it-back
  → challenge → XP + unlock) → review queue tomorrow → streak grows.
- **Main screens:** Landing, Login/Signup, Dashboard, Create Path, Skill
  Tree, Node loop (5 stages), Tutor chat, Review, Profile, Settings.
- **Daily loop:** open dashboard → daily mission (1 quiz + N reviews) →
  continue current node → earn XP → review due flashcards → streak +1.
- **Onboarding:** zero-friction — the landing input *is* onboarding; demo
  account button gives instant exploration with seeded paths.
- **Freemium (copy only, no payments in MVP):** free = early access to
  everything; Pro (unlimited paths, priority generation, advanced tutor)
  marked "coming soon" in Settings.
- **Empty/demo states:** every list has a designed empty state with a CTA;
  "View demo path" logs into a seeded account with 5 rich paths at realistic
  progress.

## 3. Feature scope

- **Must-have (built):** credentials + demo auth; path generation
  (topic/YouTube/article/notes) via provider abstraction with mock fallback;
  skill-tree visualization with lock states; full node loop (lesson, MCQ +
  short-answer quiz, flashcards with SRS, explain-it-back, challenge, rubric
  evaluation); XP/levels/streak/badges/mastery; review queue; context-aware
  tutor; dashboard; profile; settings (reset demo, JSON export, delete
  path); 5 seeded demo paths; tests; rate-limit placeholder.
- **Should-have (also built):** landing preview-before-signup, daily
  mission, suggested topics, session XP ticker, weak-spots panel.
- **Later roadmap:** real transcript extraction (captions → Whisper
  fallback), PDF/podcast/TikTok ingestion, creator-made public trees +
  marketplace, mobile app, Chrome extension, Stripe, social groups,
  Anki/Notion export, voice tutor, certification exams, creator analytics,
  Product Hunt launch page.
- **Out of scope for this build:** payments, email verification/OAuth, real
  YouTube transcript fetching, multiplayer/social, i18n, mobile apps.

## 4. Technical architecture

- **Stack:** Next.js (App Router) + TypeScript + Tailwind v4; hand-rolled
  shadcn-style component kit (cva + tailwind-merge) — same quality bar
  without CLI network flakiness; Prisma 7 + SQLite via better-sqlite3
  adapter; Zod at every boundary; custom scrypt + session-cookie auth
  (NextAuth v5 beta churn not worth it for an MVP); Vitest for unit + route
  handler integration tests (Playwright browser downloads are unreliable in
  the build sandbox; route-level integration covers the flows end-to-end).
- **Reads** via server components hitting Prisma directly; **mutations** via
  API route handlers (testable as plain functions) with Zod validation.
- **State:** the server is the source of truth; client state is local
  interaction state only; `router.refresh()` after mutations.
- **AI provider:** task-level interface (`generateOutline`,
  `generateNodeContent`, `evaluateAnswer`, `tutorReply`) → mock / anthropic
  / openai implementations selected by env. Live providers parse JSON with
  one retry then fall back to mock — the product cannot break on AI flake.
- **Error handling:** central `apiHandler` wrapper (ZodError → 400 with
  field details, ApiError → status, unknown → 500 logged); defensive JSON
  parsing for all stored/AI content; designed empty states everywhere.
- **Security:** ownership helpers on every resource access; scrypt password
  hashing; hashed session tokens (DB leak ≠ session replay); HttpOnly/
  SameSite cookies; in-memory rate limiter on generation/evaluation/tutor/
  auth endpoints (Redis swap noted for prod); AI prompts wrap user content
  in delimited tags with treat-as-data instructions.

## 5. Data model

User (xp, streak, lastActiveAt, isDemo) · Session (hashed token) ·
LearningPath (sourceType/url/text, topic, level, goal, style, timePerDay,
status, progress, masteryScore) · SkillNode (order, levelSection,
difficulty, xpReward, status, masteryScore, prerequisites JSON, estimated
minutes, lesson-content JSON, per-activity scores) · QuizQuestion (mcq/short,
options JSON, answer, explanation) · Flashcard (front/back, SRS state:
interval/ease/reps/lapses, nextReviewAt, lastReviewedAt) · Challenge (kind,
prompt, rubric JSON, sampleAnswer) · UserAnswer (kind, answer, score,
feedback JSON) · TutorMessage · Achievement (unique user+code) · ReviewLog
(rating history powering profile + missions). ReviewItem from the original
sketch is folded into Flashcard (single-owner decks make a join table
redundant) with ReviewLog preserving the history dimension.

## 6. AI generation plan

- **Outline:** one validated `generateJSON` call → sections/nodes spec.
- **Node content:** one call per node → lesson + 4-6 quiz questions + 4-6
  flashcards + challenge. Eager for the first two nodes, lazy on unlock
  (cost control).
- **Evaluation:** rubric grading (accuracy/clarity/completeness/examples/
  confidence + strengths/improvements/feedback). Mock evaluator uses
  keyword-coverage + structure + example-detection heuristics — deterministic
  and fair.
- **Tutor:** chat with system prompt embedding topic, level, completed
  nodes, weak areas (mastery < 60), recent quiz scores; instructed to be
  Socratic, hint-first, ≤150 words.
- **Zero-key mode:** knowledge packs (5 hand-authored curricula powering
  both seeds and the mock provider) + a generic template engine whose
  quizzes are answerable from its own lesson text.
- **YouTube:** video-ID parsing real; transcript fetch is a marked
  `PRODUCTION:` seam (captions API → Whisper fallback → cache by videoId).

## 7. Implementation milestones

P1 scaffold + design tokens → P2 schema/auth/packs/seed → P3 landing +
dashboard → P4 create flow + preview → P5 tree visualization → P6 node loop
→ P7 review/progress/badges → P8 tutor → P9 tests, typecheck, build, polish,
report. (Executed in this order; packs parallelized.)

## 8. Risk analysis

- **AI cost:** lazy per-node generation, ≤12 nodes/path, rate limits,
  value-dense single calls; mock = $0 demos. Next: per-user quotas + caching.
- **Hallucination:** structured outputs + Zod; lessons framed as study
  scaffolding; tutor honesty norms; roadmap: ground generation in real
  transcripts and cite timestamps.
- **Copyright:** transform-don't-republish (summaries, original quizzes);
  private per-user paths; roadmap: creator opt-in program + revenue share.
- **Too-broad product:** the wedge stays "video/topic → course"; everything
  else lives in the roadmap section, not the build.
- **Technical complexity:** SRS/mastery/unlock logic isolated as pure tested
  functions; AI behind one interface; SQLite → Postgres is a connector swap.
- **Privacy:** user-owned data, export + delete built in, no trackers, keys
  server-side only.
- **Competition (Duolingo, Coursera Coach, sololearn):** none own "any
  content → structured course"; speed, breadth, and the learning loop are
  the differentiation; data moat compounds via review/answer history.

## 9. Success criteria — all met

`npm run db:setup && npm run dev` works with zero API keys; landing →
preview → signup → generate → full node loop → review queue updates → tutor
responds with real context; 5 seeded paths look great; typecheck + build +
76 tests green; cross-user access blocked (tested); final report delivered.
