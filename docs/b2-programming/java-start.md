# Run your first Java program

## Start here

You will create a file, turn it into a program, run it, then fix a mistake. No previous coding experience is needed. By the end, you should be able to change the output without copying a new program.

## 1. Check your tools

Open **Terminal** on macOS or Linux, or **PowerShell** on Windows. Type each command and press Enter.

```sh
java -version
javac -version
```

Both commands should show the same major version, 17 or later. This course uses JDK 17 as its baseline. If both checks work, skip installation.

<details>
<summary>One of the commands is missing</summary>

Install the **Java Development Kit (JDK)**. It contains both the compiler (`javac`) and the launcher (`java`).

1. On a school device, check whether the JDK is available through your school software centre.
2. On your own device, choose the [Temurin 17 JDK](https://adoptium.net/temurin/releases/?version=17) for your operating system and processor. Choose the Windows MSI or macOS PKG installer and follow its prompts. Linux users can follow the [Linux package instructions](https://adoptium.net/installation/linux/).
3. Reopen the terminal and repeat both commands. If only `java` works, check that you installed a JDK and that its `bin` folder is on the command search path (`PATH`).

The [Java getting started guide](https://dev.java/learn/getting-started/) also explains the edit, compile and run cycle.

</details>

## 2. Create a file

Create a folder called `JavaPractice` using your file manager. Open that folder in a code editor, such as VS Code, and choose **Terminal → New Terminal**. You can also open a terminal in that folder using your file manager. Save a plain text file named **HelloWorld.java** in the same folder. Check the capital letters and make sure the name does not end in `.txt`.

Type this program. Use straight quotation marks and keep both pairs of braces.

*Complete program · HelloWorld.java*

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, world!");
    }
}
```

| Part | What it does |
|---|---|
| `public class HelloWorld` | Names the class. Save this public class in `HelloWorld.java`. |
| `main` | Marks where this program starts running. You will learn the other words later. |
| `System.out.println(...)` | Prints the text between the quotes and moves to a new line. |
| `;` | Ends the print instruction. |

## 3. Compile and run

Save your changes. In the terminal, type `dir` on Windows or `ls` on macOS or Linux. Check that you see `HelloWorld.java`. Then run these commands one at a time.

```sh
javac HelloWorld.java
java HelloWorld
```

The first command normally prints nothing. It creates `HelloWorld.class` from your source file. The second command uses the class name and prints:

```text
Hello, world!
```

If compilation fails, fix the error before launching the program. Otherwise you might run an older copy.

<LangBlock>
<template #cn>

先保存源文件，再用 `javac` 编译。编译成功后用 `java` 运行类名。每次改动都要重新保存和编译。如果输出一直没变，先检查文件夹和编译结果。

</template>
<template #en>

Save the source file and compile it with `javac`. After compilation succeeds, use `java` with the class name. Repeat after every edit. If the output stays the same, check the folder and the compiler messages.

</template>
</LangBlock>

## 4. Make and fix a mistake

Change the greeting to `First run` and remove the semicolon at the end of the print instruction. Save and compile. Find the first error message and its line number. Restore the semicolon, save, compile and launch again. You should see `First run`.

| Symptom | Try this |
|---|---|
| File not found | Check the terminal's folder and the full filename. |
| Public class name error | Match the class name and filename exactly, including case. |
| `';' expected` | Look at the end of the indicated statement and the preceding line. |
| Could not find or load main class | Run `java HelloWorld` from the folder containing the compiled class. |

## 5. Read code examples

Read the caption above each block. **Fragment** means the surrounding program or declarations are missing. For a **read only** example, use the notation to understand the idea.

- **Complete program** — save the whole block using the filename shown. Use a fresh folder for each example that reuses a class name.
- **Inside main** — replace the print instruction inside `main` with the statements. Supply any inputs or variables described in the question.
- **Class member** — place a field or method inside the class, outside `main`. Call the method from `main` when testing it.
- **Companion file** — keep the named classes in the same folder. For example, compile `javac Student.java TestStudent.java` and launch `java TestStudent`.
- **Debugging exercise** — predict the problem, then compare with the correction. Trace loops on paper first. Press Ctrl+C to stop a runaway console program.

## Independent practice

Create `Ticket.java` from a blank file. Print `Seat 12` on one line and the cost of three tickets at 4 dollars each on the next. Ask Java to multiply the numbers. Then change the quantity to five.

<details><summary>Hint</summary>

Use two print statements. Put `3 * 4` inside the second pair of parentheses without quotes.

</details>

<details><summary>Check your solution and test both runs</summary>

*Complete program · Ticket.java*

```java
public class Ticket {
    public static void main(String[] args) {
        System.out.println("Seat 12");
        System.out.println(3 * 4);
    }
}
```

Run `javac Ticket.java` then `java Ticket`. The two lines should be `Seat 12` and `12`. With five tickets, only the second line changes to `20`. If you saw `3 * 4` on screen, you printed text instead of evaluating the expression.

</details>

Continue with [B1 Computational Thinking](../b1-computational-thinking/). If you already know how to specify and trace a solution, go straight to [Programming Basics](./programming-basics).
