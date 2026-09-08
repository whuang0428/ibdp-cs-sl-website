---
outline: [2, 2]
---

# Database Fundamentals

## Page map

- [Lesson goals](#_1-lesson-goals)
- [Syllabus mapping](#_2-syllabus-mapping)
- [Core checklist](#core-checklist)
- [Key terms and detailed lesson](#_3-key-terms)

---

## 1. Lesson Goals

By the end of this lesson, students should be able to:

- define data, information, database, and DBMS
- explain why databases are used
- distinguish file-based storage and database systems
- explain the purpose of a relational database at a basic level
- identify common database components such as tables, records, fields, queries, forms, and reports
- explain the difference between data and information
- explain advantages and disadvantages of using databases
- explain common database problems such as redundancy, inconsistency, and data isolation
- describe the role of a database management system
- apply database concepts to school, shop, hospital, library, and website scenarios
- connect database fundamentals to tables, keys, relationships, ERDs, normalization, SQL, privacy, and transactions
- answer exam-style questions about database fundamentals

---

## 2. Syllabus Mapping

| Item | Detail |
|---|---|
| Unit | A3 Databases |
| Label | SL Core |
| Main skill | Understanding how data can be stored, organized, managed, searched, and protected |
| Connected topics | Tables, records and fields, primary/foreign keys, relationships, ERDs, normalization, SQL, database security, transactions |
| Practical focus | Explaining database use in real-world systems |
| Exam relevance | Definitions, advantages/disadvantages, scenario explanation, DBMS role |

::: tip Learning Focus
A database is not just a table. A database is an organized collection of related data, usually managed by a DBMS so that data can be stored, searched, updated, controlled, and protected.
:::

---

## Start here: databases organise related data

[Detailed explanations](#detailed-explanations-and-worked-examples) · [Find the syllabus skill](../course-overview/syllabus-checklist)

A **database** is an organised collection of related data. Students should first understand how data is stored in **tables**, where each **record** is a row and each **field** is a column.

Databases are used instead of simple flat files or paper records because they make it easier to search data, update data, reduce unnecessary duplication, keep data consistent, and control access. The core English keywords for this page are **database**, **table**, **record**, **field**, **primary key**, **foreign key**, **query**, and **DBMS**.

For exam answers, do not only say "a database stores data". Explain how the data is organised, how tables are linked, and why this helps a real system such as a school, hospital, shop, library, or booking system.

---

## Core checklist

By the end of this page, you should be able to:

- define **database**, **table**, **field**, and **record**
- explain the role of a **DBMS**
- identify **primary keys** and **foreign keys**
- explain simple relationships between tables
- explain why **data integrity** matters
- explain basic advantages and limitations of databases
- answer scenario questions about schools, hospitals, shops, libraries, and booking systems

---

## Special database contexts preview

Some scenarios need a database design adapted to where data is stored or what the data represents.

| Context | SL-level meaning | Example |
|---|---|---|
| Distributed database | One logical database has data stored across more than one networked location | A company keeps data close to offices in several countries while coordinating the records |
| Spatial database | A database is designed to store and query location, shape, distance, or geographic relationships | A city system finds roads or hospitals within a selected area |

A distributed database may improve local access and resilience, but synchronization, consistency, security, and network failure become harder to manage. A spatial database supports location-based questions, but the stored geographic data must still be accurate, current, and protected.

For SL answers, focus on the scenario and trade-off; you do not need advanced database algorithms.

---

## Key terms exam table

| Term | 简单中文解释 | English mark-scheme phrase | Simple example |
|---|---|---|---|
| Database | 有组织的相关数据集合 | An organised collection of related data | A school database storing students, classes, and grades |
| DBMS | 管理数据库的软件 | Software used to create, store, query, update, and control a database | MySQL, Microsoft Access, PostgreSQL |
| Table / relation | 存储一种实体数据的表 | A structure that stores data about one entity type | `Student` table |
| Record / row / tuple | 表中的一整行数据 | One complete set of data about one item, person, or event | One student's details |
| Field / attribute / column | 表中的一列数据类型 | One type of data stored for each record | `StudentID`, `Name`, `DateOfBirth` |
| Primary key | 唯一识别每条记录的字段 | A field that uniquely identifies each record | `StudentID` |
| Foreign key | 引用另一张表主键的字段 | A field that links to a primary key in another table | `StudentID` in a `Loan` table |
| Query | 向数据库请求数据 | A request used to retrieve or process data | Find all overdue books |
| Form | 输入或编辑数据的界面 | An interface for entering or editing database data | Library loan entry form |
| Report | 整理后的数据库输出 | Formatted output generated from database data | Monthly overdue book report |
| Data type | 字段允许的数据类型 | The type of value a field can store | `Date`, `Integer`, `Text` |
| Data validation | 检查输入是否符合规则 | Checking data against rules before it is accepted | Score must be 0 to 100 |
| Data integrity | 数据准确、一致、可靠 | Accuracy, consistency, and reliability of data | A loan cannot reference a missing student |
| Redundancy | 不必要的重复数据 | Unnecessary duplication of data | Student phone number repeated in many files |
| Consistency | 相同数据保持一致 | Data values do not conflict across the system | One correct phone number for a student |

---

## Simple database structure example: school library

A school library system can store related data in separate tables instead of repeating all details in one long file.

### STUDENT table

| Field | Role | Example value |
|---|---|---|
| StudentID | Primary key | `S104` |
| Name | Field | `Amy Chen` |
| TutorGroup | Field | `10A` |

Example record:

```text
S104, Amy Chen, 10A
```

### BOOK table

| Field | Role | Example value |
|---|---|---|
| BookID | Primary key | `B221` |
| Title | Field | `Computer Science Basics` |
| Author | Field | `N. Patel` |

Example record:

```text
B221, Computer Science Basics, N. Patel
```

### LOAN table

| Field | Role | Example value |
|---|---|---|
| LoanID | Primary key | `L9001` |
| StudentID | Foreign key to STUDENT.StudentID | `S104` |
| BookID | Foreign key to BOOK.BookID | `B221` |
| LoanDate | Field | `2026-06-01` |
| ReturnDate | Field | `2026-06-15` |

Example record:

```text
L9001, S104, B221, 2026-06-01, 2026-06-15
```

This design stores student details once, book details once, and uses foreign keys in `LOAN` to show which student borrowed which book.

---

## Flat file vs relational database

| Comparison point | Flat file | Relational database |
|---|---|---|
| Structure | Usually one file or separate simple files | Multiple related tables |
| Redundancy | Same data may be repeated often | Repetition can be reduced by linking tables |
| Consistency | Updates may be missed in some files | DBMS rules and keys help keep data consistent |
| Relationships | Harder to represent cleanly | Tables can be linked using primary and foreign keys |
| Ease of searching | Searching may be manual or limited | Queries can retrieve specific data efficiently |
| Data integrity | Fewer built-in controls | Data types, validation, keys, and constraints can protect accuracy |
| Suitable example | Small personal list | School library, hospital appointment, shop order system |

---

## Relationship basics

Relationships describe how records in tables are connected.

| Relationship | Simple meaning | Example |
|---|---|---|
| One-to-one | One record in Table A matches one record in Table B | One student has one locker |
| One-to-many | One record in Table A can match many records in Table B | One student can have many loans |
| Many-to-many | Many records in Table A can match many records in Table B | Many students can borrow many books over time |

A **many-to-many** relationship usually needs a **link table / junction table**. In the library example, `LOAN` acts as a link table between `STUDENT` and `BOOK`, because one student can borrow many books and one book can be borrowed by many students over time.

---

## Relational database diagram

```mermaid
flowchart LR
    STUDENT["STUDENT table<br/>StudentID PK<br/>Name<br/>TutorGroup"]
    BOOK["BOOK table<br/>BookID PK<br/>Title<br/>Author"]
    LOAN["LOAN table<br/>LoanID PK<br/>StudentID FK<br/>BookID FK<br/>LoanDate<br/>ReturnDate"]

    STUDENT -->|"StudentID is referenced by LOAN.StudentID"| LOAN
    BOOK -->|"BookID is referenced by LOAN.BookID"| LOAN
```

---

## Exam focus

| Command term | What to write |
|---|---|
| State | Give the correct term or a short definition. |
| Identify | Pick out the correct field, record, table, primary key, or foreign key from the data. |
| Outline | Give the main idea plus one relevant detail. |
| Describe | Explain what the concept does, using correct database vocabulary. |
| Explain | Link the concept to the scenario and say why it matters. |
| Compare and contrast | Give clear similarities and differences, usually in paired points. |

For mark levels:

- **1 mark:** give one correct term or one accurate definition.
- **2 marks:** give two clear points, or one point with a short example.
- **3 marks:** define the idea and connect it to the given system.
- **4 marks:** give two developed points with scenario detail.
- **6 marks:** write several linked points, such as structure, keys, integrity, redundancy, searching, and scenario benefit.

Avoid vague answers such as:

```text
database stores data
primary key is important
foreign key connects tables
```

Better answers say **how** data is organised, **why** the key is unique, and **which** primary key the foreign key refers to.

---

## Reusable mark-scheme style phrases

- "A database is an organised collection of related data."
- "A table stores data about one entity."
- "A record is one complete set of data about one item, person, or event."
- "A field stores one type of data for each record."
- "A primary key uniquely identifies each record."
- "A foreign key links a record to a primary key in another table."
- "A DBMS allows users to create, store, query, update, and control access to data."
- "Data integrity means the data is accurate, consistent, and reliable."
- "A relational database can reduce redundancy by storing related data in separate linked tables."

---

## Common mistakes

| Mistake | Why it loses marks | Better exam wording |
|---|---|---|
| Confusing field and record | A field is a column; a record is a row | "A field stores one type of data; a record stores one complete item." |
| Confusing primary key and foreign key | They have different roles | "A primary key uniquely identifies a record; a foreign key refers to a primary key in another table." |
| Saying a primary key can be duplicated | A primary key must be unique | "Each primary key value must identify only one record." |
| Forgetting what a foreign key refers to | "Connects tables" is too vague | "The foreign key stores a value matching a primary key in another table." |
| Confusing validation with verification | Validation checks rules; verification checks correctness against the intended/original value | "Validation checks whether data is acceptable." |
| Saying relational database means all data is in one table | Relational databases use related tables | "Data is split into tables that can be linked by keys." |
| Ignoring the scenario in explain questions | Generic answers miss application marks | Use the given school, hospital, shop, library, or booking system details. |

---

## Quick-check questions with short answers

1. What is a database?  
   **Answer:** An organised collection of related data.

2. What does a DBMS do?  
   **Answer:** It creates, stores, queries, updates, protects, and manages database data.

3. What is a table?  
   **Answer:** A structure that stores data about one entity type.

4. What is a record?  
   **Answer:** One complete row of data about one item, person, or event.

5. What is a field?  
   **Answer:** One column storing one type of data for each record.

6. What is a primary key?  
   **Answer:** A field that uniquely identifies each record in a table.

7. What is a foreign key?  
   **Answer:** A field that refers to a primary key in another table.

8. Why can redundancy be a problem?  
   **Answer:** Repeated data can become inconsistent if one copy is updated and another is not.

9. What does data integrity mean?  
   **Answer:** Data is accurate, consistent, and reliable.

10. Why is a relational database useful for a library?  
    **Answer:** It can link students, books, and loans without repeating all details in one file.

---

## Exam-style practice: database fundamentals

### Question A [6 marks]

A school library uses these tables:

```text
STUDENT(StudentID, Name, TutorGroup)
BOOK(BookID, Title, Author)
LOAN(LoanID, StudentID, BookID, LoanDate)
```

Identify one field, one record, one primary key, and two foreign keys that could be used in this database.

<details>
<summary>Mark Scheme Style Answer</summary>

- A field could be `Name`, `Title`, or `LoanDate`.
- A record is one complete row, such as one student record or one loan record.
- A primary key could be `StudentID` in `STUDENT`, `BookID` in `BOOK`, or `LoanID` in `LOAN`.
- `StudentID` in `LOAN` is a foreign key referring to `STUDENT.StudentID`.
- `BookID` in `LOAN` is a foreign key referring to `BOOK.BookID`.

</details>

---

### Question B [6 marks]

A hospital currently stores patient details, appointments, and doctor details in separate flat files. Explain why a relational database would be better.

<details>
<summary>Mark Scheme Style Answer</summary>

A relational database can store patients, doctors, and appointments in separate related tables. This reduces redundancy because patient and doctor details do not need to be repeated in every appointment record. It improves consistency because updates can be made in one place. Primary keys can uniquely identify patients, doctors, and appointments, while foreign keys can link appointments to the correct patient and doctor. Queries can retrieve useful information quickly, such as all appointments for one patient. A DBMS can also support validation, access control, backups, and data integrity rules.

</details>

---

### Question C [6 marks]

An online shop stores the same customer address in many order records. Sometimes one order has an old address and another order has a new address. Explain the problems shown in this scenario.

<details>
<summary>Mark Scheme Style Answer</summary>

The shop has data redundancy because the same customer address is repeated in many order records. This can cause data inconsistency if one copy is updated but other copies still contain the old address. It also affects data integrity because the system may not have accurate and reliable customer data. A better relational design would store customer details once in a `CUSTOMER` table and link orders to the customer using a foreign key. This makes updates easier and reduces the chance of conflicting address values.

</details>

---

## Database schemas and relational trade-offs

**SL focus: A3.1.1 and A3.2.1.** A schema describes how data is organized; it is not the current set of stored records.

| Level | Main question | Library example |
|---|---|---|
| Conceptual schema | Which entities and relationships are needed? | Members borrow copies of books |
| Logical schema | Which tables, fields, keys, types and constraints represent them? | `Loan(LoanID, MemberID, CopyID, DueDate)` with foreign keys |
| Physical schema | How does a particular DBMS store and access them? | Indexes and storage organization chosen for frequent lookups |

Changing an index affects the physical design without necessarily changing the logical columns. Adding a required field changes the logical design. Use an [ERD](./erd-basics) to develop the model before implementing tables.

Relational databases support structured retrieval, constraints, consistency and controlled concurrent access. A mature DBMS may provide security tools, reliable updates and a large support community. These are capabilities that still need correct design and configuration.

Their fixed schema can make rapidly changing or unstructured data awkward. Very large distributed workloads can be difficult to scale. Hierarchical data and program objects do not always map naturally to rows: **object-relational impedance mismatch** is the extra work needed to translate between an application's object model and relational tables. Choose based on the data and access requirements, rather than assuming one model is always best.

**Quick check:** Adding an index for MemberID is a physical-design decision. Deciding that every loan links to one member is a conceptual relationship expressed as keys and constraints in the logical schema.

---

## Detailed explanations and worked examples

Use these sections when you need another explanation or a different example. For a first pass, complete the core route above and then attempt the practice below.

### 3. Key Terms

| English Term | 中文解释 | Exam-style meaning |
|---|---|---|
| Data | 数据 | Raw facts or values without context |
| Information | 信息 | Data that has been processed or given meaning |
| Database | 数据库 | Organized collection of related data |
| DBMS | 数据库管理系统 | Software used to create, manage, control, and query databases |
| Relational database | 关系型数据库 | Database that stores data in related tables |
| Table | 表 | Structure that stores data about one entity type |
| Record | 记录 | One row in a table, usually about one instance |
| Field | 字段 | One column in a table, storing one type of data |
| Entity | 实体 | Real-world object or concept stored in a database |
| Attribute | 属性 | Property of an entity |
| Query | 查询 | Request for data from a database |
| Form | 表单 | Interface for entering or editing data |
| Report | 报告 | Formatted output from database data |
| Primary key | 主键 | Field that uniquely identifies each record |
| Foreign key | 外键 | Field that links to a primary key in another table |
| Data redundancy | 数据冗余 | Unnecessary duplicate data |
| Data inconsistency | 数据不一致 | Same data stored in different ways or with conflicting values |
| Data integrity | 数据完整性 | Accuracy, consistency, and reliability of data |
| Data security | 数据安全 | Protection of data from unauthorized access or damage |
| Transaction | 事务 | Group of database operations treated as one unit |

---

### 4. Concept Explanation

<LangBlock>
<template #cn>

#### 中文讲解

**Database（数据库）** 是一个有组织的数据集合。  
它不是随便把数据放在文件里，而是按照一定结构存储，方便：

```text
add data
search data
update data
delete data
sort data
filter data
protect data
share data
```

例如学校系统可能会存储：

```text
students
teachers
courses
grades
attendance
parents
rooms
```

如果只用很多普通文件来保存这些数据，很容易出现问题：

```text
same student data repeated many times
one file updated but another file not updated
data hard to search
security hard to control
backup difficult
many users editing causes conflict
```

所以实际系统通常使用 **DBMS（Database Management System）** 来管理数据库。

DBMS 的作用包括：

```text
create database
store data
search/query data
update data
control access
protect data
backup and recovery
maintain data integrity
```

很多现代数据库是 **relational database（关系型数据库）**。  
它把数据存储在多个相关的 tables 中。

简单来说：

```text
data = raw facts
information = meaningful processed data
database = organized collection of related data
DBMS = software that manages the database
```

</template>

<template #en>

#### English Explanation

A **database** is an organized collection of data.  
It is not just data randomly stored in files. It stores data in a structured way so it is easier to:

```text
add data
search data
update data
delete data
sort data
filter data
protect data
share data
```

For example, a school system may store:

```text
students
teachers
courses
grades
attendance
parents
rooms
```

If this data is stored only in many ordinary files, problems can occur:

```text
same student data repeated many times
one file updated but another file not updated
data hard to search
security hard to control
backup difficult
many users editing causes conflict
```

Therefore, real systems often use a **DBMS**, or Database Management System, to manage the database.

A DBMS can:

```text
create database
store data
search/query data
update data
control access
protect data
backup and recovery
maintain data integrity
```

Many modern databases are **relational databases**.  
They store data in multiple related tables.

In simple terms:

```text
data = raw facts
information = meaningful processed data
database = organized collection of related data
DBMS = software that manages the database
```

</template>
</LangBlock>

---

### 5. Data and Information

#### Data

Data means raw facts or values.

Examples:

```text
Jerome
17
98
2026-05-22
A102
```

By itself, data may not have enough meaning.

#### Information

Information is data that has been processed, organized, or given context.

Example:

```text
Student Jerome scored 98 in Computer Science on 2026-05-22.
```

This is more meaningful because the data has context.

#### Comparison

| Data | Information |
|---|---|
| raw facts | processed/meaningful data |
| may lack context | has meaning and purpose |
| example: `98` | example: `CS test score is 98` |
| used as input | used for decision-making |

::: tip Exam Phrase
Data is raw facts or values, while information is data that has been processed or organized to have meaning.
:::

---

### 6. What Is a Database?

A database is an organized collection of related data.

#### Examples of Databases

```text
school student database
library book database
hospital patient database
online shop product database
bank account database
game player account database
airline booking database
social media user database
```

#### Why Organized?

Data must be organized so that the system can:

```text
find records quickly
avoid unnecessary duplication
maintain accuracy
control access
support many users
generate useful reports
```

#### Simple Example

A school database may store:

```text
student details
course details
teacher details
class enrollment
grades
attendance
```

These are related pieces of data.

---

### 7. What Is a DBMS?

A **DBMS** is software used to manage databases.

DBMS stands for:

```text
Database Management System
```

#### Examples

```text
MySQL
PostgreSQL
SQLite
Microsoft Access
Oracle Database
Microsoft SQL Server
MongoDB
```

#### Main Roles of a DBMS

| Role | Explanation |
|---|---|
| Create database | define tables and structures |
| Store data | save records in organized form |
| Query data | search and retrieve data |
| Update data | insert, edit, and delete data |
| Control access | manage users and permissions |
| Maintain integrity | enforce rules and constraints |
| Support backup | help recover after data loss |
| Support transactions | ensure operations are completed safely |
| Manage concurrency | allow multiple users to work safely |

::: tip Exam Phrase
A DBMS is software that allows users and applications to create, store, manage, query, update, protect, and maintain a database.
:::

---

### 8. Database vs DBMS

Students often mix these up.

| Concept | Meaning | Example |
|---|---|---|
| Database | organized data itself | school student records |
| DBMS | software managing the database | MySQL, Access, PostgreSQL |

#### Simple Analogy

```text
database = the organized collection of books
DBMS = the librarian system that manages the books
```

#### Example

A school may have:

```text
database = student, teacher, course, attendance data
DBMS = software used to store, search, update, and protect that data
```

---

### 9. Why Databases Are Used

Databases are used because they make data easier to manage.

#### Main Reasons

```text
store large amounts of related data
search data quickly
reduce unnecessary duplication
keep data consistent
allow multiple users
control access permissions
support backup and recovery
generate reports
support decision-making
```

#### Example: School

A school database can help answer:

```text
Which students are in Grade 10?
Who teaches Computer Science?
Which students were absent today?
What is each student's average grade?
Which parent should be contacted?
```

---

### 10. File-based Storage vs Database

Before databases, organizations often stored data in separate files.

Example:

```text
students.xlsx
grades.xlsx
attendance.xlsx
parents.xlsx
courses.xlsx
```

This can work for small tasks but becomes difficult as data grows.

#### Comparison

| File-based Storage | Database System |
|---|---|
| data stored in separate files | data stored in organized database |
| harder to link data | tables can be related |
| more duplication | less unnecessary duplication |
| harder to keep consistent | DBMS can enforce integrity |
| limited multi-user support | supports multiple users better |
| harder to control access | permissions can be managed |
| searching may be slower/manual | queries can retrieve data efficiently |

---

### 11. Problems with File-based Systems

#### Data Redundancy

Data redundancy means the same data is stored unnecessarily in multiple places.

Example:

```text
student phone number appears in grades file, attendance file, and parent contact file
```

#### Data Inconsistency

Data inconsistency happens when duplicated data has different values.

Example:

```text
one file says student's phone number is 1234
another file says it is 5678
```

#### Data Isolation

Data isolation means data is separated in different files, making it hard to combine or search.

Example:

```text
grades are in one file
attendance is in another file
parent contacts are in another file
```

It becomes difficult to answer:

```text
Which absent students also scored below 60?
```

---

### 12. Relational Database Overview

A relational database stores data in tables that can be linked.

#### Example Tables

```text
Student
Course
Teacher
Enrollment
Grade
```

Each table stores data about one main entity type.

#### Simple Table Example

| StudentID | FirstName | LastName | GradeLevel |
|---:|---|---|---:|
| 101 | Amy | Chen | 10 |
| 102 | Ben | Wang | 10 |
| 103 | Cara | Liu | 11 |

#### Key Idea

In a relational database:

```text
data is organized into tables
records are rows
fields are columns
tables can be linked using keys
```

---

### 13. Tables, Records, and Fields Preview

A table stores data about one type of thing.

#### Table

Example:

```text
Student
```

#### Field

A field is a column.

Examples:

```text
StudentID
FirstName
LastName
GradeLevel
Email
```

#### Record

A record is a row.

Example:

```text
101, Amy, Chen, 10, amy@example.com
```

#### Diagram

| StudentID | FirstName | LastName | GradeLevel |
|---:|---|---|---:|
| 101 | Amy | Chen | 10 |
| 102 | Ben | Wang | 10 |

In this table:

```text
fields = StudentID, FirstName, LastName, GradeLevel
records = each row
```

---

### 14. Entity and Attribute

These terms are often used in database design.

#### Entity

An entity is a real-world object or concept that data is stored about.

Examples:

```text
Student
Teacher
Course
Book
Customer
Order
Product
Patient
Appointment
```

#### Attribute

An attribute is a property of an entity.

Example:

```text
Student has StudentID, Name, DateOfBirth, Email
Book has BookID, Title, Author, ISBN
```

#### Link to Tables

In a relational database:

```text
entity often becomes table
attribute often becomes field
```

---

### 15. Keys Preview

Keys are used to identify records and link tables.

#### Primary Key

A primary key uniquely identifies each record in a table.

Example:

```text
StudentID
BookID
OrderID
CustomerID
```

#### Foreign Key

A foreign key links one table to another table.

Example:

```text
Enrollment table has StudentID to link to Student table
```

#### Why Keys Matter

Keys help:

```text
identify records uniquely
avoid confusion
link related data
support relationships
maintain data integrity
```

Keys are covered in more detail in later pages.

---

### 16. Queries

A query is a request for data from a database.

#### Query Examples

```text
Find all Grade 10 students.
Find students whose score is above 80.
Find all books borrowed by one student.
Find orders placed after 2026-01-01.
Find products with stock below 10.
```

#### SQL Preview

Many relational databases use SQL.

Example:

```sql
SELECT FirstName, LastName
FROM Student
WHERE GradeLevel = 10;
```

#### Key Idea

Queries allow users to retrieve specific information from large amounts of data.

---

### 17. Forms and Reports

#### Forms

Forms help users enter or edit data.

Example:

```text
student registration form
library book entry form
patient appointment form
order form
```

Forms can reduce input errors by using:

```text
drop-down lists
required fields
validation checks
clear labels
```

#### Reports

Reports present database data in a useful format.

Examples:

```text
attendance report
grade report
sales report
stock report
library overdue report
```

---

### 18. Data Types Preview

Fields usually have data types.

Common data types include:

| Data Type | Example |
|---|---|
| integer | `10` |
| decimal/real | `98.5` |
| text/string | `Amy Chen` |
| date | `2026-05-22` |
| Boolean | `true` / `false` |
| currency | `$19.99` |

#### Why Data Types Matter

Data types help:

```text
store data correctly
validate input
sort and compare values
use storage efficiently
avoid incorrect operations
```

Example:

```text
DateOfBirth should be date, not plain text
Price should be decimal/currency, not text
```

---

### 19. Data Validation and Verification Preview

#### Validation

Validation checks whether data follows rules.

Examples:

```text
age must be between 0 and 120
email must contain @
date must be valid
required field cannot be blank
score must be 0 to 100
```

#### Verification

Verification checks whether data was entered correctly.

Examples:

```text
double entry of email address
user checks confirmation screen
proofreading entered data
```

#### Difference

```text
validation = checks if data is reasonable/allowed
verification = checks if data matches original/intended value
```

---

### 20. Advantages of Databases

| Advantage | Explanation |
|---|---|
| Reduced redundancy | less unnecessary duplicated data |
| Improved consistency | updates can be made in one place |
| Better data sharing | multiple users/systems can access data |
| Better security | access permissions can be controlled |
| Efficient searching | queries can retrieve data quickly |
| Data integrity | rules/constraints can protect accuracy |
| Backup and recovery | DBMS can support recovery processes |
| Multi-user access | many users can work with same data |
| Reporting | useful information can be generated |
| Scalability | can support growing data and users |

---

### 21. Disadvantages and Challenges of Databases

| Challenge | Explanation |
|---|---|
| Complexity | design and management can be difficult |
| Cost | DBMS, servers, staff, training may be expensive |
| Security risk | central data store can be a target |
| Data breach impact | large amount of data may be exposed |
| Dependency | organization may rely heavily on database |
| Performance issues | poor design or many users can slow system |
| Backup required | data loss can be serious |
| Training needed | users/admins need skills |
| Migration difficulty | moving from old systems can be hard |
| Privacy concerns | personal data must be protected |

#### Balanced View

Databases are powerful, but they must be designed, secured, and maintained properly.

---

### 22. Data Integrity

Data integrity means data is accurate, consistent, and reliable.

#### Examples of Integrity Problems

```text
student has two different birth dates
course record references a teacher who does not exist
same order appears twice
score is entered as 150 when maximum is 100
deleted customer still has orders
```

#### Ways to Improve Integrity

```text
primary keys
foreign keys
validation rules
data types
constraints
transactions
access control
audit logs
```

---

### 23. Data Security and Privacy Preview

Databases often store sensitive data.

Examples:

```text
student grades
health records
financial details
customer addresses
login details
purchase history
personal messages
```

#### Security Measures

```text
authentication
authorization
permissions
encryption
backup
audit logs
firewalls
least privilege
regular updates
```

#### Privacy Concerns

Organizations should consider:

```text
what data is collected
why it is collected
who can access it
how long it is kept
how it is protected
whether users gave consent
```

Database security and privacy are covered in more detail later.

---

### 24. Transactions and Recovery Preview

A transaction is a group of database operations treated as one unit.

#### Example: Bank Transfer

```text
subtract $100 from Account A
add $100 to Account B
```

Both steps must happen together.

If one step fails:

```text
the whole transaction should be cancelled or rolled back
```

#### Why Transactions Matter

Transactions help protect:

```text
accuracy
consistency
reliability
recovery after failure
```

Transactions are covered in more detail later.

---

### 25. Worked Example: School Database

A school database may include:

```text
Student
Teacher
Course
Enrollment
Attendance
Grade
ParentContact
```

#### Possible Questions

```text
Which students are enrolled in Computer Science?
Which students were absent today?
What is each student's average score?
Which teacher teaches each course?
Which parents should receive attendance alerts?
```

#### Why Use Database?

```text
data can be linked
student details are not repeated in every file
queries can answer questions quickly
permissions can protect sensitive records
reports can be generated
```

---

### 26. Worked Example: Library Database

A library database may include:

```text
Book
Member
Loan
Author
Category
```

#### Possible Questions

```text
Which books are overdue?
Which member borrowed a specific book?
Which books are available?
How many books are in each category?
Which author wrote each book?
```

#### Example Tables

```text
Book(BookID, Title, AuthorID, ISBN)
Member(MemberID, Name, Email)
Loan(LoanID, BookID, MemberID, LoanDate, ReturnDate)
```

This avoids storing full member details inside every loan record.

---

### 27. Worked Example: Online Shop Database

An online shop database may include:

```text
Customer
Product
Order
OrderItem
Payment
Delivery
```

#### Possible Questions

```text
Which products are low in stock?
Which orders did a customer place?
What is the total value of an order?
Which orders are waiting for delivery?
Which products sell the most?
```

#### Why Database Is Needed

An online shop must handle:

```text
many customers
many products
many orders
stock updates
payment records
delivery tracking
security and privacy
```

---

### 28. Worked Example: Hospital Database

A hospital database may include:

```text
Patient
Doctor
Appointment
Prescription
Treatment
MedicalRecord
```

#### Important Requirements

```text
accuracy
privacy
security
availability
audit logs
backup and recovery
controlled access
```

#### Why Security Is Critical

Medical data is sensitive.  
Unauthorized access or incorrect data can cause serious harm.

---

### 29. Databases and Websites

Many websites use databases.

Examples:

```text
user accounts
login systems
product catalogues
blog posts
comments
messages
leaderboards
shopping carts
course content
```

#### Example: Login

```text
user enters username and password
server checks database
database returns matching account information
server allows or rejects login
```

#### Example: Search

```text
user searches for product
server queries product database
matching results are returned
website displays products
```

---

### 30. Databases and Cloud Systems

Cloud services often depend on databases.

Examples:

```text
cloud document metadata
user accounts
file permissions
version history
comments
sharing links
activity logs
```

#### Benefits

```text
remote access
scalability
collaboration
backup/recovery options
centralized management
```

#### Risks

```text
privacy concerns
security misconfiguration
provider dependency
internet dependence
data location/legal issues
```

---

### 31. Choosing Whether to Use a Database

A database is usually suitable when:

```text
there is a large amount of related data
many users need access
data must be searched or filtered
data must be updated frequently
relationships exist between data
security and permissions are needed
reports are needed
data consistency matters
```

A simple file may be enough when:

```text
data is small
one user edits it
relationships are minimal
searching is simple
security needs are low
```

#### Example

A personal shopping list may not need a database.  
A supermarket stock and sales system needs a database.

---

## 32. Common Mistakes

| Mistake | Why it is wrong | Better understanding |
|---|---|---|
| Database means one table only | A database may contain many related tables | Tables can be linked |
| DBMS and database are the same | DBMS is software; database is data collection | Different concepts |
| Data and information are the same | Data is raw; information has meaning | Context matters |
| A spreadsheet is always a database | Spreadsheet can store data but lacks many DBMS features | Depends on use and structure |
| Primary key is just any field | It uniquely identifies each record | Must be unique and not null |
| More duplicated data is always fine | Redundancy can cause inconsistency | Reduce unnecessary duplication |
| Security is only passwords | Security includes permissions, encryption, backups, logs | Layered controls needed |
| Query means only SQL SELECT | Query is any request for data | SQL is one query language |
| All databases are relational | Many are, but not all | This course mainly focuses on relational ideas |
| Backup fixes wrong data automatically | Backup helps recovery, but integrity rules prevent errors | Both needed |

---

## 33. Guided Practice

### Practice 1: Data or Information?

Classify:

```text
98
Student Amy scored 98 in Computer Science
```

<details>
<summary>Suggested Answer</summary>

`98` is data because it is a raw value without context.  
`Student Amy scored 98 in Computer Science` is information because it gives meaning and context.

</details>

---

### Practice 2: Database or DBMS?

Is MySQL a database or a DBMS?

<details>
<summary>Suggested Answer</summary>

MySQL is a DBMS because it is software used to manage databases.

</details>

---

### Practice 3: Redundancy

A student's phone number is stored in five separate files. What problem may this cause?

<details>
<summary>Suggested Answer</summary>

It may cause data redundancy and inconsistency. If the phone number changes in one file but not the others, the data becomes inconsistent.

</details>

---

### Practice 4: Entity and Attribute

For a library system, identify one entity and two attributes.

<details>
<summary>Suggested Answer</summary>

Entity: Book.  
Attributes: BookID, Title, Author, ISBN, PublicationYear.

</details>

---

### Practice 5: Why Use a Database?

Give one reason an online shop should use a database.

<details>
<summary>Suggested Answer</summary>

An online shop has many related data items such as customers, products, orders, payments, and delivery records. A database helps store, search, update, link, and protect this data.

</details>

---

## 34. Independent Practice

### Question 1

Define data and information.

### Question 2 (Review)

[Review: Define database](../exam-practice/a3-a4-practice#review-8550012ff1). Attempt the linked question again from memory before checking the explanation. This returns to the original exercise rather than introducing a new question.

---

### Question 3

Define DBMS.

### Question 4

Explain the difference between a database and a DBMS.

### Question 5

Give three reasons why organizations use databases.

### Question 6

Explain two problems with file-based storage.

### Question 7

Explain the meaning of table, record, and field.

### Question 8

Explain what a relational database is at a basic level.

### Question 9

A school wants to store student, teacher, course, and grade data. Explain why a database is suitable.

### Question 10

Explain two advantages and two challenges of using a database.

---

## 35. Exam-style Questions

### Question 1 [4 marks]

Define database and DBMS.

<details>
<summary>Mark Scheme Style Answer</summary>

A database is an organized collection of related data. A DBMS, or Database Management System, is software used to create, store, manage, query, update, control, and protect a database.

</details>

---

### Question 2 [5 marks]

Distinguish between data and information.

<details>
<summary>Mark Scheme Style Answer</summary>

Data is raw facts or values that may not have meaning by themselves, such as `98` or `2026-05-22`. Information is data that has been processed, organized, or given context so it has meaning, such as “Student Amy scored 98 in Computer Science on 2026-05-22.”

</details>

---

<a id="review-bf986a73e8"></a>

### Question 3 [6 marks]

Explain two advantages of using a database instead of separate files.

<details>
<summary>Mark Scheme Style Answer</summary>

One advantage is reduced data redundancy because related data can be stored once and linked instead of repeated in many files. This can improve consistency because updates only need to be made in one place. Another advantage is better data access because users can query the database to find specific information quickly. A DBMS can also provide security controls, backup, integrity rules, and multi-user access.

</details>

---

### Question 4 [6 marks]

A school stores student details in one file, grades in another file, and attendance in another file. Explain two problems this may cause.

<details>
<summary>Mark Scheme Style Answer</summary>

One problem is data redundancy, because the same student details may be repeated in several files. This can lead to data inconsistency if one file is updated but another file still contains old data. Another problem is data isolation, because related data is stored in separate files, making it harder to combine data and answer questions such as which absent students also have low grades.

</details>

---

### Question 5 [6 marks]

Explain why a hospital database must be designed and secured carefully.

<details>
<summary>Mark Scheme Style Answer</summary>

A hospital database stores sensitive and important data such as patient records, appointments, prescriptions, and treatments. The data must be accurate and consistent because incorrect data could affect patient care. It must be protected with authentication, permissions, encryption, backups, and audit logs because unauthorized access could breach privacy. The database must also be available when needed because doctors and nurses may need quick access to patient information.

</details>

---

## 36. Practice task
### Activity 1: Data or Information Sort

Students sort cards into data or information.

Examples:

```text
17
Grade 10
Student ID 102
Ben Wang is in Grade 10
Book 304 is overdue
2026-05-22
```

---

### Activity 2: Entity and Attribute Brainstorm

Groups choose one system:

```text
school
library
hospital
online shop
game leaderboard
restaurant booking
```

They identify:

```text
entities
attributes
possible tables
possible questions the database should answer
```

---

### Activity 3: File System Problem Simulation

Give groups three separate paper files:

```text
student details
attendance
grades
```

Ask them to answer cross-file questions and update a student's phone number.

Then discuss:

```text
redundancy
inconsistency
data isolation
why a database helps
```

---

## 37. Independent practice
### Independent practice part A: Concept Explanation

In 6-8 sentences, explain what a database is, what a DBMS does, and why databases are useful.

---

### Independent practice part B: Scenario Table

Choose one scenario:

```text
school
library
hospital
online shop
bank
game account system
```

Create a table with:

```text
possible entities
possible attributes
why a database is useful
one security concern
```

---

### Independent practice part C: File-based Problems

Explain these problems with examples:

```text
data redundancy
data inconsistency
data isolation
```

---

### Independent practice part D: Misconception Correction

Correct these statements:

```text
A database is always just one table.
A DBMS is the same as the data itself.
Data and information mean exactly the same thing.
Duplicating data in many files never causes problems.
A database does not need security if it is only used by a school.
```

---

## 38. One-page Revision Summary

| Point | Summary |
|---|---|
| Data | Raw facts or values |
| Information | Data with meaning/context |
| Database | Organized collection of related data |
| DBMS | Software that manages a database |
| Relational database | Stores data in related tables |
| Table | Stores records about one entity type |
| Field | Column / attribute |
| Record | Row / one instance |
| Entity | Object or concept stored about |
| Attribute | Property of an entity |
| Query | Request for data |
| Form | Interface for entering/editing data |
| Report | Formatted database output |
| Redundancy | Unnecessary duplicated data |
| Inconsistency | Conflicting versions of same data |
| Data integrity | Accuracy and consistency of data |
| Main benefit | organized, searchable, controlled, shared data |
| Main risk | complexity, cost, privacy/security concerns |
| Exam phrase | A database is an organized collection of related data managed by a DBMS, which supports storage, queries, updates, security, integrity, backup, and multi-user access |

---

## 39. Quick Self-test

Before moving on, students should be able to answer these:

1. What is data?
2. What is information?
3. What is a database?
4. What is a DBMS?
5. What is a table?
6. What is a field?
7. What is a record?
8. What is data redundancy?
9. What is data inconsistency?
10. Why are databases useful?
