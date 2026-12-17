# Strings, Functions and Scope

## Start here

[Run the example](#define-a-method-and-call-it) · [Check a student ID](#check-a-code-before-reading-its-characters) · [Try it](#independent-practice)

A function or method groups a task into a reusable unit. Trace its arguments, local values and returned result separately from the caller. String operations provide useful small examples.

## Syllabus mapping

B2.1.1–B2.1.2 and B2.3.4 — SL core: local/global scope, substring manipulation and modular programs.

## Core checklist

- Extract, concatenate and replace parts of a string.
- Distinguish a parameter from the argument supplied in a call.
- Explain local and wider scope.
- Trace a return value and justify modularization.

## Define a method and call it

A Java method groups statements under a name. Put the method inside the class, alongside `main`. A `void` method performs an action. A method with a result type, such as `int`, returns a value that the caller can store or use.

*Complete program · Bonus.java*

```java
public class Bonus {
    static int addBonus(int score, int bonus) {
        return score + bonus;
    }

    static void showScore(int value) {
        System.out.println(value);
    }

    public static void main(String[] args) {
        int mark = 70;
        int result = addBonus(mark, 5);
        showScore(result);
    }
}
```

| Call | Arguments supplied | Parameters inside the method | Effect |
|---|---|---|---|
| `addBonus(mark, 5)` | 70 and 5 | `score` and `bonus` | Returns 75, which is stored in `result` |
| `showScore(result)` | 75 | `value` | Displays 75 |

A **parameter** is a name in the method definition. An **argument** supplies a value when the method is called. Trace the call, follow `return`, then resume in the caller. Passing the value of `mark` into the method leaves `mark` at 70.

## Substrings and indexes

Java counts indexes from zero. In `substring(start, end)`, the start is included and the end is excluded. Strings are immutable. Keep the returned value to use the result of a change.

*Inside main · fragment*

```java
String code = "LAB-204";
String room = code.substring(4, 7);
String building = code.substring(0, 3);
String label = building + " room " + room;
String moved = code.replace("204", "305");
System.out.println(label); // LAB room 204
System.out.println(moved); // LAB-305
```

Check that `0 <= start`, `start <= end` and `end <= code.length()`. For `LAB-204`, positions 4, 5 and 6 hold the digits. Position 7 is a valid end for the substring, but it would be outside the string for `charAt(7)`.

### Check a code before reading its characters

Try [roadmap stage 6](../roadmap) first. A student ID must start with an uppercase S followed by exactly three digits. Test `S219`, `S21`, `S2A9` and `S007`. Which input would make reading position 3 unsafe?

<details><summary>Check the order of your tests and run the solution</summary>

Check the length first. If it is wrong, return immediately. In `S21` there is no position 3. The method `charAt(i)` returns one character, so use single quotes when comparing it with a character such as `'S'`.

*Complete program · StudentId.java*

```java
public class StudentId {
    static boolean valid(String id) {
        if (id.length() != 4) {
            return false;
        }
        if (id.charAt(0) != 'S') {
            return false;
        }
        for (int i = 1; i < 4; i++) {
            char digit = id.charAt(i);
            if (digit < '0' || digit > '9') {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(valid("S219"));
        System.out.println(valid("S21"));
        System.out.println(valid("S2A9"));
        System.out.println(valid("S007"));
    }
}
```

Expect `true`, `false`, `false`, `true`. Keeping the digits as text preserves the leading zeros. Change the first test to `s219` and explain the different result.

</details>

## Local and wider scope

A local variable declared inside a block is visible from its declaration to the closing brace. A parameter is local to each method call. Java has no free-standing global variables. A `static` field inside the class can provide wider shared state across calls. Use parameters and return values when the methods do not need to share state.

*Complete program · TicketCost.java*

```java
class TicketCost {
    static int fee = 2; // class field shared by calls

    static int price(int tickets) {
        int subtotal = tickets * 5; // local variable
        return subtotal + fee;
    }

    public static void main(String[] args) {
        int tickets = 3; // local to main
        int result = price(tickets);
        System.out.println(result); // 17
    }
}
```

The argument `tickets` in the caller supplies 3 to the parameter. `subtotal` is local to `price`; the caller receives 17 through `return`. Avoid unnecessary shared mutable state because it makes changes harder to trace and test.

## Why modularize?

A separate input-validation function can be tested with valid, boundary and invalid inputs. A calculation function can be reused by several screens. Clear responsibilities also limit the places to change when a rule changes. Excessive tiny functions or hidden shared-state dependencies can reduce clarity, so justify the design with its actual use.

## Independent practice {#independent-practice}

### B2.1.1 · Trace a shared rate {#practice-b2-1-1}

A studio charges per hour. Predict both lines, then run this program. Explain why a later rate change affects the second quote. Change the program to quote 4 hours at the second rate.

*Complete program · Studio.java*

```java
public class Studio {
    static int rate = 6;

    static int quote(int hours) {
        int cost = hours * rate;
        return cost;
    }

    public static void main(String[] args) {
        System.out.println(quote(2));
        rate = 8;
        System.out.println(quote(2));
    }
}
```

<details>
<summary>Check scope and values</summary>

The first call returns `12` and the second returns `16`. Each call has its own parameter `hours` and local variable `cost`. Both calls read the class field `rate`. Changing only the second call to `quote(4)` prints `32` there. Trying to print `cost` from `main` would cause a compile error because the name is local to `quote`.

</details>

### B2.1.2 · Relabel a greenhouse tray {#practice-b2-1-2}

A tray code always contains two letters, a dash and three digits. Extract the letters and digits of `GH-007` and construct `GH/007`. Then replace the two-letter prefix with `NW` while keeping the slash and the digits. Explain both end indexes.

<details>
<summary>Check the bounds and the leading zeros</summary>

*Inside main · fragment*

```java
String code = "GH-007";
String letters = code.substring(0, 2);
String digits = code.substring(3, 6);
String label = letters + "/" + digits;
System.out.println(label);
System.out.println("NW" + label.substring(2));
```

Expect `GH/007` and `NW/007`. Index 2 of the original code is the dash, so stop before it. The last digit is at index 5, so use 6 as the exclusive end. Keeping the digits as text preserves `007`. With `AB-310` the second result is `NW/310`.

</details>

### B2.3.4 · Reuse a delivery calculation {#practice-b2-3-4}

A shop charges 4 credits for a delivery plus 2 for each parcel. A pickup costs 0. Write a method that returns the cost for a positive parcel count and a pickup flag. Call it for three delivered parcels and three collected parcels. Explain one benefit of passing the inputs as parameters.

<details>
<summary>Run Delivery.java and compare the two calls</summary>

*Complete program · Delivery.java*

```java
public class Delivery {
    static int fee(int parcels, boolean pickup) {
        if (pickup) {
            return 0;
        }
        return 4 + 2 * parcels;
    }

    public static void main(String[] args) {
        System.out.println(fee(3, false));
        System.out.println(fee(3, true));
    }
}
```

The output is `10` then `0`. A single delivered parcel costs `6`. Each test supplies its own inputs, so you can test the calculation without a scanner or a screen. A pricing change can be made in one place.

</details>
