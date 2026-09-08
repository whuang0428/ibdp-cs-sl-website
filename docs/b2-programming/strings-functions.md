# Strings, Functions and Scope

## Start here

A function or method groups a task into a reusable unit. Trace its arguments, local values and returned result separately from the caller. String operations provide useful small examples.

## Syllabus mapping

B2.1.1–B2.1.2 and B2.3.4 — SL core: local/global scope, substring manipulation and modular programs.

## Core checklist

- Extract, concatenate and replace parts of a string.
- Distinguish a parameter from the argument supplied in a call.
- Explain local and wider scope.
- Trace a return value and justify modularization.

## Substrings and indexes

Both examples use zero-based indexes and an **exclusive end index**. Java strings are immutable; Python strings are also immutable. Operations return a string rather than editing an individual character in place.

::: code-group

```java
String code = "LAB-204";
String room = code.substring(4, 7);
String building = code.substring(0, 3);
String label = building + " room " + room;
String moved = code.replace("204", "305");
System.out.println(label); // LAB room 204
System.out.println(moved); // LAB-305
```

```python
code = "LAB-204"
room = code[4:7]
building = code[0:3]
label = building + " room " + room
moved = code.replace("204", "305")
print(label)  # LAB room 204
print(moved)  # LAB-305
```

:::

Java substring bounds must be valid. Python slices can clip an endpoint beyond the string length, while direct indexing can still fail. Check assumptions about input length rather than expecting all languages to handle invalid bounds identically.

## Local and wider scope

A local variable belongs to a function/method or block. A parameter is local to its call. A wider-scope variable can be accessed by several functions subject to language rules. Java has no free-standing global variables: class fields provide wider shared state. Prefer explicit parameters and return values when sharing state is unnecessary.

::: code-group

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

```python
fee = 2  # module-level variable

def price(tickets):
    subtotal = tickets * 5
    return subtotal + fee

tickets = 3
result = price(tickets)
print(result)  # 17
```

:::

The argument `tickets` in the caller supplies 3 to the parameter. `subtotal` is local to `price`; the caller receives 17 through `return`. Reassigning a Python module-level variable inside a function requires `global`; ordinary local assignments otherwise create local bindings. Avoid unnecessary shared mutable state because it makes changes harder to trace and test.

## Why modularize?

A separate input-validation function can be tested with valid, boundary and invalid inputs. A calculation function can be reused by several screens. Clear responsibilities also limit the places to change when a rule changes. Excessive tiny functions or hidden shared-state dependencies can reduce clarity, so justify the design with its actual use.

## Independent practice

1. For `code = "BUS-731"`, extract `731` and construct `Route 731` in your chosen language.
2. Trace `price(4)` in the example.
3. Explain why the caller cannot simply print the function's local variable `subtotal`.

<details><summary>Answers</summary>

Java: `String route = "Route " + code.substring(4, 7);` Python: `route = "Route " + code[4:7]`. The function returns 22. `subtotal` is outside the caller's scope; return the required result instead.

</details>
