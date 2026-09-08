# Problem Specification

## Start here

Before designing an algorithm, state what problem must be solved and how success can be checked. A specification describes required behaviour and constraints; it does not have to prescribe every implementation detail.

## Syllabus mapping

B1.1.1 — SL core. Continue with [decomposition](./decomposition), [abstraction](./abstraction) and [algorithms](./algorithms). For project evidence, see [IA Criterion A](../ia-support/criterion-a-problem-specification).

## Core checklist

- Identify the user and the problem in its computational context.
- State required inputs, outputs and processing.
- Record constraints and limitations.
- Write measurable criteria for evaluating the solution.

## Worked specification: equipment returns

| Part | Specific requirement |
|---|---|
| Problem | Staff cannot quickly identify which borrowed cameras are overdue |
| User and goal | A technician needs a reliable overdue list before contacting borrowers |
| Inputs | Loan ID, borrower ID, due date, returned flag and today's date |
| Output | Unreturned loans whose due date is before today, sorted by due date |
| Processing | Read loans, validate required values, filter overdue entries, order and display results |
| Constraints | Run on the existing school computer; use synthetic data during development; restrict access to borrower information |
| Limitations | The program cannot discover an unrecorded physical return automatically |
| Success criteria | Exclude returned loans; exclude loans due today; include every unreturned loan due before today; show an empty-result message when none match |

“Make a useful app” cannot be tested precisely. “A loan due today is not listed as overdue” can be checked with a boundary test. Do not choose unnecessary data such as a borrower's home address when an internal ID is sufficient.

## From specification to solution

1. Specify the required behaviour.
2. Decompose it into loading/validation, filtering and presentation.
3. Abstract each loan to the fields used by the rules.
4. Recognize the repeated filtering pattern.
5. Design and trace an algorithm, then evaluate it against the criteria.

Computational thinking can guide a paper workflow or a database design as well as a program.

## Independent practice

A club needs to allocate 20 seats to valid registrations in arrival order. Each person may register once. Write one input requirement, one constraint, one output requirement and two measurable success criteria.

<details><summary>Example answer</summary>

Input: a unique member ID with an arrival order. Constraint: at most 20 confirmed places. Output: confirmed members and a waiting list. Criteria: duplicate IDs never receive two places; with 21 distinct valid registrations, the first 20 are confirmed and the last is waiting. Specify what happens to missing or invalid IDs before implementation.

</details>
