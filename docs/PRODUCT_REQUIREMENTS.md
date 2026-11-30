# Product requirements

> **Source note.** The original master specification (three parts, including acceptance criteria AC-01…AC-23) was given to Claude in claude.ai but never saved into this repository, and is not available to the migration. This document combines the condensed summary written at the start of the project (marked “Original summary”) with requirements confirmed by the owner’s later instructions and by the built app. If the original parts are found, save them in `docs/spec/` — they take precedence.

## Original summary (written from the full specification at project start)

- Product: Lingua Academy — French Edition. “From your first bonjour to confident French.” French only in V1.
- Learner: adult, starting Pre-A1, target B2 and DELF B2 Tout Public. Interface and explanations in English or Vietnamese.
- Time: 45 or 60 minutes, default 6 days/week, 52 core weeks (312 sessions) plus personalised extension weeks. B2 within a year is never guaranteed.
- Constraints: free, no ads, no payments, no mandatory paid AI; responsive PWA; offline downloaded weeks; guest mode; optional accounts; WCAG 2.2 AA.
- Modules: Dashboard, My Journey, Daily Study, Grammar Academy, Vocabulary Lab (SRS), Pronunciation Studio, Reading Library (daily article at B1–B2), Listening Lab, Writing Workshop, Speaking Studio, Mistake Notebook, Assessment Center, DELF B2 Preparation, Calendar and reminders, Progress Analytics.
- Honesty rules: separate lesson completion, demonstrated competency, self-assessment, independent assessment and official certification. No fabricated scores. Unavailable content is labelled.
- Progression (internal, configurable): ≥ 90% outcomes covered, ≥ 80% mastery, no assessed skill < 75%, enough evidence across sessions. DELF readiness target: ≥ 70/100, ≥ 15/25 per skill, two mocks, recent independent writing and speaking review.
- Design: Parisian editorial, warm and minimal. Forest green #183A32, ivory #F8F7F3, sage #E3EBDF, champagne gold #B69A6B, ink #25332D, white. Lora headings, Inter body. Accessible dark mode.
- Target technical stack (spec): Next.js App Router, React, strict TypeScript, Tailwind, shadcn/ui, Lucide, Zod, next-intl; optional Supabase (Postgres, Auth, RLS); Dexie/IndexedDB and a service worker for offline; Web Speech API, MediaRecorder; Web Push (VAPID); Vitest, Testing Library, Playwright, axe; Vercel Hobby + Supabase Free. Guest mode must work without Supabase credentials.
- Acceptance criteria AC-01…AC-23: in Part 3 of the original specification (not available).

## Confirmed during development

- The owner is an absolute beginner and relies on the product for accuracy; content quality checks must be rigorous and honestly labelled (AI-reviewed ≠ teacher-reviewed).
- Lessons are written in batches, one week at a time, each followed by automated QA and an AI review pass acting as a French teacher.
- The existing UI and behaviour are to be kept; no redesign. Completed lessons must not be discarded.
- Application logic and learning content are kept separate.
- Development continues in Claude Code from this repository.
- The MVP is a single self-contained web page (built from `src/`), local-first with no account, rather than the full target stack; porting is a later option.

## Learner journey (as built)

1. Landing → 8-step onboarding (languages, level, goals, target, schedule, exam date) → honest roadmap summary.
2. Each study day: Today shows a plan within the time budget (due reviews, next session’s activities, optional mistakes); the lesson player runs the activities; the plan ticks off; time is tracked.
3. Over time: Journey shows position across 52 weeks; Vocabulary schedules reviews; Mistake Notebook collects errors; Progress shows evidence by layer; DELF shows readiness and accepts outside scores.

See `docs/BUSINESS_RULES.md` for every rule and `docs/FEATURES.md` for what exists now.
