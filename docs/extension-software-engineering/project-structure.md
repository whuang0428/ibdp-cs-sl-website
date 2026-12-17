# Project Structure

::: tip Extension / enrichment content
This page helps you go beyond the SL core syllabus. It is not a required SL core topic unless your teacher tells you to study it. Use it after you are confident with the required SL topics or when it supports your IA-style project work.
:::

## Learning Goals

By the end of this page, you should be able to:

- explain why project structure matters
- describe the purpose of common project files
- avoid putting all code into one large file
- choose clear file names for a small programming project
- plan a simple folder structure before writing code

## Key Idea

A project should be organised so each file has a clear purpose.

When a project is small, one file may seem easy. As the project grows, a single large file becomes harder to read, test, debug, and improve.

Good structure helps you:

- find code quickly
- understand what each part of the program does
- test smaller parts of the project
- avoid repeating the same logic
- make changes without breaking everything else

## Bad Structure Example

For the [equipment project](../b3-oop/equipment-project), one file can be enough. A library with hundreds of titles, loans and borrowers needs a clearer division of work. Imagine putting every responsibility in this file.

```text
project/
└── Main.java
```

In this structure, one giant file may contain:

- input and output
- data storage
- validation
- calculations
- classes or records
- menu logic
- file saving and loading

This becomes difficult because:

- the file is long and tiring to read
- bugs are harder to find
- testing one part of the program is harder
- similar code may be copied in many places
- changing one feature may accidentally break another feature

## Better Java-Style Structure

A small Java project can be split into files like this:

```text
src/
├── Main.java
├── Student.java
├── Result.java
├── RecordManager.java
└── FileHandler.java
```

Possible responsibilities:

- `Main.java` starts the program
- `Student.java` stores details about one student
- `Result.java` stores one record or result
- `RecordManager.java` manages a collection of records
- `FileHandler.java` saves and loads data

## Common File Responsibilities

| File Type | Main Responsibility |
|---|---|
| Main file | Starts the program and connects the main parts together |
| Model or class files | Define important objects, such as `Student`, `Book`, or `Task` |
| Storage or file handling | Save data, load data, and work with files |
| Validation | Check that input is allowed before using it |
| User interface | Show menus, ask for input, and display results |
| README | Explain the project, setup, features, and important notes |

Some small projects may combine a few responsibilities. That is fine at the start, but each file should still have a clear purpose.

## Before and After

| Before | After |
|---|---|
| One huge file contains everything | Several smaller files each have a clear job |
| File names are vague | File names describe purpose |
| Validation is repeated in many places | Validation is kept in one clear place |
| Saving and loading are mixed into menu code | File handling is separated from the menu |
| Testing one feature is difficult | Smaller functions and files are easier to test |
| Future changes feel risky | Changes are easier to make carefully |

## Project Structure for a Library Borrowing System

A simple Library Borrowing System might use this structure:

```text
library-project/
├── Main.java
├── Book.java
├── Library.java
├── FileHandler.java
├── InputValidator.java
└── README.md
```

Possible responsibilities:

| File | Responsibility |
|---|---|
| `Main.java` | Shows the menu and starts the program |
| `Book.java` | Defines what information a book should store |
| `Library.java` | Handles borrowing, returning, searching, and listing books |
| `FileHandler.java` | Saves and loads book data |
| `InputValidator.java` | Checks book IDs, empty titles, and menu choices |
| `README.md` | Explains how to run and use the system |

## Common Mistakes

- Putting everything in one file
- Using unclear file names such as `Stuff.java` or `Things.java`
- Duplicating the same logic in different files
- Mixing interface, storage, and program logic too much
- Creating too many files before the project needs them
- Moving code into files without knowing each file's purpose

## Quick Practice Questions

### 1. Why can one giant `Main.java` become a problem?

<details>
<summary>Answer</summary>

It can become hard to read, test, debug, and maintain because many different responsibilities are mixed together in one long file.

</details>

### 2. What should a main file usually do?

<details>
<summary>Answer</summary>

A main file usually starts the program and connects the main parts together. It should not contain every detail of the whole project.

</details>

### 3. Why is `FileHandler.java` a clearer file name than `Stuff.java`?

<details>
<summary>Answer</summary>

`FileHandler.java` tells you that the file is probably used for saving and loading data. `Stuff.java` does not explain its purpose.

</details>

### 4. What is one reason to keep validation code in a clear place?

<details>
<summary>Answer</summary>

It avoids repeating the same checks in many places and makes it easier to update input rules later.

</details>

## Small Task

A student is building a messy study task tracker. The current plan is to put the menu, task list, due date checks, file saving, and input validation all inside one large `Main.java` file.

Propose a better file structure.

Include:

- the file names
- the purpose of each file
- which file should start the program
- which file should save and load study tasks

<details><summary>One possible design</summary>

`Main.java` starts the menu, `Task.java` holds one task, `TaskList.java` manages tasks and checks due dates, and `TaskFile.java` saves and loads records. Test the date checks without opening a file. A storage format change should affect only the file-handling code.

</details>
