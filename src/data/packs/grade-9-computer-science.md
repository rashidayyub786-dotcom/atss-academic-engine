## Grade 9 | Computer Science

@@ Problem-solving steps and algorithms
[[DOC:lesson_plan]]
# Problem Solving and Algorithms
**Grade 9 · Computer Science · Problem Solving · 35 minutes**

> **Big idea:** computers solve problems only when we give them an **algorithm**: a finite, ordered list of clear steps. Good problem solvers follow four stages: **define → plan → solve → test**. An algorithm must have **input, process, output**, be **unambiguous** and **end**.

## Goals: students can
- apply the four problem-solving stages to a real problem
- write a clear algorithm and test it with sample data

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Give directions from the gate to class | Speak |
| 4–8 | Hook | Were the directions clear and finite? | Discuss |
| 8–16 | Teach | Four stages, algorithm features | Copy |
| 16–27 | Practice | Algorithm for an electricity bill | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Define:** what is given (input), what is wanted (output), any limits. Example: find the area of a rectangle.
2. **Plan:** choose a method and write steps. Break big problems into smaller ones (**decomposition**).
3. **Algorithm:** Step 1 Start. Step 2 Input length L and width W. Step 3 Area = L × W. Step 4 Output Area. Step 5 Stop.
4. **Test (dry run):** L = 5, W = 3 → 15. Try edge cases: 0, decimals, negative input.
5. **Features:** finite, clear, ordered, has input and output, effective (each step can actually be done).

## Mind map
```mindmap
Problem solving
- Define
  - input, output
- Plan
  - decompose
- Solve
  - algorithm
- Test
  - dry run
  - edge cases
```

## Let's practise
1. Input and output for "convert minutes to hours"? **minutes → hours**
2. Dry run Area algorithm with L = 4, W = 2.5 → **10**

## Exit ticket
1. Write an algorithm to find the average of three numbers.

[[DOC:worksheet:standard]]
# Worksheet: Problem Solving and Algorithms
Name: ______  Date: ______  Total Marks: 15

**A. MCQs (4)**
1. An algorithm must: a) never end b) be finite c) be written in English only
2. Breaking a problem into smaller parts: a) decomposition b) output c) debugging
3. The first stage of problem solving: a) test b) define c) solve
4. A dry run means: a) testing steps by hand with sample data b) switching off c) deleting code

**B. Name the input, process and output (6)**
1. Calculate a bill: units × rate 2. Convert Celsius to Fahrenheit 3. Find the larger of two numbers

**C. Write an algorithm to calculate simple interest (P × R × T ÷ 100) and dry run it with P = 1000, R = 5, T = 2 (5)**

---
### Answer Key
A: 1) b 2) a 3) b 4) a
B: 1) units, rate / multiply / bill 2) C / F = C × 9 ÷ 5 + 32 / F 3) two numbers / compare / larger (2 each)
C: start, input P R T, SI = P×R×T/100, output, stop (3); dry run = 100 (2)

[[DOC:homework]]
# Homework: Algorithms in Life
Name: ______  Date: ______

1. Write an algorithm for making a cup of tea with at least 7 clear steps. Underline any step that has a decision.

2. Write and dry run an algorithm that finds the perimeter of a square.

---
### Answer Key
1: ordered, finite, decision such as "if sugar wanted".
2: input side, P = 4 × side, output; e.g. side 6 → 24.

[[DOC:test]]
# Test: Problem Solving and Algorithms
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. A step that can be done in practice is: a) effective b) infinite c) ambiguous
2. Testing with unusual values like 0 tests: a) edge cases b) colours c) speed only
3. Output of "add two numbers": a) the two numbers b) their sum c) the keyboard
4. Stages in order: a) solve, define, test, plan b) define, plan, solve, test c) test, plan, define, solve
5. "Add some sugar" is: a) clear b) ambiguous c) an output

**B. Short answers (6)**
1. List four features of a good algorithm. (4)
2. What is decomposition? Give an example. (2)

**C. Write an algorithm to find the area of a circle (πr²) and dry run it for r = 7 using π = 22/7. (9)**

---
### Answer Key
A: 1) a 2) a 3) b 4) b 5) b
B: 1) finite, clear, ordered, input/output, effective (any 4) 2) splitting a big task, e.g. school event into food, seating, invitations (2)
C: start, input r, A = π × r × r, output, stop (5); dry run 154 (4)

@@ Flowcharts and pseudocode
[[DOC:lesson_plan]]
# Flowcharts and Pseudocode
**Grade 9 · Computer Science · Problem Solving · 35 minutes**

> **Big idea:** a **flowchart** draws an algorithm with standard shapes; **pseudocode** writes it in structured English close to code. Example: find the **largest of three numbers** with decisions (diamonds / IF).

## Goals: students can
- use the standard flowchart symbols correctly
- write pseudocode with INPUT, IF...ELSE and OUTPUT

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Three bags: which is heaviest? How do you decide? | Discuss |
| 4–8 | Hook | Compare two at a time | Try |
| 8–16 | Teach | Symbols, flowchart, pseudocode | Copy |
| 16–27 | Practice | Draw the largest-of-three flowchart | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Symbols:** oval = Start/Stop; parallelogram = Input/Output; rectangle = Process; diamond = Decision (Yes/No); arrows = flow.
2. **Largest of three, idea:** compare A with B and C; if A is bigger than both, A is largest; else compare B with C.
3. **Pseudocode:**
```
INPUT A, B, C
IF A > B AND A > C THEN
    OUTPUT A
ELSE IF B > C THEN
    OUTPUT B
ELSE
    OUTPUT C
END IF
```
4. **Dry run:** A = 4, B = 9, C = 7 → first test false → B > C true → output **9**.
5. **Tips:** one entry and one exit, every diamond has two labelled exits, indent pseudocode blocks.

## Mind map
```mindmap
Flowcharts
- Oval
  - start, stop
- Parallelogram
  - input, output
- Rectangle
  - process
- Diamond
  - decision
- Pseudocode
  - IF ELSE
```

## Exit ticket
1. Draw the symbol and write one example for "Is marks ≥ 40?".

[[DOC:worksheet:standard]]
# Worksheet: Flowcharts and Pseudocode
Name: ______  Date: ______  Total Marks: 15

**A. Match symbol to use (4)**
1. Oval 2. Parallelogram 3. Rectangle 4. Diamond

Uses: a) decision b) start/stop c) process d) input/output

**B. Dry run the lesson pseudocode (6)**
1. A = 12, B = 5, C = 8 2. A = 3, B = 3, C = 10 3. A = 6, B = 2, C = 6

**C. Draw a flowchart that inputs marks and outputs "Pass" if marks ≥ 40, else "Fail" (5)**

---
### Answer Key
A: 1) b 2) d 3) c 4) a
B: 1) 12 2) 10 3) 6 (C is output because A > C is false; the value 6 is still correct) (2 each)
C: start, input, diamond, two outputs, stop (5)

[[DOC:homework]]
# Homework: Flowcharts
Name: ______  Date: ______

1. Draw a flowchart to check whether a number is even or odd (use remainder ÷ 2).

2. Write pseudocode that inputs age and outputs "Can vote" if age ≥ 18, else "Cannot vote yet".

---
### Answer Key
1: input N, diamond "N mod 2 = 0?", Yes → Even, No → Odd.
2: INPUT age / IF age >= 18 THEN OUTPUT "Can vote" ELSE OUTPUT "Cannot vote yet" END IF.

[[DOC:test]]
# Test: Flowcharts and Pseudocode
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. Decision symbol: a) diamond b) oval c) rectangle
2. "Total = A + B" goes in a: a) parallelogram b) rectangle c) diamond
3. A diamond has how many exits? a) one b) two c) none
4. Pseudocode is: a) a programming language b) structured English for an algorithm c) a picture
5. "INPUT marks" is shown in a: a) oval b) diamond c) parallelogram

**B. Dry run (6)**
For the largest-of-three pseudocode, give the output for: 1) 7, 7, 2 2) 1, 8, 15 3) 20, 30, 10

**C. Write pseudocode and draw a flowchart to find the smaller of two numbers (9)**

---
### Answer Key
A: 1) a 2) b 3) b 4) b 5) c
B: 1) 7 2) 15 3) 30 (2 each)
C: pseudocode 4, flowchart symbols and flow 5

@@ Number systems and conversions
[[DOC:lesson_plan]]
# Number Systems and Conversions
**Grade 9 · Computer Science · Binary System · 35 minutes**

> **Big idea:** computers store everything with two states, **0 and 1** (binary, base 2). We use **decimal** (base 10); programmers also use **hexadecimal** (base 16). Each place is a **power of the base**: in binary, 1, 2, 4, 8, 16... So **25 = 16 + 8 + 1 = 11001₂**.

## Goals: students can
- convert decimal ↔ binary
- convert binary ↔ hexadecimal using groups of four bits

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Light switches: on/off patterns | Count |
| 4–8 | Hook | How many patterns with 3 switches? (8) | Try |
| 8–16 | Teach | Place values, divide-by-2, hex | Copy |
| 16–27 | Practice | Conversions in pairs | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Binary → decimal:** 11001₂: place values 16 8 4 2 1 → 16 + 8 + 0 + 0 + 1 = **25**.
2. **Decimal → binary (divide by 2):** 25 ÷ 2 = 12 r1; 12 ÷ 2 = 6 r0; 6 ÷ 2 = 3 r0; 3 ÷ 2 = 1 r1; 1 ÷ 2 = 0 r1. Read remainders **bottom to top**: **11001**.
3. **Hexadecimal digits:** 0–9 then A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.
4. **Binary → hex:** group 4 bits from the right: 1101 0110 → D 6 → **D6₁₆**. Hex → binary: replace each digit by 4 bits.
5. **Units:** 1 bit; 8 bits = 1 byte; 1024 bytes = 1 KB.

## Mind map
```mindmap
Number systems
- Decimal
  - base 10
- Binary
  - base 2
  - divide by 2
- Hexadecimal
  - base 16
  - A to F
- Units
  - bit, byte
```

## Let's practise
1. 1010₂ = **10**
2. 13 = **1101₂**
3. 1111₂ = **F₁₆**

## Exit ticket
1. Convert 19 to binary and 10110₂ to decimal.

[[DOC:worksheet:standard]]
# Worksheet: Number Systems
Name: ______  Date: ______  Total Marks: 15

**A. Binary to decimal (4)**
1. 101₂ 2. 1100₂ 3. 10011₂ 4. 111111₂

**B. Decimal to binary (4)**
1. 6 2. 17 3. 30 4. 64

**C. Hexadecimal (5)**
1. 1010 1111₂ to hex 2. 3C₁₆ to binary 3. B₁₆ to decimal 4. 0001 1001₂ to hex 5. FF₁₆ to decimal

**D. How many bits are in 3 bytes? (2)**

---
### Answer Key
A: 1) 5 2) 12 3) 19 4) 63
B: 1) 110 2) 10001 3) 11110 4) 1000000
C: 1) AF 2) 0011 1100 3) 11 4) 19 5) 255
D: 24 bits

[[DOC:homework]]
# Homework: Binary Code
Name: ______  Date: ______

1. Convert your age and your house number (or any two numbers) to binary, showing the divide-by-2 working.

2. Make a table of 0–15 in decimal, binary (4 bits) and hex.

---
### Answer Key
1: correct remainders read bottom to top.
2: 0 0000 0 … 9 1001 9, 10 1010 A … 15 1111 F.

[[DOC:test]]
# Test: Number Systems and Conversions
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. Base of binary: a) 2 b) 8 c) 10
2. Hex digit for 12: a) B b) D c) C
3. 1 byte = a) 4 bits b) 8 bits c) 16 bits
4. 100₂ = a) 4 b) 100 c) 2
5. In divide-by-2, remainders are read: a) top to bottom b) bottom to top c) any order

**B. Convert, showing working (12)**
1. 25 to binary 2. 45 to binary 3. 110110₂ to decimal 4. 1110 0101₂ to hex 5. 2F₁₆ to decimal 6. 9A₁₆ to binary

**C. Why do computers use binary rather than decimal? (3)**

---
### Answer Key
A: 1) a 2) c 3) b 4) a 5) b
B: 1) 11001 2) 101101 3) 54 4) E5 5) 47 6) 1001 1010 (2 each)
C: circuits have two reliable states (on/off), simple and less error-prone (3)

@@ Networks and the internet
[[DOC:lesson_plan]]
# Networks and the Internet
**Grade 9 · Computer Science · Networks · 35 minutes**

> **Big idea:** a **network** is two or more devices connected to share data and resources. Networks differ by **size** (PAN, LAN, MAN, WAN) and by **topology**, the way devices are connected: in a **star** every device links to a central switch; in a **bus** all share one cable. The **internet** is a worldwide network of networks.

![Star and bus topologies](figures/g9cs-topology.svg)

## Goals: students can
- name network types by size and compare star and bus topologies
- describe how the internet carries data in packets

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | How many devices at home share Wi-Fi? | Count |
| 4–8 | Hook | Draw how they connect | Sketch |
| 8–16 | Teach | Types, topologies, internet | Copy |
| 16–27 | Practice | Compare table, scenario | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **By size:** PAN (phone + earbuds), LAN (school lab), MAN (city), WAN (across countries; the internet is the largest).
2. **Star:** central switch; one cable failing affects only one PC, easy to add devices; but if the switch fails all stop.
3. **Bus:** one backbone cable with terminators; cheap, little cable; but a backbone break stops everything and traffic collides.
4. **Devices:** switch (connects LAN devices), router (connects networks, e.g. home to internet), modem/ONT (links to the ISP).
5. **Internet:** data is cut into **packets** with addresses (IP); packets may travel different routes and are rebuilt at the destination.

## Mind map
```mindmap
Networks
- Size
  - PAN, LAN
  - MAN, WAN
- Topology
  - star
  - bus
- Devices
  - switch, router
- Internet
  - packets, IP
```

## Exit ticket
1. Give one advantage and one disadvantage of star topology.

[[DOC:worksheet:standard]]
# Worksheet: Networks
Name: ______  Date: ______  Total Marks: 15

**A. Network type (4)**
1. A smartwatch linked to a phone 2. A school computer lab 3. Banks linking branches across Pakistan 4. A cable TV network covering one city

**B. Star or Bus? (5)**
1. Uses a central switch 2. One backbone cable 3. Needs terminators 4. A single cable break affects only one PC 5. Cheapest to cable for a few PCs

**C. Explain how a photo is sent over the internet using the word "packets" (6)**

---
### Answer Key
A: 1) PAN 2) LAN 3) WAN 4) MAN
B: 1) Star 2) Bus 3) Bus 4) Star 5) Bus
C: photo split into packets (2), each with destination IP (2), routes through routers and rebuilt in order (2)

[[DOC:homework]]
# Homework: My Network Map
Name: ______  Date: ______

1. Draw your home or school network: devices, router, connection to the internet. Label the topology.

2. Write three rules to keep a home Wi-Fi network safe.

---
### Answer Key
1: router central, devices labelled, likely star (wireless star).
2: strong password, change default router password, don't share with strangers, update router.

[[DOC:test]]
# Test: Networks and the Internet
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. The internet is a: a) LAN b) WAN c) PAN
2. Device that joins different networks: a) router b) monitor c) printer
3. Bus topology needs: a) a central switch b) terminators c) satellites
4. Data on the internet travels in: a) packets b) letters c) one big file only
5. If the central switch fails in a star network: a) one PC stops b) all PCs lose connection c) nothing happens

**B. Compare star and bus topology: two advantages and two disadvantages each (8)**

**C. Short answers (7)**
1. Define a network and give two benefits. (3)
2. What is the role of an IP address? (2)
3. Difference between a switch and a router. (2)

---
### Answer Key
A: 1) b 2) a 3) b 4) a 5) b
B: Star: isolated failures, easy to add / switch is single point of failure, more cable; Bus: cheap, less cable / backbone failure stops all, collisions (1 each)
C: 1) connected devices sharing data; share files, printers, internet (3) 2) identifies a device so packets reach it (2) 3) switch connects devices in one LAN; router connects networks (2)

@@ Data and privacy
[[DOC:lesson_plan]]
# Data and Privacy: Encryption Basics
**Grade 9 · Computer Science · Data & Privacy · 35 minutes**

> **Big idea:** **personal data** (name, CNIC, address, location, photos) must be protected. **Encryption** scrambles data with a **key** so only someone with the right key can read it. A simple example is the **Caesar cipher**: shift each letter; with shift 3, **CAT → FDW**. Real systems (HTTPS, WhatsApp) use much stronger maths.

## Goals: students can
- identify personal data and good privacy habits
- encrypt and decrypt with a Caesar cipher and explain keys

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Passing a secret note in class | Discuss |
| 4–8 | Hook | Coded note on the board: decode it | Try |
| 8–16 | Teach | Personal data, encryption, keys | Copy |
| 16–27 | Practice | Caesar cipher pairs | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Plaintext** (readable) → encrypt with a **key** → **ciphertext** (scrambled) → decrypt → plaintext.
2. **Caesar shift 3:** A→D, B→E ... X→A, Y→B, Z→C. HELLO → **KHOOR**. Decrypt by shifting back 3.
3. **Weakness:** only 25 possible shifts, so it is easy to break; modern encryption has keys too many to guess.
4. **Where used:** HTTPS padlock in browsers, end-to-end encrypted chats, saved passwords, bank cards.
5. **Privacy habits:** strong passwords and 2-step verification, don't overshare location, check app permissions, think before posting.

## Mind map
```mindmap
Data and privacy
- Personal data
- Encryption
  - plaintext
  - key
  - ciphertext
- Caesar
  - shift 3
- Habits
  - strong password
  - permissions
```

## Exit ticket
1. Encrypt SCHOOL with shift 3.

[[DOC:worksheet:standard]]
# Worksheet: Encryption and Privacy
Name: ______  Date: ______  Total Marks: 15

**A. Encrypt with shift 3 (4)**
1. DOG 2. CODE 3. ZOO 4. PAKISTAN

**B. Decrypt (shift 3) (4)**
1. VXQ 2. EDOO 3. NHB 4. ZRUOG

**C. Personal data or not? (4)**
1. CNIC number 2. Your favourite colour in a class poll (anonymous) 3. Home address 4. A live location

**D. Write two privacy habits (3)**

---
### Answer Key
A: 1) GRJ 2) FRGH 3) CRR 4) SDNLVWDQ
B: 1) SUN 2) BALL 3) KEY 4) WORLD
C: 1) Yes 2) No 3) Yes 4) Yes
D: strong password/2-step, check permissions, don't share location, think before posting (any 2, 3 marks)

[[DOC:homework]]
# Homework: Secret Messages
Name: ______  Date: ______

1. Write a 6-word message to a classmate in Caesar cipher with shift 5. Write the plaintext separately for the teacher.

2. Check one app on a family phone (with a parent) and list the permissions it has. Which one is not needed?

---
### Answer Key
1: correct shift 5 (A→F).
2: reasoned answer, e.g. a torch app does not need contacts.

[[DOC:test]]
# Test: Data and Privacy
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. Scrambled data is called: a) plaintext b) ciphertext c) password
2. Decrypting needs the: a) key b) screen c) printer
3. Caesar shift 3 turns A into: a) C b) D c) X
4. The HTTPS padlock shows: a) the connection is encrypted b) the site is free c) the site is fast
5. Personal data includes: a) the boiling point of water b) your CNIC number c) a famous poem

**B. Encrypt / decrypt (shift 3) (6)**
1. Encrypt: DATA 2. Encrypt: SAFE 3. Decrypt: SULYDFB

**C. Short answers (9)**
1. Why is the Caesar cipher weak? (3)
2. Explain encryption with the words plaintext, key and ciphertext. (3)
3. Give three ways to protect your data online. (3)

---
### Answer Key
A: 1) b 2) a 3) b 4) a 5) b
B: 1) GDWD 2) VDIH 3) PRIVACY (2 each)
C: 1) only 25 shifts, easy to try all (3) 2) plaintext + key → ciphertext; key reverses it (3) 3) strong password, 2-step verification, limit sharing (3)

@@ HTML basics
[[DOC:lesson_plan]]
# HTML Basics: Tags, Links and Images
**Grade 9 · Computer Science · Designing Websites · 35 minutes**

> **Big idea:** every web page is written in **HTML**, which uses **tags** in angle brackets to label content: `<h1>` heading, `<p>` paragraph, `<a>` link, `<img>` image. Most tags come in pairs (`<p>`...`</p>`). Browsers read the tags and display the page.

## Goals: students can
- write the basic structure of an HTML page
- add headings, paragraphs, a link and an image with attributes

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Open any web page: what parts do you see? | List |
| 4–8 | Hook | View page source (teacher demo) | Watch |
| 8–16 | Teach | Structure, tags, attributes | Copy |
| 16–27 | Practice | Write "My School" page on paper / Notepad | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Structure:**
```
<!DOCTYPE html>
<html>
<head><title>My School</title></head>
<body>
  <h1>Welcome</h1>
  <p>We love learning.</p>
</body>
</html>
```
2. **Headings:** `<h1>` (largest) to `<h6>`. **Paragraph:** `<p>`. **Line break:** `<br>` (no closing tag).
3. **Link:** `<a href="https://www.example.com">Visit</a>`; `href` is an **attribute** giving the address.
4. **Image:** `<img src="school.jpg" alt="School building" width="300">`; `alt` describes the image for screen readers.
5. **Save** as `index.html` and open in a browser. Use only your own or free-licensed images.

## Mind map
```mindmap
HTML
- Structure
  - html, head, body
- Text
  - h1 to h6
  - p, br
- Link
  - a href
- Image
  - img src alt
```

## Exit ticket
1. Write the tag for a link to `https://www.example.com` that shows the text "Go".

[[DOC:worksheet:standard]]
# Worksheet: HTML Basics
Name: ______  Date: ______  Total Marks: 15

**A. Name the tag (5)**
1. Largest heading 2. Paragraph 3. Link 4. Image 5. Line break

**B. Find and fix the error (6)**
1. `<p>Hello<p>` 2. `<img href="cat.jpg">` 3. `<a src="page.html">Next</a>`

**C. Write HTML for a page titled "My Hobby" with a heading, one paragraph and one image with alt text (4)**

---
### Answer Key
A: 1) `<h1>` 2) `<p>` 3) `<a>` 4) `<img>` 5) `<br>`
B: 1) closing tag `</p>` 2) use `src`, add `alt` 3) use `href` (2 each)
C: title in head, h1, p, img with src and alt (1 each)

[[DOC:homework]]
# Homework: My First Page
Name: ______  Date: ______

1. Write (or type in Notepad) a page "About My City" with an h1, two paragraphs, one link and one image.

2. Explain in two sentences why the `alt` attribute is important.

---
### Answer Key
1: correct structure, all elements present.
2: describes images for visually impaired users and shows if the image fails to load.

[[DOC:test]]
# Test: HTML Basics
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. HTML pages are opened in a: a) browser b) calculator c) printer
2. Visible page content goes inside: a) `<head>` b) `<body>` c) `<title>`
3. The link address attribute: a) src b) alt c) href
4. A tag with no closing tag: a) `<br>` b) `<p>` c) `<h1>`
5. `alt` text is for: a) colour b) describing an image c) links

**B. Write the output or meaning (6)**
1. `<h2>News</h2>` 2. `<a href="contact.html">Contact</a>` 3. `<img src="logo.png" alt="Logo">`

**C. Write a complete HTML page for a school event with a title, heading, paragraph, link and image (9)**

---
### Answer Key
A: 1) a 2) b 3) c 4) a 5) b
B: 1) a second-level heading "News" 2) a link "Contact" that opens contact.html 3) shows logo.png; "Logo" if it fails (2 each)
C: doctype/html/head/title/body (3), h1 and p (2), link (2), image with alt (2)

@@ Programming fundamentals
[[DOC:lesson_plan]]
# Programming Fundamentals: Variables and Data Types
**Grade 9 · Computer Science · Programming · 35 minutes**

> **Big idea:** a **variable** is a named box in memory that holds a value that can change. Each value has a **data type**: **integer** (whole number), **float** (decimal), **string** (text) or **boolean** (True/False). The type decides what operations make sense: you can add numbers, but "5" + "5" joins text into "55".

## Goals: students can
- declare variables with meaningful names and assign values
- identify data types and convert between them

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Labelled jars in a kitchen | Discuss |
| 4–8 | Hook | Why "5" + "5" gives "55" | Predict |
| 8–16 | Teach | Variables, naming, types, conversion | Copy |
| 16–27 | Practice | Predict outputs | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Assign:** `age = 14`, `price = 99.5`, `name = "Sana"`, `passed = True`.
2. **Names:** start with a letter or underscore, no spaces, meaningful: `total_marks`, not `x1`. Names are case-sensitive.
3. **Types:** `type(14)` → int; `type(99.5)` → float; `type("Hi")` → str; `type(True)` → bool.
4. **Conversion:** `int("25")` → 25; `str(10)` → "10"; `float(3)` → 3.0. `input()` always gives a **string**, so use `int(input())` for numbers.
5. **Constants:** values that should not change, written in capitals by convention: `PI = 3.14`.

## Mind map
```mindmap
Variables
- Name
  - meaningful
- Value
  - can change
- Types
  - int, float
  - str, bool
- Convert
  - int(), str()
```

## Let's practise
1. `"5" + "5"` → **"55"**
2. `5 + 5` → **10**
3. `int("7") * 2` → **14**

## Exit ticket
1. Give the data type of: 42, 3.5, "42", False.

[[DOC:worksheet:standard]]
# Worksheet: Variables and Data Types
Name: ______  Date: ______  Total Marks: 15

**A. Data type (5)**
1. 100 2. "Haripur" 3. 0.75 4. True 5. "3.14"

**B. Valid variable name? Yes or No (4)**
1. total_marks 2. 2ndName 3. student name 4. _count

**C. Predict the output (6)**
1. `a = 4` then `a = a + 3` then `print(a)` 2. `print("Hi" * 3)` 3. `print(str(5) + "0")` 4. `print(int("8") + 2)` 5. `print(10 / 4)` 6. `print(type(10 / 2))`

---
### Answer Key
A: 1) int 2) str 3) float 4) bool 5) str
B: 1) Yes 2) No 3) No 4) Yes
C: 1) 7 2) HiHiHi 3) 50 4) 10 5) 2.5 6) float

[[DOC:homework]]
# Homework: Variables
Name: ______  Date: ______

1. Write a program that stores your favourite book's title, pages and rating (out of 5) in variables and prints a sentence using them.

2. Write a program that inputs two numbers with `int(input())` and prints their sum.

---
### Answer Key
1: three variables of suitable types; print with commas or str().
2: `a = int(input())`, `b = int(input())`, `print(a + b)`.

[[DOC:test]]
# Test: Variables and Data Types
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. `"12"` is a: a) string b) integer c) float
2. `input()` returns a: a) float b) integer c) string
3. Valid name: a) my-age b) my_age c) my age
4. `True` is a: a) bool b) string c) int
5. `float(7)` gives: a) 7 b) 7.0 c) "7"

**B. Predict output (8)**
1. `x = 10` then `x = x * 2` then `print(x)` 2. `print("3" + "4")` 3. `print(3 + 4)` 4. `print(int("6") * 3)`

**C. Write a program that inputs the length and width of a room and prints its area (4)**

**D. Why must input be converted before adding numbers? (3)**

---
### Answer Key
A: 1) a 2) c 3) b 4) a 5) b
B: 1) 20 2) 34 3) 7 4) 18 (2 each)
C: two int/float inputs, multiply, print (4)
D: input is text; "3" + "4" joins to "34" instead of adding (3)
