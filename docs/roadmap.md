# Course roadmap

New to programming? Start with [your first Java program](./b2-programming/java-start). Follow the page links in order, or return here and pick up at the first task you cannot yet do alone. This is a suggested learning order. The [course overview](./course-overview/) shows the IB topic groups and recommended hours.

## Learn to program

For each coding checkpoint, close the example and start with a blank file. Predict a result, run the program and compare. If the result differs, find the first wrong value and retest after your fix. Use the [checkpoint tests](#checkpoint-tests) below to check your own work.

| Stage | Study in order | Check your progress |
|---|---|---|
| 0 | [Java setup](./b2-programming/java-start) | Compile, run, edit and repair a program. |
| 1 | [B1](./b1-computational-thinking/) · [Specify](./b1-computational-thinking/problem-specification), decompose, abstract, recognise patterns and [trace](./b1-computational-thinking/trace-tables) | Specify when a loan becomes overdue. Trace the case where it is due today. |
| 2 | [B2 basics](./b2-programming/programming-basics) → [variables](./b2-programming/variables) → [types](./b2-programming/data-types) | Calculate the total cost of three items priced at 250 cents each. Expect 750 cents. |
| 3 | [Input and output](./b2-programming/input-output) | Read two marks. For 60 and 71 the average must be 65.5. |
| 4 | [Selection](./b2-programming/selection) | Classify 49 as a fail and 50 as a pass. Reject marks outside 0–100. |
| 5 | [Loops](./b2-programming/loops) | Count marks in the range 0–100. Stop at −1 and skip other invalid numbers. |
| 6 | [Strings and methods](./b2-programming/strings-functions) | Check for an uppercase S followed by exactly three digits. |
| 7 | [Arrays](./b2-programming/arrays) → [2D arrays](./b2-programming/two-dimensional-arrays) → [dynamic lists](./b2-programming/dynamic-lists) | Store the average of each row in a list and find the highest average. |
| 8 | [Stacks and queues](./b2-programming/stacks-queues) → [efficiency](./b2-programming/algorithm-efficiency) → [search](./b2-programming/searching) → [sort](./b2-programming/sorting) | Keep a waiting list in arrival order. Sort a copy of the IDs and use binary search to find a missing ID. |
| 9 | [Debugging](./b2-programming/testing-debugging) → [exceptions](./b2-programming/exception-handling) → [files](./b2-programming/file-processing) | Read one mark per line. Skip invalid lines, save the average or “No marks” and reopen the output file. |
| 10 | [B3 OOP](./b3-oop/) → [UML](./b3-oop/uml-class-diagrams) | Draw and implement a class with a private mark. Reject updates outside 0–100. |
| 11 | [Equipment loan project](./b3-oop/equipment-project) | Reject a second loan, process a return and preserve the correct state after restart. |
| 12 | [Paper 2 skills](./exam-practice/paper-2-theme-b-skills) → [set 1](./exam-practice/paper-2-integrated-practice) → [set 2](./exam-practice/paper-2-timed-practice) | Write and trace Java on paper. Complete each 50-mark set in 75 minutes. |

Use pseudocode to plan an algorithm if it helps. For the Java route, practise writing the actual Java requested by programming questions.

## Checkpoint tests

<details><summary>Stages 0–4 · First runs and decisions</summary>

- **0** Change both the quantity and price in [the ticket task](./b2-programming/java-start#independent-practice). Four tickets at 6 dollars should cost 24 dollars.
- **1** An unreturned item is overdue when today is later than its due date. An item due today passes this check without a penalty. Repeat with yesterday's date.
- **2–3** Double the quantity to six and expect 1,500 cents. For the two marks, a result of 65 suggests integer division. Try dividing the sum by `2.0`.
- **4** Check −1, 0, 49, 50, 100 and 101. Expect invalid, fail, fail, pass, pass and invalid. Test the range before deciding pass or fail.

</details>

<details><summary>Stages 5–8 · Repetition, text and collections</summary>

- **5** Enter `0 101 100 -1 75`. Count two marks. Entering only `-1` gives zero. If 75 is counted, trace the stop condition.
- **6** Accept `S219` and `S007`. Reject `S21`, `S2A9` and `s219`. If a short input crashes your program, [check the length first](./b2-programming/strings-functions#check-a-code-before-reading-its-characters).
- **7** Use rows `[60, 71]` and `[80, 90, 85]`. Expect averages 65.5 and 85.0. The maximum average is 85.0. Reset the total for each row and use that row's length.
- **8** Add IDs 31, 12 and 20 in order. The queue serves 31 first. A stack would remove 20 first. Binary search for 18 in the sorted copy `[12, 20, 31]` checks 20, then 12, then stops with no match. The queue must still start with 31.

</details>

<details><summary>Stages 9–11 · Files, objects and a complete program</summary>

- **9** Put `60`, `oops`, `101` and `71` on separate lines in a practice file. Reopen the output and expect 65.5. Try an empty input file and expect “No marks”. Keep the input and output filenames separate.
- **10** Construct two objects with marks 50 and 80. Set the first to 100, then attempt 101. Its mark should stay at 100. The other mark should still be 80.
- **11** Follow [the three project runs](./b3-oop/equipment-project#try-these-runs-before-opening-the-solution). Check the saved file after each run and explain why a second loan fails.

</details>

## Connect the concepts

Work through these topics alongside programming. For example, compare a file of loan records with a relational database once you can save a file.

| Topic | Finish when you can… |
|---|---|
| [A3 Databases](./a3-databases/) | Model loans, normalize tables to 3NF and write a two-table SQL query. |
| [A1 Computer fundamentals](./a1-computer-fundamentals/) | Trace an instruction, convert data, draw a circuit and explain scheduling and cloud services. |
| [A2 Networks](./a2-networks/) | Choose devices, trace a packet and evaluate firewall and encryption decisions. |
| [A4 Machine learning](./a4-machine-learning/) | Choose a learning approach and hardware, and assess an ethical risk for a user. |

## Throughout the course

- Revisit one weak skill using the [checklist](./course-overview/syllabus-checklist). Try the linked question before opening its answer. Record the mistake and try a different input tomorrow.
- Begin [case study research](./exam-practice/case-study-answering-skills) when you receive your session's material. Use the [mock bank](./exam-practice/mini-mock-exam-bank) to practise Paper 1.
- Start your [individual IA](./ia-support/) on your school's schedule. Collect evidence as you build. Take part in the separate collaborative sciences project with your group.
