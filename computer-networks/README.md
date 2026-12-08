# Computer Networks

For programmers who want to understand what happens between a socket write and a remote read, this course traces packets from local links through routed networks to applications. You will build a small network in Linux, observe its traffic, and use controlled delay, loss, and queueing experiments to explain application performance.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Systems and compilers · Course code: NET

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

Basic programming and command-line use. The assignments assume familiarity with byte strings and simple client/server programs.

## Learning outcomes

- Calculate transmission, propagation, and queueing delays.
- Trace address resolution, forwarding, and transport state in a capture.
- Compute routes from a topology and explain convergence behavior.
- Implement an application protocol that handles partial socket reads.
- Measure how congestion control and queue configuration affect competing flows.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read NET-LL.V (lecture, video).

### L01 · Packet switching

| Video | Title | The one idea |
| --- | --- | --- |
| NET-01.1 | Store-and-forward delay | A store-and-forward switch receives the whole packet before transmitting its first bit on the next link. |
| NET-01.2 | Calculate the bandwidth-delay product | Multiplying bottleneck bandwidth by round-trip time gives the data volume a sender needs in flight to sustain that rate. |
| NET-01.3 | Share a link across bursts | Statistical multiplexing lets one flow use capacity that another flow leaves idle. |
| NET-01.4 | Time a two-link path | With one store-and-forward switch, a 1,500-byte packet incurs 2.4 ms of transmission delay across two 10 Mbit/s links. |

### L02 · Layering and encapsulation

| Video | Title | The one idea |
| --- | --- | --- |
| NET-02.1 | Request a service through a socket | A program can request reliable byte delivery through a TCP socket without choosing the packet route. |
| NET-02.2 | Read nested protocol headers | In an unfragmented IPv4 packet, Protocol value 6 tells Wireshark to interpret the payload as a TCP segment. |
| NET-02.3 | Find the link MTU | The link MTU limits the size of an IP packet that fits in one link-layer frame. |
| NET-02.4 | Budget space for TCP data | A 1,500-byte MTU leaves 1,460 bytes for TCP data when the IPv4 and TCP headers each occupy 20 bytes. |

### L03 · Reliable links

| Video | Title | The one idea |
| --- | --- | --- |
| NET-03.1 | Distinguish frame boundaries from data | Byte stuffing lets a receiver distinguish a delimiter in the payload from a delimiter marking a frame boundary. |
| NET-03.2 | Check a frame with a CRC | A frame fails its cyclic redundancy check when the receiver’s computed CRC differs from the value carried in the frame. |
| NET-03.3 | Keep several frames in flight | A sliding window lets a sender transmit several numbered frames before the first acknowledgment arrives. |
| NET-03.4 | Retransmit a missing frame | When frames 4 and 6 are acknowledged but frame 5 is lost, selective repeat resends only frame 5. |

### L04 · Ethernet and switching

| Video | Title | The one idea |
| --- | --- | --- |
| NET-04.1 | Address the next Ethernet hop | For an off-link IP destination, the Ethernet destination address identifies the next-hop router on the local link. |
| NET-04.2 | Learn a switch port | A switch learns which port leads to a MAC address by observing the source address of incoming frames. |
| NET-04.3 | Bound an Ethernet broadcast | A switch floods a broadcast frame through the other forwarding ports in the same VLAN. |
| NET-04.4 | Follow a frame across a router | Wireshark captures on the router’s two veth links show the new Ethernet header the router builds for the next hop. |

### L05 · Wireless and low-power links

| Video | Title | The one idea |
| --- | --- | --- |
| NET-05.1 | Account for shared airtime | Sending the same frame at a lower radio rate consumes more of the channel time that nearby stations share. |
| NET-05.2 | Interpret a link acknowledgment | A wireless link acknowledgment confirms reception by the neighboring radio on that hop. |
| NET-05.3 | Put a sensor radio to sleep | Duty cycling saves energy by switching the radio off between scheduled periods of activity. |
| NET-05.4 | Calculate the wait for wake-up | A sensor polling for buffered traffic every 100 ms can make a newly arrived packet wait nearly 100 ms. |

### L06 · Internet addressing

| Video | Title | The one idea |
| --- | --- | --- |
| NET-06.1 | Read a CIDR prefix | The CIDR prefix length counts the leading address bits shared by every address in the block. |
| NET-06.2 | Find IPv4 subnet boundaries | Dividing an IPv4 /24 into /26 subnets places their boundaries at last-octet values 0, 64, 128, and 192. |
| NET-06.3 | Split an IPv6 address | In a typical IPv6 /64 subnet, the upper 64 bits identify the subnet and the lower 64 form the interface identifier. |
| NET-06.4 | Compare two IPv6 prefixes | The addresses `2001:db8:1:2::8` and `2001:db8:1:3::8` belong to different /64s because their fourth 16-bit groups differ. |

### L07 · Forwarding a packet

| Video | Title | The one idea |
| --- | --- | --- |
| NET-07.1 | Choose the longest matching prefix | Among matching forwarding entries, the router uses the one with the longest prefix. |
| NET-07.2 | Bound a packet’s lifetime | An IPv6 router discards a packet if forwarding it would reduce its hop limit to zero. |
| NET-07.3 | Locate a hop with ICMP | Traceroute uses ICMP Time Exceeded replies to identify routers where successive probes expire. |
| NET-07.4 | Read a gap in traceroute | A silent hop followed by a responding hop shows that a missing reply alone cannot establish a forwarding failure. |

### L08 · Joining a network

| Video | Title | The one idea |
| --- | --- | --- |
| NET-08.1 | Lease an IPv4 address | A DHCP lease gives a client use of an IPv4 address for a limited time. |
| NET-08.2 | Resolve a neighbor’s link address | On Ethernet, ARP resolves an IPv4 neighbor’s MAC address, while IPv6 Neighbor Discovery resolves an IPv6 neighbor’s MAC address. |
| NET-08.3 | Select the default gateway | When no more specific route matches, a host uses its default route to select the next hop. |
| NET-08.4 | Predict the first ARP request | With an empty ARP cache, a Linux namespace sending through its IPv4 gateway first requests the gateway’s MAC address. |

### L09 · Intradomain routing

| Video | Title | The one idea |
| --- | --- | --- |
| NET-09.1 | Flood link-state advertisements | Flooding distributes each router’s local link information so routers in an area can build the same topology map. |
| NET-09.2 | Build a shortest-path tree | Each router computes a tree rooted at itself that minimizes total link cost to each reachable destination. |
| NET-09.3 | Update a distance vector | A router evaluates a route through a neighbor by adding its link cost to the neighbor’s advertised distance. |
| NET-09.4 | Trace counting to infinity | After a failure, two routers that each select the other’s stale route can repeatedly advertise increasing distances to an unreachable destination. |

### L10 · Interdomain routing

| Video | Title | The one idea |
| --- | --- | --- |
| NET-10.1 | Identify an autonomous system | An autonomous system presents a common routing policy to neighboring networks. |
| NET-10.2 | Extend a BGP path announcement | When advertising a route to an external peer, a BGP speaker normally prepends its autonomous system number to the AS path. |
| NET-10.3 | Express policy with local preference | Higher BGP local preference can make a customer route win even when a provider advertises a shorter AS path. |
| NET-10.4 | Spot a loop in an announcement | If AS 64512 receives a route with 64512 already in its AS path, the default BGP loop check rejects it. |

### L11 · UDP and sockets

| Video | Title | The one idea |
| --- | --- | --- |
| NET-11.1 | Preserve datagram boundaries | Each UDP socket read consumes at most one datagram, even when several datagrams are waiting. |
| NET-11.2 | Deliver a datagram to a socket | The destination port helps the kernel select the UDP socket that receives an incoming datagram. |
| NET-11.3 | Interpret an application timeout | A receive timeout establishes only that the application received no reply before its deadline. |
| NET-11.4 | Read into a short buffer | On Linux, Python’s `recvfrom(512)` returns 512 bytes of a 600-byte UDP datagram and discards the remaining 88. |

### L12 · Reliable transport

| Video | Title | The one idea |
| --- | --- | --- |
| NET-12.1 | Number the bytes in transit | A TCP data segment’s sequence number locates its first payload byte in the stream of an established connection. |
| NET-12.2 | Read a cumulative acknowledgment | A TCP acknowledgment gives the sequence number of the next byte the receiver needs to extend its contiguous stream. |
| NET-12.3 | Set the retransmission timer | TCP sets its retransmission timeout using estimates of both round-trip time and its variation. |
| NET-12.4 | Predict the acknowledgment across a gap | If the receiver needs byte 1000, receiving bytes 1500–1999 leaves the cumulative acknowledgment at 1000. |

### L13 · TCP flow control

| Video | Title | The one idea |
| --- | --- | --- |
| NET-13.1 | Synchronize sequence numbers at setup | The TCP handshake establishes each endpoint’s initial sequence number so both can interpret subsequent acknowledgments. |
| NET-13.2 | Slide the receive window | An advancing acknowledgment with the same advertised window lets the sender transmit an equivalent number of new bytes under flow control. |
| NET-13.3 | Observe a stalled reader | When a Python server stops reading, its TCP receive buffer can fill until the advertised window reaches zero. |
| NET-13.4 | Close one direction of a connection | A client that calls `shutdown(SHUT_WR)` sends a FIN after its queued data and can still read the server’s reply. |

### L14 · Congestion control

| Video | Title | The one idea |
| --- | --- | --- |
| NET-14.1 | Grow the window during slow start | During TCP slow start, acknowledgments of new data grow the congestion window roughly exponentially across round trips. |
| NET-14.2 | Increase the window additively | During Reno congestion avoidance, a busy sender grows its congestion window by about one full-sized segment per round trip. |
| NET-14.3 | Signal congestion with ECN | An ECN-capable router can mark a packet so the receiver can report congestion to the sender. |
| NET-14.4 | Work through a Reno loss response | With 20 full-sized segments outstanding, three duplicate acknowledgments trigger Reno fast recovery with a slow-start threshold of 10 segments. |

### L15 · Queue management

| Video | Title | The one idea |
| --- | --- | --- |
| NET-15.1 | Fill a drop-tail queue | A drop-tail queue discards an arriving packet when there is no room for it. |
| NET-15.2 | Explain bufferbloat | A persistently full bottleneck buffer adds queueing delay even while the link sustains high throughput. |
| NET-15.3 | Signal before a queue fills | Active queue management marks or drops selected packets before the buffer fills to signal congestion to senders. |
| NET-15.4 | Predict delay from a backlog | On a 10 Mbit/s link shaped with tc, a 125 kB backlog takes 100 ms to drain at the configured rate. |

### L16 · Names and web traffic

| Video | Title | The one idea |
| --- | --- | --- |
| NET-16.1 | Reuse a cached DNS answer | A DNS record’s remaining TTL tells a resolver how much longer it can treat the cached record as fresh. |
| NET-16.2 | Interpret an HTTP GET | An HTTP GET requests a representation of the target resource. |
| NET-16.3 | Reuse an HTTP connection | A persistent HTTP/1.1 connection carries successive requests without a new TCP handshake for each one. |
| NET-16.4 | Find the end of a response | An HTTP/1.1 response body framed by `Content-Length: 100` ends after 100 octets even when the connection stays open. |

### L17 · Protected transport

| Video | Title | The one idea |
| --- | --- | --- |
| NET-17.1 | Authenticate a TLS server | In certificate-based TLS, the client verifies the server’s identity by checking the certificate chain, hostname, and proof of private-key possession. |
| NET-17.2 | Derive TLS traffic keys | TLS derives separate symmetric keys for protecting application traffic in each direction. |
| NET-17.3 | Order bytes within a QUIC stream | Each QUIC stream has its own byte offsets for placing received data in order. |
| NET-17.4 | Follow two streams through packet loss | If a lost packet contained only stream A data, QUIC can still deliver contiguous bytes already received on stream B. |

### L18 · Data-centre networks

| Video | Title | The one idea |
| --- | --- | --- |
| NET-18.1 | Trace a leaf–spine path | When each leaf connects to every spine, traffic between two leaves can cross any one spine. |
| NET-18.2 | Distribute flows across equal-cost paths | A common equal-cost multipath implementation hashes flow headers to keep a flow on one of several equal-cost paths. |
| NET-18.3 | Explain incast at a receiver | Synchronized replies from many senders can overwhelm the output queue feeding a single receiver. |
| NET-18.4 | Size an incast burst | Four senders transmitting at 1 Gbit/s each toward one 1 Gbit/s output for 1 ms create 375 kB of excess traffic. |

### L19 · IoT application protocols

| Video | Title | The one idea |
| --- | --- | --- |
| NET-19.1 | Route sensor readings by topic | An MQTT broker forwards a published sensor reading to clients whose subscriptions match its topic. |
| NET-19.2 | Request a sensor reading with CoAP | A CoAP GET requests the current representation of a sensor resource identified by its URI. |
| NET-19.3 | Interpret an MQTT delivery guarantee | MQTT QoS 1 provides at-least-once delivery on a client–broker hop, so the receiver can see the same publication twice. |
| NET-19.4 | Measure acknowledgment overhead in Mosquitto | A capture of sensor publications to Mosquitto shows a PUBACK for each QoS 1 publication and none for QoS 0. |

### L20 · Network diagnosis

| Video | Title | The one idea |
| --- | --- | --- |
| NET-20.1 | Measure server turnaround | The interval from the last request byte arriving to the first response byte leaving measures turnaround at the server. |
| NET-20.2 | Time a request spanning TCP segments | Reading the length prefix in Wireshark’s reassembled TCP stream identifies the final request byte to locate on the capture timeline. |
| NET-20.3 | Measure competition at a bottleneck | Starting a second iperf3 flow in Mininet reveals how the first flow’s throughput changes when both share a bottleneck. |
| NET-20.4 | Account for delay across two captures | Subtracting 5 ms of server turnaround from a 90 ms single-packet request/reply exchange leaves 85 ms of round-trip path delay. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Connect three Linux network namespaces with veth links. Predict each hop’s Ethernet and IP addresses and verify them in Wireshark.
- Implement a length-prefixed TCP client and server in Python. Test fragmented messages, multiple requests per connection, and orderly shutdown.
- Use Mininet and iperf3 to compare two competing TCP flows. Change delay and queue size with tc and report throughput and latency distributions.
- Replay periodic sensor readings through Eclipse Mosquitto. Compare application-visible delivery and message overhead for two MQTT quality-of-service settings.

## Readings

- James F. Kurose and Keith W. Ross. *Computer Networking: A Top-Down Approach*, 8th edition.
- Larry L. Peterson and Bruce S. Davie. *Computer Networks: A Systems Approach*, 6th edition. [Free online](https://book.systemsapproach.org/).

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
