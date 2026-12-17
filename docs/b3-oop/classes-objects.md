---
outline: [2, 2]
---

# Classes and Objects

## Start here: class is the blueprint, object is the thing

[Run two files](#run-example) · [Try it](#independent-practice) · [Detailed explanations](#detailed-explanations-and-worked-examples) · [Find the syllabus skill](../course-overview/syllabus-checklist)

**Interactive** · [Update an object](../interactive-demos/oop-object-interaction-demo#interactive-demo) · [Compare two references](../interactive-demos/object-reference-demo#interactive-demo) · [Explore inheritance (HL implementation)](../interactive-demos/inheritance-demo#interactive-demo)

A class describes what objects of that type should have and do.

An object is an actual instance created from a class. Students should first separate the idea of a class from the idea of an object.

In exam or code-reading questions, the key skill is identifying the class, the object, the attributes, and how dot notation is used.

---

## Class vs object

| Idea | Simple meaning | Example |
|---|---|---|
| Class | a blueprint or template | Student |
| Object | one actual item created from a class | student1 |
| Attribute / state | data stored inside an object | name, age, score |
| Method / behaviour | action an object can perform | setName(), getScore() |
| Dot notation | way to access an object's attributes or methods | student1.name or student1.getScore() |

---

## Object creation workflow

1. Define a class.
   Write the blueprint for this type of object.
2. Decide what attributes the class needs.
   Choose the data each object should store.
3. Create an object from the class.
   Use the class to make one actual instance.
4. Store values inside the object.
   Give the object's attributes specific values.
5. Use dot notation or methods to access the object.
   Read or change the object through its reference name.
6. Trace how the object's state changes when methods are called.
   Update the current attribute values step by step.

---

## Core checklist

By the end of this page, you should be able to:

- explain what a class is
- explain what an object is
- distinguish a class from an object
- identify attributes / state in a simple class
- identify methods / behaviour in a simple class
- explain what instantiation means at a simple level
- read simple dot notation
- trace basic changes to an object's state

---

## Code-reading pattern

When reading OOP code, use this order:

1. Find the class name.
2. Identify the attributes.
3. Identify the methods.
4. Find where an object is created.
5. Track the object's current attribute values.
6. Read method calls in order.
7. Update the object's state after each method call.
8. Use dot notation carefully.

---

## Common mistakes

- confusing the class with an object
- saying the class stores the data for one specific object
- forgetting that many objects can be created from one class
- confusing an attribute with a method
- forgetting that object state can change
- reading dot notation in the wrong direction
- describing code generally instead of identifying the actual object
- mixing up object name and class name

---

## OOP principles and the SL boundary

**B3.1.1 — SL core.** Understand classes, objects, encapsulation, inheritance and polymorphism, and evaluate when OOP helps. SL programming questions require at most a single class; understanding a multi-class example does not make full inheritance implementation an SL coding requirement.

- **Inheritance:** a specialized class can reuse and extend a more general class. An ElectricBike can be a kind of Vehicle.
- **Polymorphism:** the same operation can produce behaviour appropriate to the actual object. Calling `move()` on a Bike and a Boat can use different implementations.
- **Encapsulation:** group state and behaviour and control how state changes, for example checking a withdrawal before changing a balance.

Consider an existing program with Vehicle objects referring to Bike and Boat instances. Both provide `move()`, but the bike moves along a path and the boat moves across water. A caller can request movement through the common operation without choosing the implementation itself. Recognizing this is the SL conceptual task; writing the hierarchy is [optional HL implementation practice](../extension-hl-programming/inheritance-polymorphism).

OOP can help when a program has many entities with their own state and behaviour. It can support reuse, maintainability and controlled updates. For a short one-off calculation, classes may add unnecessary structure. Inheritance also couples a subclass to its parent, so a poorly chosen hierarchy can make later changes harder.

**Practice:** Evaluate using OOP for a library system that tracks many book copies, and contrast it with a short script converting one temperature.

<details><summary>Answer</summary>

Book-copy objects can keep each copy's identifier and loan state separate, with methods controlling valid changes. This fits repeated entities and ongoing maintenance. A small temperature conversion can be clearer as a simple function; a hierarchy is unlikely to add useful behaviour. The choice depends on the task, not on OOP always being superior.

</details>

---

<details>
<summary>Lesson goals and syllabus mapping</summary>

### 1. Lesson Goals

By the end of this lesson, students should be able to:

- explain what a **class** is
- explain what an **object** is
- distinguish clearly between a class and an object
- describe a class as a blueprint and an object as an instance
- identify attributes and methods in a simple class
- create objects from a Java class using `new`
- call object methods using dot notation
- trace the state of different objects
- explain why many objects can be created from the same class
- answer exam-style questions about classes and objects

### 2. Syllabus Mapping

| Item | Detail |
|---|---|
| Unit | B3 Object-Oriented Programming |
| Label | SL Core, with Java support |
| Main skill | Understanding class-object relationship |
| Connected topics | Variables, data types, methods, constructors, encapsulation, UML |
| Programming language focus | Java |
| Exam relevance | OOP vocabulary, Java class reading, object state tracing, class vs object explanation |

::: tip Learning Focus
If students confuse **class** and **object**, every later OOP topic becomes difficult. This page is the foundation of the whole B3 unit.
:::

</details>

## Detailed explanations and worked examples

Ready to try it? [Go to independent practice](#independent-practice). If you need another explanation or a worked example, keep reading.

### 3. Key Terms

| English Term | 中文解释 | Exam-style meaning |
|---|---|---|
| Class | 类 | A blueprint/template used to create objects |
| Object | 对象 | An instance created from a class |
| Instance | 实例 | Another word for an object created from a class |
| Attribute | 属性 | Data stored inside an object |
| Method | 方法 | Behaviour/action that an object can perform |
| State | 状态 | The current values of an object's attributes |
| Behaviour | 行为 | What an object can do through methods |
| Object-oriented programming | 面向对象编程 | A programming approach based on classes and objects |
| Instantiate | 实例化 | To create an object from a class |
| `new` | Java 创建对象关键字 | Java keyword used to create a new object |
| Dot notation | 点符号调用 | Syntax used to access methods or members, such as `s1.getName()` |
| Reference variable | 引用变量 | A variable that refers to an object |

---

### 4. Concept Explanation

<LangBlock>
<template #cn>

#### 中文讲解

**Class（类）** 是创建对象的蓝图或模板。  
**Object（对象）** 是根据 class 创建出来的具体实例。

可以这样理解：

```text
Class = 蓝图 / 模板
Object = 根据蓝图创建出来的具体东西
```

例如：

```text
Class: Student
Objects: Alice, Ben, Clara
```

`Student` 这个 class 可以规定每个学生对象应该有什么数据和行为：

```text
attributes:
- name
- mark

methods:
- getName()
- getMark()
- hasPassed()
```

然后我们可以创建很多个 Student 对象：

```text
Alice: name = "Alice", mark = 85
Ben: name = "Ben", mark = 42
Clara: name = "Clara", mark = 90
```

这些对象来自同一个 class，但是它们可以有不同的 attribute values。

学习 class 和 object 的关键是：

1. class 是设计，不是具体数据本身
2. object 是根据 class 创建出来的具体实例
3. object 有自己的 attribute values
4. method 是 object 可以执行的行为
5. 同一个 class 可以创建很多个 object

</template>

<template #en>

#### English Explanation

A **class** is a blueprint or template used to create objects.  
An **object** is a specific instance created from a class.

You can understand it like this:

```text
Class = blueprint / template
Object = actual thing created from the blueprint
```

For example:

```text
Class: Student
Objects: Alice, Ben, Clara
```

The `Student` class can define what data and behaviour each student object should have:

```text
attributes:
- name
- mark

methods:
- getName()
- getMark()
- hasPassed()
```

Then many Student objects can be created:

```text
Alice: name = "Alice", mark = 85
Ben: name = "Ben", mark = 42
Clara: name = "Clara", mark = 90
```

These objects are created from the same class, but they can have different attribute values.

The key ideas are:

1. a class is a design, not one specific piece of data
2. an object is a specific instance created from a class
3. each object has its own attribute values
4. methods are behaviours that objects can perform
5. one class can be used to create many objects

</template>
</LangBlock>

---

### 5. Real-life Analogy: Blueprint and Houses

A class is like a house blueprint.

```text
Blueprint: describes what a house should have
House object: one actual house built from the blueprint
```

| OOP Idea | House Analogy |
|---|---|
| Class | House blueprint |
| Object | One actual house |
| Attribute | address, number of rooms, colour |
| Method | openDoor(), turnOnLights() |
| State | current colour, current owner, current lights on/off |

Many houses can be built from the same blueprint, but each house can have different values.

Example:

| Object | Address | Colour | Rooms |
|---|---|---|---:|
| house1 | 12 Green Street | White | 4 |
| house2 | 8 Lake Road | Blue | 3 |
| house3 | 25 Hill Avenue | Grey | 5 |

::: info Scenario Link
The blueprint does not live in the house. It describes how houses should be built. In the same way, a class describes what objects should contain and do.
:::

---

### 6. Class vs Object

| Class | Object |
|---|---|
| Blueprint/template | Actual instance |
| Defines attributes and methods | Has actual attribute values |
| Does not represent one specific item | Represents one specific item |
| Written once | Can be created many times |
| Example: `Student` | Example: Alice as a Student object |

#### Class example

```text
Class: Student
Object 1: Alice
Object 2: Ben
Object 3: Clara
```

#### Exam-friendly sentence

A class is a blueprint that defines the attributes and methods of objects. An object is an instance of a class with its own attribute values.

---

### 7. First Java Class Example

A Java class can describe a Student.

#### Student.java

<p id="run-example"><em>Companion file · Student.java</em></p>

```java
public class Student {
    String name;
    int mark;

    public void displayInfo() {
        System.out.println(name + " scored " + mark);
    }
}
```

#### Explanation

| Code | Meaning |
|---|---|
| `public class Student` | Defines a class called `Student` |
| `String name;` | Attribute storing student name |
| `int mark;` | Attribute storing student mark |
| `displayInfo()` | Method that outputs student information |

At this stage, the attributes are not private yet. Encapsulation will be improved later.

---

### 8. Object example: Creating Objects from a Class

A class alone is only the blueprint. To create an object, Java uses `new`.

#### TestStudent.java

Save the class above as `Student.java` and the program below as `TestStudent.java` in the same folder. Keep this pair in its own folder so later versions of `Student` cannot replace it. The test class provides a place to run the example. The only class you are modelling is `Student`.

*Run TestStudent.java with Student.java*

```java
public class TestStudent {
    public static void main(String[] args) {
        Student s1 = new Student();

        s1.name = "Alice";
        s1.mark = 85;

        s1.displayInfo();
    }
}
```

#### Compile and run

In that folder, compile both files, then run the class containing `main`.

```sh
javac Student.java TestStudent.java
java TestStudent
```

#### Output

```text
Alice scored 85
```

#### Explanation

| Code | Meaning |
|---|---|
| `Student s1` | Declares a reference variable called `s1` |
| `new Student()` | Creates a new Student object |
| `s1.name = "Alice";` | Sets the object's name attribute |
| `s1.mark = 85;` | Sets the object's mark attribute |
| `s1.displayInfo();` | Calls the object's method |

---

### 9. State change example: Object State Table

The **state** of an object means the current values of its attributes.

#### Code

*Inside main · fragment*

```java
Student s1 = new Student();

s1.name = "Alice";
s1.mark = 85;
```

#### Object State

| Object | name | mark |
|---|---|---:|
| s1 | Alice | 85 |

If the mark changes:

*Inside main · fragment*

```java
s1.mark = 90;
```

New state:

| Object | name | mark |
|---|---|---:|
| s1 | Alice | 90 |

::: tip Trace Skill
In OOP, students should trace object state, not only local variable values.
:::

---

### 10. Object example: Creating Multiple Objects

One class can create many objects.

#### Java Code

*Run TestStudents.java with Student.java*

```java
public class TestStudents {
    public static void main(String[] args) {
        Student s1 = new Student();
        Student s2 = new Student();

        s1.name = "Alice";
        s1.mark = 85;

        s2.name = "Ben";
        s2.mark = 42;

        s1.displayInfo();
        s2.displayInfo();
    }
}
```

#### Output

```text
Alice scored 85
Ben scored 42
```

#### Object State Table

| Object | name | mark |
|---|---|---:|
| s1 | Alice | 85 |
| s2 | Ben | 42 |

Although `s1` and `s2` are both Student objects, they store different values.

---

### 11. Attributes and Methods Preview

A class usually contains:

```text
attributes + methods
```

#### Attribute example

Attributes store data about an object.

For a Student:

*Inside main · fragment*

```java
String name;
int mark;
```

These describe the student's state.

#### Method example

Methods describe what an object can do.

*Class member · outside main*

```java
public void displayInfo() {
    System.out.println(name + " scored " + mark);
}
```

This method outputs information about the object.

#### Simple Summary

| Part | Question Answered | Example |
|---|---|---|
| Attribute | What data does the object store? | `name`, `mark` |
| Method | What can the object do? | `displayInfo()` |

---

### 12. Improved Student Example with Constructor Preview

Later, students will learn constructors in detail. For now, preview this idea:

*Companion file · Student.java*

```java
public class Student {
    String name;
    int mark;

    public Student(String studentName, int studentMark) {
        name = studentName;
        mark = studentMark;
    }

    public void displayInfo() {
        System.out.println(name + " scored " + mark);
    }
}
```

Now object creation can provide initial values:

*Inside main · fragment*

```java
Student s1 = new Student("Alice", 85);
Student s2 = new Student("Ben", 42);
```

#### Object State Table

| Object | name | mark |
|---|---|---:|
| s1 | Alice | 85 |
| s2 | Ben | 42 |

::: warning Preview Only
The constructor will be explained fully in the Constructors page. Here, students only need to understand that it helps create an object with starting values.
:::

---

### 13. Dot Notation

Java uses dot notation to access an object's attributes or methods.

*Inside main · fragment*

```java
s1.name = "Alice";
s1.displayInfo();
```

| Code | Meaning |
|---|---|
| `s1.name` | Access the `name` attribute of object `s1` |
| `s1.mark` | Access the `mark` attribute of object `s1` |
| `s1.displayInfo()` | Call the `displayInfo` method of object `s1` |

#### Dot notation example

*Inside main · fragment*

```java
s1.displayInfo();
```

means:

```text
Ask object s1 to run its displayInfo method.
```

If there is also `s2`, then:

*Inside main · fragment*

```java
s2.displayInfo();
```

uses the state of `s2`, not `s1`.

---

### 14. State change example: Method Uses Object State

#### Code

*Inside main · fragment*

```java
Student s1 = new Student();
Student s2 = new Student();

s1.name = "Alice";
s1.mark = 85;

s2.name = "Ben";
s2.mark = 42;

s1.displayInfo();
s2.displayInfo();
```

#### Why Are Outputs Different?

The same method `displayInfo()` is defined in the class, but each object has its own attribute values.

| Method Call | Object Used | name | mark | Output |
|---|---|---|---:|---|
| `s1.displayInfo()` | s1 | Alice | 85 | Alice scored 85 |
| `s2.displayInfo()` | s2 | Ben | 42 | Ben scored 42 |

---

### 15. Object Reference Variables

When Java creates an object:

*Inside main · fragment*

```java
Student s1 = new Student();
```

`s1` is not the object itself in a simple “box value” way. It is a reference variable that refers to the object.

A beginner-friendly way to think:

```text
s1 points to one Student object
```

If you create another object:

*Inside main · fragment*

```java
Student s2 = new Student();
```

Then:

```text
s2 points to another Student object
```

This is why each object can have its own values.

---

## 16. Common Mistakes

| Mistake | Why it is a problem | Better habit |
|---|---|---|
| Saying class and object are the same | They are different concepts | Class is blueprint, object is instance |
| Creating a class but no object | No actual object exists to use | Use `new ClassName()` |
| Forgetting `new` | Object is not created | Use `Student s1 = new Student();` |
| Confusing class name and object name | `Student` is class, `s1` is object reference | Label them separately |
| Thinking all objects share same values | Each object has its own state | Use object state tables |
| Calling method on class instead of object | Non-static method belongs to object | Use `s1.displayInfo()` |
| Forgetting parentheses for method call | Java needs `()` to call method | Write `displayInfo()` |
| Direct public attributes everywhere | Weak encapsulation | Later use `private` and getters/setters |
| Naming class with lowercase | Java convention broken | Use `Student`, `BankAccount` |
| Naming object reference with uppercase | Confusing style | Use `s1`, `student1`, `account1` |

---

## 17. Guided Practice

### Practice 1: Class or Object?

Classify each item as class or object.

| Item | Class or Object? |
|---|---|
| `Car` |
| my father's car |
| `Student` |
| Alice as a student |
| `BankAccount` |
| Jerome's bank account |

<details>
<summary>Suggested Answer</summary>

| Item | Class or Object? |
|---|---|
| `Car` | Class |
| my father's car | Object |
| `Student` | Class |
| Alice as a student | Object |
| `BankAccount` | Class |
| Jerome's bank account | Object |

</details>

---

### Practice 2: Identify Attributes and Methods

For a `Book` class, classify these as attributes or methods.

```text
title
author
numberOfPages
displayInfo()
borrow()
returnBook()
```

<details>
<summary>Suggested Answer</summary>

| Item | Attribute or Method? |
|---|---|
| `title` | Attribute |
| `author` | Attribute |
| `numberOfPages` | Attribute |
| `displayInfo()` | Method |
| `borrow()` | Method |
| `returnBook()` | Method |

Attributes store data. Methods describe behaviour.

</details>

---

### Practice 3: Object State

Given:

*Inside main · fragment*

```java
Student s1 = new Student();

s1.name = "Clara";
s1.mark = 90;
s1.mark = 95;
```

What is the final state of `s1`?

<details>
<summary>Suggested Answer</summary>

| Object | name | mark |
|---|---|---:|
| s1 | Clara | 95 |

The final assignment changes the mark from 90 to 95.

</details>

---

### Practice 4: Predict Output

Given the `Student` class with `displayInfo()`:

*Inside main · fragment*

```java
Student s1 = new Student();
Student s2 = new Student();

s1.name = "Alice";
s1.mark = 85;

s2.name = "Ben";
s2.mark = 42;

s2.displayInfo();
s1.displayInfo();
```

<details>
<summary>Suggested Answer</summary>

Output:

```text
Ben scored 42
Alice scored 85
```

The method calls happen in the order written.

</details>

---

### Practice 5: Find the Mistake

*Debugging exercise · fragment*

```java
Student s1;
s1.name = "Alice";
```

What is wrong?

<details>
<summary>Suggested Answer</summary>

`Student s1;` declares a reference variable, but it does not create a Student object.

Correct:

*Inside main · fragment*

```java
Student s1 = new Student();
s1.name = "Alice";
```

</details>

---

## 18. Independent practice {#independent-practice}

### B3.1.1 · Decide when a class helps {#practice-b3-1-1}

A museum has 60 audio guides. Each guide has its own ID, battery percentage and loan status. Visitors borrow and return them. A separate calculator converts minutes to seconds once. Evaluate the use of classes for each task. Explain how a future guide with a screen might reuse and vary the original behaviour.

<details>
<summary>Check your decision against the two tasks</summary>

Model one `AudioGuide` class and create one object for each physical device. Each object has its own state. A public `borrow()` method can check a private loan flag before changing it. If G1 is borrowed, G2 must remain available. This is a useful test of state separation.

A screen-equipped guide could inherit common behaviour and provide its own version of `play()`. Calling `play()` on each type could then produce different behaviour. This illustrates inheritance and polymorphism. You only need to explain the principles here.

Writing and testing extra classes takes time. The museum benefits from applying the same rules across many changing objects. For a one-off calculation, a method returning `minutes * 60` is easier to follow.

</details>

---

## 19. Exam-style Questions

<a id="review-39d594ff3c"></a>

### Question 1 [4 marks]

Distinguish between a class and an object.

<details>
<summary>Mark Scheme Style Answer</summary>

A class is a blueprint or template that defines the attributes and methods that objects of that type will have. An object is an instance created from a class. The class describes the structure and behaviour, while the object has actual values for its attributes. For example, `Student` can be a class, while Alice as a student is an object.

</details>

---

### Question 2 [4 marks]

A game has a class called `Player`.

State two possible attributes and two possible methods for this class.

<details>
<summary>Mark Scheme Style Answer</summary>

Possible attributes:

```text
name
score
health
level
```

Possible methods:

```text
move()
attack()
takeDamage()
displayScore()
```

Attributes store data about the player. Methods describe actions the player can perform.

</details>

---

### Question 3 [5 marks]

Explain why a program may create several objects from the same class.

<details>
<summary>Mark Scheme Style Answer</summary>

A class defines a common structure, but many different objects can be created from it. Each object can have its own attribute values while sharing the same methods defined by the class. For example, several `Student` objects can all have a name and mark, but one object may represent Alice with mark 85 and another may represent Ben with mark 42.

</details>

---

### Question 4 [6 marks]

Trace the object states after the following code.

*Inside main · fragment*

```java
Student s1 = new Student();
Student s2 = new Student();

s1.name = "Alice";
s1.mark = 80;

s2.name = "Ben";
s2.mark = 60;

s1.mark = 90;
```

<details>
<summary>Mark Scheme Style Answer</summary>

Final object state:

| Object | name | mark |
|---|---|---:|
| s1 | Alice | 90 |
| s2 | Ben | 60 |

`s1.mark` changes from 80 to 90. `s2` is a separate object, so its mark remains 60.

</details>

---

### Question 5 [6 marks]

A student says: “A class is the same thing as an object.” Explain why this is incorrect.

<details>
<summary>Mark Scheme Style Answer</summary>

This is incorrect because a class is a blueprint or template, not a specific object. It defines what attributes and methods objects will have. An object is an actual instance created from the class and has real attribute values. One class can be used to create many objects. For example, `Student` is a class, while Alice and Ben can be two different Student objects.

</details>

---

## 20. One-page Revision Summary

| Point | Summary |
|---|---|
| Class | Blueprint/template |
| Object | Instance created from a class |
| Instance | Another word for object |
| Attribute | Data stored in an object |
| Method | Behaviour/action of an object |
| State | Current values of object attributes |
| `new` | Creates a new object |
| Dot notation | Used to access object members, such as `s1.displayInfo()` |
| Multiple objects | One class can create many objects |
| Object state table | Shows different values stored in each object |
| Class name convention | Starts with uppercase, such as `Student` |
| Object reference convention | Usually lowercase, such as `student1` |
| Exam phrase | A class defines the structure and behaviour; an object is a specific instance with its own values |

---

## 21. Quick Self-test

Answer from memory, then check your reasoning.

1. What is a class?
2. What is an object?
3. What does `new` do in Java?
4. Why do different objects from the same class have different states?

<details>
<summary>Check your answers</summary>

1. A class defines fields and methods for a type of object.
2. An object is an instance of a class with its own identity.
3. In an object creation expression, `new` creates an instance and invokes the chosen constructor.
4. Each object has its own instance fields. Constructors and later calls can give them different values.

</details>
