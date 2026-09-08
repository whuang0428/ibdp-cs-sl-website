# SQL: Related Tables and Data Changes

## Start here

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

The following examples use a small practice database. Run changes only in your own disposable practice database.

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
