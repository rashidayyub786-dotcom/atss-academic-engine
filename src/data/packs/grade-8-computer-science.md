## Grade 8 | Computer Science

@@ Data storage units
[[DOC:lesson_plan]]
# Data Storage Units
**Grade 8 · Computer Science · Computer Systems · 35 minutes**

> **Big idea:** computers store everything as **bits** (0 or 1). **8 bits = 1 byte**, about one letter. Bigger units go up in steps of **1024**: 1 KB = 1024 bytes, 1 MB = 1024 KB, 1 GB = 1024 MB, 1 TB = 1024 GB.

## Goals: students can
- order storage units from bit to terabyte
- convert between units
- estimate file sizes and choose storage devices

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | How much storage does your family's phone have? | Share |
| 4–8 | Hook | How many photos fit in 64 GB? | Guess |
| 8–16 | Teach | Units ladder, conversions | Copy |
| 16–27 | Practice | Conversion relay | Teams |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Bit** = one 0 or 1. **Nibble** = 4 bits. **Byte** = 8 bits (one character like "A").
2. **Ladder:** byte → KB → MB → GB → TB, each × 1024.
3. **Going up (bigger unit):** divide by 1024. 2048 KB = **2 MB**.
4. **Going down (smaller unit):** multiply by 1024. 3 GB = **3072 MB**.
5. **Typical sizes:** text page ≈ 2 KB, phone photo ≈ 3 MB, song ≈ 4 MB, HD film ≈ 2 GB. **Devices:** USB drive, hard disk, SSD, memory card, cloud.

## Mind map
```mindmap
Storage units
- Bit
  - 0 or 1
- Byte
  - 8 bits
- KB, MB, GB, TB
  - × 1024
- Convert
  - up: ÷ 1024
  - down: × 1024
- Devices
  - USB, SSD, cloud
```

## Let's practise
1. 16 bits = **2 bytes**
2. 5 MB = **5120 KB**
3. 1 GB holds about how many 4 MB songs? **256**

## Think deeper
- Why do computers use 1024 instead of 1000? (Hint: 2¹⁰ = 1024.)

## Exit ticket
1. Order: GB, bit, KB, byte, TB, MB.
2. Convert 4096 MB to GB.

[[DOC:worksheet:standard]]
# Worksheet: Data Storage Units
Name: ______  Date: ______  Total Marks: 15

**A. Fill in (5)**
1. 1 byte = ______ bits 2. 1 KB = ______ bytes 3. 1 MB = ______ KB 4. 1 GB = ______ MB 5. 1 TB = ______ GB

**B. Convert (6)**
1. 3 KB to bytes 2. 10240 KB to MB 3. 2 GB to MB

**C. A memory card has 8 GB. Each photo is 4 MB. How many photos fit? (2)**

**D. Name two storage devices (2)**

---
### Answer Key
A: 1) 8 2) 1024 3) 1024 4) 1024 5) 1024 (1 each)
B: 1) 3072 bytes 2) 10 MB 3) 2048 MB (2 each)
C: 8 × 1024 = 8192 MB ÷ 4 = 2048 photos (2)
D: e.g. USB drive, hard disk (1 each)

[[DOC:homework]]
# Homework: Storage at Home
Name: ______  Date: ______

1. Check a phone or computer at home (with permission): total storage and free space. Write both in GB and MB.
2. Convert 750 MB to KB.

---
### Answer Key
1) values vary; MB = GB × 1024 2) 768,000 KB

[[DOC:test]]
# Test: Data Storage Units
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. Smallest unit: (a) byte (b) bit (c) KB
2. 1 byte = (a) 4 bits (b) 8 bits (c) 1024 bits
3. 1 GB = (a) 1024 MB (b) 1000 KB (c) 8 MB
4. Biggest unit: (a) GB (b) MB (c) TB
5. To convert GB to MB we: (a) multiply by 1024 (b) divide by 1024 (c) add 1024

**B. Convert (9)**
1. 6 MB to KB 2. 3072 GB to TB 3. 64 bits to bytes

**C. A school saves 500 report cards of 2 MB each. Will they fit on a 1 GB USB? Show working (3)**

**D. Why do videos need much more storage than text? (3)**

---
### Answer Key
A: 1) b 2) b 3) a 4) c 5) a
B: 1) 6144 KB 2) 3 TB 3) 8 bytes (3 each)
C: 1000 MB < 1024 MB, yes (3)
D: video has many pictures per second plus sound, so many more bytes (3)

@@ How the internet works
[[DOC:lesson_plan]]
# How the Internet Works
**Grade 8 · Computer Science · Networks · 35 minutes**

> **Big idea:** the **internet** is a huge network of networks. Each device has an **IP address**. Data is split into small **packets**, sent through **routers**, and joined again at the destination. **DNS** turns names like *example.com* into IP addresses.

## Goals: students can
- explain IP address, router, packet and DNS
- describe what happens when you open a website
- tell the internet from the World Wide Web

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | What happens when you type a website name? | Guess |
| 4–8 | Hook | Postal letter vs internet packet | Compare |
| 8–16 | Teach | IP, packets, routers, DNS, ISP | Copy |
| 16–27 | Practice | Packet game: cut a message into cards and pass through "routers" | Class |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **IP address:** a device's address on a network, e.g. 192.168.1.5.
2. **Router:** a device that sends packets on the best path between networks. Your home Wi-Fi box is a router.
3. **Packets:** data is cut into small pieces, each with the sender and receiver address; they may take different routes and are reassembled.
4. **DNS:** the internet's phone book: name → IP address. **ISP:** company that connects you (PTCL, mobile networks).
5. **Internet vs Web:** the internet is the network; the **World Wide Web** is websites on it. Email and video calls also use the internet.

## Mind map
```mindmap
Internet
- Network of networks
- IP address
- Router
  - best path
- Packets
  - split, rejoin
- DNS
  - name to IP
- ISP
- Web
  - websites
```

## Let's practise
1. Which turns a website name into an IP? **DNS**
2. Who sends packets on the best route? **router**
3. Is email part of the web? **No, it uses the internet**

## Think deeper
- Why is it useful that packets can take different routes?

## Exit ticket
1. Define IP address.
2. Put in order: DNS lookup, packets arrive, type name, page shows.

[[DOC:worksheet:standard]]
# Worksheet: How the Internet Works
Name: ______  Date: ______  Total Marks: 15

**A. Match (5)**
1. IP address 2. Router 3. Packet 4. DNS 5. ISP

Meanings: small piece of data / company giving internet / device's network address / sends data on best path / turns names into IPs

**B. Order the steps (5)**
browser shows page · type website name · DNS finds IP · packets travel through routers · server sends packets

**C. Write two differences between the internet and the web (3)**

**D. Name two ISPs in Pakistan (2)**

---
### Answer Key
A: 1) network address 2) best path 3) small piece 4) names to IPs 5) company (1 each)
B: type name → DNS finds IP → server sends packets → packets travel through routers → browser shows page (5)
C: internet is the network; web is websites; email uses internet not web (3)
D: e.g. PTCL, any mobile network (1 each)

[[DOC:homework]]
# Homework: Draw the Journey
Name: ______  Date: ______

1. Draw a comic strip (5 boxes) showing a message travelling from your phone to a friend's phone over the internet.

---
### Answer Key
Phone → router/tower → ISP → internet routers → friend's network → friend's phone; packets labelled.

[[DOC:test]]
# Test: How the Internet Works
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. DNS converts: (a) names to IP addresses (b) photos to text (c) sound to light
2. Data on the internet travels in: (a) packets (b) boxes (c) one big piece
3. A router: (a) stores films (b) sends data on the best path (c) prints pages
4. The World Wide Web is: (a) the cables (b) websites on the internet (c) a router
5. An ISP is a: (a) virus (b) company giving internet access (c) website

**B. Explain what happens from typing a website name to seeing the page (8)**

**C. Explain why packets carry sender and receiver addresses (4)**

**D. Give three uses of the internet for students (3)**

---
### Answer Key
A: 1) a 2) a 3) b 4) b 5) b
B: DNS lookup, request to server, packets sent, routers, reassembled, browser displays (8)
C: so routers know where to send them and the receiver can reply and rebuild the message (4)
D: research, online lessons, email teachers (1 each)

@@ Python: functions and simple projects
[[DOC:lesson_plan]]
# Python: Functions and a Grade Calculator
**Grade 8 · Computer Science · Programming · 35 minutes**

> **Big idea:** a **function** is a named block of code that does one job. We **define** it once with `def` and **call** it many times. Functions take **parameters** (inputs) and can **return** a result. They keep programs short and tidy.

## Goals: students can
- define and call a function with parameters
- use `return`
- build a grade calculator with if/elif/else

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Recall: if/else to check a number is positive | Write |
| 4–8 | Hook | A recipe is like a function: inputs → steps → output | Discuss |
| 8–16 | Teach | def, parameters, return, calling | Copy |
| 16–27 | Practice | Build the grade calculator | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Define:** `def greet(name):` then an indented line `print("Salam", name)`.
2. **Call:** `greet("Ayesha")` prints *Salam Ayesha*.
3. **Return:** `def area(l, w):` with `return l * w`; `area(5, 3)` gives 15.
4. **Grade calculator:**
```
def grade(marks):
    if marks >= 80:
        return "A"
    elif marks >= 60:
        return "B"
    elif marks >= 40:
        return "C"
    else:
        return "Fail"
print(grade(72))
```
5. Output: **B**. No computer? Trace the code on paper with different marks.

## Mind map
```mindmap
Functions
- def name()
- Parameters
  - inputs
- return
  - output
- Call
  - reuse
- Project
  - grade calculator
```

## Let's practise
1. `grade(85)` returns **"A"**
2. `grade(39)` returns **"Fail"**
3. `area(4, 4)` returns **16**

## Think deeper
- Why is it better to write `grade()` once than repeat the if-statements for every student?

## Exit ticket
1. Write a function `double(n)` that returns n × 2.
2. What does `grade(60)` return?

[[DOC:worksheet:standard]]
# Worksheet: Python Functions
Name: ______  Date: ______  Total Marks: 15

**A. What is the output? (6)**
1. `grade(91)` 2. `grade(40)` 3. `area(7, 2)`

**B. Find the error (4)**
1. `def add(a, b)` (missing something) 2. `return a+b` written with no indentation inside the function

**C. Write a function `square(n)` that returns n × n, and call it with 9 (3)**

**D. Write one use of functions in a real app (2)**

---
### Answer Key
A: 1) A 2) C 3) 14 (2 each)
B: 1) missing colon `:` 2) the body must be indented (2 each)
C: `def square(n):` / `    return n * n` / `print(square(9))` → 81 (3)
D: e.g. calculating a bill in a shop app (2)

[[DOC:homework]]
# Homework: Mini Project
Name: ______  Date: ______

1. Write a function `percentage(obtained, total)` that returns the percentage. Use it with `grade()` to print the grade for 450 out of 600.

---
### Answer Key
`def percentage(o, t):` / `    return o / t * 100`; 75 → grade "B"

[[DOC:test]]
# Test: Python Functions
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. A function is defined with: (a) func (b) def (c) define
2. Inputs to a function are: (a) parameters (b) loops (c) comments
3. `return` gives back: (a) an error (b) a result (c) a new file
4. Code inside a function must be: (a) indented (b) in capitals (c) on one line
5. `grade(80)` returns: (a) "B" (b) "Fail" (c) "A"

**B. Trace and write the output (6)**
1. `print(grade(59))` 2. `print(area(10, 3))` 3. `print(grade(100))`

**C. Write a function `is_even(n)` that returns True if n is even, else False (6)**

**D. Explain two benefits of using functions (3)**

---
### Answer Key
A: 1) b 2) a 3) b 4) a 5) c
B: 1) C 2) 30 3) A (2 each)
C: `def is_even(n):` / `    if n % 2 == 0:` / `        return True` / `    else:` / `        return False` (6)
D: reuse, shorter code, easier to fix (3)

@@ Introduction to databases
[[DOC:lesson_plan]]
# Introduction to Databases
**Grade 8 · Computer Science · Databases · 35 minutes**

> **Big idea:** a **database** stores organised data so it can be searched and updated quickly. Data is kept in **tables**; each **row** is a **record** and each **column** is a **field**. A **primary key** (like a library book number) makes each record unique.

## Goals: students can
- identify table, record, field and primary key
- design a simple table with suitable data types
- explain why databases are better than paper registers

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | How does a library find a book quickly? | Share |
| 4–8 | Hook | Find one name in a 500-page register vs a search box | Compare |
| 8–16 | Teach | Table, record, field, key, data types | Copy |
| 16–27 | Practice | Design a library books table on paper | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Table** "Books":

| BookID | Title | Author | Year |
|---|---|---|---|
| B01 | Bang-e-Dra | Allama Iqbal | 1924 |
| B02 | Science Facts | School Library | 2020 |

2. **Field** = column (Title). **Record** = row (all data about B01).
3. **Primary key** = BookID; no two books share it.
4. **Data types:** text (Title), number (Year), date, yes/no (Available).
5. **Benefits:** fast searching and sorting, less repetition, easy updates, backups. Uses: banks, hospitals, NADRA, online shops. Protect personal data and share it only with permission.

## Mind map
```mindmap
Database
- Table
- Record
  - row
- Field
  - column
- Primary key
  - unique
- Data types
  - text, number, date
- Benefits
  - fast search
```

## Let's practise
1. In the table, how many records? **2**
2. Which field is the primary key? **BookID**
3. Data type of Year? **number**

## Think deeper
- Why can't "Author" be the primary key?

## Exit ticket
1. Define record and field.
2. Suggest a primary key for a table of school buses.

[[DOC:worksheet:standard]]
# Worksheet: Databases
Name: ______  Date: ______  Total Marks: 15

**A. Fill in (4)**
1. A row is a ______. 2. A column is a ______. 3. A unique field is the ______. 4. Data is stored in ______.

**B. Design a table "Plants" for the school garden with 4 fields and 2 records. Underline the primary key (6)**

**C. Write the data type for each field (3)**
1. PlantName 2. HeightCm 3. DatePlanted

**D. Give two benefits of a database over a paper register (2)**

---
### Answer Key
A: 1) record 2) field 3) primary key 4) tables (1 each)
B: e.g. PlantID (key), Name, Height, DatePlanted with 2 rows (6)
C: 1) text 2) number 3) date (1 each)
D: faster search, easy updates/backups (1 each)

[[DOC:homework]]
# Homework: My Database
Name: ______  Date: ______

1. Make a paper database table of 6 of your favourite books or games with 4 fields. Choose a primary key.
2. Sort the records by one field and rewrite the table.

---
### Answer Key
Table with key and sensible fields; correct sorting.

[[DOC:test]]
# Test: Introduction to Databases
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. A row in a table is a: (a) field (b) record (c) key
2. A column is a: (a) field (b) record (c) database
3. A primary key must be: (a) unique (b) empty (c) repeated
4. The data type of "Date of joining" is: (a) text (b) date (c) yes/no
5. Databases help to: (a) search quickly (b) slow work (c) waste paper

**B. Look at the table and answer (6)**

| RollNo | Name | Class | Marks |
|---|---|---|---|
| 801 | Hamza | 8A | 78 |
| 802 | Iqra | 8B | 91 |
| 803 | Bilal | 8A | 65 |

1. How many records and fields? 2. Primary key? 3. Who is in 8A?

**C. Design a table for a clinic's appointments with 5 fields (6)**

**D. Why must databases with personal data be kept secure? (3)**

---
### Answer Key
A: 1) b 2) a 3) a 4) b 5) a
B: 1) 3 records, 4 fields 2) RollNo 3) Hamza, Bilal (2 each)
C: e.g. AppointmentID (key), PatientName, Date, Time, Doctor (6)
D: privacy; misuse such as fraud; the law and trust (3)

@@ HTML and CSS: styling a page
[[DOC:lesson_plan]]
# HTML and CSS: Styling a Page
**Grade 8 · Computer Science · Web · 35 minutes**

> **Big idea:** **HTML** gives a web page its **structure** (headings, paragraphs, images). **CSS** gives it **style** (colours, fonts, sizes, spacing). A CSS rule has a **selector** and **declarations**: `h1 { color: red; }`

## Goals: students can
- write a CSS rule with selector, property and value
- style text colour, size, background and alignment
- link CSS to HTML using the style tag

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Recall tags: h1, p, img | Say |
| 4–8 | Hook | Same page with and without CSS | Compare |
| 8–16 | Teach | Rule syntax, properties, style tag | Copy |
| 16–27 | Practice | Style a "My School" page (paper or computer) | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Rule:** `selector { property: value; }` e.g. `p { color: blue; }`
2. **Common properties:** `color`, `background-color`, `font-size: 20px;`, `text-align: center;`, `font-family: Arial;`
3. **Where:** inside `<style>` in the `<head>` of the HTML file.
4. **Example:**
```
<style>
  body { background-color: #fff5f5; }
  h1 { color: red; text-align: center; }
  p { font-size: 18px; }
</style>
```
5. **Class selector:** `.notice { color: white; background-color: black; }` used as `<p class="notice">`. Every declaration ends with a **semicolon**.

## Mind map
```mindmap
CSS
- Rule
  - selector
  - property: value;
- Properties
  - color
  - font-size
  - text-align
- Where
  - style tag
- Class
  - .name
```

## Let's practise
1. Make all h2 headings green: **`h2 { color: green; }`**
2. Centre a paragraph: **`p { text-align: center; }`**
3. What is missing? `h1 { color: red }` **the semicolon after red (good practice)**

## Think deeper
- Why keep structure (HTML) and style (CSS) separate?

## Exit ticket
1. Write a rule to make the page background yellow.
2. Name the three parts of a CSS rule.

[[DOC:worksheet:standard]]
# Worksheet: HTML and CSS
Name: ______  Date: ______  Total Marks: 15

**A. Label the parts of `h1 { color: red; }` (3)**
selector, property, value

**B. Write CSS rules (8)**
1. Paragraph text size 16px 2. h1 colour maroon 3. Body background light grey (#eeeeee) 4. Centre all h2 headings

**C. Find two mistakes: `p { color blue font-size: 12px }` (2)**

**D. What does the class selector `.box` style? (2)**

---
### Answer Key
A: h1 = selector, color = property, red = value (1 each)
B: 1) `p { font-size: 16px; }` 2) `h1 { color: maroon; }` 3) `body { background-color: #eeeeee; }` 4) `h2 { text-align: center; }` (2 each)
C: missing colon after color; missing semicolons (1 each)
D: any element with `class="box"` (2)

[[DOC:homework]]
# Homework: Style My Page
Name: ______  Date: ______

1. On paper (or a computer), write an HTML page about your favourite hobby with one heading, two paragraphs and a style tag with at least 4 CSS rules.

---
### Answer Key
Correct HTML structure; style tag in head; 4 valid rules.

[[DOC:test]]
# Test: HTML and CSS
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. CSS is used for: (a) structure (b) style (c) storage
2. In `p { color: blue; }`, p is the: (a) selector (b) value (c) property
3. CSS goes inside the tag: (a) style (b) title (c) img
4. A class selector starts with: (a) # (b) . (c) @
5. To centre text: (a) text-align: center; (b) align: middle; (c) center: yes;

**B. Write CSS for a school notice board page: heading red and centred, body background white, paragraph size 18px (6)**

**C. Correct the code: `h1 color: green;` (3)**

**D. Write the HTML for a paragraph using class "notice" and its CSS rule (6)**

---
### Answer Key
A: 1) b 2) a 3) a 4) b 5) a
B: `h1 { color: red; text-align: center; }` `body { background-color: white; }` `p { font-size: 18px; }` (2 each)
C: `h1 { color: green; }` (3)
D: `<p class="notice">Exams start Monday</p>` and `.notice { color: white; background-color: black; }` (3 each)

@@ Phishing and scams
[[DOC:lesson_plan]]
# Phishing and Online Scams
**Grade 8 · Computer Science · Cyber Security · 35 minutes**

> **Big idea:** **phishing** is a trick to steal passwords, money or personal data by pretending to be someone trusted (a bank, a prize company, a friend). Warning signs: **urgency**, **too good to be true**, **asking for codes or passwords**, **strange links**. The rule: **Stop, Check, Ask**.

## Goals: students can
- recognise warning signs of phishing messages
- respond safely to a suspicious message
- explain why one-time codes (OTP) must never be shared

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Has anyone in your family got a "You won a prize" SMS? | Share |
| 4–8 | Hook | Teacher reads a fake prize message aloud | Spot the trick |
| 8–16 | Teach | Warning signs, Stop–Check–Ask | Copy |
| 16–27 | Practice | Real or fake? 6 message cards | Groups |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Fake prize:** "Congratulations! You won Rs 50,000. Send your CNIC and the code we sent you." Real organisations don't ask like this.
2. **Signs:** urgency ("within 1 hour"), spelling mistakes, unknown sender, link that looks almost right (bank-paklstan.com), asking for **password, PIN or OTP**.
3. **OTP** is a one-time code. Anyone who has it can enter your account. **Never share it**, even with someone claiming to be from the bank.
4. **Stop, Check, Ask:** don't click; check the official number or website yourself; ask a parent or teacher.
5. **Report and block:** in Pakistan, report online fraud to the cybercrime wing of the FIA; tell your telecom company about scam SMS.

## Mind map
```mindmap
Phishing
- Fake sender
  - bank, prize
- Warning signs
  - urgency
  - strange link
  - asks for codes
- Never share
  - password
  - OTP
- Stop, Check, Ask
- Report and block
```

## Let's practise
1. "Your account will close today, click here." **phishing: urgency + link**
2. Your teacher's message in the school group about a test date. **probably real; check if unsure**
3. Someone asks for the code you got by SMS. **never share**

## Think deeper
- Why do scammers often pretend to be a friend or relative in trouble?

## Exit ticket
1. Write three warning signs of phishing.
2. What does Stop, Check, Ask mean?

[[DOC:worksheet:standard]]
# Worksheet: Phishing and Scams
Name: ______  Date: ______  Total Marks: 15

**A. Real (R) or phishing (P)? (5)**
1. "You won an iPhone! Pay Rs 500 delivery fee now." 2. School SMS: "School closed tomorrow due to rain." 3. "Bank here. Tell us your OTP to stop a fraud." 4. "Ammi here, new number, send me Rs 5000 urgently." 5. Exam result on the official board website you typed yourself.

**B. Underline three warning signs in this message (3)**
"URGENT!! Ur JazzCash account blocked. Click bit.ly/xyz in 10 min or lose money"

**C. Write a safe reply plan for message A3 (4)**

**D. Why must you never share an OTP? (3)**

---
### Answer Key
A: 1) P 2) R 3) P 4) P (check by calling the old number) 5) R (1 each)
B: "URGENT", short strange link, 10-minute deadline (also spelling "Ur") (1 each)
C: don't reply; call the bank's official number; tell a parent; block and report (1 each)
D: it lets anyone enter your account or approve payments (3)

[[DOC:homework]]
# Homework: Family Scam Alert
Name: ______  Date: ______

1. Teach your family three warning signs of phishing. Write who you taught and one question they asked.
2. Make a small poster: "Never share your OTP".

---
### Answer Key
Names (or relation) and question; clear poster.

[[DOC:test]]
# Test: Phishing and Scams
Name: ______  Date: ______  Time: 30 minutes  Total Marks: 20

**A. Choose (5)**
1. Phishing tries to steal: (a) passwords and money (b) electricity (c) books
2. An OTP should be shared with: (a) bank callers (b) nobody (c) friends
3. A warning sign is: (a) a message from your teacher in class (b) urgency and a strange link (c) a clear official website
4. Stop, Check, Ask means: (a) click quickly (b) pause, verify, get help (c) forward to all
5. Online fraud in Pakistan can be reported to: (a) FIA cybercrime wing (b) a cricket club (c) a shop

**B. Write five warning signs of a phishing message (5)**

**C. Your cousin gets a call: "We are from the bank; tell us the code to keep your account safe." Write what she should do, step by step (6)**

**D. Design a short phishing awareness slogan for your school (4)**

---
### Answer Key
A: 1) a 2) b 3) b 4) b 5) a
B: urgency, prize too good to be true, asks for codes/passwords, spelling mistakes, strange links/unknown sender (1 each)
C: don't share; hang up; call the official number; tell family; report and block (6)
D: short, clear, memorable (4)
