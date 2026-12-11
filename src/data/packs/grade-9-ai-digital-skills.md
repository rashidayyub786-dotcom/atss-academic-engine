## Grade 9 | AI & Digital Skills

@@ Python: data structures
[[DOC:lesson_plan]]
# Python Data Structures: Lists and Dictionaries
**Grade 9 · AI & Digital Skills · Programming · 35 minutes**

> **Big idea:** a **list** keeps many values **in order**: `marks = [72, 85, 90]`. A **dictionary** stores **labels with values**: `student = {"name": "Ali", "marks": 85}`. Lists answer "which position?", dictionaries answer "which key?". AI programs store data in exactly these shapes.

## Goals: students can
- create, index, add to and loop through lists
- create dictionaries, read and update values by key

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | A row of lockers vs. a phone contact list | Discuss |
| 4–8 | Hook | Store 30 marks: 30 variables or one list? | Vote |
| 8–16 | Teach | Lists, indexing, loops, dictionaries | Copy |
| 16–27 | Practice | Class marks and a contact book | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **List:** `marks = [72, 85, 90]`. Index starts at **0**: `marks[0]` → 72, `marks[-1]` → 90.
2. **Change a list:** `marks.append(64)` adds; `len(marks)` → 4; `sum(marks) / len(marks)` → average.
3. **Loop:**
```
for m in marks:
    print(m)
```
4. **Dictionary:** `student = {"name": "Ali", "marks": 85}`. Read `student["name"]` → Ali. Update `student["marks"] = 88`. Add `student["class"] = 9`.
5. **Choose:** ordered items of the same kind → list; one record with named fields → dictionary. A **list of dictionaries** is a table.

## Mind map
```mindmap
Data structures
- List
  - order
  - index from 0
  - append, len
- Dictionary
  - key: value
  - update by key
- Together
  - table of records
```

## Let's practise
1. `[5, 8, 2][1]` → **8**
2. `len(["a", "b", "c"])` → **3**
3. `{"city": "Haripur"}["city"]` → **Haripur**

## Exit ticket
1. Write a list of three subjects, then print the second one.

[[DOC:worksheet:standard]]
# Worksheet: Lists and Dictionaries
Name: ______  Date: ______  Total Marks: 15

**A. Outputs (6)**
`nums = [10, 20, 30, 40]`
1. `nums[0]` 2. `nums[-1]` 3. `len(nums)` 4. `sum(nums)` 5. after `nums.append(50)`, `len(nums)` 6. `nums[1] + nums[2]`

**B. Dictionaries (5)**
`book = {"title": "Science", "pages": 120}`
1. `book["pages"]` 2. Write code to change pages to 150. 3. Write code to add `"price": 450`. 4. What error comes from `book["author"]`? 5. List or dictionary for one student's record?

**C. Write a loop that prints each item of `nums` doubled (4)**

---
### Answer Key
A: 1) 10 2) 40 3) 4 4) 100 5) 5 6) 50 (1 each)
B: 1) 120 2) `book["pages"] = 150` 3) `book["price"] = 450` 4) KeyError (key does not exist) 5) dictionary (1 each)
C: `for n in nums:` then indented `print(n * 2)` (loop 2, body 2)

[[DOC:homework]]
# Homework: Lists and Dictionaries
Name: ______  Date: ______

1. Make a list of 7 daily temperatures (invented). Print the highest with `max()` and the average.

2. Make a dictionary for your favourite book or game with 4 keys. Print each key and value with a loop: `for k in d:` then `print(k, d[k])`.

---
### Answer Key
1: list of 7 numbers, `max(t)`, `sum(t) / len(t)`.
2: four key: value pairs; loop prints each pair.

[[DOC:test]]
# Test: Lists and Dictionaries
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. The first index of a list is: a) 1 b) 0 c) −1
2. `{"a": 1}` is a: a) list b) string c) dictionary
3. `append()` does what? a) removes b) adds to the end c) sorts
4. `marks[-1]` gives: a) the last item b) an error c) the first item
5. Best structure for one student's name, class and marks: a) dictionary b) list c) number

**B. Outputs (6)**
`a = [3, 6, 9]` `p = {"x": 5, "y": 7}`
1. `a[2]` 2. `len(a)` 3. `p["y"]` 4. `a[0] * p["x"]` 5. `sum(a)` 6. `p["x"] + p["y"]`

**C. Programs (9)**
1. Create a list of 5 marks and print their average. (4)
2. Create a dictionary for a phone contact (name, number, city) and update the city. (3)
3. Explain one difference between a list and a dictionary. (2)

---
### Answer Key
A: 1) b 2) c 3) b 4) a 5) a
B: 1) 9 2) 3 3) 7 4) 15 5) 18 6) 12 (1 each)
C: 1) list, sum/len, print (4) 2) dict with 3 keys and `c["city"] = ...` (3) 3) list uses positions in order; dictionary uses keys (2)

@@ Project: student grade report generator (sample data)
[[DOC:lesson_plan]]
# Project: Grade Report Generator (Sample Data)
**Grade 9 · AI & Digital Skills · Programming · 35 minutes**

> **Big idea:** a real program joins small parts: **store data → calculate → decide → report**. We build a report generator for **made-up** students: it finds each average and gives a grade with `if / elif / else`. We never use real students' data in practice projects.

## Goals: students can
- store records as a list of dictionaries and calculate averages
- assign grades with if / elif / else and print a neat report

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | How does a teacher make a result card? | List steps |
| 4–8 | Hook | Same steps as code | Watch |
| 8–16 | Teach | Data, average, grade function | Copy |
| 16–27 | Practice | Build and test the program | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Data (invented names):**
```
students = [
    {"name": "Student A", "marks": [80, 74, 91]},
    {"name": "Student B", "marks": [55, 62, 48]},
]
```
2. **Grade function:**
```
def grade(avg):
    if avg >= 80: return "A"
    elif avg >= 60: return "B"
    elif avg >= 40: return "C"
    else: return "Needs support"
```
3. **Report loop:** `for s in students:` → `avg = sum(s["marks"]) / len(s["marks"])` → `print(s["name"], round(avg, 1), grade(avg))`.
4. **Output:** *Student A 81.7 A*, *Student B 55.0 C*.
5. **Test edge cases:** an average of exactly 80, 60 or 40; an empty marks list (guard with `if len(...) == 0`).

## Mind map
```mindmap
Report generator
- Data
  - list of dicts
- Calculate
  - average
- Decide
  - if / elif
- Report
  - print
- Privacy
  - sample data only
```

## Exit ticket
1. What grade does `grade(60)` return, and why?

[[DOC:worksheet:standard]]
# Worksheet: Grade Report Generator
Name: ______  Date: ______  Total Marks: 15

**A. Use the `grade()` function from the lesson (5)**
1. `grade(95)` 2. `grade(80)` 3. `grade(79.9)` 4. `grade(40)` 5. `grade(12)`

**B. Calculate the average and grade (6)**
1. marks [70, 70, 70] 2. marks [90, 85, 65] 3. marks [30, 45, 42]

**C. Add a line that also prints "Pass" or "Fail" (pass mark 40) (4)**

---
### Answer Key
A: 1) A 2) A 3) B 4) C 5) Needs support (1 each)
B: 1) 70, B 2) 80, A 3) 39, Needs support (avg 1 + grade 1 each)
C: `print("Pass" if avg >= 40 else "Fail")` or an if/else inside the loop (4)

[[DOC:homework]]
# Homework: Improve the Report
Name: ______  Date: ______

1. Add a third invented student and a fourth subject mark for everyone. Run the program and copy the output.

2. Add code that prints the class topper's name (highest average).

---
### Answer Key
1: data updated; averages change correctly.
2: keep `best` and `best_avg`; update inside the loop when `avg > best_avg`.

[[DOC:test]]
# Test: Grade Report Generator
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. `sum([60, 80]) / 2` = a) 70 b) 140 c) 60
2. In `if / elif / else`, how many branches run? a) all b) only one c) none
3. Why sample data? a) it is faster b) to protect real students' privacy c) it is required by Python
4. `round(81.666, 1)` = a) 81.7 b) 82 c) 81.6
5. `s["marks"]` reads: a) the name b) the marks list c) the grade

**B. Trace the program (6)**
Students: P [50, 70, 90], Q [40, 40, 41], R [85, 95, 75]. Give each average and grade.

**C. Write code (9)**
1. Write `grade(avg)` with the four bands from the lesson. (5)
2. Write a loop that prints each name with its average. (4)

---
### Answer Key
A: 1) a 2) b 3) b 4) a 5) b
B: P 70 B; Q 40.3 C; R 85 A (1 each for average and grade)
C: 1) correct bands and order (5) 2) loop, average, print (4)

@@ AI in health, farming and education
[[DOC:lesson_plan]]
# AI in Health, Farming and Education
**Grade 9 · AI & Digital Skills · AI Applications · 35 minutes**

> **Big idea:** most useful AI is **pattern recognition from examples**. Shown thousands of labelled leaf photos, a model learns to spot **crop disease**; shown X-rays, it can flag possible problems for a **doctor**; shown answers, it can suggest **practice** for a learner. AI **assists** experts; people still decide.

## Goals: students can
- explain how image AI learns from labelled examples
- describe one use each in health, farming and education, with a limit

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | How does a farmer know a plant is sick? | Discuss |
| 4–8 | Hook | Healthy vs. spotted leaf pictures | Sort |
| 8–16 | Teach | Train → test → use; three sectors | Copy |
| 16–27 | Practice | Fill the benefit / risk table | Groups |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Training:** collect many photos, each **labelled** ("healthy", "rust", "blight"); the model finds patterns in colour and shape.
2. **Testing:** check on photos it never saw. 90% accuracy still means 1 in 10 wrong.
3. **Farming:** a phone app photographs a leaf and suggests a likely disease and treatment; an agriculture officer confirms.
4. **Health:** AI highlights suspicious areas in scans so doctors look faster; the doctor makes the diagnosis. **Education:** apps suggest practice based on mistakes; the teacher guides.
5. **Limits:** poor or biased data (photos only from one region), privacy of patients, and over-trust. Always keep a **human in the loop**.

## Mind map
```mindmap
AI applications
- Learn
  - labelled examples
- Farming
  - leaf disease
- Health
  - scan support
- Education
  - practice
- Limits
  - errors, bias
  - human decides
```

## Exit ticket
1. Why must an expert still check an AI crop-disease result?

[[DOC:worksheet:standard]]
# Worksheet: AI in Real Life
Name: ______  Date: ______  Total Marks: 15

**A. MCQs (4)**
1. Image AI learns from: a) labelled examples b) magic c) one photo
2. "Human in the loop" means: a) a person checks and decides b) a robot decides c) no testing
3. A model trained only on leaves from one region may: a) work better everywhere b) make mistakes elsewhere c) never fail
4. Testing uses photos that are: a) already used in training b) new to the model c) blank

**B. Complete the table: one benefit and one risk (6)**
Farming, Health, Education

**C. Design an AI helper for your school. What data does it need, and how will you protect privacy? (5)**

---
### Answer Key
A: 1) a 2) a 3) b 4) b
B: Farming: early disease detection / wrong advice; Health: faster screening / privacy and errors; Education: personal practice / over-reliance (1 each)
C: clear task 1, data 2, privacy step 2 (e.g. no names, consent, teacher checks)

[[DOC:homework]]
# Homework: AI Around Us
Name: ______  Date: ______

1. Ask a farmer, health worker or teacher (with a parent) how they solve one problem today. Write how AI might help and one risk.

2. Draw a 4-box comic: data collected → model trained → tested → used with a human checking.

---
### Answer Key
1: real problem, sensible AI help, one risk.
2: four steps in order, human check shown.

[[DOC:test]]
# Test: AI in Health, Farming and Education
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. A label is: a) the correct answer attached to an example b) a sticker c) a password
2. 90% accuracy means: a) never wrong b) about 1 in 10 wrong c) half wrong
3. Who makes the final diagnosis? a) the app b) the doctor c) the patient's friend
4. Biased data can cause: a) unfair or wrong results b) faster phones c) nothing
5. An education AI should: a) replace teachers b) suggest practice while teachers guide c) mark without checks

**B. Short answers (9)**
1. Explain train → test → use with the leaf example. (3)
2. Give one use of AI in health and one limit. (3)
3. Why is patient data private? (3)

**C. Case: an app says a wheat crop has rust disease. List the steps the farmer should take before spraying. (6)**

---
### Answer Key
A: 1) a 2) b 3) b 4) a 5) b
B: 1) labelled photos → check on new photos → phone app suggests (3) 2) scan support / errors or privacy (3) 3) personal, can harm or embarrass, law and trust (3)
C: retake clear photos, compare symptoms, ask agriculture officer, confirm dose, use safely (6)

@@ Structured prompts for writing and research
[[DOC:lesson_plan]]
# Structured Prompts: Outline → Draft → Check
**Grade 9 · AI & Digital Skills · Prompt Engineering · 35 minutes**

> **Big idea:** good AI help comes from **structured prompts**: give a **role, task, context, format and limits**. Work in three stages: ask for an **outline**, write the **draft yourself** (or improve one), then **check** facts and sources. AI is a helper, not the author.

## Goals: students can
- write a structured prompt with role, task, context, format and limits
- use the outline → draft → check cycle honestly

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Compare "write about water" vs. a detailed request | Discuss |
| 4–8 | Hook | Which result would be better? | Predict |
| 8–16 | Teach | RTCFL formula, three stages | Copy |
| 16–27 | Practice | Write prompts on paper | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **R**ole: "You are a science teacher." **T**ask: "Make an outline." **C**ontext: "for Grade 9 in Pakistan, topic water scarcity." **F**ormat: "5 headings with 2 points each." **L**imits: "simple English, no invented statistics."
2. **Outline stage:** use AI to plan headings; you choose and reorder.
3. **Draft stage:** write in your own words; ask AI only for feedback: "Point out unclear sentences."
4. **Check stage:** verify every fact with a textbook or trusted site; AI can **invent** facts and sources.
5. **Honesty:** say where AI helped; follow school rules on AI use.

## Mind map
```mindmap
Structured prompt
- Role
- Task
- Context
- Format
- Limits
- Cycle
  - outline
  - draft
  - check
```

## Exit ticket
1. Rewrite "tell me about Quaid" as a structured prompt.

[[DOC:worksheet:standard]]
# Worksheet: Structured Prompts
Name: ______  Date: ______  Total Marks: 15

**A. Label each part: Role, Task, Context, Format or Limits (5)**
1. "in a table with 3 columns" 2. "You are a careers counsellor" 3. "for a Grade 9 student who likes computers" 4. "List 5 careers" 5. "avoid jobs needing a degree abroad"

**B. Improve these weak prompts (6)**
1. "essay on pollution" 2. "solve maths" 3. "make a poster"

**C. Name two ways to check AI facts (4)**

---
### Answer Key
A: 1) Format 2) Role 3) Context 4) Task 5) Limits
B: each improved prompt has at least four parts (2 each)
C: textbook, trusted website, teacher, compare two sources (2 each)

[[DOC:homework]]
# Homework: Outline → Draft → Check
Name: ______  Date: ______

1. Write a structured prompt for an outline on "saving electricity at home".

2. Using any outline, write your own 150-word paragraph. Underline two facts and write where you checked each one.

---
### Answer Key
1: all five parts present.
2: own words; two facts with checked sources.

[[DOC:test]]
# Test: Structured Prompts
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. "Use simple Urdu" is a: a) limit b) role c) task
2. AI can sometimes: a) never be wrong b) invent facts and sources c) read your mind
3. In the draft stage you should: a) copy AI text b) write in your own words c) skip writing
4. "You are a history teacher" is a: a) format b) role c) context
5. Last stage of the cycle: a) check b) outline c) publish first

**B. Write a structured prompt for each task (10)**
1. Revision questions on photosynthesis (5)
2. A plan for a school science fair stall (5)

**C. Explain why the check stage matters, with an example (5)**

---
### Answer Key
A: 1) a 2) b 3) b 4) b 5) a
B: role, task, context, format, limits (1 each)
C: AI may invent facts (2), example (2), verify with source (1)

@@ Spreadsheet data analysis and charts
[[DOC:lesson_plan]]
# Spreadsheet Analysis: Summaries and Charts
**Grade 9 · AI & Digital Skills · Data Literacy · 35 minutes**

> **Big idea:** a spreadsheet turns raw rows into **answers**. Use **formulas** (SUM, AVERAGE, COUNTIF, SUMIF) to make a **pivot-style summary**, then a **chart** to show it. Choose the chart for the question: **column** to compare, **line** for change over time, **pie** for parts of a whole.

## Goals: students can
- write SUM, AVERAGE, COUNTIF and SUMIF formulas
- build a summary table and choose a suitable chart

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | 20 rows of tuck-shop sales: what sold most? | Guess |
| 4–8 | Hook | Counting by hand is slow | Try |
| 8–16 | Teach | Formulas, summary, charts | Copy |
| 16–27 | Practice | Build summary on paper or computer | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Data (sample):** column A item (Samosa, Juice, Biscuit), column B day, column C amount (Rs) in rows 2–21.
2. **Totals:** `=SUM(C2:C21)`; `=AVERAGE(C2:C21)`.
3. **Pivot-style summary:** `=COUNTIF(A2:A21,"Juice")` counts juice sales; `=SUMIF(A2:A21,"Juice",C2:C21)` totals juice money.
4. **Chart:** select the summary table → Insert → Column chart. Add a title and axis labels.
5. **Read it honestly:** start the axis at 0, and say what the data does **not** show (only one week).

## Mind map
```mindmap
Spreadsheet analysis
- Formulas
  - SUM, AVERAGE
  - COUNTIF, SUMIF
- Summary
  - one row per group
- Charts
  - column: compare
  - line: time
  - pie: parts
- Honesty
```

## Exit ticket
1. Write a formula to total only the "Samosa" sales.

[[DOC:worksheet:standard]]
# Worksheet: Spreadsheet Analysis
Name: ______  Date: ______  Total Marks: 15

Data: A2:A9 = Juice, Samosa, Juice, Biscuit, Samosa, Juice, Samosa, Juice; C2:C9 = 50, 40, 50, 20, 40, 50, 40, 50

**A. Work out the results (6)**
1. `=SUM(C2:C9)` 2. `=COUNTIF(A2:A9,"Juice")` 3. `=SUMIF(A2:A9,"Samosa",C2:C9)` 4. `=COUNTIF(A2:A9,"Biscuit")` 5. `=AVERAGE(C2:C9)` 6. `=SUMIF(A2:A9,"Juice",C2:C9)`

**B. Best chart: column, line or pie? (3)**
1. Monthly rainfall over a year 2. Sales of three items 3. Share of a budget

**C. Build the summary table (item, count, total) and sketch a column chart (6)**

---
### Answer Key
A: 1) 340 2) 4 3) 120 4) 1 5) 42.5 6) 200 (1 each)
B: 1) line 2) column 3) pie
C: Juice 4, 200; Samosa 3, 120; Biscuit 1, 20 (3); chart with title and labels (3)

[[DOC:homework]]
# Homework: My Data Story
Name: ______  Date: ______

1. Record one week of something at home (minutes of screen time or study, no personal data of others). Make a summary with SUM and AVERAGE.

2. Draw or make the right chart and write two sentences on what it shows and one limit.

---
### Answer Key
1: 7 values, correct total and average.
2: suitable chart, honest statement, a limit (one week only).

[[DOC:test]]
# Test: Spreadsheet Analysis
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. Count cells equal to "Pass": a) COUNTIF b) SUMIF c) AVERAGE
2. Change over months: a) pie b) line c) column
3. `=AVERAGE(10,20,30)` = a) 60 b) 20 c) 30
4. Misleading charts often: a) start the axis above 0 b) have titles c) have labels
5. `=SUMIF(A:A,"Tea",B:B)` totals: a) all of B b) B where A is Tea c) the count of Tea

**B. Data: Pen 20, Pencil 10, Pen 20, Eraser 5, Pen 20, Pencil 10 (item in A2:A7, price in B2:B7) (9)**
1. Formula and result for the number of pens. (3)
2. Formula and result for money from pencils. (3)
3. Formula and result for the overall total. (3)

**C. Which chart for the summary and why? Write one conclusion and one limit. (6)**

---
### Answer Key
A: 1) a 2) b 3) b 4) a 5) b
B: 1) `=COUNTIF(A2:A7,"Pen")` = 3 2) `=SUMIF(A2:A7,"Pencil",B2:B7)` = 20 3) `=SUM(B2:B7)` = 85 (formula 2 + result 1)
C: column chart to compare items (2); pens earn most (2); small sample / one day (2)

@@ Freelancing fundamentals (age-appropriate, supervised)
[[DOC:lesson_plan]]
# Freelancing Fundamentals (Age-appropriate, Supervised)
**Grade 9 · AI & Digital Skills · Digital Skills · 35 minutes**

> **Big idea:** freelancing means doing **project work for clients** using a skill (design, writing, typing, video). It runs on three things: a **portfolio** that shows your work, a clear **client brief**, and **honesty**. At your age, practise with **school, family or community projects under a parent's supervision**; most freelance platforms require users to be **18+**. No income is guaranteed.

## Goals: students can
- describe a portfolio, client brief and fair delivery
- plan a safe, supervised practice project

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Who has made a poster or video for someone? | Share |
| 4–8 | Hook | A mock brief from the school library | Read |
| 8–16 | Teach | Skill, portfolio, brief, honesty, safety | Copy |
| 16–27 | Practice | Plan the library poster project | Groups |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Skill first:** pick one skill and practise it well (e.g. Canva posters, typing, simple video edits).
2. **Portfolio:** 3–5 best samples with a short note: problem, what you did, result. Use only your own work or work you have permission to show.
3. **Client brief:** who, what, size, deadline, colours, text, how many changes. Ask questions before starting.
4. **Honesty:** never claim others' work, never promise what you cannot do, deliver on time, and say clearly if AI tools helped.
5. **Safety:** a parent approves every contact; never share passwords, home address or bank details; follow platform age rules and the law.

## Mind map
```mindmap
Freelancing basics
- Skill
- Portfolio
  - own work
- Client brief
  - questions
- Honesty
  - on time
- Safety
  - parent
  - 18+ platforms
```

## Exit ticket
1. List four things a client brief should include.

[[DOC:worksheet:standard]]
# Worksheet: Freelancing Fundamentals
Name: ______  Date: ______  Total Marks: 15

**A. True or False (5)**
1. Most freelance platforms allow users under 18. 2. A portfolio should show only your own or permitted work. 3. Ask questions before starting a project. 4. Sharing a password with a client is fine. 5. Freelancing guarantees income.

**B. Read the brief and list three missing details (3)**
"Make a poster for our bake sale."

**C. Plan a supervised practice project: client, skill, deliverable, deadline, parent role (7)**

---
### Answer Key
A: 1) F 2) T 3) T 4) F 5) F
B: date and place, size, colours or text, deadline, number of changes (any 3)
C: realistic school/community client, skill, deliverable, deadline, parent approval (7)

[[DOC:homework]]
# Homework: Mini Portfolio
Name: ______  Date: ______

1. Make two portfolio samples (e.g. a poster for a school event and a typed notice). For each write: problem, what you did, result.

2. With a parent, write three family rules for safe online work.

---
### Answer Key
1: two original samples with notes.
2: e.g. parent sees all messages, no personal details, no payments without parent.

[[DOC:test]]
# Test: Freelancing Fundamentals
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. A portfolio is: a) a collection of your best work b) a bank account c) a password
2. A client brief tells you: a) the client's needs and deadline b) your marks c) nothing
3. If you cannot meet a deadline: a) disappear b) tell the client early and honestly c) send someone else's work
4. Who should approve your contacts? a) a stranger b) a parent or guardian c) nobody
5. Using AI in a project: a) hide it b) say clearly how it helped c) claim it is all yours

**B. Short answers (9)**
1. Why do most platforms set an age limit? (3)
2. Write three questions to ask a client before designing a logo. (3)
3. Give three safety rules for online work. (3)

**C. Write a short, polite delivery message for a finished poster (6)**

---
### Answer Key
A: 1) a 2) a 3) b 4) b 5) b
B: 1) contracts, payments and protecting minors (3) 2) colours, text, size/use, deadline (3) 3) parent approval, no personal info, no payments without parent (3)
C: greeting, what is delivered, invite feedback, thanks (6)

@@ Bias, privacy and copyright
[[DOC:lesson_plan]]
# Responsible AI: Bias, Privacy and Copyright
**Grade 9 · AI & Digital Skills · Responsible AI · 35 minutes**

> **Big idea:** responsible AI users ask three questions: **Is it fair?** (bias), **Is it safe?** (privacy) and **Is it mine to use?** (copyright). AI learns from human data, so it can copy human unfairness; it can leak what we type; and it can produce work that copies others. **Check facts, protect data, respect creators.**

## Goals: students can
- explain bias, privacy and copyright with examples
- apply a three-question checklist before using AI output

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | "Draw a doctor": who did you picture? | Share |
| 4–8 | Hook | How that habit enters AI data | Discuss |
| 8–16 | Teach | Bias, privacy, copyright | Copy |
| 16–27 | Practice | Case cards | Groups |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Bias:** if training data shows mostly one group in a role, AI may assume others cannot do it. Test with different examples and report unfair results.
2. **Privacy:** do not type full names, addresses, phone numbers, photos of others or school records into AI tools.
3. **Copyright:** writers, artists and musicians own their work. Do not copy and present it as yours; use free-licensed material and credit it.
4. **Check facts:** AI can be confidently wrong; confirm with trusted sources.
5. **Checklist:** Fair? Safe? Mine to use? Checked? Only then use or share.

## Mind map
```mindmap
Responsible AI
- Bias
  - test fairly
- Privacy
  - no personal data
- Copyright
  - credit creators
- Facts
  - verify
```

## Exit ticket
1. Give one example each of a bias, privacy and copyright problem.

[[DOC:worksheet:standard]]
# Worksheet: Bias, Privacy and Copyright
Name: ______  Date: ______  Total Marks: 15

**A. Which issue: Bias, Privacy, Copyright or Fact-check? (5)**
1. Uploading a friend's photo to an AI app without asking. 2. An AI image tool shows only men as engineers. 3. Using a song in your video without permission. 4. AI gives a wrong date for Independence Day. 5. Pasting your school ID number into a chatbot.

**B. Rewrite each action responsibly (6)**
1. Copying an AI essay word for word. 2. Sharing a classmate's marks in a prompt. 3. Using an online picture without credit.

**C. Make a 4-point AI checklist poster for your class (4)**

---
### Answer Key
A: 1) Privacy 2) Bias 3) Copyright 4) Fact-check 5) Privacy
B: write in own words and credit AI help; remove names and marks; use free-licensed images with credit (2 each)
C: Fair? Safe? Mine to use? Checked? (1 each)

[[DOC:homework]]
# Homework: Responsible AI
Name: ______  Date: ______

1. Find one news story (with a parent) about AI being unfair, leaking data or copying work. Summarise it in four sentences.

2. Write three rules your family could follow when using AI apps.

---
### Answer Key
1: real issue, clear summary.
2: e.g. no personal info, check facts, credit creators.

[[DOC:test]]
# Test: Bias, Privacy and Copyright
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. AI bias often comes from: a) unbalanced training data b) the screen c) the keyboard
2. Safe to type into an AI tool: a) your address b) a general science question c) a friend's phone number
3. Copyright protects: a) creators' work b) only websites c) nothing online
4. AI facts should be: a) trusted fully b) verified with sources c) ignored
5. A fair way to use a free image: a) claim it as yours b) follow its licence and credit it c) edit out the name

**B. Explain with an example (9)**
1. Bias (3) 2. Privacy (3) 3. Copyright (3)

**C. Case: a school wants an AI tool to pick students for a team using past data. List two risks and two safeguards. (6)**

---
### Answer Key
A: 1) a 2) b 3) a 4) b 5) b
B: definition 1 + example 2 each
C: risks: past bias repeated, private data exposed; safeguards: human decides, check fairness, protect data (6)
