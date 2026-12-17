---
outline: [2, 2]
---

# Constructors

## Start here: constructors set up new objects

[Run two files](#run-example) · [Try it](#independent-practice) · [Detailed explanations](#detailed-explanations-and-worked-examples) · [Find the syllabus skill](../course-overview/syllabus-checklist)

A constructor is a special method used when an object is created.

It usually gives initial values to the object's attributes.

Constructor parameters allow different objects to start with different values. Connect constructors to object creation and object state: after the constructor runs, the new object has its starting attribute values.

---

## Constructor vs method

| Idea | Constructor | Normal method |
|---|---|---|
| Main purpose | sets up a new object | performs an action after the object exists |
| When it runs | when an object is created | when the method is called |
| Name | often matches the class name, depending on language | has its own method name |
| Return value | usually no explicit return value | may or may not return a value |
| Common use | initialize attributes | update, calculate, display, or return data |

---

## Object creation workflow

Use this route when reading constructor code:

| Step | What to do | Why it matters |
|---:|---|---|
| 1 | Define the class. | The class describes the type of object. |
| 2 | Decide which attributes each object needs. | Attributes store the object's state. |
| 3 | Write a constructor with parameters if starting values are needed. | Parameters allow different starting values. |
| 4 | Create a new object. | In Java, this uses `new`. |
| 5 | Pass values into the constructor. | These values become constructor arguments. |
| 6 | Store those values in the object's attributes. | This initializes the object state. |
| 7 | Use methods to read or change the object state later. | Constructors set up the object; methods use it afterwards. |

---

## Core checklist

By the end of this page, you should be able to:

- explain what a constructor is
- explain when a constructor runs
- explain how constructors initialize attributes
- distinguish a constructor from a normal method
- identify constructor parameters
- trace values passed into a constructor
- explain how object state is set when an object is created
- read simple constructor code

---

## Constructor code-reading pattern

When reading constructor code, use this order:

1. Find the class name.
2. Find the attributes.
3. Find the constructor.
4. Identify the constructor parameters.
5. Match each parameter to the attribute it initializes.
6. Find where the object is created.
7. Track the values passed into the constructor.
8. Write the initial object state after creation.

---

## Common mistakes

- thinking a constructor is called repeatedly like a normal method
- forgetting that constructors run when objects are created
- confusing constructor parameters with attributes
- not tracking the values passed into the constructor
- thinking all objects created from the same class must have the same state
- confusing the class name with the object name
- ignoring `this` or `self` when it is used to refer to the current object
- saying the constructor creates the class instead of creating an object from the class

---

<details>
<summary>Lesson goals and syllabus mapping</summary>

### 1. Lesson Goals

By the end of this lesson, students should be able to:

- explain what a constructor is
- explain when a constructor runs
- distinguish a constructor from a normal method
- write a no-argument constructor in Java
- write a parameterized constructor in Java
- use constructor parameters to initialize attributes
- explain the purpose of the `this` keyword
- create objects using constructors
- trace object state after constructor calls
- identify common constructor errors
- answer exam-style questions about constructors and object initialization

### 2. Syllabus Mapping

| Item | Detail |
|---|---|
| Unit | B3 Object-Oriented Programming |
| Label | SL Core, with Java support |
| Main skill | Initializing objects when they are created |
| Connected topics | Classes, objects, attributes, methods, encapsulation, accessors/mutators, UML |
| Programming language focus | Java |
| Exam relevance | Constructor syntax, object creation, object state tracing, constructor vs method explanation |

::: tip Learning Focus
A constructor prepares a new object by giving its attributes initial values. Students should understand that a constructor runs automatically when `new` creates an object.
:::

</details>

## Detailed explanations and worked examples

Ready to try it? [Go to independent practice](#independent-practice). If you need another explanation or a worked example, keep reading.

### 3. Key Terms

| English Term | 中文解释 | Exam-style meaning |
|---|---|---|
| Constructor | 构造方法 / 构造器 | A special method-like block that runs when an object is created |
| No-argument constructor | 无参构造器 | A constructor with no parameters |
| Parameterized constructor | 带参数构造器 | A constructor that receives values through parameters |
| Initialize | 初始化 | Give a starting value to an attribute or variable |
| Object creation | 创建对象 | Using `new` to create an object from a class |
| Parameter | 参数 | A variable in the constructor header used to receive data |
| Argument | 实参 | The actual value passed into the constructor |
| `this` | 当前对象引用 | Refers to the current object |
| Attribute | 属性 | Data stored inside an object |
| Object state | 对象状态 | Current values of an object's attributes |
| Constructor overloading | 构造器重载 | Having multiple constructors with different parameter lists |

---

### 4. Concept Explanation

<LangBlock>
<template #cn>

#### 中文讲解

**Constructor（构造器）** 是一种特殊的代码块，用来在创建 object 的时候给 object 设置初始值。

例如，一个 `Student` object 应该一创建出来就有：

```text
name
mark
```

如果没有 constructor，我们可能要这样写：

*Inside main · fragment*

```java
Student s1 = new Student();
s1.name = "Alice";
s1.mark = 85;
```

这样可以工作，但不够安全，也不够清晰。

使用 constructor 后，可以在创建对象时直接给初始值：

*Inside main · fragment*

```java
Student s1 = new Student("Alice", 85);
```

这行代码的意思是：

```text
创建一个新的 Student object
并把 name 设置为 "Alice"
把 mark 设置为 85
```

Constructor 的几个关键特点：

1. constructor 名字必须和 class 名字一样
2. constructor 没有 return type，连 `void` 都没有
3. constructor 在 `new` 创建 object 时自动运行
4. constructor 常用来初始化 attributes
5. 一个 class 可以有多个 constructor，但参数列表必须不同

</template>

<template #en>

#### English Explanation

A **constructor** is a special block of code used to set up a new object when it is created.

For example, a `Student` object should have:

```text
name
mark
```

Without a constructor, we may write:

*Inside main · fragment*

```java
Student s1 = new Student();
s1.name = "Alice";
s1.mark = 85;
```

This can work, but it is not very safe or clear.

With a constructor, the object can receive starting values when it is created:

*Inside main · fragment*

```java
Student s1 = new Student("Alice", 85);
```

This means:

```text
create a new Student object
set name to "Alice"
set mark to 85
```

Important features of constructors:

1. the constructor name must match the class name
2. a constructor has no return type, not even `void`
3. a constructor runs automatically when `new` creates an object
4. constructors are often used to initialize attributes
5. a class can have multiple constructors if their parameter lists are different

</template>
</LangBlock>

---

### 5. Real-life Example

#### Example: Creating a Student Record

Object creation example: each constructor call creates a separate `Student` object with its own starting state.

When a school creates a new student record, it should immediately store the student's basic information.

```text
student name
student mark
```

Without this starting information, the object may be incomplete.

| Object Creation | Meaning |
|---|---|
| `new Student("Alice", 85)` | Create Alice's student object |
| `new Student("Ben", 42)` | Create Ben's student object |
| `new Student("Clara", 90)` | Create Clara's student object |

Each constructor call creates a different object with its own starting state.

::: info Scenario Link
A constructor is like filling in a form when creating a new record. The object starts with meaningful data instead of empty or default values.
:::

---

### 6. Constructor Syntax

Constructor example: the constructor name matches the class name and has no return type.

A constructor looks similar to a method, but it is different.

#### Basic Constructor Pattern

*Class member · outside main*

```java
public ClassName(parameters) {
    // initialization code
}
```

#### Example

*Class member · outside main*

```java
public Student(String studentName, int studentMark) {
    name = studentName;
    mark = studentMark;
}
```

#### Constructor Rules

| Rule | Example |
|---|---|
| Constructor name matches class name | `Student` constructor in `Student` class |
| No return type | not `void`, not `int`, not `String` |
| Usually public | so other classes can create objects |
| Runs automatically with `new` | `new Student("Alice", 85)` |
| Often initializes attributes | `name = studentName;` |

---

### 7. No-argument Constructor

A no-argument constructor can give every new object the same safe starting values.

A **no-argument constructor** has no parameters. If you write it yourself, it is explicit. Java supplies a **default constructor** for an ordinary class only when you declare no constructors.

#### Student.java

<p id="run-example"><em>Companion file · Student.java</em></p>

```java
public class Student {
    String name;
    int mark;

    public Student() {
        name = "Unknown";
        mark = 0;
    }

    public void displayInfo() {
        System.out.println(name + " scored " + mark);
    }
}
```

#### TestStudent.java

*Run TestStudent.java with Student.java*

```java
public class TestStudent {
    public static void main(String[] args) {
        Student s1 = new Student();

        s1.displayInfo();
    }
}
```

#### Output

```text
Unknown scored 0
```

#### Explanation

| Code | Meaning |
|---|---|
| `public Student()` | No-argument constructor |
| `name = "Unknown";` | Gives name a starting value |
| `mark = 0;` | Gives mark a starting value |
| `new Student()` | Calls the no-argument constructor |

---

### 8. Parameterized Constructor

Parameter example: constructor arguments are copied into parameters and then stored in attributes.

A **parameterized constructor** receives values from outside.

#### Student.java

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

#### TestStudent.java

*Run TestStudent.java with Student.java*

```java
public class TestStudent {
    public static void main(String[] args) {
        Student s1 = new Student("Alice", 85);
        Student s2 = new Student("Ben", 42);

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

#### Explanation

| Constructor Call | studentName | studentMark | Object State |
|---|---|---:|---|
| `new Student("Alice", 85)` | Alice | 85 | name = Alice, mark = 85 |
| `new Student("Ben", 42)` | Ben | 42 | name = Ben, mark = 42 |

---

### 9. Object State Trace with Constructor

Initial state example: trace constructor calls by writing the attribute values created for each object.

#### Code

*Inside main · fragment*

```java
Student s1 = new Student("Alice", 85);
Student s2 = new Student("Ben", 42);
```

#### Trace Table

| Step | Code | Object Created | name | mark |
|---:|---|---|---|---:|
| 1 | `new Student("Alice", 85)` | s1 | Alice | 85 |
| 2 | `new Student("Ben", 42)` | s2 | Ben | 42 |

#### Final Object State

| Object | name | mark |
|---|---|---:|
| s1 | Alice | 85 |
| s2 | Ben | 42 |

The same constructor runs twice, but each object receives different values.

---

### 10. Constructor vs Normal Method

Common exam trap: `public void Student(...)` is a normal method, not a constructor.

Constructors look similar to methods, but they are not the same.

| Feature | Constructor | Normal Method |
|---|---|---|
| Purpose | Initialize a new object | Perform behaviour after object exists |
| Name | Same as class name | Any valid method name |
| Return type | No return type | Has return type, such as `void`, `int`, `boolean` |
| When it runs | Automatically when `new` is used | Runs when called explicitly |
| Example call | `new Student("Alice", 85)` | `s1.displayInfo()` |

#### Constructor

*Class member · outside main*

```java
public Student(String studentName, int studentMark) {
    name = studentName;
    mark = studentMark;
}
```

#### Normal Method

*Class member · outside main*

```java
public void displayInfo() {
    System.out.println(name + " scored " + mark);
}
```

::: warning Common Mistake
If you write `public void Student(...)`, it is not a constructor. It is a normal method because it has `void`.
:::

---

### 11. The `this` Keyword

this / self example: `this` identifies the current object's attribute when a parameter has the same name.

Sometimes constructor parameters have the same names as attributes.

#### Example

*Companion file · Student.java*

```java
public class Student {
    String name;
    int mark;

    public Student(String name, int mark) {
        this.name = name;
        this.mark = mark;
    }
}
```

#### Meaning

| Code | Meaning |
|---|---|
| `this.name` | the attribute of the current object |
| `name` | the constructor parameter |
| `this.mark` | the attribute of the current object |
| `mark` | the constructor parameter |

#### Why Use `this`?

`this` makes it clear that we are assigning parameter values into the object's attributes.

```text
this.name = name
current object's name attribute = name parameter
```

---

### 12. Constructor with Validation

Constructor example: a constructor can check starting values before storing them in attributes.

Constructors can also check whether starting values are valid.

#### Example

*Companion file · Student.java*

```java
public class Student {
    String name;
    int mark;

    public Student(String name, int mark) {
        this.name = name;

        if (mark >= 0 && mark <= 100) {
            this.mark = mark;
        } else {
            this.mark = 0;
        }
    }

    public void displayInfo() {
        System.out.println(name + " scored " + mark);
    }
}
```

#### Test

*Inside main · fragment*

```java
Student s1 = new Student("Alice", 85);
Student s2 = new Student("Ben", 150);

s1.displayInfo();
s2.displayInfo();
```

#### Output

```text
Alice scored 85
Ben scored 0
```

Because 150 is not a valid mark, the constructor sets mark to 0.

::: tip Connection
This connects constructors to selection and validation from B2.
:::

---

### 13. Multiple Constructors: Constructor Overloading

Object creation example: Java chooses the constructor that matches the arguments in the `new` call.

A class can have more than one constructor if the parameter lists are different.

#### Example

*Companion file · Student.java*

```java
public class Student {
    String name;
    int mark;

    public Student() {
        name = "Unknown";
        mark = 0;
    }

    public Student(String name, int mark) {
        this.name = name;
        this.mark = mark;
    }

    public void displayInfo() {
        System.out.println(name + " scored " + mark);
    }
}
```

#### Test

*Inside main · fragment*

```java
Student s1 = new Student();
Student s2 = new Student("Alice", 85);

s1.displayInfo();
s2.displayInfo();
```

#### Output

```text
Unknown scored 0
Alice scored 85
```

#### Explanation

| Constructor Call | Constructor Used |
|---|---|
| `new Student()` | no-parameter constructor |
| `new Student("Alice", 85)` | two-parameter constructor |

---

### 14. What If No Constructor Is Written?

If a class has no constructor written by the programmer, Java provides a default no-argument constructor automatically.

Example:

*Companion file · Student.java*

```java
public class Student {
    String name;
    int mark;
}
```

Then this works:

*Inside main · fragment*

```java
Student s1 = new Student();
```

But if you write a parameterized constructor:

*Class member · outside main*

```java
public Student(String name, int mark) {
    this.name = name;
    this.mark = mark;
}
```

Java no longer automatically provides the no-argument constructor.

So this may not work unless you write it yourself:

*Debugging exercise · fragment*

```java
Student s1 = new Student(); // error if no no-argument constructor exists
```

---

### 15. Complete Student Class Example

*Companion file · Student.java*

```java
public class Student {
    private String name;
    private int mark;

    public Student() {
        name = "Unknown";
        mark = 0;
    }

    public Student(String name, int mark) {
        this.name = name;

        if (mark >= 0 && mark <= 100) {
            this.mark = mark;
        } else {
            this.mark = 0;
        }
    }

    public void displayInfo() {
        System.out.println(name + " scored " + mark);
    }

    public boolean hasPassed() {
        return mark >= 50;
    }
}
```

#### TestStudent.java

*Run TestStudent.java with Student.java*

```java
public class TestStudent {
    public static void main(String[] args) {
        Student s1 = new Student();
        Student s2 = new Student("Alice", 85);
        Student s3 = new Student("Ben", 150);

        s1.displayInfo();
        s2.displayInfo();
        s3.displayInfo();

        System.out.println(s2.hasPassed());
    }
}
```

#### Output

```text
Unknown scored 0
Alice scored 85
Ben scored 0
true
```

::: info Preview
The attributes are now `private`. This prepares students for the next topics: encapsulation, accessors, and mutators.
:::

---

## 16. Detailed common mistakes table

| Mistake | Why it is a problem | Better habit |
|---|---|---|
| Constructor has `void` | It becomes a normal method | Constructor has no return type |
| Constructor name does not match class name | Java does not treat it as constructor | Use exact class name |
| Forgetting `new` | Object is not created | Use `new Student(...)` |
| Passing wrong number of arguments | No matching constructor | Match parameter list |
| Passing wrong data type | Type mismatch | Match constructor parameter types |
| Forgetting to initialize attributes | Object starts with default or invalid state | Set attributes in constructor |
| Confusing parameter and attribute | Attribute may not change | Use `this.attribute = parameter` |
| Assuming Java always provides no-argument constructor | Not true after custom constructor is written | Write no-argument constructor if needed |
| Doing too much inside constructor | Constructor becomes hard to understand | Use constructor mainly for initialization |
| Not validating important values | Object may start invalid | Validate values such as mark range |

---

## 17. Guided Practice

### Practice 1: Identify Constructor

Which one is a constructor for class `Book`?

*Class member · outside main*

```java
public void Book(String title) { }
public Book(String title) { }
public book(String title) { }
public String Book(String title) { return title; }
```

<details>
<summary>Suggested Answer</summary>

Correct constructor:

*Class member · outside main*

```java
public Book(String title) { }
```

It has the same name as the class and no return type.

</details>

---

### Practice 2: Object State

Given:

*Inside main · fragment*

```java
Student s1 = new Student("Clara", 90);
```

What is the object state if the constructor assigns `name` and `mark`?

<details>
<summary>Suggested Answer</summary>

| Object | name | mark |
|---|---|---:|
| s1 | Clara | 90 |

</details>

---

### Practice 3: Constructor vs Method

Classify each as constructor or normal method.

*Class member · outside main*

```java
public Student(String name, int mark) { }
public void displayInfo() { }
public boolean hasPassed() { return mark >= 50; }
public Student() { }
```

<details>
<summary>Suggested Answer</summary>

| Code | Type |
|---|---|
| `public Student(String name, int mark)` | Constructor |
| `public void displayInfo()` | Normal method |
| `public boolean hasPassed()` | Normal method |
| `public Student()` | Constructor |

</details>

---

### Practice 4: `this` Keyword

Explain this line:

*Fragment · inside an instance method*

```java
this.mark = mark;
```

<details>
<summary>Suggested Answer</summary>

`this.mark` means the `mark` attribute of the current object. The second `mark` is the constructor parameter. The line stores the parameter value into the object's attribute.

</details>

---

### Practice 5: Find the Error

*Debugging exercise · fragment*

```java
public void Student(String name, int mark) {
    this.name = name;
    this.mark = mark;
}
```

<details>
<summary>Suggested Answer</summary>

The constructor incorrectly has `void`. A constructor has no return type.

Correct:

*Class member · outside main*

```java
public Student(String name, int mark) {
    this.name = name;
    this.mark = mark;
}
```

</details>

---

## 18. Independent practice {#independent-practice}

### B3.1.4 · Set up a trail marker {#practice-b3-1-4}

Define a `Marker` class with a label and a distance in metres. The constructor takes both values. A negative distance should start at 0. Create two independent objects and print each label and distance. Explain how Java distinguishes a field from a parameter with the same name.

<details>
<summary>Run Marker.java and test the starting values</summary>

*Complete program · Marker.java*

```java
public class Marker {
    private String label;
    private int metres;

    public Marker(String label, int metres) {
        this.label = label;
        if (metres < 0) {
            this.metres = 0;
        } else {
            this.metres = metres;
        }
    }

    public void show() {
        System.out.println(label + " " + metres);
    }

    public static void main(String[] args) {
        Marker lake = new Marker("Lake", 450);
        Marker gate = new Marker("Gate", -5);
        lake.show();
        gate.show();
    }
}
```

Expect `Lake 450` followed by `Gate 0`. Each `new` creates a separate instance. In `this.label = label`, the left side names the current object's field and the right side names the parameter. Try 0 and 1 as distances to check both sides of the lower boundary.

</details>

---

## 19. Exam-style Questions

### Question 1 [4 marks]

Define constructor and state when it is executed.

<details>
<summary>Mark Scheme Style Answer</summary>

A constructor is a special method-like block in a class that is used to initialize a new object. It has the same name as the class and has no return type. It is executed automatically when an object is created using the `new` keyword.

</details>

---

### Question 2 [5 marks]

Distinguish between a constructor and a normal method.

<details>
<summary>Mark Scheme Style Answer</summary>

A constructor is used to initialize a new object and runs automatically when `new` creates an object. It has the same name as the class and no return type. A normal method performs behaviour after the object already exists. It has its own method name, has a return type such as `void` or `int`, and runs only when it is called explicitly.

</details>

---

### Question 3 [6 marks]

Write a Java constructor for a class `Book` with attributes `title`, `author`, and `pages`.

<details>
<summary>Mark Scheme Style Answer</summary>

*Class member · outside main*

```java
public Book(String title, String author, int pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
}
```

Possible marks:

- constructor name matches class name
- no return type
- suitable parameters
- assigns title parameter to title attribute
- assigns author parameter to author attribute
- assigns pages parameter to pages attribute

</details>

---

### Question 4 [6 marks]

Explain the purpose of the `this` keyword in a constructor.

<details>
<summary>Mark Scheme Style Answer</summary>

The `this` keyword refers to the current object. In a constructor, it is often used to distinguish an object's attribute from a parameter with the same name. For example, `this.mark = mark;` means the current object's `mark` attribute receives the value of the `mark` parameter. This makes the assignment clear and avoids ambiguity.

</details>

---

### Question 5 [6 marks]

Trace the final object states.

*Inside main · fragment*

```java
Student s1 = new Student("Alice", 80);
Student s2 = new Student("Ben", 150);
```

Assume the constructor sets invalid marks to 0 if the mark is not between 0 and 100 inclusive.

<details>
<summary>Mark Scheme Style Answer</summary>

| Object | name | mark |
|---|---|---:|
| s1 | Alice | 80 |
| s2 | Ben | 0 |

`s1` receives a valid mark, so mark is 80. `s2` receives 150, which is invalid, so the constructor sets mark to 0.

</details>

---

## 20. One-page Revision Summary

| Point | Summary |
|---|---|
| Constructor | Special block used to initialize a new object |
| Runs when | `new` creates an object |
| Name | Same as class name |
| Return type | None, not even `void` |
| No-argument constructor | Constructor with no parameters |
| Default constructor | Supplied by Java when an ordinary class declares no constructor |
| Parameterized constructor | Constructor with parameters |
| Initialize | Give starting values to attributes |
| `this` | Refers to the current object |
| Constructor overloading | Multiple constructors with different parameter lists |
| Object state | Values stored in attributes after construction |
| Common mistake | Writing `void` in a constructor |
| Exam phrase | A constructor initializes an object when it is created |

---

## 21. Quick Self-test

Answer from memory, then check your reasoning.

1. When does a constructor run?
2. Does a constructor have a return type?
3. What is a default constructor?
4. What does `this.name = name;` mean?

<details>
<summary>Check your answers</summary>

1. It runs when an instance is created.
2. No. Even `void` would turn a constructor-like declaration into a method.
3. Java supplies a no-argument default constructor for an ordinary class when no constructor is declared.
4. Assign the parameter `name` to the field of the current object.

</details>
