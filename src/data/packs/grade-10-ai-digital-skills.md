## Grade 10 | AI & Digital Skills

@@ Python: files and simple data analysis
[[DOC:lesson_plan]]
# Python: Files and Simple Data Analysis
**Grade 10 · AI & Digital Skills · Programming · 35 minutes**

> **Big idea:** real data lives in **files**. A **CSV** file is a table saved as text, one row per line, values separated by commas. Python can **open** it, **read** every row, and **analyse** it: total, average, highest, how many pass. This is the first step of every AI project.

## Goals: students can
- read a CSV file with `csv.DictReader` and loop through its rows
- calculate an average and a count, and write a result to a new file

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Show a marks table in a spreadsheet, then the same file in Notepad | Spot the commas |
| 4–8 | Hook | "Average of 500 rows by hand?" | Discuss |
| 8–16 | Teach | open, DictReader, loop, int() | Copy |
| 16–27 | Practice | Analyse `marks.csv` (invented sample data) | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **The file** `marks.csv` (invented names, never real student data):
```
name,marks
Ali,72
Sara,85
Bilal,64
Hina,91
```
2. **Read it:**
```
import csv
with open("marks.csv") as f:
    rows = list(csv.DictReader(f))
```
Each row is a dictionary: `rows[0]` → `{"name": "Ali", "marks": "72"}`.
3. **Numbers come as text**, so convert: `int(r["marks"])`.
4. **Analyse:**
```
total = 0
for r in rows:
    total += int(r["marks"])
print(total / len(rows))    # 312 / 4 = 78.0
```
5. **Write a result:** `with open("report.txt", "w") as out:` then `out.write("Average: 78.0")`. `"w"` creates or overwrites; `"a"` adds to the end.

## Mind map
```mindmap
Files and data
- CSV
  - rows and commas
  - header line
- Read
  - open, DictReader
  - int()
- Analyse
  - total, average
  - max, count
- Write
  - "w" or "a"
```

## Exit ticket
1. Using the file above, write code that counts how many students scored more than 80. (Answer: 2)

[[DOC:worksheet:standard]]
# Worksheet: Files and Data Analysis
Name: ______  Date: ______  Total Marks: 15

`sales.csv` (invented data):
```
day,cups
Mon,12
Tue,18
Wed,9
Thu,21
```

**A. Answer (6)**
1. How many data rows? 2. What is the header? 3. Total cups? 4. Average cups per day? 5. Which day sold most? 6. Type of `r["cups"]` before `int()`?

**B. Fill the gaps (5)**
```
import ____
with open("sales.csv") as f:
    rows = list(csv.__________(f))
best = rows[0]
for r in rows:
    if int(r["cups"]) > int(best["____"]):
        best = __
print(best["____"])
```

**C. Write two lines that save "Total: 60" into `summary.txt` (4)**

---
### Answer Key
A: 1) 4 2) day,cups 3) 60 4) 15 5) Thu 6) string/text (1 each)
B: csv, DictReader, cups, r, day (1 each)
C: `with open("summary.txt", "w") as out:` (2) and indented `out.write("Total: 60")` (2)

[[DOC:homework]]
# Homework: Files and Data Analysis
Name: ______  Date: ______

1. Make a CSV of 7 days of your own sleep hours (invented is fine). Write a program that prints the average and the shortest night.

2. Explain in 3 lines why we use invented data, not real student records, for practice.

---
### Answer Key
1: header line, 7 rows; loop with `int()` or `float()`, `sum/len`, `min()` or a comparison loop.
2: privacy of children's data; school rules; no harm if the file is shared or lost.

[[DOC:test]]
# Test: Files and Data Analysis
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. CSV stands for: a) Computer Saved Values b) Comma-Separated Values c) Code Script Version
2. Opening a file with `"w"`: a) adds to the end b) only reads c) creates or overwrites
3. `csv.DictReader` gives each row as a: a) dictionary b) number c) list of files
4. Values read from a CSV are first: a) integers b) text c) booleans
5. To add a line without deleting old content, open with: a) `"r"` b) `"a"` c) `"w"`

**B. Use this file (6)**
```
item,price
pen,30
copy,80
bag,950
```
1. Number of rows 2. Total price 3. Average price (to 2 d.p.) 4. Most expensive item 5. Items under 100 6. Code to convert one price to a number

**C. Programs (9)**
1. Write a full program that reads `price.csv` above and prints the total. (5)
2. Add code to save the total in `total.txt`. (2)
3. Give one reason data analysis is needed before building an AI model. (2)

---
### Answer Key
A: 1) b 2) c 3) a 4) b 5) b
B: 1) 3 2) 1060 3) 353.33 4) bag 5) 2 (pen, copy) 6) `int(r["price"])` (1 each)
C: 1) import csv, open, DictReader, loop with int(), print (5) 2) open "w", write (2) 3) e.g. find errors, missing values or bias in data first (2)

@@ Automating everyday tasks
[[DOC:lesson_plan]]
# Automating Everyday Tasks with Python
**Grade 10 · AI & Digital Skills · Automation · 35 minutes**

> **Big idea:** if a task is **repeated** and follows a **clear rule**, a script can do it in seconds. Renaming 200 photos by hand takes an hour; a 6-line Python loop does it instantly. But automation needs care: **test on a copy first**.

## Goals: students can
- list files in a folder with `os.listdir` and filter them
- rename files with a numbered pattern, using a safe "dry run" first

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Show 8 photos named IMG_4831.jpg etc. | "What is wrong?" |
| 4–8 | Hook | "Rename 200 of these by hand?" | Estimate time |
| 8–16 | Teach | os.listdir, endswith, f-string, rename | Copy |
| 16–27 | Practice | Dry run on a practice folder | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Is it worth automating?** Ask: Is it repeated? Is there a rule? Is a mistake easy to undo?
2. **See the files:**
```
import os
files = sorted(os.listdir("photos"))
```
3. **Choose the new name:** `f"trip_{n:03}.jpg"` → for n = 5 gives `trip_005.jpg` (3 digits, leading zeros, so files sort correctly).
4. **Dry run first** (only print, change nothing):
```
n = 1
for name in files:
    if name.endswith(".jpg"):
        print(name, "->", f"trip_{n:03}.jpg")
        n += 1
```
5. **Then rename** (on a copy of the folder): replace the print with
`os.rename(os.path.join("photos", name), os.path.join("photos", f"trip_{n:03}.jpg"))`

## Mind map
```mindmap
Automation
- When?
  - repeated
  - clear rule
- Steps
  - list files
  - filter
  - new name
- Safety
  - copy first
  - dry run
```

## Exit ticket
1. What does `f"report_{7:03}.txt"` produce, and why do we do a dry run first?

[[DOC:worksheet:standard]]
# Worksheet: Automating Tasks
Name: ______  Date: ______  Total Marks: 15

**A. Outputs (5)**
1. `f"{4:03}"` 2. `f"{12:03}"` 3. `"cat.jpg".endswith(".jpg")` 4. `"notes.txt".endswith(".jpg")` 5. `sorted(["b.jpg", "a.jpg"])`

**B. Automate or not? Give a reason (4)**
1. Making 300 certificates with different names 2. Choosing the best photo for the yearbook 3. Renaming 50 scanned pages 4. Replying to a sad friend

**C. Fill the gaps (6)**
```
import __
n = 1
for name in sorted(os.______("scans")):
    if name.________(".png"):
        print(name, "->", f"page_{n:___}.png")
        n __ 1
```
What does this program change on the disk?

---
### Answer Key
A: 1) 004 2) 012 3) True 4) False 5) ['a.jpg', 'b.jpg'] (1 each)
B: 1) yes, repeated rule 2) no, needs human judgement 3) yes 4) no, needs care and empathy (1 each)
C: os, listdir, endswith, 03, += (1 each); nothing, it is a dry run that only prints (1)

[[DOC:homework]]
# Homework: Automating Tasks
Name: ______  Date: ______

1. List three repeated tasks at home or school that could be automated, and one that should never be.

2. Write a dry-run program that prints new names `class10_001.txt`, `class10_002.txt`… for every `.txt` file in a folder.

---
### Answer Key
1: e.g. renaming files, making timetables, sending reminders; never: personal or emotional decisions.
2: import os, sorted listdir, endswith(".txt"), print with f"class10_{n:03}.txt", n += 1.

[[DOC:test]]
# Test: Automating Tasks
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. `os.listdir("x")` returns: a) the names of files in x b) file sizes c) a new folder
2. A "dry run" means: a) deleting files b) printing what would happen without changing anything c) running twice
3. `f"{9:03}"` gives: a) 9 b) 900 c) 009
4. Best task to automate: a) writing a condolence message b) renaming 400 files c) judging an art contest
5. Before running a rename script you should: a) back up or copy the folder b) delete the originals c) turn off the computer

**B. Short answers (6)**
1. Give three questions to ask before automating a task. (3)
2. Why do numbers with leading zeros sort better? (3)

**C. Program (9)**
Write a program that renames every `.jpg` in folder `trip` to `trip_001.jpg`, `trip_002.jpg`, … Include a dry-run version and the real version.

---
### Answer Key
A: 1) a 2) b 3) c 4) b 5) a
B: 1) repeated? clear rule? easy to undo? (3) 2) text sorts by characters, so "10" comes before "2"; "002" and "010" sort correctly (3)
C: import os (1), sorted listdir (1), endswith filter (1), counter (1), f-string name (1), dry-run print (2), os.rename with paths (2)

@@ Building a simple chatbot flow
[[DOC:lesson_plan]]
# Building a Simple Chatbot Flow
**Grade 10 · AI & Digital Skills · AI Applications · 35 minutes**

> **Big idea:** a simple **FAQ chatbot** is a **flow**: greet → read the question → look for a **keyword** → reply → if nothing matches, **hand over to a human**. Good bots are honest about being bots and never collect children's personal data.

## Goals: students can
- draw a chatbot flowchart with a fallback path
- code a keyword-matching bot with a dictionary

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | "What do parents ask the office in admission week?" | List 5 questions |
| 4–8 | Hook | Teacher plays the bot; class asks questions | Role-play |
| 8–16 | Teach | Flowchart, keywords, fallback, code | Copy |
| 16–27 | Practice | Build the admissions FAQ bot (sample answers) | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Flow:** Start → greet → ask → match keyword? yes → answer; no → "Please contact the office" → anything else? → end.
2. **Keywords → answers** (sample answers, the school must write the real ones):
```
faq = {"fee": "Fee details are on the school notice board.",
       "timing": "School runs 8:00 am to 1:30 pm.",
       "uniform": "Uniform list is available at the office."}
```
3. **Match:**
```
q = input("Ask a question: ").lower()
found = False
for key in faq:
    if key in q:
        print(faq[key])
        found = True
if not found:
    print("Sorry, please contact the office.")
```
4. **Rule-based vs AI bot:** ours only knows its keywords; an AI bot understands many phrasings but can make mistakes, so answers need checking.
5. **Rules for good bots:** say "I am a bot", keep a human contact, never ask for a child's name, CNIC or photos.

## Mind map
```mindmap
FAQ chatbot
- Flow
  - greet
  - match keyword
  - fallback
- Code
  - dictionary
  - lower()
  - loop
- Good practice
  - honest bot
  - human handover
  - no child data
```

## Exit ticket
1. What does the bot print for "When does SCHOOL TIMING start?" and why does `lower()` matter?

[[DOC:worksheet:standard]]
# Worksheet: Chatbot Flow
Name: ______  Date: ______  Total Marks: 15

Use the `faq` dictionary and code from the lesson.

**A. What does the bot reply? (5)**
1. "what is the fee" 2. "Uniform colour?" 3. "Is there a bus?" 4. "FEE and TIMING please" 5. "hello"

**B. Flowchart (5)**
Draw a flowchart for the bot with: start, input, decision "keyword found?", two outputs, end.

**C. Improve the bot (5)**
1. Add a keyword "bus" with a sample answer. (2) 2. Name one question the bot must never ask. (1) 3. Why must a human contact always be given? (2)

---
### Answer Key
A: 1) fee answer 2) uniform answer 3) "Sorry, please contact the office." 4) both fee and timing answers 5) fallback (1 each)
B: start, input, decision diamond, yes → answer, no → fallback, end (5)
C: 1) `faq["bus"] = "..."` (2) 2) e.g. child's full name, address, CNIC, photo (1) 3) bots cannot handle every case; people need real help (2)

[[DOC:homework]]
# Homework: Chatbot Flow
Name: ______  Date: ______

1. Design an FAQ bot for the school library: 5 keywords with answers, plus a fallback message.

2. Draw its flowchart on one page.

---
### Answer Key
1: e.g. timing, borrow, return, fine, lost; fallback "Please ask the librarian".
2: start, input, decision, answers, fallback, end.

[[DOC:test]]
# Test: Chatbot Flow
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. A fallback reply is used when: a) no keyword matches b) the bot crashes c) the user says hello
2. `"Fee?".lower()` gives: a) "FEE?" b) "fee?" c) "Fee"
3. A rule-based bot understands: a) every language b) emotions c) only its keywords
4. A good school bot should: a) collect students' photos b) hide that it is a bot c) give a human contact
5. In `faq["timing"]`, "timing" is a: a) key b) value c) loop

**B. Trace (6)**
For the input "uniform and fee", list everything the bot prints, in order, and explain why.

**C. Design (9)**
Write a complete keyword bot for a school canteen with 3 keywords, a fallback and a greeting. (6) Give two safety rules for it. (3)

---
### Answer Key
A: 1) a 2) b 3) c 4) c 5) a
B: fee answer then uniform answer (dictionary order: fee, timing, uniform), no fallback because found is True (6)
C: greeting, dict with 3 keys, input().lower(), loop with found flag, fallback (6); e.g. honest bot, no personal data, human contact (3)

@@ Advanced prompting and evaluation
[[DOC:lesson_plan]]
# Advanced Prompting and Evaluating AI Answers
**Grade 10 · AI & Digital Skills · Prompt Engineering · 35 minutes**

> **Big idea:** a strong prompt gives the AI a **role, context, task, examples and format**. But a good prompt is only half the job: we must **evaluate** every answer for **accuracy, relevance, clarity and safety**, and check facts with a trusted source.

## Goals: students can
- improve a weak prompt using five parts
- score two AI answers with a rubric and pick the better one with reasons

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Weak prompt: "tell me about water" | Predict the answer |
| 4–8 | Hook | Two printed AI answers to one question | Which is better? |
| 8–16 | Teach | 5-part prompt, few-shot, rubric | Copy |
| 16–27 | Practice | Rewrite prompts; score answers A and B | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Five parts (R-C-T-E-F):** **R**ole ("You are a Grade 10 science tutor"), **C**ontext ("for students in Haripur, simple English"), **T**ask ("explain the water cycle"), **E**xample ("like: evaporation = water turning into vapour"), **F**ormat ("5 bullet points, under 80 words").
2. **Few-shot:** give 1–2 worked examples, the AI copies the pattern.
3. **Step by step:** for maths or reasoning, ask "show each step", then check each step yourself.
4. **Evaluate with a rubric** (score 1–3 each): Accuracy, Relevance, Clarity, Completeness, Safety. Total out of 15.
5. **Verify:** check facts in a textbook or official site. AI can sound confident and still be wrong. Improve the prompt and try again (iterate).

## Mind map
```mindmap
Prompt and evaluate
- Prompt parts
  - role, context
  - task, example
  - format
- Techniques
  - few-shot
  - step by step
- Evaluate
  - rubric /15
  - verify facts
  - iterate
```

## Exit ticket
1. Rewrite "make a quiz" using all five parts.

[[DOC:worksheet:standard]]
# Worksheet: Prompting and Evaluation
Name: ______  Date: ______  Total Marks: 15

**A. Name the part (R, C, T, E or F) (5)**
1. "in a table with two columns" 2. "You are a history teacher" 3. "list three causes of floods" 4. "for Grade 6 students in KP" 5. "Example: Q: 2+3? A: 5"

**B. Compare two answers (6)**
Question: "How many bones in an adult human body?"
Answer A: "About 206 bones. Babies are born with more (around 270) that fuse as they grow."
Answer B: "Humans have 300 bones, which is why we are so flexible!"
Score each for Accuracy and Clarity (1–3) and say which is better and why.

**C. Fix this prompt with all five parts (4)**
"write about pollution"

---
### Answer Key
A: 1) F 2) R 3) T 4) C 5) E (1 each)
B: A: accuracy 3, clarity 3; B: accuracy 1 (wrong number, wrong reason), clarity 2; A is better, correct and explains (6)
C: role, context, task, example, format present (4; 1 mark lost per missing part, minimum 0)

[[DOC:homework]]
# Homework: Prompting and Evaluation
Name: ______  Date: ______

1. Write a weak and a strong prompt for the same task. List what you added.

2. Make your own 5-row evaluation rubric card that you can keep in your notebook.

---
### Answer Key
1: strong prompt includes role, context, task, example, format.
2: accuracy, relevance, clarity, completeness, safety, each 1–3.

[[DOC:test]]
# Test: Prompting and Evaluation
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. Giving the AI one or two worked examples is called: a) zero-shot b) few-shot c) fine-tuning
2. "Answer in under 50 words" is the: a) role b) format c) context
3. The best way to check an AI fact: a) ask the same AI again b) trust it if it sounds confident c) check a trusted source
4. Changing the prompt and trying again is: a) iterating b) copying c) hacking
5. Which is NOT a rubric criterion from the lesson? a) accuracy b) length of the AI's name c) safety

**B. Short answers (6)**
1. Why should you ask an AI to "show each step" in a maths problem? (3)
2. Give two reasons an AI answer could be unsafe or unsuitable for students. (3)

**C. Prompt design (9)**
Write a five-part prompt asking an AI to make a 5-question Urdu vocabulary quiz for Grade 7. (5) Then write the rubric you would use to judge the answer. (4)

---
### Answer Key
A: 1) b 2) b 3) c 4) a 5) b
B: 1) to check every step and catch mistakes (3) 2) e.g. wrong facts, adult content, bias, personal data requests (3)
C: R-C-T-E-F all present (5); four or five criteria with scale (4)

@@ Capstone project planning
[[DOC:lesson_plan]]
# Capstone Project Planning
**Grade 10 · AI & Digital Skills · Capstone · 35 minutes**

> **Big idea:** a good project starts with a **real problem** and **real users**, not with a cool tool. Plan in five boxes: **Problem → Users → Solution → Plan → Demo**. Build the **smallest working version** first, then improve.

## Goals: students can
- write a one-sentence problem statement and describe the users
- plan a minimum working version, a 4-week timeline and a demo

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | "What small problem annoys you at school?" | List 3 |
| 4–8 | Hook | Example: lost & found items never returned | Discuss |
| 8–16 | Teach | Five-box planner, MVP, timeline | Copy |
| 16–27 | Practice | Teams fill the planner for their idea | Teams of 3 |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Problem:** "[Users] struggle to [do something] because [reason]." Example: "Students lose items because there is no place to report found things."
2. **Users:** who has the problem? Talk to 3–5 of them before building.
3. **Solution and MVP:** the smallest version that works. Example: a shared spreadsheet + a notice-board QR code, not a full app.
4. **Plan:** Week 1 research, Week 2 build MVP, Week 3 test with users, Week 4 improve + demo. Give each team member a role.
5. **Demo and measure:** a 2-minute demo; success measure, e.g. "8 of 10 found items returned in a month". No real student data in the project.

## Mind map
```mindmap
Capstone plan
- Problem
  - one sentence
- Users
  - talk to them
- Solution
  - MVP first
- Plan
  - 4 weeks
  - roles
- Demo
  - success measure
```

## Exit ticket
1. Write your team's problem statement using the sentence pattern.

[[DOC:worksheet:standard]]
# Worksheet: Capstone Planner
Name: ______  Date: ______  Total Marks: 15

**A. Good or weak problem statement? Why? (4)**
1. "I want to make an AI app." 2. "Grade 6 students forget homework because the diary is often left at school." 3. "Technology is good." 4. "Parents miss school notices because paper notes get lost."

**B. Fill the five boxes for your project (5)**
Problem: ______ Users: ______ Solution (MVP): ______ Plan (4 weeks): ______ Demo: ______

**C. Short answers (6)**
1. What is an MVP? Give an example. (2) 2. Why talk to users before building? (2) 3. Write one measurable success target. (2)

---
### Answer Key
A: 1) weak, a tool not a problem 2) good, users + problem + reason 3) weak, too vague 4) good (1 each)
B: all five boxes sensibly filled (1 each)
C: 1) smallest version that works, e.g. spreadsheet before app (2) 2) to solve a real need and avoid wasted work (2) 3) a number and a time, e.g. "70% of users use it weekly for a month" (2)

[[DOC:homework]]
# Homework: Capstone Planner
Name: ______  Date: ______

1. Interview 3 possible users (family or classmates) about your problem. Write their answers in short notes (no full names).

2. Draw a 4-week timeline with roles for each team member.

---
### Answer Key
1: three short notes, first names or initials only, key needs found.
2: four weeks with tasks and a named role per member.

[[DOC:test]]
# Test: Capstone Planning
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. A project should start with: a) the newest tool b) a real problem c) a logo
2. MVP means: a) Most Valuable Player b) Many Video Projects c) Minimum Viable Product
3. A measurable target has: a) a number and a time b) a colour c) only a wish
4. Before building, you should: a) talk to users b) buy software c) skip planning
5. Using real student records in a school project is: a) required b) not allowed without proper permission c) always fine

**B. Short answers (6)**
1. Turn "help the environment" into a proper problem statement. (3)
2. Why build the smallest version first? (3)

**C. Full plan (9)**
Plan a capstone for this problem: "Students in the library cannot find books because there is no catalogue." Give users, MVP, 4-week plan, demo and a success measure.

---
### Answer Key
A: 1) b 2) c 3) a 4) a 5) b
B: 1) e.g. "Our canteen throws away plastic bottles daily because there is no recycling bin." (3) 2) faster feedback, less waste, find mistakes early (3)
C: users (1), MVP e.g. spreadsheet catalogue with search (2), 4-week plan (3), demo (1), measure e.g. "find a book in under 2 minutes" (2)

@@ Portfolio and freelancing preparation (supervised)
[[DOC:lesson_plan]]
# Portfolio and Freelancing Preparation (Supervised)
**Grade 10 · AI & Digital Skills · Digital Skills · 35 minutes**

> **Big idea:** a **portfolio** shows what you can do. Freelancing means selling a skill to clients online, but most platforms accept **adults only**, so at school age we **prepare**: build skills, a portfolio, learn pricing and **scam safety**, always with a parent's supervision. Nobody can promise income.

## Goals: students can
- plan a portfolio of 3–5 best projects with clear descriptions
- estimate a fair price and spot four common scam signs

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | "Which of your projects are you proudest of?" | Share |
| 4–8 | Hook | Two portfolio pages: messy vs clear | Compare |
| 8–16 | Teach | Portfolio, pricing, age rules, scams | Copy |
| 16–27 | Practice | Plan your portfolio; scam-or-safe cards | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Portfolio:** 3–5 best works (poster, video, website, code). For each: title, problem, your role, tools used, result, a picture.
2. **Age rules:** read each platform's own terms; many require users to be 18+. Under 18: practise with school, family and community projects; any account and money are handled by a parent.
3. **Pricing basics:** price = hours × hourly rate + costs. Example: 4 hours × Rs 500 + Rs 200 costs = **Rs 2,200**. Beginners charge less while building reviews.
4. **Scam signs:** asks you to pay to get work; asks for passwords, OTP or CNIC pictures; wants payment outside the platform; promises big money for little work.
5. **Golden rules:** never share passwords or OTP, deliver honest work, use AI tools openly and check their output, tell a parent before any deal.

## Mind map
```mindmap
Freelancing prep
- Portfolio
  - 3 to 5 works
  - role and tools
- Rules
  - age limits
  - parent supervision
- Pricing
  - hours x rate + costs
- Scam signs
  - pay to work
  - OTP, password
```

## Exit ticket
1. Calculate the price for 6 hours at Rs 400 per hour with Rs 300 costs, and name two scam signs.

[[DOC:worksheet:standard]]
# Worksheet: Portfolio and Freelancing Prep
Name: ______  Date: ______  Total Marks: 15

**A. Scam or safe? (5)**
1. "Pay Rs 2,000 registration to get typing jobs." 2. A client pays through the platform after you deliver. 3. "Send me the OTP on your phone to verify." 4. "Earn Rs 50,000 a day from home, no skill needed!" 5. Your teacher asks you to design a poster for the school fair.

**B. Pricing (4)**
1. 5 hours × Rs 600 + Rs 400 costs = ? 2. A logo takes 3 hours; your rate is Rs 700; no costs. Price?

**C. Portfolio entry (6)**
Write a portfolio entry for one of your projects with: title, problem, your role, tools, result, picture idea.

---
### Answer Key
A: 1) scam 2) safe 3) scam 4) scam 5) safe (1 each)
B: 1) Rs 3,400 (2) 2) Rs 2,100 (2)
C: six parts present (1 each)

[[DOC:homework]]
# Homework: Portfolio and Freelancing Prep
Name: ______  Date: ______

1. With a parent, list three skills you could offer one day and one project for each to put in your portfolio.

2. Make a "Scam Safety" poster with five warning signs.

---
### Answer Key
1: three skills (e.g. poster design, video editing, simple websites) with a matching project each; signed by parent.
2: pay-to-work, password/OTP, off-platform payment, too-good-to-be-true, pressure to hurry.

[[DOC:test]]
# Test: Portfolio and Freelancing Prep
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. A portfolio should show: a) every file you ever made b) your 3–5 best works c) only certificates
2. Before joining a freelancing platform you should: a) read its age rules and terms b) use a friend's account c) hide it from parents
3. Someone asks for your OTP. You: a) send it quickly b) send half c) never share it
4. 2 hours × Rs 800 + Rs 100 = a) Rs 1,700 b) Rs 1,600 c) Rs 900
5. "Guaranteed income" offers are: a) always true b) a warning sign c) required by law

**B. Short answers (6)**
1. Why do platforms set age limits, and what can students do before they qualify? (3)
2. Give three details every portfolio entry needs. (3)

**C. Case (9)**
Hamza, 15, gets a message: "Edit 5 videos, get Rs 30,000. First pay Rs 1,500 for software." Explain the warning signs (3), what he should do (3), and a safe way to build his video skills (3).

---
### Answer Key
A: 1) b 2) a 3) c 4) a 5) b
B: 1) to protect minors and meet laws; practise, learn, build a portfolio under supervision (3) 2) any three of title, problem, role, tools, result, picture (3)
C: pay-first, unrealistic money, stranger contact (3); do not pay, tell a parent, block/report (3); school/family projects, free tutorials, portfolio (3)

@@ Ethics, law and careers in AI
[[DOC:lesson_plan]]
# Ethics, Law and Careers in AI
**Grade 10 · AI & Digital Skills · Responsible AI · 35 minutes**

> **Big idea:** AI must be **fair, transparent, private, safe and accountable**. Laws protect people online, and personal data must be guarded. AI changes **tasks** inside jobs; people who keep **learning** and **thinking critically** find new careers.

## Goals: students can
- explain five principles of responsible AI with examples
- name three AI-related careers and the skills they need

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | "An app shares your photos without asking. Fair?" | Discuss |
| 4–8 | Hook | Case: a hiring AI trained on old, unfair data | Predict |
| 8–16 | Teach | 5 principles, data protection, careers | Copy |
| 16–27 | Practice | Case cards: which principle is broken? | Groups |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Five principles:** **Fairness** (no bias against groups), **Transparency** (say when AI is used and how it decides), **Privacy** (collect only needed data, with permission), **Safety** (test before use), **Accountability** (a human is responsible).
2. **Bias:** an AI learns from data. If old data was unfair, the AI repeats it. Fix: check and balance the data, test results for each group.
3. **Law in Pakistan:** the Prevention of Electronic Crimes Act (PECA) 2016 covers online crimes such as unauthorised access and online harassment. Rules on personal data change, so the teacher checks the current official position.
4. **Protect data:** share minimum data, strong passwords, never post others' pictures or details without permission; children's data needs a guardian's consent.
5. **Careers:** data analyst, machine-learning engineer, AI product designer, AI ethics and policy officer, and AI-assisted roles in medicine, farming and teaching. Skills: maths, coding, communication, ethics, lifelong learning.

## Mind map
```mindmap
Responsible AI
- Principles
  - fairness
  - transparency
  - privacy
  - safety
  - accountability
- Law
  - PECA 2016
  - data protection
- Careers
  - data analyst
  - ML engineer
  - ethics officer
```

## Exit ticket
1. Name the principle broken: "A face-recognition app works well for some skin tones and badly for others."

[[DOC:worksheet:standard]]
# Worksheet: Ethics, Law and Careers
Name: ______  Date: ______  Total Marks: 15

**A. Which principle is broken? (5)**
1. A chatbot pretends to be a human. 2. An app collects contacts it does not need. 3. Nobody takes responsibility when an AI makes a wrong decision. 4. A self-driving cart was never tested in rain. 5. A loan AI rejects everyone from one area.

**B. Careers (4)**
Match each task to a career: (data analyst, ML engineer, AI ethics officer, AI-assisted doctor)
1. Checks an AI for bias 2. Builds and trains a model 3. Finds patterns in sales data 4. Uses AI to read X-rays and makes the final call

**C. Short answers (6)**
1. How can biased data be fixed? (2) 2. Give two ways to protect your personal data. (2) 3. Does AI replace whole jobs or tasks? Explain. (2)

---
### Answer Key
A: 1) transparency 2) privacy 3) accountability 4) safety 5) fairness (1 each)
B: 1) AI ethics officer 2) ML engineer 3) data analyst 4) AI-assisted doctor (1 each)
C: 1) check, balance and test the data for every group (2) 2) e.g. strong passwords, share minimum data, privacy settings (2) 3) mostly tasks; people who learn new skills move to new roles (2)

[[DOC:homework]]
# Homework: Ethics, Law and Careers
Name: ______  Date: ______

1. Interview an adult about how AI or computers changed their work. Write 5 lines.

2. Choose one AI career and list the subjects and skills you need for it.

---
### Answer Key
1: five lines on tasks changed, new skills, benefits and worries.
2: e.g. data analyst: maths, statistics, Python, communication.

[[DOC:test]]
# Test: Ethics, Law and Careers
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. Telling users that AI is being used is: a) transparency b) safety c) speed
2. An AI repeats unfairness found in its training data. This is: a) privacy b) bias c) accuracy
3. PECA 2016 in Pakistan deals with: a) traffic rules b) online/electronic crimes c) exam boards
4. Collecting only the data you need supports: a) privacy b) bias c) advertising
5. A key skill for future AI careers: a) memorising only b) lifelong learning c) avoiding maths

**B. Short answers (6)**
1. Explain accountability in AI with an example. (3)
2. Why do children's data need a guardian's consent? (3)

**C. Essay (9)**
"AI will take all our jobs." Agree or disagree, using the principles, careers and skills from the lesson.

---
### Answer Key
A: 1) a 2) b 3) b 4) a 5) b
B: 1) a named person or company is responsible for AI decisions, e.g. a doctor confirms an AI diagnosis (3) 2) children may not understand risks; law and safety require adult permission (3)
C: clear position (2), tasks vs jobs (2), new careers (2), skills/learning (2), conclusion (1)
