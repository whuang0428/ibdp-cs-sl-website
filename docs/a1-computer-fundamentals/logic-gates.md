---
outline: [2, 2]
---

# Logic Gates

**SL · A1.2.3, A1.2.4, A1.2.5** · [Checklist](#core-checklist) · [Details](#detailed-explanations-and-worked-examples) · [Try it](#independent-practice) · [Recap](#one-page-revision-summary)

## Start here: gates process binary inputs

Logic gates matter because computer systems process binary values. A **logic gate** takes one or more binary **inputs** such as `0` or `1`, applies a Boolean rule, and produces one binary **output**.

The core route for this page is:

```text
Boolean logic -> logic gates -> truth tables -> logic circuits
```

Core keywords: **Boolean logic**, **logic gate**, **input**, **output**, **truth table**, **logic circuit**, **AND**, **OR**, **NOT**, **NAND**, **NOR**, **XOR**, and **XNOR**.

---

## Core checklist

By the end of this page, you should be able to:

- identify common logic gate symbols
- complete truth tables and simplify expressions using a three-variable Karnaugh map and Boolean algebra
- evaluate Boolean expressions
- construct logic circuits from expressions
- write Boolean expressions from circuits
- compare the behaviour of **AND**, **OR**, **NOT**, **NAND**, **NOR**, **XOR**, and **XNOR**
- answer Paper 1 style circuit questions step by step

---

## Standard gate symbols {#gate-symbols}

Read from left to right. A small circle inverts the output. The extra curved line at the input distinguishes XOR from OR. Cover the names and sketch all seven gates from memory.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 224" width="340" role="img" aria-label="Logic gate symbols. AND and NAND, OR and NOR, XOR and XNOR, then NOT. A small output circle inverts a result." style="max-width:100%;height:auto" stroke="currentColor" fill="none" stroke-width="2" stroke-linejoin="round"><g transform="translate(0 0)"><path d="M0 12H20 M0 36H20 M20 2H48A22 22 0 0 1 48 46H20Z" /><path d="M70 24H96" /></g><text x="102" y="29" fill="currentColor" stroke="none" font-size="16">AND</text><g transform="translate(174 0)"><path d="M0 12H20 M0 36H20 M20 2H48A22 22 0 0 1 48 46H20Z" /><circle cx="75" cy="24" r="5" /><path d="M80 24H96" /></g><text x="276" y="29" fill="currentColor" stroke="none" font-size="16">NAND</text><g transform="translate(0 56)"><path d="M0 12H25 M0 36H25 M18 2Q39 24 18 46Q55 46 70 24Q55 2 18 2Z" /><path d="M70 24H96" /></g><text x="102" y="85" fill="currentColor" stroke="none" font-size="16">OR</text><g transform="translate(174 56)"><path d="M0 12H25 M0 36H25 M18 2Q39 24 18 46Q55 46 70 24Q55 2 18 2Z" /><circle cx="75" cy="24" r="5" /><path d="M80 24H96" /></g><text x="276" y="85" fill="currentColor" stroke="none" font-size="16">NOR</text><g transform="translate(0 112)"><path d="M0 12H25 M0 36H25 M18 2Q39 24 18 46Q55 46 70 24Q55 2 18 2Z M11 2Q32 24 11 46" /><path d="M70 24H96" /></g><text x="102" y="141" fill="currentColor" stroke="none" font-size="16">XOR</text><g transform="translate(174 112)"><path d="M0 12H25 M0 36H25 M18 2Q39 24 18 46Q55 46 70 24Q55 2 18 2Z M11 2Q32 24 11 46" /><circle cx="75" cy="24" r="5" /><path d="M80 24H96" /></g><text x="276" y="141" fill="currentColor" stroke="none" font-size="16">XNOR</text><g transform="translate(0 168)"><path d="M0 24H20 M20 2L70 24L20 46Z" /><circle cx="75" cy="24" r="5" /><path d="M80 24H96" /></g><text x="102" y="197" fill="currentColor" stroke="none" font-size="16">NOT</text></svg>

For two-input gates, follow each row across the table. NOT takes only one input.

| A | B | NOT A | AND | OR | NAND | NOR | XOR | XNOR |
|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 1 |

[Read a diagram and draw your own](#practice-a1-2-5).

## Gate comparison table

| Gate | Symbol / expression | Output is `1` when... | Common mistake | Exam hint |
|---|---|---|---|---|
| AND | `A AND B` | all inputs are `1` | saying "both" without saying output condition | Write "only when all inputs are 1" |
| OR | `A OR B` | at least one input is `1` | confusing OR with XOR | Remember `1 OR 1 = 1` |
| NOT | `NOT A` | input is `0` | applying NOT to the wrong input | Mark exactly what is being inverted |
| NAND | `NOT (A AND B)` | not all inputs are `1` | treating it like AND | Work out AND first, then invert |
| NOR | `NOT (A OR B)` | no inputs are `1` | treating it like OR | Work out OR first, then invert |
| XOR | `A XOR B` | inputs are different | thinking it means normal OR | XOR excludes the case `1, 1` |
| XNOR | `NOT (A XOR B)` | inputs match | checking only `1, 1` | `0, 0` also gives 1 |

---

## How to complete truth tables

Use a clear step-by-step method.

1. List all input combinations.
2. Check the number of rows using `2^n`, where `n` is the number of inputs.
3. Calculate `NOT` values first because they change individual inputs.
4. Calculate intermediate gate outputs in separate working columns.
5. Calculate the final output last.
6. Check that every row has exactly one final output.

Example row count:

| Inputs | Rows needed |
|---:|---:|
| 1 | 2 |
| 2 | 4 |
| 3 | 8 |
| 4 | 16 |

For multi-gate expressions, never try to guess the final output in one step. Add intermediate columns such as `NOT B`, `A OR B`, or `(A OR B) AND C`.

---

## How to read logic circuits

When reading a logic circuit:

1. Label intermediate outputs, such as `P`, `Q`, or `R`.
2. Work from left to right, following the wires.
3. Handle `NOT` gates carefully and mark exactly which input or intermediate output is inverted.
4. Do not jump directly to the final output.
5. Use a working column for each intermediate result in the truth table.

Example:

```text
A ----\
       AND ---- P ----\
B ----/               OR ---- X
C -------------------/
```

Intermediate output:

```text
P = A AND B
```

Final output:

```text
X = P OR C
X = (A AND B) OR C
```

---

## Constructing circuits from Boolean expressions

Build the circuit by splitting the expression into smaller parts.

### Example 1: `X = A AND NOT B`

```text
1. Send B through a NOT gate.
2. Send A and NOT B into an AND gate.
3. The AND output is X.
```

Text circuit:

```text
B ---- NOT ----\
                AND ---- X
A -------------/
```

### Example 2: `X = (A OR B) AND NOT C`

```text
1. Send A and B into an OR gate.
2. Send C through a NOT gate.
3. Send both intermediate outputs into an AND gate.
4. The AND output is X.
```

Text circuit:

```text
A ----\
       OR -----\
B ----/         AND ---- X
C ---- NOT ----/
```

### Example 3: `X = A XOR B`

```text
1. Send A and B into an XOR gate.
2. The XOR output is X.
```

Text circuit:

```text
A ----\
       XOR ---- X
B ----/
```

---

## Logic problem workflow

```mermaid
flowchart LR
    Expr["Boolean expression"]
    Parts["Split into smaller parts"]
    Inter["Create intermediate outputs"]
    Table["Complete truth table"]
    Final["Final output"]

    Expr --> Parts
    Parts --> Inter
    Inter --> Table
    Table --> Final
```

This workflow also works in reverse: from a circuit, label intermediate outputs first, then write the Boolean expression and truth table.

---

<details>
<summary>Exam phrasing, common mistakes and extra questions</summary>

### Exam focus

| Command term | What to write or draw |
|---|---|
| State | Give the gate name, output condition, or definition. |
| Identify | Name the gate, input, output, or intermediate signal from a diagram. |
| Complete | Fill in missing truth table values accurately. |
| Construct | Draw or describe the gate circuit from an expression. |
| Describe | Explain the behaviour of a gate or circuit step by step. |
| Explain | Link input combinations, intermediate outputs, and final output. |

For mark levels:

- **1 mark:** name one correct gate or output value.
- **2 marks:** give a gate definition or complete a simple two-input output.
- **3 marks:** include the correct rule plus a small truth table or example.
- **4 marks:** show intermediate working for a multi-gate expression.
- **6 marks:** complete all rows, include intermediate columns, and explain the final output condition.

Avoid vague answers such as:

```text
AND means both
OR means one
```

Better answers specify the output condition: "AND outputs 1 only when all inputs are 1" and "OR outputs 1 when at least one input is 1."

---

### Reusable mark-scheme style phrases

- "An AND gate outputs 1 only when all inputs are 1."
- "An OR gate outputs 1 when at least one input is 1."
- "A NOT gate inverts the input."
- "A NAND gate outputs the inverse of AND."
- "A NOR gate outputs the inverse of OR."
- "An XOR gate outputs 1 when the inputs are different."
- "A truth table shows every possible input combination and the corresponding output."
- "Intermediate columns should be used for multi-gate circuits."
- "The final output should be calculated after all intermediate outputs are known."

---

### Common mistakes table

| Mistake | Why it is wrong | Better approach |
|---|---|---|
| Confusing OR and XOR | OR outputs `1` for `1,1`; XOR outputs `0` for `1,1` | Check whether "at least one" or "different" is needed |
| Forgetting that NAND is NOT AND | NAND is the inverse of AND | Calculate AND first, then invert |
| Forgetting that NOR is NOT OR | NOR is the inverse of OR | Calculate OR first, then invert |
| Applying NOT to the wrong input | `NOT (A OR B)` is different from `(NOT A) OR B` | Use brackets and label the inverted value |
| Missing intermediate columns | Multi-gate expressions become hard to trace | Add a column for each intermediate output |
| Using the wrong number of rows | Truth tables must include every input combination | Use `2^n` rows |
| Reading the circuit from right to left | Inputs normally feed through gates toward the final output | Follow wires from inputs to output |
| Not showing working for multi-gate circuits | Final answers alone may lose method marks | Show intermediate outputs and final output |

---

### Quick-check questions with short answers

1. What does a logic gate do?  
   **Answer:** It processes binary inputs and produces a binary output.

2. When does AND output `1`?  
   **Answer:** Only when all inputs are `1`.

3. When does OR output `1`?  
   **Answer:** When at least one input is `1`.

4. What does NOT do?  
   **Answer:** It inverts the input.

5. What is NAND?  
   **Answer:** The inverse of AND.

6. What is NOR?  
   **Answer:** The inverse of OR.

7. When does XOR output `1`?  
   **Answer:** When the inputs are different.

8. How many rows are needed for 3 inputs?  
   **Answer:** `2^3 = 8` rows.

9. Why use intermediate columns?  
   **Answer:** They show working for each gate before the final output.

10. What is a truth table?  
    **Answer:** A table showing every possible input combination and the corresponding output.

---

### Exam-style practice: logic gates

### Question A [6 marks]

Complete the truth table for:

```text
X = (A OR B) AND (NOT C)
```

<details>
<summary>Mark Scheme Style Answer</summary>

| A | B | C | A OR B | NOT C | X |
|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 1 | 0 |
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 | 1 |
| 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 |
| 1 | 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 | 0 |

</details>

---

### Question B [4 marks]

A circuit first sends `A` and `B` into an AND gate. The result is then ORed with `C` to produce output `X`. Write the Boolean expression.

<details>
<summary>Mark Scheme Style Answer</summary>

Intermediate output:

```text
P = A AND B
```

Final expression:

```text
X = P OR C
X = (A AND B) OR C
```

</details>

---

### Question C [6 marks]

Construct or describe a circuit for:

```text
X = A AND (NOT B)
```

<details>
<summary>Mark Scheme Style Answer</summary>

First, send input `B` through a NOT gate to produce `NOT B`. Then send input `A` and the intermediate output `NOT B` into an AND gate. The output of the AND gate is `X`.

Text circuit:

```text
B ---- NOT ----\
                AND ---- X
A -------------/
```

</details>

</details>

## Three-variable simplification

For A1.2.4, start with all eight rows of the truth table. For A1.2.5, draw the simplified circuit and verify that it still produces all eight outputs.

### Worked Karnaugh map

A Karnaugh map places truth-table outputs in an order where adjacent cells differ in one input. For three variables, put `A` on the rows and `BC` on columns in **Gray-code order: 00, 01, 11, 10**.

For `F = (A AND B) OR (A AND C)`:

| A / BC | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 | 1 |

1. Copy each output into its matching input cell.
2. Group adjacent `1`s in rectangles containing 1, 2, 4 or 8 cells. Larger groups remove more changing variables. Groups may overlap and may wrap across opposite edges; diagonal cells are not adjacent.
3. In row `A = 1`, group columns `01` and `11`: only `A = 1` and `C = 1` stay fixed, giving `A AND C`.
4. Group columns `11` and `10`: this gives `A AND B`.
5. OR the group terms. The middle `1` belongs to both groups; no group may contain a `0`.

### Algebraic simplification

Here `+` means OR, multiplication means AND, and `NOT` means inversion. For example, factorization gives `AB + AC = A(B + C)`.

Useful identities include `A + A = A`, `A × 1 = A`, `A × 0 = 0`, and `A + AB = A`. De Morgan's laws give `NOT(A AND B) = (NOT A) OR (NOT B)` and `NOT(A OR B) = (NOT A) AND (NOT B)`. Apply the laws supplied with an assessment question and check the result with a truth table.

### Practice: simplify and draw

A truth table gives `F = 1` for input triples `000, 001, 100, 101`, and `0` otherwise. Complete a three-variable Karnaugh map, simplify the expression and describe the resulting circuit.

<details><summary>Answer</summary>

Both rows have `1`s in columns `BC = 00, 01`. Group all four cells. `A` and `C` change, while `B` remains `0`, so `F = NOT B`. The circuit needs one NOT gate connected to input B. Check all eight input combinations against the original outputs.

</details>

---

## Syllabus mapping

| Item | Detail |
|---|---|
| Unit | A1 Computer Fundamentals |
| Label | SL Core |
| Main skill | Understanding basic digital logic used inside computer systems |
| Connected topics | Binary, CPU, control systems, embedded systems, programming conditions |
| Practical focus | Truth tables, Boolean expressions, and simple circuit interpretation |
| Exam relevance | Gate identification, truth table completion, circuit output prediction, Boolean expression writing |

::: tip Learning Focus
Logic gates are the building blocks of digital circuits. Students should connect them to binary values and Boolean conditions, not treat them as isolated diagrams.
:::

---

## Detailed explanations and worked examples

Use the examples below for extra help, or [try the independent practice](#independent-practice) now.

### 3. Key Terms

| English Term | 中文解释 | Exam-style meaning |
|---|---|---|
| Logic gate | 逻辑门 | Digital circuit component that produces an output based on input values |
| Boolean value | 布尔值 | Value that is either true/false or 1/0 |
| Truth table | 真值表 | Table showing output for every possible input combination |
| Input | 输入 | Value going into a gate |
| Output | 输出 | Value produced by a gate |
| NOT gate | 非门 | Inverts the input |
| AND gate | 与门 | Output is 1 only if all inputs are 1 |
| OR gate | 或门 | Output is 1 if at least one input is 1 |
| NAND gate | 与非门 | Opposite of AND |
| NOR gate | 或非门 | Opposite of OR |
| XOR gate | 异或门 | Output is 1 if inputs are different |
| Boolean expression | 布尔表达式 | Expression using logic operators such as AND, OR, NOT |
| Circuit | 电路 | Connected logic gates that process binary signals |
| Intermediate output | 中间输出 | Output from one gate used as input to another |
| Digital logic | 数字逻辑 | Logic based on discrete values, usually 0 and 1 |

---

### 4. Concept Explanation

<LangBlock>
<template #cn>

#### 中文讲解

计算机内部使用 binary：

```text
0
1
```

这些 0 和 1 可以表示：

```text
off / on
false / true
low voltage / high voltage
```

**Logic gate（逻辑门）** 是数字电路中的基本部件。  
它接收一个或多个 binary inputs，然后根据某种逻辑规则产生一个 binary output。

例如：

```text
AND gate:
只有两个输入都为 1，输出才是 1
```

```text
OR gate:
只要至少一个输入是 1，输出就是 1
```

```text
NOT gate:
把 1 变成 0，把 0 变成 1
```

Logic gates 和 programming 中的条件判断很像。

例如 Java 中：

*Inside main · fragment*

```java
if (age >= 18 && hasTicket) {
    enter = true;
}
```

这里的 `&&` 就像 AND logic：

```text
age condition is true AND hasTicket is true
→ enter is true
```

所以本节核心是：

```text
binary values → logic gates → truth tables → circuits → decision making
```

</template>

<template #en>

#### English Explanation

Computers use binary internally:

```text
0
1
```

These 0s and 1s can represent:

```text
off / on
false / true
low voltage / high voltage
```

A **logic gate** is a basic component in a digital circuit.  
It receives one or more binary inputs and produces one binary output based on a logic rule.

For example:

```text
AND gate:
output is 1 only when both inputs are 1
```

```text
OR gate:
output is 1 when at least one input is 1
```

```text
NOT gate:
changes 1 to 0 and 0 to 1
```

Logic gates are similar to conditions in programming.

For example, in Java:

*Inside main · fragment*

```java
if (age >= 18 && hasTicket) {
    enter = true;
}
```

The `&&` behaves like AND logic:

```text
age condition is true AND hasTicket is true
→ enter is true
```

So the core idea of this lesson is:

```text
binary values → logic gates → truth tables → circuits → decision making
```

</template>
</LangBlock>

---

### 5. Why Logic Gates Matter

Logic gates are important because digital computers are built from circuits that process binary signals.

They are used in:

```text
CPU circuits
memory circuits
control units
arithmetic circuits
embedded systems
sensors and control systems
decision circuits
```

#### Simple Example

A security light should turn on when:

```text
it is dark
AND
motion is detected
```

Boolean expression:

```text
dark AND motion
```

This can be represented using an AND gate.

---

### 6. Boolean Values

Logic gates use Boolean values.

| Boolean Idea | Binary Value |
|---|---|
| false | 0 |
| true | 1 |
| off | 0 |
| on | 1 |
| no | 0 |
| yes | 1 |

#### Important

Logic gates do not treat `1 + 1` as arithmetic addition.  
They use Boolean rules.

Example:

```text
1 OR 1 = 1
```

not:

```text
2
```

---

### 7. Truth Tables

A truth table lists every possible input combination and the output produced.

#### For One Input

| A | Output |
|---:|---:|
| 0 | ? |
| 1 | ? |

#### For Two Inputs

| A | B | Output |
|---:|---:|---:|
| 0 | 0 | ? |
| 0 | 1 | ? |
| 1 | 0 | ? |
| 1 | 1 | ? |

#### Number of Rows

For `n` inputs:

```text
number of rows = 2^n
```

Examples:

| Inputs | Rows |
|---:|---:|
| 1 | 2 |
| 2 | 4 |
| 3 | 8 |
| 4 | 16 |

---

### 8. NOT Gate

A NOT gate has one input and one output.

It inverts the input.

```text
NOT 0 = 1
NOT 1 = 0
```

#### Truth Table

| A | NOT A |
|---:|---:|
| 0 | 1 |
| 1 | 0 |

#### Boolean Expression

```text
NOT A
```

or sometimes:

```text
¬A
```

#### Example

If `doorClosed = 1`, then:

```text
NOT doorClosed = 0
```

---

### 9. AND Gate

An AND gate outputs 1 only if all inputs are 1.

#### Truth Table

| A | B | A AND B |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

#### Boolean Expression

```text
A AND B
```

#### Simple Meaning

```text
both A and B must be true
```

#### Example

A door unlocks only if:

```text
correct PIN
AND
card is valid
```

Boolean expression:

```text
correctPIN AND validCard
```

---

### 10. OR Gate

An OR gate outputs 1 if at least one input is 1.

#### Truth Table

| A | B | A OR B |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

#### Boolean Expression

```text
A OR B
```

#### Simple Meaning

```text
A is true, or B is true, or both are true
```

#### Example

An alarm sounds if:

```text
smoke detected
OR
heat detected
```

Boolean expression:

```text
smoke OR heat
```

---

### 11. NAND Gate

A NAND gate is the opposite of AND.

```text
NAND = NOT AND
```

#### Truth Table

| A | B | A AND B | A NAND B |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

#### Boolean Expression

```text
NOT (A AND B)
```

#### Simple Meaning

NAND outputs 0 only when both inputs are 1.

---

### 12. NOR Gate

A NOR gate is the opposite of OR.

```text
NOR = NOT OR
```

#### Truth Table

| A | B | A OR B | A NOR B |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 |

#### Boolean Expression

```text
NOT (A OR B)
```

#### Simple Meaning

NOR outputs 1 only when both inputs are 0.

---

### 13. XOR Gate

An XOR gate outputs 1 when the inputs are different.

XOR means exclusive OR.

#### Truth Table

| A | B | A XOR B |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

#### Boolean Expression

```text
A XOR B
```

#### Simple Meaning

```text
A or B is true, but not both
```

#### Example

A warning light turns on if exactly one sensor reports a fault.

```text
sensorA XOR sensorB
```

---

## 14. Gate Summary Table

| Gate | Output is 1 when... | Expression |
|---|---|---|
| NOT | input is 0 | NOT A |
| AND | all inputs are 1 | A AND B |
| OR | at least one input is 1 | A OR B |
| NAND | not all inputs are 1 | NOT (A AND B) |
| NOR | no inputs are 1 | NOT (A OR B) |
| XOR | inputs are different | A XOR B |

### Quick Memory

```text
AND = both
OR = at least one
NOT = opposite
NAND = not both
NOR = neither
XOR = different
```

---

### 15. Logic Gate Symbols

Look back at the [seven standard gate symbols](#gate-symbols). Trace every input wire, mark any inversion circles and label intermediate outputs before writing the final expression. The text diagrams on this page help explain connections. Use gate symbols when asked to draw a circuit.

### 16. Boolean Expressions

A Boolean expression combines inputs using logic operators.

Examples:

```text
A AND B
A OR B
NOT A
(A AND B) OR C
A AND (NOT B)
NOT (A OR B)
```

#### Order Matters

Parentheses help show which operation happens first.

Example:

```text
NOT (A OR B)
```

is different from:

```text
(NOT A) OR B
```

---

### 17. Constructing a Truth Table

To construct a truth table:

```text
1. List all input combinations.
2. Work out intermediate outputs.
3. Work out final output.
4. Check each row carefully.
```

#### Two Inputs

| A | B |
|---:|---:|
| 0 | 0 |
| 0 | 1 |
| 1 | 0 |
| 1 | 1 |

#### Three Inputs

| A | B | C |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |
| 1 | 1 | 1 |

---

### 18. Worked Example 1: A AND NOT B

Expression:

```text
A AND (NOT B)
```

#### Step 1: Inputs

| A | B |
|---:|---:|
| 0 | 0 |
| 0 | 1 |
| 1 | 0 |
| 1 | 1 |

#### Step 2: Add NOT B

| A | B | NOT B |
|---:|---:|---:|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

#### Step 3: A AND NOT B

| A | B | NOT B | A AND (NOT B) |
|---:|---:|---:|---:|
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |

---

### 19. Worked Example 2: (A OR B) AND C

Expression:

```text
(A OR B) AND C
```

#### Truth Table

| A | B | C | A OR B | (A OR B) AND C |
|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 |

#### Explanation

The final output is 1 when:

```text
A OR B is 1
AND
C is 1
```

---

### 20. Worked Example 3: NOT (A AND B)

Expression:

```text
NOT (A AND B)
```

This is the same as:

```text
A NAND B
```

#### Truth Table

| A | B | A AND B | NOT (A AND B) |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

---

### 21. From Circuit to Expression

When reading a circuit:

```text
1. Start from the inputs.
2. Name intermediate outputs.
3. Follow wires from left to right.
4. Write the final expression.
```

#### Example Circuit in Text

```text
A ----\
       AND ---- X ----\
B ----/               OR ---- Output
C -------------------/
```

Intermediate output:

```text
X = A AND B
```

Final output:

```text
Output = (A AND B) OR C
```

---

### 22. From Expression to Circuit

Expression:

```text
(A AND B) OR C
```

Build it step by step:

```text
1. Use AND gate for A and B.
2. Take result of AND gate.
3. Use OR gate with C.
4. Final output comes from OR gate.
```

Text circuit:

```text
A ----\
       AND ----\
B ----/         OR ---- Output
C -------------/
```

---

### 23. Logic Gates and Programming Conditions

Logic gates are connected to programming conditions.

#### Java Example: AND

*Inside main · fragment*

```java
if (hasCard && correctPIN) {
    allowAccess = true;
}
```

Equivalent Boolean logic:

```text
hasCard AND correctPIN
```

#### Java Example: OR

*Inside main · fragment*

```java
if (isAdmin || isTeacher) {
    allowAccess = true;
}
```

Equivalent Boolean logic:

```text
isAdmin OR isTeacher
```

#### Java Example: NOT

*Inside main · fragment*

```java
if (!doorClosed) {
    alarm = true;
}
```

Equivalent Boolean logic:

```text
NOT doorClosed
```

---

### 24. Real-world Example: Security Door

A security door unlocks when:

```text
card is valid
AND
PIN is correct
```

Inputs:

```text
A = valid card
B = correct PIN
```

Expression:

```text
A AND B
```

Truth table:

| A | B | Unlock |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

---

### 25. Real-world Example: Alarm System

An alarm sounds when:

```text
window is open
OR
motion is detected
```

Inputs:

```text
A = window open
B = motion detected
```

Expression:

```text
A OR B
```

Truth table:

| A | B | Alarm |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

---

### 26. Real-world Example: Heating Control

Heating turns on when:

```text
temperature is low
AND
window is NOT open
```

Inputs:

```text
A = temperature low
B = window open
```

Expression:

```text
A AND (NOT B)
```

Truth table:

| A | B | NOT B | Heating |
|---:|---:|---:|---:|
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |

---

## 27. Common Mistakes

| Mistake | Why it is wrong | Better understanding |
|---|---|---|
| Thinking OR means exactly one input | OR includes both inputs being 1 | XOR means exactly one |
| Confusing NAND and AND | NAND is NOT AND | NAND is opposite of AND |
| Confusing NOR and OR | NOR is NOT OR | NOR is opposite of OR |
| Forgetting NOT applies before/inside brackets | Parentheses matter | Work step by step |
| Treating 1 OR 1 as 2 | Logic is Boolean, not arithmetic | Output is 1 |
| Missing input combinations in truth table | Truth table must include all cases | 2 inputs = 4 rows, 3 inputs = 8 rows |
| Starting from final gate without intermediate outputs | Leads to mistakes | Add columns for intermediate values |
| Mixing up 0/1 with voltage only | 0/1 can represent false/true or low/high | Meaning depends on context |
| Assuming all gates have two inputs | NOT has one input | Some gates can have more in real circuits |
| Ignoring scenario wording | AND/OR/NOT comes from meaning | Translate conditions carefully |

---

## 28. Guided Practice

### Practice 1: AND Gate

Complete the output for:

| A | B | A AND B |
|---:|---:|---:|
| 0 | 0 | ? |
| 0 | 1 | ? |
| 1 | 0 | ? |
| 1 | 1 | ? |

<details>
<summary>Suggested Answer</summary>

| A | B | A AND B |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

</details>

---

### Practice 2: OR or XOR?

Which gate outputs 1 when exactly one input is 1?

<details>
<summary>Suggested Answer</summary>

XOR.

</details>

---

### Practice 3: Expression

Write the expression for:

```text
A and B must both be true, and C must be false.
```

<details>
<summary>Suggested Answer</summary>

```text
A AND B AND (NOT C)
```

</details>

---

### Practice 4: Truth Table Row Count

How many rows are needed for a truth table with 3 inputs?

<details>
<summary>Suggested Answer</summary>

```text
2^3 = 8 rows
```

</details>

---

### Practice 5: Intermediate Output

For:

```text
(A OR B) AND C
```

what intermediate output should be calculated first?

<details>
<summary>Suggested Answer</summary>

Calculate:

```text
A OR B
```

first, then AND the result with C.

</details>

---

## Independent practice

### A1.2.3 — A two-button controller {#practice-a1-2-3}

A test board sends the same inputs to six two-input gates. For `A = 1`, `B = 0` and then `A = 1`, `B = 1`, predict AND, OR, NAND, NOR, XOR and XNOR. Also find NOT B. Which gate detects matching buttons?

<details><summary>Check your answer</summary>

| A | B | AND | OR | NAND | NOR | XOR | XNOR | NOT B |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 0 |

XNOR detects equality. Try `00` to check that matching includes two released buttons.

</details>

### A1.2.4 — A warning lamp {#practice-a1-2-4}

A lamp is on for input triples `ABC` equal to `000, 010, 100, 110, 111`. Build the truth table and a Karnaugh map. Simplify the expression and check it with Boolean algebra.

<details><summary>Check your answer</summary>

| A | B | C | Lamp |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |

| A / BC | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 1 | 0 | 0 | 1 |
| 1 | 1 | 0 | 1 | 1 |

The four corners wrap around and give `NOT C`. Pair `111` with `110` to get `A AND B`. The result is `(NOT C) OR (A AND B)`.

For an algebra check, the first four triples cover every case with `C = 0`. Adding the last triple gives `NOT C + ABC`. Distribute to get `(NOT C + AB)(NOT C + C)`, which reduces to `NOT C + AB`.

</details>

### A1.2.5 — Read and draw a safety circuit {#practice-a1-2-5}

Read the two gates from left to right and write an expression for `Y`. Find `Y` for `A = 1`, `B = 0`, `C = 1`.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 110" width="336" role="img" aria-label="A and B enter a flat-backed, rounded gate with an output circle. Its output and C enter a curved, pointed gate." style="max-width:100%;height:auto" stroke="currentColor" fill="none" stroke-width="2" stroke-linejoin="round"><text x="2" y="23" fill="currentColor" stroke="none" font-size="16">A</text><text x="2" y="47" fill="currentColor" stroke="none" font-size="16">B</text><text x="2" y="100" fill="currentColor" stroke="none" font-size="16">C</text><g transform="translate(24 6)"><path d="M0 12H20 M0 36H20 M20 2H48A22 22 0 0 1 48 46H20Z" /><circle cx="75" cy="24" r="5" /><path d="M80 24H96" /></g><path d="M120 30H151V51H190 M24 95H151V75H190" /><text x="127" y="22" fill="currentColor" stroke="none" font-size="16">X</text><g transform="translate(190 39)"><path d="M0 12H25 M0 36H25 M18 2Q39 24 18 46Q55 46 70 24Q55 2 18 2Z" /><path d="M70 24H96" /></g><text x="292" y="68" fill="currentColor" stroke="none" font-size="16">Y</text></svg>

Then draw a different circuit for `Z = (A XOR B) AND (NOT C)`. Label each intermediate output.

<details><summary>Check your answer</summary>

The first gate has an AND shape with an inversion circle, giving `X = NOT (A AND B)`. The second is OR, so `Y = (NOT (A AND B)) OR C`. The given inputs make `X = 1` and `Y = 1`.

For the second circuit, `P = A XOR B` and `Q = NOT C`. Feed P and Q into AND. With the same inputs `P = 1`, `Q = 0` and `Z = 0`.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 126" width="336" role="img" aria-label="A and B enter XOR, C enters NOT, then both results enter AND." style="max-width:100%;height:auto" stroke="currentColor" fill="none" stroke-width="2" stroke-linejoin="round"><text x="2" y="23" fill="currentColor" stroke="none" font-size="16">A</text><text x="2" y="47" fill="currentColor" stroke="none" font-size="16">B</text><text x="2" y="100" fill="currentColor" stroke="none" font-size="16">C</text><g transform="translate(24 6)"><path d="M0 12H25 M0 36H25 M18 2Q39 24 18 46Q55 46 70 24Q55 2 18 2Z M11 2Q32 24 11 46" /><path d="M70 24H96" /></g><g transform="translate(24 71)"><path d="M0 24H20 M20 2L70 24L20 46Z" /><circle cx="75" cy="24" r="5" /><path d="M80 24H96" /></g><path d="M120 30H151V51H190 M120 95H151V75H190" /><text x="127" y="22" fill="currentColor" stroke="none" font-size="16">P</text><text x="127" y="115" fill="currentColor" stroke="none" font-size="16">Q</text><g transform="translate(190 39)"><path d="M0 12H20 M0 36H20 M20 2H48A22 22 0 0 1 48 46H20Z" /><path d="M70 24H96" /></g><text x="292" y="68" fill="currentColor" stroke="none" font-size="16">Z</text></svg>

</details>

---

## 30. Exam-style Questions

### Question 1 [4 marks]

Define logic gate and truth table.

<details>
<summary>Mark Scheme Style Answer</summary>

A logic gate is a digital circuit component that takes one or more binary inputs and produces a binary output according to a logical rule. A truth table shows every possible input combination and the output produced for each combination.

</details>

---

### Question 2 [4 marks]

Complete the truth table for `A XOR B`.

<details>
<summary>Mark Scheme Style Answer</summary>

| A | B | A XOR B |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

</details>

---

### Question 3 [5 marks]

Explain the difference between AND, OR, and XOR.

<details>
<summary>Mark Scheme Style Answer</summary>

AND outputs 1 only when all inputs are 1. OR outputs 1 when at least one input is 1, including when both inputs are 1. XOR outputs 1 only when the inputs are different, so it outputs 0 when both inputs are 0 or both inputs are 1.

</details>

---

### Question 4 [6 marks]

Construct a truth table for:

```text
A AND (NOT B)
```

<details>
<summary>Mark Scheme Style Answer</summary>

| A | B | NOT B | A AND (NOT B) |
|---:|---:|---:|---:|
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |

</details>

---

### Question 5 [6 marks]

A heating system turns on when the temperature is low and the window is not open. Let `A` be temperature low and `B` be window open. Write the Boolean expression and explain the output condition.

<details>
<summary>Mark Scheme Style Answer</summary>

The expression is:

```text
A AND (NOT B)
```

The heating turns on only when `A` is 1, meaning the temperature is low, and `B` is 0, meaning the window is not open. If the temperature is not low or the window is open, the output is 0.

</details>

---

## 31. Practice task
### Activity 1: Human Logic Gates

Students hold cards:

```text
A
B
AND
OR
NOT
Output
```

The class acts out different input values and outputs.

---

### Activity 2: Truth Table Race

Groups complete truth tables for:

```text
A AND B
A OR B
A XOR B
A AND (NOT B)
(A OR B) AND C
```

They must include intermediate columns.

---

### Activity 3: Scenario to Circuit

Give scenarios:

```text
security door
alarm system
heating control
automatic light
school entry gate
```

Students identify inputs, output, and Boolean expression.

---

## One-page Revision Summary

| Point | Summary |
|---|---|
| Logic gate | Circuit that produces output from binary inputs |
| Truth table | Shows all input combinations and outputs |
| NOT | Inverts input |
| AND | 1 only if all inputs are 1 |
| OR | 1 if at least one input is 1 |
| NAND | Opposite of AND |
| NOR | Opposite of OR |
| XOR | 1 if inputs are different |
| Boolean value | true/false or 1/0 |
| 2-input rows | 4 rows |
| 3-input rows | 8 rows |
| Intermediate output | Result from one gate used by another |
| Exam phrase | Logic gates process binary inputs using Boolean rules to produce binary outputs |

---

## Quick Self-test

Cover the [revision summary](#one-page-revision-summary). Answer from memory, then use the summary to check your terms.

1. What is a logic gate?
2. What is a truth table?
3. What does NOT do?
4. When does AND output 1?
5. When does OR output 1?
6. What is NAND?
7. What is NOR?
8. When does XOR output 1?
9. How many rows does a 3-input truth table have?
10. Why are intermediate columns useful?
