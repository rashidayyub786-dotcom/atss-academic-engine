## Grade 6 | AI & Digital Skills

@@ Scratch projects: a quiz game
[[DOC:lesson_plan]]
# Scratch Project: A Quiz Game
**Grade 6 · AI & Digital Skills · Programming · 35 minutes**

> **Big idea:** a quiz game **asks** a question, **waits** for the answer, **checks** it with **if-then-else**, and keeps a **score** in a variable. With just these four ideas you can build a real game that friends can play.

## Goals: students can
- use ask-and-wait and the answer block
- check an answer with if-then-else
- keep score with a variable

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Quick oral quiz: 3 questions | Answer |
| 4–8 | Hook | How would a computer know if you are right? | Discuss |
| 8–16 | Teach | Build Q1 step by step on the projector | Copy blocks |
| 16–27 | Practice | Add 3 more questions and a score | Pairs (lab or paper) |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Start:** when green flag clicked → **set score to 0**.
2. **Ask:** **ask "Capital of Pakistan?" and wait**. The reply is stored in **answer**.
3. **Check:** **if answer = Islamabad then** say "Correct!" and **change score by 1**, **else** say "Oops, it is Islamabad".
4. **Repeat** for more questions.
5. **End:** **say join "Your score: " score**.

## Mind map
```mindmap
Quiz game
- Start
  - score = 0
- Ask
  - ask and wait
  - answer block
- Check
  - if-then-else
- Score
  - change by 1
- End
  - say score
```

## Let's practise
1. Block that stores the reply: **answer**
2. Block to add a point: **change score by 1**
3. Block for two paths: **if-then-else**

## Think deeper
- How could you make the game accept both "islamabad" and "Islamabad"?

## Exit ticket
1. Why do we set score to 0 at the start?
2. What does "else" do?
3. Write the blocks for one question.

[[DOC:worksheet:standard]]
# Worksheet: Quiz Game Blocks
Name: ______  Date: ______  Total Marks: 15

**A. Put the blocks in order (5)**
- change score by 1
- when green flag clicked
- ask "5 × 6?" and wait
- set score to 0
- if answer = 30 then

**B. Fill in (5)**
1. The user's reply is saved in the ____ block.
2. A ____ stores the score.
3. ____ runs when the answer is wrong.
4. The game starts when the ____ is clicked.
5. To show the score we use the ____ block.

**C. Write blocks for a question about your favourite subject, with a score (5)**

---
### Answer Key
A: when green flag clicked, set score to 0, ask "5 × 6?" and wait, if answer = 30 then, change score by 1
B: 1) answer 2) variable 3) else 4) green flag 5) say
C: ask and wait (1), if-then-else (2), change score (1), say message (1)

[[DOC:homework]]
# Homework: Design Your Quiz
Name: ______  Date: ______

1. Write 5 quiz questions with answers on any topic.
2. Plan what the sprite says for right and wrong answers.

---
### Answer Key
Five clear questions with one-word answers; friendly messages.

[[DOC:test]]
# Test: Scratch Quiz Game
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. Block that waits for typing: (a) say (b) ask and wait (c) move
2. Score is stored in a: (a) costume (b) variable (c) sound
3. if-then-else gives: (a) one path (b) two paths (c) no path
4. "change score by 1" means: (a) add 1 (b) set to 1 (c) delete
5. The reply is in: (a) answer (b) timer (c) x position

**B. Explain why the score must start at 0 (3)**

**C. Find the bug: the score shows 0 even after correct answers. Give two possible reasons (4)**

**D. Write the full blocks for a 2-question quiz with score (8)**

---
### Answer Key
A: 1) b 2) b 3) b 4) a 5) a
B: so old scores from the last game don't carry over (3)
C: "change score" is missing or in the else part; answer spelled differently; set score to 0 inside the question (any two, 2 each)
D: flag (1), set score 0 (1), two ask blocks (2), two if-then-else with change score (2), say score (2)

@@ Training data and bias
[[DOC:lesson_plan]]
# Training Data and Bias
**Grade 6 · AI & Digital Skills · AI Literacy · 35 minutes**

> **Big idea:** AI learns from **examples** called **training data**. If the examples are **too few or one-sided**, the AI makes unfair or wrong guesses. This is called **bias**. A model trained only on cats cannot recognise dogs. Good AI needs **lots of varied, fair examples**.

## Goals: students can
- explain what training data is
- explain how one-sided data causes bias
- suggest ways to make data fairer

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | How did you learn to recognise a mango? | Share |
| 4–8 | Hook | Picture game: "fruit" shown only as red apples | Guess |
| 8–16 | Teach | Training data, testing, bias | Copy |
| 16–27 | Practice | Fix the dataset: cards activity | Groups |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Training data:** many labelled examples, e.g. 1,000 photos marked "cat" or "dog".
2. **Learning:** the AI finds patterns (ears, shape, fur) in the examples.
3. **Testing:** we give new photos to check if it learned well.
4. **Bias:** if all "doctor" photos show men, the AI may wrongly think women can't be doctors.
5. **Fix:** use varied data (different people, places, languages), check results, and let humans review.

## Mind map
```mindmap
AI learning
- Training data
  - labelled examples
- Patterns
  - learned rules
- Testing
  - new examples
- Bias
  - one-sided data
- Fix
  - varied data
  - human checks
```

## Let's practise
1. Photos labelled "cat" or "dog" are **training data**.
2. Unfair results from one-sided data are **bias**.
3. One fix: use **varied** data.

## Think deeper
- A voice assistant understands English well but not Pashto. Why might that be?

## Exit ticket
1. What is training data?
2. Give one example of bias.
3. Give one way to reduce bias.

[[DOC:worksheet:standard]]
# Worksheet: Training Data and Bias
Name: ______  Date: ______  Total Marks: 15

**A. True or False (5)**
1. AI learns from examples.
2. More varied data usually makes AI fairer.
3. AI can never be wrong.
4. Testing uses new examples.
5. Bias means fair and balanced.

**B. Spot the bias (6)**
1. A fruit AI was trained only on red apples. What will it get wrong?
2. A face app was trained mostly on adults. Who might it fail with?
3. A handwriting AI learned only English. What might it fail to read?

**C. You are building an AI to recognise birds of Pakistan. List four kinds of photos you would collect (4)**

---
### Answer Key
A: 1) T 2) T 3) F 4) T 5) F
B: 1) green apples or other fruits (2) 2) children/older people (2) 3) Urdu or other scripts (2)
C: different birds, sizes, colours, places, light, angles (any four)

[[DOC:homework]]
# Homework: Fair Data
Name: ______  Date: ______

1. Find one example in daily life where a decision was unfair because of too little information. Explain how more information would help.

---
### Answer Key
Reasonable example linked to more varied information.

[[DOC:test]]
# Test: Training Data and Bias
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. AI learns from: (a) magic (b) training data (c) electricity only
2. Bias happens when data is: (a) one-sided (b) varied (c) checked
3. Testing uses: (a) the same examples (b) new examples (c) no examples
4. To reduce bias: (a) use varied data (b) use less data (c) skip checks
5. Labels in training data tell the AI: (a) the right answer (b) the price (c) the colour of the screen

**B. Explain how AI learns from examples (4)**

**C. An AI trained only on Lahore roads is used in Gilgit. What problems might happen? (4)**

**D. Plan a fair dataset for a "Pakistani foods" AI: what, how many, and how you will test it (7)**

---
### Answer Key
A: 1) b 2) a 3) b 4) a 5) a
B: given labelled examples, finds patterns, then tested on new ones (4)
C: mountain roads, snow, steep turns not seen; wrong decisions (4)
D: many foods from all provinces (2), many photos each (2), different lighting/plates (1), test on new photos (2)

@@ Role, context, task, format
[[DOC:lesson_plan]]
# Prompting: Role, Context, Task, Format
**Grade 6 · AI & Digital Skills · Prompt Engineering · 35 minutes**

> **Big idea:** a clear prompt gets a better AI answer. Use four parts: **Role** (who the AI should act as), **Context** (background), **Task** (what to do) and **Format** (how the answer should look). Example: "You are a science teacher. My class is Grade 6. Explain photosynthesis. Use 5 bullet points."

## Goals: students can
- name the four parts of a good prompt
- improve a weak prompt
- write their own four-part prompt

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | "Tell me about water." Is that clear? | Discuss |
| 4–8 | Hook | Compare two answers: weak vs clear prompt | Read |
| 8–16 | Teach | Role, Context, Task, Format | Copy |
| 16–27 | Practice | Upgrade 3 weak prompts | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Role:** "You are a friendly maths tutor."
2. **Context:** "I am in Grade 6 and find fractions hard."
3. **Task:** "Explain how to add 1/2 and 1/3."
4. **Format:** "Use 3 short steps and one example."
5. **Safety rule:** never put personal information (full name, address, photos) in a prompt, and use AI only with a teacher or parent.

## Mind map
```mindmap
Good prompt
- Role
  - who AI acts as
- Context
  - background
- Task
  - what to do
- Format
  - bullets, table, steps
- Safety
  - no personal info
```

## Let's practise
1. "Use a table with 2 columns" is **format**.
2. "You are a history teacher" is **role**.
3. "I am preparing for a class quiz" is **context**.

## Exit ticket
1. Name the four parts.
2. Improve: "Tell me about trees."
3. What must you never put in a prompt?

[[DOC:worksheet:standard]]
# Worksheet: Four-Part Prompts
Name: ______  Date: ______  Total Marks: 15

**A. Label each part: Role, Context, Task or Format (4)**
1. "Write 5 quiz questions." 2. "You are a geography teacher." 3. "Put answers in a table." 4. "My class is learning about rivers."

**B. Improve these prompts using all four parts (6)**
1. "Explain fractions." 2. "Write a story."

**C. Which prompt is unsafe? Why? (2)**
(a) "Make a poem about spring." (b) "Here is my home address and phone number, write a letter."

**D. Write a four-part prompt to help you revise for a science test (3)**

---
### Answer Key
A: 1) Task 2) Role 3) Format 4) Context
B: each has role, context, task, format (3 each)
C: (b): shares personal information (2)
D: all four parts present (3)

[[DOC:homework]]
# Homework: Prompt Cards
Name: ______  Date: ______

1. Make 3 prompt cards (Role, Context, Task, Format) for subjects you study.

---
### Answer Key
Three complete four-part prompts; no personal information.

[[DOC:test]]
# Test: Role, Context, Task, Format
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. "Use bullet points" is: (a) role (b) format (c) context
2. "You are a coach" is: (a) role (b) task (c) format
3. "Summarise this paragraph" is: (a) context (b) task (c) role
4. Safe to include: (a) your password (b) your topic (c) your address
5. Clear prompts usually give: (a) better answers (b) worse answers (c) no answers

**B. Explain why context helps AI give a better answer (3)**

**C. Label the parts of: "You are an English teacher. I am in Grade 6. Check my paragraph for mistakes. List them in a table." (4)**

**D. Write two four-part prompts: one for maths practice and one for planning a science project (8)**

---
### Answer Key
A: 1) b 2) a 3) b 4) b 5) a
B: AI knows the level and purpose, so the answer fits (3)
C: role: English teacher; context: Grade 6; task: check paragraph; format: table (1 each)
D: four parts in each (4 + 4)

@@ Collecting and charting class data
[[DOC:lesson_plan]]
# Collecting and Charting Class Data
**Grade 6 · AI & Digital Skills · Data Literacy · 35 minutes**

> **Big idea:** **data** is information we collect, such as votes in a survey. We organise it in a **tally table**, then show it in a **bar chart** so patterns are easy to see. AI also learns from data, so collecting it carefully matters.

![Bar chart of a class survey](figures/g6ai-bar-chart.svg)

## Goals: students can
- collect survey data, make a tally table, and draw and read a bar chart

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Hands up: favourite sport | Vote |
| 4–8 | Hook | How can we show this neatly? | Suggest |
| 8–16 | Teach | Question, tally, table, bar chart | Copy |
| 16–27 | Practice | Own survey of 10 classmates + chart | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Ask a clear question** with set choices: "Which sport do you like most?"
2. **Tally:** one mark per vote, groups of 5.
3. **Frequency table:** write the total for each choice; check the total equals the number of people.
4. **Bar chart:** title, labelled axes, equal gaps, same bar width, a sensible scale.
5. **Read it:** the tallest bar is the most popular; compare and find the difference.

## Mind map
```mindmap
Class data
- Question
  - clear choices
- Tally
  - groups of 5
- Table
  - totals
- Bar chart
  - title, axes, scale
```

## Let's practise
1. Most popular sport in the chart: **cricket**
2. How many more chose football than hockey? **4**
3. Total students: **30**

## Exit ticket
1. Why do we use a tally?
2. What must every bar chart have?
3. Least popular sport in the chart?

[[DOC:worksheet:standard]]
# Worksheet: Class Data
Name: ______  Date: ______  Total Marks: 15

**A. Complete the frequency table (4)**
| Fruit | Tally | Total |
|---|---|---|
| Mango | IIII IIII | |
| Banana | IIII | |
| Apple | IIII II | |
| Orange | III | |

**B. Draw a bar chart from the table, with title and labels (6)**

**C. Answer from your table (5)**
1. Most popular fruit? 2. Least popular? 3. Total students? 4. Mango minus apple = ? 5. One more question you could ask?

---
### Answer Key
A: Mango 9, Banana 4, Apple 7, Orange 3
B: title (1), axes labels (2), correct bar heights (3)
C: 1) Mango 2) Orange 3) 23 4) 2 5) any sensible question

[[DOC:homework]]
# Homework: Family Survey
Name: ______  Date: ______

1. Ask 10 family members or neighbours: "Favourite colour?" Make a tally, table and bar chart.

---
### Answer Key
Tally and table totals equal 10; neat labelled chart.

[[DOC:test]]
# Test: Collecting and Charting Data
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. Tally marks are grouped in: (a) 3s (b) 5s (c) 10s
2. A bar chart needs: (a) a title (b) no labels (c) different bar widths
3. In the class chart, badminton got: (a) 4 (b) 6 (c) 8
4. The tallest bar shows the: (a) least popular (b) most popular (c) total
5. Data means: (a) information collected (b) a computer part (c) a game

**B. Write a good survey question with four choices (3)**

**C. From the class chart: what fraction of students chose cricket? (4)**

**D. Make a frequency table and bar chart for: Red 5, Blue 8, Green 3, Yellow 4 (8)**

---
### Answer Key
A: 1) b 2) a 3) b 4) b 5) a
B: clear question with four set choices (3)
C: 12/30 = 2/5 (4)
D: table (2), title and labels (2), correct bars (4)

@@ Checking AI answers against sources
[[DOC:lesson_plan]]
# Checking AI Answers Against Sources
**Grade 6 · AI & Digital Skills · Responsible AI · 35 minutes**

> **Big idea:** AI can sound sure and still be **wrong**. It may mix up facts or even invent them. So we **check** AI answers against **trusted sources**: the textbook, a teacher, an atlas, or an official website. Two trusted sources agreeing is a good sign.

## Goals: students can
- explain why AI answers must be checked
- name trusted sources
- use a three-step check

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Has a rumour ever fooled you? | Share |
| 4–8 | Hook | An AI-style answer with one wrong fact hidden | Find it |
| 8–16 | Teach | Why AI errs; trusted sources; 3-step check | Copy |
| 16–27 | Practice | Fact-check 5 statements with the textbook | Groups |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Why errors happen:** AI predicts likely words; it does not "know" like a person, and its data can be old or wrong.
2. **Trusted sources:** textbook, teacher, atlas, encyclopaedia, official government or university websites.
3. **Step 1 Find:** pick the key fact (a date, number or name).
4. **Step 2 Compare:** look it up in two trusted sources.
5. **Step 3 Decide:** keep, correct, or remove it. Note the source you used.

## Mind map
```mindmap
Check AI answers
- Why
  - can be wrong
  - old data
- Sources
  - textbook, teacher
  - atlas, official sites
- Steps
  - find fact
  - compare
  - decide
```

## Let's practise
1. AI says "Quaid-e-Azam was born in 1880." Correct date: **25 December 1876**.
2. A trusted source for a map: **atlas**.
3. Step 2 is **compare**.

## Think deeper
- Why is it risky to copy an AI answer straight into your homework?

## Exit ticket
1. Why can AI be wrong?
2. Name two trusted sources.
3. List the three steps.

[[DOC:worksheet:standard]]
# Worksheet: Fact-Check
Name: ______  Date: ______  Total Marks: 15

**A. Check each "AI answer" with your textbook. Write Correct or Wrong and fix it (10)**
1. Pakistan came into being on 14 August 1947.
2. Water boils at 50 °C at sea level.
3. K2 is the highest mountain in the world.
4. The Sun is a star.
5. 1 kg = 100 g.

**B. Trusted (T) or Not trusted (N)? (5)**
1. your textbook 2. an unknown forwarded message 3. a teacher 4. an official government website 5. a random comment online

---
### Answer Key
A: 1) Correct 2) Wrong, 100 °C 3) Wrong, second highest; Everest is highest 4) Correct 5) Wrong, 1,000 g (2 each)
B: 1) T 2) N 3) T 4) T 5) N

[[DOC:homework]]
# Homework: Rumour Check
Name: ______  Date: ______

1. Write one claim you heard or read this week. Check it in two trusted sources. Was it true?

---
### Answer Key
Claim, two sources named, conclusion.

[[DOC:test]]
# Test: Checking AI Answers
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. AI answers are: (a) always correct (b) sometimes wrong (c) never wrong
2. A trusted source: (a) a textbook (b) a chain message (c) a meme
3. First step of checking: (a) find the key fact (b) share it (c) ignore it
4. If sources disagree with AI, you: (a) trust AI (b) correct it (c) copy anyway
5. AI may be wrong because: (a) its data can be old (b) it is tired (c) it is angry

**B. Explain the three-step check (6)**

**C. An AI says "Islamabad is the capital of Punjab." Fix it and name the source you would use (4)**

**D. Write three rules for using AI safely for homework (5)**

---
### Answer Key
A: 1) b 2) a 3) a 4) b 5) a
B: find key fact (2), compare with two trusted sources (2), decide: keep/correct/remove (2)
C: Lahore is the capital of Punjab; Islamabad is the federal capital (3); textbook/atlas (1)
D: check facts, use own words, ask teacher/parent, no personal info (any three, 5)

@@ Graphic design basics (Canva-style)
[[DOC:lesson_plan]]
# Graphic Design Basics
**Grade 6 · AI & Digital Skills · Digital Skills · 35 minutes**

> **Big idea:** good designs follow four simple principles, **C.R.A.P.**: **Contrast** (make important things stand out), **Repetition** (repeat colours and fonts), **Alignment** (line things up) and **Proximity** (keep related things close). Free tools like Canva help, but the ideas work on paper too.

## Goals: students can
- name the four design principles
- spot good and poor design
- design a simple poster

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Show two posters: which catches your eye? | Vote |
| 4–8 | Hook | Why is one easier to read? | Discuss |
| 8–16 | Teach | Contrast, repetition, alignment, proximity | Copy |
| 16–27 | Practice | Design an "Eid Mela" poster on A4 | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Contrast:** dark text on a light background; a big bold title.
2. **Repetition:** use 2–3 colours and 1–2 fonts across the design.
3. **Alignment:** line up text on one edge or the centre; avoid random placement.
4. **Proximity:** keep date, time and place together.
5. **White space:** leave empty space so it doesn't look crowded. Use only your own pictures or free-to-use ones.

## Mind map
```mindmap
Design basics
- Contrast
  - stand out
- Repetition
  - same colours, fonts
- Alignment
  - line up
- Proximity
  - group related
- White space
  - not crowded
```

## Let's practise
1. Yellow text on white is poor **contrast**.
2. Keeping date and place together is **proximity**.
3. Using the same font everywhere is **repetition**.

## Creative corner
- Design a logo for your class with only two colours and one shape.

## Exit ticket
1. Name the four principles.
2. Why leave white space?
3. Can you copy any picture from the internet into your design?

[[DOC:worksheet:standard]]
# Worksheet: Design Principles
Name: ______  Date: ______  Total Marks: 15

**A. Which principle? (5)**
1. big bold red title on white 2. same blue colour on every heading 3. all text lined up on the left 4. date, time and venue in one box 5. empty space around the title

**B. Find three problems in this poster description and fix them (6)**
"SCIENCE FAIR in 6 fonts and 8 colours, the date at the top corner, the place at the bottom, light grey text on white, no space between lines."

**C. Sketch a poster for "Clean School Week" using all four principles (4)**

---
### Answer Key
A: 1) contrast 2) repetition 3) alignment 4) proximity 5) white space
B: too many fonts/colours → use 2; date and place apart → group them; poor contrast → dark text; crowded → add space (any three, 2 each)
C: sketch shows contrast, repetition, alignment, proximity (1 each)

[[DOC:homework]]
# Homework: Design Hunt
Name: ______  Date: ______

1. Find a poster, packet or sign. Write one good and one poor design choice using the four principles.

---
### Answer Key
Correct use of principle names with examples.

[[DOC:test]]
# Test: Graphic Design Basics
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. Making the title stand out is: (a) contrast (b) proximity (c) repetition
2. Grouping related information is: (a) alignment (b) proximity (c) contrast
3. Good number of fonts: (a) 1–2 (b) 6 (c) 10
4. White space makes a design: (a) crowded (b) clear (c) dark
5. Pictures you use should be: (a) your own or free-to-use (b) any from the internet (c) blurry

**B. Explain the four principles with one example each (8)**

**C. Plan a poster for a school sports day: list title, colours, fonts and layout (7)**

---
### Answer Key
A: 1) a 2) b 3) a 4) b 5) a
B: 2 marks each with an example
C: title (1), 2–3 colours (2), 1–2 fonts (2), grouped info and alignment (2)
