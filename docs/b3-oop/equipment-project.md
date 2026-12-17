# Java project · Equipment loans

## Start here

The media club lends out three items. Build a console program that can tell the next volunteer which ones are available, even after a restart. Work in a new folder with invented item codes. This exercise prepares you for independent development. Choose your own problem and evidence for the [IA](../ia-support/).

You will use [methods](../b2-programming/strings-functions), [arrays](../b2-programming/arrays), [text files](../b2-programming/file-processing) and [encapsulation](./encapsulation).

## Decide what success looks like

| ID | Requirement | Test you can observe |
|---|---|---|
| 1 | Only known items can be borrowed. | `loan X9` reports an unknown item. The list stays unchanged. |
| 2 | Each item can have at most one active loan. | Two requests for C1 succeed once, then report that C1 is already out. |
| 3 | A return must match an active loan. | Return C1 twice. Only the first attempt changes its state. |
| 4 | Keep the status across runs. | Borrow M1, quit and restart. M1 is still out. |

Use C1 for a camera, M1 for a microphone and T1 for a tripod. Store only the IDs of items currently on loan in `loans.txt`, one per line. An empty file means every item is available. A missing file means this is the first run.

## Build in four passes

1. **Model one item.** Draw a UML box for `Equipment`. Give it a private ID and a private Boolean for loan status. Define a constructor and two methods that return whether a change succeeded. Test one object before adding the menu.
2. **Find an item.** Store three objects in an array. Search by ID using `.equals()`. Trace a search for M1 and a failed search for X9.
3. **Handle commands.** Accept `list`, `loan C1`, `return C1` and `quit`. Reject missing IDs and unknown commands. Print the outcome of each attempt.
4. **Save and restore.** On startup, read the file if present. Reject unknown or duplicate IDs in stored data. Save after each successful change. Show an error if saving fails.

<details><summary>Design hint and trace</summary>

| Equipment | Members |
|---|---|
| Private fields | `id: String`, `out: boolean` |
| Public operations | `Equipment(id: String)`, `borrow(): boolean`, `giveBack(): boolean` |

| Input | C1 before | Method result | C1 after |
|---|---|---|---|
| loan C1 | available | true | out |
| loan C1 | out | false | out |
| return C1 | out | true | available |

A method's result indicates whether the request succeeded. After a successful return, the result is true while the stored loan flag is false.

</details>

## Try these runs before opening the solution

Use a fresh practice folder. Enter each command on its own line.

| Run | Commands in order | Expected evidence |
|---|---|---|
| 1 | `loan`, `loan X9`, `list` | A usage hint, an unknown ID message and three available items |
| 1 continued | `loan C1`, `loan C1`, `loan M1`, `quit` | Two successes and one refusal. The file contains C1 and M1 once each. |
| 2 | `list`, `return C1`, `return C1`, `quit` | C1 and M1 initially out. The second return fails. The file contains only M1. |
| 3 | `list`, `return M1`, `quit` | Only M1 initially out. The file ends empty. |

<details><summary>Compare with a working single-class solution</summary>

Save as `Equipment.java`. Run `javac Equipment.java` then `java Equipment`. This example uses one local file for one volunteer at a time. Each save replaces the contents of `loans.txt` in this practice folder.

*Complete program · Equipment.java*

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Scanner;

public class Equipment {
    private final String id;
    private boolean out;

    public Equipment(String id) {
        this.id = id;
        out = false;
    }

    public boolean borrow() {
        if (out) return false;
        out = true;
        return true;
    }

    public boolean giveBack() {
        if (!out) return false;
        out = false;
        return true;
    }

    private static Equipment find(Equipment[] items, String id) {
        for (Equipment item : items) {
            if (item.id.equals(id)) return item;
        }
        return null;
    }

    private static void load(Equipment[] items, Path file) throws IOException {
        if (Files.notExists(file)) return;
        for (String id : Files.readAllLines(file)) {
            Equipment item = find(items, id);
            if (item == null || !item.borrow()) {
                throw new IOException("Unknown or repeated ID in loans.txt");
            }
        }
    }

    private static void save(Equipment[] items, Path file) throws IOException {
        ArrayList<String> ids = new ArrayList<>();
        for (Equipment item : items) {
            if (item.out) ids.add(item.id);
        }
        Files.write(file, ids);
    }

    public static void main(String[] args) {
        Equipment[] items = {
            new Equipment("C1"), new Equipment("M1"), new Equipment("T1")
        };
        Path file = Path.of("loans.txt");
        try (Scanner input = new Scanner(System.in)) {
            load(items, file);
            System.out.println("Enter list, loan ID, return ID or quit");
            while (input.hasNextLine()) {
                String line = input.nextLine().trim();
                if (line.equals("quit")) break;
                if (line.equals("list")) {
                    for (Equipment item : items) {
                        System.out.println(item.id + (item.out ? " out" : " available"));
                    }
                    continue;
                }
                String[] parts = line.split("\\s+");
                if (parts.length != 2 ||
                    !(parts[0].equals("loan") || parts[0].equals("return"))) {
                    System.out.println("Use list, loan ID, return ID or quit");
                    continue;
                }
                Equipment item = find(items, parts[1]);
                if (item == null) {
                    System.out.println("Unknown item");
                    continue;
                }
                boolean loan = parts[0].equals("loan");
                boolean changed = loan ? item.borrow() : item.giveBack();
                if (!changed) {
                    System.out.println(loan ? "Already out" : "Already available");
                    continue;
                }
                save(items, file);
                System.out.println("Saved");
            }
        } catch (IOException e) {
            System.out.println("Stopped. Check loans.txt before continuing: " + e.getMessage());
        }
    }
}
```

`split("\\s+")` separates words at one or more whitespace characters. The expression `condition ? a : b` selects `a` when the condition is true and `b` otherwise. The file stores just the IDs with an active loan. A failed read stops the program before it can overwrite an invalid file.

</details>

## Evaluate your program

Record the actual output for each test and explain any difference. Which line stops a second loan? Why would a second volunteer running the program on a different computer be a problem?

<details><summary>Self-check</summary>

The guard `if (out) return false;` prevents a second loan. The change methods protect the flag, while the menu decides what to report. Local files can diverge across computers. A shared store with a controlled update for each loan could prevent two volunteers from issuing the same item.

</details>

Try a fresh problem under timed conditions in [Paper 2 practice](../exam-practice/paper-2-theme-b-skills), or continue to [databases](../a3-databases/) to model the history of many loans.
