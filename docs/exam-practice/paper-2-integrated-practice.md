# Paper 2 Theme B Integrated Practice

**Timed practice 1 · 75 minutes · 50 marks · Java**

Read the Northbridge rules and attempt Questions 1–8 without opening the answers. Stop at the end of Question 8. Use the worked examples only after marking. This original exercise uses the Java language option and includes questions that require no programming. Follow the instructions for your own examination session.

For another independent attempt, open [Paper 2 timed practice 2](./paper-2-timed-practice).

## Original scenario: Northbridge Equipment Loans

Northbridge School lends cameras, tripods, microphones, and robotics kits to students. The current paper system causes duplicate bookings and makes overdue items difficult to find.

The proposed program stores:

- each student's `studentId`, name, and active-loan count
- each item's `itemId`, category, condition, and availability
- each loan's student, item, loan date, due date, and return status
- a waiting list when every item in a requested category is unavailable

The main rules are:

1. A student may have at most three active loans.
2. An item can be issued only when it is available and its condition is not `Repair`.
3. A return updates the item and loan together.
4. A waiting-list request should not be duplicated for the same student and category.
5. Staff need a report of overdue loans.

## Integrated practice set

Answer all eight questions. Assume valid, non-null inputs unless a question specifies otherwise. Use Java for programming answers.

### Question 1: decomposition **[4 marks]**

Outline two subproblems that must be solved when an item is returned.

<details>
<summary>Suggested answer points</summary>

- Locate and validate the active loan record so the correct transaction is closed.
- Update the return date/status in the loan record.
- Update the item's condition and decide whether it becomes available or needs repair.
- Decrease the correct student's active-loan count.
- Treat related changes as one safe operation so partial state is not stored.

Score two subproblems. For each, give one mark for a specific task and one for a correct link to a record or state change.

</details>

### Question 2: trace **[5 marks]**

A separate diagnostic routine groups sample counts. Trace `current`, the comparison result, `accepted` and `waiting` after each iteration. State the final values of `waiting` and `accepted`.

*Inside main · fragment*

```java
int[] requests = {2, 4, 1, 3};
java.util.ArrayList<Integer> waiting = new java.util.ArrayList<>();
int accepted = 0;
for (int current : requests) {
    if (current < 3) accepted++;
    else waiting.add(current);
}
```

<details>
<summary>Suggested trace</summary>

| `current` | `< 3` | `accepted` | `waiting` |
|---:|:---:|---:|---|
| 2 | true | 1 | `[]` |
| 4 | false | 1 | `[4]` |
| 1 | true | 2 | `[4]` |
| 3 | false | 2 | `[4, 3]` |

Final values are `accepted = 2`, `waiting = [4, 3]`. Give one mark per correct row and one for the complete pair of final values.

</details>

### Question 3: algorithm design **[7 marks]**

Write a Java method for `canBorrow(activeLoanCount, itemAvailable, itemCondition)`. Return true only when all three borrowing rules hold. **[5]** Explain why the conditions use AND rather than OR. **[2]**

<details>
<summary>One possible solution</summary>

*Class member · outside main*

```java
static boolean canBorrow(int activeLoanCount, boolean itemAvailable, String itemCondition) {
    return activeLoanCount < 3 && itemAvailable && !itemCondition.equals("Repair");
}
```

For this practice, award one mark each for parameters, the limit test, availability test, repair test and a correct Boolean return using all rules. AND requires every rule to hold [1]; OR could allow a repair item just because the student is below the limit [1].

Equivalent logically correct structures are acceptable. The key evidence is that all three rules are tested and a Boolean result is returned on every path.

</details>

### Question 4: OOP **[6 marks]**

A proposed `EquipmentItem` class has fields for condition and availability. It provides `issue()` and `returnItem(newCondition)` operations. Explain two ways to use encapsulation to protect the item’s state.

<details>
<summary>Suggested answer points</summary>

- Java private attributes restrict direct changes. For example, another class cannot set the availability flag directly to bypass an issue check.
- The `issue` method checks both availability and condition before changing state.
- The return method updates condition and availability together, so an item marked `Repair` is not made available.
- Public methods provide controlled behaviour while hiding the internal representation.

Score two distinct examples. For each, give one mark for a mechanism, one for what the code checks or controls and one for the effect on a loan. For example, `issue()` can refuse an unavailable item so two students cannot borrow it at once.

</details>

### Question 5: testing **[6 marks]**

Design three distinct tests for `canBorrow` and give the expected result for each.

<details>
<summary>Suggested test set</summary>

| Inputs | Expected | Purpose |
|---|:---:|---|
| `2, true, "Good"` | `true` | boundary: one below the maximum |
| `3, true, "Good"` | `false` | boundary: already at the maximum |
| `1, true, "Repair"` | `false` | condition rule |

Give one mark for each distinct input case and one for its expected result. Another useful test is `1, false, "Good" -> false` for an unavailable item.

</details>


### Question 6: string processing **[6 marks]**

Each loan reference has the form `CAM-204`, with exactly three category letters, a hyphen and three digits. In Java, extract the category **[2]**, replace the numeric part with `305` **[2]**, and explain a validation check before extraction **[2]**.

<details><summary>Suggested answer</summary>

Java: `String category = reference.substring(0, 3); String changed = category + "-305";` Each pair of marks rewards correct bounds/operation and the required result. Check the length is 7 and the separator is at index 3 before processing [1]; reject an incorrectly formatted input rather than treating unrelated characters as a loan reference [1].

</details>

### Question 7: exception handling **[6 marks]**

The program converts typed text to a whole-number loan count. Explain the roles of try, a specific catch handler and finally **[3]**. Give the expected behaviour for input `three` **[2]**, and explain why exception handling does not fix a wrong maximum-loan condition **[1]**.

<details><summary>Suggested answer</summary>

try encloses the conversion [1]; a matching NumberFormatException handler deals with conversion failure [1]; finally supports an action as control leaves the attempt in normal execution, whether conversion succeeds or fails [1]. `three` should produce an understandable input error [1] and no accepted count or loan update [1]. A valid conversion followed by a wrong comparison can produce an incorrect result without raising an exception [1].

</details>

### Question 8: search and scaling **[10 marks]**

The sorted item IDs are `[12, 21, 35, 48, 60]`. Use an iterative binary search with `mid = low + floor((high − low)/2)` to find 48. Record low, high and mid for each iteration **[3]**. Explain why this requires sorted data **[2]**. Compare and contrast its worst-case time with linear search **[3]**, then distinguish the algorithm's auxiliary space from its input storage **[2]**.

<details><summary>Suggested answer</summary>

The intervals are `(0,4,2)` then `(3,4,3)`, returning index 3 [3: first interval, second interval, result]. Sorting tells the search which half cannot contain the target [1]; without that ordering it could discard the matching item [1]. Both compare candidate values with the target [1]. Linear search can inspect n items, O(n) [1]; binary search halves the remaining interval, O(log n) [1]. The iterative algorithm uses a fixed number of working variables, O(1) auxiliary space [1]; the n stored input items occupy O(n) space [1].

</details>

**End of timed practice.** Add your marks out of 50. If you lost marks on tracing or method design, use Parts 1–3 below. For state changes and testing, use Parts 4–5. Retry a weak question with different inputs.

## Worked examples after marking

### Decomposition table

| Subproblem | Inputs | Processing | Output |
|---|---|---|---|
| Validate student | student ID, active-loan count | find student; compare count with limit | allowed / reason refused |
| Find item | requested category, item records | search for matching available safe item | item ID or `NOT_FOUND` |
| Issue loan | student, item, dates | validate; create loan; update item and count | confirmation or error |
| Return item | loan ID, returned condition | find active loan; close it; update item | return confirmation |
| Overdue report | active loans, current date | select loans whose due date has passed | overdue-loan list |

### Abstraction choices

The program needs identifiers, availability, condition, dates, and active-loan state. It does not need unrelated details such as a student's favourite subject or an item's colour unless a stated requirement later uses them.

This is abstraction: keep information relevant to the problem and ignore unnecessary detail.

## Part 1: trace the existing logic

The array `activeLoans` stores the number of active loans for four students.

*Inside main · fragment*

```java
int[] activeLoans = {1, 3, 2, 0};
int approved = 0;
for (int index = 0; index < activeLoans.length; index++) {
    if (activeLoans[index] < 3) {
        activeLoans[index]++;
        approved++;
    }
}
System.out.println(java.util.Arrays.toString(activeLoans));
System.out.println(approved);
```

### Trace table

| `index` | value before test | `< 3` | value after iteration | `approved` |
|---:|---:|:---:|---:|---:|
| 0 | 1 | true | 2 | 1 |
| 1 | 3 | false | 3 | 1 |
| 2 | 2 | true | 3 | 2 |
| 3 | 0 | true | 1 | 3 |

Final output:

```text
[2, 3, 3, 1]
3
```

### What the trace proves

- the condition is checked before each update
- the second student is not approved because the starting value is already three
- `approved` counts successful changes, not loop iterations
- every array element is visited once

### Trace traps

- changing an element before evaluating the condition
- forgetting that the array uses indexes `0` to `3`
- increasing `approved` on the false branch
- writing only the final output when the question asks for a trace table

## Part 2: design an algorithm

### Requirement

Design a subprogram that searches an array of item records and returns the ID of the first item that:

- matches `requestedCategory`
- is available
- does not have condition `Repair`

Return `NOT_FOUND` if no item is suitable.

### Worked program fragments

For this search, the records are represented by parallel arrays of equal length. Each index describes one item. The Java method belongs inside a class. The return value is a Java `String`.

*Class member · outside main*

```java
static String findAvailableItem(String[] ids, String[] categories,
        boolean[] available, String[] conditions, String requestedCategory) {
    for (int index = 0; index < ids.length; index++) {
        if (categories[index].equals(requestedCategory)
                && available[index] && !conditions[index].equals("Repair")) {
            return ids[index];
        }
    }
    return "NOT_FOUND";
}
```

### Why this algorithm fits

- it checks each item in order using linear search
- all three requirements appear in the condition
- `RETURN` stops the search when the first suitable item is found
- `NOT_FOUND` is returned only after the whole array has been checked

### Alternative design

A version may store the result in a variable and use a flag instead of returning immediately. Either design can be correct if it checks the same rules and terminates safely.

## Part 3: turn a plan into Java

The following subprogram counts active loans that are overdue. Assume `daysLate` contains a positive number for an overdue loan, `0` when due today, and a negative number before the due date.

### Optional learning pseudocode

```text
FUNCTION countOverdue(daysLate)
    count = 0
    FOR EACH value IN daysLate
        IF value > 0 THEN
            count = count + 1
        ENDIF
    ENDFOR
    RETURN count
ENDFUNCTION
```

### Java

*Class member · outside main*

```java
public static int countOverdue(int[] daysLate) {
    int count = 0;

    for (int value : daysLate) {
        if (value > 0) {
            count++;
        }
    }

    return count;
}
```

### Quick trace

Input:

```text
daysLate = [-2, 0, 5, 1, -1]
```

The function returns `2` because only `5` and `1` are greater than zero.

## Part 4: apply OOP to the scenario

One class can protect each equipment item's state.

### UML-style design

```text
EquipmentItem
---------------------------------
- itemId : String
- category : String
- condition : String
- available : boolean
---------------------------------
+ EquipmentItem(itemId, category)
+ getItemId() : String
+ isAvailable() : boolean
+ issue() : boolean
+ returnItem(newCondition) : void
```

### Java version

*Companion file · EquipmentItem.java*

```java
public class EquipmentItem {
    private String itemId;
    private String category;
    private String condition;
    private boolean available;

    public EquipmentItem(String itemId, String category) {
        this.itemId = itemId;
        this.category = category;
        this.condition = "Good";
        this.available = true;
    }

    public String getItemId() {
        return itemId;
    }

    public boolean isAvailable() {
        return available;
    }

    public boolean issue() {
        if (available && !condition.equals("Repair")) {
            available = false;
            return true;
        }
        return false;
    }

    public void returnItem(String newCondition) {
        condition = newCondition;
        available = !newCondition.equals("Repair");
    }
}
```

### OOP explanation

Java restricts access to the private fields. The `issue` method checks availability and condition before changing the object. The `returnItem` method keeps condition and availability changes together.

This is encapsulation: the class controls how its state is read and changed.

## Part 5: testing and debugging

### Test table for the complete issuing workflow

These are system-level tests. The EquipmentItem class above handles item state only; the caller must also check the student limit, create the loan and update the count.

| Test type | Starting state | Attempt | Expected result | Reason |
|---|---|---|---|---|
| Normal | available, condition `Good`, student has 1 loan | issue item | accepted; item becomes unavailable; count becomes 2 | all rules are satisfied |
| Boundary | available, condition `Good`, student has 2 loans | issue item | accepted; count becomes 3 | reaches maximum exactly |
| Invalid/rule violation | available, condition `Good`, student has 3 loans | issue item | refused; no state changes | maximum already reached |
| Invalid/rule violation | available, condition `Repair` | issue item | refused; no loan created | unsafe item cannot be issued |
| State conflict | unavailable item | second issue request | refused; no duplicate active loan | item is already on loan |

### Transaction-style update

Issuing an item changes several related records:

```text
create loan record
set item unavailable
increase student's active-loan count
```

These changes should succeed together. If the loan record cannot be created, the item must not remain unavailable and the student's count must not increase. This prevents a half-completed issue operation.

### Debugging example

Faulty condition:

Java: `if (activeLoanCount <= 3) { ... }`

When `activeLoanCount` is already `3`, the condition is true and incorrectly allows a fourth loan.

Correction:

Java: `if (activeLoanCount < 3) { ... }`

The boundary test with starting count `3` exposes the logic error.

## Scenario-answer pattern

When explaining a design choice, use:

```text
requirement -> computational idea -> implementation action -> effect
```

Example:

```text
The school must prevent a fourth active loan. The program uses selection to compare activeLoanCount with the limit before creating a loan. If the value is already three, the issue operation is refused, so the stored student state remains within the rule.
```

## Common mistakes

| Mistake | Better approach |
|---|---|
| Solving only the syntax | Identify requirements and state changes before writing code |
| Mixing array indexes and stored values | Label both clearly in a trace table |
| Following a plan mechanically | Preserve inputs, conditions, updates, repetition, and returned output |
| Changing private attributes directly | Use methods that validate and coordinate state changes |
| Testing only one valid case | Include boundaries and each important refusal rule |
| Giving code without explanation | Link the algorithm or class design to the equipment-loan requirement |

## Completion checklist

- [ ] I can trace the two algorithms without looking at the answers.
- [ ] I can write `findAvailableItem` in Java.
- [ ] I can explain how the Java loop counts overdue loans.
- [ ] I can identify object state before and after each method call.
- [ ] I can design tests for the maximum-loan, availability, and repair rules.
- [ ] I can justify a solution using details from the scenario.

Continue with [Paper 2 Theme B Skills](./paper-2-theme-b-skills), [B1 Practice](./b1-practice), or [B2 and B3 Practice](./b2-b3-practice).
