# Architecture

## Stack (approved D1, 9 Dec 2026)
| Layer | Choice |
|---|---|
| Frontend | React 19 + TypeScript + Vite + Tailwind CSS, installable PWA (later) |
| Backend / DB | Supabase: PostgreSQL, Auth, Storage, Edge Functions |
| Tenant isolation | `school_id` on every tenant table + PostgreSQL Row-Level Security |
| AI | Anthropic Claude API, called only from server-side Edge Functions (key never in browser) |
| PDF / print | Server-side Chromium HTML-to-PDF, Noto Nastaliq Urdu / Noto Naskh Arabic fonts, A4 |
| Tests | Vitest + Testing Library (UI), SQL tests for RLS isolation |
| CI | GitHub Actions: build + test on every push |

## Core workflow (confirmed by owner)
Content is not pre-planned. Teacher picks class + subject, adds topics (syllabus after 22 Sept 2026),
then the engine generates lesson plan, diary entry, worksheets, homework and test per topic.
Human review/approval before use or print.

```
Teacher -> add Topic -> [Claude Edge Function] -> Draft (AI-proposed)
        -> Review/edit -> Approved -> A4 PDF / Diary / Reports
```

## Content provenance
Every generated item carries `source`: `official_verified | school_approved | ai_proposed | user_entered`
and `status`: `draft | in_review | approved | archived`. Approved items are versioned, never overwritten.

## Roles
Super Admin, School Owner/Principal, Academic Coordinator, Examination Controller,
Subject Coordinator, Teacher, Student, Parent.

## Data domains (built per phase)
Tenancy, identity/access, academic structure, curriculum/topics, teaching (lesson plans, diary),
learning tasks, assessment, learning intelligence, AI/media, digital skills, documents, audit logs.
