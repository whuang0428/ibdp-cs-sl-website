# SQL: Related Tables and Data Changes

[Checklist](#core-checklist) · [Try it](#independent-practice)

## Start here

**Interactive** · [Match rows with a JOIN](../interactive-demos/sql-join-visualizer#interactive-demo)

Learn [SELECT](./sql-select) and [conditions and sorting](./sql-conditions-sorting) first. Then connect related tables with a join, distinguish row filters from group filters, and explain how data changes affect integrity and indexes.

## Syllabus mapping

| Codes | SL focus |
|---|---|
| A3.3.1 | DDL and DML |
| A3.3.2 | Two-table queries, joins, filtering, grouping and ordering |
| A3.3.3 | INSERT, UPDATE, DELETE and index maintenance |

## Core checklist

- Distinguish a structural change from a change to stored records.
- Join using the intended matching key, then apply conditions.
- Use BETWEEN inclusively and LIKE with `%`.
- Distinguish WHERE from HAVING.
- Explain how an index helps reads but adds work to writes.

## DDL, DML and a small dataset

**Data definition language (DDL)** defines structures, for example `CREATE TABLE` and `ALTER TABLE`. **Data manipulation language (DML)** works with records, for example `INSERT`, `UPDATE` and `DELETE`. Some classifications group SELECT under DML; others call retrieval DQL. The essential distinction is structure versus data.

Open a blank practice database in a SQLite editor. Run the setup block below once, then run each query separately and compare the returned rows with the tables shown. The examples also work in many other SQL systems. Use a new empty database to restart.

```sql
CREATE TABLE Club (
    ClubID INTEGER PRIMARY KEY,
    ClubName VARCHAR(40) NOT NULL
);
CREATE TABLE Member (
    MemberID INTEGER PRIMARY KEY,
    MemberName VARCHAR(40) NOT NULL,
    YearGroup INTEGER NOT NULL,
    ClubID INTEGER,
    FOREIGN KEY (ClubID) REFERENCES Club(ClubID)
);
INSERT INTO Club VALUES (1, 'Coding'), (2, 'Drama');
INSERT INTO Member VALUES
    (11, 'Ari', 11, 1),
    (12, 'Bea', 12, 1),
    (13, 'Chen', 12, 2),
    (14, 'Dara', 10, 2);
```

## Join two related tables

```sql
SELECT Member.MemberName, Club.ClubName
FROM Member
JOIN Club ON Member.ClubID = Club.ClubID
WHERE Member.YearGroup BETWEEN 11 AND 12
ORDER BY Member.MemberName ASC;
```

| MemberName | ClubName |
|---|---|
| Ari | Coding |
| Bea | Coding |
| Chen | Drama |

`JOIN ... ON` matches each member to the appropriate club. An inner join includes matching pairs only. A missing join condition can combine unrelated rows; joining names instead of the intended key can produce incorrect matches. Qualify an ambiguous column with its table name.

`BETWEEN 11 AND 12` includes both endpoints. `WHERE Club.ClubName LIKE 'Co%'` matches names starting with `Co`; `%` can match zero or more characters. SQL dialects and collations differ in case sensitivity, so use the conventions specified in a question or practice environment.

## DISTINCT, GROUP BY and HAVING

`DISTINCT` removes duplicate projected rows. `GROUP BY` forms groups of rows with the same values; `WHERE` filters individual rows before grouping and `HAVING` filters groups afterwards.

This SL example groups year values without calculating an aggregate:

```sql
SELECT YearGroup
FROM Member
WHERE ClubID = 1
GROUP BY YearGroup
HAVING YearGroup >= 12
ORDER BY YearGroup DESC;
```

The output is one row containing `12`. A simpler query could use `SELECT DISTINCT YearGroup` with both conditions in WHERE; this example isolates the different clause roles. In grouped queries, selected non-aggregate columns should be grouping columns.

<details><summary>Optional HL example: counting rows in groups</summary>

Constructing aggregate calculations is A3.3.4, an HL topic. This example shows a common use of HAVING; it is not an additional SL aggregate-function checklist.

```sql
SELECT ClubID, COUNT(*) AS MemberCount
FROM Member
GROUP BY ClubID
HAVING COUNT(*) >= 2
ORDER BY ClubID;
```

Both clubs have two members. WHERE cannot replace the group condition `HAVING COUNT(*) >= 2` because the count is obtained after grouping.

</details>

## Insert, update and delete

```sql
INSERT INTO Member (MemberID, MemberName, YearGroup, ClubID)
VALUES (15, 'Eli', 11, 1);

UPDATE Member
SET YearGroup = 12
WHERE MemberID = 15;

DELETE FROM Member
WHERE MemberID = 15;
```

INSERT adds a record, UPDATE changes matching records, and DELETE removes matching records while leaving the table structure. A missing WHERE in UPDATE or DELETE affects all rows. Keys and constraints can reject changes that would break integrity.

An **index** is an additional structure that helps locate records efficiently. An index on ClubID can help find a club's members. Inserting or deleting a record, or changing an indexed value, can require index updates as well as table updates. Indexes therefore use storage and add write overhead. Large changes may make reorganization or rebuilding useful; the DBMS and workload determine what maintenance is needed.

## Independent practice

Use the setup above. For a single session, try [the query](#practice-a3-3-2), [the temporary record](#practice-a3-3-3) and finally [the schema change](#practice-a3-3-1).

### A3.3.1 — A club adds a meeting room {#practice-a3-3-1}

Using the [practice database](#ddl-dml-and-a-small-dataset), decide which SQL language type adds a room column and which assigns room R2 to Coding. Write both statements. Run this task last or in a fresh copy because the first statement changes the table structure.

<details><summary>Check your answer</summary>

```sql
ALTER TABLE Club ADD COLUMN Room VARCHAR(12);
UPDATE Club SET Room = 'R2' WHERE ClubID = 1;
SELECT ClubName, Room FROM Club ORDER BY ClubID;
```

`ALTER TABLE` is DDL and changes the structure. `UPDATE` is DML and changes a record. The two rows are Coding with R2 and Drama with `NULL` because no room was assigned to Drama.

</details>

### A3.3.2 — Find year groups for an assembly {#practice-a3-3-2}

Use the [Club and Member rows](#ddl-dml-and-a-small-dataset). List each combination of club and year group once for clubs whose names start with C or D. Include years 10 through 12, exclude names starting with B, keep only groups for Year 11 or above and sort by year descending, then club ascending. Predict the result before running your query.

<details><summary>Check your answer</summary>

```sql
SELECT c.ClubName, m.YearGroup
FROM Club c
JOIN Member m ON c.ClubID = m.ClubID
WHERE (c.ClubName LIKE 'C%' OR c.ClubName LIKE 'D%')
  AND m.YearGroup BETWEEN 10 AND 12
  AND m.MemberName NOT LIKE 'B%'
GROUP BY c.ClubName, m.YearGroup
HAVING m.YearGroup >= 11
ORDER BY m.YearGroup DESC, c.ClubName ASC;
```

| ClubName | YearGroup |
|---|---|
| Drama | 12 |
| Coding | 11 |

`WHERE` removes Bea before grouping. `HAVING` drops Drama's Year 10 group. Here the year condition could also be applied before grouping. To check the grouping, temporarily add another Year 11 Coding member named Kai. The grouped result should stay the same.

</details>

### A3.3.3 — A temporary member changes clubs {#practice-a3-3-3}

Start with the [original rows](#ddl-dml-and-a-small-dataset). Add member 21, Noor, in Year 11 to Drama. Move only Noor to Coding, check the result and remove the temporary record. Explain the effect on an index on `Member.ClubID`.

<details><summary>Check your answer</summary>

```sql
INSERT INTO Member (MemberID, MemberName, YearGroup, ClubID)
VALUES (21, 'Noor', 11, 2);
UPDATE Member SET ClubID = 1 WHERE MemberID = 21;
SELECT MemberName, ClubID FROM Member WHERE MemberID = 21;
DELETE FROM Member WHERE MemberID = 21;
SELECT MemberID FROM Member WHERE MemberID = 21;
```

The first query returns `Noor | 1`. The last returns no rows. The primary-key condition limits each change to Noor. The index needs an entry when Noor joins, a changed entry when the club changes and removal when Noor leaves. That extra write cost can be worthwhile for frequent club searches. Large batches of changes may justify index maintenance after measuring performance.

</details>

### More practice

1. Write a query giving the names of Year 12 members of Drama, using both tables.
2. Explain the difference between `DELETE FROM Member` and changing the table definition.
3. Explain one benefit and one cost of indexing ClubID when membership changes often.

<details><summary>Answers</summary>

```sql
SELECT Member.MemberName
FROM Member
JOIN Club ON Member.ClubID = Club.ClubID
WHERE Member.YearGroup = 12 AND Club.ClubName = 'Drama';
```

The result is Chen. DELETE removes records; DDL changes the structure. An index can speed up matching members, but membership updates also need to maintain index entries and the index consumes storage.

</details>

## Quick self-test

Explain the route `FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY` as a conceptual processing order. It is not a promise about the DBMS optimizer's physical execution plan.
