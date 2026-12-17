---
outline: [2, 2]
---

# Mini Mock Exam Bank

## Page map

- [Page purpose](#_1-page-purpose)
- [How to use this bank](#_2-how-to-use-this-bank)
- [Answer formula](#_3-common-exam-answer-formula)
- [Mini mock index](#_4-mini-mock-index)

---

## 1. Page Purpose

This page provides original topic checks and one full-length SL Paper 1 practice. Topic checks are not replicas of the paper structure. Use [Mock 10](#paper-1-timed-1) for your first timed attempt and [RiverSound](./paper-1-timed-practice) for your second. For Java, take the [Paper 2 integrated set](./paper-2-integrated-practice) followed by [Paper 2 timed practice 2](./paper-2-timed-practice).

The purpose is to help students practise:

```text
reading exam questions carefully
answering command terms correctly
using mark scheme keywords
linking answers to scenarios
managing time
combining topics across the syllabus
self-marking and improving answers
```

Each mini mock is shorter than a full paper, so it can be used for:

```text
weekly revision
end-of-topic review
10-20 minute class quizzes
independent practice
pre-exam warm-up
targeted intervention
mock exam preparation
```

---

## 2. How to Use This Bank

Recommended method:

```text
1. Choose one mini mock.
2. Set a timer.
3. Complete the questions without checking answers.
4. Mark using the hidden mark scheme.
5. Highlight missing keywords.
6. Rewrite weak answers.
7. Record the topics that need revision.
```

### Timing Guide

| Mini Mock Size | Suggested Time |
|---:|---:|
| 10 marks | 12-15 minutes |
| 20 marks | 25-30 minutes |
| 30 marks | 40-45 minutes |
| 50 marks | 75 minutes |

### Self-marking Rule

Do not only check whether the final answer is similar.  
Check whether your answer includes:

```text
correct technical term
clear explanation
separate points
scenario link
enough detail for the marks
```

---

## 3. Common Exam Answer Formula

Use this formula for many written answers:

```text
Point → Expansion → Scenario Link
```

### Example

Question:

```text
Explain one benefit of using a VPN for remote workers. [3]
```

Strong answer:

```text
A VPN creates an encrypted tunnel between the remote worker's device and the organization network. This reduces the risk of data being read if it is intercepted over the internet. This is useful because remote workers may access internal systems from home.
```

---

## 4. Mini Mock Index

| Mock | Focus | Marks |
|---:|---|---:|
| 1 | B1 Computational Thinking | 20 |
| 2 | B2 Programming | 20 |
| 3 | B3 Object-Oriented Programming | 20 |
| 4 | A1 Computer Fundamentals | 20 |
| 5 | A2 Networks | 20 |
| 6 | A3 Databases | 20 |
| 7 | A4 Machine Learning | 20 |
| 8 | Mixed Paper 1 Short Answer | 30 |
| 9 | Scenario-Based Security and Ethics | 30 |
| 10 | Full SL Paper 1 Style Mini Mock | 50 |

---

## 5. Mini Mock 1: B1 Computational Thinking

**Total: 20 marks**  
Suggested time: 25 minutes.

### Question 1 [2 marks]

A booking task includes checking identity, reserving a seat and sending a receipt. Explain how this illustrates decomposition.

<details><summary>Suggested answer and marking points</summary>

The overall booking problem is split into component tasks [1], each of which can be developed or checked separately before integration [1].

</details>

---

### Question 2 [3 marks]

A quiz app asks questions, checks answers, updates the score, and displays the final result.

Identify three suitable sub-problems.

<details>
<summary>Mark Scheme Style Answer</summary>

Possible sub-problems:

```text
load questions
display each question
get user answer
check answer
update score
display final result
```

Award marks for clear quiz-related sub-problems.

</details>

---

### Question 3 [3 marks]

A route planner separates route calculation from display and stores road distances but ignores building colours. Identify the two computational-thinking ideas and connect each to this example.

<details><summary>Suggested answer and marking points</summary>

Separating calculation and display is decomposition [1]. Keeping relevant distances and ignoring irrelevant colours is abstraction [1]. The first manages component problems; the second limits the information represented [1].

</details>

---

### Question 4 [4 marks]

Describe an algorithm that reads a numeric mark and displays Pass for a mark of at least 50, otherwise Fail. Use clear steps.

<details><summary>Suggested answer and marking points</summary>

Read the mark [1]; test whether it is at least 50 [1]; display Pass on the true path [1] and Fail on the other path [1].

</details>

---

### Question 5 [5 marks]

Trace this sequence with inputs 3, 4 and 5: initialize total to zero; repeat three times, reading a number and adding it to total; then output total. Record the initial total, each updated total and the final output.

<details><summary>Suggested answer and marking points</summary>

Initial total: 0 [1]. Updated totals: 3, 7, 12 [one mark each]. Final output: 12 [1].

</details>

---

### Question 6 [3 marks]

This Java fragment should print 1 through 5. Identify and correct the error, and state the currently missing output.

*Debugging exercise · fragment*

```java
int count = 1;
while (count < 5) {
    System.out.println(count);
    count++;
}
```

<details><summary>Suggested answer and marking points</summary>

The loop condition excludes 5 [1]. Change it to `count <= 5` [1]. The missing output is 5 [1].

</details>

---

## 6. Mini Mock 2: B2 Programming

**Total: 20 marks**  
Suggested time: 25 minutes.

### Question 1 [2 marks]

A program sets `int available = 12;` and later executes `available = available - 1;`. Explain the role of `available` and state its new value.

<details><summary>Suggested answer and marking points</summary>

It is a named variable storing the current integer value [1]; after the update its value is 11 [1].

</details>

---

### Question 2 [3 marks]

Choose an appropriate Java type for each value: `"Yuki"`, `17`, `12.75`.

<details><summary>Suggested answer and marking points</summary>

String, int, double respectively [one mark each].

</details>

---

### Question 3 [4 marks]

Explain the difference between validation and verification.

<details>
<summary>Mark Scheme Style Answer</summary>

Validation checks whether input data is sensible, reasonable, or allowed before it is processed, such as checking that a mark is between 0 and 100. Verification checks whether data has been entered or copied correctly, such as double entry or visual checking.

</details>

---

### Question 4 [5 marks]

Write Java code to read five numeric prices and output their total. Assume all inputs are valid numbers.

<details><summary>Suggested answer and marking points</summary>

*Inside main · fragment*

```java
java.util.Scanner input = new java.util.Scanner(System.in);
double total = 0;
for (int count = 0; count < 5; count++) {
    double price = input.nextDouble();
    total += price;
}
System.out.println(total);
```

Award one mark each for initializing a numeric total, exactly five iterations, numeric input, accumulation and output after the loop.

</details>

---

### Question 5 [6 marks]

Write Java code to count values at least 50 in `scores`, then output the count. Explain why the counter must not increase for every iteration.

<details><summary>Suggested answer and marking points</summary>

*Inside main · fragment*

```java
int passCount = 0;
for (int score : scores) {
    if (score >= 50) passCount++;
}
System.out.println(passCount);
```

Initialization, traversal, correct comparison, conditional increment and output [5]. Incrementing every time counts all values rather than only qualifying values [1].

</details>

---

## 7. Mini Mock 3: B3 Object-Oriented Programming

**Total: 20 marks**  
Suggested time: 25 minutes.

### Question 1 [2 marks]

A class `Parcel` declares fields for destination and weight and methods for updating them. Explain what this class defines.

<details><summary>Suggested answer and marking points</summary>

It defines the structure/state [1] and available behaviour [1] of Parcel objects. It is not one particular parcel record.

</details>

---

### Question 2 [2 marks]

The program executes `Parcel first = new Parcel();`. Explain what `new Parcel()` creates and what `first` holds.

<details><summary>Suggested answer and marking points</summary>

It creates an instance of Parcel [1]; first holds a reference to that object [1].

</details>

---

### Question 3 [4 marks]

A Thermometer object stores `temperature` and provides `readTemperature()`. Distinguish the roles of these two members and identify which represents state.

<details><summary>Suggested answer and marking points</summary>

temperature is an attribute holding a value [1] and represents state [1]. readTemperature() is a method providing behaviour [1], such as returning the stored reading without exposing its representation [1].

</details>

---

### Question 4 [4 marks]

A class `Book` has attributes `title`, `author`, `ISBN`, and `available`.

Suggest two suitable methods and explain what each does.

<details>
<summary>Mark Scheme Style Answer</summary>

Possible methods:

```text
borrow(): changes available to false
returnBook(): changes available to true
displayDetails(): outputs the book information
isAvailable(): returns whether the book can be borrowed
```

Award marks for suitable methods and explanations.

</details>

---

### Question 5 [4 marks]

Explain why encapsulation is useful.

<details>
<summary>Mark Scheme Style Answer</summary>

Encapsulation restricts direct access to an object's internal data. This protects data integrity because attributes can only be changed through methods that apply validation or controlled rules.

</details>

---

### Question 6 [4 marks]

Represent this class as a simple UML class diagram in text form.

```text
Class: Player
Attributes: name, health, score
Methods: takeDamage(amount), addScore(points), displayStatus()
```

<details>
<summary>Mark Scheme Style Answer</summary>

```text
Player
-------------------------
name
health
score
-------------------------
takeDamage(amount)
addScore(points)
displayStatus()
```

</details>

---

## 8. Mini Mock 4: A1 Computer Fundamentals

**Total: 20 marks**  
Suggested time: 25 minutes.

### Question 1 [2 marks]

A CPU must add two integers and coordinate a memory read. Name the unit primarily responsible for each task.

<details><summary>Suggested answer and marking points</summary>

ALU for the arithmetic [1]; control unit for coordinating the read [1].

</details>

---

### Question 2 [3 marks]

During an ordinary instruction fetch, explain what PC supplies and how execution can continue with the following instruction.

<details><summary>Suggested answer and marking points</summary>

PC holds the next instruction address [1], which is used for the fetch [1]. It is advanced for the subsequent instruction; a branch may later replace it [1].

</details>

---

### Question 3 [3 marks]

Convert hexadecimal `AC` to binary.

<details>
<summary>Mark Scheme Style Answer</summary>

```text
A = 1010
C = 1100
```

Answer:

```text
10101100
```

</details>

---

### Question 4 [4 marks]

Construct the truth table for `(NOT A) AND B`, including a column for NOT A.

<details><summary>Suggested answer and marking points</summary>

Rows `(A,B,NOT A,output)` are `(0,0,1,0)`, `(0,1,1,1)`, `(1,0,0,0)`, `(1,1,0,0)` [one mark per correct row].

</details>

---

### Question 5 [4 marks]

Distinguish between RAM and secondary storage.

<details>
<summary>Mark Scheme Style Answer</summary>

RAM is volatile primary memory used to store data and instructions currently in use. Secondary storage is non-volatile and used for long-term storage of files and programs. RAM is generally faster but loses data when power is off, while secondary storage retains data.

</details>

---

### Question 6 [4 marks]

A student opens a file while a print job is running. Explain one file-management function and one device-management function involved.

<details><summary>Suggested answer and marking points</summary>

The OS locates/opens the file and manages access permissions or its stored organization [2 for role and relevant detail]. It coordinates printer I/O through the device interface/driver, allowing the application to use a common service [2].

</details>

---

## 9. Mini Mock 5: A2 Networks

**Total: 20 marks**  
Suggested time: 25 minutes.

### Question 1 [2 marks]

A set of computers shares resources inside one school building. Identify the network type and one characteristic that supports your answer.

<details><summary>Suggested answer and marking points</summary>

LAN [1]; it serves a limited local site under local management [1]. Wireless connections do not make it a WAN.

</details>

---

### Question 2 [3 marks]

Distinguish between a router and a switch.

<details>
<summary>Mark Scheme Style Answer</summary>

A router forwards packets between different networks using IP addresses. A switch connects devices within a LAN and forwards frames to the correct device using MAC addresses.

</details>

---

### Question 3 [4 marks]

A message is divided into three packets that arrive in the order 2, 1, 3. Explain how packet switching supports its delivery and reconstruction.

<details><summary>Suggested answer and marking points</summary>

Data is divided into packets [1] with addressing/control information [1]. Routers forward packets across shared links [1]; ordering information allows the receiver to reconstruct the original sequence [1].

</details>

---

### Question 4 [3 marks]

A browser knows a website domain but needs its network address. Name the service used and describe its input and result.

<details><summary>Suggested answer and marking points</summary>

DNS [1] receives the domain-name lookup [1] and returns an appropriate address record/result, if resolution succeeds [1].

</details>

---

### Question 5 [4 marks]

A captured network message contains ciphertext instead of readable pupil names. Explain what encryption has changed and what authorized recovery requires.

<details><summary>Suggested answer and marking points</summary>

The plaintext has been transformed using an encryption algorithm and key [2]. Authorized recovery uses the appropriate decryption process and key [2]. Capturing the ciphertext does not by itself reveal the names.

</details>

---

### Question 6 [4 marks]

A technician must reach a school-only service from home. Explain how an authenticated VPN connection can support this task.

<details><summary>Suggested answer and marking points</summary>

It establishes a protected tunnel to the school network [1], encrypts traffic across the intervening network [1], authenticates the connecting user/device as required [1] and allows permitted internal-service access according to policy [1].

</details>

---

## 10. Mini Mock 6: A3 Databases

**Total: 20 marks**  
Suggested time: 25 minutes.

### Question 1 [2 marks]

The Student table gives each row a unique, non-null StudentID. Identify the key role and explain why duplicate IDs must be rejected.

<details><summary>Suggested answer and marking points</summary>

StudentID is the primary key [1]; duplicates would prevent it from uniquely identifying a student record [1].

</details>

---

### Question 2 [3 marks]

In `Member(MemberID, Name, YearGroup)`, explain the difference between one complete stored member and the YearGroup column.

<details><summary>Suggested answer and marking points</summary>

The complete member is a record/row [1]. YearGroup is a field/column representing one attribute [1], with a value for each applicable record [1].

</details>

---

### Question 3 [4 marks]

A database contains:

```text
STUDENT(StudentID, Name)
ENROLMENT(StudentID, CourseID)
COURSE(CourseID, CourseName)
```

Identify the foreign keys.

<details>
<summary>Mark Scheme Style Answer</summary>

```text
ENROLMENT.StudentID references STUDENT.StudentID
ENROLMENT.CourseID references COURSE.CourseID
```

</details>

---

### Question 4 [4 marks]

A shop repeats each supplier telephone number in every product row. Explain how normalization could address an update problem here.

<details><summary>Suggested answer and marking points</summary>

Store supplier details once in a Supplier table [1] and link products using SupplierID [1]. A telephone change then updates one supplier record [1], reducing inconsistent copies [1].

</details>

---

### Question 5 [4 marks]

Write an SQL query to list names of students in class `10A`.

Assume:

```text
STUDENT(StudentID, Name, Class)
```

<details>
<summary>Mark Scheme Style Answer</summary>

```sql
SELECT Name
FROM STUDENT
WHERE Class = '10A';
```

</details>

---

### Question 6 [3 marks]

Explain how a foreign key helps protect the link between a booking and its customer.

<details>
<summary>Mark Scheme Style Answer</summary>

Store CustomerID in Booking [1] and reference the primary key of Customer [1]. An enforced foreign key rejects a booking with an unknown customer ID, preventing an orphan booking [1].

</details>

---

## 11. Mini Mock 7: A4 Machine Learning

**Total: 20 marks**  
Suggested time: 25 minutes.

### Question 1 [2 marks]

A system learns to recognize bird images from example data rather than receiving a rule for every visual pattern. Identify the approach and explain the distinguishing feature.

<details><summary>Suggested answer and marking points</summary>

Machine learning [1]: its model learns patterns from examples instead of requiring an explicit rule for every case [1].

</details>

---

### Question 2 [3 marks]

Distinguish between a feature and a label.

<details>
<summary>Mark Scheme Style Answer</summary>

A feature is an input variable used by a model to make a prediction. A label is the known correct output or target value used in supervised learning.

</details>

---

### Question 3 [3 marks]

A model predicts whether an email is spam.

Identify two possible features and the label.

<details>
<summary>Mark Scheme Style Answer</summary>

Possible features:

```text
sender address
number of links
suspicious words
attachments
message length
```

Label:

```text
spam / not spam
```

</details>

---

### Question 4 [3 marks]

One model assigns a fruit variety; another predicts a harvest weight. Name the output type of each and explain the distinction.

<details><summary>Suggested answer and marking points</summary>

The first is classification [1]; the second is regression [1]. A variety is a category, while weight is a numeric quantity [1].

</details>

---

### Question 5 [4 marks]

A battery-powered camera with unreliable internet must identify animals immediately. Explain two reasons to consider inference on an edge device.

<details><summary>Suggested answer and marking points</summary>

Local processing can give a response without waiting for an unreliable remote connection [2: mechanism and consequence]. Sending only selected results reduces transmission and associated energy/data use [2]. The model must still fit the device and meet the accuracy need.

</details>

---

### Question 6 [5 marks]

A museum proposes AR glasses that identify objects and record everything visitors see. Discuss a benefit, a privacy concern and a condition for an acceptable deployment.

<details><summary>Suggested answer and marking points</summary>

Identification can make exhibits easier to understand [1]. Continuous capture can include bystanders or sensitive behaviour [1], creating exposure beyond the wearer’s intended use [1]. Minimize/limit capture and explain retention and access [1]; justify deployment only if the learning benefit and safeguards fit the affected people [1].

</details>

---

## 12. Mini Mock 8: Mixed Paper 1 Short Answer

**Total: 30 marks**  
Suggested time: 40 minutes.

### Question 1 [2 marks]

State two examples of secondary storage.

<details>
<summary>Mark Scheme Style Answer</summary>

Possible answers:

```text
HDD
SSD
USB flash drive
optical disc
memory card
magnetic tape
```

</details>

---

### Question 2 [3 marks]

Describe the role of the ALU.

<details>
<summary>Mark Scheme Style Answer</summary>

The ALU performs arithmetic operations, such as addition and subtraction, and logical operations, such as comparisons. It may store intermediate results in the accumulator.

</details>

---

### Question 3 [3 marks]

Convert binary `11001010` to hexadecimal.

<details>
<summary>Mark Scheme Style Answer</summary>

```text
1100 = C
1010 = A
```

Answer:

```text
CA
```

</details>

---

### Question 4 [4 marks]

A firewall allows access to a public catalogue but blocks attempts to reach staff records. Explain how its rules contribute to this policy and give one limitation.

<details><summary>Suggested answer and marking points</summary>

It inspects relevant traffic information [1] and permits or denies connections according to configured rules [1]. This limits unauthorized routes to staff services [1]. It cannot guarantee that an allowed application is free of malicious content or that a permitted user behaves safely [1].

</details>

---

### Question 5 [4 marks]

Write an SQL query to list product names with price greater than 100.

Assume:

```text
PRODUCT(ProductID, ProductName, Price)
```

<details>
<summary>Mark Scheme Style Answer</summary>

```sql
SELECT ProductName
FROM PRODUCT
WHERE Price > 100;
```

</details>

---

### Question 6 [4 marks]

A retailer has labelled fraud examples and a separate unlabelled customer dataset. Explain which learning approach suits fraud classification and which can discover customer groups.

<details><summary>Suggested answer and marking points</summary>

Supervised learning uses the labelled fraud examples [1] to learn a mapping to the known category [1]. Unsupervised learning can group similar unlabelled customers [1] without provided target categories [1].

</details>

---

### Question 7 [5 marks]

A campus has several room-level switched stars and redundant connections between its core switches. Identify the overall topology and explain two design trade-offs.

<details><summary>Suggested answer and marking points</summary>

Hybrid topology [1]. Room stars are straightforward to extend, but a room switch is a failure point for its connected devices [2]. Redundant core paths improve resilience, but add equipment and management cost [2].

</details>

---

### Question 8 [5 marks]

Explain two privacy controls for a database storing student records.

<details>
<summary>Mark Scheme Style Answer</summary>

Access control should restrict student records to authorized staff only, reducing the risk of unauthorized viewing or editing. Encryption can protect stored or transmitted data so that if it is accessed or intercepted, it cannot be understood without the key. Other valid answers include audit logs, data minimization, retention limits, and backups.

</details>

---

## 13. Mini Mock 9: Scenario-Based Security and Ethics

::: info Mixed-level enrichment
This set applies SL cloud and ML ethics concepts with additional security controls such as mobile device management. Those control catalogues extend beyond the SL firewall/encryption requirements. Use Mock 10 for a complete SL Paper 1 practice attempt.
:::

**Total: 30 marks**  
Suggested time: 40 minutes.

### Scenario

A hospital allows doctors and nurses to access patient records from tablets. Some staff use hospital-owned devices, while others use their own personal devices. The hospital is considering cloud storage and machine learning tools to support diagnosis.

---

### Question 1 [4 marks]

Explain two security risks of allowing personal devices to access hospital systems.

<details>
<summary>Mark Scheme Style Answer</summary>

Personal devices may not be updated or protected with the same security controls as hospital-owned devices, increasing malware or vulnerability risk. They may also be lost or stolen, which could expose patient records if the device is not encrypted or protected by strong authentication.

</details>

---

### Question 2 [4 marks]

Explain two controls that could reduce unauthorized access.

<details>
<summary>Mark Scheme Style Answer</summary>

Multi-factor authentication can require staff to provide a password and a second verification method, reducing the risk of access from stolen passwords. Mobile device management can enforce encryption, screen locks, updates, and remote wipe on devices accessing hospital data. Other valid answers include access control, VPN, firewalls, least privilege, and monitoring.

</details>

---

### Question 3 [4 marks]

Explain one benefit and one risk of using cloud storage for patient records.

<details>
<summary>Mark Scheme Style Answer</summary>

One benefit is accessibility because authorized staff can access patient records from different hospital locations or devices. One risk is privacy and security because sensitive patient data is stored by a third-party provider and could be exposed if access controls, encryption, or provider security are weak.

</details>

---

### Question 4 [5 marks]

The hospital uses an ML model to identify possible disease from scans.

Identify two possible features, the likely output, and whether this is classification or regression.

<details>
<summary>Mark Scheme Style Answer</summary>

Possible features:

```text
image pixels
shapes or patterns in scan
size/location of abnormal area
texture/contrast features
patient age if included
```

Likely output:

```text
disease / no disease
or disease category
```

Task type:

```text
classification
```

because the output is a category.

</details>

---

### Question 5 [5 marks]

Explain why human oversight is important for the hospital's ML diagnosis tool.

<details>
<summary>Mark Scheme Style Answer</summary>

Human oversight is important because the ML model may make incorrect predictions, including false negatives that miss disease or false positives that cause unnecessary concern. Doctors can consider patient context and medical knowledge that the model may not include. This reduces harm and ensures the ML system supports rather than replaces clinical judgement.

</details>

---

### Question 6 [8 marks]

Evaluate whether the hospital should use personal devices for accessing patient records.

<details>
<summary>Mark Scheme Style Answer</summary>

Using personal devices can improve flexibility because staff may access patient records when moving between wards or working remotely. It may also reduce hardware costs because the hospital does not need to provide every device.

However, personal devices create security and privacy risks. Devices may be lost, stolen, infected with malware, or not updated. This is serious because patient records are sensitive and unauthorized access could harm patients and breach legal requirements.

The hospital would need strong controls such as multi-factor authentication, mobile device management, encryption, VPN access, least privilege, and remote wipe. Staff training and clear BYOD policies would also be needed.

Overall, personal devices may be acceptable only if strict security controls are enforced. Without those controls, the privacy risk to patient records would be too high.

</details>

---

<a id="paper-1-timed-1"></a>

## 14. Mini Mock 10: Full SL Paper 1 Style Mini Mock

**Total: 50 marks**  
Suggested time: 75 minutes. Section A includes extended responses for 38 marks in total. Section B has three short responses worth 12 marks in total. Answer all questions before checking the answers. This is original practice, not an official IB paper. Use your actual examination-session case study for official preparation.

### Practice case study to read before the timed attempt

Harbour Wildlife Centre uses remote cameras to identify animals near a visitor trail. Camera connections sometimes fail. The centre wants rapid alerts, stores visitor bookings in a relational database and is considering an AR guide. Some camera images may contain visitors or staff.

Research prompts: How could local and remote processing support reliable wildlife monitoring? How should the centre balance useful data collection with the privacy of people on the trail? Prepare short notes before attempting the questions, then put the notes away for the timed practice.

### Section A — 38 marks

### Question 1 [6 marks]

During instruction processing, distinguish the values held by PC and MAR **[2]**. Explain a cache hit **[2]**. Explain one reason round robin can improve responsiveness compared with FCFS when interactive tasks arrive behind long-running work **[2]**.

<details><summary>Suggested marking points</summary>

PC holds the next instruction address [1]; MAR holds the address of the memory location currently being accessed [1]. A cache hit finds the requested item in the cache being checked [1], avoiding a slower access at another level for that request [1]. Round robin gives ready processes repeated time slices [1], so a short interactive task need not wait for an earlier long process to finish [1].

</details>

### Question 2 [8 marks]

Convert hexadecimal `6E` to eight-bit binary and decimal, showing working **[3]**. Give the four outputs of `A XNOR B` for inputs `00, 01, 10, 11` **[2]**. A three-input function is 1 for `000, 001, 100, 101` only. Construct its Karnaugh map and simplify the output **[3]**.

<details><summary>Suggested marking points</summary>

`6E = 0110 1110` [1]; `6 × 16 + 14` [1] gives 110 [1]. XNOR outputs `1,0,0,1` [2: one per correct pair]. The map is:

| A / BC | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 0 | 0 |

Correct mapping [1], one group of four in columns 00/01 [1], giving `NOT B` [1].

</details>

### Question 3 [8 marks]

Recommend a topology for a small wired office and justify it using expansion and a failure risk **[3]**. Explain how VLANs, subnets and access rules can separate guests from staff **[3]**. Explain what a digital certificate helps establish during a secure connection **[2]**.

<details><summary>Suggested marking points</summary>

A switched star is suitable [1]; spare ports make adding devices straightforward [1], while central-switch failure affects its attached devices [1]. VLANs separate logical LAN/broadcast groups [1]; subnets provide separate IP networks requiring routing [1]; access rules restrict permitted traffic between them [1]. A certificate binds a public key to an identity [1]; checks of its signature/trust and identity support authentication [1]. It does not certify content accuracy.

</details>

### Question 4 [10 marks]

The centre stores `Visitor(VisitorID, VisitorName)` and `Booking(BookingID, VisitorID, Places)`. Write SQL that lists visitor names and booked places for bookings with 2 through 4 places inclusive, sorted by visitor name **[6]**. Evaluate storing a copied VisitorName in every Booking row to speed a frequently used report **[4]**.

<details><summary>Suggested marking points</summary>

```sql
SELECT Visitor.VisitorName, Booking.Places
FROM Visitor
JOIN Booking ON Visitor.VisitorID = Booking.VisitorID
WHERE Booking.Places BETWEEN 2 AND 4
ORDER BY Visitor.VisitorName ASC;
```

Required projected fields [1], source tables [1], join [1], correct matching keys [1], inclusive condition [1], ordering [1]. Copying the name may avoid a join for that report [1], but adds redundant values [1] that may disagree after a name change [1]. Justify it only if measured performance warrants the consistency/storage cost and updates are controlled; otherwise keep the normalized design [1].

</details>

### Question 5 [6 marks]

The centre has only a small labelled collection of local-animal photographs. Explain how transfer learning could help and identify a limitation **[3]**. Explain why a GPU could be useful for suitable training work and why the finished model might run on different hardware **[3]**.

<details><summary>Suggested marking points</summary>

Adapt a model trained on related data [1], reusing learned representations instead of learning everything from the small collection [1]. Different species/conditions or inherited bias can limit suitability [1]. A GPU can process many suitable operations in parallel [1]. Inference may need fewer resources than training [1], so a compact trained model may fit an edge device subject to memory, latency and power needs [1].

</details>

### Section B — 12 marks

Use the Harbour Wildlife Centre case study above. These are short-response practice questions linked to that scenario.

### Question 6 [4 marks]

Explain one privacy risk from the wildlife cameras and a proportionate safeguard.

<details><summary>Suggested marking points</summary>

Images may identify visitors or reveal their movements [1], exposing personal information beyond wildlife monitoring [1]. Minimize collection or process/filter locally and retain only necessary material [1], reducing the amount of identifiable data stored or shared [1]. Accept another developed risk/safeguard pair grounded in the scenario.

</details>

### Question 7 [4 marks]

Explain how local inference and a remote service could work together when camera connections fail intermittently.

<details><summary>Suggested marking points</summary>

A local model can continue identifying events without a live connection [1] and provide immediate local alerts [1]. Necessary results can be queued for upload when connectivity returns [1], while the remote service supports later analysis or model updates [1]. Avoid claiming that an offline camera can immediately deliver a remote internet alert.

</details>

### Question 8 [4 marks]

The AR guide begins recording visitor movements to personalize recommendations. Explain why the centre should reassess its original data-use policy and identify a suitable response.

<details><summary>Suggested marking points</summary>

Movement tracking is a new purpose/data exposure beyond object identification [1] and may affect people who did not expect continuous profiling [1]. Explain the purpose and choices clearly, minimize collection, or provide an untracked alternative [1], linking the response to a justified balance between learning benefits and privacy/access needs [1].

</details>

---

## 15. Marking and Reflection Sheet

After completing a mini mock, students should fill in this reflection.

| Area | Notes |
|---|---|
| Mock number |  |
| Total marks |  |
| Marks achieved |  |
| Strongest topic |  |
| Weakest topic |  |
| Main command term mistake |  |
| Missing keywords |  |
| One answer to rewrite |  |
| Revision action |  |

### Rewrite Routine

```text
1. Choose one weak answer.
2. Underline vague words.
3. Add technical vocabulary.
4. Add explanation using because/how.
5. Add scenario link if relevant.
6. Compare again with mark scheme.
```

---

## 16. Common Mini Mock Mistakes

| Mistake | Why It Loses Marks | Fix |
|---|---|---|
| no command term check | wrong answer depth | underline command term first |
| vague answer | no mark-worthy detail | use technical keywords |
| no scenario link | answer too generic | mention organization/data/user |
| repeated points | same mark twice | use separate ideas |
| SQL syntax incomplete | query loses marks | check SELECT/FROM/WHERE |
| trace table guessed | variable errors | trace step by step |
| ML output type ignored | classification/regression wrong | category vs number |
| database keys confused | relationship answer wrong | primary unique, foreign references |
| network devices confused | wrong role | router between networks, switch in LAN |
| no conclusion for evaluate | weak judgement | add overall supported judgement |

---

## 17. One-page Mini Mock Summary

| Skill | What to Do |
|---|---|
| Before answering | read command term and mark value |
| Short answers | direct and precise |
| Explain answers | point + because/how |
| Scenario answers | mention system/data/user |
| Discuss/evaluate | balanced points and judgement |
| SQL | SELECT, FROM, WHERE, ORDER BY if needed |
| Trace | use inputs in order and record variables |
| Algorithms | initialize, loop, update, output |
| Databases | table, record, field, key, relationship |
| ML | feature, label, model, evaluation |
| Security | threat, control, mechanism, impact |
| After mock | self-mark, rewrite, record weak topics |

::: tip Revision note
Use these mini mocks to identify weak topics, rewrite vague answers, and practise under light time pressure.
:::
