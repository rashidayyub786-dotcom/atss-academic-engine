## Grade 8 | AI & Digital Skills

@@ Python functions
[[DOC:lesson_plan]]
# Python Functions: Reusable Tools
**Grade 8 · AI & Digital Skills · Programming · 35 minutes**

> **Big idea:** a **function** is a small machine: **inputs → steps → output**. `def area(l, w): return l * w` takes length and width and gives back the area. Programmers and AI systems are built from thousands of small functions joined together.

## Goals: students can
- write functions with parameters and return values
- use one function inside another
- test a function with several inputs

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | A juice machine: what goes in, what comes out? | Discuss |
| 4–8 | Hook | One line `area(5, 3)` replaces a long calculation | Watch |
| 8–16 | Teach | def, return, testing, combining | Copy |
| 16–27 | Practice | Build a unit converter set of functions | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. `def area(l, w):` then indented `return l * w`. Call: `area(5, 3)` → **15**.
2. **Converter:** `def c_to_f(c):` with `return c * 9 / 5 + 32`. `c_to_f(100)` → **212**.
3. **Testing:** try normal, zero and negative inputs: `area(0, 4)` → 0.
4. **Combining:**
```
def perimeter(l, w):
    return 2 * (l + w)
def report(l, w):
    print("Area", area(l, w), "Perimeter", perimeter(l, w))
report(5, 3)
```
5. Output: *Area 15 Perimeter 16*. Name functions clearly with verbs or nouns that say what they do.

## Mind map
```mindmap
Functions
- Input
  - parameters
- Steps
  - indented code
- Output
  - return
- Test
  - many inputs
- Combine
  - small tools, big program
```

## Let's practise
1. `c_to_f(0)` → **32**
2. `perimeter(4, 4)` → **16**
3. Write `def cube(n): return n * n * n`; `cube(3)` → **27**

## Think deeper
- How is a function like a step in an AI system that turns a photo into a label?

## Exit ticket
1. Write a function `km_to_m(km)`.
2. What does `area(7, 2)` return?

[[DOC:worksheet:standard]]
# Worksheet: Python Functions
Name: ______  Date: ______  Total Marks: 15

**A. Outputs (6)**
1. `area(6, 5)` 2. `c_to_f(10)` 3. `perimeter(10, 2)`

**B. Write functions (6)**
1. `half(n)` returns n ÷ 2 2. `rupees_to_paisa(r)` returns r × 100 3. `average(a, b, c)`

**C. Plan three test inputs for `average(a, b, c)` and their expected outputs (3)**

---
### Answer Key
A: 1) 30 2) 50 3) 24 (2 each)
B: 1) `def half(n): return n / 2` 2) `def rupees_to_paisa(r): return r * 100` 3) `def average(a, b, c): return (a + b + c) / 3` (2 each)
C: e.g. (3, 3, 3) → 3; (1, 2, 3) → 2; (0, 0, 0) → 0 (1 each)

[[DOC:homework]]
# Homework: My Function Toolbox
Name: ______  Date: ______

1. Write three useful functions for daily life (e.g. bill total with tip, minutes to hours, zakat at 2.5%). Show one call and its output for each.

---
### Answer Key
e.g. `def zakat(s): return s * 0.025`; `zakat(80000)` → 2000.0

[[DOC:test]]
# Test: Python Functions
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. Keyword to make a function: (a) def (b) fun (c) make
2. `return` sends back: (a) a result (b) an error (c) nothing
3. `area(2, 9)` = (a) 11 (b) 18 (c) 29
4. Values given to a function are: (a) parameters (b) comments (c) loops
5. Good function names: (a) x1 (b) say what they do (c) are very long

**B. Trace the output (6)**
1. `c_to_f(20)` 2. `perimeter(3, 7)` 3. `area(perimeter(1, 1), 2)`

**C. Write a function `bmi(weight, height)` that returns weight ÷ (height × height) and call it with 50 and 1.6 (6)**

**D. Why do programmers test functions with many inputs? (3)**

---
### Answer Key
A: 1) a 2) a 3) b 4) a 5) b
B: 1) 68.0 2) 20 3) area(4, 2) = 8 (2 each)
C: `def bmi(w, h): return w / (h * h)`; `bmi(50, 1.6)` ≈ 19.5 (6)
D: to find mistakes and unusual cases before users do (3)

@@ Mini project: calculator or quiz app
[[DOC:lesson_plan]]
# Mini Project: Calculator or Quiz App
**Grade 8 · AI & Digital Skills · Programming · 35 minutes**

> **Big idea:** a real app combines **input, decisions, loops and functions**. A **menu** lets the user choose an option. We **plan** first (flowchart), **build** in small steps, **test**, and **improve**.

## Goals: students can
- plan an app with a flowchart
- write a menu with a loop and if/elif
- test and improve their app

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | What menus do you see in apps and ATMs? | Share |
| 4–8 | Hook | Teacher demos a 3-question quiz | Play |
| 8–16 | Teach | Plan → build → test; menu code | Copy |
| 16–27 | Practice | Build calculator or quiz (computer or paper trace) | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Plan:** draw a flowchart: show menu → get choice → do action → repeat until "quit".
2. **Menu loop:**
```
while True:
    choice = input("1 Add  2 Subtract  3 Quit: ")
    if choice == "3":
        break
    a = int(input("First: "))
    b = int(input("Second: "))
    if choice == "1":
        print(a + b)
    elif choice == "2":
        print(a - b)
```
3. **Quiz version:** keep `score = 0`; for each question, `if answer == "Islamabad": score = score + 1`; print the score at the end.
4. **Test:** try every menu option and a wrong option like "7".
5. **Improve:** add a message for wrong options, more operations, or a timer.

## Mind map
```mindmap
Mini project
- Plan
  - flowchart
- Build
  - menu loop
  - if/elif
  - functions
- Test
  - all options
  - wrong input
- Improve
```

## Let's practise
1. What does `break` do? **ends the loop**
2. Choice "2", a = 9, b = 4 → **5**
3. How to count quiz score? **score = score + 1 for each right answer**

## Think deeper
- What should happen if the user types a letter instead of a number? How could you handle it?

## Exit ticket
1. Draw the flowchart for your app (4 boxes).
2. Write one test you will try.

[[DOC:worksheet:standard]]
# Worksheet: Mini Project Plan
Name: ______  Date: ______  Total Marks: 15

**A. Choose your app: calculator or quiz. Draw the flowchart (4)**

**B. Trace the calculator code: choice "1", a = 12, b = 8. Output? Then choice "3". What happens? (3)**

**C. Write three quiz questions and the code line that checks one answer (5)**

**D. Write a test plan: two inputs and expected outputs (3)**

---
### Answer Key
A: start, menu, decision, action, loop back, end (4)
B: 20; the loop ends (3)
C: three questions (3); e.g. `if ans == "7": score = score + 1` (2)
D: e.g. choice 2 with 10, 3 → 7; choice 9 → message (3)

[[DOC:homework]]
# Homework: Improve Your App
Name: ______  Date: ______

1. Add two improvements to your app (more operations, more questions, a "wrong option" message). Write the new code or explain it in steps.

---
### Answer Key
Two working improvements with clear code/steps.

[[DOC:test]]
# Test: Mini Project (practical)
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. A menu usually repeats with a: (a) while loop (b) comment (c) print only
2. `break` will: (a) stop the loop (b) restart the computer (c) add numbers
3. Before building we: (a) plan (b) skip testing (c) delete code
4. `int(input())` turns input into: (a) text (b) a whole number (c) a list
5. Testing a wrong option checks: (a) error handling (b) colours (c) speed

**B. Practical: build or trace a 3-question quiz that prints the score (10)**

**C. Explain your plan → build → test → improve steps (5)**

---
### Answer Key
A: 1) a 2) a 3) a 4) b 5) a
B: questions (3), score logic (4), final output (3)
C: clear description of each stage (5)

@@ How large language models work (simple)
[[DOC:lesson_plan]]
# How Large Language Models Work (Simple)
**Grade 8 · AI & Digital Skills · AI Literacy · 35 minutes**

> **Big idea:** a **large language model (LLM)** is an AI trained on huge amounts of text. It learns **patterns** and then writes by **predicting the next word** (token) again and again. It does not "know" like a person, so it can sound confident and still be **wrong**.

## Goals: students can
- describe training and next-word prediction in simple steps
- explain why LLMs can make mistakes ("hallucinations")
- list good and unsafe uses

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Complete: "Pakistan Zindabad, Quaid-e-..." | Say |
| 4–8 | Hook | You just predicted the next word! | Discuss |
| 8–16 | Teach | Tokens, training, prediction, limits | Copy |
| 16–27 | Practice | Paper "LLM game": each pair adds the most likely next word | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Tokens:** text is cut into small pieces (words or parts of words).
2. **Training:** the model reads billions of sentences and adjusts millions of numbers to get better at guessing the next token.
3. **Writing:** given your prompt, it predicts one likely token, adds it, then predicts the next, and so on.
4. **Limits:** it may invent facts, may be out of date, and may copy unfair patterns (bias) from its data. Always **check important facts** with reliable sources.
5. **Use well:** explaining ideas, brainstorming, practice questions. **Don't:** share personal data, copy answers as your own, trust it for medical or legal decisions.

## Mind map
```mindmap
LLM
- Tokens
- Training
  - lots of text
  - patterns
- Predict next word
- Limits
  - mistakes
  - bias
  - out of date
- Use wisely
  - verify
  - no personal data
```

## Let's practise
1. An LLM writes by predicting the **next word / token**
2. A confident but false answer is called a **hallucination**
3. Should you share your home address with a chatbot? **No**

## Think deeper
- If an LLM learned mostly from English text, how might its Urdu answers be affected?

## Exit ticket
1. Explain next-word prediction in one sentence.
2. Give one reason to check an AI's answer.

[[DOC:worksheet:standard]]
# Worksheet: How LLMs Work
Name: ______  Date: ______  Total Marks: 15

**A. Put the steps in order (4)**
predicts next token · reads huge text in training · you type a prompt · repeats to build an answer

**B. True or false (5)**
1. LLMs understand the world exactly like humans. 2. LLMs can make up facts. 3. Text is split into tokens. 4. An LLM is always up to date. 5. Bias in data can appear in answers.

**C. Next-word game: write the 3 most likely next words (3)**
"The sun rises in the ______"

**D. Write two safe and one unsafe use of a chatbot (3)**

---
### Answer Key
A: reads text in training → you type a prompt → predicts next token → repeats (4)
B: 1) F 2) T 3) T 4) F 5) T (1 each)
C: east (most likely), morning, sky (3)
D: safe: explain a concept, practice quiz; unsafe: sharing passwords/personal data (1 each)

[[DOC:homework]]
# Homework: Explain to Family
Name: ______  Date: ______

1. Explain to a family member how an LLM writes, using the next-word game. Write their reaction and one question they asked.

---
### Answer Key
Correct explanation; reaction and question recorded.

[[DOC:test]]
# Test: How Large Language Models Work
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. LLMs write by: (a) predicting the next token (b) copying one book (c) asking a human
2. A token is: (a) a coin (b) a piece of text (c) a computer
3. A hallucination is: (a) a dream (b) a false answer stated confidently (c) a virus
4. LLMs learn from: (a) large amounts of text (b) only one teacher (c) nothing
5. Before using an AI fact in homework you should: (a) verify it (b) copy it (c) delete it

**B. Explain the steps of training and answering (6)**

**C. Explain three limits of LLMs with examples (6)**

**D. Write three rules for safe chatbot use at school (3)**

---
### Answer Key
A: 1) a 2) b 3) b 4) a 5) a
B: text split into tokens, model learns patterns; prompt → predict → repeat (6)
C: mistakes, outdated info, bias (2 each)
D: no personal data, verify facts, be honest about use (1 each)

@@ Prompting for research and summaries
[[DOC:lesson_plan]]
# Prompting for Research and Summaries
**Grade 8 · AI & Digital Skills · Prompt Engineering · 35 minutes**

> **Big idea:** a good prompt gives the AI a **role, task, context and format**. For research, ask for **key points and sources**, then **verify** the sources yourself. For summaries, set the **length** and **audience**.

## Goals: students can
- write prompts using role, task, context and format
- ask for a summary at a chosen length
- verify AI claims with trusted sources

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Weak prompt: "tell me about dams" | Critique |
| 4–8 | Hook | Compare with a strong prompt | Compare |
| 8–16 | Teach | RTCF formula, verify steps | Copy |
| 16–27 | Practice | Rewrite 4 weak prompts | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Role:** "You are a geography teacher."
2. **Task:** "Explain three benefits of Tarbela Dam."
3. **Context:** "for a Grade 8 student in Pakistan."
4. **Format:** "in 5 bullet points, simple English, and list sources I can check." A summary prompt: "Summarise this paragraph in 3 sentences for a 10-year-old."
5. **Verify:** check names, dates and numbers in a textbook, an official website (e.g. .gov.pk) or an encyclopedia. AI sometimes invents sources, so open each one.

## Mind map
```mindmap
Research prompts
- Role
- Task
- Context
  - grade, place
- Format
  - bullets, length
- Sources
  - ask
  - verify
- Summaries
  - length
  - audience
```

## Let's practise
1. Improve "write about Quaid": **"You are a history teacher. Give 5 key facts about Quaid-e-Azam's early life for Grade 8, in bullet points, with sources to check."**
2. What must you do with AI-given sources? **open and check them**

## Think deeper
- Why might an AI give a source that doesn't exist?

## Exit ticket
1. Write the four parts of a good prompt.
2. Write one summary prompt for your science chapter.

[[DOC:worksheet:standard]]
# Worksheet: Research Prompts
Name: ______  Date: ______  Total Marks: 15

**A. Label the parts: role, task, context, format (4)**
"You are a science tutor. Explain photosynthesis to a Grade 8 student in Pakistan in 4 short steps."

**B. Rewrite these weak prompts (6)**
1. "floods" 2. "summary of chapter" 3. "Iqbal poem"

**C. An AI says Tarbela Dam was completed in 1990. How will you check it? What is the correct year? (3)**

**D. Write two trusted sources for Pakistan facts (2)**

---
### Answer Key
A: role: science tutor; task: explain photosynthesis; context: Grade 8 in Pakistan; format: 4 short steps (1 each)
B: each with role, task, context, format (2 each)
C: check textbook/official source; completed 1976 (3)
D: e.g. textbook, official .gov.pk site, encyclopedia (1 each)

[[DOC:homework]]
# Homework: Verify It
Name: ______  Date: ______

1. Write a research prompt on any topic from your Social Studies book. If you use an AI tool (with permission), check three facts from its answer in your textbook. Record "correct" or "wrong" for each.

---
### Answer Key
Prompt with four parts; three facts checked against the textbook.

[[DOC:test]]
# Test: Prompting for Research
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. "for a Grade 8 student" is the: (a) role (b) context (c) format
2. "in 5 bullet points" is the: (a) format (b) task (c) role
3. AI-given sources should be: (a) trusted always (b) opened and checked (c) ignored
4. A summary prompt should state: (a) length and audience (b) nothing (c) only the title
5. A trusted source for official data: (a) random post (b) government website (c) a rumour

**B. Write a complete research prompt on "Causes of the 1857 War" (5)**

**C. Write a summary prompt for a news article for your younger brother (5)**

**D. Explain three steps to verify an AI answer (5)**

---
### Answer Key
A: 1) b 2) a 3) b 4) a 5) b
B: role, task, context, format, sources (1 each)
C: length, simple words, audience, key points, no scary details (5)
D: compare with textbook, check official site, ask a teacher; confirm dates and names (5)

@@ Sensors and actuators
[[DOC:lesson_plan]]
# Sensors and Actuators
**Grade 8 · AI & Digital Skills · Robotics · 35 minutes**

> **Big idea:** a robot **senses**, **decides** and **acts**. **Sensors** collect information (light, distance, touch, temperature). A **controller** (like an Arduino or micro:bit) runs a program to decide. **Actuators** (motors, buzzers, lights) make it act. A **line-following robot** uses light sensors to stay on a black line.

## Goals: students can
- name common sensors and actuators
- explain the sense–decide–act loop
- write the logic for a line-following robot

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | How do you know to stop at a red light? | Answer |
| 4–8 | Hook | Automatic doors and street lights: what senses what? | Discuss |
| 8–16 | Teach | Sensors, controller, actuators, loop | Copy |
| 16–27 | Practice | "Human robot": one student follows a tape line using a partner's commands | Groups |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Sensors:** light (LDR / IR), ultrasonic (distance), touch button, temperature, sound.
2. **Controller:** a small computer that reads sensors and runs the program.
3. **Actuators:** DC motors (wheels), servo motors (arms), buzzer, LED.
4. **Line follower:** two light sensors at the front. Black line reflects little light, white floor reflects a lot.
5. **Logic:** if left sensor sees black → turn left; if right sees black → turn right; if both see white → go straight. Repeat forever.

## Mind map
```mindmap
Robot
- Sense
  - light
  - distance
  - touch
- Decide
  - controller
  - program
- Act
  - motors
  - buzzer, LED
- Example
  - line follower
```

## Let's practise
1. Which sensor measures distance? **ultrasonic**
2. Is a motor a sensor or an actuator? **actuator**
3. Right sensor sees black → robot turns **right**

## Think deeper
- How could a line-following robot be useful in a hospital or factory?

## Exit ticket
1. Name two sensors and two actuators.
2. Write the sense–decide–act loop for an automatic street light.

[[DOC:worksheet:standard]]
# Worksheet: Sensors and Actuators
Name: ______  Date: ______  Total Marks: 15

**A. Sensor (S) or actuator (A)? (6)**
1. Motor 2. Ultrasonic 3. Buzzer 4. Light sensor 5. LED 6. Temperature sensor

**B. Complete the line-follower logic (4)**
1. Left sees black → ______ 2. Right sees black → ______ 3. Both white → ______ 4. Both black (junction) → ______ (your idea)

**C. Design a smart dustbin: which sensor, which actuator, what logic? (5)**

---
### Answer Key
A: 1) A 2) S 3) A 4) S 5) A 6) S (1 each)
B: 1) turn left 2) turn right 3) go straight 4) e.g. stop or go straight (1 each)
C: ultrasonic/IR senses a hand; servo opens lid; if hand near → open, wait, close (5)

[[DOC:homework]]
# Homework: Robots Around Us
Name: ______  Date: ______

1. Find three machines at home or in town that sense and act (e.g. fridge, inverter, automatic tap). For each, name the sensor and the actuator.

---
### Answer Key
e.g. fridge: temperature sensor, compressor motor; automatic tap: IR sensor, valve.

[[DOC:test]]
# Test: Sensors and Actuators
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. A sensor: (a) collects information (b) moves wheels (c) makes sound
2. An actuator: (a) measures light (b) acts, e.g. motor (c) stores data
3. Ultrasonic sensors measure: (a) distance (b) colour (c) taste
4. The controller: (a) runs the program (b) is the wheel (c) is the battery only
5. On a black line, a light sensor reads: (a) more light (b) less light (c) no change

**B. Write the full program logic for a line follower in steps (6)**

**C. Design an automatic plant-watering system: sensor, controller, actuator, logic (6)**

**D. Give three real-world uses of robots in Pakistan (3)**

---
### Answer Key
A: 1) a 2) b 3) a 4) a 5) b
B: read sensors; if left black turn left; if right black turn right; else straight; repeat (6)
C: soil moisture sensor; controller; water pump; if dry → pump on until wet (6)
D: e.g. factories, agriculture, medical, bomb disposal (1 each)

@@ Building a simple website
[[DOC:lesson_plan]]
# Building a Simple Portfolio Website
**Grade 8 · AI & Digital Skills · Digital Skills · 35 minutes**

> **Big idea:** a **portfolio website** shows your work and skills. It is built with **HTML** (content) and **CSS** (design). A good portfolio is **clear, simple and safe**: show your projects, not your private details.

## Goals: students can
- plan a one-page portfolio with sections
- write the HTML structure and basic CSS
- keep personal information safe online

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | What would you show the world about your skills? | Share |
| 4–8 | Hook | Show a simple portfolio sketch on the board | Look |
| 8–16 | Teach | Sections, HTML skeleton, CSS, safety | Copy |
| 16–27 | Practice | Sketch and write the page (paper or computer) | Individual |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Sections:** header (first name or nickname + title "Young Coder"), About (2 lines of interests), Projects (3 items), Skills, Contact through school only.
2. **HTML skeleton:**
```
<h1>Ali's Portfolio</h1>
<h2>My Projects</h2>
<ul>
  <li>Grade calculator in Python</li>
  <li>Poster on saving water</li>
</ul>
```
3. **CSS:** `body { font-family: Arial; }`, `h1 { color: white; background-color: darkred; }`, `li { margin: 6px; }`.
4. **Design tips:** 2 or 3 colours, big headings, short lines, one picture per project.
5. **Safety:** no home address, phone number, school timetable or full photos of yourself. Get a parent's or teacher's permission before publishing anything online.

## Mind map
```mindmap
Portfolio site
- Sections
  - about
  - projects
  - skills
- HTML
  - h1, h2, ul, li
- CSS
  - colours
  - fonts
- Safety
  - no private details
  - permission
```

## Let's practise
1. Which tag makes a bullet item? **li**
2. One thing NOT to put on a portfolio? **home address / phone number**

## Think deeper
- How can a portfolio help you get an internship or a place in a competition later?

## Exit ticket
1. Write the HTML for a heading "My Skills" and two list items.
2. Write one safety rule for portfolios.

[[DOC:worksheet:standard]]
# Worksheet: Portfolio Website
Name: ______  Date: ______  Total Marks: 15

**A. Plan your page: write the content for each section (5)**
Header, About, Projects (3), Skills, Contact (through school)

**B. Write the HTML for your Projects section (4)**

**C. Write three CSS rules for your page (3)**

**D. Safe or unsafe to publish? (3)**
1. Your project screenshots 2. Your mobile number 3. Your school bus route

---
### Answer Key
A: complete, appropriate content (1 each)
B: h2 heading plus ul with three li items (4)
C: three valid rules (1 each)
D: 1) safe 2) unsafe 3) unsafe (1 each)

[[DOC:homework]]
# Homework: Finish the Portfolio
Name: ______  Date: ______

1. Complete your portfolio page (on a computer or neatly on paper as a website sketch with code). Ask a parent to check it for safety and sign.

---
### Answer Key
Complete page; safety check signed.

[[DOC:test]]
# Test: Building a Simple Website (practical)
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. HTML is for: (a) content and structure (b) colour only (c) storage
2. `<li>` makes: (a) a link (b) a list item (c) an image
3. CSS changes: (a) the internet speed (b) the keyboard (c) the look
4. A portfolio should show: (a) your work (b) your home address (c) passwords
5. Before publishing online you need: (a) nothing (b) a password from a friend (c) permission

**B. Practical: write a portfolio page with a heading, an About paragraph and a Projects list, plus 3 CSS rules (12)**

**C. Explain two design tips you used (3)**

---
### Answer Key
A: 1) a 2) b 3) c 4) a 5) c
B: correct HTML structure (6), CSS rules (3), safe content (3)
C: e.g. limited colours, big headings (3)

@@ Academic honesty with AI
[[DOC:lesson_plan]]
# Academic Honesty with AI
**Grade 8 · AI & Digital Skills · Responsible AI · 35 minutes**

> **Big idea:** using AI to **learn** is good; passing off AI's work **as your own** is **dishonest**. Honest students **follow the teacher's rules**, use AI as a **helper**, not a replacement, and **cite AI help**: say which tool helped and how.

## Goals: students can
- tell honest from dishonest uses of AI in schoolwork
- write a short AI-use note (citation)
- explain why honesty matters for learning

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Is it cheating to use a calculator? When? | Discuss |
| 4–8 | Hook | Two essays: one AI-copied, one AI-helped | Compare |
| 8–16 | Teach | Honest uses, citation, school rules | Copy |
| 16–27 | Practice | "Honest or not?" scenario cards | Groups |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Honest uses (when allowed):** explaining a hard idea, giving practice questions, checking grammar after you write, brainstorming topics.
2. **Dishonest uses:** copying an AI essay, using AI in a test, changing a few words of AI text and calling it yours.
3. **Cite AI help:** "AI use: I used a chatbot to explain photosynthesis and to check spelling. All writing is my own."
4. **Why it matters:** you only learn when you think and practise yourself; exams test you, not the AI; trust is hard to rebuild.
5. **Islamic value:** honesty (*sidq*) and trust (*amanah*) apply to schoolwork too.

## Mind map
```mindmap
Academic honesty
- Honest use
  - explain
  - practise
  - check
- Dishonest
  - copy
  - use in tests
- Cite AI
  - tool
  - how used
- Why
  - real learning
  - trust
```

## Let's practise
1. Asking AI for 5 practice MCQs before a test. **honest (if allowed)**
2. Submitting an AI-written story as your own. **dishonest**
3. Using AI during a closed-book test. **dishonest**

## Think deeper
- If AI can write an essay, why should students still learn to write?

## Exit ticket
1. Give one honest and one dishonest use of AI.
2. Write an AI-use note for a project.

[[DOC:worksheet:standard]]
# Worksheet: Academic Honesty with AI
Name: ______  Date: ______  Total Marks: 15

**A. Honest (H) or dishonest (D)? (6)**
1. AI explains a maths step you didn't understand 2. AI writes your whole homework 3. AI checks your spelling after you write 4. Using AI in a test 5. AI suggests topics, you choose and write 6. Copying AI text with a few words changed

**B. Write an AI-use note for this: you used AI to make a quiz to revise science (3)**

**C. Write three class rules for AI use (3)**

**D. Why does honesty matter for your own learning? (3)**

---
### Answer Key
A: 1) H 2) D 3) H 4) D 5) H 6) D (1 each)
B: "AI use: I used a chatbot to create practice questions for revision. I answered them myself." (3)
C: e.g. follow the teacher's rule, cite AI help, never in tests (1 each)
D: you build real skills; exams test you; honesty builds trust (3)

[[DOC:homework]]
# Homework: Honesty Pledge
Name: ______  Date: ______

1. Write a personal "AI honesty pledge" (5 lines) and get it signed by a parent.

---
### Answer Key
Pledge mentions honest uses, citing, no copying, following school rules.

[[DOC:test]]
# Test: Academic Honesty with AI
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. Copying an AI essay as your own is: (a) honest (b) dishonest (c) smart
2. Citing AI means: (a) hiding it (b) saying which tool helped and how (c) deleting work
3. Using AI in a closed-book test is: (a) allowed (b) dishonest (c) required
4. A good use of AI: (a) practice questions (b) doing a friend's test (c) faking a project
5. Honesty in Islam is called: (a) sidq (b) sabr (c) shukr

**B. Read the case and answer (9)**
Hira asked AI to write her English essay, changed a few words and submitted it. Her teacher asked her to explain a paragraph and she could not.
1. What did Hira do wrong? 2. What should she have done instead? 3. What should she do now?

**C. Write an AI-use note for your science project (3)**

**D. "AI is a tutor, not a ghost-writer." Explain (3)**

---
### Answer Key
A: 1) b 2) b 3) b 4) a 5) a
B: 1) passed off AI work as her own 2) used AI to plan or explain, then written herself and cited it 3) admit it honestly and redo the essay (3 each)
C: tool + how it helped + own work stated (3)
D: AI should help you learn, not do the work for you (3)
