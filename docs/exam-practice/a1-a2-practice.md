---
outline: [2, 2]
---

# A1 and A2 Practice

## SL practice route

Choose one skill and answer without notes. Open the suggested answer, correct a specific mistake and retry a different scenario. **Review** links return to earlier questions. For a timed paper, use [Mock 10](./mini-mock-exam-bank).

| Area | Try a new problem |
|---|---|
| A1 hardware | [Instruction trace](../a1-computer-fundamentals/fetch-decode-execute#practice-a1-1-5) · [Compression](../a1-computer-fundamentals/compression#practice-a1-1-8) · [Cloud services](../a1-computer-fundamentals/cloud-computing#practice-a1-1-9) |
| Representation and logic | [Convert a byte](../a1-computer-fundamentals/data-representation#practice-a1-2-1) · [XNOR](../a1-computer-fundamentals/logic-gates#practice-a1-2-3) · [Karnaugh map](../a1-computer-fundamentals/logic-gates#practice-a1-2-4) · [Draw a circuit](../a1-computer-fundamentals/logic-gates#practice-a1-2-5) |
| OS | [Scheduling](../a1-computer-fundamentals/operating-systems#practice-a1-3-3) · [Polling or interrupts](../a1-computer-fundamentals/operating-systems#practice-a1-3-4) |
| A2 network design | [Devices](../a2-networks/network-devices#practice-a2-1-3) · [Topology](../a2-networks/network-architecture-addressing#practice-a2-2-1) · [VLANs and subnets](../a2-networks/network-architecture-addressing#practice-a2-2-4) · [IP and NAT](../a2-networks/network-architecture-addressing#practice-a2-3-1) |
| Transmission and protection | [Packet journey](../a2-networks/packet-switching#practice-a2-3-3) · [Firewall policy](../a2-networks/network-security#practice-a2-4-1) · [Certificates](../a2-networks/encryption-vpn-nat#practice-a2-4-4) |

## Choose a set

Use sets 1–9, 11, 13 and 15 for core skills. Set 7 includes one optional translation question. Set 10 covers additional HL layer detail. Sets 12 and 14 provide supporting web and threat examples. Practise SL firewall decisions using the link above.

[All SL skills and questions](../course-overview/syllabus-checklist) · [Start A1](#a1-practice) · [Start A2](#a2-practice)

## Useful terms

| Topic | Mark Scheme Style Phrase |
|---|---|
| CPU | processes instructions and performs calculations/control operations |
| ALU | performs arithmetic and logical operations |
| Control unit | coordinates the fetch-decode-execute cycle |
| Register | small fast storage location inside the CPU |
| Accumulator | stores intermediate results from ALU operations |
| Program counter | stores address of the next instruction |
| MAR | stores address of memory location to be accessed |
| MDR | stores data being transferred to or from memory |
| RAM | volatile primary memory storing data/instructions currently in use |
| ROM | non-volatile memory storing permanent startup instructions |
| Cache | small fast memory storing frequently used data/instructions |
| Secondary storage | non-volatile long-term storage |
| Operating system | manages hardware and software resources |
| LAN | network over a small geographical area |
| WAN | network over a large geographical area |
| Router | forwards packets between networks |
| Switch | connects devices within a LAN and forwards frames to correct device |
| Server | provides services/resources to clients |
| Client | requests services/resources from a server |
| TCP/IP | set of protocols used for communication across networks |
| Packet switching | splits data into packets that may travel independently |
| DNS | translates domain names into IP addresses |
| Firewall | filters network traffic using security rules |
| Encryption | converts data into unreadable form without a key |
| VPN | creates encrypted tunnel across an untrusted network |
| NAT | maps private IP addresses to a public IP address |
| Authentication | verifies the identity of a user/device |
| Authorization | controls what an authenticated user is allowed to access |

---

## Exam Technique for A1 and A2

### For Hardware Questions

Use precise roles.

Weak:

```text
The CPU is the brain.
```

Strong:

```text
The CPU executes instructions by fetching, decoding, and executing them, using components such as the control unit, ALU, and registers.
```

---

### For Networking Questions

Always include:

```text
device/protocol/control
how it works
why it matters in the scenario
```

Example:

```text
A firewall filters incoming and outgoing traffic using security rules, reducing unauthorized access to the school network.
```

---

### For Security Questions

Use this structure:

```text
Threat → Protection → How it works → Scenario impact
```

Example:

```text
Encryption protects data during transmission by converting it into unreadable ciphertext. This means that if patient records are intercepted, the attacker cannot understand them without the key.
```

---

## Practice Set 1: CPU and Registers {#a1-practice}

<a id="review-22f022a133"></a>

### Question 1 [2 marks]

Define CPU.

<details>
<summary>Mark Scheme Style Answer</summary>

The CPU is the main processor that executes program instructions and controls the operation of the computer system.

</details>

---

### Question 2 [2 marks]

State the role of the ALU.

<details>
<summary>Mark Scheme Style Answer</summary>

The ALU performs arithmetic operations, such as addition and subtraction, and logical operations, such as comparisons.

</details>

---

### Question 3 [2 marks]

State the role of the control unit.

<details>
<summary>Mark Scheme Style Answer</summary>

The control unit coordinates and controls the execution of instructions, including managing the fetch-decode-execute cycle and sending control signals.

</details>

---

### Question 4 [4 marks]

Describe the role of two CPU registers.

<details>
<summary>Mark Scheme Style Answer</summary>

The program counter stores the address of the next instruction to be fetched. The memory address register stores the address of the memory location that the CPU wants to access. Other valid examples include the memory data register, current instruction register, and accumulator.

</details>

---

### Question 5 [4 marks]

Explain the role of the accumulator.

<details>
<summary>Mark Scheme Style Answer</summary>

The accumulator is a CPU register used to store intermediate results during arithmetic or logical operations. For example, it may store the result produced by the ALU before that result is used in another operation or written to memory.

</details>

---

## Practice Set 2: Fetch-Decode-Execute Cycle

### Question 1 (Review)

[Review: Describe the fetch stage of the fetch-decode-execute cycle](../a1-computer-fundamentals/fetch-decode-execute#review-29882ccb3f).

---

### Question 2 [3 marks]

Describe the decode stage.

<details>
<summary>Mark Scheme Style Answer</summary>

During the decode stage, the control unit interprets the fetched instruction to determine what operation is required and which data or registers are involved.

</details>

---

### Question 3 [3 marks]

Describe the execute stage.

<details>
<summary>Mark Scheme Style Answer</summary>

During the execute stage, the CPU carries out the instruction. This may involve the ALU performing a calculation or comparison, data being moved between registers and memory, or a control instruction changing program flow.

</details>

---

### Question 4 [6 marks]

Explain why registers are used during the fetch-decode-execute cycle.

<details>
<summary>Mark Scheme Style Answer</summary>

Registers are used because they provide very fast storage inside the CPU. The program counter stores the address of the next instruction, the MAR stores the address to be accessed in memory, and the MDR stores data or instructions being transferred to or from memory. These registers allow the CPU to coordinate instruction fetching and execution efficiently.

</details>

---

## Practice Set 3: Memory and Storage

### Question 1 (Review)

[Review: Distinguish between RAM and ROM](../a1-computer-fundamentals/primary-memory#review-356b4f58ca).

---

### Question 2 [3 marks]

Explain why cache memory is used.

<details>
<summary>Mark Scheme Style Answer</summary>

Cache memory is small, fast memory located close to or inside the CPU. It stores frequently or recently used data and instructions, reducing the time needed to access them from main memory and improving performance.

</details>

---

### Question 3 [4 marks]

Compare and contrast primary memory and secondary storage.

<details>
<summary>Mark Scheme Style Answer</summary>

Primary memory is directly accessible by the CPU and is used for data and instructions currently in use. Secondary storage is non-volatile and used for long-term storage of files and programs. RAM is usually faster but volatile, while secondary storage is usually slower but retains data when power is off.

</details>

---

### Question 4 [4 marks]

Explain two factors that may affect the choice of secondary storage.

<details>
<summary>Mark Scheme Style Answer</summary>

Capacity affects choice because large files or backups require more storage space. Speed also matters because an SSD has faster read/write speeds than an HDD. Other valid factors include cost, portability, durability, reliability, and security.

</details>

---

## Practice Set 4: Binary and Hexadecimal

### Question 1 [2 marks]

Convert binary `10101100` to hexadecimal.

<details>
<summary>Mark Scheme Style Answer</summary>

Split into nibbles:

```text
1010 1100
```

Convert:

```text
1010 = A
1100 = C
```

Answer:

```text
AC
```

</details>

---

### Question 2 [2 marks]

Convert hexadecimal `3F` to binary.

<details>
<summary>Mark Scheme Style Answer</summary>

```text
3 = 0011
F = 1111
```

Answer:

```text
00111111
```

</details>

---

### Question 3 [3 marks]

Convert denary `45` to binary.

<details>
<summary>Mark Scheme Style Answer</summary>

```text
45 = 32 + 8 + 4 + 1
```

Using 8 bits:

```text
00101101
```

</details>

---

### Question 4 [3 marks]

Explain why hexadecimal is often used to represent binary data.

<details>
<summary>Mark Scheme Style Answer</summary>

Hexadecimal is shorter and easier for humans to read than long binary strings. Each hexadecimal digit represents exactly four binary bits, so conversion between binary and hexadecimal is straightforward.

</details>

---

## Practice Set 5: Logic Gates and Truth Tables

### Question 1 [3 marks]

State the output of each logic gate when `A = 1` and `B = 0`.

```text
A AND B
A OR B
A XOR B
```

<details>
<summary>Mark Scheme Style Answer</summary>

```text
A AND B = 0
A OR B = 1
A XOR B = 1
```

</details>

---

### Question 2 [4 marks]

Construct a truth table for `A AND NOT B`.

<details>
<summary>Mark Scheme Style Answer</summary>

| A | B | NOT B | A AND NOT B |
|---|---|---|---|
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |

</details>

---

### Question 3 [4 marks]

Construct a truth table for `A OR B`.

<details>
<summary>Mark Scheme Style Answer</summary>

| A | B | A OR B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

</details>

---

<a id="review-c9b4150a65"></a>

### Question 4 [4 marks]

Explain the difference between AND and OR.

<details>
<summary>Mark Scheme Style Answer</summary>

AND outputs 1 only when both inputs are 1. OR outputs 1 when at least one input is 1.

</details>

---

## Practice Set 6: Operating Systems

<a id="review-86c94b02e8"></a>

### Question 1 [2 marks]

Define operating system.

<details>
<summary>Mark Scheme Style Answer</summary>

An operating system is system software that manages hardware and software resources and provides services for applications and users.

</details>

---

### Question 2 [4 marks]

Describe two functions of an operating system.

<details>
<summary>Mark Scheme Style Answer</summary>

An operating system manages memory by allocating memory to programs and freeing it when no longer needed. It also manages files by organizing, storing, retrieving, and controlling access to files. Other valid functions include process management, device management, user interface, security, and accounting.

</details>

---

<a id="review-2f8c0592e1"></a>

### Question 3 [3 marks]

Outline one role of accounting in an operating system.

<details>
<summary>Mark Scheme Style Answer</summary>

Accounting records or monitors how system resources are used, such as CPU time, storage, memory, or user activity. This can be used for billing, auditing, performance monitoring, or detecting misuse.

</details>

---

### Question 4 [4 marks]

Explain why an operating system provides a user interface.

<details>
<summary>Mark Scheme Style Answer</summary>

A user interface allows users to interact with the computer system without directly controlling hardware. It may provide graphical or command-line tools for opening programs, managing files, changing settings, and entering commands.

</details>

---

## Practice Set 7: Cloud Computing and Software Translation

::: info Study scope
Cloud computing is SL core. Compiler/interpreter questions in this set are HL extension.
:::

### Question 1 [3 marks]

Distinguish between IaaS, PaaS, and SaaS.

<details>
<summary>Mark Scheme Style Answer</summary>

IaaS provides virtualized computing resources such as servers and storage. PaaS provides a platform and development environment for building and deploying applications. SaaS provides complete software applications accessed over the internet.

</details>

---

### Question 2 [3 marks]

Outline one benefit of PaaS for application development.

<details>
<summary>Mark Scheme Style Answer</summary>

PaaS provides a ready-made development and deployment environment, so developers can focus on writing applications without managing the underlying servers, operating systems, and infrastructure.

</details>

---

<a id="review-290f28b590"></a>

### Question 3 [4 marks] — HL extension

Compare and contrast compiled and interpreted code.

<details>
<summary>Mark Scheme Style Answer</summary>

Both approaches let a computer run source programs. Ahead-of-time compilation translates code before execution, often to an executable. An interpreter executes instructions at runtime, sometimes using intermediate bytecode. A system can combine these methods. Compiled programs may run faster, while interpreted programs may be easier to test and debug interactively.

</details>

---

### Question 4 [3 marks]

Explain one benefit of cloud storage.

<details>
<summary>Mark Scheme Style Answer</summary>

Cloud storage improves accessibility because users can access files from different devices and locations through the internet. It may also support backup and recovery if local devices are lost or damaged.

</details>

---

## Practice Set 8: LAN, WAN and Network Devices {#a2-practice}

### Question 1 [4 marks]

Distinguish between LAN and WAN.

<details>
<summary>Mark Scheme Style Answer</summary>

A LAN covers a small geographical area such as a school or office and is usually managed by one organization. A WAN covers a large geographical area such as multiple cities or countries and may use telecommunications infrastructure. Both allow devices to communicate and share resources.

</details>

---

### Question 2 [2 marks]

State the role of a switch.

<details>
<summary>Mark Scheme Style Answer</summary>

A switch connects devices within a LAN and forwards data frames to the correct device using MAC addresses.

</details>

---

### Question 3 [2 marks]

State the role of a router.

<details>
<summary>Mark Scheme Style Answer</summary>

A router forwards packets between different networks using IP addresses, allowing a LAN to connect to external networks such as the internet.

</details>

---

### Question 4 [4 marks]

Compare and contrast a router and a switch.

<details>
<summary>Mark Scheme Style Answer</summary>

A switch connects devices within the same LAN and forwards frames using MAC addresses. A router connects different networks and forwards packets using IP addresses. Both are network devices that direct data to the correct destination.

</details>

---

## Practice Set 9: Client-Server and Peer-to-Peer

### Question 1 [4 marks]

Describe client-server networking.

<details>
<summary>Mark Scheme Style Answer</summary>

In a client-server network, client devices request services or resources from a central server. The server provides services such as file storage, authentication, web pages, printing, or database access.

</details>

---

### Question 2 [4 marks]

Describe peer-to-peer networking.

<details>
<summary>Mark Scheme Style Answer</summary>

In a peer-to-peer network, devices communicate directly and can share resources with each other without relying on a central server. Each device can act as both client and server.

</details>

---

### Question 3 (Review)

[Review: Compare and contrast client-server and peer-to-peer networks](../a2-networks/client-server-peer-to-peer#review-c1ecde445d).

---

## Practice Set 10: TCP/IP Model

::: info Study scope
HL extension: full layer-model analysis. SL still needs the device/layer associations and named protocol roles.
:::

### Question 1 [4 marks]

State the purpose of each TCP/IP layer.

<details>
<summary>Mark Scheme Style Answer</summary>

Application layer: provides network services for applications, such as web or email services.  
Transport layer: manages end-to-end communication, reliability, and ports.  
Internet layer: handles IP addressing and routing of packets between networks.  
Network interface layer: handles transmission over the physical or local network medium.

</details>

---

### Question 2 [3 marks]

Describe the function of the internet layer.

<details>
<summary>Mark Scheme Style Answer</summary>

The internet layer handles logical addressing and routing using IP addresses. It decides how packets are sent between networks so they can reach the correct destination.

</details>

---

### Question 3 [3 marks]

Describe the function of the transport layer.

<details>
<summary>Mark Scheme Style Answer</summary>

The transport layer provides end-to-end communication between devices or applications. It may split data into segments, manage ports, and provide reliability or ordering depending on the protocol used.

</details>

---

### Question 4 [4 marks]

Explain why protocols are needed in networking.

<details>
<summary>Mark Scheme Style Answer</summary>

Protocols are needed because they define agreed rules for communication between devices. They specify how data is formatted, addressed, transmitted, received, checked, and interpreted, allowing different devices and systems to communicate correctly.

</details>

---

## Practice Set 11: Packet Switching

<a id="review-fd8271c9c1"></a>

### Question 1 [4 marks]

Describe packet switching.

<details>
<summary>Mark Scheme Style Answer</summary>

Packet switching splits data into smaller packets before transmission. Each packet contains addressing/control information and may travel independently across the network. Packets may take different routes and are reassembled at the destination.

</details>

---

### Question 2 (Review)

[Review: Explain one advantage of packet switching](../interactive-demos/packet-switching#review-f36299771b).

---

### Question 3 [3 marks]

Explain why packets need sequence numbers.

<details>
<summary>Mark Scheme Style Answer</summary>

Packets may arrive out of order because they can take different routes. Sequence numbers allow the destination device to reassemble the packets in the correct order.

</details>

---

### Question 4 [3 marks]

Explain why error checking may be used with packets.

<details>
<summary>Mark Scheme Style Answer</summary>

Error checking helps detect whether a packet has been corrupted during transmission. If an error is detected, the packet may be resent or discarded, improving reliability.

</details>

---

## Practice Set 12: DNS and Web Access (supporting example)

### Question 1 [3 marks]

Explain why DNS is used when accessing a website.

<details>
<summary>Mark Scheme Style Answer</summary>

DNS translates a human-readable domain name into an IP address. The browser needs the IP address to send a request to the correct web server.

</details>

---

### Question 2 [5 marks]

Describe what happens when a user enters a URL into a web browser.

<details>
<summary>Mark Scheme Style Answer</summary>

The browser uses DNS to resolve the domain name into an IP address. It sends a request to the web server at that IP address. The server responds by sending the requested web page resources. The browser receives the data and renders the web page for the user.

</details>

---

<a id="review-7819e34b3e"></a>

### Question 3 [3 marks]

Explain the role of a web server.

<details>
<summary>Mark Scheme Style Answer</summary>

A web server stores or generates web pages and resources. It responds to requests from clients such as browsers by sending the requested content over the network.

</details>

---

## Practice Set 13: Wired and Wireless Transmission

### Question 1 [4 marks]

Compare and contrast fiber-optic cable and twisted-pair cable.

<details>
<summary>Mark Scheme Style Answer</summary>

Fiber-optic cable transmits data using light through glass or plastic fibers, while twisted-pair cable transmits electrical signals through copper wires. Fiber-optic cable usually supports higher bandwidth, longer distances, and less electromagnetic interference, but it can be more expensive and harder to install.

</details>

---

<a id="review-a924a6e465"></a>

### Question 2 [3 marks]

List three advantages of fiber-optic cable compared with twisted-pair cable.

<details>
<summary>Mark Scheme Style Answer</summary>

Possible answers:

```text
higher bandwidth
longer transmission distance
less electromagnetic interference
lower attenuation
more difficult to tap
faster data transmission
```

</details>

---

### Question 3 [4 marks]

Explain two limitations of wireless networks.

<details>
<summary>Mark Scheme Style Answer</summary>

Wireless networks may be affected by interference from walls, distance, or other devices, reducing signal quality. They may also be less secure than wired networks if encryption and authentication are weak, because signals can be intercepted within range.

</details>

---

### Question 4 [4 marks]

Explain one reason a school may use both wired and wireless networks.

<details>
<summary>Mark Scheme Style Answer</summary>

A school may use wired connections for fixed devices such as servers or desktop computers because wired networks can be faster and more reliable. Wireless networks can support mobile devices such as laptops and tablets, giving students and teachers more flexibility.

</details>

---

## Practice Set 14: Network Security (additional threats and HL controls)

### Question 1 [4 marks]

Explain how a firewall improves network security.

<details>
<summary>Mark Scheme Style Answer</summary>

A firewall filters incoming and outgoing network traffic based on security rules. It can block unauthorized or suspicious traffic, reducing the risk of attackers accessing internal systems.

</details>

---

### Question 2 [4 marks]

Explain how multi-factor authentication improves security.

<details>
<summary>Mark Scheme Style Answer</summary>

Multi-factor authentication requires users to provide more than one form of verification, such as a password and a one-time code. This reduces the risk of unauthorized access because a stolen password alone is not enough to access the account.

</details>

---

### Question 3 [4 marks]

Describe phishing and one way to reduce its risk.

<details>
<summary>Mark Scheme Style Answer</summary>

Phishing is an attack where users are tricked into revealing sensitive information or clicking malicious links, often through fake emails or websites. Risk can be reduced through staff training, email filtering, multi-factor authentication, and checking links or sender addresses before entering credentials.

</details>

---

### Question 4 [4 marks]

Explain why regular software updates are important for security.

<details>
<summary>Mark Scheme Style Answer</summary>

Software updates often include patches for known vulnerabilities. Installing updates reduces the risk that attackers can exploit weaknesses in operating systems, applications, or network devices.

</details>

---

## Practice Set 15: Encryption, VPN and NAT

### Question 1 [4 marks]

Explain how encryption protects data.

<details>
<summary>Mark Scheme Style Answer</summary>

Encryption converts data into an unreadable form called ciphertext using an encryption algorithm and key. If encrypted data is intercepted, it cannot be understood without the correct decryption key.

</details>

---

### Question 2 [4 marks]

Explain why a VPN may be used by remote workers.

<details>
<summary>Mark Scheme Style Answer</summary>

A VPN creates an encrypted tunnel between the remote worker's device and the organization's network. This helps protect data from interception over the internet and allows remote workers to access internal resources more securely.

</details>

---

### Question 3 [4 marks]

Explain the purpose of NAT.

<details>
<summary>Mark Scheme Style Answer</summary>

NAT maps private IP addresses used inside a local network to a public IP address used on the internet. This allows multiple devices on a LAN to share one public IP address and helps hide internal addressing from external networks.

</details>

---

<a id="review-74cb27133c"></a>

### Question 4 [4 marks]

Distinguish between authentication and authorization.

<details>
<summary>Mark Scheme Style Answer</summary>

Authentication verifies the identity of a user or device, such as checking a username and password. Authorization determines what an authenticated user is allowed to access or do.

</details>

---

## Practice Set 16: Mixed A1 Exam Questions

::: info Study scope
Use the syllabus checklist: compiler/interpreter questions in this mixed set are HL extension.
:::

### Question 1 [4 marks]

Compare and contrast RAM and cache memory.

<details>
<summary>Mark Scheme Style Answer</summary>

RAM is primary memory used to store data and instructions currently in use. Cache is smaller and faster memory located close to or inside the CPU that stores frequently used data and instructions. Both are volatile and help the CPU access data, but cache is faster and smaller than RAM.

</details>

---

### Question 2 [4 marks]

Construct a truth table for `NOT A OR B`.

<details>
<summary>Mark Scheme Style Answer</summary>

| A | B | NOT A | NOT A OR B |
|---|---|---|---|
| 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 |

</details>

---

### Question 3 [6 marks]

Explain how an operating system manages hardware and software resources.

<details>
<summary>Mark Scheme Style Answer</summary>

An operating system manages processes by allocating CPU time to programs. It manages memory by allocating and freeing memory for running applications. It also manages files and storage, controls peripheral devices through drivers, and provides security and user access control.

</details>

---

### Question 4 [6 marks]

Discuss the use of cloud computing for a small business.

<details>
<summary>Mark Scheme Style Answer</summary>

Cloud computing can reduce upfront hardware costs because the business can rent computing resources or software instead of buying and maintaining servers. It can improve accessibility because staff can access services over the internet from different locations. However, it depends on internet connectivity and raises security and privacy concerns because data may be stored by a third-party provider. The business should consider access control, encryption, backup, and provider reliability.

</details>

---

## Practice Set 17: Mixed A2 Exam Questions

### Question 1 [4 marks]

Explain why a router is needed in a home network.

<details>
<summary>Mark Scheme Style Answer</summary>

A router connects the home LAN to external networks such as the internet. It forwards packets between networks using IP addresses and may also provide NAT so multiple home devices can share one public IP address.

</details>

---

### Question 2 [5 marks]

Describe how packet switching allows data to be sent across a network.

<details>
<summary>Mark Scheme Style Answer</summary>

The data is split into smaller packets. Each packet includes addressing/control information and may travel independently through different routes across the network. At the destination, packets are checked and reassembled in the correct order to recreate the original data.

</details>

---

### Question 3 [6 marks]

Explain two security measures a school could use to protect its network.

<details>
<summary>Mark Scheme Style Answer</summary>

A firewall can filter incoming and outgoing traffic using security rules, reducing unauthorized access to the school network. Multi-factor authentication can require staff to provide a password and a second verification method, reducing the risk of account access if a password is stolen. Other valid answers include encryption, access control, anti-malware, updates, staff training, backups, and monitoring.

</details>

---

### Question 4 [6 marks]

Discuss whether a hospital should allow employees to use personal devices on its network.

<details>
<summary>Mark Scheme Style Answer</summary>

Allowing personal devices can reduce hardware costs and improve convenience because staff may already be familiar with their own devices. It can also support flexible working. However, it creates security risks because personal devices may be lost, infected with malware, or not updated. Since hospital staff may access sensitive patient data, strong controls such as mobile device management, encryption, multi-factor authentication, network segmentation, and clear BYOD policies would be needed.

</details>

---

## Mixed Topic Review: A1 Computer Fundamentals

### Instructions

Attempt the questions before checking the mark scheme.

Total: 30 marks.

---

### Question 1 [2 marks]

State two components of the CPU.

<details>
<summary>Mark Scheme Style Answer</summary>

Possible answers:

```text
ALU
control unit
registers
cache
```

</details>

---

### Question 2 [3 marks]

Describe the role of the program counter.

<details>
<summary>Mark Scheme Style Answer</summary>

The program counter stores the memory address of the next instruction to be fetched. It is updated during the fetch-decode-execute cycle so the CPU can fetch the next instruction in sequence, unless a branch changes it.

</details>

---

### Question 3 [3 marks]

Convert hexadecimal `7B` to binary.

<details>
<summary>Mark Scheme Style Answer</summary>

```text
7 = 0111
B = 1011
```

Answer:

```text
01111011
```

</details>

---

### Question 4 [4 marks]

Construct a truth table for `A XOR B`.

<details>
<summary>Mark Scheme Style Answer</summary>

| A | B | A XOR B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

</details>

---

### Question 5 [6 marks]

Explain two functions of an operating system.

<details>
<summary>Mark Scheme Style Answer</summary>

An operating system manages memory by allocating memory to running programs and freeing it when no longer needed. It also manages files by storing, organizing, retrieving, and controlling access to files. Other valid functions include process management, device management, user interface, security, and resource accounting.

</details>

---

### Question 6 (Review)

[HL review: Compare and contrast compiled and interpreted code](#review-290f28b590).

---

### Question 7 [6 marks]

Discuss one advantage and one disadvantage of cloud storage.

<details>
<summary>Mark Scheme Style Answer</summary>

One advantage of cloud storage is accessibility because users can access files from different devices and locations using the internet. It may also support backup and recovery if a local device fails. One disadvantage is that it depends on internet access, so users may not access files if the connection is unavailable. It can also raise privacy and security concerns because data is stored by a third-party provider.

</details>

---

## Mixed Topic Review: A2 Networks

### Instructions

Attempt the questions before checking the mark scheme.

Total: 30 marks.

---

<a id="review-de476ac431"></a>

### Question 1 [2 marks]

Define LAN.

<details>
<summary>Mark Scheme Style Answer</summary>

A LAN is a network that connects devices over a small geographical area, such as a home, school, or office.

</details>

---

### Question 2 [3 marks]

State three network devices.

<details>
<summary>Mark Scheme Style Answer</summary>

Possible answers:

```text
router
switch
server
wireless access point
modem
firewall
```

</details>

---

### Question 3 [4 marks]

Describe the role of DNS.

<details>
<summary>Mark Scheme Style Answer</summary>

DNS translates a human-readable domain name into an IP address. This allows a browser or client device to send a request to the correct web server.

</details>

---

### Question 4 (Review)

[Review: Describe packet switching](#review-fd8271c9c1).

---

### Question 5 [4 marks]

Explain how encryption protects data sent across a network.

<details>
<summary>Mark Scheme Style Answer</summary>

Encryption converts data into unreadable ciphertext using a key. If the data is intercepted during transmission, an attacker cannot understand it without the correct decryption key.

</details>

---

### Question 6 (Review)

[Review: Compare and contrast client-server and peer-to-peer networks](../a2-networks/client-server-peer-to-peer#review-c1ecde445d).

---

### Question 7 [6 marks]

Explain two methods that can reduce unauthorized access to a network.

<details>
<summary>Mark Scheme Style Answer</summary>

A firewall can filter traffic using security rules, blocking unauthorized or suspicious connections. Multi-factor authentication can require users to provide more than one form of verification, reducing the risk that a stolen password alone gives access. Other valid methods include strong passwords, access control, encryption, VPNs, network segmentation, and regular monitoring.

</details>

---

## Common A1 and A2 Mistakes

| Mistake | Why It Loses Marks | Fix |
|---|---|---|
| CPU called only "brain" | too vague | describe execution/control role |
| accumulator confused with program counter | wrong register role | accumulator stores intermediate ALU results |
| RAM and storage confused | volatility misunderstood | RAM volatile; storage non-volatile |
| cache described as secondary storage | wrong category | cache is small fast memory near CPU |
| hex conversion without 4-bit groups | wrong binary output | use nibbles |
| truth table misses rows | incomplete answer | use all input combinations |
| OS described only as "screen" | too narrow | mention resource management |
| router and switch confused | wrong device role | router between networks; switch within LAN |
| IP and MAC confused | addressing unclear | IP logical network address; MAC hardware/local address |
| firewall and encryption confused | different controls | firewall filters traffic; encryption hides content |
| VPN described as only "private internet" | vague | encrypted tunnel across network |
| DNS described as search engine | wrong | translates domain to IP address |
| packet switching described without packets | missing core idea | split, route, reassemble |

---

## SL self-check

- [ ] Trace a fetch and distinguish registers, caches, RAM and storage.
- [ ] Convert a value, choose compression, simplify a truth table and draw a circuit.
- [ ] Choose cloud services, compare scheduling policies and justify polling or interrupts.
- [ ] Choose a topology, devices, protocols and transmission media for a new site.
- [ ] Trace packets and explain segmentation, addresses, firewall rules and certificates.

## One-page A1 and A2 Practice Summary

| Skill | What to Remember |
|---|---|
| CPU | executes instructions |
| ALU | arithmetic and logic |
| Control unit | coordinates instruction cycle |
| Accumulator | intermediate ALU results |
| PC | address of next instruction |
| MAR | memory address being accessed |
| MDR | data transferred to/from memory |
| RAM | volatile current-use memory |
| ROM | non-volatile startup memory |
| Cache | small fast frequently used data |
| Secondary storage | non-volatile long-term storage |
| OS | manages hardware/software resources |
| Hex | 1 digit = 4 bits |
| LAN | small area network |
| WAN | large area network |
| Router | connects networks |
| Switch | connects devices in LAN |
| DNS | domain name to IP address |
| Packet switching | split, route, reassemble |
| Firewall | filters traffic |
| Encryption | unreadable without key |
| VPN | encrypted tunnel |
| NAT | private IP to public IP mapping |
| Best exam habit | name device/control, explain how it works, link to scenario |
