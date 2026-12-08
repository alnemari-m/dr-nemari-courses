# Computer Networks

For programmers who want to understand what happens between a socket write and a remote read, this course traces packets from local links through routed networks to applications. You will build a small network in Linux, observe its traffic, and use controlled delay, loss, and queueing experiments to explain application performance.

20 lectures × 90 minutes · 30 hours · English · Track: Systems and compilers

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

Basic programming and command-line use. The assignments assume familiarity with byte strings and simple client/server programs.

## Learning outcomes

- Calculate transmission, propagation, and queueing delays.
- Trace address resolution, forwarding, and transport state in a capture.
- Compute routes from a topology and explain convergence behavior.
- Implement an application protocol that handles partial socket reads.
- Measure how congestion control and queue configuration affect competing flows.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Packet switching | Store-and-forward delay · Bandwidth-delay product · Statistical multiplexing |
| 2 | Layering and encapsulation | Service interfaces · Protocol headers · Maximum transmission units |
| 3 | Reliable links | Framing · Cyclic redundancy checks · Retransmission windows |
| 4 | Ethernet and switching | MAC addresses · Learning switches · Broadcast domains |
| 5 | Wireless and low-power links | Shared airtime · Link acknowledgments · Duty cycling |
| 6 | Internet addressing | CIDR prefixes · Subnet boundaries · IPv6 address structure |
| 7 | Forwarding a packet | Longest-prefix match · Hop limits · ICMP diagnostics |
| 8 | Joining a network | DHCP leases · ARP and neighbor discovery · Default gateways |
| 9 | Intradomain routing | Link-state flooding · Shortest-path trees · Distance-vector convergence |
| 10 | Interdomain routing | Autonomous systems · Path-vector announcements · Policy-based selection |
| 11 | UDP and sockets | Datagram boundaries · Ports and demultiplexing · Application timeouts |
| 12 | Reliable transport | Sequence numbers · Cumulative acknowledgments · Retransmission timers |
| 13 | TCP flow control | Sliding windows · Receiver buffering · Connection setup and close |
| 14 | Congestion control | Slow start · Additive increase · Loss and ECN feedback |
| 15 | Queue management | Drop-tail queues · Bufferbloat · Active queue management |
| 16 | Names and web traffic | DNS caching · HTTP request semantics · Persistent connections |
| 17 | Protected transport | TLS authentication · Session keys · QUIC streams |
| 18 | Data-centre networks | Leaf–spine topology · Equal-cost multipath · Incast |
| 19 | IoT application protocols | MQTT publish/subscribe · CoAP request/response · Delivery guarantees |
| 20 | Network diagnosis | Path versus endpoint delay · Packet-capture timelines · Competing-flow experiments |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Connect three Linux network namespaces with veth links. Predict each hop’s Ethernet and IP addresses and verify them in Wireshark.
- Implement a length-prefixed TCP client and server in Python. Test fragmented messages, multiple requests per connection, and orderly shutdown.
- Use Mininet and iperf3 to compare two competing TCP flows. Change delay and queue size with tc and report throughput and latency distributions.
- Replay periodic sensor readings through Eclipse Mosquitto. Compare application-visible delivery and message overhead for two MQTT quality-of-service settings.

## Readings

- James F. Kurose and Keith W. Ross. *Computer Networking: A Top-Down Approach*, 8th edition.
- Larry L. Peterson and Bruce S. Davie. *Computer Networks: A Systems Approach*, 6th edition. [Free online](https://book.systemsapproach.org/).

---

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
