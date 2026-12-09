# Requirements traceability

Done = implemented and covered by a passing test or verified screenshot.

| ID | Requirement | Status | Evidence |
|---|---|---|---|
| R01 | Private repo; no secrets or student data committed | Done | .gitignore, no data stored |
| R02 | Official ATSS logo used unchanged | Done | App.test.tsx, print header |
| R07 | Classes, sections, subjects (age-appropriate, configurable) | Done | Setup page |
| R09 | A4 print with Urdu RTL / English LTR / Arabic RTL, preview before print | Done | Print preview, verified Nastaliq screenshot |
| R10 | Teacher adds topics per class/subject | Done | Topics page |
| R12 | Provenance + versioning; approved work never overwritten | Done | lib.test.ts (versioning) |
| R13 | Daily lesson plan with full script, examples, Q&A, completion criteria | Done | prompts test |
| R14 | Teacher diary from actual completion; unfinished lessons rescheduled | Done | Diary page, date tests |
| R15 | Worksheets (3 levels) and homework with separate answer keys | Done | prompts + splitAnswerKey tests |
| R16 | Topic test with answer key, marking scheme, outcome mapping; not labelled official | Done | prompts test |
| R17 | Claude only AI provider; key kept on device and out of backups | Done | claude + backup tests |
| R26 | Backup and restore | Done | lib.test.ts |
| R03-R06 | Logins, roles, audit logs | Not applicable under GitHub-only, no student data (D9, D10) | |
| R18 | Question bank, blueprints, paper versions A-D, answer keys | Done | assessment.test.ts |
| R20 | AI subject PG-10, coding, robotics | Done | academy.test.ts, topic library |
| R21 | Digital skills academy, project packs, certificates (portfolios kept by students; no student data stored) | Done | academy.test.ts |
| R22 | BISE Abbottabad board prep (verified sources only), revision plans | Done | revision.test.ts |
| R23 | Video learning packages (scripts/storyboards), no false render claims | Done | revision.test.ts |
| R24 | Offline install (PWA) | Done | verified offline reload in browser |
