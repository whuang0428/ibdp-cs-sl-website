---
outline: [2, 2]
---

# Abstraction

## Start here

[Detailed explanations](#detailed-explanations-and-worked-examples) · [Find the syllabus skill](../course-overview/syllabus-checklist)

**Abstraction** means focusing on the details that matter for a specific purpose and ignoring details that are unnecessary for that purpose. It helps you create a simpler **model**, **representation**, algorithm, or interface without trying to include every real-world detail.

本页重点是：能判断哪些是 relevant detail，哪些是 irrelevant detail，并解释为什么保留或忽略这些细节能让 problem-solving 更简单、更清楚。

Core keywords for this page:

```text
abstraction, relevant detail, irrelevant detail, model, simplification, representation, problem-solving
```

::: tip Core idea
Abstraction is purpose-dependent. A detail may be relevant in one system and irrelevant in another, depending on what the solution is trying to do.
:::

---

## Core checklist

By the end of this page, you should be able to:

- define **abstraction**
- identify relevant and irrelevant details in a scenario
- explain why abstraction makes a problem easier to solve
- create a simple abstract model of a real system
- link abstraction to algorithms, data representation, simulations, and user interfaces
- distinguish abstraction from decomposition

---

## Key terms for abstraction

| Term | Simple Chinese explanation | English mark-scheme style phrase | Small example |
|---|---|---|---|
| Abstraction | 抽象；只关注解决问题需要的细节，忽略无关细节。 | Abstraction focuses on relevant details and hides or removes unnecessary details. | A route app keeps roads and distance, but ignores building colour. |
| Relevant detail | 相关细节；会影响结果、判断或模型的细节。 | A relevant detail is needed because it affects the solution. | Traffic is relevant when choosing the fastest route. |
| Irrelevant detail | 无关细节；不会影响当前目的的细节。 | Irrelevant details are ignored because they do not affect the solution. | Tree shape is usually irrelevant to route calculation. |
| Model | 模型；真实系统的简化表示。 | An abstract model represents the important features of a real system. | A timetable model stores lessons, teachers, rooms, and times. |
| Simplification | 简化；减少不必要复杂度。 | Simplification reduces the amount of detail considered. | Store `age` instead of every life event of a person. |
| Representation | 表示；用数据、图表、变量或结构描述信息。 | A representation shows selected information in a useful form. | A map represents roads using lines. |
| Interface | 接口；让用户或系统用简单方式操作复杂系统。 | An interface hides complex internal processing behind simpler actions. | A "Save" button hides file-writing steps. |
| Data model | 数据模型；表示需要保存的数据和关系。 | A data model keeps the important data fields and relationships. | Student table: student ID, name, class. |
| Algorithmic abstraction | 算法抽象；算法只使用解决问题需要的数据和步骤。 | Algorithmic abstraction removes details that do not affect the algorithm. | A grade algorithm uses mark and boundary, not paper colour. |
| Simulation | 仿真；相关概念，用简化模型模拟真实系统。 | A simulation uses an abstract model to represent selected real-world behaviour. | A traffic simulation may model cars, roads, and speed, but not every driver's mood. |

---

## Step-by-step abstraction method

Use this method when an exam question gives you a real-world scenario:

1. Understand the real-world problem.
2. Decide the purpose of the solution.
3. Keep details needed for that purpose.
4. Remove details that do not affect the solution.
5. Represent the remaining details using variables, data structures, diagrams, or algorithms.
6. Check that the simplified model is still useful.

| Step | Question to ask | Example: route-planning app |
|---|---|---|
| Understand problem | What real-world situation is being simplified? | A user needs to travel from one place to another. |
| Decide purpose | What must the solution achieve? | Find a suitable route. |
| Keep relevant details | What affects the route? | Start, destination, roads, distance, traffic, road closures. |
| Remove irrelevant details | What does not affect this purpose? | Building colour, shop window design, tree shape. |
| Represent details | How can the useful details be shown? | Locations as nodes, roads as connections, distance as weights. |
| Check usefulness | Can the model still solve the problem? | Yes, if it can compare possible routes. |

---

## Scenario example: school timetable system

Real-world situation:

```text
A school needs a system to show students when and where their lessons happen.
```

Relevant details:

| Relevant detail | Why it matters |
|---|---|
| student ID or class | Determines which timetable to show. |
| subject | Shows what lesson is scheduled. |
| teacher | Shows who teaches the lesson. |
| room | Shows where to go. |
| day and time | Shows when the lesson happens. |
| week or term | Helps handle timetable changes. |

Irrelevant details for a basic timetable:

| Irrelevant detail | Why it can be ignored |
|---|---|
| classroom wall colour | Does not affect lesson time or room. |
| student's favourite food | Does not affect timetable display. |
| teacher's shoe colour | Does not affect lesson scheduling. |
| exact desk layout | Usually not needed to show a normal timetable. |

Abstract model / simplified representation:

| Field | Example |
|---|---|
| `studentID` | `"S1024"` |
| `subject` | `"Computer Science"` |
| `teacher` | `"Ms Lee"` |
| `room` | `"B12"` |
| `day` | `"Monday"` |
| `startTime` | `"09:00"` |
| `endTime` | `"10:00"` |

This helps because the system only stores and processes information needed to display a timetable. It avoids extra real-world details that would make the design more complex without improving the solution.

---

## Decomposition vs abstraction

| Feature | Decomposition | Abstraction |
|---|---|---|
| Main idea | Break a problem into smaller sub-problems. | Keep relevant details and ignore irrelevant details. |
| What it does to the problem | Splits the problem into parts. | Simplifies the detail level of the problem. |
| Example question | What tasks make up an online shop? | Which details are needed to calculate delivery cost? |
| Programming link | Sub-problems may become functions, procedures, or modules. | Variables, models, functions, and interfaces hide or represent detail. |
| Common exam phrase | Decomposition breaks a complex problem into smaller sub-problems. | Abstraction focuses on relevant details and hides or removes unnecessary details. |
| Common mistake | Listing vague parts such as "make app". | Saying "ignore details" without saying which details or why. |

---

## Real system vs abstract model

| Feature | Real system | Abstract model |
|---|---|---|
| Amount of detail | Contains many real-world details. | Contains selected details needed for the purpose. |
| Purpose | Exists in the real world with full complexity. | Helps solve, represent, simulate, or explain the system. |
| Example | A real school with students, rooms, teachers, furniture, sounds, and movement. | A timetable table with student, subject, room, teacher, day, and time. |
| Advantage | Complete and realistic. | Easier to understand, process, store, or use in an algorithm. |
| Limitation | Too complex to handle directly. | May be inaccurate if important details are removed. |

---

## Abstraction and programming

Programming uses abstraction in many simple ways:

- **Variables** abstract real-world values, such as storing a student's mark as `mark`.
- **Functions** hide implementation details, such as calling `calculateAverage(scores)` without reading every internal step.
- **Classes and objects** can represent real-world entities, such as a `Student` object with `studentID`, `name`, and `classGroup`.
- **User interfaces** hide complex internal processing from users, such as a "Submit" button that validates and saves form data.
- **Data models** represent only the fields needed by a program, not every detail of the real object.

Abstraction helps reduce complexity because programmers and users can work with simpler representations. It can also improve maintainability because internal details can often change without changing how the simpler interface is used.

---

## Abstraction workflow

```mermaid
flowchart TD
    A["Real-world problem"] --> B["Identify purpose"]
    B --> C["List possible details"]
    C --> D["Remove irrelevant details"]
    C --> E["Keep relevant details"]
    D --> F["Create abstract model"]
    E --> F
    F --> G["Design algorithm / solution"]
```

---

## Exam focus

Command terms you may see:

| Command term | What to write |
|---|---|
| State | Give a short definition of abstraction. |
| Identify | Pick relevant or irrelevant details from a scenario. |
| Outline | Give the main idea and one brief example. |
| Describe | Explain how a simplified model represents a real system. |
| Explain | Link relevant/irrelevant details to purpose, complexity, and problem-solving. |
| Apply | Use abstraction on a new scenario and justify what is kept or ignored. |

How much detail is usually needed:

| Marks | What a strong answer includes |
|---:|---|
| 1 mark | A correct definition, such as focusing on relevant details. |
| 2 marks | Definition plus one benefit or example. |
| 3 marks | Relevant and irrelevant details identified from a scenario. |
| 4 marks | Explanation of why the kept details matter and ignored details do not. |
| 6 marks | Scenario-based answer with purpose, relevant details, irrelevant details, abstract model, and benefit. |

Avoid vague answers such as:

- "abstraction means simplifying"
- "ignore details"

Better answers say which details are relevant, which are irrelevant, and why those choices fit the purpose of the solution.

---

## Common exam mistakes

| Mistake | Why it loses marks | Better answer habit |
|---|---|---|
| Confusing abstraction with decomposition | They reduce complexity in different ways. | Say decomposition splits parts; abstraction filters details. |
| Saying abstraction removes all detail | Important details must be kept. | Explain that only irrelevant details are removed or hidden. |
| Not linking abstraction to the scenario | The answer becomes generic. | Name specific details from the scenario. |
| Keeping irrelevant details in the model | The model stays unnecessarily complex. | Check whether each detail affects the purpose. |
| Removing details that are actually needed | The solution may become incorrect. | Keep details that affect output, decisions, or stored data. |
| Giving only a definition without an example | Application marks may be missed. | Add one relevant and one irrelevant detail. |
| Thinking abstraction only applies to programming code | It also applies to maps, models, databases, simulations, and interfaces. | Use a broad CT example when useful. |
| Forgetting that abstraction is purpose-dependent | The same detail may matter in another system. | State the purpose before deciding what to keep. |

---

## Reusable mark-scheme style phrases

- **Abstraction focuses on relevant details and hides or removes unnecessary details.**
- **Irrelevant details are ignored because they do not affect the solution.**
- **An abstract model represents the important features of a real system.**
- **Abstraction reduces complexity, making the problem easier to understand and solve.**
- **The details kept depend on the purpose of the system being designed.**
- **Abstraction can hide implementation details behind a simpler interface.**
- **A poor abstraction may remove important details and lead to an incorrect solution.**
- **Abstraction helps algorithms focus only on data and steps needed for the required output.**

---

## Quick-check questions

1. What is abstraction?
2. What is a relevant detail?
3. What is an irrelevant detail?
4. Why is abstraction purpose-dependent?
5. How does abstraction reduce complexity?
6. What is an abstract model?
7. How is abstraction different from decomposition?
8. Give one programming example of abstraction.
9. What is one risk of removing too much detail?
10. Why is a user interface an example of abstraction?

<details>
<summary>Short answers</summary>

1. Focusing on relevant details and ignoring unnecessary details.
2. A detail needed because it affects the solution.
3. A detail not needed because it does not affect the solution.
4. The purpose decides which details matter.
5. It reduces the number of details that must be considered.
6. A simplified representation of important features of a real system.
7. Decomposition splits a problem into parts; abstraction filters details.
8. A variable storing a real-world value, or a function hiding internal steps.
9. The model or algorithm may become incorrect.
10. It hides complex internal processing behind simpler user actions.

</details>

---

## Exam-style practice: abstraction

### Question A [4 marks]

Define abstraction and explain why it is useful in computational thinking.

<details>
<summary>Mark scheme</summary>

Abstraction focuses on relevant details and hides or removes unnecessary details. It is useful because it reduces complexity, so the problem is easier to understand and solve. It helps an algorithm or model focus only on details that affect the required solution.

</details>

### Question B [6 marks]

A route-planning app suggests a route from a student's home to school. Identify relevant and irrelevant details for the app and explain your choices.

<details>
<summary>Mark scheme</summary>

Relevant details may include start location, destination, roads, distance, traffic, road closures, and travel mode because these affect route choice or travel time. Irrelevant details may include building colour, shop window design, tree shape, or billboard text because they do not normally affect the route calculation. A strong answer links each detail to the purpose of finding a suitable route.

</details>

### Question C [6 marks]

Compare and contrast abstraction and decomposition using an online shop example.

<details>
<summary>Mark scheme</summary>

Decomposition breaks the online shop into smaller sub-problems, such as login, product search, shopping cart, payment, and delivery tracking. Abstraction focuses on the important details needed for a particular part, such as keeping product name, price, quantity, and delivery address for checkout, while ignoring page background colour or button animation. Decomposition splits the problem into parts, while abstraction decides which details are relevant for the solution.

</details>

---

## Page map

- [Lesson goals](#_1-lesson-goals)
- [Syllabus mapping](#_2-syllabus-mapping)
- [Core checklist](#core-checklist)
- [Key terms and detailed lesson](#_3-key-terms)

---

## 1. Lesson Goals

By the end of this lesson, students should be able to:

- define abstraction
- explain why abstraction is useful in computational thinking
- identify important and unnecessary details in a problem
- simplify a problem by focusing on relevant information
- distinguish abstraction from decomposition
- explain how abstraction helps algorithm design
- explain how abstraction helps modelling real-world systems
- identify examples of abstraction in maps, login systems, games, databases, and apps
- explain risks of removing too much detail
- connect abstraction to algorithms, flowcharts, data models, and programming
- answer exam-style questions about abstraction

---

## 2. Syllabus Mapping

| Item | Detail |
|---|---|
| Unit | B1 Computational Thinking |
| Label | SL Core |
| Main skill | Simplifying a problem by focusing on relevant details and ignoring unnecessary details |
| Connected topics | Decomposition, algorithms, flowcharts, trace tables, databases, programming |
| Practical focus | Deciding which details matter for the solution |
| Exam relevance | Definition, benefits, examples, decomposition vs abstraction, scenario explanation |

::: tip Learning Focus
Abstraction means focusing on the important details of a problem and ignoring unnecessary details. It helps reduce complexity and makes algorithm design easier.
:::

---

## Detailed explanations and worked examples

Use these sections when you need another explanation or a different example. For a first pass, complete the core route above and then attempt the practice below.

### 3. Key Terms

| English Term | 中文解释 | Exam-style meaning |
|---|---|---|
| Abstraction | 抽象 | Focusing on important details and ignoring unnecessary details |
| Relevant detail | 相关细节 | Detail needed to solve the problem |
| Irrelevant detail | 无关细节 | Detail not needed for the solution |
| Essential information | 关键信息 | Information that must be kept |
| Simplification | 简化 | Making a problem easier to understand or solve |
| Model | 模型 | Simplified representation of a real system |
| Representation | 表示 | How information is shown or described |
| Complexity | 复杂度 | How difficult a problem/system is to understand or manage |
| Decomposition | 分解 | Breaking a problem into smaller sub-problems |
| Algorithm | 算法 | Step-by-step method for solving a problem |
| Data model | 数据模型 | Simplified structure showing data and relationships |
| Generalization | 概括 | Creating a common idea from similar examples |
| Pattern | 模式 | Repeated structure or relationship |
| Interface | 接口 | Simplified way for users/systems to interact with complexity |
| Detail hiding | 细节隐藏 | Hiding unnecessary internal details |
| Assumption | 假设 | Simplifying idea accepted for solving a problem |
| Boundary | 边界 | Limit of what is included in the model/solution |

---

### 4. Concept Explanation

<LangBlock>
<template #cn>

#### 中文讲解

**Abstraction（抽象）** 是 computational thinking 中用来降低复杂度的方法。

它的意思是：

```text
focus on important details
ignore unnecessary details
```

比如设计一个 route-finding app。  
重要的信息可能是：

```text
start location
destination
roads
distance
traffic
speed limit
```

不重要的信息可能是：

```text
building colour
shop window design
tree shape
billboard text
```

因为这些信息不会影响路线计算。

Abstraction 的重点不是“随便删细节”。  
而是判断：

```text
哪些 detail 对解决问题有用
哪些 detail 可以暂时忽略
```

例如设计 login algorithm。  
重要信息是：

```text
username
password
stored username
stored password
whether they match
```

不重要信息是：

```text
button colour
background image
font style
animation effect
```

简单来说：

```text
abstraction = keep what matters, ignore what does not matter
```

</template>

<template #en>

#### English Explanation

**Abstraction** is a computational thinking method used to reduce complexity.

It means:

```text
focus on important details
ignore unnecessary details
```

For example, when designing a route-finding app, important information may include:

```text
start location
destination
roads
distance
traffic
speed limit
```

Unnecessary information may include:

```text
building colour
shop window design
tree shape
billboard text
```

because these details do not affect route calculation.

Abstraction does not mean randomly deleting details.  
It means deciding:

```text
which details are useful for solving the problem
which details can be ignored for now
```

For example, when designing a login algorithm, important information includes:

```text
username
password
stored username
stored password
whether they match
```

Unnecessary information includes:

```text
button colour
background image
font style
animation effect
```

In simple terms:

```text
abstraction = keep what matters, ignore what does not matter
```

</template>
</LangBlock>

---

### 5. What Is Abstraction?

Abstraction is the process of reducing complexity by focusing on relevant details and ignoring unnecessary details.

#### Simple Definition

```text
Abstraction keeps the important details needed to solve a problem and leaves out details that are not needed.
```

#### Example

Problem:

```text
Calculate whether a student passes.
```

Important details:

```text
student score
pass mark
comparison rule
```

Unnecessary details:

```text
student hair colour
desk number
font style on report
classroom wall colour
```

::: tip Exam Phrase
Abstraction reduces complexity by focusing on the important details of a problem and ignoring irrelevant details.
:::

---

### 6. Why Abstraction Is Useful

Abstraction helps because real-world systems contain too much detail.

#### Benefits

| Benefit | Explanation |
|---|---|
| Reduces complexity | fewer details need to be considered |
| Makes problem clearer | focus stays on what matters |
| Helps algorithm design | steps can be based on relevant data |
| Saves time | unnecessary details are not processed |
| Improves communication | simplified models are easier to explain |
| Supports reuse | general ideas can be reused in similar problems |
| Makes testing easier | test important logic instead of irrelevant features |
| Helps modelling | real systems can be represented in simpler forms |

#### Key Idea

A problem becomes easier when irrelevant detail is removed.

---

### 7. Relevant and Irrelevant Details

The most important skill in abstraction is deciding what matters.

#### Relevant Details

Relevant details are needed to solve the problem.

#### Irrelevant Details

Irrelevant details do not affect the solution.

#### Example: Password Strength Checker

Relevant details:

```text
password length
uppercase letters
lowercase letters
digits
special characters
```

Irrelevant details:

```text
screen brightness
keyboard colour
user's favourite food
button animation
```

#### Exam Tip

Always connect the detail to the purpose of the algorithm.

---

### 8. Abstraction vs Decomposition

Students often confuse abstraction and decomposition.

| Concept | Meaning | Main Question |
|---|---|---|
| Decomposition | break a problem into smaller parts | What parts make up the problem? |
| Abstraction | remove unnecessary detail | What details are important? |

#### Example: Online Shop

Decomposition:

```text
login
search products
shopping cart
payment
delivery tracking
```

Abstraction:

```text
keep product name, price, quantity, customer address
ignore product shelf colour, page background image, button animation
```

#### Quick Memory

```text
decomposition = split into parts
abstraction = simplify by detail selection
```

---

### 9. Abstraction and Algorithms

Algorithms need only the details required for solving the problem.

#### Example: Area of Rectangle

Important details:

```text
length
width
formula: area = length * width
```

Unnecessary details:

```text
paper colour
room temperature
person calculating it
```

Algorithm:

```text
INPUT length
INPUT width
area ← length * width
OUTPUT area
```

#### Key Point

Abstraction helps identify the variables and operations needed in the algorithm.

---

### 10. Abstraction and Modelling

A model is a simplified representation of a real system.

#### Example: Weather App

A weather app may model weather using:

```text
temperature
humidity
wind speed
rain chance
location
time
```

It may ignore:

```text
exact shape of each cloud
colour of nearby buildings
number of birds in the sky
```

#### Why?

The model only keeps information useful for weather prediction/display.

#### Exam Phrase

Abstraction is used to create simplified models that include important features and ignore unnecessary details.

---

### 11. Abstraction in Maps

A map is a strong example of abstraction.

#### Road Map Keeps

```text
roads
road names
junctions
distances
landmarks
directions
```

#### Road Map Ignores

```text
every tree
exact building colour
every window
road surface texture
people walking
```

#### Why?

A road map is designed for navigation, not for showing every real-world detail.

#### Key Idea

Different maps use different abstractions depending on purpose.

---

### 12. Abstraction in Databases

A database stores important data about entities.

#### Example: Student Table

Useful fields:

```text
StudentID
Name
DateOfBirth
Class
Email
```

Usually unnecessary for school records:

```text
favourite snack
shoe colour
desk position
hair style
```

#### Link to A3

Database design uses abstraction by deciding:

```text
what entities are important
what attributes are needed
what relationships matter
```

#### Key Idea

A table is not the whole real student.  
It is an abstract representation containing only useful data.

---

### 13. Abstraction in Games

Games use abstraction constantly.

#### Example: Racing Game

Important details:

```text
car speed
position
direction
track boundary
collision
lap time
```

Unnecessary details may include:

```text
every screw in the car engine
exact temperature of each tyre
every leaf beside the track
```

#### Why?

The game keeps enough detail to make gameplay work, but not every real-world detail.

#### Important

More realistic games may include more details, but still not everything.

---

### 14. Abstraction in User Interfaces

A user interface hides complex internal details.

#### Example: Save Button

The user clicks:

```text
Save
```

The system may internally:

```text
check file changes
open file connection
write data
handle errors
update version history
sync to cloud
```

The user does not need to know all internal steps.

#### Key Idea

Interfaces use abstraction to make systems easier to use.

---

### 15. Detail Hiding

Detail hiding means hiding internal complexity.

#### Example: Function

A function may be called:

```text
calculateAverage(scores)
```

The user of the function does not need to know every internal step.

They only need to know:

```text
input = scores
output = average
```

#### Why Useful?

```text
simpler code use
less repeated detail
easier maintenance
clearer program structure
```

#### Programming Link

Functions, libraries, and APIs all use abstraction.

---

### 16. Abstraction and Generalization

Generalization means finding a common pattern from similar cases.

#### Example

Instead of writing separate algorithms:

```text
calculate average for maths
calculate average for English
calculate average for science
```

Use one general algorithm:

```text
calculate average for any list of scores
```

#### Benefit

The same solution can be reused.

#### Key Idea

Abstraction helps move from one specific case to a more general solution.

---

### 17. Abstraction Level

Abstraction can happen at different levels.

#### High-Level Abstraction

```text
process payment
```

This hides many details.

#### Lower-Level Detail

```text
input card number
validate card number
send request to payment provider
receive confirmation
record transaction
```

#### Key Idea

Use the level of detail that matches the task.

Exam answers usually need enough detail to show understanding, but not every implementation detail.

---

### 18. Too Much or Too Little Detail

Good abstraction keeps the right amount of detail.

#### Too Much Detail

Problem becomes complex and hard to solve.

Example:

```text
including button colour in a login algorithm
```

#### Too Little Detail

Important information is missing.

Example:

```text
login algorithm ignores password
```

#### Good Balance

Keep details that affect the logic or output.  
Ignore details that do not affect the solution.

---

### 19. Risk of Bad Abstraction

Bad abstraction can cause wrong solutions.

#### Removing Too Much Detail

A route app ignores traffic.

Result:

```text
route may be unrealistic or slow
```

#### Keeping Too Much Detail

A route app considers every building colour.

Result:

```text
unnecessary complexity
slower design
confusing algorithm
```

#### Key Exam Point

Abstraction is useful, but important details must not be removed.

---

### 20. How to Apply Abstraction

A practical method:

```text
1. Read the problem.
2. Identify the goal.
3. Identify required inputs and outputs.
4. List possible details.
5. Decide which details affect the solution.
6. Ignore details that do not affect the solution.
7. Design the algorithm/model using the relevant details.
```

#### Helpful Questions

```text
Does this detail affect the output?
Is this detail needed for a decision?
Is this detail needed for a calculation?
Is this detail needed for storage?
Can the algorithm work without it?
Would including it make the solution unnecessarily complex?
```

---

### 21. Worked Example: Login System

#### Problem

Check if a user can log in.

#### Important Details

```text
entered username
entered password
stored username
stored password
match or not match
```

#### Unnecessary Details

```text
button colour
font style
background image
screen size
animation
```

#### Abstracted Algorithm

```text
INPUT username
INPUT password

IF username = storedUsername AND password = storedPassword THEN
    OUTPUT "Access granted"
ELSE
    OUTPUT "Access denied"
ENDIF
```

#### Explanation

The algorithm keeps the details needed to check login and ignores visual details that do not affect access.

---

### 22. Worked Example: Route Planning

#### Problem

Find a route from one place to another.

#### Important Details

```text
start point
destination
roads
distances
traffic
road closures
travel mode
```

#### Unnecessary Details

```text
building colours
shop signs
tree shapes
car paint colours
cloud shapes
```

#### Explanation

The route algorithm needs details that affect travel time or path choice.  
It ignores details that do not affect navigation.

---

### 23. Worked Example: Grade Calculator

#### Problem

Calculate a student's grade from marks.

#### Important Details

```text
marks
total mark
percentage
grade boundaries
```

#### Unnecessary Details

```text
student's favourite colour
classroom temperature
paper colour
chair number
```

#### Algorithm

```text
INPUT mark
IF mark >= 80 THEN
    OUTPUT "A"
ELSE IF mark >= 60 THEN
    OUTPUT "B"
ELSE IF mark >= 50 THEN
    OUTPUT "C"
ELSE
    OUTPUT "Fail"
ENDIF
```

#### Abstraction

Only marks and grade boundaries are needed.

---

### 24. Worked Example: Library Search

#### Problem

Search for a book in a library system.

#### Important Details

```text
book title
author
ISBN
availability
location/shelf
```

#### Unnecessary Details

```text
cover colour if not searched
exact weight of book
font on cover
number of pages if not needed
```

#### Explanation

The system keeps information needed to find and borrow the book.  
It does not need every physical detail.

---

### 25. Worked Example: Game Collision

#### Problem

Check if a player hits an enemy.

#### Important Details

```text
player position
enemy position
player size/hitbox
enemy size/hitbox
collision rule
```

#### Unnecessary Details

```text
player costume colour
background music
cloud shape
menu font
```

#### Explanation

Collision detection abstracts game objects as positions and hitboxes, not full real-world bodies.

---

### 26. Worked Example: Shopping Discount

#### Problem

Calculate final price after discount.

#### Important Details

```text
original price
membership status
discount rate
minimum spending threshold
tax if required
```

#### Unnecessary Details

```text
product shelf location
cashier name
store wall colour
shopping bag colour
```

#### Algorithm Idea

```text
INPUT price
INPUT isMember

IF isMember = true THEN
    discount ← price * 0.10
ELSE
    discount ← 0
ENDIF

finalPrice ← price - discount
OUTPUT finalPrice
```

#### Explanation

Only the data affecting final price is kept.

---

### 27. Worked Example: Attendance System

#### Problem

Record whether students are present.

#### Important Details

```text
student ID
student name
date
attendance status
class
teacher
```

#### Unnecessary Details

```text
student hairstyle
desk colour
weather outside
teacher's shoe colour
```

#### Explanation

The system abstracts students into records with fields needed for attendance, not all real-life details.

---

### 28. Abstraction in Exam Answers

When asked about abstraction, do not only say:

```text
it makes things simple
```

This is too vague.

#### Stronger Answer

```text
Abstraction reduces complexity by keeping only the details needed for the solution and ignoring irrelevant details.
```

#### Scenario-Based Answer

```text
For a login system, the username and password are important because they determine whether access is allowed. The colour of the login button can be ignored because it does not affect the login logic.
```

#### Best Structure

```text
1. Define abstraction.
2. Identify important details.
3. Identify ignored details.
4. Explain why ignoring them is useful.
```

---

### 29. Scenario Answer Bank

#### If Asked: “Define abstraction”

```text
Abstraction is focusing on the important details of a problem and ignoring unnecessary details.
```

#### If Asked: “Why is abstraction useful?”

```text
Abstraction reduces complexity because the algorithm only needs to consider details that affect the solution.
```

#### If Asked: “Identify relevant details”

```text
The relevant details are [detail 1], [detail 2], and [detail 3] because they affect the required output or decision.
```

#### If Asked: “Identify irrelevant details”

```text
The irrelevant details are [detail 1] and [detail 2] because they do not affect the algorithm's logic or output.
```

#### If Asked: “Difference from decomposition”

```text
Decomposition breaks the problem into smaller parts, while abstraction removes unnecessary details and keeps the important information.
```

---

### 30. Common Misconceptions

| Mistake | Why it is wrong | Better understanding |
|---|---|---|
| Abstraction means deleting random details | Important details must be kept | remove only irrelevant details |
| Abstraction and decomposition are the same | They solve complexity differently | abstraction filters details; decomposition splits parts |
| Abstraction makes answers vague | Good abstraction is focused and clear | keep relevant logic |
| All details should be removed | then solution may be wrong | keep details that affect output |
| No details should be removed | problem remains too complex | ignore irrelevant details |
| Visual details always matter | not for logic unless specified | depends on purpose |
| Abstraction is only for diagrams | used in algorithms, databases, UI, programming | broad CT concept |
| A model is the same as reality | model is simplified representation | it leaves out details |
| Abstraction always improves accuracy | bad abstraction can remove needed info | choose carefully |
| One abstraction fits every purpose | purpose decides what matters | different tasks need different details |

---

## 31. Guided Practice

### Practice 1: Define

What is abstraction?

<details>
<summary>Suggested Answer</summary>

Abstraction is focusing on important details and ignoring unnecessary details.

</details>

---

### Practice 2: Relevant Detail

For a route planning app, is road distance relevant?

<details>
<summary>Suggested Answer</summary>

Yes. Road distance affects the route and travel time.

</details>

---

### Practice 3: Irrelevant Detail

For a route planning app, is the colour of each building usually relevant?

<details>
<summary>Suggested Answer</summary>

No. Building colour does not usually affect route calculation.

</details>

---

### Practice 4: Abstraction or Decomposition?

Breaking an online shop into login, cart, payment, and delivery is abstraction or decomposition?

<details>
<summary>Suggested Answer</summary>

Decomposition, because the problem is being split into smaller parts.

</details>

---

### Practice 5: Bad Abstraction

A login algorithm ignores password and only checks username. What is the problem?

<details>
<summary>Suggested Answer</summary>

Too much important detail has been removed. The password is necessary for correct login logic and security.

</details>

---

## 32. Independent Practice

### Question 1 (Review)

[Review: Define abstraction](../exam-practice/b1-practice#review-fd7c9290eb). Attempt the linked question again from memory before checking the explanation. This returns to the original exercise rather than introducing a new question.

---

### Question 2

Explain two benefits of abstraction.

### Question 3

Explain the difference between abstraction and decomposition.

### Question 4

For a password strength checker, identify four relevant details and two irrelevant details.

### Question 5

For a map app, identify four relevant details and three irrelevant details.

### Question 6

Explain why a database table is an example of abstraction.

### Question 7

Explain how abstraction helps algorithm design.

### Question 8

Give an example where removing too much detail causes a wrong solution.

### Question 9

Give an example where keeping too much detail makes a problem unnecessarily complex.

### Question 10

Explain how functions use abstraction in programming.

---

## 33. Exam-style Questions

### Question 1 [4 marks]

Define abstraction and explain why it is useful.

<details>
<summary>Mark Scheme Style Answer</summary>

Abstraction is focusing on the important details of a problem and ignoring unnecessary details. It is useful because it reduces complexity and allows the algorithm or model to focus only on information needed to solve the problem.

</details>

---

### Question 2 [5 marks]

A login system checks whether a user should be allowed access. Identify two relevant and two irrelevant details.

<details>
<summary>Mark Scheme Style Answer</summary>

Relevant details include the entered username and entered password because they determine whether access should be granted. Stored username and stored password are also relevant for comparison. Irrelevant details include the colour of the login button and the background image because they do not affect the login logic.

</details>

---

### Question 3 [6 marks]

Distinguish between abstraction and decomposition using a route planning app example.

<details>
<summary>Mark Scheme Style Answer</summary>

Decomposition breaks the route planning app into smaller parts, such as getting the start location, getting the destination, finding possible routes, calculating travel time, and displaying the route. Abstraction focuses on the relevant details needed for route planning, such as roads, distance, traffic, and road closures, while ignoring irrelevant details such as building colour or tree shape. Decomposition splits the problem, while abstraction filters the details.

</details>

---

### Question 4 [6 marks]

Explain how abstraction can help when designing an algorithm for a grade calculator.

<details>
<summary>Mark Scheme Style Answer</summary>

Abstraction helps by identifying the details needed for the algorithm, such as the student's mark, total mark, percentage, and grade boundaries. Irrelevant details such as paper colour, classroom temperature, or the student's hairstyle can be ignored. This reduces complexity and allows the algorithm to focus on comparing the mark with grade boundaries and outputting the correct grade.

</details>

---

### Question 5 [6 marks]

Explain one risk of using abstraction poorly.

<details>
<summary>Mark Scheme Style Answer</summary>

A risk of poor abstraction is that important details may be removed. For example, if a route planning app ignores traffic or road closures, it may suggest a route that is slow or impossible. Abstraction should remove irrelevant details, but it must keep information that affects the output or correctness of the solution.

</details>

---

## 34. Practice task
### Activity 1: Keep or Ignore

Use this scenario:

```text
Design a school attendance system.
```

Sort these details into relevant and irrelevant:

```text
student ID
student name
date
attendance status
desk colour
student shoe size
teacher name
weather
class
```

---

### Activity 2: Abstraction vs Decomposition Sort

Classify each statement:

```text
split game into scoring and movement
ignore background colour in score calculation
split shop into cart and payment
ignore product shelf colour for online checkout
split library system into books and loans
ignore book cover colour when searching by ISBN
```

---

### Activity 3: Model the System

Choose one system:

```text
map app
login system
library system
shopping discount calculator
game collision system
```

List:

```text
important details
ignored details
why each ignored detail is unnecessary
one risk if an important detail is removed
```

---

## 35. Independent practice
### Independent practice part A: Concept Explanation

In 6-8 sentences, explain what abstraction is and why it is useful in computational thinking.

---

### Independent practice part B: Scenario Table

Choose three systems and complete:

```text
system
important details
unnecessary details
reason for ignoring those details
risk of removing too much detail
```

Suggested systems:

```text
login system
route planner
grade calculator
library search
game collision
shopping discount
attendance system
```

---

### Independent practice part C: Compare

Explain the difference between decomposition and abstraction using your own example.

---

### Independent practice part D: Misconception Correction

Correct these statements:

```text
Abstraction means removing all details.
Abstraction and decomposition are exactly the same.
Irrelevant details are the same for every problem.
A model must include every detail of the real world.
Abstraction is only useful for diagrams, not algorithms.
```

---

## 36. One-page Revision Summary

| Point | Summary |
|---|---|
| Abstraction | Focus on important details and ignore unnecessary details |
| Main benefit | Reduces complexity |
| Relevant detail | Affects solution/output/decision |
| Irrelevant detail | Does not affect solution |
| Model | Simplified representation of reality |
| Detail hiding | Hiding internal complexity |
| Generalization | Creating reusable common idea |
| Algorithm link | Helps choose variables and steps |
| Database link | Tables store only needed attributes |
| UI link | Hides internal complexity from users |
| Map example | Keeps roads/distance; ignores building colour |
| Login example | Keeps username/password; ignores button colour |
| Risk | Removing important details causes wrong solution |
| Decomposition vs abstraction | split problem vs remove detail |
| Exam phrase | Abstraction reduces complexity by keeping only details needed for the solution and ignoring irrelevant details |

---

## 37. Quick Self-test

Before moving on, students should be able to answer these:

1. What is abstraction?
2. Why is abstraction useful?
3. What is a relevant detail?
4. What is an irrelevant detail?
5. How is abstraction different from decomposition?
6. Give two relevant details for a login system.
7. Give two irrelevant details for a login algorithm.
8. Why is a map an example of abstraction?
9. What can go wrong if too much detail is removed?
10. How does abstraction help algorithm design?
