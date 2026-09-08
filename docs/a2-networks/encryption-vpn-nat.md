---
outline: [2, 2]
---

# Encryption, VPN and NAT

## Page map

- [Lesson goals](#_1-lesson-goals)
- [Syllabus mapping](#_2-syllabus-mapping)
- [Core checklist](#core-checklist)
- [Key terms and detailed lesson](#_3-key-terms)

---

## 1. Lesson Goals

By the end of this lesson, students should be able to:

- explain what encryption is
- distinguish plaintext and ciphertext
- explain the role of encryption keys
- distinguish symmetric and asymmetric encryption at a basic level
- explain how HTTPS protects web traffic
- explain what a VPN is and why it is used
- explain advantages and limitations of VPNs
- explain what NAT is and why it is used
- distinguish private and public IP addresses
- explain how NAT allows multiple local devices to share one public IP address
- compare encryption, VPN and NAT
- answer exam-style questions about encryption, VPN and NAT

---

## 2. Syllabus Mapping

| Item | Detail |
|---|---|
| Unit | A2 Networks |
| Label | SL Core |
| Main skill | Understanding secure communication and address translation in networks |
| Connected topics | TCP/IP, DNS and web access, packet switching, network security, LAN/WAN, routers |
| Practical focus | HTTPS login, VPN on public Wi-Fi, NAT in home/school networks |
| Exam relevance | Definitions, comparisons, advantages/limitations, process explanations |

::: tip Learning Focus
Encryption protects the content of data. A VPN creates an encrypted tunnel through a network. NAT translates private IP addresses to a public IP address so local devices can access the internet.
:::

---

## Start here: protect data, connect securely, translate addresses

[Detailed explanations](#detailed-explanations-and-worked-examples) · [Find the syllabus skill](../course-overview/syllabus-checklist)

This page focuses on two common network needs: protecting data during communication and managing internal/private addresses.

Keep these three ideas separate:

- **Encryption** protects the **content** of data by turning readable plaintext into unreadable ciphertext.
- A **VPN** creates a secure private connection over a public network, often using an encrypted tunnel and authentication.
- **NAT** translates private IP addresses inside a LAN to a public IP address used on the internet.

In exams, do not mix them up. Encryption changes the data content, VPN protects a communication path, and NAT changes address information.

---

## Core checklist

By the end of this page, you should be able to:

- define **encryption**
- explain why encryption is used during data transmission
- distinguish **plaintext** and **ciphertext**
- outline **symmetric** and **asymmetric** encryption at a simple SL level
- explain how a **VPN** protects remote access
- explain what **NAT** does in a router/firewall
- apply encryption, VPN, and NAT to school, hospital, business, and home network scenarios

---

## Key terms exam table

| Term | 简单中文解释 | English mark-scheme phrase | Small example |
|---|---|---|---|
| Plaintext | 加密前可读的数据 | Original readable data before encryption | `Password123` before sending |
| Ciphertext | 加密后不可直接读懂的数据 | Unreadable encrypted data | `A9x!7pQ...` after encryption |
| Key | 用来加密或解密的值 | A value used to encrypt or decrypt data | A shared secret key |
| Encryption | 把明文变成密文 | Converts plaintext into ciphertext using a key | HTTPS encrypts login details |
| Decryption | 把密文变回明文 | Converts ciphertext back into readable plaintext | Server decrypts a login request |
| Confidentiality | 保护数据不被未授权读取 | Only authorised users can read the data | Medical records are not readable if intercepted |
| Data in transit | 正在网络中传输的数据 | Data moving across a network | Login data sent to a website |
| Data at rest | 存储在设备或服务器上的数据 | Data stored on a device or server | Encrypted laptop hard drive |
| Interception risk | 数据传输中被截获的风险 | Risk that data is captured while travelling | Attacker monitors public Wi-Fi |
| Unauthorized access | 未授权访问数据或系统 | Access by a user who is not allowed | Stolen account used to read files |

---

## Symmetric vs asymmetric encryption

| Feature | Symmetric encryption | Asymmetric encryption |
|---|---|---|
| Number/type of keys | One shared secret key | Public key and private key pair |
| Speed | Usually faster | Usually slower |
| Typical use | Encrypting large amounts of data after a secure session is set up | Secure key exchange and authentication |
| Advantage | Efficient for data transfer | Public key can be shared openly |
| Limitation | Shared key must be exchanged securely | More complex and slower |
| Student-friendly example | Two people use the same secret code book | Anyone can use a public key to send a message, but only the private key holder can read it |

Keep this SL-friendly: you need the idea of key use, not advanced cryptography maths.

---

## VPN: secure remote access

A **VPN** means **Virtual Private Network**. It allows a remote user to connect securely to a private LAN or internal resources through the **public internet**.

A VPN usually involves:

- **encrypted tunnel:** data is protected between the user and the VPN endpoint
- **authentication:** the user must prove they are allowed to connect
- **private LAN/internal resources:** files, intranet pages, databases, or school/hospital systems that are not open to everyone on the internet

Examples:

- A teacher accesses school staff files from home.
- A doctor accesses the hospital appointment system remotely.
- An employee accesses a company intranet while travelling.

---

## NAT: address translation, not encryption

**NAT** means **Network Address Translation**. It is commonly performed by a router or firewall at the edge of a LAN.

NAT:

- translates **private IP addresses** used inside a LAN into a **public IP address** used on the internet
- allows multiple LAN devices to share one public IP address
- helps hide internal private addresses from external networks
- does not encrypt the data content
- is not a complete security solution by itself

Example:

```text
Laptop private IP: 192.168.1.20
Phone private IP: 192.168.1.21
Router public IP: 203.0.113.50
```

External websites usually see the router's public IP, not each device's private IP.

---

## Encryption vs VPN vs NAT

| Concept | Main purpose | What it protects or manages | Where it is used | Common device/software involved | Common exam scenario | Common mistake |
|---|---|---|---|---|---|---|
| Encryption | Protect data content | Plaintext, ciphertext, keys, confidentiality | HTTPS, messaging, stored files, VPN tunnels | Browser, server, encryption software | Protecting login details during transmission | Saying encryption stops every attack |
| VPN | Provide secure private connection over a public network | Remote access path and transmitted data inside the tunnel | Public internet, public Wi-Fi, remote work | VPN client, VPN server, firewall/router | Teacher accesses school files from home | Saying VPN is the same as Wi-Fi or full anonymity |
| NAT | Translate addresses | Private and public IP addresses | Home, school, office LAN edge | Router or firewall | Many LAN devices share one public IP | Saying NAT encrypts data |

---

## VPN and NAT network diagram

```mermaid
flowchart LR
    Remote["Remote user<br/>laptop at home"]
    Internet["Public internet"]
    Tunnel["Encrypted VPN tunnel"]
    Edge["Router / firewall<br/>NAT enabled<br/>Public IP: 203.0.113.50"]

    subgraph LAN["Private LAN"]
        Server["Internal server<br/>files / intranet"]
        PC1["Device A<br/>Private IP: 192.168.1.10"]
        PC2["Device B<br/>Private IP: 192.168.1.11"]
        Printer["Printer<br/>Private IP: 192.168.1.30"]
    end

    Remote --> Internet
    Internet --> Tunnel
    Tunnel --> Edge
    Edge --> Server
    Edge --> PC1
    Edge --> PC2
    Edge --> Printer
```

The VPN tunnel protects remote access across the public internet. NAT on the router/firewall translates private LAN addresses to the public IP address when internal devices access the internet.

---

## Exam focus

| Command term | What to write |
|---|---|
| State | Give the correct term or one short definition. |
| Outline | Give the main idea plus one relevant detail. |
| Describe | Explain how the concept works using correct keywords. |
| Explain | Link the concept to the scenario and say why it is useful or limited. |
| Compare | Give clear paired differences, such as encryption vs NAT or VPN vs HTTPS. |

For mark levels:

- **2 marks:** define the term and give one purpose or example.
- **3 marks:** describe the process using key words such as plaintext, key, tunnel, authentication, private IP, or public IP.
- **4 marks:** give two developed points linked to the scenario.
- **6 marks:** include purpose, process, device/software involved, benefit, limitation, and scenario detail.

Avoid vague answers such as:

```text
VPN makes internet safe
NAT encrypts data
encryption stops hackers
private IP means no one can attack it
```

Better answers explain the exact mechanism: encryption changes plaintext into ciphertext, a VPN creates an encrypted tunnel with authentication, and NAT translates addresses rather than protecting data content.

---

## Reusable mark-scheme style phrases

- "Encryption converts plaintext into ciphertext using a key."
- "Decryption converts ciphertext back into readable plaintext."
- "A VPN creates an encrypted tunnel over a public network."
- "Authentication checks that the remote user is allowed to access the private network."
- "NAT translates private IP addresses inside a LAN to a public IP address."
- "NAT allows multiple devices to share one public IP address."
- "NAT is not the same as encryption because it translates addresses rather than changing the data content."
- "Encryption helps protect confidentiality if data is intercepted during transmission."
- "A VPN can allow remote users to access internal resources without exposing those resources directly to the public internet."

---

## Common mistakes table

| Mistake | Why it is wrong | Better wording |
|---|---|---|
| Confusing encryption with hashing | Hashing is usually one-way; encryption is reversible with the correct key | "Encryption can be decrypted with the correct key." |
| Saying NAT encrypts data | NAT translates addresses only | "NAT changes private/public IP address information." |
| Saying VPN is the same as Wi-Fi | Wi-Fi is wireless network access; VPN is a secure tunnel | "A VPN can run over Wi-Fi, but it is not Wi-Fi." |
| Saying VPN is always anonymous | Accounts, cookies, websites, and VPN providers can still identify activity | "VPN improves privacy in some contexts but does not guarantee anonymity." |
| Forgetting authentication in VPN | Remote access needs identity checking | "A VPN should authenticate the user before access is granted." |
| Forgetting keys in encryption | Keys are needed to encrypt or decrypt data | "Encryption uses a key to convert plaintext into ciphertext." |
| Saying NAT alone is enough for security | NAT is not a firewall or encryption method | "NAT should be combined with firewall rules and access control." |
| Confusing private IP and public IP | Private IP is used inside LAN; public IP is internet-facing | "The router translates between private and public addresses." |

---

## Quick-check questions with short answers

1. What is encryption?  
   **Answer:** Converting readable plaintext into unreadable ciphertext using a key.

2. What is plaintext?  
   **Answer:** Original readable data before encryption.

3. What is ciphertext?  
   **Answer:** Encrypted data that should not be readable without the correct key.

4. What is decryption?  
   **Answer:** Converting ciphertext back into readable plaintext.

5. What is the main difference between symmetric and asymmetric encryption?  
   **Answer:** Symmetric uses one shared secret key; asymmetric uses a public/private key pair.

6. What does a VPN create?  
   **Answer:** An encrypted tunnel over a public network.

7. Why does a VPN need authentication?  
   **Answer:** To check the remote user is allowed to access the private network.

8. What does NAT translate?  
   **Answer:** Private IP addresses inside a LAN to a public IP address, and replies back to the correct device.

9. Why is NAT not encryption?  
   **Answer:** NAT changes address information; it does not change readable data into ciphertext.

10. Give one home network use of NAT.  
    **Answer:** A phone, laptop, and tablet can share one router public IP address when accessing the internet.

---

## Exam-style practice: encryption, VPN and NAT

### Question A [6 marks]

A hospital sends patient appointment details between a browser and a web server. Explain how encryption protects the data during transmission.

<details>
<summary>Mark Scheme Style Answer</summary>

Encryption converts readable plaintext, such as patient appointment details, into ciphertext using a key. The ciphertext is sent across the network, so if the data is intercepted it is not easily readable by an unauthorised person. The web server or browser can decrypt the ciphertext back into plaintext using the correct key/session information. This helps protect confidentiality of sensitive medical data during transmission. It does not stop every attack, so authentication, access control, and secure devices are still needed.

</details>

---

### Question B [6 marks]

A teacher works from home and needs to access files stored on the school LAN. Explain how a VPN can help.

<details>
<summary>Mark Scheme Style Answer</summary>

A VPN can create an encrypted tunnel from the teacher's device over the public internet to the school network. The teacher should authenticate, for example with a username, password, or multi-factor authentication, before access is allowed. Data sent through the tunnel is encrypted, reducing the risk that it can be read if intercepted. The VPN can allow access to internal school resources, such as staff files, without making those files directly public on the internet. The school must still control permissions and protect VPN credentials.

</details>

---

### Question C [6 marks]

A home router connects a laptop, phone, and tablet to the internet. The devices use private IP addresses inside the LAN. Explain how NAT is used by the router/firewall.

<details>
<summary>Mark Scheme Style Answer</summary>

The laptop, phone, and tablet use private IP addresses inside the LAN. When a device sends a request to the internet, the router/firewall uses NAT to replace the private source IP address with the router's public IP address. The router records the translation, often using port numbers, so it knows which internal device made each request. When a reply returns to the public IP address, the NAT table is used to forward it to the correct private IP device. NAT allows multiple LAN devices to share one public IP address, but it does not encrypt the data and is not a complete security solution by itself.

</details>

---

## Digital certificates and key management

**SL focus: A2.4.4.** A digital certificate associates a public key with an identity, such as a domain name. A certificate authority signs it. The signature lets a client check the certificate's issuer and whether its contents have been altered; the certificate also has a validity period.

For an HTTPS connection, the browser checks the certificate's trust chain, domain name and validity, and uses the handshake to authenticate the server and establish shared session keys. Modern TLS commonly uses asymmetric techniques for authentication/key agreement and symmetric encryption for the data. A certificate is not itself the secret encryption key and does not prove that a website's advice or business is trustworthy.

Keep the **private key secret**. A public key may be distributed in a certificate. Use suitable key generation, restrict access to secret keys, renew certificates, replace compromised keys and revoke certificates where appropriate. If the server's private key is stolen, the attacker may be able to impersonate it even though the certificate looks familiar.

### Practice: distinguish the protections

A student says, “The website has a certificate, so its information must be correct.” Explain the error and state what the certificate helps establish.

<details><summary>Answer</summary>

The certificate helps associate a public key with the named server and supports authenticated encrypted communication. It does not check whether the content is accurate, fair or safe to rely on.

</details>

---

## Detailed explanations and worked examples

Use these sections when you need another explanation or a different example. For a first pass, complete the core route above and then attempt the practice below.

### 3. Key Terms

| English Term | 中文解释 | Exam-style meaning |
|---|---|---|
| Encryption | 加密 | Converts readable data into unreadable form |
| Decryption | 解密 | Converts encrypted data back into readable form |
| Plaintext | 明文 | Original readable data |
| Ciphertext | 密文 | Encrypted unreadable data |
| Key | 密钥 | Value used to encrypt or decrypt data |
| Symmetric encryption | 对称加密 | Same key used for encryption and decryption |
| Asymmetric encryption | 非对称加密 | Uses a public/private key pair |
| Public key | 公钥 | Key that can be shared publicly |
| Private key | 私钥 | Key that must be kept secret |
| HTTPS | 安全网页协议 | HTTP protected using encryption/security |
| TLS | 传输层安全 | Security protocol used by HTTPS |
| VPN | 虚拟专用网络 | Virtual Private Network; creates encrypted tunnel |
| Tunnel | 隧道 | Protected communication path through a network |
| NAT | 网络地址转换 | Network Address Translation; translates private and public IP addresses |
| Private IP address | 私有 IP 地址 | IP address used inside a local network |
| Public IP address | 公有 IP 地址 | IP address used on the public internet |
| NAT table | NAT 表 | Table used by router to track address/port translations |
| Port forwarding | 端口转发 | Sends selected inbound traffic to an internal device |
| Confidentiality | 机密性 | Only authorized users can read data |

---

### 4. Concept Explanation

<LangBlock>
<template #cn>

#### 中文讲解

这一页有三个核心概念：

```text
encryption
VPN
NAT
```

它们都和网络通信有关，但作用不同。

**Encryption（加密）** 保护数据内容。它把 readable data 变成 unreadable data。

```text
plaintext → encryption → ciphertext
ciphertext → decryption → plaintext
```

如果攻击者截获了加密数据，也很难直接读懂内容。

**VPN（Virtual Private Network）** 会在用户设备和 VPN server 之间建立一个加密隧道。

```text
your laptop → encrypted VPN tunnel → VPN server → internet/private network
```

它常用于公共 Wi-Fi 保护、远程访问学校/公司内部网络、连接不同办公室。

**NAT（Network Address Translation）** 不是加密。它的作用是地址转换。它让一个 LAN 中的多个设备使用 private IP address，并共享一个 public IP address 访问互联网。

简单来说：

```text
encryption = protect data content
VPN = encrypted tunnel through a network
NAT = translate private IP to public IP
```

</template>

<template #en>

#### English Explanation

This page has three core concepts:

```text
encryption
VPN
NAT
```

They are all related to network communication, but they have different purposes.

**Encryption** protects the content of data. It converts readable data into unreadable data.

```text
plaintext → encryption → ciphertext
ciphertext → decryption → plaintext
```

If an attacker intercepts encrypted data, they cannot easily understand the content.

A **VPN**, or Virtual Private Network, creates an encrypted tunnel between the user's device and a VPN server.

```text
your laptop → encrypted VPN tunnel → VPN server → internet/private network
```

It is often used for protection on public Wi-Fi, remote access to school/company networks, and secure connections between sites.

**NAT**, or Network Address Translation, is not encryption. It translates addresses so multiple devices inside a LAN can use private IP addresses and share one public IP address for internet access.

In simple terms:

```text
encryption = protect data content
VPN = encrypted tunnel through a network
NAT = translate private IP to public IP
```

</template>
</LangBlock>

---

### 5. Encryption Overview

Encryption converts readable data into unreadable data.

#### Simple Pattern

```text
plaintext + key + encryption algorithm = ciphertext
ciphertext + key + decryption algorithm = plaintext
```

#### Example

Plaintext:

```text
My password is secret.
```

Ciphertext:

```text
8xK!2qP0#zL...
```

The ciphertext should not be understandable without the correct key.

::: tip Exam Phrase
Encryption converts plaintext into ciphertext using an algorithm and key, so unauthorized users cannot easily read the data.
:::

---

### 6. Why Encryption Is Used

Encryption helps protect confidentiality.

It protects data such as:

```text
passwords
bank details
messages
school records
medical data
payment information
cloud files
login sessions
```

#### Network Example

When a user logs into an online learning platform using HTTPS:

```text
username and password are encrypted
data travels across the network
attackers cannot easily read the login details
```

#### Important

Encryption does not stop every attack. It mainly protects data from being read if it is intercepted or accessed without permission.

---

### 7. Plaintext and Ciphertext

| Term | Meaning | Example |
|---|---|---|
| Plaintext | original readable data | `Hello` |
| Ciphertext | encrypted unreadable data | `X7a!Qp9...` |

If plaintext is sent across a network, an attacker who intercepts it may read it.

If ciphertext is intercepted, the attacker still needs the correct key to decrypt it.

---

### 8. Encryption Keys

A key is a value used by an encryption algorithm.

#### Why Keys Matter

The algorithm may be known, but the key must be protected.

```text
same algorithm + different key = different ciphertext
```

#### Good Key Practice

```text
use long and random keys
protect private/secret keys
avoid sharing keys insecurely
replace keys if compromised
store keys securely
```

#### Poor Key Management

Encryption can fail if:

```text
private key is stolen
shared key is leaked
password is weak
key is stored in plaintext
old key is not replaced after compromise
```

---

### 9. Symmetric Encryption

Symmetric encryption uses the same key for encryption and decryption.

```text
same secret key encrypts data
same secret key decrypts data
```

```mermaid
flowchart LR
    P[Plaintext] --> E[Encrypt with shared secret key]
    E --> C[Ciphertext]
    C --> D[Decrypt with same shared secret key]
    D --> P2[Plaintext]
```

#### Advantages

```text
fast
efficient for large amounts of data
commonly used after a secure connection is established
```

#### Disadvantages

```text
both sides need the same secret key
key must be shared securely
if key is stolen, data can be decrypted
```

---

### 10. Asymmetric Encryption

Asymmetric encryption uses a pair of keys:

```text
public key
private key
```

The public key can be shared. The private key must be kept secret.

#### Advantages

```text
helps solve the key exchange problem
supports secure communication with unknown servers
can support authentication/digital signatures
```

#### Disadvantages

```text
slower than symmetric encryption
more complex
private key must be protected carefully
```

---

### 11. Symmetric vs Asymmetric Encryption

| Feature | Symmetric Encryption | Asymmetric Encryption |
|---|---|---|
| Keys used | one shared secret key | public/private key pair |
| Speed | faster | slower |
| Key sharing | secret key must be shared safely | public key can be shared |
| Common use | encrypting large data after setup | key exchange and authentication |
| Main risk | shared key stolen | private key stolen |

#### Simple Memory

```text
symmetric = same secret key
asymmetric = public/private key pair
```

---

### 12. Encryption and HTTPS

HTTPS uses encryption to protect web communication.

#### HTTP

```text
data sent without default encryption
easier for attackers to read or modify if intercepted
```

#### HTTPS

```text
uses TLS to encrypt data
protects communication between browser and web server
helps authenticate the server using certificates
```

#### Example

When logging into a website:

```text
browser sends login details
HTTPS encrypts the data
server decrypts and processes it
```

::: tip Exam Phrase
HTTPS protects web traffic by encrypting data between the browser and server, helping protect confidentiality and integrity.
:::

---

### 13. What HTTPS Protects

HTTPS helps protect:

```text
login details
session cookies
payment information
personal information
form submissions
page content from tampering
```

#### HTTPS Does Not Guarantee

HTTPS does not guarantee that:

```text
the website is honest
the product is real
the user will not be phished
the device has no malware
the password is strong
```

A fake website can still use HTTPS. Users must also check the domain name carefully.

---

### 14. Data in Transit and Data at Rest

Encryption can protect data in different states.

| State | Meaning | Example Protection |
|---|---|---|
| Data in transit | data moving across a network | HTTPS, VPN, secure messaging |
| Data at rest | data stored on a device/server | encrypted drive, encrypted backup |

A school may use HTTPS to protect student login data during transmission and encrypted storage to protect data if a laptop is stolen.

---

### 15. Encryption Limitations

Encryption is powerful, but it does not solve every security problem.

#### Limitations

```text
does not stop phishing
does not stop malware reading data after decryption
does not guarantee backup
does not prevent weak passwords
does not prevent all insider misuse
depends on good key management
may add processing overhead
```

---

### 16. VPN Overview

VPN stands for **Virtual Private Network**.

A VPN creates an encrypted tunnel between a device and a VPN server or private network.

```mermaid
flowchart LR
    U[User Device] --> T[Encrypted VPN Tunnel]
    T --> V[VPN Server]
    V --> I[Internet / Private Network]
```

::: tip Exam Phrase
A VPN creates an encrypted tunnel across a network, allowing a user or site to communicate more securely with a remote network or server.
:::

---

### 17. Why VPNs Are Used

VPNs are used for:

```text
secure remote access to school/company network
protecting traffic on public Wi-Fi
connecting branch offices
accessing internal systems remotely
adding privacy from local network observers
encrypting traffic through an untrusted network
```

#### Example

A teacher working from home connects to the school VPN to access internal staff files.

```text
teacher laptop → VPN tunnel → school network
```

---

### 18. VPN on Public Wi-Fi

Public Wi-Fi may be risky because attackers may try to intercept traffic.

A VPN helps by:

```text
encrypting traffic from device to VPN server
hiding traffic contents from local Wi-Fi observers
protecting data on untrusted networks
```

#### Important

A VPN does not make unsafe websites safe. HTTPS and user caution are still needed.

---

### 19. Remote Access VPN

A remote access VPN allows a user outside an organization to connect securely to the organization's network.

#### Benefits

```text
secure remote access
encrypted communication
access to internal resources
better control than exposing internal systems publicly
```

#### Risks

```text
stolen VPN credentials
weak user device security
misconfigured access permissions
VPN server becomes an attack target
```

---

### 20. Site-to-Site VPN

A site-to-site VPN connects two networks securely.

#### Example

```text
Office A LAN ↔ encrypted VPN tunnel ↔ Office B LAN
```

#### Common Use

```text
company branch networks
school campuses
cloud network to local network
remote data centre connection
```

---

### 21. VPN Advantages

| Advantage | Explanation |
|---|---|
| Encryption | protects data over untrusted networks |
| Remote access | users can access private network resources |
| Privacy from local network | local Wi-Fi cannot easily read traffic contents |
| Site connection | connects distant networks securely |
| Reduced exposure | internal systems do not need to be open publicly |
| Useful on public Wi-Fi | protects traffic from local interception |

---

### 22. VPN Limitations

| Limitation | Explanation |
|---|---|
| Slower speed | encryption and routing through VPN server can add overhead |
| Higher latency | traffic may travel through extra server/path |
| VPN provider trust | provider may see some metadata |
| Not full anonymity | websites may still identify users by accounts/cookies |
| Does not stop phishing | user may still enter data into fake site |
| Does not remove malware | infected device can still leak data |
| Access risk | stolen VPN credentials can expose private network |
| Configuration needed | poor setup can reduce security |

---

### 23. VPN and HTTPS

VPN and HTTPS can work together.

| Feature | HTTPS | VPN |
|---|---|---|
| Protects | browser-server web traffic | device/network traffic through VPN tunnel |
| Used for | secure websites | secure remote access / public Wi-Fi protection |
| Endpoint | browser to website server | device to VPN server |
| Still useful together? | yes | yes |

#### Example

On public Wi-Fi, a user may use:

```text
VPN to protect traffic from local network observers
HTTPS to protect web session between browser and website
```

---

### 24. NAT Overview

NAT stands for **Network Address Translation**.

NAT translates IP addresses between a private local network and the public internet.

#### Home Example

Inside the home LAN:

```text
Laptop: 192.168.1.10
Phone: 192.168.1.11
Tablet: 192.168.1.12
```

Router public IP:

```text
203.0.113.50
```

When devices access the internet, the router uses NAT so they share the public IP.

::: tip Exam Phrase
NAT translates private IP addresses used inside a local network into a public IP address used on the internet.
:::

---

### 25. Private and Public IP Addresses

#### Private IP Address

Used inside local networks.

Common private ranges include:

```text
192.168.x.x
10.x.x.x
172.16.x.x to 172.31.x.x
```

Private IP addresses are not directly routed on the public internet.

#### Public IP Address

Used on the internet. A public IP address must be unique on the public internet.

| Private IP | Public IP |
|---|---|
| used inside LAN | used on internet |
| can be reused in many homes/schools | globally unique |
| not directly reachable from internet by default | reachable/routable on internet |
| example: 192.168.1.10 | example: ISP-assigned address |

---

### 26. Why NAT Is Needed

NAT is used because:

```text
many devices in a LAN need internet access
public IPv4 addresses are limited
private IPs can be reused in different LANs
router can translate addresses
one public IP can be shared by many private devices
```

#### Example

A school may have hundreds of internal devices but only a smaller number of public IP addresses. NAT allows these devices to access the internet.

---

### 27. How NAT Works

When an internal device sends data to the internet:

```text
1. Device sends packet with private source IP.
2. Router receives packet.
3. Router replaces private source IP with public IP.
4. Router records translation in NAT table.
5. Packet goes to internet.
6. Reply returns to public IP.
7. Router uses NAT table to forward reply to correct internal device.
```

```mermaid
sequenceDiagram
    participant L as Laptop 192.168.1.10
    participant R as Router NAT Public IP
    participant W as Web Server
    L->>R: Request from private IP
    R->>W: Request using public IP
    W->>R: Response to public IP
    R->>L: Forward response to private IP
```

---

### 28. NAT Table

A NAT table records which internal device made which connection.

| Internal Device | Internal Port | Public IP | Public Port | Destination |
|---|---:|---|---:|---|
| 192.168.1.10 | 51500 | 203.0.113.50 | 40001 | web server |
| 192.168.1.11 | 51501 | 203.0.113.50 | 40002 | web server |
| 192.168.1.12 | 51502 | 203.0.113.50 | 40003 | game server |

Ports help the router know which internal device should receive each reply.

---

### 29. NAT Advantages

| Advantage | Explanation |
|---|---|
| Shares public IP | many devices can use one public IP |
| Conserves IPv4 addresses | reduces need for many public addresses |
| Allows private addressing | internal devices use private IP ranges |
| Hides internal addresses | external servers see router public IP |
| Common in homes/schools | simple way to connect LAN to internet |

#### Security Note

NAT can make internal devices less directly reachable from the internet by default. However, NAT is not a replacement for a firewall.

---

### 30. NAT Limitations

| Limitation | Explanation |
|---|---|
| Not encryption | NAT does not protect data content |
| Not full security | firewall and access control still needed |
| Can complicate inbound connections | hosting servers may need port forwarding |
| Can affect some online games/apps | peer-to-peer connections may need NAT traversal |
| Breaks direct end-to-end addressing | public internet sees router address |
| Logging needed | many devices share one public IP |

Do not say:

```text
NAT encrypts traffic.
```

NAT changes address information. Encryption protects data content.

---

### 31. Port Forwarding Preview

Port forwarding allows external traffic to reach a specific internal device/service.

#### Example

A student hosts a game server on:

```text
192.168.1.20
```

The router can forward traffic from a public port to that internal device.

#### Risk

Port forwarding exposes an internal service to the internet.

Protection needed:

```text
strong passwords
updates
firewall rules
only open needed ports
monitoring
```

---

### 32. NAT in Home and School Networks

#### Home Network

A home router usually performs NAT.

```text
phone, laptop, smart TV, game console → private IPs
router → public IP from ISP
```

All devices can access the internet using the router's public IP address.

#### School Network

A school may have:

```text
student laptops
teacher computers
printers
servers
tablets
IoT devices
```

The school can use private IP addresses internally and NAT at the boundary router/firewall.

Additional security is still needed:

```text
firewall
authentication
permissions
network segmentation
monitoring
web filtering
updates
```

---

### 33. NAT vs VPN vs Encryption

| Concept | Main Purpose | Protects Data Content? | Example |
|---|---|---|---|
| Encryption | makes data unreadable without key | yes | HTTPS encrypts login data |
| VPN | creates encrypted tunnel | yes, through tunnel | remote access to school network |
| NAT | translates IP addresses | no | home devices share public IP |

#### Quick Memory

```text
Encryption = protect meaning
VPN = protect path/tunnel
NAT = translate address
```

---

### 34. Worked Example: HTTPS Login

A student logs into a school LMS.

```text
1. Browser uses HTTPS.
2. TLS helps create encrypted session.
3. Login details are encrypted before transmission.
4. Data travels across network as packets.
5. Server decrypts and checks login.
```

If someone intercepts the packets, they cannot easily read the password because the data is encrypted.

---

### 35. Worked Example: VPN on Café Wi-Fi

A student uses public café Wi-Fi.

Without VPN:

```text
local network attackers may observe some traffic metadata
unencrypted traffic may be exposed
```

With VPN:

```text
student device creates encrypted tunnel to VPN server
local Wi-Fi sees encrypted VPN traffic
VPN server forwards traffic onward
```

#### Limitations

```text
VPN provider must be trusted
websites can still track logged-in accounts
phishing still possible
malware still dangerous
```

---

### 36. Worked Example: NAT at Home

A laptop opens a website.

```text
1. Laptop has private IP 192.168.1.10.
2. Laptop sends request to router.
3. Router changes source IP to public IP.
4. Router records connection in NAT table.
5. Web server replies to router public IP.
6. Router forwards response to laptop.
```

The web server usually sees the router's public IP, not the laptop's private IP.

---

### 37. Worked Example: Online Game and NAT

Online games may need to receive incoming connections or communicate peer-to-peer.

NAT can sometimes cause issues because:

```text
internal device is not directly reachable from internet
router must know where to forward incoming traffic
```

Possible solutions include:

```text
NAT traversal
UPnP
port forwarding
using central game server
```

Opening ports can increase risk, so only necessary ports should be opened.

---

### 38. Security Connections

#### Encryption Helps With

```text
confidentiality
reducing impact of interception
protecting passwords and sensitive data
```

#### VPN Helps With

```text
secure remote access
protecting traffic on untrusted networks
encrypted connection to private network
```

#### NAT Helps With

```text
address sharing
private internal addressing
reducing direct exposure of internal devices
```

A secure network still needs:

```text
firewalls
updates
authentication
authorization
monitoring
backups
user education
```

---

## 39. Common Mistakes

| Mistake | Why it is wrong | Better understanding |
|---|---|---|
| Encryption hides that data is being sent | It hides content, not always metadata | Observers may still see connection exists |
| HTTPS means website is honest | HTTPS secures connection | Fake sites can use HTTPS too |
| VPN makes user fully anonymous | VPN does not remove all tracking | Accounts/cookies/fingerprints can identify users |
| VPN replaces HTTPS | They protect different parts | Use both where needed |
| NAT encrypts data | NAT translates addresses | Encryption protects content |
| NAT is the same as firewall | NAT translates; firewall filters | Different roles |
| Public and private IP are the same | Public is internet-routable; private is local | NAT translates between them |
| Private IP can be used directly across internet | Private ranges are not routed publicly | Need NAT/VPN/routing setup |
| Asymmetric encryption uses one shared key | It uses public/private key pair | Symmetric uses shared key |
| Encryption removes need for backup | Encryption protects confidentiality | Backup protects availability |

---

## 40. Guided Practice

### Practice 1: Plaintext or Ciphertext?

Which one is readable original data?

<details>
<summary>Suggested Answer</summary>

Plaintext is the readable original data.

</details>

---

### Practice 2: Encryption Purpose

What is the main purpose of encryption?

<details>
<summary>Suggested Answer</summary>

The main purpose is to protect confidentiality by making data unreadable to unauthorized users.

</details>

---

### Practice 3: VPN

What does a VPN create through a network?

<details>
<summary>Suggested Answer</summary>

A VPN creates an encrypted tunnel through a network.

</details>

---

### Practice 4: NAT

What does NAT translate?

<details>
<summary>Suggested Answer</summary>

NAT translates private IP addresses used inside a local network into a public IP address used on the internet, and translates replies back to the correct internal device.

</details>

---

### Practice 5: NAT or Encryption?

Which one protects the content of data?

<details>
<summary>Suggested Answer</summary>

Encryption protects the content of data. NAT translates addresses and does not encrypt data.

</details>

---

## 41. Independent Practice

### Question 1

Define encryption.

### Question 2

Distinguish between plaintext and ciphertext.

### Question 3

Explain the difference between symmetric and asymmetric encryption.

### Question 4

Explain how HTTPS uses encryption to protect web traffic.

### Question 5

Define VPN.

### Question 6

Explain one advantage and one limitation of using a VPN on public Wi-Fi.

### Question 7

Define NAT.

### Question 8

Explain the difference between private and public IP addresses.

### Question 9

Explain how NAT allows several home devices to share one public IP address.

### Question 10 (Review)

[Review: Compare and contrast encryption, VPN and NAT](#review-7496177897). Attempt the linked question again from memory before checking the explanation. This returns to the original exercise rather than introducing a new question.

---

## 42. Exam-style Questions

### Question 1 [4 marks]

Define encryption and explain why it is used in network communication.

<details>
<summary>Mark Scheme Style Answer</summary>

Encryption is the process of converting readable plaintext into unreadable ciphertext using an algorithm and key. It is used in network communication to protect confidentiality so that if data is intercepted, unauthorized users cannot easily read sensitive information such as passwords, personal data, or payment details.

</details>

---

### Question 2 [5 marks]

Distinguish between symmetric and asymmetric encryption.

<details>
<summary>Mark Scheme Style Answer</summary>

Symmetric encryption uses the same secret key to encrypt and decrypt data, so both sender and receiver must have the same key. It is fast and suitable for large amounts of data, but the key must be shared securely. Asymmetric encryption uses a public key and private key pair. The public key can be shared, while the private key must remain secret. It helps with secure key exchange and authentication but is slower.

</details>

---

### Question 3 [5 marks]

Explain how a VPN can protect a user on public Wi-Fi.

<details>
<summary>Mark Scheme Style Answer</summary>

A VPN creates an encrypted tunnel between the user's device and the VPN server. This means data sent through the public Wi-Fi is encrypted, so other users or attackers on the local network cannot easily read the contents. However, the VPN does not stop phishing or malware, and the user must still use secure websites and protect their accounts.

</details>

---

### Question 4 [6 marks]

Explain how NAT allows multiple devices in a home network to access the internet using one public IP address.

<details>
<summary>Mark Scheme Style Answer</summary>

Devices inside the home network use private IP addresses. When an internal device sends a packet to the internet, the router uses NAT to replace the private source IP address with the router's public IP address. The router records the connection in a NAT table, often using port numbers. When the reply returns to the public IP address, the router uses the NAT table to forward the response to the correct internal device.

</details>

---

<a id="review-7496177897"></a>

### Question 5 [6 marks]

Compare and contrast encryption, VPN and NAT.

<details>
<summary>Mark Scheme Style Answer</summary>

Encryption protects the content of data by converting plaintext into ciphertext so unauthorized users cannot easily read it. A VPN creates an encrypted tunnel through a network, often used for secure remote access or protection on public Wi-Fi. NAT translates private IP addresses inside a local network to a public IP address for internet communication. NAT helps address sharing but does not encrypt data, while encryption and VPNs focus on protecting data confidentiality.

</details>

---

## 43. Independent practice
### Independent practice part A: Concept Explanation

In 6-8 sentences, explain the difference between encryption, VPN and NAT.

---

### Independent practice part B: Comparison Table

Create a table for:

```text
encryption
VPN
NAT
HTTPS
```

Include:

```text
main purpose
what it protects or changes
one example
one limitation
```

---

### Independent practice part C: Scenario

A family has five devices connected to one home router. Explain how NAT allows them to access websites using one public IP address.

---

### Independent practice part D: Security Answer

Explain why using a VPN on public Wi-Fi is helpful, but does not make the user completely safe.

---

## 44. One-page Revision Summary

| Point | Summary |
|---|---|
| Encryption | Converts plaintext to ciphertext |
| Decryption | Converts ciphertext back to plaintext |
| Plaintext | Readable original data |
| Ciphertext | Encrypted unreadable data |
| Key | Used to encrypt/decrypt data |
| Symmetric encryption | Same secret key |
| Asymmetric encryption | Public/private key pair |
| HTTPS | Web communication protected by encryption |
| VPN | Encrypted tunnel through a network |
| Remote access VPN | Secure access to private network |
| Site-to-site VPN | Secure connection between networks |
| NAT | Network Address Translation |
| Private IP | Used inside local network |
| Public IP | Used on public internet |
| NAT table | Tracks translations and ports |
| Main NAT use | Many private devices share one public IP |
| Exam phrase | Encryption protects data content, a VPN creates an encrypted tunnel, and NAT translates private IP addresses to public IP addresses for internet access |

---

## 45. Quick Self-test

Before moving on, students should be able to answer these:

1. What is encryption?
2. What is plaintext?
3. What is ciphertext?
4. What is a key?
5. What is the difference between symmetric and asymmetric encryption?
6. How does HTTPS use encryption?
7. What is a VPN?
8. Give one VPN advantage and one limitation.
9. What is NAT?
10. Why do home networks commonly use NAT?
