## Grade 5 | AI & Digital Skills

@@ Variables and scores in a game
[[DOC:lesson_plan]]
# Variables: Keeping Score in a Game
**Grade 5 · AI & Digital Skills · Block Coding · 35 minutes**

> **Big idea:** a **variable** is a labelled box that remembers a number. In a game, the **score** is a variable that changes: score + 1 when you catch an apple.

![Score blocks](figures/g5ai-score-blocks.svg)

## Goals: students can
- explain what a variable is (a named box that stores a value)
- set a variable to a start value and change it
- read simple score blocks (Scratch, ScratchJr or paper cards)

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Recall | "What does a sprite do when we click the green flag?" | Answer |
| 4–8 | Hook | A box labelled SCORE; drop in a counter for each correct answer | Count aloud |
| 8–18 | Teach | Picture + demo: set score to 0, change score by 1 | Watch, read blocks |
| 18–27 | Practice | Paper game: catch-the-apple, each student keeps a score box | Play, update score |
| 27–32 | Think + exit | Think and Exit | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. A **variable** is a box with a **name** (score) and a **value** (5).
2. At the start, **set score to 0**, so every game begins fairly.
3. When something good happens, **change score by 1**.
4. The value can change many times; the **name stays the same**.
5. Games use many variables: **lives, time, level, coins**.

## Mind map
```mindmap
Variable
- Name
  - score
  - lives
- Value
  - a number
  - can change
- Set
  - start at 0
- Change
  - +1 catch apple
  - −1 lose life
- Show
  - on screen
```

## Let's practise
1. Score is 4; change by 1 → **5**
2. Set lives to 3; lose one → **2**
3. Block to start a new game fairly → **set score to 0**
4. Which part never changes: name or value? → **name**

## Think deeper
- What goes wrong if we forget "set score to 0"? → The old score **carries on** into the new game.
- Why is "lives" a good variable? → It **changes** during the game and decides when the game ends.

## Creative corner
Invent a game. Write 3 variables it needs, what each starts at, and what makes each one change.

## Exit ticket
1. A variable is a ______ box. → named  2. Start value of score? → 0  3. Score 9, change by 1 → 10

**Teacher tip:** with no computers, use a cup labelled SCORE and beans; students "run" the blocks by hand.

[[DOC:worksheet:standard]]
# Worksheet: Variables and Scores
Name: ______  Date: ______  Total Marks: 15

**A. Work out the score (5)**
1. set score to 0, change by 1, change by 1 → ____
2. set score to 5, change by 1 → ____
3. set lives to 3, change lives by −1 → ____
4. set coins to 10, change by 5 → ____
5. set score to 2, set score to 0 → ____

**B. Fill in (4)**
1. A variable has a ______ and a ______. 2. We set the score to ______ at the start. 3. Lives, time and coins are all ______.

**C. Design (6)**
Draw the blocks for: "When the cat catches a fish, score goes up by 2."

---
### Answer Key
A. 1) 2 2) 6 3) 2 4) 15 5) 0
B. 1) name, value 2) 0 3) variables
C. when touching fish → change score by 2 (and start with set score to 0)

[[DOC:homework]]
# Homework: Variables
Name: ______  Date: ______

1. Name 3 things in a cricket match that would be variables.
2. What should each one start at?
3. Write what makes "runs" change.

---
### Answer Key
1. e.g. runs, wickets, overs  2. 0, 0, 0  3. A batter scores runs (1, 2, 4 or 6)

[[DOC:test]]
# Test: Variables and Scores
Name: ______  Date: ______  Time: 15 minutes  Total Marks: 15

**A. Choose (5)**
1. A variable (a) stores a value (b) is a picture
2. At the start, score is usually set to (a) 0 (b) 100
3. Score 7, change by 1 → (a) 6 (b) 8
4. Which is a variable? (a) lives (b) green flag
5. The ______ of a variable stays the same. (a) name (b) value

**B. Answer (6)**
1. What is a variable? 2. Set coins to 4, change by 3 — what is the value? 3. Name 2 variables in a race game.

**C. Explain (4)**
Why must a game set the score to 0 when it starts?

---
### Answer Key
A. 1) a 2) a 3) b 4) a 5) a
B. 1) A named box that stores a value 2) 7 3) e.g. time, speed, laps
C. So every new game starts fairly and the old score does not carry on.

@@ Conditions (if–then)
[[DOC:lesson_plan]]
# Conditions: If… Then…
**Grade 5 · AI & Digital Skills · Block Coding · 35 minutes**

> **Big idea:** a **condition** lets a program decide. **If** something is true, **then** do this. Example: if touching edge, then bounce.

![If-then block](figures/g5ai-if-then.svg)

## Goals: students can
- explain a condition as a yes/no question
- read and write if–then rules
- use if–then–else for two choices

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Recall | "What is a variable?" | Answer |
| 4–8 | Hook | "If I raise my hand, then stand up" game | Follow rules |
| 8–18 | Teach | Picture + examples from daily life | Read, answer |
| 18–27 | Practice | Pairs write 4 if–then rules for a game | Write, test |
| 27–32 | Think + exit | Think and Exit | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. A **condition** is a question with only **yes or no**: "Is it raining?"
2. **If** the answer is yes, **then** the program does the action.
3. If no, it **skips** the action (or does the **else** part).
4. Games check conditions **again and again** inside a forever loop.
5. Real life: **if** the light is red, **then** stop; **else** go.

## Mind map
```mindmap
If–then
- Condition
  - yes / no question
- Then
  - action if yes
- Else
  - action if no
- In games
  - touching edge → bounce
  - score = 10 → win
- Daily life
  - red light → stop
  - rain → umbrella
```

## Let's practise
1. If touching edge, then → **bounce**
2. Is "What colour is it?" a yes/no question? → **no**
3. If score = 10, then → **say "You win!"**
4. If hungry then eat, else → **play**

## Think deeper
- Why must the game check "touching edge" again and again? → The sprite **keeps moving**; one check is not enough.
- Can a robot vacuum use if–then? → Yes: **if** wall ahead, **then** turn.

## Creative corner
Write 3 if–then–else rules for a school robot that greets visitors.

## Exit ticket
1. A condition has ______ or ______ answers. → yes, no  2. If light is red, then ______. → stop  3. Else means… → otherwise

**Teacher tip:** play "Simon says" as an if–then game; it makes conditions stick.

[[DOC:worksheet:standard]]
# Worksheet: Conditions
Name: ______  Date: ______  Total Marks: 15

**A. Complete the rule (5)**
1. If touching edge, then ______ 2. If lives = 0, then ______ 3. If it is raining, then ______ 4. If the bell rings, then ______ 5. If score = 20, then ______

**B. Yes/no question or not? (4)**
1. Is it 2 o'clock? ____ 2. What is your name? ____ 3. Is the door open? ____ 4. How many apples? ____

**C. Write (6)**
Write 2 if–then–else rules for a traffic light robot.

---
### Answer Key
A. 1) bounce 2) game over 3) take an umbrella 4) go to class 5) say "You win!" (reasonable answers)
B. 1) yes/no 2) not 3) yes/no 4) not
C. e.g. If red then stop else go; If green then walk else wait

[[DOC:homework]]
# Homework: If–Then at Home
Name: ______  Date: ______

1. Write 3 if–then rules you follow at home.
2. Add an "else" to one of them.
3. Turn this into if–then: "Wash hands before eating."

---
### Answer Key
1. Any 3 sensible rules  2. Sensible else  3. If it is time to eat, then wash hands first

[[DOC:test]]
# Test: Conditions
Name: ______  Date: ______  Time: 15 minutes  Total Marks: 15

**A. Choose (5)**
1. A condition is answered with (a) yes/no (b) a colour
2. If touching edge then (a) bounce (b) sleep
3. "Else" runs when the condition is (a) true (b) false
4. Games check conditions (a) once (b) again and again
5. Which is a condition? (a) Is score 10? (b) Draw a cat

**B. Answer (6)**
1. What does "if–then" do in a program? 2. Write one if–then rule for a football game. 3. Write one rule with else.

**C. Explain (4)**
How could a robot vacuum use a condition to avoid walls?

---
### Answer Key
A. 1) a 2) a 3) b 4) b 5) a
B. 1) Lets the program decide what to do 2) e.g. if ball in goal then score + 1 3) e.g. if red then stop else go
C. If wall ahead (sensor says yes) then turn; else move forward.

@@ Chatbots and how they answer
[[DOC:lesson_plan]]
# Chatbots: How Do They Answer?
**Grade 5 · AI & Digital Skills · AI Literacy · 35 minutes**

> **Big idea:** a chatbot learned from huge amounts of text. It answers by **predicting the next word**, again and again. It sounds clever, but it can be **wrong**.

## Goals: students can
- say what a chatbot is
- explain "predicting the next word" with an example
- give reasons why we must check chatbot answers

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Recall | "Where have you seen AI?" | Phone, games, maps |
| 4–9 | Hook | "Twinkle twinkle little ___" and "Pakistan Zinda___" | Predict the word |
| 9–18 | Teach | Board: how a chatbot builds a sentence word by word | Listen, answer |
| 18–27 | Practice | Word-chain game: each pair adds the most likely next word | Play |
| 27–32 | Think + exit | Think and Exit | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. A **chatbot** is a computer program that chats in words.
2. It **learned** by reading a huge amount of text (books, websites).
3. It answers by guessing the **most likely next word**, one word at a time.
4. It does **not** think or feel like a person, and it can **make mistakes**.
5. So we **check** answers with a book, teacher or trusted website.

## Mind map
```mindmap
Chatbot
- What
  - program that chats
- Learned
  - lots of text
- How it answers
  - next word guess
  - word by word
- Good at
  - explaining
  - ideas
- Careful
  - can be wrong
  - check answers
```

## Let's practise
1. "The sun rises in the ___" → **east**
2. Does a chatbot have feelings? → **no**
3. Where did it learn words? → **from lots of text**
4. A chatbot answer looks sure. Is it always right? → **no, check it**

## Think deeper
- Why might a chatbot be wrong? → It **guesses** likely words; the text it learned may be **old or wrong**.
- Should you tell a chatbot your home address? → **No.** Keep personal information private.

## Creative corner
Write a short dialogue (4 lines) between a student and a chatbot, where the student checks one fact.

## Exit ticket
1. A chatbot predicts the next ______. → word  2. Can it be wrong? → yes  3. Name one way to check. → book / teacher

**Teacher tip:** no device is needed; the word-chain game shows the idea clearly.

[[DOC:worksheet:standard]]
# Worksheet: Chatbots
Name: ______  Date: ______  Total Marks: 15

**A. Predict the next word (5)**
1. Bread and ______ 2. Once upon a ______ 3. Thank you very ______ 4. Good ______ (morning) 5. Assalam-o-______

**B. True or false (4)**
1. A chatbot reads your mind. ____ 2. It learned from text. ____ 3. It is always right. ____ 4. We should check its answers. ____

**C. Think (6)**
Give 2 good uses and 1 danger of chatbots for students.

---
### Answer Key
A. 1) butter 2) time 3) much 4) morning 5) Alaikum
B. 1) F 2) T 3) F 4) T
C. Uses: explaining ideas, practice questions; Danger: wrong facts / copying / sharing private data

[[DOC:homework]]
# Homework: Ask Wisely
Name: ______  Date: ______

1. In your own words, how does a chatbot make an answer?
2. Write 2 things you must never tell a chatbot.
3. Ask an elder one question they would like a chatbot to answer.

---
### Answer Key
1. It guesses the next word again and again  2. e.g. address, password, phone number  3. Any sensible question

[[DOC:test]]
# Test: Chatbots
Name: ______  Date: ______  Time: 15 minutes  Total Marks: 15

**A. Choose (5)**
1. A chatbot answers by (a) predicting words (b) phoning a teacher
2. It learned from (a) text (b) dreams
3. Chatbot answers are (a) always true (b) sometimes wrong
4. Safe to share? (a) your password (b) your favourite colour
5. To check a fact use (a) a textbook (b) a guess

**B. Answer (6)**
1. What is a chatbot? 2. Why can a chatbot be wrong? 3. Name one good use.

**C. Explain (4)**
Your chatbot says "Pakistan has 10 provinces." What should you do and why?

---
### Answer Key
A. 1) a 2) a 3) b 4) b 5) a
B. 1) A program that chats in words 2) It guesses likely words / learned from text that may be wrong 3) e.g. explaining a topic
C. Check in a book or ask the teacher; the answer is wrong, so never trust without checking.

@@ Writing clear prompts
[[DOC:lesson_plan]]
# Writing Clear Prompts
**Grade 5 · AI & Digital Skills · AI Literacy · 35 minutes**

> **Big idea:** a **prompt** is the instruction we give an AI. A clear prompt has **role + task + format**: "You are a science teacher. Explain rain. Use 3 short points."

## Goals: students can
- say what a prompt is
- improve a vague prompt using role, task and format
- add details such as age level and length

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Recall | "How does a chatbot answer?" | Next word |
| 4–8 | Hook | Teacher follows a vague order "Draw something!" then a clear one | Compare |
| 8–18 | Teach | Role + task + format on the board with examples | Copy formula |
| 18–27 | Practice | Pairs fix 4 weak prompts | Rewrite |
| 27–32 | Think + exit | Think and Exit | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. A **prompt** = what you type or say to an AI.
2. **Role:** who should the AI act as? ("You are a friendly maths teacher.")
3. **Task:** what exactly to do? ("Explain fractions with a pizza example.")
4. **Format:** how should it look? ("3 short points for a Grade 5 student.")
5. Read the answer, then **improve** the prompt if needed.

## Mind map
```mindmap
Clear prompt
- Role
  - teacher, coach
- Task
  - explain, list, check
- Format
  - 3 points, table
- Details
  - Grade 5 level
  - short
- Improve
  - read and retry
```

## Let's practise
1. "Tell me about water" — add a format → **"in 3 short points"**
2. Missing part in "Explain rain in 3 points." → **role**
3. Better: "story" or "a 5-line story about honesty for kids"? → **the second**
4. Role for a spelling check → **"You are an English teacher"**

## Think deeper
- Why does a vague prompt give a weak answer? → The AI must **guess** what you want.
- Is it fine to ask AI to do your whole homework? → **No**; ask it to **explain**, then do it yourself.

## Creative corner
Write the best prompt you can to get a 6-line poem about Haripur's mountains, using role + task + format.

## Exit ticket
1. Three parts of a prompt? → role, task, format  2. Add a format to "List fruits". → e.g. "as a table"  3. A prompt is… → our instruction to AI

**Teacher tip:** keep a "prompt wall" in class with the best student prompts.

[[DOC:worksheet:standard]]
# Worksheet: Prompts
Name: ______  Date: ______  Total Marks: 15

**A. Label R (role), T (task) or F (format) (5)**
1. You are a doctor. __ 2. in 4 bullet points __ 3. Explain why we sleep. __ 4. as a short table __ 5. You are a cricket coach. __

**B. Improve the prompt (4)**
1. "Science" → ________ 2. "Write story" → ________

**C. Write (6)**
Write a full prompt (role + task + format) asking AI to help you revise the water cycle.

---
### Answer Key
A. 1) R 2) F 3) T 4) F 5) R
B. Any clear prompt with task + format (2 marks each)
C. e.g. "You are a science teacher. Ask me 5 questions on the water cycle. One at a time, easy level." (2 marks per part)

[[DOC:homework]]
# Homework: Prompt Practice
Name: ______  Date: ______

1. Rewrite "Tell me about Pakistan" as a clear prompt.
2. Write a prompt asking for 5 healthy breakfast ideas in a list.
3. Circle the role, underline the task and box the format in your prompts.

---
### Answer Key
1. e.g. "You are a social studies teacher. Tell me 5 facts about Pakistan for a Grade 5 student, in short points."  2. Any clear prompt  3. Check marking

[[DOC:test]]
# Test: Prompts
Name: ______  Date: ______  Time: 15 minutes  Total Marks: 15

**A. Choose (5)**
1. A prompt is (a) an instruction to AI (b) a computer part
2. "In 3 points" is the (a) format (b) role
3. "You are a teacher" is the (a) role (b) task
4. Better prompt: (a) "Maths" (b) "Explain halves with a roti example"
5. If the answer is weak, (a) improve the prompt (b) give up

**B. Answer (6)**
1. Name the 3 parts of a clear prompt. 2. Why does a vague prompt give a weak answer? 3. Add a role to "Check my spelling."

**C. Write (4)**
Write a clear prompt to get a 5-question quiz on plants.

---
### Answer Key
A. 1) a 2) a 3) a 4) b 5) a
B. 1) role, task, format 2) The AI has to guess 3) "You are an English teacher. Check my spelling."
C. Role + task + format, e.g. "You are a science teacher. Make 5 MCQs on plants for Grade 5, with answers at the end."

@@ Do not copy AI answers as your own work
[[DOC:lesson_plan]]
# Use AI to Learn, Not to Copy
**Grade 5 · AI & Digital Skills · Responsible Use · 35 minutes**

> **Big idea:** copying an AI answer and calling it yours is **dishonest** and you **learn nothing**. Use AI to **understand**, then write in **your own words**.

## Goals: students can
- explain why copying AI work is wrong
- tell the difference between learning help and copying
- follow the 3 steps: ask, understand, write yourself

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Recall | "What makes a prompt clear?" | Role, task, format |
| 4–9 | Hook | Story: Ali copied an AI essay, then could not answer one question in class | Discuss |
| 9–18 | Teach | Learning help vs copying chart | Sort examples |
| 18–27 | Practice | Groups sort 8 cards into "OK" and "Not OK" | Sort, explain |
| 27–32 | Think + exit | Think and Exit | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Honesty** (sadaqat) means work you show as yours is really yours.
2. **OK:** ask AI to explain an idea, give examples, or check your spelling.
3. **Not OK:** copy its essay or answers and hand them in as your own.
4. The 3 steps: **ask → understand → close the screen and write yourself**.
5. If you used AI, **say so** (e.g. "I used AI to understand the water cycle").

## Mind map
```mindmap
Honest AI use
- Why
  - honesty
  - real learning
- OK
  - explain ideas
  - examples
  - spell check
- Not OK
  - copy essays
  - copy answers
- 3 steps
  - ask
  - understand
  - write yourself
- Be open
  - say you used AI
```

## Let's practise
1. Ask AI to explain fractions → **OK**
2. Copy an AI essay for homework → **Not OK**
3. Ask AI for 5 practice questions → **OK**
4. Hand in an AI poem with your name → **Not OK**

## Think deeper
- Who loses when you copy? → **You** — you miss the learning and the exam will show it.
- Why tell the teacher you used AI? → It is **honest** and builds **trust**.

## Creative corner
Write a 5-line class pledge about using AI honestly, and decorate it.

## Exit ticket
1. Copying AI work is ______. → dishonest  2. The 3 steps? → ask, understand, write yourself  3. One OK use? → explain an idea

**Teacher tip:** link this to the Islamic value of honesty (amanat and sadaqat); students respond well.

[[DOC:worksheet:standard]]
# Worksheet: OK or Not OK?
Name: ______  Date: ______  Total Marks: 15

**A. Write OK or Not OK (5)**
1. Ask AI to explain photosynthesis ____ 2. Copy AI answers to a test ____ 3. Ask AI to check spelling ____ 4. Hand in an AI story as yours ____ 5. Ask AI for practice questions ____

**B. Fill in (4)**
1. Ask → ______ → write ______. 2. If you used AI, you should ______ it.

**C. Think (6)**
Sana's essay is due tomorrow. Write 3 honest ways AI could help her.

---
### Answer Key
A. 1) OK 2) Not OK 3) OK 4) Not OK 5) OK
B. 1) understand, yourself 2) say / tell
C. e.g. explain the topic, give an outline idea, check spelling after she writes (2 each)

[[DOC:homework]]
# Homework: My Honest AI Pledge
Name: ______  Date: ______

1. Write your own 3-line pledge for using AI honestly.
2. Share it with your parents and get it signed.
3. Write one way AI helped (or could help) you learn this week.

---
### Answer Key
1. Any honest pledge  2. Parent signature  3. Any learning use

[[DOC:test]]
# Test: Honest Use of AI
Name: ______  Date: ______  Time: 15 minutes  Total Marks: 15

**A. Choose (5)**
1. Copying AI work as your own is (a) honest (b) dishonest
2. OK use: (a) explain an idea (b) write my test
3. After understanding, you should (a) write yourself (b) copy
4. If you used AI, (a) say so (b) hide it
5. Who loses when you copy? (a) you (b) nobody

**B. Answer (6)**
1. Give 2 OK uses of AI. 2. Give 1 Not OK use. 3. Write the 3 steps.

**C. Explain (4)**
Why does copying AI answers hurt your learning?

---
### Answer Key
A. 1) b 2) a 3) a 4) a 5) a
B. 1) e.g. explain ideas, practice questions 2) e.g. copy an essay 3) ask, understand, write yourself
C. You do not understand the topic, so you cannot answer in class or the exam; it is also dishonest.

@@ Simple poster design
[[DOC:lesson_plan]]
# Designing a Simple Poster
**Grade 5 · AI & Digital Skills · Digital Creativity · 35 minutes**

> **Big idea:** a good poster has 3 parts — a big **title**, one strong **picture**, and **short text**. People should understand it in **5 seconds**.

## Goals: students can
- name the 3 parts of a poster
- use contrast, size and space to make a poster clear
- design a poster on paper or in Canva / MS Paint / PowerPoint

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Recall | "Where do you see posters?" | Roads, school |
| 4–8 | Hook | Show one crowded and one clean poster for 5 seconds each | Which is clear? |
| 8–16 | Teach | Title, picture, short text + 3 design rules | Copy rules |
| 16–28 | Practice | Design a "Save Water" poster (paper or computer) | Design |
| 28–32 | Think + exit | Gallery walk, Exit | Give feedback |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Title:** big, short, easy to read from far ("Save Water!").
2. **Picture:** one strong picture that matches the message.
3. **Short text:** 2–3 lines only, with the key information.
4. **Contrast:** dark text on light background (or light on dark).
5. **Space:** leave empty space so it does not look crowded.

## Mind map
```mindmap
Poster
- Title
  - big
  - short
- Picture
  - one strong
- Short text
  - 2–3 lines
- Design rules
  - contrast
  - space
  - few colours
- Tools
  - paper, Canva
  - Paint, PowerPoint
```

## Let's practise
1. The biggest text on a poster → **title**
2. Yellow text on white: good or bad? → **bad (low contrast)**
3. How many lines of text? → **2–3**
4. Time to understand a good poster → **5 seconds**

## Think deeper
- Why use only 2–3 colours? → Too many colours **confuse** the eye.
- Can AI make the picture? → It can help, but **check** it and say you used AI.

## Creative corner
Design a poster for your school's Sports Day: title, picture and 3 lines (date, place, invite).

## Exit ticket
1. The 3 parts? → title, picture, short text  2. One design rule? → contrast / space  3. A good poster is understood in… → 5 seconds

**Teacher tip:** display the best posters in the corridor; it motivates the whole class.

[[DOC:worksheet:standard]]
# Worksheet: Poster Design
Name: ______  Date: ______  Total Marks: 15

**A. Good or bad design? (5)**
1. Title in tiny letters ____ 2. One clear picture ____ 3. 20 lines of text ____ 4. Black text on white ____ 5. Empty space around items ____

**B. Fill in (4)**
1. A poster has a ______, a ______ and short ______. 2. Dark text on a light background gives good ______.

**C. Design (6)**
Draw a "Keep Our School Clean" poster in the box. (Title 2, picture 2, text 2)

---
### Answer Key
A. 1) bad 2) good 3) bad 4) good 5) good
B. 1) title, picture, text 2) contrast
C. Mark by the 3 parts

[[DOC:homework]]
# Homework: Poster Hunt
Name: ______  Date: ______

1. Find one poster or signboard near your home. What is its title?
2. Does it follow the 3 parts? Write one thing that is good and one to improve.
3. Draw a small poster: "Read a Book Today".

---
### Answer Key
1. Any real title  2. Sensible feedback  3. Check title, picture, short text

[[DOC:test]]
# Test: Poster Design
Name: ______  Date: ______  Time: 15 minutes  Total Marks: 15

**A. Choose (5)**
1. The title should be (a) big (b) tiny
2. Good contrast: (a) black on white (b) yellow on white
3. Poster text should be (a) short (b) long
4. Too many colours make a poster (a) confusing (b) clear
5. Empty space makes it (a) crowded (b) clean

**B. Answer (6)**
1. Name the 3 parts of a poster. 2. Give 2 design rules. 3. Name one tool to make a poster.

**C. Explain (4)**
Why should a poster be understood in 5 seconds?

---
### Answer Key
A. 1) a 2) a 3) a 4) a 5) b
B. 1) title, picture, short text 2) contrast, space (or few colours) 3) e.g. Canva, Paint, paper
C. People pass by quickly; if it is not clear fast, they ignore the message.
