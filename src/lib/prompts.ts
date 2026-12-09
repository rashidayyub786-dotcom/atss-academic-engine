import type { DocKind, Lang, Level } from './db'

export interface PromptContext {
  schoolName: string; grade: string; section: string; subject: string; lang: Lang
  chapter: string; topic: string; periods: number; periodMinutes: number; notes: string; boardNotes?: string; level?: Level; lessonPlan?: string
}

const LANG_RULE: Record<Lang, string> = {
  en: 'Write everything in clear, simple English suitable for Pakistani classrooms.',
  ur: 'Write everything in natural, correct Pakistani Urdu (Urdu script, not Roman Urdu). Use English only for unavoidable technical terms.',
  ar: 'Write Arabic content in correct Arabic script with full harakat where helpful for learners; write teacher instructions and explanations in Urdu.',
}

const LEVEL_RULE: Record<Level, string> = {
  foundation: 'Foundation level: simple, scaffolded tasks for students who need support; short sentences, worked hints.',
  standard: 'Standard level: grade-appropriate tasks for most students.',
  challenge: 'Challenge level: higher-order, application and critical-thinking tasks for advanced students.',
}

export const SYSTEM_PROMPT = `You are the ATSS AI Academic Engine, an expert Pakistani school teacher-trainer and curriculum designer (KP, SNC-aligned).
Rules:
- Teach understanding before memorization; concrete to abstract; simple to complex.
- Be complete and practical. Never write vague directions like "explain the topic": write the actual explanation, examples, questions and expected answers.
- Age-appropriate for the grade. Respectful, culturally appropriate for Pakistan.
- Never claim content is from an official board paper or textbook. Do not copy copyrighted textbook passages.
- If the topic is unclear, make reasonable assumptions and state them in one line at the top.
- Output GitHub-flavoured Markdown only (headings, lists, tables). No preamble, no closing remarks.`

function header(c: PromptContext) {
  return `School: ${c.schoolName}\nGrade: ${c.grade}${c.section ? ` (Section ${c.section})` : ''}\nSubject: ${c.subject}\nChapter/Unit: ${c.chapter || '-'}\nTopic: ${c.topic}\nPeriods available: ${c.periods} period(s) of ${c.periodMinutes} minutes each\nTeacher notes: ${c.notes || '-'}\n${LANG_RULE[c.lang]}`
}

export function buildPrompt(kind: DocKind, c: PromptContext): string {
  const base = header(c)
  const planRef = c.lessonPlan ? `\n\nApproved lesson plan for reference (keep aligned with it):\n${c.lessonPlan.slice(0, 6000)}` : ''
  switch (kind) {
    case 'lesson_plan':
      return `${base}\n\nCreate a complete daily LESSON PLAN a teacher can follow without guessing. Use these sections in order:
1. Learning Outcomes (measurable)
2. Prior Knowledge / Prerequisites
3. Resources and Materials
4. Minute-by-Minute Period Plan: a table (Minutes | Stage | What the teacher does | What students do) totalling EXACTLY ${c.periodMinutes} minutes${c.periods > 1 ? ' for EACH period (separate tables headed Period 1, Period 2, ...; say what is covered in each period)' : ''}. Stages in order: quick revision of the previous lesson (3-5 min), introduction/hook, teaching, activity or guided practice, independent practice, check for understanding, end-of-period revision/recap (2-3 min), homework instructions (1 min). The content must realistically fit the time; do not overload a ${c.periodMinutes}-minute period.
5. Introduction (activate prior knowledge; exact questions with expected answers)
6. Teacher Script and Step-by-Step Teaching Sequence (concept explanation in the teacher's actual words)
7. Board Work (exactly what to write on the board)
8. Worked Examples (at least 3, fully solved)
9. Guided Practice
10. Independent Practice
11. Real-Life Application
12. Activity (individual or group, with steps)
13. Critical-Thinking Questions (with expected answers)
14. Check for Understanding / Assessment (questions with answers)
15. Classwork
16. Homework
17. End-of-Period Revision (3-5 quick recall questions with answers)
18. Differentiation: Remedial Support and Advanced Extension
19. Common Mistakes and How to Fix Them
20. Lesson Completion Criteria (how the teacher knows the lesson is complete)`
    case 'worksheet':
      return `${base}\n${LEVEL_RULE[c.level ?? 'standard']}\n\nCreate a printable WORKSHEET. Start with: Name: ______  Date: ______  Total Marks: __. Then clear instructions. Use a mix of suitable item types (fill in the blanks, MCQ, matching, true/false, short answers, a diagram or table task where relevant, one critical-thinking item). Show marks for each section. Leave answer space with lines (______). After a line "---" add a section "Teacher Answer Key" with all answers.${planRef}`
    case 'homework':
      return `${base}\n\nCreate HOMEWORK for this topic at three levels: Foundation, Standard and Challenge (clearly headed). Keep workload age-appropriate (about 15-30 minutes). Include clear instructions for students and parents. After a line "---" add "Teacher Answer Key".${planRef}`
    case 'project':
      return `${base}\n\nCreate a PRACTICAL PROJECT PACK for this digital-skills / AI module. Students must build something real. Sections:
1. Learning Objectives and Competencies (what the student will be able to DO)
2. Free Tools Needed (age-appropriate, free or school-licensed; note platform minimum ages)
3. Teacher Demonstration (exact steps the teacher shows, with what to say)
4. Step-by-Step Guided Practice (numbered, beginner-friendly)
5. Independent Task
6. Final Project Brief (written like a simple client brief: goal, audience, requirements, deadline in periods)
7. Rubric (table: criteria x Beginner / Developing / Proficient / Advanced)
8. Portfolio Evidence Checklist (what the student saves: file, screenshot, short reflection)
9. Teacher Verification Checklist (competencies observed before marking complete)
10. Safety, Ethics and Law: privacy, copyright, honest work, AI use rules, scam awareness; parental consent and supervision for any online/earning activity; follow platform age limits; never share personal contact details; no unsupervised contact with unknown clients; never promise income
11. Extension for Advanced Students`
    case 'board_practice':
      return `${base}\n\nCreate BOARD-STYLE MODEL PRACTICE for SSC (${c.grade}) students preparing for BISE Abbottabad. Label it clearly: "Model questions (school-made), not an official board or past paper."
${c.boardNotes ? `School-verified board pattern notes (follow these exactly):\n${c.boardNotes}` : 'No verified pattern notes were provided: use a general SSC format (MCQs, short questions, long questions/numericals) and DO NOT state chapter weightages, marks distribution or claims about what will come in the exam.'}
Sections: 1. Key concepts and definitions to master  2. Model MCQs (10, 4 options, answers at the end)  3. Model short questions (8)  4. Model long questions / numericals / diagrams (3)  5. Common mistakes students make  6. How to write a full-marks answer (structure, keywords, diagrams, units)  7. Time-management tips  8. After a line "---": Answer Key and Marking Scheme with step marks.`
    case 'video_script':
      return `${base}\n\nPrepare an EDUCATIONAL VIDEO PRODUCTION PACKAGE (script and plan only; no video is being generated). First, in 2 lines, say whether a video genuinely helps for this topic and why; if not, suggest a better activity and still give a short plan. Then:
1. Title and Learning Objectives  2. Target length (2-5 minutes) and style (animated explainer / whiteboard / demonstration / conversation)
3. Scene-by-Scene Storyboard (table: Scene | Duration | Visuals and animation instructions | On-screen text | Narration)
4. Full Narration Script in ${c.lang === 'en' ? 'English, plus an Urdu version' : 'Urdu, plus an English version'} (clear, age-appropriate pronunciation notes)
5. Subtitles in SRT format for the main narration
6. Recap (3 key points)  7. Quiz (5 questions with answers)  8. Follow-up worksheet task
9. Quality checklist: subject accuracy, curriculum fit, age-appropriateness, copyright-safe visuals and music, audio clarity
10. How to produce it free: e.g. slides + screen recording, teacher-recorded voice; note that any paid AI video/voice service needs the principal's approval.`
    case 'test':
      return `${base}\n\nCreate a TOPIC TEST with: title, total marks, duration, instructions; Section A objective (MCQs with 4 options, no answer clues), Section B short questions, Section C one longer/application question. Map each question to a learning outcome and difficulty (easy/medium/hard) in a small table at the end of the paper. Label it "Practice test (school-made), not an official board paper". After a line "---" add "Answer Key and Marking Scheme" with step marks.${planRef}`
  }
}

export const KIND_LABEL: Record<DocKind, string> = {
  board_practice: 'Board Practice',
  video_script: 'Video Lesson Script',
  project: 'Project Pack',
  lesson_plan: 'Lesson Plan', worksheet: 'Worksheet', homework: 'Homework', test: 'Topic Test',
}
