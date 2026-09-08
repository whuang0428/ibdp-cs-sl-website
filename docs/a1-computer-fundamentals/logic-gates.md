---
outline: [2, 2]
---

# Logic Gates

## Page map

- [Lesson goals](#_1-lesson-goals)
- [Syllabus mapping](#_2-syllabus-mapping)
- [Core checklist](#core-checklist)
- [Key terms and detailed lesson](#_3-key-terms)

---

## 1. Lesson Goals

By the end of this lesson, students should be able to:

- explain what a logic gate is
- explain how logic gates relate to binary and digital circuits
- identify the symbols and truth tables for NOT, AND, OR, NAND, NOR, XOR, and XNOR
- construct truth tables for simple logic expressions
- interpret logic expressions using Boolean operators
- distinguish Boolean logic from normal arithmetic
- combine gates to form simple logic circuits
- derive a Boolean expression from a simple circuit
- draw or describe a simple circuit from a Boolean expression
- apply logic gates to real-world control examples
- avoid common logic gate misconceptions
- answer exam-style questions about logic gates and truth tables

---

## 2. Syllabus Mapping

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

## Start here: gates process binary inputs

[Detailed explanations](#detailed-explanations-and-worked-examples) · [Find the syllabus skill](../course-overview/syllabus-checklist)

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
- complete truth tables and simplify expressions using a three-variable Karnaugh map or Boolean algebra
- evaluate Boolean expressions
- construct logic circuits from expressions
- write Boolean expressions from circuits
- compare the behaviour of **AND**, **OR**, **NOT**, **NAND**, **NOR**, **XOR**, and **XNOR**
- answer Paper 1 style circuit questions step by step

---

## Main logic gates exam guide

### AND gate

| Item | Detail |
|---|---|
| 中文解释 | 只有所有输入都是 `1`，输出才是 `1` |
| English definition | Outputs `1` only when all inputs are `1` |
| Boolean expression | `A AND B` |
| Common exam phrase | "An AND gate outputs 1 only when all inputs are 1." |

| A | B | A AND B |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

### OR gate

| Item | Detail |
|---|---|
| 中文解释 | 只要至少一个输入是 `1`，输出就是 `1` |
| English definition | Outputs `1` when at least one input is `1` |
| Boolean expression | `A OR B` |
| Common exam phrase | "An OR gate outputs 1 when at least one input is 1." |

| A | B | A OR B |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

### NOT gate

| Item | Detail |
|---|---|
| 中文解释 | 把输入反转：`0` 变 `1`，`1` 变 `0` |
| English definition | Inverts the input |
| Boolean expression | `NOT A` |
| Common exam phrase | "A NOT gate inverts the input." |

| A | NOT A |
|---:|---:|
| 0 | 1 |
| 1 | 0 |

### NAND gate

| Item | Detail |
|---|---|
| 中文解释 | AND 的相反结果 |
| English definition | Outputs the inverse of AND |
| Boolean expression | `NOT (A AND B)` |
| Common exam phrase | "A NAND gate outputs the inverse of AND." |

| A | B | A NAND B |
|---:|---:|---:|
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

### NOR gate

| Item | Detail |
|---|---|
| 中文解释 | OR 的相反结果 |
| English definition | Outputs the inverse of OR |
| Boolean expression | `NOT (A OR B)` |
| Common exam phrase | "A NOR gate outputs the inverse of OR." |

| A | B | A NOR B |
|---:|---:|---:|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 0 |

### XOR gate

| Item | Detail |
|---|---|
| 中文解释 | 两个输入不同才输出 `1` |
| English definition | Outputs `1` when the inputs are different |
| Boolean expression | `A XOR B` |
| Common exam phrase | "An XOR gate outputs 1 when the inputs are different." |

| A | B | A XOR B |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

---

## Gate comparison table

| Gate | Symbol / expression | Output is `1` when... | Common mistake | Exam hint |
|---|---|---|---|---|
| AND | `A AND B` | all inputs are `1` | saying "both" without saying output condition | Write "only when all inputs are 1" |
| OR | `A OR B` | at least one input is `1` | confusing OR with XOR | Remember `1 OR 1 = 1` |
| NOT | `NOT A` | input is `0` | applying NOT to the wrong input | Mark exactly what is being inverted |
| NAND | `NOT (A AND B)` | not all inputs are `1` | treating it like AND | Work out AND first, then invert |
| NOR | `NOT (A OR B)` | no inputs are `1` | treating it like OR | Work out OR first, then invert |
| XOR | `A XOR B` | inputs are different | thinking it means normal OR | XOR excludes the case `1, 1` |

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

## Exam focus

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

## Reusable mark-scheme style phrases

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

## Common mistakes table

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

## Quick-check questions with short answers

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

## Exam-style practice: logic gates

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

---

## XNOR and three-variable simplification

**SL focus: A1.2.3–A1.2.5.** Include XNOR alongside NOT, AND, OR, NAND, NOR and XOR. For two inputs, XNOR gives `1` when the inputs are equal. Its symbol is an XOR gate with an inversion circle at the output.

| A | B | A XOR B | A XNOR B |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

A comparison circuit can use XNOR to check whether two single-bit values match. A three-input truth table has eight rows. Evaluate each intermediate output before calculating the final output.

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

## Detailed explanations and worked examples

Use these sections when you need another explanation or a different example. For a first pass, complete the core route above and then attempt the practice below.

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

Different exam boards and textbooks may use different symbol styles.  
The most important skill is to identify the gate by its label and truth table.

#### Simple Text Symbols

```text
A ----\
       AND ---- Output
B ----/
```

```text
A ----\
       OR ---- Output
B ----/
```

```text
A ---- NOT ---- Output
```

#### Exam Tip

If a question gives a diagram, carefully identify:

```text
inputs
gate type
intermediate outputs
final output
```

---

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

## 29. Independent Practice

### Question 1

Define logic gate.

### Question 2

Explain why logic gates use binary values.

### Question 3

Draw or write the truth table for NOT, AND, and OR.

### Question 4

Explain the difference between OR and XOR.

### Question 5

Construct a truth table for:

```text
A OR (NOT B)
```

### Question 6

Construct a truth table for:

```text
(A AND B) OR C
```

### Question 7

Write the Boolean expression for this rule:

```text
Alarm sounds if smoke is detected OR heat is detected.
```

### Question 8

Write the Boolean expression for this rule:

```text
Door opens if card is valid AND PIN is correct AND the door is NOT locked by admin.
```

### Question 9

A circuit first applies NOT to B, then ANDs the result with A. Write the expression.

### Question 10

Explain one real-world use of logic gates in a control system.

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

## 32. Independent practice
### Independent practice part A: Truth Tables

Construct truth tables for:

```text
A NAND B
A NOR B
A OR (NOT B)
(A AND B) OR C
```

---

### Independent practice part B: Scenario Expressions

Write Boolean expressions for:

1. A light turns on if it is dark AND motion is detected.
2. A door unlocks if a card is valid AND PIN is correct.
3. An alarm sounds if smoke is detected OR heat is detected.
4. Heating turns on if temperature is low AND window is NOT open.

---

### Independent practice part C: Written Explanation

In 5-6 sentences, explain how logic gates are related to binary and digital circuits.

---

### Independent practice part D: Mistake Correction

Correct these statements:

```text
OR means exactly one input is true.
NAND is the same as AND.
A truth table for 3 inputs has 6 rows.
NOT has two inputs.
1 OR 1 equals 2.
```

---

## 33. One-page Revision Summary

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

## 34. Quick Self-test

Before moving on, students should be able to answer these:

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
