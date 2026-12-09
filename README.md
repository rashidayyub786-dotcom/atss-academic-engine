# ATSS AI Academic Engine

Teaching-content engine for Al-Tarbiyyah School System (ATSS), Haripur. Teachers add topics; Claude prepares lesson plans,
worksheets, homework, tests and diary entries; teachers review, approve and print on A4. No student data is stored.

Built and maintained by Claude (the only AI developer and AI provider for this project).

## How teachers use it
1. Classes (Play Group to Grade 10) and age-appropriate subjects are preloaded. **School Setup** lets you add sections or change the period length (default 35 minutes).
2. **Settings & Backup**: paste the Claude API key once on each computer.
3. **Topics**: choose class and subject, tick ready-made topics (or type your own) and press **Add & prepare everything**.
4. Open a topic and press **Generate full pack**. Read each draft, edit if needed, press **Approve**.
5. **A4 print preview**: choose teacher copy, student copy or answer key, then Print / Save as PDF.
6. **Add to diary**, then mark the lesson Completed, Partly done or Not taught. Print the weekly diary.
7. **Teachers**: add teachers with WhatsApp numbers and assign classes/subjects. On a topic, press **Send on WhatsApp**. The teacher opens the link, teaches, and presses **Send report on WhatsApp**. Open that report link on the principal computer and press **Save to diary**; the dashboard updates.
8. Download a **backup** every week.

## Developers
```bash
npm install && npm run dev   # local app
npm test                     # tests
npm run build                # production build (dist/)
```
Docs: [Architecture](docs/ARCHITECTURE.md) · [Decisions](docs/DECISIONS.md) · [Requirements](docs/REQUIREMENTS_TRACEABILITY.md) · [Changelog](docs/CHANGELOG.md)

The ATSS logo (`src/assets/branding/atss-logo.jpg`) is the official file and must not be edited.

## Free mode (no API key)
On any topic, press Generate. Without an API key the app shows 3 steps: Copy prompt, Open Claude (free claude.ai account), paste Claude's answer back and press "Save as drafts". Review and approve as usual.
