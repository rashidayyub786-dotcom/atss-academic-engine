## Grade 7 | AI & Digital Skills

@@ Python basics: variables and input
[[DOC:lesson_plan]]
# Python Basics: Variables and Input
**Grade 7 · AI & Digital Skills · Programming · 35 minutes**

> **Big idea:** a **variable** is a named box that stores data: `name = "Sara"`. **input()** asks the user for data, and **print()** shows results. Data has **types**: text (**str**), whole numbers (**int**) and decimals (**float**). Use **int()** to turn typed text into a number.

## Goals: students can
- create variables of different types
- use input() and print() together
- convert input with int() and do simple maths

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Labelled boxes on the desk: "name", "age" | Fill |
| 4–8 | Hook | A program that greets you by name | Watch |
| 8–16 | Teach | Variables, types, input, int() | Copy |
| 16–27 | Practice | Greeting and age program (lab or paper) | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Variable:** `city = "Haripur"`, `age = 12`, `height = 1.45`
2. **Naming rules:** start with a letter, no spaces (use `_`), case matters.
3. **Input:** `name = input("Your name: ")` always gives **text**.
4. **Convert:** `age = int(input("Age: "))` then `print(age + 1)`.
5. **Print several things:** `print("Hello", name)`.

## Mind map
```mindmap
Python basics
- Variable
  - named box
- Types
  - str, int, float
- input()
  - gives text
- int()
  - text to number
- print()
  - show output
```

## Let's practise
1. Type of `"12"`: **str**; type of `12`: **int**
2. `x = 5` then `x = x + 2`; x is **7**
3. Valid name: `my_score` (not `my score`)

## Think deeper
- What goes wrong if you do `input("Age: ") + 1` without int()? Why?

## Exit ticket
1. What is a variable?
2. Write code to ask a user's city.
3. Why do we use int() with input()?

[[DOC:worksheet:standard]]
# Worksheet: Variables and Input
Name: ______  Date: ______  Total Marks: 15

**A. Type: str, int or float? (5)**
1. "Pakistan" 2. 25 3. 3.14 4. "100" 5. 0

**B. Valid (V) or Invalid (I) variable name? (5)**
1. total_marks 2. 2ndPlace 3. my name 4. score1 5. class-7

**C. What is the output? (2)**
```
a = 10
b = 4
print(a + b, a * b)
```

**D. Write a program that asks for two numbers and prints their sum (3)**

---
### Answer Key
A: 1) str 2) int 3) float 4) str 5) int
B: 1) V 2) I 3) I 4) V 5) I
C: 14 40
D: `a = int(input("First: "))`, `b = int(input("Second: "))`, `print(a + b)` (3)

[[DOC:homework]]
# Homework: About Me Program
Name: ______  Date: ______

1. Write a program that asks for a favourite colour and food, then prints a sentence using both. (Don't ask for addresses or phone numbers.)

---
### Answer Key
Two input() lines and one print() that joins them.

[[DOC:test]]
# Test: Variables and Input
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. input() gives: (a) a number (b) text (c) nothing
2. `int("7")` gives: (a) 7 (b) "7" (c) error always
3. A float: (a) 4 (b) 4.5 (c) "4"
4. Valid name: (a) first-name (b) first_name (c) 1name
5. `x = 3` then `x = x * 2`: x is (a) 3 (b) 5 (c) 6

**B. What is the output? (4)**
```
name = "Ali"
age = 12
print(name, "is", age + 1, "next year")
```

**C. Fix the code (3)**
```
age = input("Age: ")
print(age + 5)
```

**D. Write a program: ask length and width of a rectangle and print its area (8)**

---
### Answer Key
A: 1) b 2) a 3) b 4) b 5) c
B: Ali is 13 next year (4)
C: `age = int(input("Age: "))` (3)
D: two int(input()) lines (4), area = l * w (2), print (2)

@@ Conditions and loops in Python
[[DOC:lesson_plan]]
# Conditions and Loops in Python
**Grade 7 · AI & Digital Skills · Programming · 35 minutes**

> **Big idea:** **if / elif / else** lets a program **decide**; **loops** let it **repeat**. `for i in range(5)` repeats 5 times (0 to 4). `while` repeats **as long as** a condition is true. Indentation shows which lines belong inside.

## Goals: students can
- write if, elif and else with comparison operators
- use for with range()
- use a while loop that stops correctly

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | If it rains, take an umbrella. Else? | Say |
| 4–8 | Hook | Grade calculator demo | Watch |
| 8–16 | Teach | if/elif/else, range, while | Copy |
| 16–27 | Practice | Times-table and grade programs | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Compare:** `==` equal, `!=` not equal, `>`, `<`, `>=`, `<=`.
2. **Decide:**
```
if marks >= 80:
    print("A")
elif marks >= 60:
    print("B")
else:
    print("Keep trying")
```
3. **For loop:** `for i in range(1, 11): print(5 * i)` prints the 5 times table.
4. **While loop:** `count = 3` then `while count > 0:` print and `count = count - 1`.
5. **Avoid infinite loops:** make sure the condition becomes false.

## Mind map
```mindmap
Control flow
- if / elif / else
  - decisions
- Compare
  - ==, >, <
- for
  - range(n)
- while
  - until false
- Indentation
  - 4 spaces
```

## Exit ticket
1. What does `range(3)` give?
2. Write an if that prints "Even" when n % 2 == 0.
3. What is an infinite loop?

[[DOC:worksheet:standard]]
# Worksheet: Conditions and Loops
Name: ______  Date: ______  Total Marks: 15

**A. True or False when x = 7 (4)**
1. x > 5 2. x == 8 3. x != 7 4. x <= 7

**B. What is the output? (6)**
```
for i in range(1, 4):
    print(i * i)
n = 2
while n < 10:
    n = n * 2
print(n)
```

**C. Write a program: ask a temperature; print "Hot" if above 35, "Pleasant" if 20 to 35, else "Cold" (5)**

---
### Answer Key
A: 1) T 2) F 3) F 4) T
B: 1, 4, 9 then 16 (6)
C: int(input()), if t > 35, elif t >= 20, else, correct prints (5)

[[DOC:homework]]
# Homework: Table Printer
Name: ______  Date: ______

1. Write a program that asks for a number and prints its table from 1 to 10 using a for loop.

---
### Answer Key
`n = int(input())`, `for i in range(1, 11): print(n, "x", i, "=", n * i)`

[[DOC:test]]
# Test: Conditions and Loops
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. `range(4)` gives: (a) 1-4 (b) 0-3 (c) 0-4
2. "Not equal" is: (a) != (b) == (c) =/
3. else runs when: (a) the if is false (b) always (c) never
4. while repeats: (a) once (b) while the condition is true (c) 10 times
5. Code inside if must be: (a) indented (b) in capitals (c) in quotes

**B. What is the output? (5)**
```
total = 0
for i in range(1, 6):
    total = total + i
print(total)
if total > 10:
    print("Big")
```

**C. Find the bug and fix it (4)**
```
x = 1
while x < 5:
    print(x)
```

**D. Write a program: ask a mark (0–100) and print Pass (40 or more) or Fail; then print "Done" three times with a loop (6)**

---
### Answer Key
A: 1) b 2) a 3) a 4) b 5) a
B: 15 and Big (5)
C: infinite loop; add `x = x + 1` inside the loop (4)
D: if/else correct (3), loop printing Done three times (3)

@@ Machine learning: training and testing
[[DOC:lesson_plan]]
# Machine Learning: Training and Testing
**Grade 7 · AI & Digital Skills · AI Literacy · 35 minutes**

> **Big idea:** in **machine learning**, a computer learns a pattern from **labelled examples** (training) instead of being given every rule. We then **test** it on **new examples** it has not seen to check its **accuracy**. Tools like browser-based image trainers (Teachable-Machine style) let you try this with a webcam or photos.

## Goals: students can
- explain training data, labels and testing
- calculate a simple accuracy percentage
- explain why test data must be different from training data

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | How did you learn to tell a cat from a dog? | Share |
| 4–8 | Hook | Demo: train a model on "thumbs up / thumbs down" | Watch |
| 8–16 | Teach | Train, test, accuracy | Copy |
| 16–27 | Practice | Paper model: sort leaf cards by rules learned | Groups |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Classes and labels:** the groups we want, e.g. "mango leaf" and "neem leaf".
2. **Training:** give many varied, labelled examples for each class.
3. **Testing:** show new examples; count correct answers.
4. **Accuracy** = correct ÷ total × 100. 18 correct out of 20 = **90%**.
5. **Improve:** more examples, more variety (light, angles), balanced classes. **Never** test on the training pictures; that is like seeing the exam paper in advance.

## Mind map
```mindmap
Machine learning
- Labels
  - classes
- Training
  - many examples
- Testing
  - new examples
- Accuracy
  - correct / total
- Improve
  - more, varied data
```

## Let's practise
1. 45 correct out of 50: accuracy **90%**
2. Photos labelled "cat" used for learning: **training data**
3. Checking with new photos: **testing**

## Exit ticket
1. What is a label?
2. Why must test data be new?
3. 7 correct out of 10: accuracy?

[[DOC:worksheet:standard]]
# Worksheet: Training and Testing
Name: ______  Date: ______  Total Marks: 15

**A. Training (T) or Testing (S)? (4)**
1. giving 100 labelled apple photos 2. checking with 20 new photos 3. counting correct answers 4. adding more examples

**B. Find the accuracy (6)**
1. 8 of 10 2. 36 of 40 3. 15 of 25

**C. A model trained only on daytime photos fails at night. Explain why and how to fix it (5)**

---
### Answer Key
A: 1) T 2) S 3) S 4) T
B: 1) 80% 2) 90% 3) 60% (2 each)
C: no night examples in training (2); add night photos with labels and retrain (3)

[[DOC:homework]]
# Homework: Plan a Model
Name: ______  Date: ______

1. Plan a classifier for "ripe / unripe banana": classes, how many photos, how to make them varied, how to test.

---
### Answer Key
Two classes, many varied photos each, separate test set, accuracy check.

[[DOC:test]]
# Test: Machine Learning
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. ML learns from: (a) examples (b) only rules (c) luck
2. Testing uses: (a) training images (b) new images (c) no images
3. 9 correct of 10: (a) 9% (b) 90% (c) 19%
4. To improve a model: (a) more varied data (b) fewer examples (c) remove labels
5. A label is: (a) the price (b) the correct class name (c) the file size

**B. Explain the steps of training and testing a model (6)**

**C. Model A: 80 of 100 correct. Model B: 45 of 50 correct. Which is more accurate? Show working (4)**

**D. Why is it unfair to test a model on its training pictures? (5)**

---
### Answer Key
A: 1) a 2) b 3) b 4) a 5) b
B: collect, label, train, test on new data, measure accuracy, improve (6)
C: A 80%, B 90%; B is more accurate (4)
D: it has already seen them, so the score looks better than real performance (5)

@@ Improving answers with examples
[[DOC:lesson_plan]]
# Prompting: Improving Answers with Examples
**Grade 7 · AI & Digital Skills · Prompt Engineering · 35 minutes**

> **Big idea:** AI follows a pattern best when you **show it examples**. A **few-shot prompt** gives 2–3 examples of the input and the output you want, then the new input. This makes answers match your **format, style and level**.

## Goals: students can
- tell zero-shot from few-shot prompts
- write a few-shot prompt with clear examples
- check AI output against the examples

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Recall: role, context, task, format | Say |
| 4–8 | Hook | Same task with and without examples (teacher shows) | Compare |
| 8–16 | Teach | Zero-shot vs few-shot, structure | Copy |
| 16–27 | Practice | Write few-shot prompts on paper | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Zero-shot:** only an instruction: "Make a quiz question about water."
2. **Few-shot:** instruction + examples:
"Make one-line quiz questions with answers.  
Topic: Sun → Q: What star is closest to Earth? A: The Sun  
Topic: Moon → Q: What is Earth's natural satellite? A: The Moon  
Topic: Water → "
3. **Good examples** are short, correct and all in the **same format**.
4. **Check:** does the answer follow the examples? Is it **true**? Check facts in your textbook.
5. **Safety:** use AI only with a teacher or parent, and never share personal information.

## Mind map
```mindmap
Few-shot prompts
- Zero-shot
  - instruction only
- Few-shot
  - 2-3 examples
- Good examples
  - short, same format
- Check
  - format and facts
- Safety
  - no personal info
```

## Exit ticket
1. What is a few-shot prompt?
2. How many examples are usually enough?
3. Why must examples be correct?

[[DOC:worksheet:standard]]
# Worksheet: Few-Shot Prompts
Name: ______  Date: ______  Total Marks: 15

**A. Zero-shot (Z) or Few-shot (F)? (4)**
1. "Translate 'book' into Urdu." 2. "cat → billi, dog → kutta, bird → ?" 3. "Write a poem." 4. "Q: 2+2 A: 4; Q: 3+5 A: 8; Q: 6+1 A:"

**B. Complete the pattern the AI should follow (3)**
Country → Capital: Pakistan → Islamabad; China → Beijing; Turkey → ______

**C. Write a few-shot prompt (with 2 examples) that turns sentences into polite requests (8)**

---
### Answer Key
A: 1) Z 2) F 3) Z 4) F
B: Ankara (3)
C: instruction (2), two correct examples in the same format (4), new input (2)

[[DOC:homework]]
# Homework: Pattern Prompt
Name: ______  Date: ______

1. Write a few-shot prompt that makes simple word meanings for Grade 3 children. Give 2 examples.

---
### Answer Key
Instruction, two short examples, new word; child-friendly.

[[DOC:test]]
# Test: Improving Answers with Examples
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. A few-shot prompt has: (a) examples (b) no instruction (c) passwords
2. Good examples are: (a) long and mixed (b) short and same format (c) wrong
3. After getting an answer you should: (a) copy it straight away (b) share it online (c) check it
4. "Zero-shot" means: (a) no examples (b) zero words (c) zero answers
5. Never put in a prompt: (a) your topic (b) your password (c) your grade

**B. Explain why examples improve AI answers (5)**

**C. Write a few-shot prompt to make multiple-choice questions on fractions (10)**

---
### Answer Key
A: 1) a 2) b 3) c 4) a 5) b
B: shows the exact pattern, format, style and level wanted (5)
C: instruction (2), two complete MCQ examples (6), new input (2)

@@ Privacy and deepfakes
[[DOC:lesson_plan]]
# Privacy and Deepfakes
**Grade 7 · AI & Digital Skills · Responsible AI · 35 minutes**

> **Big idea:** AI can now make **fake but realistic** pictures, voices and videos called **deepfakes**. They can spread lies or hurt people. Protect yourself: keep **personal information private**, **never upload friends' photos without permission**, and **check before you believe or share**.

## Goals: students can
- explain what a deepfake is and why it can be harmful
- spot warning signs of fake media
- follow privacy rules for photos and data

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Can a photo lie? | Discuss |
| 4–8 | Hook | Show an obviously edited picture (teacher-made) | Spot |
| 8–16 | Teach | Deepfakes, signs, privacy rules | Copy |
| 16–27 | Practice | Real or fake? Scenario cards | Groups |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Deepfake:** media made or changed by AI to show someone saying or doing something they never did.
2. **Harms:** fake news, bullying, scams (fake voice asking for money), damage to someone's honour.
3. **Warning signs:** strange blinking or lips, odd hands or ears, blurry edges, robotic voice, shocking claim with no trusted source.
4. **Check:** look for the same news on trusted sites; ask an adult; don't forward in panic.
5. **Privacy rules:** no photos of others without permission; don't post school name, address or location; report fake content to an adult and the platform.

## Mind map
```mindmap
Deepfakes and privacy
- Deepfake
  - AI-made fake media
- Harms
  - lies, bullying, scams
- Signs
  - odd face, voice
- Check
  - trusted sources
- Privacy
  - permission first
  - report
```

## Exit ticket
1. What is a deepfake?
2. Give two warning signs.
3. What should you do before posting a friend's photo?

[[DOC:worksheet:standard]]
# Worksheet: Privacy and Deepfakes
Name: ______  Date: ______  Total Marks: 15

**A. Safe (S) or Unsafe (U)? (6)**
1. posting a class photo without asking 2. asking a friend before sharing their picture 3. forwarding a shocking video at once 4. checking news on a trusted site 5. sharing your live location publicly 6. reporting a fake video to an adult

**B. List four warning signs of a deepfake (4)**

**C. A voice message that sounds like your uncle asks for money urgently. What steps should your family take? (5)**

---
### Answer Key
A: 1) U 2) S 3) U 4) S 5) U 6) S
B: odd lips or blinking, strange hands, blurry edges, robotic voice, no trusted source (any four)
C: don't send money, call uncle on his known number, check with family, report the scam (5)

[[DOC:homework]]
# Homework: Family Rules
Name: ______  Date: ______

1. Discuss with your family and write 5 rules for sharing photos and checking videos.

---
### Answer Key
Five sensible, positive rules.

[[DOC:test]]
# Test: Privacy and Deepfakes
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. A deepfake is: (a) an AI-made fake (b) a real photo (c) a camera
2. Before sharing a friend's photo: (a) edit it (b) post fast (c) ask permission
3. A warning sign: (a) clear source (b) strange lip movement (c) normal voice
4. Fake content should be: (a) reported (b) forwarded (c) liked
5. Safe to post publicly: (a) home address (b) a drawing without your name (c) live location

**B. Explain three harms of deepfakes (6)**

**C. Write five rules for protecting your privacy online (5)**

**D. A video of a famous person saying something shocking goes viral. How will you check it? (4)**

---
### Answer Key
A: 1) a 2) c 3) b 4) a 5) b
B: misinformation, bullying, scams, damaged reputation (2 each)
C: five clear rules (5)
D: trusted news sources, official accounts, signs of editing, ask an adult (4)

@@ Video editing basics
[[DOC:lesson_plan]]
# Video Editing Basics
**Grade 7 · AI & Digital Skills · Digital Skills · 35 minutes**

> **Big idea:** video editing turns raw clips into a clear story. The basic tools are **cut** (split a clip), **trim** (remove unwanted start or end), **arrange** clips on a **timeline**, add **titles**, **transitions** and **music**, then **export**. Free mobile and desktop editors can do all of this.

## Goals: students can
- name the parts of an editor: media library, timeline, preview
- plan a 30-second video with a storyboard
- explain cut, trim, titles, transitions and export

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | What makes a short video interesting? | Share |
| 4–8 | Hook | Raw clip vs edited clip (teacher's own) | Compare |
| 8–16 | Teach | Editor parts and tools | Copy |
| 16–27 | Practice | 6-box storyboard: "Clean Classroom" | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Plan first:** a **storyboard** (boxes with a sketch and a note for each shot).
2. **Import** clips to the media library; drag them to the **timeline** in order.
3. **Trim** the boring start and end; **cut** to split a clip and delete the middle.
4. **Add** a title at the start, simple transitions (don't overuse), and music or voice that you are allowed to use (royalty-free or your own).
5. **Export** (e.g. MP4, 720p or 1080p). **Safety:** film only people who agree, and get a teacher's permission before posting.

## Mind map
```mindmap
Video editing
- Plan
  - storyboard
- Timeline
  - arrange clips
- Tools
  - cut, trim
  - titles, transitions
- Sound
  - royalty-free music
- Export
  - MP4
```

## Exit ticket
1. Difference between cut and trim?
2. What is a timeline?
3. Why use royalty-free music?

[[DOC:worksheet:standard]]
# Worksheet: Video Editing
Name: ______  Date: ______  Total Marks: 15

**A. Match the tool to its job (5)**
1. trim 2. cut 3. transition 4. title 5. export

(a) text on screen (b) split a clip (c) save the final video (d) remove start or end (e) smooth change between clips

**B. Draw a 6-box storyboard for "How to wash hands" (6)**

**C. Give four rules for good, safe school videos (4)**

---
### Answer Key
A: 1-d 2-b 3-e 4-a 5-c
B: six logical shots with notes (6)
C: steady camera, good light, short clips, permission to film, royalty-free music, teacher approval (any four)

[[DOC:homework]]
# Homework: Shot List
Name: ______  Date: ______

1. Write a shot list (5 shots, 5 seconds each) for a video about your school garden.

---
### Answer Key
Five shots with what to film and how long.

[[DOC:test]]
# Test: Video Editing Basics
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. Clips are arranged on the: (a) timeline (b) desktop (c) keyboard
2. Removing the boring start: (a) export (b) trim (c) title
3. Planning sketches: (a) spreadsheet (b) folder (c) storyboard
4. Common export format: (a) MP4 (b) DOCX (c) XLSX
5. Before filming people: (a) hide the camera (b) get permission (c) post first

**B. Explain the steps to edit a short video from clips to export (8)**

**C. Plan a 30-second video "Save Water": three shots, a title and music choice (7)**

---
### Answer Key
A: 1) a 2) b 3) c 4) a 5) b
B: import, arrange, trim/cut, titles, transitions, sound, export (8)
C: three shots (3), title (2), royalty-free music (2)
