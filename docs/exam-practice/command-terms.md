# Command Term Practice

## Start here

Use the [command-term reference](../glossary/command-terms) for meanings. This page is for applying those meanings to original Computer Science questions. Answer before opening the example, then identify whether an error concerns the concept, the command term or the scenario link.

## Same topic, different task

### Question 1: state

State the number of bits in an IPv4 address.

<details><summary>Answer</summary>

32 bits. A long account of packet routing is not required.

</details>

### Question 2: explain

A visitor's laptop and the school's records server are placed on separate subnets. Explain why routing and access rules are both needed if the visitor is allowed to use one public service on that server.

<details><summary>Example answer</summary>

Routing forwards permitted traffic between the subnets. Access rules restrict which destinations or services the visitor can reach. Routing alone does not express the school's access policy, and a rule permitting a service is ineffective if no route exists.

</details>

## Similarities and differences

### Question 3: compare

Compare the purposes of bubble sort and selection sort.

<details><summary>Example answer</summary>

Both reorder a collection into a required order by comparing values and moving them. Both can prepare data for ordered output or a later binary search. This answer addresses similarities in purpose.

</details>

### Question 4: distinguish

Distinguish the way bubble sort moves values from the way selection sort places values.

<details><summary>Example answer</summary>

Bubble sort compares neighbouring items and swaps an out-of-order pair. Selection sort scans the remaining unsorted section for its minimum and places that value at the next sorted position.

</details>

### Question 5: compare and contrast

Compare and contrast an array and an array-backed dynamic list for a changing registration list.

<details><summary>Example answer</summary>

Both store an indexed sequence and allow traversal. A fixed-size array keeps its length after creation, while a dynamic list supports adding and removing registrations. The dynamic list may reserve spare capacity or copy data when it grows, so its flexibility has memory and resizing costs.

</details>

## Evidence and judgement

### Question 6: deduce

A model performs well on local daylight photographs but poorly on night photographs. The training examples were almost all captured in daylight. Deduce one plausible reason for the performance difference.

<details><summary>Example answer</summary>

The training data may not represent night conditions well, so the learned patterns may not generalize to them. This is a conclusion supported by the evidence, not proof that every failure has that cause.

</details>

### Question 7: evaluate

A small wildlife club has intermittent internet access and needs immediate alerts from a remote camera. Evaluate processing every image in the cloud instead of using a compact local model.

<details><summary>Example answer</summary>

Cloud processing can provide more resources and simplify centralized updates, but uploading each image depends on a working connection and adds transfer delay and data cost. Since immediate alerts and intermittent coverage are central constraints, local inference is a stronger initial choice if a sufficiently accurate model fits the device. Cloud resources may still help with training or later analysis. The conclusion follows from the requirements and acknowledges the local model's limits.

</details>

### Question 8: justify

Justify choosing a queue for a help desk that promises to serve requests in arrival order.

<details><summary>Example answer</summary>

Enqueue adds each request at the rear and dequeue takes the oldest pending request from the front. This preserves the promised FIFO service order. If urgent cases are prioritized, the service must state a different policy rather than claiming strict arrival-order handling.

</details>

## Calculation and construction

### Question 9: calculate

Convert hexadecimal `3B` to decimal, showing working.

<details><summary>Answer</summary>

`3 × 16 + 11 = 59`. Showing the positional calculation demonstrates how the answer was obtained.

</details>

### Question 10: construct

Construct the truth table for `A XNOR B`.

<details><summary>Answer</summary>

| A | B | Output |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

All four input combinations and their correct outputs are required.

</details>

## Review your answer

Choose one response to improve. Check the [reference](../glossary/command-terms), identify the missing reasoning or representation, and rewrite only what is needed. Do not pad a correct short response simply because a different question used more marks.
