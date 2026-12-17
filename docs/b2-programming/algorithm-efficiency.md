# Algorithm Efficiency

## Start here

[Try the independent practice](#independent-practice)

Big O describes how resource use grows as input size `n` grows. It is not an exact runtime in seconds. State the algorithm, input size, case and resource being analysed before giving a complexity.

## Syllabus mapping

B2.4.1–B2.4.3 — SL core. Apply time and space analysis to [searching](./searching) and [sorting](./sorting).

## Core checklist

- Identify constant, logarithmic, linear and quadratic growth.
- Count a loop's repeated work and combine nested or sequential loops.
- Distinguish time from auxiliary space.
- Explain how input order and early stopping affect a stated case.

## Counting growth

| Pattern | Reason | Time |
|---|---|---|
| Access one indexed array item | Work does not grow with the number of items | O(1) |
| Halve a search interval repeatedly | Each step removes roughly half the candidates | O(log n) |
| Visit each item once | Work grows in proportion to n | O(n) |
| For each item, visit all n items | About n × n iterations | O(n²) |

Two separate full traversals do `n + n` work, so they are O(n), not O(n²). Nested loops whose inner length is `n − i − 1` do `n(n − 1)/2` comparisons, which is O(n²). Ignore constant factors and lower-order terms when describing the dominant growth.

## Search and sort choices

| Algorithm and implementation | Best time | Worst time | Auxiliary space |
|---|---|---|---|
| Linear search with early return | O(1) | O(n) | O(1) |
| Iterative binary search | O(1) | O(log n) | O(1) |
| Bubble sort with an early-exit flag | O(n) | O(n²) | O(1) |
| Selection sort with repeated minimum scan | O(n²) | O(n²) | O(1) |

Binary search requires sorted data and suitable indexed access. Sorting an unsorted list just to perform one search can cost more than a linear scan. Repeated searches may justify preparing a sorted structure.

A bubble sort without early exit still runs its nested comparison loops on an already sorted array and is O(n²) in that case. Analyse the code shown, rather than assigning one best-case answer to every implementation.

## Space: state what is counted

Auxiliary space is extra working memory beyond the input. A loop using a few indexes and a temporary swap value needs O(1) auxiliary space. A copied list of n items needs O(n) extra space. Including the original input, the total storage can be O(n) even when auxiliary space is O(1). A visualizer storing every trace snapshot uses more memory than the underlying in-place algorithm.

## Worked scaling example

Increasing n from 100 to 1000 multiplies linear work by about 10 and quadratic work by about 100, ignoring constants. A binary search needs about 7 comparisons for 100 items and 10 for 1000 items in the worst case. Hardware and implementation still affect measured time.

## Independent practice {#independent-practice}

### B2.4.1 · Estimate the cost of a badge check {#practice-b2-4-1}

An event app compares every badge ID with every later ID to find duplicates. For this analysis it always completes both loops. It stores only the array, two indexes and a counter.

1. Count the comparisons for 5 IDs and give a formula for `n`.
2. State the time and auxiliary-space complexities. What if the program also copies the input array?
3. An alternative scans the original array twice, once to count active badges and once to print them. Is its running time also quadratic?

<details>
<summary>Check your counts before simplifying</summary>

For 5 IDs, the passes do `4 + 3 + 2 + 1 + 0 = 10` comparisons. For `n` IDs the sum is `n(n − 1)/2`. The dominant term grows quadratically, so time is **O(n²)**. Doubling a large input roughly quadruples the comparisons.

The two indexes and counter occupy **O(1)** extra space. Copying the array uses **O(n)** extra space, even though the comparison time stays quadratic. Two separate scans perform `n + n` visits, so their time is **O(n)**. They solve a different task and cannot substitute for duplicate detection.

</details>
