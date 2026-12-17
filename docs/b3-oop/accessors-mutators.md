---
outline: [2, 2]
---

# Accessors and Mutators

## Start here: controlled access to private state

[Run two files](#run-example) · [Try it](#independent-practice) · [Detailed explanations](#detailed-explanations-and-worked-examples) · [Find the syllabus skill](../course-overview/syllabus-checklist)

An **accessor** or getter returns a private attribute without changing it. A **mutator** or setter requests a change and can validate the new value before updating the object's state.

The point is controlled access: private data is not exposed for unrestricted direct modification.

## Core checklist

After studying this page, you should be able to:

- identify getters and setters in Java code
- write a getter with the correct return type
- write a setter that receives a parameter and validates it
- explain how accessors and mutators support encapsulation
- trace how a valid or invalid setter call affects object state
- distinguish read-only and read-write attributes

---

<details>
<summary>Lesson goals and syllabus mapping</summary>

### 1. Lesson Goals

By the end of this lesson, students should be able to:

- explain what an **accessor** method is
- explain what a **mutator** method is
- identify getter and setter methods in Java code
- explain why accessors and mutators are used with private attributes
- write getter methods that return private attribute values
- write setter methods that update private attributes safely
- add validation inside setter methods
- distinguish read-only, write-only, and read-write attributes
- trace how setter calls change object state
- answer exam-style questions about getters, setters, and encapsulation

### 2. Syllabus Mapping

| Item | Detail |
|---|---|
| Unit | B3 Object-Oriented Programming |
| Label | SL Core, with Java support |
| Main skill | Controlled access to private object attributes |
| Connected topics | Classes, objects, attributes, methods, constructors, encapsulation, UML |
| Programming language focus | Java |
| Exam relevance | Encapsulation, method writing, code interpretation, object state tracing |

::: tip Learning Focus
Accessors and mutators are the practical Java tools used to support encapsulation. They let outside code read or update private attributes in a controlled way.
:::

</details>

## Detailed explanations and worked examples

Ready to try it? [Go to independent practice](#independent-practice). If you need another explanation or a worked example, keep reading.

### 3. Key Terms

| English Term | 中文解释 | Exam-style meaning |
|---|---|---|
| Accessor | 访问器 | A method that returns the value of a private attribute |
| Getter | getter 方法 | Common name for an accessor method |
| Mutator | 修改器 | A method that changes the value of a private attribute |
| Setter | setter 方法 | Common name for a mutator method |
| Encapsulation | 封装 | Restricting direct access to data and controlling access through methods |
| Private attribute | 私有属性 | An attribute that cannot be directly accessed outside the class |
| Return value | 返回值 | A value sent back by a method |
| Validation | 验证 | Checking whether a new value is acceptable before assigning it |
| Read-only attribute | 只读属性 | An attribute that can be read but not changed from outside |
| Read-write attribute | 可读可写属性 | An attribute that can be read and changed through methods |
| Object state | 对象状态 | Current values of an object's attributes |
| Controlled access | 受控访问 | Reading or changing data through methods rather than direct access |

---

### 4. Concept Explanation

<LangBlock>
<template #cn>

#### 中文讲解

在 encapsulation 中，attributes 通常会设置为 `private`：

*Class member · outside main*

```java
private String name;
private int mark;
```

这样外部代码不能直接访问：

*Debugging exercise · fragment*

```java
s1.mark = 150;      // 不允许
System.out.println(s1.mark);  // 不允许
```

但是程序有时候仍然需要读取或修改这些数据。  
这时就需要 **accessor** 和 **mutator**。

**Accessor（getter）** 用来读取 private attribute：

*Class member · outside main*

```java
public int getMark() {
    return mark;
}
```

**Mutator（setter）** 用来修改 private attribute：

*Class member · outside main*

```java
public void setMark(int mark) {
    if (mark >= 0 && mark <= 100) {
        this.mark = mark;
    }
}
```

简单来说：

```text
getter = read private data
setter = change private data safely
```

Setter 最重要的价值是可以加入 validation，避免 object 进入不合理状态。

</template>

<template #en>

#### English Explanation

In encapsulation, attributes are usually declared as `private`:

*Class member · outside main*

```java
private String name;
private int mark;
```

This means outside code cannot directly access them:

*Debugging exercise · fragment*

```java
s1.mark = 150;      // not allowed
System.out.println(s1.mark);  // not allowed
```

However, programs sometimes still need to read or update these values.  
This is where **accessors** and **mutators** are used.

An **accessor**, also called a getter, reads a private attribute:

*Class member · outside main*

```java
public int getMark() {
    return mark;
}
```

A **mutator**, also called a setter, changes a private attribute:

*Class member · outside main*

```java
public void setMark(int mark) {
    if (mark >= 0 && mark <= 100) {
        this.mark = mark;
    }
}
```

In simple terms:

```text
getter = read private data
setter = change private data safely
```

The most important value of a setter is that it can include validation, preventing the object from entering an invalid state.

</template>
</LangBlock>

---

### 5. Real-life Example

#### Example: Student Mark

A student's mark should be protected.

Poor design:

*Debugging exercise · fragment*

```java
s1.mark = 150;
```

Problem:

```text
150 is not a valid mark
```

Better design:

*Inside main · fragment*

```java
s1.setMark(85);
System.out.println(s1.getMark());
```

| Method | Purpose |
|---|---|
| `getMark()` | returns the current mark |
| `setMark(int mark)` | changes the mark only if it is valid |

::: info Scenario Link
The outside program can still interact with the object, but it must follow the rules defined inside the class.
:::

---

### 6. Accessor Methods

#### 6.1 What is an Accessor?

An accessor method returns the value of a private attribute.

##### Pattern

*Class member · outside main*

```java
public DataType getAttributeName() {
    return attributeName;
}
```

##### Example

*Class member · outside main*

```java
public int getMark() {
    return mark;
}
```

##### Explanation

| Part | Meaning |
|---|---|
| `public` | outside code can call the method |
| `int` | the method returns an integer |
| `getMark()` | getter method name |
| `return mark;` | sends back the private attribute value |

---

### 7. Accessor Example

#### Student.java

<p id="run-example"><em>Companion file · Student.java</em></p>

```java
public class Student {
    private String name;
    private int mark;

    public Student(String name, int mark) {
        this.name = name;
        this.mark = mark;
    }

    public String getName() {
        return name;
    }

    public int getMark() {
        return mark;
    }
}
```

#### TestStudent.java

*Run TestStudent.java with Student.java*

```java
public class TestStudent {
    public static void main(String[] args) {
        Student s1 = new Student("Alice", 85);

        System.out.println(s1.getName());
        System.out.println(s1.getMark());
    }
}
```

#### Output

```text
Alice
85
```

Outside code cannot directly read `name` and `mark`, but it can use getter methods.

---

### 8. Mutator Methods

#### 8.1 What is a Mutator?

A mutator method changes the value of a private attribute.

##### Pattern

*Class member · outside main*

```java
public void setAttributeName(DataType newValue) {
    attributeName = newValue;
}
```

##### Example Without Validation

*Class member · outside main*

```java
public void setName(String name) {
    this.name = name;
}
```

##### Example With Validation

*Class member · outside main*

```java
public void setMark(int mark) {
    if (mark >= 0 && mark <= 100) {
        this.mark = mark;
    }
}
```

##### Explanation

| Part | Meaning |
|---|---|
| `public` | outside code can call the method |
| `void` | setter usually does not return a value |
| `setMark(int mark)` | receives a new mark |
| `if (...)` | checks whether the mark is valid |
| `this.mark = mark;` | updates the object's private attribute |

---

### 9. Mutator Example with Validation

#### Student.java

*Companion file · Student.java*

```java
public class Student {
    private String name;
    private int mark;

    public Student(String name, int mark) {
        this.name = name;
        setMark(mark);
    }

    public int getMark() {
        return mark;
    }

    public void setMark(int mark) {
        if (mark >= 0 && mark <= 100) {
            this.mark = mark;
        }
    }
}
```

#### TestStudent.java

*Run TestStudent.java with Student.java*

```java
public class TestStudent {
    public static void main(String[] args) {
        Student s1 = new Student("Alice", 85);

        System.out.println(s1.getMark());

        s1.setMark(90);
        System.out.println(s1.getMark());

        s1.setMark(150);
        System.out.println(s1.getMark());
    }
}
```

#### Output

```text
85
90
90
```

The invalid mark `150` is rejected, so the mark stays at `90`.

---

### 10. Object State Trace with Setter

#### Code

*Inside main · fragment*

```java
Student s1 = new Student("Alice", 85);

s1.setMark(90);
s1.setMark(150);
s1.setMark(72);
```

#### Trace Table

| Step | Action | Valid? | s1.mark |
|---:|---|---|---:|
| 1 | constructor sets 85 | yes | 85 |
| 2 | `setMark(90)` | yes | 90 |
| 3 | `setMark(150)` | no | 90 |
| 4 | `setMark(72)` | yes | 72 |

Final state:

| Object | name | mark |
|---|---|---:|
| s1 | Alice | 72 |

---

### 11. Why Use Getters and Setters?

| Reason | Explanation |
|---|---|
| Protect data | Attributes stay private |
| Control changes | Setters can validate values |
| Improve maintainability | Rules are kept inside the class |
| Hide internal details | Outside code does not need to know implementation |
| Support read-only data | Provide getter but no setter |
| Support safe updates | Allow changes only through approved methods |

#### Exam-friendly sentence

Accessors and mutators allow controlled access to private attributes while supporting encapsulation.

---

### 12. Getter Naming Convention

Getter methods usually start with `get`.

| Attribute | Getter |
|---|---|
| `name` | `getName()` |
| `mark` | `getMark()` |
| `balance` | `getBalance()` |
| `price` | `getPrice()` |

#### Boolean Getter

For Boolean attributes, Java often uses `is`.

*Class member · outside main*

```java
private boolean active;

public boolean isActive() {
    return active;
}
```

Both ideas are common:

*Syntax fragment · read only*

```java
getActive()
isActive()
```

For beginners, `isActive()` is often clearer for Boolean values.

---

### 13. Setter Naming Convention

Setter methods usually start with `set`.

| Attribute | Setter |
|---|---|
| `name` | `setName(String name)` |
| `mark` | `setMark(int mark)` |
| `balance` | `setBalance(double balance)` |
| `price` | `setPrice(double price)` |

#### Important

Not every attribute should always have a setter.

If an attribute should not be changed after object creation, do not provide a setter.

---

### 14. Read-only Attributes

A read-only attribute can be read but not changed from outside the class.

#### Example: Student ID

*Companion file · Student.java*

```java
public class Student {
    private String studentId;
    private String name;

    public Student(String studentId, String name) {
        this.studentId = studentId;
        this.name = name;
    }

    public String getStudentId() {
        return studentId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
```

#### Why No `setStudentId()`?

A student ID usually should not change after the object is created.

| Attribute | Getter? | Setter? | Reason |
|---|---|---|---|
| `studentId` | yes | no | ID should be read-only |
| `name` | yes | yes | name may need to change |

---

### 15. Write-only or Restricted Attributes

Sometimes an attribute should be changed but not read directly.

Example: password.

*Class member · outside main*

```java
private String password;

public void setPassword(String password) {
    if (password.length() >= 8) {
        this.password = password;
    }
}
```

A program may avoid providing:

*Syntax fragment · read only*

```java
getPassword()
```

because returning a password directly may be unsafe.

::: warning Security Note
This is a simple teaching example. Real password handling needs hashing and stronger security practices.
:::

---

### 16. Complete Student Class

*Companion file · Student.java*

```java
public class Student {
    private String studentId;
    private String name;
    private int mark;

    public Student(String studentId, String name, int mark) {
        this.studentId = studentId;
        this.name = name;
        setMark(mark);
    }

    public String getStudentId() {
        return studentId;
    }

    public String getName() {
        return name;
    }

    public int getMark() {
        return mark;
    }

    public void setName(String name) {
        if (name.length() > 0) {
            this.name = name;
        }
    }

    public void setMark(int mark) {
        if (mark >= 0 && mark <= 100) {
            this.mark = mark;
        }
    }

    public boolean hasPassed() {
        return mark >= 50;
    }
}
```

#### Design Explanation

| Attribute | Access Control | Reason |
|---|---|---|
| `studentId` | getter only | ID should not change |
| `name` | getter + setter | name can be corrected |
| `mark` | getter + validated setter | mark must remain 0-100 |

---

### 17. Test Program

*Run TestStudent.java with Student.java*

```java
public class TestStudent {
    public static void main(String[] args) {
        Student s1 = new Student("S001", "Alice", 85);

        System.out.println(s1.getStudentId());
        System.out.println(s1.getName());
        System.out.println(s1.getMark());

        s1.setName("Alice Chen");
        s1.setMark(92);

        System.out.println(s1.getName());
        System.out.println(s1.getMark());

        s1.setMark(150);
        System.out.println(s1.getMark());

        System.out.println(s1.hasPassed());
    }
}
```

#### Output

```text
S001
Alice
85
Alice Chen
92
92
true
```

The invalid mark `150` is rejected.

---

### 18. `this` in Setters

Setters often use parameter names that match attribute names.

*Class member · outside main*

```java
private int mark;

public void setMark(int mark) {
    this.mark = mark;
}
```

| Code | Meaning |
|---|---|
| `this.mark` | the object's attribute |
| `mark` | the parameter received by the method |

Without `this`, this code is wrong:

*Debugging exercise · fragment*

```java
public void setMark(int mark) {
    mark = mark;
}
```

It assigns the parameter to itself and does not change the attribute.

::: warning Common Mistake
Use `this.attributeName` when the parameter has the same name as the attribute.
:::

---

### 19. Accessors, Mutators, and UML Preview

UML class diagrams often show visibility:

```text
- private
+ public
```

Example:

```text
Student
------------------------
- studentId : String
- name : String
- mark : int
------------------------
+ getStudentId() : String
+ getName() : String
+ getMark() : int
+ setName(name : String) : void
+ setMark(mark : int) : void
+ hasPassed() : boolean
```

This means:

| UML Symbol | Meaning |
|---|---|
| `-` | private |
| `+` | public |

UML will be explained in detail later.

---

## 20. Common Mistakes

| Mistake | Why it is a problem | Better habit |
|---|---|---|
| Getter has `void` return type | It cannot return the value | Getter return type should match attribute |
| Setter returns a value unnecessarily | Setter usually updates state only | Use `void` unless there is a clear reason |
| Setter has no validation | Invalid values may still be stored | Validate important values |
| Providing setter for every attribute | Some data should be read-only | Only add setters when changes are allowed |
| Returning wrong attribute | Getter gives incorrect data | Check return statement |
| `mark = mark;` in setter | Parameter assigned to itself | Use `this.mark = mark;` |
| Making attributes public and also writing setters | Encapsulation is weakened | Keep attributes private |
| Forgetting to call setter in constructor | Constructor may skip validation | Use `setMark(mark)` when suitable |
| Using getter to change data | Getter should read data only | Use setter or another method |
| Not checking String length | Empty names may be accepted | Validate text input where needed |

---

## 21. Guided Practice

### Practice 1: Getter or Setter?

Classify each method.

*Declaration · read only*

```java
public int getMark()
public void setMark(int mark)
public String getName()
public void setName(String name)
```

<details>
<summary>Suggested Answer</summary>

| Method | Type |
|---|---|
| `getMark()` | Getter / accessor |
| `setMark(int mark)` | Setter / mutator |
| `getName()` | Getter / accessor |
| `setName(String name)` | Setter / mutator |

</details>

---

### Practice 2: Write a Getter

Write a getter for:

*Class member · outside main*

```java
private double balance;
```

<details>
<summary>Suggested Answer</summary>

*Class member · outside main*

```java
public double getBalance() {
    return balance;
}
```

</details>

---

### Practice 3: Write a Setter with Validation

Write a setter for:

*Class member · outside main*

```java
private int health;
```

Valid health is 0 to 100 inclusive.

<details>
<summary>Suggested Answer</summary>

*Class member · outside main*

```java
public void setHealth(int health) {
    if (health >= 0 && health <= 100) {
        this.health = health;
    }
}
```

</details>

---

### Practice 4: Trace Setter Calls

Given a setter that only accepts 0-100:

*Inside main · fragment*

```java
Player p1 = new Player("Hero", 80);
p1.setHealth(95);
p1.setHealth(150);
p1.setHealth(60);
```

What is the final health?

<details>
<summary>Suggested Answer</summary>

Final health:

```text
60
```

Trace:

| Step | Value | Valid? | health |
|---|---:|---|---:|
| constructor | 80 | yes | 80 |
| setHealth | 95 | yes | 95 |
| setHealth | 150 | no | 95 |
| setHealth | 60 | yes | 60 |

</details>

---

### Practice 5: Find the Mistake

*Debugging exercise · fragment*

```java
public void getMark() {
    return mark;
}
```

What is wrong?

<details>
<summary>Suggested Answer</summary>

The getter has return type `void`, but it tries to return `mark`. It should return `int`.

Correct:

*Class member · outside main*

```java
public int getMark() {
    return mark;
}
```

</details>

---

## 22. Independent practice {#independent-practice}

### Change the volume safely

An audio player starts at volume 5. Write a getter and a setter that accepts values from 0 to 10 inclusive. Reject other values by preserving the previous setting. Test the sequence `10, 11, -1, 0`. Explain why the getter needs no parameter.

<details>
<summary>Run Player.java and check the two rejected values</summary>

*Complete program · Player.java*

```java
public class Player {
    private int volume = 5;

    public int getVolume() {
        return volume;
    }

    public void setVolume(int volume) {
        if (volume >= 0 && volume <= 10) {
            this.volume = volume;
        }
    }

    public static void main(String[] args) {
        Player player = new Player();
        for (int level : new int[]{10, 11, -1, 0}) {
            player.setVolume(level);
            System.out.println(player.getVolume());
        }
    }
}
```

Expect `10, 10, 10, 0` on separate lines. The getter reads the current object's field. The setter needs the proposed value, so it takes a parameter. If the second output is 11, check that both bounds must hold simultaneously.

</details>

---

## 23. Exam-style Questions

### Question 1 [4 marks]

Define accessor and mutator methods.

<details>
<summary>Mark Scheme Style Answer</summary>

An accessor method, also called a getter, returns the value of a private attribute. A mutator method, also called a setter, changes the value of a private attribute, often after validating the new value. These methods allow controlled access to object data.

</details>

---

### Question 2 [5 marks]

Explain how accessors and mutators support encapsulation.

<details>
<summary>Mark Scheme Style Answer</summary>

Accessors and mutators support encapsulation by allowing attributes to remain private while still giving outside code controlled access. A getter can return an attribute value without allowing direct modification. A setter can check or validate a new value before storing it. This protects object state and reduces the risk of invalid data.

</details>

---

### Question 3 [6 marks]

Write a getter and a validated setter for a private attribute:

*Class member · outside main*

```java
private int mark;
```

A valid mark is from 0 to 100 inclusive.

<details>
<summary>Mark Scheme Style Answer</summary>

*Class member · outside main*

```java
public int getMark() {
    return mark;
}

public void setMark(int mark) {
    if (mark >= 0 && mark <= 100) {
        this.mark = mark;
    }
}
```

Possible marks:

- getter is public
- getter return type is `int`
- getter returns `mark`
- setter is public and void
- setter receives parameter
- setter validates range before assignment
- uses `this.mark = mark` correctly

</details>

---

### Question 4 [6 marks]

Explain why a student ID might have a getter but no setter.

<details>
<summary>Mark Scheme Style Answer</summary>

A student ID is usually assigned when the student record is created and should not normally change. Providing a getter allows the ID to be read when needed. Not providing a setter prevents outside code from changing the ID accidentally or incorrectly. This supports encapsulation and helps protect the consistency of the object state.

</details>

---

### Question 5 [6 marks]

Trace the final object state.

Assume `setMark()` only accepts values from 0 to 100 inclusive.

*Inside main · fragment*

```java
Student s1 = new Student("S001", "Alice", 70);
s1.setMark(88);
s1.setMark(120);
s1.setName("Alice Chen");
```

<details>
<summary>Mark Scheme Style Answer</summary>

| Step | Action | Valid? | name | mark |
|---:|---|---|---|---:|
| 1 | constructor | yes | Alice | 70 |
| 2 | `setMark(88)` | yes | Alice | 88 |
| 3 | `setMark(120)` | no | Alice | 88 |
| 4 | `setName("Alice Chen")` | yes | Alice Chen | 88 |

Final object state:

```text
studentId = "S001"
name = "Alice Chen"
mark = 88
```

</details>

---

## 24. One-page Revision Summary

| Point | Summary |
|---|---|
| Accessor | Method that reads private data |
| Getter | Common name for accessor |
| Mutator | Method that changes private data |
| Setter | Common name for mutator |
| Getter pattern | `public Type getName() { return name; }` |
| Setter pattern | `public void setName(Type name) { this.name = name; }` |
| Validation | Check new value before assigning it |
| Read-only attribute | Getter but no setter |
| Controlled access | Outside code uses methods, not direct attribute access |
| `this` | Refers to current object's attribute |
| Encapsulation link | Private attributes + public accessors/mutators |
| Common mistake | Writing `mark = mark;` instead of `this.mark = mark;` |
| Exam phrase | Accessors and mutators provide controlled access to private attributes |

---

## 25. Quick Self-test

Answer from memory, then check your reasoning.

1. What is an accessor?
2. What is a mutator?
3. Why might an attribute have a getter but no setter?
4. What does `this.mark = mark;` mean?

<details>
<summary>Check your answers</summary>

1. A method that provides information about an object without changing it.
2. A method that changes object state.
3. Some values, such as an issued ticket ID, must be readable but should remain fixed.
4. The right-hand `mark` is the parameter. Its value is stored in the current object’s `mark` field.

</details>
