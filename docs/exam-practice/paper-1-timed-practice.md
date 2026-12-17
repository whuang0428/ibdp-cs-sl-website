# SL Paper 1 Timed Practice 2

**75 minutes · 50 marks · Answer all questions**

This original practice paper uses Theme A in Section A and a short researched case study in Section B. Use the official case study for your own session when preparing for the real paper.

## Before the timer — RiverSound

RiverSound runs a library of recordings of local rivers. Solar-powered recorders beside walking paths listen for bird calls. Each recorder can run a small model to identify possible calls. Some recorders have a weak connection to the library. Staff need to know which sites to visit the next morning.

Volunteers have labelled recordings from quiet woodland sites. Traffic noise is common at new sites beside roads. A microphone can also capture conversations. The library wants to publish a sound map where visitors can play short clips at their recorded locations.

**Independent research.** Look up how a small device can filter audio locally, how background noise can affect predictions and how an organisation can reduce privacy risks before sharing recordings. Record a source, a finding and one limitation for each. Keep case facts separate from your findings. Put your research notes away before starting.

## Section A — 38 marks

Allow about 55 minutes. These questions concern different systems. Use each question’s own details.

### 1. Audio archive [7 marks]

An archive samples sound 16,000 times per second using 16 bits per sample and one channel.

1. Explain how sampling and bit depth represent sound. **[2]**
2. Calculate the size in bytes of a 10-second recording before compression. Ignore file headers and show your working. **[3]**
3. The archive must preserve the original samples for later analysis. Recommend a type of compression and justify it. **[2]**

### 2. Access rules [7 marks]

A workshop admits a member if the member has a valid card (`C`) or a staff override (`S`), provided the workshop is **not** closed (`L`). A value of 1 means true.

1. Write a Boolean expression for admission. **[2]**
2. Construct the eight-row truth table, including the intermediate result for the card or override. **[4]**
3. A faulty circuit lets a valid card bypass the closure check. Give one input combination revealing the fault. **[1]**

### 3. Sharing a new office [8 marks]

A charity uses a wired network in one office. Guests need internet access but must be unable to read the staff file server. Volunteers also need a laptop to receive network settings automatically.

1. State the protocol for assigning these settings and describe one setting it supplies. **[2]**
2. Explain how a switch forwards a frame to a known destination in the office and how a router handles traffic leaving that network. **[3]**
3. Recommend how to separate guest and staff traffic. Explain how to enforce the guest restriction and identify one limitation of this approach. **[3]**

### 4. Workshop records [8 marks]

A school stores `Workshop(WorkshopID, Title)` and `Enrolment(EntryID, WorkshopID, Fee)`. Each row in Enrolment represents a single place. Workshop IDs are unique in Workshop, but titles can repeat. Fees are numeric.

1. Write SQL to list each workshop ID and title exactly once if it has at least one enrolment costing 10 or more. Group the qualifying rows by workshop and sort by workshop ID in ascending order. **[6]**
2. Explain why grouping by the title alone could give a wrong result. **[2]**

### 5. Sorting repair requests [8 marks]

A housing cooperative has 8,000 requests labelled by staff as urgent or routine. Most labels came from residents who used its web form. The cooperative wants to assign priority automatically to both online and telephone requests. A delayed urgent repair could leave a household without heating.

1. Identify a suitable learning approach and justify it using the data. **[2]**
2. Evaluate whether the cooperative should allow this system to decide priorities without staff review. Use evidence from the situation and give a recommendation. **[6]**

## Section B — 12 marks

Use RiverSound and what you learnt from your research. Allow about 17 minutes for these three short answers. Keep three minutes to check both sections.

### 6. Recording sites [4 marks]

Explain one advantage and one limitation of identifying possible bird calls on the recorder before sending data to the library.

### 7. Changing conditions [4 marks]

Explain how traffic noise could affect the morning site visits. Describe one practical way to check the risk before expanding to more roadside sites.

### 8. Public sound map [4 marks]

Explain why publishing clips alongside exact locations creates an additional privacy risk. Propose one safeguard and explain how it reduces that risk.

## Stop the timer and mark

Open the answers after finishing both sections. The allocations below are for self-assessment. Accept other technically correct solutions that meet the requirements.

<details>
<summary>1. Audio archive · 7 marks</summary>

- Sampling measures the signal at regular time intervals [1]. Bit depth determines how many amplitude levels can be encoded at each measurement [1].
- There are 16,000 × 10 = 160,000 samples [1]. At 16 bits each that is 2,560,000 bits [1]. Dividing by eight gives **320,000 bytes** [1].
- Choose lossless compression [1] so decompression reproduces every original sample needed for analysis [1].

</details>

<details>
<summary>2. Access rules · 7 marks</summary>

`(C OR S) AND NOT L`. Award one mark for the inclusive OR [1] and one for applying the closure condition to the whole result [1].

| C | S | L | C OR S | Admit |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

Give one mark each for all eight distinct inputs, the OR column, correct outputs when open and correct outputs when closed [4]. With `C=1, S=0, L=1`, admission must be refused [1].

</details>

<details>
<summary>3. Sharing a new office · 8 marks</summary>

- DHCP [1] can lease an IP address that the laptop uses on the network [1].
- A switch looks up the destination MAC address [1] and forwards the frame through the matching port [1]. The router uses the destination IP address and routing information to forward packets towards another network [1].
- Use separate guest and staff VLANs or networks [1]. Place firewall rules between them to block guest access to the server while allowing permitted internet traffic [1]. A rule configured too broadly could still expose the server [1].

</details>

<details>
<summary>4. Workshop records · 8 marks</summary>

```sql
SELECT Workshop.WorkshopID, Workshop.Title
FROM Workshop
JOIN Enrolment ON Workshop.WorkshopID = Enrolment.WorkshopID
WHERE Enrolment.Fee >= 10
GROUP BY Workshop.WorkshopID, Workshop.Title
ORDER BY Workshop.WorkshopID ASC;
```

Award one mark each for selecting the ID and title together, using both tables, matching the IDs, including the fee boundary, grouping by both selected fields and sorting correctly [6]. Different workshops can share a title [1]. Grouping only by title would merge these workshops into one result [1].

</details>

<details>
<summary>5. Sorting repair requests · 8 marks</summary>

Supervised learning [1] uses the staff priority labels as known answers during training [1].

The model could screen a large queue quickly [1], helping staff spot urgent cases earlier [1]. The training records mainly describe web submissions [1]. Different wording in telephone reports could cause urgent repairs to be marked routine, leaving a household without heat [1]. Pilot the system with staff checking proposed priorities and compare errors across both channels [1]. Keep a person responsible for urgent decisions because the cost of delay is high and the telephone evidence is still weak [1].

</details>

<details>
<summary>6. Recording sites · 4 marks</summary>

Filtering locally can reduce the amount of audio sent [1], making it more likely that summaries reach staff over weak connections before the morning visits [1]. Continuous local processing consumes power [1], so limited solar charging could leave gaps in monitoring [1].

</details>

<details>
<summary>7. Changing conditions · 4 marks</summary>

Traffic can mask a call that was clear in quiet training examples [1]. Missed detections could direct staff away from active roadside sites [1]. Have volunteers label sample clips from both types of site [1]. Compare missed calls in each group against these labels before trusting the visit list [1].

</details>

<details>
<summary>8. Public sound map · 4 marks</summary>

A clip can contain a recognisable voice [1]. An exact map pin could reveal where that person was to anyone using the map [1]. Review clips and remove speech before releasing them [1], so listeners hear the birds without the identifying conversation [1].

</details>

## Review your result

Record A out of 38 and B out of 12. For a missed topic, use the [SL checklist](../course-overview/syllabus-checklist) and try another example. For a generic case answer, use the [GreenLoop evidence grid](./case-study-answering-skills#case-study-evidence-grid) to rewrite it using one concrete case detail. For a different paper, try [Harbour Wildlife Centre](./mini-mock-exam-bank#paper-1-timed-1).
