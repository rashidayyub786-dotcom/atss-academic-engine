# Architecture

## Principles (owner decisions, 9 Dec 2026)
- **GitHub-only.** Code, tests, docs and hosting (GitHub Pages) live on GitHub. No Supabase or other database service.
- **No student data.** This is a teaching-content system: topics in, lesson plans / diary / worksheets / homework / tests out.
- **Claude is the only AI.** Generation calls the Anthropic Claude API directly from the browser with the school's own key.

## How it runs
| Part | Choice |
|---|---|
| App | React 19 + TypeScript + Vite + Tailwind, static site on GitHub Pages (HashRouter) |
| Storage | Browser IndexedDB (Dexie) on each computer; JSON backup / restore |
| AI | Claude Messages API, default model `claude-sonnet-5-5` (changeable in Settings). Key stored only on the device, excluded from backups |
| Print | Browser print to A4 PDF; Noto Nastaliq Urdu and Noto Naskh Arabic bundled; RTL/LTR per subject |
| Tests / CI | Vitest + Testing Library; GitHub Actions runs tests and build on every push, then deploys to Pages |

## Workflow
```
School Setup (classes, sections, subjects, language direction)
  -> Teacher adds topics per class + subject (one per line, auto-dated by school day)
  -> Claude generates: Lesson Plan, Worksheets (Foundation/Standard/Challenge), Homework, Topic Test
  -> Draft (AI-proposed) -> teacher edits -> Approve
  -> A4 preview: full / student copy / answer key only -> Print or Save as PDF
  -> Add to Teacher Diary (pre-filled from approved plan) -> mark Completed / Partly / Not taught
  -> Unfinished lessons rescheduled to next school day -> weekly diary print
```

## Content rules
- Every document has `source` (`ai_proposed | user_entered | school_approved`), `status` (`draft | approved | archived`) and a version.
- Approved documents are never overwritten: editing creates a new draft version; approving archives the previous approved version.
- Tests are labelled "Practice test (school-made), not an official board paper".

## Multi-school
Each school uses its own copy of the app data on its own computers and sets its own school name. Data of one school never
reaches another because nothing leaves the device (except the prompt sent to Claude, which contains no student data).

## Known limits of GitHub-only
- Data does not sync between computers or teachers; use backup/restore to move it.
- Clearing browser data deletes local work, so regular backups are needed.
- No logins or coordinator review across devices. Would need an online database later if ever wanted.
- GitHub Pages for a private repository needs a paid GitHub plan; the published site address is public (it contains only the app, no data or keys).

## WhatsApp send / report loop (serverless)
Principal computer -> `wa.me/<teacher>` message containing `#/t/<compressed plan>` link -> teacher's phone shows plan
(print / PDF) and a report form -> `wa.me/<principal>` message containing `#/report/<compressed report>` link ->
principal opens it on the same computer -> report saved to diary only if its token matches a recorded send.
Content travels in the URL fragment, which is never sent to GitHub's servers.
Limit: reports must be opened on the principal computer that sent the plan (data is local to it).

## Foundation (v1.6)
- **Tenancy:** `src/lib/tenancy.ts` keeps a list of schools in localStorage; each school's data lives in its own IndexedDB (`atss-academic-engine` for ATSS, `atss-school-<id>` for others). Switching school reloads the app on the other database, so data can never mix.
- **Login and roles:** `src/lib/auth.ts`. Staff accounts in the `users` table (v4). Passwords stored only as salted PBKDF2-SHA256 hashes. Session lasts 12 hours on the device. Roles: principal, admin (everything), teacher (teaching pages only). `AuthGate` / `RequireStaff` guard the routes; the WhatsApp teacher link (`#/t/...`) and print pages stay open.
- **Limit:** there is no server (by the owner's choice: GitHub-only, free), so accounts exist per device. Cross-device shared login would need a hosted backend.
- **School profile:** settings `schoolName`, `schoolAddress`, `schoolLogo` (uploaded file, used as-is); tables `academicYears`, `campuses`.
- **Content:** ready lessons in `src/data/packs/*.md`; Lesson Library (`/library`) and Content Progress (`/progress`) count real written and school-approved lessons.
