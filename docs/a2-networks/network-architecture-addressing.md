# Network Architecture and IP Addressing

## Start here

Topology describes connections. Segmentation divides a network into smaller parts. Addressing identifies network interfaces so packets can be delivered. Use these three ideas together when designing or explaining a school network.

## Syllabus mapping

| Codes | SL focus |
|---|---|
| A2.2.1 | Star, mesh and hybrid topologies |
| A2.2.4 | Segments, subnets and VLANs |
| A2.3.1 | IPv4/IPv6, public/private and static/dynamic addresses, NAT |

## Core checklist

- Choose a topology using reliability, speed, growth, collisions and cost.
- Explain why segmentation can improve performance and security.
- Distinguish subnetting from a VLAN.
- Keep address version, visibility and allocation method separate.

## Topology comparison

| Topology | Connection pattern | Benefits | Limitations |
|---|---|---|---|
| Star | Devices connect to a central switch | Easy to add devices and isolate a failed cable; switched full-duplex links avoid shared-medium collisions | Central switch failure affects its connected devices; its capacity can limit throughput |
| Mesh | Devices or network nodes have multiple interconnections | Alternative paths improve resilience if routing can use them | More links, ports and management increase cost; a full mesh becomes expensive as it grows |
| Hybrid | Combine patterns, for example classroom stars joined by a resilient core | Match different parts of a site to their needs | Design, troubleshooting and expansion require planning |

A topology alone does not determine speed. Link bandwidth, traffic load and device capacity also matter. A star using an old shared hub behaves differently from a modern switched star. A full mesh of `n` nodes needs `n(n − 1)/2` links; this explains why a large site often uses only selected redundant links.

## Segments, subnets and VLANs

A **segment** is a separated portion of a network. A **subnet** is a logical IP network identified by a network prefix. Routers or routing-capable switches forward traffic between subnets. Detailed subnet arithmetic is not needed for the examples here.

A **VLAN** groups selected switch ports or devices into a logical LAN, even if they are not next to one another. It separates broadcast domains at the network-interface layer. A site commonly assigns a different subnet to each VLAN, but a VLAN and an IP subnet are different concepts.

For a school, put guest devices, office computers and laboratory devices into separate VLANs/subnets. This limits the spread of broadcasts and lets the school apply different access rules. Inter-VLAN routing plus firewall rules can permit internet access for guests while denying access to office records. Creating VLANs alone does not encrypt traffic or automatically define every access rule.

## Three independent address choices

| Distinction | Meaning | Example or consequence |
|---|---|---|
| IPv4 / IPv6 | 32-bit versus 128-bit addresses | IPv4 commonly uses dotted decimal, such as `192.168.10.24`; IPv6 uses hexadecimal groups, such as `2001:db8::24` in documentation |
| Public / private | Public addresses are globally routable; private IPv4 ranges are reused inside separate networks | A private address must not be treated as a unique internet destination |
| Static / dynamic | Static allocation stays assigned until changed; dynamic allocation is obtained for a period | A server may need a stable address; DHCP simplifies client configuration |

IPv6 greatly increases the address space; it does not automatically make a connection faster or secure. DHCP can supply an address, subnet information, default gateway and DNS server settings. A dynamic address can remain the same across renewals; it does not necessarily change every login.

NAT rewrites addresses at a network boundary. Common home IPv4 NAT also tracks port numbers so several private devices can share a public address. Return traffic is matched to the correct internal connection. NAT is not encryption; firewall rules still matter. See [encryption, VPN and NAT](./encryption-vpn-nat).

## Worked scenario

A library needs 24 public computers, staff records and wireless guest access. Use a switched star for each room, with a hybrid layout across the building. Put staff and guests into separate VLANs/subnets; permit only necessary traffic between them. Use DHCP for ordinary clients and a stable address for a service that other devices must locate. Consider a redundant core if downtime is costly, rather than buying a full mesh for every desktop.

## Independent practice

1. Explain one consequence of a cable failure and one consequence of central-switch failure in a star.
2. Explain how a VLAN can separate staff and guests using the same physical switching equipment.
3. A laptop has a dynamically assigned private IPv4 address. Explain why “dynamic” and “private” describe different properties.

<details><summary>Answers</summary>

1. One desktop cable failure usually isolates that desktop; a central-switch failure affects all its connected devices.
2. Assign devices to different logical LANs and apply routing/firewall rules between them; broadcasts remain within the relevant VLAN.
3. Dynamic describes how the address is allocated; private describes its routing scope. A private address could instead be assigned statically.

</details>

## Quick self-test

Choose a topology, divide the network and explain address allocation for a new scenario. Give a benefit and a cost for each decision.
