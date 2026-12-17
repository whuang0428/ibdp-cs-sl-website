# SL Paper 2 Timed Practice 2

**75 minutes · 50 marks · Answer all questions**

This original practice paper uses the Java option. Some tasks require explanations or designs without code. Use paper or a blank editor without running the code until your time is up. Leave the answers closed.

## Scenario — seat reservations

A community theatre runs short performances. Its booking screen shows rows of seats. A rectangular `boolean[][] booked` stores one performance. A value of `true` means a seat is taken. Rows and columns start at zero. The theatre has at least one row and at least one seat in each row.

Groups of one to four people must sit next to each other in the same row. Staff want the leftmost run of enough free seats in a requested row. An unsuccessful request must leave every seat unchanged. When a show is full, staff serve waiting customers in arrival order.

## Questions

### 1. Problem specification [5 marks]

Identify two inputs needed to find seats in a given seating plan **[2]**. Write one measurable success criterion for a failed request **[2]**. Identify one detail about a customer that can be ignored when searching for seats **[1]**.

### 2. Tracing a row [6 marks]

Trace this Java fragment. Record `i`, `run` and `longest` after each loop iteration **[5]**. State the output **[1]**.

*Inside main · fragment*

```java
boolean[] row = {false, true, false, false, true};
int run = 0;
int longest = 0;
for (int i = 0; i < row.length; i++) {
    if (row[i]) {
        run = 0;
    } else {
        run++;
        if (run > longest) longest = run;
    }
}
System.out.println(longest);
```

### 3. Finding adjacent seats [9 marks]

Write a Java method `static int firstBlock(boolean[][] booked, int row, int size)`. Return the first column of the leftmost suitable block in the requested row. Return `-1` for an invalid row, an invalid group size or no suitable block. Do not change any seats. Assume the array meets the scenario conditions.

### 4. Test design [6 marks]

For a theatre containing a single row `{false, false, true, false}`, design three tests for `firstBlock`. Include a successful boundary case, a valid request that cannot be fulfilled and an invalid request. Give the inputs and expected return value for each.

### 5. Waiting customers [5 marks]

Explain which data structure fits the required service order and why **[2]**. Customers A and B arrive, one customer is served, C arrives and one more customer is served. State both customers served in order and who is still waiting **[3]**.

### 6. One ticket type [8 marks]

Each ticket type has its own remaining quota. Write a Java class `TicketType` with a private integer field, a constructor accepting a non-negative starting quota and a public method `boolean sell(int amount)`. Assume the constructor receives a valid argument. A sale succeeds only for a positive amount no greater than the remaining quota. Update the quota only on success and return the result **[6]**. Explain why the field should be private **[2]**.

### 7. Booking records [6 marks]

A separate log stores one booking per line, for example `EVE,3`. Staff must keep earlier bookings when adding a record. Assume a `String` called `line` holds one valid record without a line break.

1. Write Java code to append `line` and a line break to `sales.txt` and close the writer. Assume the file is empty or ends with a line break. You may use `java.io.*`. **[4]**
2. Explain what the program should tell staff and what it should avoid claiming if writing fails. **[2]**

### 8. Efficiency and debugging [5 marks]

A proposed solution checks every seat in the requested row once and uses only a few counters. Give its worst-case time and auxiliary space complexity in terms of the number of columns `n`, with reasons **[4]**. A different solution skips the final seat. Describe one debugger observation that would help locate this error **[1]**.

## Stop the timer and mark

Give credit for equivalent correct Java solutions. Compare the steps and the effects on data, then test your own code.

<details>
<summary>1. Problem specification · 5 marks</summary>

Use the requested row [1] and group size [1]. When a row has no suitable block, the search must report failure [1] and every seat must match its previous state [1]. The customer's date of birth is irrelevant to locating a free block [1].

</details>

<details>
<summary>2. Trace · 6 marks</summary>

| i | run | longest |
|---:|---:|---:|
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 2 | 1 | 1 |
| 3 | 2 | 2 |
| 4 | 0 | 2 |

Give one mark for each complete correct row [5]. The output is `2` [1].

</details>

<details>
<summary>3. Finding adjacent seats · 9 marks</summary>

*Class member · outside main*

```java
static int firstBlock(boolean[][] booked, int row, int size) {
    if (row < 0 || row >= booked.length) return -1;
    if (size < 1 || size > 4) return -1;
    int run = 0;
    for (int col = 0; col < booked[row].length; col++) {
        if (booked[row][col]) {
            run = 0;
        } else {
            run++;
            if (run == size) return col - size + 1;
        }
    }
    return -1;
}
```

Give one mark each for the method signature, both row bounds, both size bounds, initialising the run, traversing the requested row including its last seat, resetting on an occupied seat, increasing on a free seat, returning the first correct starting column, and returning failure after exhausting the row without changing seats [9].

</details>

<details>
<summary>4. Test design · 6 marks</summary>

| Purpose | Row | Size | Expected |
|---|---:|---:|---:|
| Minimum valid size | 0 | 1 | 0 |
| Three free seats, separated | 0 | 3 | -1 |
| Row outside the array | 1 | 1 | -1 |

Give one mark per suitable input pair and one per corresponding result. A group of two at row zero should also return zero. Compare the seating plan before and after each call.

</details>

<details>
<summary>5. Waiting customers · 5 marks</summary>

Use a queue [1]. New customers join the rear while staff remove from the front, so the first arrival is served first [1]. A is served first [1], B second [1] and C remains [1].

</details>

<details>
<summary>6. One ticket type · 8 marks</summary>

*Companion file · TicketType.java*

```java
public class TicketType {
    private int remaining;

    public TicketType(int quota) {
        remaining = quota;
    }

    public boolean sell(int amount) {
        if (amount <= 0 || amount > remaining) return false;
        remaining -= amount;
        return true;
    }
}
```

Award one mark each for the class with a private instance field, initialising it through the constructor, the method signature, checking both limits, deducting only for valid sales and returning the correct result on both paths [6]. A private field blocks outside code from changing it directly [1]. Requiring calls through `sell` keeps the quota from going negative [1].

</details>

<details>
<summary>7. Booking records · 6 marks</summary>

*Inside main · fragment*

```java
try (FileWriter writer = new FileWriter("sales.txt", true)) {
    writer.write(line);
    writer.write(System.lineSeparator());
} catch (IOException error) {
    System.out.println("Could not confirm the save. Check the log before retrying.");
}
```

Give one mark each for opening the correct file in append mode, writing the record, writing the line break and ensuring closure with try-with-resources or equivalent [4]. Tell staff the save could not be confirmed [1]. Avoid reporting a successful save because the log may be incomplete [1].

</details>

<details>
<summary>8. Efficiency and debugging · 5 marks</summary>

The scan takes O(n) time [1] because it visits n seats with bounded work at each seat [1]. Its extra space is O(1) [1] because the number of counters stays fixed as n grows [1]. Watch the column variable at the loop condition. If the loop exits when the column first equals `n - 1`, the last valid index has never been processed [1].

</details>

## Review your result

Add the eight scores out of 50. Revisit [two-dimensional arrays](../b2-programming/two-dimensional-arrays), [file processing](../b2-programming/file-processing) or [encapsulation](../b3-oop/encapsulation) for a missed skill. Retry Question 3 with a block that ends in the last column. For another paper, try [Northbridge equipment loans](./paper-2-integrated-practice).
