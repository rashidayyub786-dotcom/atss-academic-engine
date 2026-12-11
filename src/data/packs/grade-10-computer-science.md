## Grade 10 | Computer Science

@@ Introduction to C/Python programming
[[DOC:lesson_plan]]
# Introduction to C Programming
**Grade 10 · Computer Science · Programming · 35 minutes**

> **Big idea:** a C program is a set of instructions that a **compiler** translates into machine code. Every C program has the same skeleton: **header file, `main()` function, statements, `return 0;`**. Python does the same job with fewer lines, but C shows you exactly how the computer works.

## Goals: students can
- write, compile and run a "Hello" program in C
- name the parts of a C program and the three kinds of errors

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | "How does the computer understand English-like code?" | Guess |
| 4–8 | Hook | Same message in C and in Python side by side | Compare |
| 8–16 | Teach | Structure, compile → link → run, errors | Copy |
| 16–27 | Practice | Type, compile, fix planted errors | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **First program:**
```
#include <stdio.h>
int main(void)
{
    printf("Assalam-o-Alaikum, Grade 10!\n");
    return 0;
}
```
Python: `print("Assalam-o-Alaikum, Grade 10!")`
2. **Parts:** `#include <stdio.h>` brings in input/output functions (preprocessor directive); `main()` is where the program starts; `{ }` is the body; every statement ends with `;`; `\n` means new line.
3. **From code to program:** source file (`.c`) → **compiler** checks and translates → object code → **linker** joins library code → executable → run.
4. **Three errors:** **syntax** (missing `;`, compiler stops), **runtime** (crash while running, e.g. divide by zero), **logical** (runs but wrong answer).
5. **Comments:** `// one line` or `/* many lines */`, ignored by the compiler, helpful for people.

## Mind map
```mindmap
C program
- Structure
  - include
  - main()
  - statements ;
- Process
  - compile
  - link
  - run
- Errors
  - syntax
  - runtime
  - logical
```

## Exit ticket
1. Write a C program that prints your school name on one line and your city on the next.

[[DOC:worksheet:standard]]
# Worksheet: Introduction to C
Name: ______  Date: ______  Total Marks: 15

**A. Name the part (5)**
1. `#include <stdio.h>` 2. `int main(void)` 3. `;` 4. `\n` 5. `/* ... */`

**B. Find and fix the errors (6)**
```
#include <stdio.h>
int main(void)
{
    printf("Pakistan Zindabad\n")
    print("Haripur\n");
    return 0
}
```

**C. Error type: syntax, runtime or logical? (4)**
1. Average = total / 3 when there are 4 numbers 2. Missing closing `}` 3. Dividing by a variable that is 0 4. Misspelt `pritnf`

---
### Answer Key
A: 1) preprocessor directive / header 2) main function, program starts 3) statement terminator 4) new line 5) comment (1 each)
B: missing `;` after first printf (2), `print` → `printf` (2), missing `;` after `return 0` (2)
C: 1) logical 2) syntax 3) runtime 4) syntax (1 each)

[[DOC:homework]]
# Homework: Introduction to C
Name: ______  Date: ______

1. Write a C program that prints a 3-line address card (name of school, city, country) using `\n`.

2. Draw the compile–link–run diagram and explain each box in one line.

---
### Answer Key
1: include, main, three printf lines (or one with \n), return 0.
2: source code → compiler → object code → linker → executable → run.

[[DOC:test]]
# Test: Introduction to C
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. Every C program starts running from: a) `printf()` b) `main()` c) `stdio.h`
2. A compiler: a) translates source code to machine code b) prints paper c) stores files
3. Each C statement ends with: a) `.` b) `:` c) `;`
4. A program that runs but gives a wrong answer has a: a) syntax error b) logical error c) runtime error
5. `\n` in printf: a) prints the letter n b) adds a tab c) moves to a new line

**B. Short answers (6)**
1. What does the linker do? (2) 2. Write the Python version of `printf("Hi\n");` (2) 3. Why do we write comments? (2)

**C. Program (9)**
Write a complete C program that prints:
```
Name: Sample Student
Class: 10
School: ATSS
```
Label each part of your program (include, main, body, return).

---
### Answer Key
A: 1) b 2) a 3) c 4) b 5) c
B: 1) joins object code with library code to make an executable (2) 2) `print("Hi")` (2) 3) explain code to people; ignored by compiler (2)
C: include (1), main (1), braces (1), three correct printf lines (3), return 0 (1), labels (2)

@@ Data types, input and output
[[DOC:lesson_plan]]
# Data Types, Input and Output in C
**Grade 10 · Computer Science · Programming · 35 minutes**

> **Big idea:** a **variable** is a named box in memory, and its **data type** tells the box what it holds: **int** for whole numbers, **float** for decimals, **char** for one character. `printf` shows values; `scanf` reads them from the keyboard, using **format specifiers** like `%d`, `%f`, `%c`.

## Goals: students can
- declare int, float and char variables and print them with the right specifier
- read input with `scanf` and use `&`

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Boxes labelled "age", "height", "grade" | What goes in each? |
| 4–8 | Hook | `7 / 2` in C. Guess the answer | Predict |
| 8–16 | Teach | Types, specifiers, scanf, operators | Copy |
| 16–27 | Practice | Area of a rectangle program | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Types:** `int age = 15;` `float height = 5.6;` `char grade = 'A';` (char uses single quotes). Sizes depend on the system; int is usually 4 bytes, char 1 byte.
2. **Specifiers:** `%d` int, `%f` float, `%c` char. `printf("%.2f", 3.14159);` → `3.14`.
3. **Input:**
```
int marks;
printf("Enter marks: ");
scanf("%d", &marks);
printf("You got %d\n", marks);
```
`&` gives scanf the **address** of the variable so it can store the value there.
4. **Integer division:** `7 / 2` → `3` (int ÷ int drops the decimal); `7 % 2` → `1` (remainder); `7.0 / 2` → `3.5`.
5. **Rules for names:** start with a letter or `_`, no spaces, not a keyword (`int`, `return`), case-sensitive (`Age` ≠ `age`).

## Mind map
```mindmap
Data and I/O
- Types
  - int %d
  - float %f
  - char %c
- Output
  - printf
  - %.2f
- Input
  - scanf
  - & address
- Operators
  - / and %
```

## Exit ticket
1. What do `printf("%d", 17 / 5);` and `printf("%d", 17 % 5);` print?

[[DOC:worksheet:standard]]
# Worksheet: Data Types and I/O
Name: ______  Date: ______  Total Marks: 15

**A. Best data type (4)**
1. Number of students 2. Price Rs 45.50 3. Section letter 4. Temperature 36.6

**B. Outputs (6)**
1. `printf("%d", 9 / 2);` 2. `printf("%d", 9 % 2);` 3. `printf("%.1f", 9.0 / 2);` 4. `printf("%c", 'K');` 5. `printf("%d", 20 % 6);` 6. `printf("%.2f", 2.5 * 2);`

**C. Valid variable name? (2)**
1. `total_marks` 2. `2ndName` 3. `float` 4. `_count`

**D. Write a program that reads length and width (int) and prints the area (3)**

---
### Answer Key
A: 1) int 2) float 3) char 4) float (1 each)
B: 1) 4 2) 1 3) 4.5 4) K 5) 2 6) 5.00 (1 each)
C: valid: 1, 4; invalid: 2 (starts with digit), 3 (keyword) (½ each)
D: declare, two scanf with &, printf of l * w (3)

[[DOC:homework]]
# Homework: Data Types and I/O
Name: ______  Date: ______

1. Write a program that reads the price of a pen (float) and the number of pens (int) and prints the total with 2 decimal places.

2. Make a table of int, float, char with an example and specifier for each.

---
### Answer Key
1: `float p; int n; scanf("%f", &p); scanf("%d", &n); printf("%.2f", p * n);`
2: int 15 %d; float 5.6 %f; char 'A' %c.

[[DOC:test]]
# Test: Data Types and I/O
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. `%c` is used for: a) char b) int c) float
2. `13 / 4` in C (int) gives: a) 3.25 b) 4 c) 3
3. In `scanf("%d", &x);` the `&` means: a) address of x b) and c) multiply
4. Which is a float value? a) 'B' b) 12.75 c) 12
5. `13 % 4` gives: a) 3 b) 1 c) 0

**B. Outputs (6)**
`int a = 11, b = 4; float c = 2.5;`
1. `a / b` 2. `a % b` 3. `a + b` 4. `c * 2` (with `%.1f`) 5. `a * b` 6. `b - a`

**C. Program (9)**
Write a program that reads a student's marks in three subjects (int), then prints the total and the percentage out of 300 to 2 decimal places. (Hint: use `total * 100.0 / 300`.)

---
### Answer Key
A: 1) a 2) c 3) a 4) b 5) b
B: 1) 2 2) 3 3) 15 4) 5.0 5) 44 6) -7 (1 each)
C: include/main (1), declarations (1), three scanf with & (2), total (1), percentage with 100.0 (2), printf %d and %.2f (2)

@@ Control structures: if-else, switch
[[DOC:lesson_plan]]
# Control Structures: if-else and switch
**Grade 10 · Computer Science · Programming · 35 minutes**

> **Big idea:** programs make **decisions**. `if-else` checks **conditions** like `marks >= 80`; an **else-if ladder** handles many ranges; `switch` picks one of many **exact values** like a menu choice. Order matters: check the highest range first.

## Goals: students can
- write an else-if ladder that turns marks into a grade
- write a switch with `break` and `default`

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | "If it rains, then…" daily decisions | Share |
| 4–8 | Hook | Draw the grading flowchart together | Follow |
| 8–16 | Teach | Relational operators, if-else, switch | Copy |
| 16–27 | Practice | Grade program + calculator menu | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Operators:** `>`, `<`, `>=`, `<=`, `==` (equal), `!=` (not equal); join with `&&` (and), `||` (or).
2. **Grade from marks** (sample scheme for practice):
```
if (marks >= 80)      printf("A");
else if (marks >= 70) printf("B");
else if (marks >= 60) printf("C");
else if (marks >= 50) printf("D");
else                  printf("F");
```
3. **Why order matters:** if `>= 50` came first, 85 would print D.
4. **switch for exact values:**
```
switch (choice) {
    case 1: printf("Add"); break;
    case 2: printf("Subtract"); break;
    default: printf("Invalid");
}
```
5. **Common mistakes:** `=` assigns, `==` compares; forgetting `break` makes the next case run too (fall-through).

## Mind map
```mindmap
Decisions
- Operators
  - == !=
  - && ||
- if-else
  - ladder
  - order matters
- switch
  - exact values
  - break
  - default
```

## Exit ticket
1. With the sample scheme, what grade do 70, 59 and 80 get?

[[DOC:worksheet:standard]]
# Worksheet: if-else and switch
Name: ______  Date: ______  Total Marks: 15

**A. True or false when x = 12, y = 5? (5)**
1. `x > y` 2. `x == 12 && y > 6` 3. `x != y` 4. `x < 10 || y == 5` 5. `x % 2 == 0`

**B. Output (4)**
```
int n = 7;
if (n % 2 == 0) printf("Even");
else printf("Odd");
```
1. Output for n = 7? 2. For n = 10? 3. Rewrite the condition to test "n is positive". 4. What does `%` do here?

**C. Switch (6)**
Write a switch on `day` (1–3) that prints "Mon", "Tue", "Wed", or "Invalid". What happens if all `break`s are removed and day = 2?

---
### Answer Key
A: 1) T 2) F 3) T 4) T 5) T (1 each)
B: 1) Odd 2) Even 3) `n > 0` 4) remainder after dividing by 2 (1 each)
C: correct switch with cases, breaks, default (4); prints TueWedInvalid (fall-through) (2)

[[DOC:homework]]
# Homework: if-else and switch
Name: ______  Date: ______

1. Write a program that reads a temperature and prints "Cold" (below 15), "Pleasant" (15 to 30) or "Hot" (above 30).

2. Write a switch-based menu: 1 = area of square, 2 = perimeter of square.

---
### Answer Key
1: if (t < 15) … else if (t <= 30) … else …
2: read side and choice; case 1 prints s*s; case 2 prints 4*s; default Invalid.

[[DOC:test]]
# Test: if-else and switch
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. The equality operator in C is: a) `==` b) `=` c) `=>`
2. `default` in switch runs when: a) always b) no case matches c) first case matches
3. `(5 > 3) && (2 > 4)` is: a) true b) error c) false
4. Without `break`, a switch: a) falls through to the next case b) stops c) does not compile
5. Best for a menu of numbered choices: a) switch b) printf c) scanf

**B. Trace (6)**
For marks = 65, 49 and 90, write what the sample grading ladder prints, and explain why 90 does not print B.

**C. Program (9)**
Write a program that reads two numbers and a choice (1 add, 2 subtract, 3 multiply, 4 divide) and prints the result using switch. Handle division by zero with if-else.

---
### Answer Key
A: 1) a 2) b 3) c 4) a 5) a
B: C, F, A (3); the first true condition (>= 80) runs and the rest are skipped (3)
C: input (2), switch with 4 cases and breaks (4), default (1), zero check (2)

@@ Loops: for, while
[[DOC:lesson_plan]]
# Loops: for and while
**Grade 10 · Computer Science · Programming · 35 minutes**

> **Big idea:** a **loop** repeats statements while a condition is true. Use **for** when you know how many times; **while** when you repeat until something happens; **do-while** when the body must run at least once. Classic example: the sum of 1 to 100 is **5050**.

## Goals: students can
- write for, while and do-while loops and trace them
- use a loop with an accumulator to find a sum

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | "Write 'I will practise' 100 times?" | Groan |
| 4–8 | Hook | Add 1 to 100 by hand vs. 4 lines of code | Race |
| 8–16 | Teach | for, while, do-while, trace table | Copy |
| 16–27 | Practice | Sums, tables and patterns | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **for loop:** start; condition; update.
```
int i, sum = 0;
for (i = 1; i <= 100; i++)
    sum = sum + i;
printf("%d", sum);   // 5050
```
2. **while loop** (same job):
```
i = 1; sum = 0;
while (i <= 100) { sum += i; i++; }
```
3. **do-while:** checks the condition **after** the body, so it runs at least once (good for menus).
4. **Trace table:** write i and sum for the first steps: (1,1), (2,3), (3,6), (4,10)… This finds mistakes.
5. **Dangers:** forgetting `i++` makes an **infinite loop**; `i < 100` stops at 99 (off-by-one).

## Mind map
```mindmap
Loops
- for
  - known count
- while
  - until condition
- do-while
  - at least once
- Tools
  - accumulator
  - trace table
- Bugs
  - infinite
  - off-by-one
```

## Exit ticket
1. Write a for loop that prints the table of 7 from 7 × 1 to 7 × 10.

[[DOC:worksheet:standard]]
# Worksheet: Loops
Name: ______  Date: ______  Total Marks: 15

**A. Outputs (5)**
1. `for (i = 1; i <= 5; i++) printf("%d ", i);`
2. `for (i = 10; i >= 2; i -= 2) printf("%d ", i);`
3. Sum of `i` for i = 1 to 10
4. `i = 1; while (i < 20) i = i * 3; printf("%d", i);`
5. How many times does `for (i = 0; i < 6; i++)` run?

**B. Trace table (4)**
Complete i and sum for `sum = 0; for (i = 2; i <= 8; i += 2) sum += i;`

**C. Programs (6)**
1. Print the even numbers from 2 to 20 with a while loop. (3) 2. Find the sum of 1 to n, where n is read from the user. (3)

---
### Answer Key
A: 1) 1 2 3 4 5 2) 10 8 6 4 2 3) 55 4) 27 5) 6 (1 each)
B: (2,2) (4,6) (6,12) (8,20) (1 each)
C: 1) i = 2; while (i <= 20) { printf; i += 2; } (3) 2) scanf n, for 1..n, sum, print (3)

[[DOC:homework]]
# Homework: Loops
Name: ______  Date: ______

1. Write a program that prints this pattern using nested loops:
```
*
**
***
****
```
2. Write a do-while menu that keeps asking "Enter 0 to exit" until 0 is entered.

---
### Answer Key
1: outer i = 1..4, inner j = 1..i print "*", then "\n".
2: do { printf; scanf("%d", &x); } while (x != 0);

[[DOC:test]]
# Test: Loops
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. A loop that always runs at least once: a) for b) do-while c) while
2. Sum of 1 to 100: a) 5050 b) 5000 c) 10100
3. Forgetting to update the counter can cause: a) a syntax error b) a faster loop c) an infinite loop
4. `for (i = 3; i <= 9; i += 3)` runs: a) 3 times b) 2 times c) 9 times
5. A variable that collects a running total is called an: a) array b) accumulator c) operator

**B. Trace (6)**
`int i = 1, p = 1; while (i <= 4) { p = p * i; i++; }` Make a trace table and give the final value of p. What does this program calculate?

**C. Program (9)**
Write a program that reads 5 numbers using a loop and prints their sum, their average, and how many of them are greater than 50.

---
### Answer Key
A: 1) b 2) a 3) c 4) a 5) b
B: (1,1) (2,2) (3,6) (4,24); p = 24 (4); 4 factorial (2)
C: loop 5 times with scanf (3), sum (2), average as float (2), counter with if (2)

@@ Arrays and functions
[[DOC:lesson_plan]]
# Arrays and Functions
**Grade 10 · Computer Science · Programming · 35 minutes**

> **Big idea:** an **array** stores many values of the same type under one name, numbered from **index 0**. A **function** is a named block of code that does one job and can **return** a result. Together: pass an array to a function that returns its **average**.

## Goals: students can
- declare, fill and loop through an array
- write a function with parameters and a return value

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | A row of 5 numbered lockers | Which is locker 0? |
| 4–8 | Hook | "5 marks in 5 variables or one array?" | Vote |
| 8–16 | Teach | Arrays, indexes, functions, return | Copy |
| 16–27 | Practice | Average function | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **Array:** `int a[5] = {4, 8, 6, 10, 2};` → `a[0]` is 4, `a[4]` is 2. There is **no** `a[5]`.
2. **Loop through it:**
```
int i, sum = 0;
for (i = 0; i < 5; i++)
    sum += a[i];      // sum = 30
```
3. **Function:**
```
float average(int arr[], int n)
{
    int i, s = 0;
    for (i = 0; i < n; i++) s += arr[i];
    return (float) s / n;
}
```
4. **Call it:** `printf("%.1f", average(a, 5));` → `6.0`. Parts: return type, name, parameters, body, return.
5. **Why functions?** Write once, use many times; easier to test and read. Built-in examples: `printf`, `scanf`.

## Mind map
```mindmap
Arrays and functions
- Array
  - same type
  - index from 0
  - loop
- Function
  - name, parameters
  - return value
  - call
- Together
  - average(a, n)
```

## Exit ticket
1. For `int b[4] = {3, 9, 12, 6};`, what is `b[2]` and what does `average(b, 4)` return?

[[DOC:worksheet:standard]]
# Worksheet: Arrays and Functions
Name: ______  Date: ______  Total Marks: 15

`int m[6] = {15, 20, 5, 30, 25, 10};`

**A. Answers (6)**
1. `m[0]` 2. `m[3]` 3. `m[5]` 4. Sum of all 5. `average(m, 6)` 6. Largest value

**B. Function parts (4)**
For `int square(int x) { return x * x; }` name: 1. return type 2. function name 3. parameter 4. value of `square(7)`

**C. Write a function `int maximum(int arr[], int n)` that returns the largest element (5)**

---
### Answer Key
A: 1) 15 2) 30 3) 10 4) 105 5) 17.5 6) 30 (1 each)
B: 1) int 2) square 3) int x 4) 49 (1 each)
C: start max = arr[0] (1), loop from 1 to n-1 (2), compare and update (1), return max (1)

[[DOC:homework]]
# Homework: Arrays and Functions
Name: ______  Date: ______

1. Write a program with an array of 7 daily temperatures (invented) and a function that returns how many days were above 30.

2. Explain in 3 lines why array indexes start at 0 and what happens if you use an index beyond the array.

---
### Answer Key
1: array of 7, function with loop and counter, return count, print in main.
2: index = distance from the first element; beyond the size is out of bounds, giving garbage values or a crash.

[[DOC:test]]
# Test: Arrays and Functions
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. The first index of a C array is: a) 1 b) 0 c) -1
2. `int a[10];` has the last index: a) 9 b) 10 c) 11
3. A function sends a value back using: a) printf b) break c) return
4. In `float avg(int a[], int n)`, `float` is the: a) parameter b) return type c) name
5. All elements of an array have: a) the same type b) different types c) no type

**B. Trace (6)**
`int k[5] = {2, 4, 6, 8, 10}; int s = 0; for (i = 1; i < 5; i += 2) s += k[i];` Which indexes are used, and what is s?

**C. Program (9)**
Write a program that stores 5 marks in an array, uses a function `average` to return the average, and prints "Pass" if the average is 50 or more, otherwise "Fail".

---
### Answer Key
A: 1) b 2) a 3) c 4) b 5) a
B: indexes 1 and 3 (3); s = 4 + 8 = 12 (3)
C: array (2), function with loop and return (4), call and print (1), if-else Pass/Fail (2)

@@ HTML forms and CSS
[[DOC:lesson_plan]]
# HTML Forms and CSS: A Contact Form
**Grade 10 · Computer Science · Web · 35 minutes**

> **Big idea:** an HTML **form** collects input from a visitor using **labels, inputs, a text area and a button**. **CSS** makes it look good with **selector { property: value; }**. A form should ask only for the information it really needs.

## Goals: students can
- build a contact form with text, email, textarea and submit button
- style it with CSS rules for font, spacing, border and colour

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | Show a paper admission form | Which fields? |
| 4–8 | Hook | Plain form vs. styled form on screen | Compare |
| 8–16 | Teach | form tags, attributes, CSS rules | Copy |
| 16–27 | Practice | Build and style a contact form | Pairs |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **The form:**
```
<form>
  <label for="nm">Name</label>
  <input type="text" id="nm" name="name" required>
  <label for="em">Email</label>
  <input type="email" id="em" name="email">
  <label for="msg">Message</label>
  <textarea id="msg" name="message"></textarea>
  <button type="submit">Send</button>
</form>
```
2. **Attributes:** `type` (text, email, number, password), `name` (the field's label for the server), `required` (cannot be empty), `for` links a label to an input's `id`.
3. **CSS rule:** `selector { property: value; }`
```
input, textarea { width: 100%; padding: 8px; border: 1px solid #999; }
button { background: #c00; color: white; padding: 8px 16px; }
```
4. **Linking CSS:** inside `<style>` in the head, or a separate file with `<link rel="stylesheet" href="style.css">`.
5. **Good forms:** clear labels, only necessary fields, never ask children for home address or photos; practise with sample data.

## Mind map
```mindmap
Contact form
- HTML
  - form
  - label, input
  - textarea
  - button
- Attributes
  - type, name
  - required
- CSS
  - selector
  - property: value
- Good practice
  - minimum data
```

## Exit ticket
1. Write the HTML for a required "Phone" input of type tel with a matching label.

[[DOC:worksheet:standard]]
# Worksheet: HTML Forms and CSS
Name: ______  Date: ______  Total Marks: 15

**A. Which tag or attribute? (5)**
1. Multi-line message box 2. Field cannot be left empty 3. Text shown next to a field 4. Button that sends the form 5. Input that checks for an @ sign

**B. CSS (4)**
Write CSS rules that: 1. make all labels bold 2. give the button a black background 3. add 10px padding to inputs 4. set the page font to Arial

**C. Find the errors (6)**
```
<form>
  <label for="a">Age</labl>
  <input type="number" id="b" name="age">
  <button type="sumbit">Send<button>
</form>
```

---
### Answer Key
A: 1) textarea 2) required 3) label 4) button type="submit" 5) type="email" (1 each)
B: 1) `label { font-weight: bold; }` 2) `button { background: black; }` 3) `input { padding: 10px; }` 4) `body { font-family: Arial; }` (1 each)
C: `</labl>` → `</label>` (2); for="a" vs id="b" mismatch (2); "sumbit" → "submit" and closing `</button>` (2)

[[DOC:homework]]
# Homework: HTML Forms and CSS
Name: ______  Date: ______

1. Design a "Book request" form for the school library with 4 fields and a submit button. Style it with at least 4 CSS rules.

2. List 3 fields a school website form should never ask a child.

---
### Answer Key
1: form with labels, inputs (e.g. class, book title, author, date needed), button, CSS rules.
2: e.g. home address, CNIC/B-form number, photos, passwords.

[[DOC:test]]
# Test: HTML Forms and CSS
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. The tag for a one-line text box: a) `<input>` b) `<textarea>` c) `<text>`
2. In CSS `p { color: red; }`, `p` is the: a) value b) property c) selector
3. `<label for="x">` connects to the input whose: a) name is x b) id is x c) type is x
4. To link an external CSS file we use: a) `<style src>` b) `<link rel="stylesheet">` c) `<css>`
5. `type="password"`: a) hides the typed characters b) makes the field bold c) sends email

**B. Short answers (6)**
1. Difference between `<input>` and `<textarea>`. (2) 2. What does `required` do? (2) 3. Write a CSS rule that centres all h1 text. (2)

**C. Build (9)**
Write the complete HTML (with a `<style>` section) for a contact form with name, email, subject (dropdown with `<select>` and 3 `<option>`s) and message, plus a red Send button.

---
### Answer Key
A: 1) a 2) c 3) b 4) b 5) a
B: 1) input is one line; textarea is multi-line (2) 2) stops sending if the field is empty (2) 3) `h1 { text-align: center; }` (2)
C: form and labels (2), name/email inputs (2), select with 3 options (2), textarea (1), styled red button (2)

@@ Computer applications in society
[[DOC:lesson_plan]]
# Computer Applications in Society: E-commerce and E-government
**Grade 10 · Computer Science · Applications · 35 minutes**

> **Big idea:** computers have moved shopping, banking, learning, health and government services **online**. **E-commerce** means buying and selling online; **e-government** means public services delivered online. They save time and paper, but need **security**, **internet access** and **digital skills** for everyone.

## Goals: students can
- explain e-commerce and e-government with Pakistani examples
- list advantages, disadvantages and safety rules for online services

## Period plan
| Min | Step | Teacher | Students |
|---|---|---|---|
| 0–4 | Warm-up | "What has your family bought or paid online?" | Share |
| 4–8 | Hook | Queue at an office vs. an online form | Compare |
| 8–16 | Teach | E-commerce, e-government, other e-services | Copy |
| 16–27 | Practice | Pros/cons table; safe-or-risky cards | Groups |
| 27–32 | Exit | Exit ticket | Answer |
| 32–35 | Mind map + homework | Mind map | Copy |

## Teach it simply
1. **E-commerce:** online shops and marketplaces; payment by card, bank transfer, mobile wallet or **cash on delivery** (very common in Pakistan). Types: B2C (business to customer), C2C (customer to customer), B2B (business to business).
2. **E-government:** government services online, e.g. online tax filing, online identity-document services and complaint portals. Benefits: less travel, fewer queues, record of every request.
3. **Other e-services:** e-banking, e-learning, e-health (online appointments, telemedicine), online job portals.
4. **Problems:** fraud and fake shops, hacking, privacy loss, the **digital divide** (no internet or skills in some areas), fewer face-to-face jobs.
5. **Safety:** buy from trusted sites, check reviews and return policy, never share PIN or OTP, use only official government websites, keep receipts.

## Mind map
```mindmap
Computers in society
- E-commerce
  - B2C, C2C, B2B
  - COD, wallets
- E-government
  - tax filing
  - ID services
  - complaints
- Other
  - e-banking
  - e-health
- Issues
  - fraud
  - digital divide
```

## Exit ticket
1. Give one advantage and one risk of e-commerce, and one example of an e-government service.

[[DOC:worksheet:standard]]
# Worksheet: Computer Applications in Society
Name: ______  Date: ______  Total Marks: 15

**A. Which type? B2C, C2C, B2B or e-government (5)**
1. A student sells an old cycle to another person online 2. A shoe company sells to customers on its website 3. Filing income tax online 4. A factory buys cloth from a supplier online 5. Registering a complaint on an official portal

**B. Safe or risky? (5)**
1. Paying a shop with no address or reviews in advance 2. Using the official government website 3. Sharing an OTP with a "bank officer" on the phone 4. Choosing cash on delivery from a new shop 5. Keeping an online receipt

**C. Short answers (5)**
1. What is the digital divide? (2) 2. Give three e-services other than shopping. (3)

---
### Answer Key
A: 1) C2C 2) B2C 3) e-government 4) B2B 5) e-government (1 each)
B: 1) risky 2) safe 3) risky 4) safe(r) 5) safe (1 each)
C: 1) gap between people who have internet and skills and those who do not (2) 2) e.g. e-banking, e-learning, e-health (3)

[[DOC:homework]]
# Homework: Computer Applications in Society
Name: ______  Date: ______

1. Ask an adult about one service they now use online instead of in person. Write how it changed their time and cost.

2. Make an "Online Shopping Safety" checklist with 5 points.

---
### Answer Key
1: service named; before vs after time, cost, travel.
2: trusted site, reviews, return policy, no PIN/OTP sharing, keep receipt.

[[DOC:test]]
# Test: Computer Applications in Society
Name: ______  Date: ______  Time: 30 min  Total Marks: 20

**A. MCQs (5)**
1. Buying and selling online is: a) e-commerce b) e-mail c) e-learning
2. A person selling a used phone to another person online is: a) B2B b) C2C c) B2C
3. Telemedicine is an example of: a) e-banking b) e-government c) e-health
4. The digital divide means: a) a gap in internet access and skills b) a broken cable c) a division sum
5. A safe habit for online services: a) share OTP with callers b) use official websites c) pay unknown sellers in advance

**B. Short answers (6)**
1. Give two advantages of e-government for citizens. (3) 2. Give two ways to reduce the digital divide in Pakistan. (3)

**C. Essay (9)**
"Computers have changed society more for good than for bad." Discuss with examples of e-commerce, e-government and one other e-service, and include risks and safety measures.

---
### Answer Key
A: 1) a 2) b 3) c 4) a 5) b
B: 1) e.g. no travel or queues, faster service, transparent record (3) 2) e.g. cheaper internet, computer labs in schools, digital skills training (3)
C: e-commerce (2), e-government (2), another e-service (2), risks and safety (2), conclusion (1)
