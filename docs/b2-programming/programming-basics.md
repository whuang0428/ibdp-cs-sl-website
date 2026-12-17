---
outline: [2, 2]
---

# Programming Basics

## Start here

[Run your first Java program](./java-start) before this lesson. Then try this small change to a working program. Your goal is to predict what each line will do, check it on the computer and explain any difference.

[Run the example](#run-example) · [Try it](#independent-practice) · [Detailed explanations](#detailed-explanations-and-worked-examples) · [Find the syllabus skill](../course-overview/syllabus-checklist)

## 1. Lesson goals

**B2.3.1 • Sequence.** A program can compile and still give the wrong answer if its instructions run in the wrong order. Start inside `main`. Follow one statement at a time and keep a record of what changes.

### Predict, run and change

Save this as `StickerSheet.java`. Before running it, write down the two numbers you expect to see.

<p id="run-example"><em>Complete program · StickerSheet.java</em></p>

```java
public class StickerSheet {
    public static void main(String[] args) {
        int stickers = 10;
        System.out.println(stickers);
        stickers = stickers - 3;
        System.out.println(stickers);
    }
}
```

```sh
javac StickerSheet.java
java StickerSheet
```

<details>
<summary>Check the two outputs</summary>

| Instruction | Stored value after this line | Output |
|---|---:|---|
| `int stickers = 10;` | 10 | — |
| First `println` | 10 | 10 |
| `stickers = stickers - 3;` | 7 | — |
| Second `println` | 7 | 7 |

The program starts with a whole number stored in a variable called `stickers`. The assignment calculates `10 - 3` first, then stores 7 in place of 10. Printing displays the current value without changing it.

</details>

Move the first print statement just below the subtraction, save and run both commands again. Explain what changed.

<details>
<summary>Check the revised order</summary>

Both print statements now read 7. The original 10 is no longer available when the first output happens. If you still see 10, save the file, check the folder and compile again.

</details>

## Core checklist

- Find the class name, the start of `main` and the statements inside it.
- Identify the input, the processing and the output.
- Predict the stored value and any output after each statement.
- Fix a missing semicolon, then find an error that still lets a program run.

## 2. Syllabus mapping

B2.3.1 asks you to arrange instructions so a program meets its goal. Check the order of related actions. A loop must update the value it tests or it may keep running. Two tasks holding different resources and waiting for each other can get stuck in a **deadlock**. Acquiring shared resources in a consistent order helps avoid this.

Study [variables](./variables) next. Return to [strings, functions and scope](./strings-functions) after you can use conditions and loops.

## Detailed explanations and worked examples

Ready to try it? [Go to independent practice](#independent-practice). If you need another explanation or a worked example, keep reading.

### 3. Key Terms

| English Term | 中文解释 | Exam-style meaning |
|---|---|---|
| Program | 程序 | A set of instructions that a computer can execute |
| Programming | 编程 | Writing instructions for a computer to solve a problem |
| Source code | 源代码 | Human-readable instructions written in a programming language |
| Instruction | 指令 | A command that tells the computer what to do |
| Statement | 语句 | An instruction in a program that may span more than one line |
| Algorithm | 算法 | A step-by-step solution to a problem |
| Pseudocode | 伪代码 | A language-independent way to describe an algorithm |
| Syntax | 语法 | The rules of a programming language |
| Comment | 注释 | Text in code for humans, ignored by the computer |
| Execution | 执行 | The process of running program instructions |
| Compiler | 编译器 | Software that translates source code into executable form |
| IDE | 集成开发环境 | Software used to write, run, and debug programs |
| Debugging | 调试 | Finding and fixing errors in code |

---

### 4. Concept Explanation

<LangBlock>
<template #cn>

#### 中文讲解

**Programming（编程）** 就是把解决问题的步骤写成计算机能执行的指令。

在 B1 Computational Thinking 中，我们学过 algorithm：

```text
step-by-step solution
```

Programming 就是把这些步骤变成代码。例如：

```text
算法想法:
输入两个数字
计算它们的和
输出结果
```

可以写成 Java：

*Inside main · fragment*

```java
int a = 5;
int b = 3;
int total = a + b;
System.out.println(total);
```

程序通常遵循一个基本结构：

```text
Input → Process → Output
```

也就是：

1. 输入数据
2. 处理数据
3. 输出结果

学习 programming basics 的重点不是背所有语法，而是理解：

- 程序是按顺序执行的
- 每一行代码都有作用
- 变量可以存储数据
- 程序通过 input 获取数据
- 程序通过 output 显示结果
- 出错时要能看懂错误类型并调试

</template>

<template #en>

#### English Explanation

**Programming** means writing instructions that a computer can execute to solve a problem.

In B1 Computational Thinking, we learned about algorithms:

```text
step-by-step solution
```

Programming turns these steps into code. For example:

```text
Algorithm idea:
Input two numbers
Calculate their sum
Output the result
```

This can be written in Java:

*Inside main · fragment*

```java
int a = 5;
int b = 3;
int total = a + b;
System.out.println(total);
```

Programs often follow a basic structure:

```text
Input → Process → Output
```

This means:

1. receive data
2. process data
3. output the result

The focus of programming basics is not memorizing all syntax. Students should understand:

- programs run in order
- each line has a purpose
- variables store data
- input lets the program receive data
- output lets the program display results
- errors must be identified and debugged

</template>
</LangBlock>

---

### 5. From Algorithm to Program

#### 5.1 Algorithm in Words

Problem:

```text
Calculate the total price of two items.
```

Algorithm:

```text
1. Store price of first item
2. Store price of second item
3. Add the two prices
4. Output the total
```

#### 5.2 Learning Pseudocode

```text
price1 = 12.5
price2 = 8.0

total = price1 + price2

OUTPUT total
```

#### 5.3 Java Code

*Complete program · TotalPrice.java*

```java
public class TotalPrice {
    public static void main(String[] args) {
        double price1 = 12.5;
        double price2 = 8.0;

        double total = price1 + price2;

        System.out.println("Total price: " + total);
    }
}
```

#### 5.4 Explanation

| Part | Purpose |
|---|---|
| `price1` and `price2` | store input or fixed data |
| `total = price1 + price2` | process data |
| `System.out.println(...)` | output result |

---

### 6. Input → Process → Output Model

Many programs can be understood using:

```text
Input → Process → Output
```

| Stage | Meaning | Example |
|---|---|---|
| Input | Data received by the program | Two marks |
| Process | Calculation or decision | Calculate average |
| Output | Result shown to user | Display average |

#### Example

```text
Input: mark1 = 80, mark2 = 70
Process: average = (80 + 70) / 2
Output: average = 75
```

#### Java Example

*Inside main · fragment*

```java
int mark1 = 80;
int mark2 = 70;

double average = (mark1 + mark2) / 2.0;

System.out.println("Average: " + average);
```

---

### 7. Java Program Structure

A basic Java program often looks like this:

*Complete program · HelloWorld.java*

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}
```

#### Structure Table

| Code | Meaning |
|---|---|
| `public class HelloWorld` | Defines a class called `HelloWorld` |
| `{` and `}` | Braces mark the start and end of a block |
| `public static void main(String[] args)` | Main method where the program starts |
| `System.out.println(...)` | Outputs text |
| `;` | Ends a Java statement |

::: warning Naming Rule
For these examples, the public class name must match the file name exactly, including capital letters.

Example:

```text
HelloWorld.java
```

should contain:

*Illustration · read only*

```java
public class HelloWorld
```
:::

---

### 8. Java Runs Top to Bottom

Java runs statements in order inside the `main` method.

#### Example

*Complete program · OrderExample.java*

```java
public class OrderExample {
    public static void main(String[] args) {
        System.out.println("First");
        System.out.println("Second");
        System.out.println("Third");
    }
}
```

Output:

```text
First
Second
Third
```

If the order changes, the output changes.

---

### 9. Statements and Semicolons

A Java statement usually ends with a semicolon.

*Inside main · fragment*

```java
int score = 90;
System.out.println(score);
```

If the semicolon is missing:

*Debugging exercise · fragment*

```java
int score = 90
```

Java will report a syntax error.

#### Common Statements

| Statement | Purpose |
|---|---|
| `int score = 90;` | stores a value |
| `score = score + 10;` | updates a value |
| `System.out.println(score);` | outputs a value |
| `if (score >= 50) { ... }` | makes a decision |
| `for (...) { ... }` | repeats code |

---

### 10. Braces and Code Blocks

Braces `{}` group statements into a block.

Example:

*Inside main · fragment*

```java
if (score >= 50) {
    System.out.println("Pass");
    System.out.println("Well done");
}
```

Both output lines belong to the IF block.

Without braces, beginners often make mistakes. For this course, students should use braces clearly.

---

### 11. Comments

Comments are notes for humans. Java ignores them when running the program.

#### Single-line Comment

*Inside main · fragment*

```java
// This stores the student's score
int score = 90;
```

#### Multi-line Comment

*Illustration · read only*

```java
/*
This program calculates
the average of two marks.
*/
```

#### Why Use Comments?

| Benefit | Explanation |
|---|---|
| Readability | Helps humans understand code |
| Maintenance | Makes code easier to change later |
| Learning | Helps students explain logic |
| Debugging | Helps identify sections of code |

::: tip Good Comment Rule
A useful comment explains why something is done, not just repeats the code.
:::

---

### 12. Worked Example 1: Hello Program

#### Java Code

*Complete program · HelloProgram.java*

```java
public class HelloProgram {
    public static void main(String[] args) {
        System.out.println("Welcome to IBDP Computer Science");
        System.out.println("Today we are learning programming basics.");
    }
}
```

#### Trace

| Step | Statement | Output |
|---:|---|---|
| 1 | first `println` | Welcome to IBDP Computer Science |
| 2 | second `println` | Today we are learning programming basics. |

Final output:

```text
Welcome to IBDP Computer Science
Today we are learning programming basics.
```

---

### 13. Worked Example 2: Input-Process-Output without User Input

#### Problem

Calculate and output the area of a rectangle.

#### Java Code

*Complete program · RectangleAreaBasic.java*

```java
public class RectangleAreaBasic {
    public static void main(String[] args) {
        double length = 8.0;
        double width = 5.0;

        double area = length * width;

        System.out.println("Area: " + area);
    }
}
```

#### Line-by-line Explanation

| Code | Explanation |
|---|---|
| `double length = 8.0;` | Stores rectangle length |
| `double width = 5.0;` | Stores rectangle width |
| `double area = length * width;` | Calculates area |
| `System.out.println(...)` | Outputs area |

#### Trace Table

| length | width | area |
|---:|---:|---:|
| 8.0 | 5.0 | 40.0 |

Output:

```text
Area: 40.0
```

---

### 14. Worked Example 3: Full Program with Input

#### Problem

Ask the user for two marks and output the average.

#### Java Code

*Complete program · AverageProgram.java*

```java
import java.util.Scanner;

public class AverageProgram {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        System.out.print("Enter first mark: ");
        int mark1 = input.nextInt();

        System.out.print("Enter second mark: ");
        int mark2 = input.nextInt();

        double average = (mark1 + mark2) / 2.0;

        System.out.println("Average: " + average);

        input.close();
    }
}
```

#### Program Stages

| Stage | Code |
|---|---|
| Input | `mark1 = input.nextInt()` and `mark2 = input.nextInt()` |
| Process | `average = (mark1 + mark2) / 2.0` |
| Output | `System.out.println("Average: " + average)` |

#### Example Run

```text
Enter first mark: 80
Enter second mark: 75
Average: 77.5
```

---

### 15. Worked Example 4: Program with Selection

#### Problem

Output whether a student passed.

#### Java Code

*Complete program · PassFailBasic.java*

```java
public class PassFailBasic {
    public static void main(String[] args) {
        int mark = 62;

        if (mark >= 50) {
            System.out.println("Pass");
        } else {
            System.out.println("Fail");
        }
    }
}
```

#### Trace

| mark | Condition `mark >= 50` | Output |
|---:|---|---|
| 62 | true | Pass |

---

### 16. Basic Error Types

Programming errors are often called **bugs**.

#### 16.1 Syntax Error

The code breaks Java grammar rules.

Example:

*Debugging exercise · fragment*

```java
System.out.println("Hello")
```

Problem:

```text
missing semicolon
```

Correct:

*Inside main · fragment*

```java
System.out.println("Hello");
```

---

#### 16.2 Runtime Error

The program starts but crashes while running.

Example:

*Debugging exercise · fragment*

```java
int result = 10 / 0;
```

Problem:

```text
division by zero
```

---

#### 16.3 Logic Error

The program runs but gives the wrong result.

Example:

*Debugging exercise · fragment*

```java
int mark = 50;

if (mark > 50) {
    System.out.println("Pass");
} else {
    System.out.println("Fail");
}
```

If 50 should be a pass, the condition is wrong.

Correct:

*Illustration · read only*

```java
if (mark >= 50) {
```

---

### 17. Debugging Process

A simple debugging process:

```text
1. Read the error message or unexpected output
2. Identify where the problem may be
3. Trace the variable values
4. Fix one problem at a time
5. Run the program again
6. Test with more than one input
```

::: tip Student Habit
Do not randomly change code. Trace first, then change one thing, then test again.
:::

---

### 18. Basic Trace Tables

A trace table records how values change.

#### Example Code

*Inside main · fragment*

```java
int x = 3;
int y = 4;

x = x + y;
y = x * 2;

System.out.println(x);
System.out.println(y);
```

#### Trace Table

| Step | x | y |
|---:|---:|---:|
| Start | - | - |
| `x = 3` | 3 | - |
| `y = 4` | 3 | 4 |
| `x = x + y` | 7 | 4 |
| `y = x * 2` | 7 | 14 |

Output:

```text
7
14
```

Trace tables are especially useful before loops and arrays.

---

### 19. Pseudocode vs Java

| Feature | Learning Pseudocode | Java |
|---|---|---|
| Purpose | Describe algorithm clearly | Executable programming language |
| Syntax strictness | Less strict | Very strict |
| Variable declaration | Often simplified | Type required |
| Output | `OUTPUT value` | `System.out.println(value);` |
| Selection | `IF ... THEN` | `if (...) { ... }` |
| Loop | `FOR ... DO` | `for (...) { ... }` |

#### Same Algorithm

##### Learning Pseudocode

```text
mark = 75

IF mark >= 50 THEN
    OUTPUT "Pass"
ELSE
    OUTPUT "Fail"
END IF
```

##### Java

*Inside main · fragment*

```java
int mark = 75;

if (mark >= 50) {
    System.out.println("Pass");
} else {
    System.out.println("Fail");
}
```

---

## 20. Common Beginner Mistakes

| Mistake | Why it is a problem | Better habit |
|---|---|---|
| Missing semicolon | Syntax error | End statements with `;` |
| Mismatched braces | Blocks not closed correctly | Indent and count braces |
| Class name does not match file name | Java may not compile | Match file and public class name |
| Using `=` instead of `==` | Assignment is not comparison | Use `==` in conditions |
| Wrong capitalization | Java is case-sensitive | Use exact spelling |
| Forgetting quotes around text | Java thinks it is a variable | Use `"text"` |
| Forgetting import for Scanner | Java cannot find Scanner | Add `import java.util.Scanner;` |
| Integer division mistake | Decimal result lost | Use `2.0` or casting |
| Not tracing code | Hard to find logic errors | Use trace tables |
| Trying to write too much at once | More bugs | Build small, test often |

---

## 21. Guided Practice

### Practice 1: Identify Input, Process, Output

*Inside main · fragment*

```java
int length = 6;
int width = 4;
int area = length * width;
System.out.println(area);
```

Identify:

```text
input/fixed data
process
output
```

<details>
<summary>Suggested Answer</summary>

| Stage | Code |
|---|---|
| Input/fixed data | `length = 6`, `width = 4` |
| Process | `area = length * width` |
| Output | `System.out.println(area)` |

</details>

---

### Practice 2: Predict Output

*Inside main · fragment*

```java
System.out.println("A");
System.out.println("B");
System.out.println("C");
```

<details>
<summary>Suggested Answer</summary>

Output:

```text
A
B
C
```

Java runs the statements from top to bottom.

</details>

---

### Practice 3: Find Syntax Error

*Debugging exercise · Test.java · expect a compiler error*

```java
public class Test {
    public static void main(String[] args) {
        System.out.println("Hello")
    }
}
```

<details>
<summary>Suggested Answer</summary>

The semicolon is missing after the print statement.

Correct:

*Inside main · fragment*

```java
System.out.println("Hello");
```

</details>

---

### Practice 4: Trace Variables

*Inside main · fragment*

```java
int a = 2;
int b = 5;

a = a + b;
b = b + 1;

System.out.println(a);
System.out.println(b);
```

<details>
<summary>Suggested Answer</summary>

| Step | a | b |
|---|---:|---:|
| `a = 2` | 2 | - |
| `b = 5` | 2 | 5 |
| `a = a + b` | 7 | 5 |
| `b = b + 1` | 7 | 6 |

Output:

```text
7
6
```

</details>

---

### Practice 5: Pseudocode to Java

Convert to Java:

```text
score = 80
OUTPUT score
```

<details>
<summary>Suggested Answer</summary>

*Inside main · fragment*

```java
int score = 80;
System.out.println(score);
```

</details>

---

## 22. Independent practice {#independent-practice}

### B2.3.1 · Print a correct ticket count {#practice-b2-3-1}

A kiosk starts with 12 tickets, sells 3, then receives 2 returns. Write a Java program that prints the number available after the sale and again after the returns. Predict both outputs before running it. What happens if you move the returns before the first print?

<details>
<summary>Run TicketDesk.java and check the sequence</summary>

*Complete program · TicketDesk.java*

```java
public class TicketDesk {
    public static void main(String[] args) {
        int available = 12;
        available = available - 3;
        System.out.println(available);
        available = available + 2;
        System.out.println(available);
    }
}
```

The values change from 12 to 9 to 11. The two output lines should be `9` and `11`. If you add the returns before either print, both lines show `11`. The final value is still correct, so checking only the last line would miss the mistake.

Change the sale to 12 and the returns to 0. Both lines should show `0`. Recompile after saving your change.

</details>

---

## 23. Exam-style Questions

### Question 1 [4 marks]

Explain the difference between an algorithm and a program.

<details>
<summary>Mark Scheme Style Answer</summary>

An algorithm is a step-by-step method for solving a problem. It can be written in natural language, pseudocode, or a flowchart. A program is an implementation of an algorithm in a programming language so that a computer can execute it. The algorithm describes the logic, while the program follows the syntax of a specific language.

</details>

---

### Question 2 [4 marks]

State two purposes of comments in source code.

<details>
<summary>Mark Scheme Style Answer</summary>

Comments help humans understand the purpose of code and make the program easier to maintain or debug. They can explain why a section of code is needed or describe complex logic. Comments are ignored by the computer when the program runs.

</details>

---

### Question 3 [5 marks]

Trace the following code and state the output.

*Inside main · fragment*

```java
int a = 4;
int b = 6;

int total = a + b;
a = total - 2;

System.out.println(total);
System.out.println(a);
```

<details>
<summary>Mark Scheme Style Answer</summary>

Trace:

| Step | a | b | total |
|---|---:|---:|---:|
| Start | - | - | - |
| `a = 4` | 4 | - | - |
| `b = 6` | 4 | 6 | - |
| `total = a + b` | 4 | 6 | 10 |
| `a = total - 2` | 8 | 6 | 10 |

Output:

```text
10
8
```

</details>

---

### Question 4 [5 marks]

Describe the input-process-output model using an example.

<details>
<summary>Mark Scheme Style Answer</summary>

The input-process-output model describes how a program receives data, processes it, and produces a result. For example, a program may input two marks, process them by calculating the average, and output the average mark. Input provides the data, processing performs the calculation or decision, and output displays the result to the user.

</details>

---

### Question 5 [6 marks]

A program runs but gives the wrong result. Explain what type of error this is and how a programmer could find it.

<details>
<summary>Mark Scheme Style Answer</summary>

This is a logic error because the program runs but does not produce the expected result. A programmer can find it by testing the program with known test data and comparing the actual result with the expected result. They can also use a trace table to follow variable values step by step and identify where the program first behaves incorrectly.

</details>

---

## 24. One-page Revision Summary

| Point | Summary |
|---|---|
| Programming | Writing instructions for a computer |
| Program | A set of instructions that can be executed |
| Source code | Human-readable code |
| Algorithm | Step-by-step solution |
| Pseudocode | Algorithm description not tied to one language |
| Input | Data received by a program |
| Process | Calculation or decision |
| Output | Result displayed by a program |
| Java main method | Starting point of a Java program |
| Statement | One executable instruction |
| Semicolon | Ends many Java statements |
| Braces | Group code into blocks |
| Comment | Human note ignored by computer |
| Syntax error | Breaks grammar rules |
| Runtime error | Happens while program runs |
| Logic error | Program runs but gives wrong result |
| Trace table | Records values step by step |
| Exam phrase | A program implements an algorithm in a programming language so the computer can execute it |

---

## 25. Quick Self-test

Answer from memory, then check your reasoning.

1. What is the difference between an algorithm and a program?
2. Where does a Java program start running?
3. What is the difference between syntax, runtime, and logic errors?
4. Why are trace tables useful?

<details>
<summary>Check your answers</summary>

1. An algorithm describes the steps. A program expresses them in a language the computer can run.
2. Execution in these examples starts inside `main`.
3. A syntax error breaks a language rule. A runtime error occurs during execution. A logic error can produce a wrong answer even when the program runs.
4. They help identify the first instruction where the actual value differs from what you predicted.

</details>
