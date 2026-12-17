---
outline: [2, 2]
---

# File Processing

## Start here: file input and file output

[Run the example](#run-example) · [Try it](#independent-practice) · [Detailed explanations](#detailed-explanations-and-worked-examples) · [Find the syllabus skill](../course-overview/syllabus-checklist)

File input means reading data from a file into a program.

File output means writing data from a program into a file.

A program usually opens a file, processes the data, then closes the file. Students should first understand the direction of data movement before learning detailed syntax.

---

## File I/O workflow

1. Identify whether the program needs to read, write, or append.
   Decide the direction of data movement before writing code.
2. Open the correct file.
   Use the file name and mode that match the task.
3. Read data from the file or prepare data to write.
   Read existing records or create the output text.
4. Process the data if needed.
   Convert, calculate, split, count, or check the data.
5. Write or append output if required.
   Save the result to the correct file.
6. Close the file.
   Closing helps finish reading or saving correctly.
7. Check that the file content matches the task.
   Confirm the program saved or loaded the expected data.

---

## Read vs write vs append

| Operation | Direction | What it does | Common use |
|---|---|---|---|
| Read | file → program | gets existing data from a file | loading names, scores, records |
| Write | program → file | creates or replaces file content | saving new results |
| Append | program → end of file | adds new data without removing old data | adding a new log entry |

---

## Core checklist

After studying this page, you should be able to:

- explain the difference between reading and writing a file
- explain what append means
- describe why a file should be opened before use
- describe why a file should be closed after use
- read lines or records from a file
- write output to a file
- explain how file data may need to be converted before calculations
- avoid confusing file input with keyboard input

---

<details>
<summary>Lesson goals and syllabus mapping</summary>

### 1. Lesson Goals

By the end of this lesson, students should be able to:

- explain why files are used in programs
- distinguish between temporary data in memory and persistent data in files
- explain the difference between reading from a file and writing to a file
- understand basic text file processing in learning pseudocode
- read a text file line by line in Java
- write output to a text file in Java
- process file data using loops, selection, arrays, and variables
- understand basic file-related errors, such as file not found
- use `try` / `catch` or `throws` at a beginner level
- answer exam-style questions about file input, file output, and data persistence

### 2. Syllabus Mapping

| Item | Detail |
|---|---|
| Unit | B2 Programming |
| Label | SL Core / practical programming support |
| Main skill | Reading data from files and writing data to files |
| Connected topics | Variables, data types, input/output, loops, arrays, testing, debugging |
| Programming language focus | learning pseudocode + Java |
| Exam relevance | File input/output concepts, algorithm writing, tracing loops over file records |

::: tip Learning Focus
File processing allows a program to remember data after the program closes. Without files, most variable values disappear when the program ends.
:::

</details>

## Detailed explanations and worked examples

Ready to try it? [Go to independent practice](#independent-practice). If you need another explanation or a worked example, keep reading.

### 3. Key Terms

| English Term | 中文解释 | Exam-style meaning |
|---|---|---|
| File | 文件 | Data stored permanently on secondary storage |
| Text file | 文本文件 | A file containing readable characters |
| Persistent storage | 持久化存储 | Data that remains after the program ends |
| File input | 文件输入 | Reading data from a file |
| File output | 文件输出 | Writing data to a file |
| Read | 读取 | Get data from a file |
| Write | 写入 | Store data into a file |
| Append | 追加 | Add new data to the end of an existing file |
| Record | 记录 | One complete set of related data |
| Delimiter | 分隔符 | A character used to separate data values |
| CSV | 逗号分隔文件 | A text file where values are separated by commas |
| End of file | 文件结束 | The point where there is no more data to read |
| FileNotFoundException | 文件未找到异常 | Java error when a file cannot be found |
| Exception handling | 异常处理 | Code used to handle runtime problems safely |

---

### 4. Concept Explanation

<LangBlock>
<template #cn>

#### 中文讲解

程序运行时，变量中的数据通常是临时的。程序关闭后，变量里的值就会消失。

例如：

*Inside main · fragment*

```java
int score = 90;
```

这个 `score` 只在程序运行时存在。程序结束后，如果没有保存到文件或数据库，分数就没了。

**File processing（文件处理）** 允许程序把数据保存到文件里，或者从文件中读取数据。

常见操作：

```text
read from file     从文件读取
write to file      写入文件
append to file     追加到文件末尾
```

例如，一个程序可以：

1. 从 `marks.txt` 读取所有学生成绩
2. 计算平均分
3. 把结果写入 `summary.txt`

文件处理经常和 loops 一起使用，因为文件里可能有很多行数据，程序需要一行一行读取。

</template>

<template #en>

#### English Explanation

Data stored in variables is usually temporary while the program is running. When the program closes, variable values disappear.

For example:

*Inside main · fragment*

```java
int score = 90;
```

This `score` exists only while the program runs. After the program ends, the value is lost unless it is saved to a file or database.

**File processing** allows a program to save data to a file or read data from a file.

Common operations:

```text
read from file
write to file
append to file
```

For example, a program can:

1. read student marks from `marks.txt`
2. calculate the average mark
3. write the result to `summary.txt`

File processing often uses loops because a file may contain many lines of data, and the program needs to process them one by one.

</template>
</LangBlock>

---

### 5. Real-life Example

#### Example: Student Marks File

A teacher has a file called:

```text
marks.txt
```

File content:

```text
80
75
90
62
```

A program can read each line, convert it to a number, calculate the total, and output the average.

| Step | Action |
|---:|---|
| 1 | Open `marks.txt` |
| 2 | Read first line |
| 3 | Convert line to integer |
| 4 | Add mark to total |
| 5 | Repeat until no more lines |
| 6 | Calculate average |
| 7 | Output result |

::: info Scenario Link
This is more practical than typing all marks every time the program runs.
:::

---

### 6. Temporary Data vs Persistent Data

| Type | Where Stored | What Happens When Program Ends? | Example |
|---|---|---|---|
| Variable data | RAM / memory | Usually lost | `int score = 90;` |
| File data | Secondary storage | Remains saved | `marks.txt` |
| Database data | Database storage | Remains saved | student database |

#### Exam-friendly sentence

Files are useful because they allow data to be stored persistently, so the data can still be accessed after the program has ended.

---

### 7. File Input and File Output

| Operation | Meaning | Example |
|---|---|---|
| File input | Program reads data from a file | Read marks from `marks.txt` |
| File output | Program writes data to a file | Save results to `results.txt` |
| Append | Program adds data to end of file | Add a new score to existing file |

#### Important Difference

```text
reading = file → program
writing = program → file
```

---

## Exam answer pattern

Use this order when answering file processing pseudocode or explanation questions:

1. Identify the file operation: read, write, or append.
2. Identify the file name or file variable.
3. Open the file using the correct mode.
4. Read or write one record at a time if needed.
5. Process or convert the data if required.
6. Close the file.
7. Check whether the output should be displayed or saved.

---

### 8. Text Files

A text file stores characters that humans can read.

Example file:

```text
Alice,85
Ben,72
Clara,90
```

This could represent student names and marks.

Each line can be treated as a record:

| Line | Meaning |
|---|---|
| `Alice,85` | name = Alice, mark = 85 |
| `Ben,72` | name = Ben, mark = 72 |
| `Clara,90` | name = Clara, mark = 90 |

The comma is a **delimiter**, because it separates the name and mark.

---

### 9. Learning Pseudocode: Reading a File

Different resources may write file pseudocode slightly differently. The core idea is:

```text
OPENFILE "marks.txt" FOR READ

WHILE NOT EOF("marks.txt") DO
    READFILE "marks.txt", mark
    OUTPUT mark
END WHILE

CLOSEFILE "marks.txt"
```

#### Explanation

| Pseudocode | Meaning |
|---|---|
| `OPENFILE ... FOR READ` | Open the file for reading |
| `WHILE NOT EOF` | Repeat until the end of file |
| `READFILE` | Read one value or line |
| `CLOSEFILE` | Close the file when finished |

::: warning Note
Exact pseudocode style may vary, but exam answers should clearly show opening, reading, looping until end of file, and closing the file.
:::

---

### 10. Learning Pseudocode: Writing a File

```text
OPENFILE "summary.txt" FOR WRITE

WRITEFILE "summary.txt", "Average mark: 76.75"

CLOSEFILE "summary.txt"
```

#### Important Point

Writing to a file may overwrite existing content depending on the mode used.

| Mode | Meaning |
|---|---|
| READ | Read existing data |
| WRITE | Create or overwrite file |
| APPEND | Add to the end of file |

---

### 11. Java File Reading: Basic Pattern

#### Reading example

Create a new folder for these examples. Run commands from that folder so the program can find its input files. The writing examples create or replace `summary.txt` there. Keep your own data in a different folder.

#### Example File: `marks.txt`

Create `marks.txt` in your practice folder with these four lines.

```text
80
75
90
62
```

#### Java Code

<p id="run-example"><em>Complete program · ReadMarks.java</em></p>

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ReadMarks {
    public static void main(String[] args) {
        try {
            File file = new File("marks.txt");
            Scanner reader = new Scanner(file);

            while (reader.hasNextLine()) {
                String line = reader.nextLine();
                System.out.println(line);
            }

            reader.close();
        } catch (FileNotFoundException e) {
            System.out.println("File not found.");
        }
    }
}
```

---

### 12. Java File Reading Explanation

| Code | Explanation |
|---|---|
| `import java.io.File;` | Allows Java to represent a file |
| `import java.io.FileNotFoundException;` | Allows handling missing file errors |
| `Scanner reader = new Scanner(file);` | Creates a Scanner to read from the file |
| `reader.hasNextLine()` | Checks whether another line exists |
| `reader.nextLine()` | Reads the next line from the file |
| `reader.close()` | Closes the file reader |
| `catch (...)` | Runs if the file cannot be found |

Save the program as `ReadMarks.java`. Run `javac ReadMarks.java` and then `java ReadMarks`. Expect 80, 75, 90 and 62 on separate lines. If the program cannot find the file, check its name and the folder where you ran the command.

In the next examples, `try (Scanner reader = ...)` automatically closes the scanner when the block ends, including when conversion fails. This is called **try-with-resources**.

---

### 13. Reading Numbers from a File

#### Number conversion example

If the file stores numbers, each line can be converted from `String` to `int`.

#### Java Code

*Complete program · ReadNumberMarks.java*

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ReadNumberMarks {
    public static void main(String[] args) {
        int total = 0;
        int count = 0;

        File file = new File("marks.txt");
        try (Scanner reader = new Scanner(file)) {
            while (reader.hasNextLine()) {
                String line = reader.nextLine().trim();
                int mark = Integer.parseInt(line);
                total += mark;
                count++;
            }

            if (count == 0) {
                System.out.println("No marks found.");
                return;
            }
            double average = (double) total / count;
            System.out.println("Average: " + average);
        } catch (NumberFormatException e) {
            System.out.println("Each line must contain one whole number.");
        } catch (FileNotFoundException e) {
            System.out.println("File not found.");
        }
    }
}
```

#### Key Line

*Inside main · fragment*

```java
int mark = Integer.parseInt(line);
```

This converts text like `"80"` into integer `80`.

---

### 14. Trace Table: Reading Marks

File content:

```text
80
75
90
62
```

| Iteration | line | mark | total before | total after | count |
|---:|---|---:|---:|---:|---:|
| 1 | `"80"` | 80 | 0 | 80 | 1 |
| 2 | `"75"` | 75 | 80 | 155 | 2 |
| 3 | `"90"` | 90 | 155 | 245 | 3 |
| 4 | `"62"` | 62 | 245 | 307 | 4 |

Final calculation:

```text
average = 307 / 4 = 76.75
```

---

### 15. Reading CSV-style Lines

#### CSV-style record example

Here each line must have a name and a whole-number mark separated by one comma. This simple format assumes names do not contain commas or quotation marks.

File: `students.txt`

```text
Alice,85
Ben,72
Clara,90
```

#### Java Code

*Complete program · ReadStudents.java*

```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class ReadStudents {
    public static void main(String[] args) {
        File file = new File("students.txt");
        try (Scanner reader = new Scanner(file)) {
            while (reader.hasNextLine()) {
                String line = reader.nextLine();
                String[] parts = line.split(",", -1);
                if (parts.length != 2 || parts[0].trim().isEmpty()) {
                    System.out.println("Expected a name and a mark.");
                    continue;
                }
                String name = parts[0].trim();
                try {
                    int mark = Integer.parseInt(parts[1].trim());
                    System.out.println(name + " scored " + mark);
                } catch (NumberFormatException e) {
                    System.out.println("Invalid mark for " + name);
                }
            }
        } catch (FileNotFoundException e) {
            System.out.println("File not found.");
        }
    }
}
```

#### Explanation

| Code | Meaning |
|---|---|
| `line.split(",", -1)` | Splits on commas and keeps a missing final field as empty text |
| `parts[0]` | First value, the name |
| `parts[1]` | Second value, the mark as text |
| `Integer.parseInt(parts[1].trim())` | Removes surrounding spaces and converts the mark to an integer |
| `continue` | Skips the malformed record and starts the next iteration |

---

### 16. Java File Writing: Basic Pattern

#### Writing example

To write to a file, Java can use `PrintWriter`.

#### Java Code

*Complete program · WriteSummary.java*

```java
import java.io.FileNotFoundException;
import java.io.PrintWriter;

public class WriteSummary {
    public static void main(String[] args) {
        try {
            PrintWriter writer = new PrintWriter("summary.txt");

            writer.println("Average mark: 76.75");
            writer.println("Highest mark: 90");

            writer.close();

            System.out.println("File written successfully.");

        } catch (FileNotFoundException e) {
            System.out.println("Could not write file.");
        }
    }
}
```

#### Output File: `summary.txt`

```text
Average mark: 76.75
Highest mark: 90
```

::: warning Important
`PrintWriter("summary.txt")` may overwrite the existing file content.
:::

---

### 17. Appending to a File

#### Appending example

Appending means adding new content to the end of the file.

Java can use `FileWriter` with `true`.

*Complete program · AppendResult.java*

```java
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;

public class AppendResult {
    public static void main(String[] args) {
        try {
            FileWriter fileWriter = new FileWriter("log.txt", true);
            PrintWriter writer = new PrintWriter(fileWriter);

            writer.println("Program ran successfully.");

            writer.close();

        } catch (IOException e) {
            System.out.println("Could not append to file.");
        }
    }
}
```

#### Key Line

*Syntax fragment · read only*

```java
new FileWriter("log.txt", true)
```

The `true` means append mode.

---

### 18. Reading and Writing Together

#### Problem

Read the whole numbers in `marks.txt` and save their total, count and mean to `summary.txt`. Check every line before opening the output file. If the input is empty, missing or malformed, leave any existing summary alone.

*Complete program · MarksSummary.java*

```java
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.util.Scanner;

public class MarksSummary {
    public static void main(String[] args) {
        int total = 0;
        int count = 0;
        try (Scanner reader = new Scanner(new File("marks.txt"))) {
            while (reader.hasNextLine()) {
                total += Integer.parseInt(reader.nextLine().trim());
                count++;
            }
            if (reader.ioException() != null) {
                System.out.println("Could not finish reading the file.");
                return;
            }
        } catch (NumberFormatException e) {
            System.out.println("Invalid mark on line " + (count + 1));
            return;
        } catch (IOException e) {
            System.out.println("Could not open marks.txt.");
            return;
        }

        if (count == 0) {
            System.out.println("No marks found.");
            return;
        }
        double average = (double) total / count;
        try (FileWriter writer = new FileWriter("summary.txt")) {
            writer.write("Total: " + total + "\n");
            writer.write("Count: " + count + "\n");
            writer.write("Average: " + average + "\n");
        } catch (IOException e) {
            System.out.println("Could not save the summary.");
            return;
        }
        System.out.println("Summary created.");
    }
}
```

| Input to test | Expected result |
|---|---|
| The original four marks | The file contains total 307, count 4 and average 76.75. |
| An empty file | The program prints `No marks found.` and leaves the previous summary untouched. |
| Replace line 2 with `absent` | The program reports line 2 and leaves the previous summary untouched. |

---

### 19. File Errors and Defensive Checks

#### Common Problems

| Problem | Possible Cause |
|---|---|
| File not found | Wrong filename or folder |
| Number format error | File contains text when number expected |
| Empty file | Count is 0, average calculation may divide by zero |
| Wrong delimiter | Program expects comma but file uses space |
| Extra blank line | Parsing may fail |
| File overwritten | Write mode used instead of append mode |

#### Defensive Example: Avoid Divide by Zero

*Inside main · fragment*

```java
if (count > 0) {
    double average = (double) total / count;
    System.out.println("Average: " + average);
} else {
    System.out.println("No marks found.");
}
```

---

## 20. Common Mistakes

| Mistake | Why it is a problem | Better habit |
|---|---|---|
| Wrong file name | Program cannot find file | Check spelling and extension |
| Wrong folder | File is not in expected location | Keep file in project working directory |
| Forgetting to close file | Data may not be saved fully | Use `close()` |
| Reading number as String but not converting | Cannot do numeric calculation | Use `Integer.parseInt()` or `Double.parseDouble()` |
| Using write mode when append is needed | Existing content may be lost | Use append mode if needed |
| Printing not found too early | File may still have more lines | Check after loop |
| Not checking empty file | May divide by zero | Check `count > 0` |
| Wrong delimiter in `split()` | Data not separated correctly | Match delimiter to file format |
| Assuming all lines are valid | Program may crash on bad data | Validate or handle exceptions |
| Mixing file input and keyboard input confusingly | Hard to trace | Keep file-reading logic clear |

---

## 21. Guided Practice

### Practice 1: File Direction

For each case, identify whether it is file input or file output.

| Case | Input or Output? |
|---|---|
| Reading marks from `marks.txt` | ? |
| Saving report to `summary.txt` | ? |
| Loading names from a file | ? |
| Writing log messages to `log.txt` | ? |

<details>
<summary>Suggested Answer</summary>

| Case | Input or Output? |
|---|---|
| Reading marks from `marks.txt` | File input |
| Saving report to `summary.txt` | File output |
| Loading names from a file | File input |
| Writing log messages to `log.txt` | File output |

</details>

---

### Practice 2: Trace File Reading

File content:

```text
5
10
15
```

Code logic:

```text
total = 0
count = 0
for each line:
    convert line to number
    total = total + number
    count = count + 1
```

Complete the final total and count.

<details>
<summary>Suggested Answer</summary>

Trace:

| number | total | count |
|---:|---:|---:|
| 5 | 5 | 1 |
| 10 | 15 | 2 |
| 15 | 30 | 3 |

Final:

```text
total = 30
count = 3
```

</details>

---

### Practice 3: Split CSV Line

Given:

*Inside main · fragment*

```java
String line = "Alice,85";
String[] parts = line.split(",");
```

What are `parts[0]` and `parts[1]`?

<details>
<summary>Suggested Answer</summary>

```text
parts[0] = "Alice"
parts[1] = "85"
```

</details>

---

### Practice 4: Number Conversion

Why is this needed?

*Inside main · fragment*

```java
int mark = Integer.parseInt(parts[1]);
```

<details>
<summary>Suggested Answer</summary>

`parts[1]` is a String because it came from splitting a line of text. To use it in numeric calculations, it must be converted to an integer using `Integer.parseInt()`.

</details>

---

### Practice 5: Empty File Problem

A program calculates:

*Debugging exercise · fragment*

```java
double average = (double) total / count;
```

What problem occurs if the file is empty?

<details>
<summary>Suggested Answer</summary>

If the file is empty, `total` and `count` both remain 0. Casting the total to `double` makes this `0.0 / 0`, which gives `NaN` (not a number). Check `count > 0` before calculating the average.

</details>

---

## 22. Independent practice {#independent-practice}

### B2.5.1 · Keep a log of greenhouse readings {#practice-b2-5-1}

In a new practice folder, create a text file named `practice-readings.txt` with readings 18 and 20 on separate lines. Append 19 without losing the first two readings. Reopen the file, count the readings and print their mean. Show where each file is closed.

The first operation replaces the contents of this practice file each time you run the program. Use a new file name if you already have a file with that name.

<details>
<summary>Run ReadingLog.java in the practice folder</summary>

*Complete program · ReadingLog.java*

```java
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.util.Scanner;

public class ReadingLog {
    public static void main(String[] args) {
        File file = new File("practice-readings.txt");
        try {
            try (FileWriter writer = new FileWriter(file)) {
                writer.write("18\n20\n");
            }
            try (FileWriter writer = new FileWriter(file, true)) {
                writer.write("19\n");
            }
            try (Scanner reader = new Scanner(file)) {
                int total = 0;
                int count = 0;
                while (reader.hasNextLine()) {
                    total += Integer.parseInt(reader.nextLine().trim());
                    count++;
                }
                System.out.println("Count " + count);
                if (count > 0) {
                    System.out.println("Mean " + (double) total / count);
                } else {
                    System.out.println("No readings");
                }
            }
        } catch (NumberFormatException error) {
            System.out.println("Invalid reading");
        } catch (IOException error) {
            System.out.println("Check the practice folder and file access.");
        }
    }
}
```

Expect `Count 3` and `Mean 19.0`. The file should contain 18, 20 and 19, one per line. Each resource declared inside `try (...)` closes at the end of its block, even if an exception occurs. Passing `true` opens the second writer in append mode.

Try replacing `19` with `hot` in the appended text. Expect `Invalid reading`. For an empty file, keep the first writer but remove both `write` calls. Expect `Count 0` followed by `No readings`.

</details>

---

## 23. Exam-style Questions

### Question 1 [4 marks]

Explain why a program may use a file instead of only variables.

<details>
<summary>Mark Scheme Style Answer</summary>

Variables store data temporarily while the program is running. When the program ends, the values are usually lost. A file stores data persistently on secondary storage, so the data can be accessed again later. This is useful for saving results, loading existing records, or processing large amounts of data without typing it each time.

</details>

---

### Question 2 [5 marks]

Describe how a program can read all lines from a text file.

<details>
<summary>Mark Scheme Style Answer</summary>

The program opens the file for reading. It uses a loop to continue while the end of the file has not been reached or while another line exists. In each iteration, it reads one line from the file and processes it. After all lines have been read, the file should be closed.

</details>

---

### Question 3 [6 marks]

Write Java code to read all lines from a file called `names.txt` and output each line.

<details>
<summary>Mark Scheme Style Answer</summary>

*Inside main · import java.util.Scanner above the class*

```java
try {
    File file = new File("names.txt");
    Scanner reader = new Scanner(file);

    while (reader.hasNextLine()) {
        String name = reader.nextLine();
        System.out.println(name);
    }

    reader.close();
} catch (FileNotFoundException e) {
    System.out.println("File not found.");
}
```

Possible marks:

- creates File object
- creates Scanner for file
- loops while another line exists
- reads next line
- outputs line
- closes reader or handles file-not-found error

</details>

---

### Question 4 [6 marks]

A file line is:

```text
Clara,90
```

Explain how a program can extract the name and mark.

<details>
<summary>Mark Scheme Style Answer</summary>

The program can read the line as a String and use the comma as a delimiter. In Java, `split(",")` separates the line into parts. `parts[0]` contains the name `"Clara"` and `parts[1]` contains the mark as text `"90"`. The mark can then be converted to an integer using `Integer.parseInt(parts[1])` before being used in calculations.

</details>

---

### Question 5 [6 marks]

Explain two possible errors when processing a file and how they could be handled.

<details>
<summary>Mark Scheme Style Answer</summary>

One possible error is that the file cannot be found because the filename or folder is wrong. The program can handle this using exception handling and display a clear message. Another possible error is that the file contains invalid data, such as text when a number is expected. The program can validate the data or catch the conversion error before using it in calculations. An empty file could also be checked by testing whether the count is greater than 0 before calculating an average.

</details>

---

## 24. One-page Revision Summary

| Point | Summary |
|---|---|
| File | Stores data persistently |
| File input | Reading data from a file |
| File output | Writing data to a file |
| Text file | File containing readable characters |
| Record | One set of related data |
| Delimiter | Separates values in a line |
| CSV | Values separated by commas |
| `hasNextLine()` | Checks if another line exists |
| `nextLine()` | Reads the next line |
| `Integer.parseInt()` | Converts String to int |
| `PrintWriter` | Can write text to a file |
| Append | Adds to end of file |
| File not found | Common file error |
| Exam phrase | File processing allows data to be stored and retrieved after a program ends |

---

## 25. Quick Self-test

Answer from memory, then check your reasoning.

1. What does `hasNextLine()` check?
2. Why might `Integer.parseInt()` be needed?
3. What is the difference between write and append?
4. What should a program do if a file is not found?

<details>
<summary>Check your answers</summary>

1. It checks whether another line is available without consuming it.
2. A line of text must be converted before using it as an integer in a calculation.
3. Opening in write mode can replace existing content. Append adds to the end.
4. Explain which file could not be opened and stop or recover without overwriting saved work.

</details>
