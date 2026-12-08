# Digital System Design

For students who can design gates and state machines, this course develops the register-transfer level (RTL) description of a complete digital subsystem. You will partition an algorithm into a datapath and controller, connect it to a streaming interface, and verify its behavior when the receiver stalls.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Digital design and hardware · Course code: DSD

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Digital Logic Design](../digital-logic-design/) supplies the combinational logic, flip-flop timing, and finite-state machines used in RTL.

## Learning outcomes

- Partition a multicycle operation into registers, functional units, and control states.
- Write synthesizable Verilog with explicit widths and clock semantics.
- Specify ready/valid behavior across stalls and resets.
- Verify data ordering and control invariants against a reference model.
- Relate an RTL change to resource counts and critical-path depth.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read DSD-LL.V (lecture, video).

### L01 · From behavior to cycles

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-01.1 | Define a multiplier transaction | Each accepted operand pair obligates the multiplier to return exactly one corresponding product. |
| DSD-01.2 | Count cycles to a result | Result latency counts clock periods from the edge that accepts operands to the edge that first makes their product available. |
| DSD-01.3 | Measure sustained throughput | Four accepted operand pairs in eight steady-state clock cycles give a throughput of half a transaction per cycle. |
| DSD-01.4 | Draw an accumulator update | A register-transfer diagram for accumulation feeds the accumulator output through an adder and back to the register input. |

### L02 · Combinational RTL

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-02.1 | Preserve the carry bit | Assigning the sum of two eight-bit unsigned operands directly to a nine-bit wire preserves the carry. |
| DSD-02.2 | Widen a signed operand | Assigning a signed operand directly to a wider wire copies its sign bit into the added positions. |
| DSD-02.3 | Assign every case output | A default assignment before a combinational case statement supplies an output value on every branch that omits an override. |
| DSD-02.4 | Trace a mixed-sign comparison | Comparing four-bit signed minus one with four-bit unsigned one treats both operands as unsigned, so fifteen compares greater than one. |

### L03 · Clocked RTL

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-03.1 | Sample before updating registers | A nonblocking assignment evaluates its right-hand side before the scheduled register update takes effect. |
| DSD-03.2 | Hold a register with an enable | With reset inactive, a register whose enable is low holds its old value across the active edge. |
| DSD-03.3 | Give synchronous reset priority | Testing synchronous reset before enable makes the register take its reset value on the active edge regardless of enable. |
| DSD-03.4 | Swap two registers on one edge | Two nonblocking assignments that copy the registers into each other exchange their old values on one edge. |

### L04 · Datapath construction

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-04.1 | Count register file read ports | Reading two independently addressed operands from a register file in one cycle requires two read ports. |
| DSD-04.2 | Select the next accumulator value | A multiplexer select chooses whether the accumulator loads an initial value or the adder result. |
| DSD-04.3 | Share one adder across operations | Two additions scheduled in different cycles can share one adder by selecting different operands each cycle. |
| DSD-04.4 | Trace a shared adder writeback | When two registers share an adder result bus, the destination write enable determines which register captures the sum. |

### L05 · Control design

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-05.1 | Encode multiplier states | A one-hot encoding gives each multiplier state its own bit, with exactly one bit set in each legal code. |
| DSD-05.2 | Choose a default control word | Defaulting all write enables low makes a controller state update only the registers it explicitly enables. |
| DSD-05.3 | Specify illegal-state recovery | A default next-state assignment to idle directs unrecognized state codes back to idle on the next active edge. |
| DSD-05.4 | Decode a two-hot fault | An exact-match case decoder sends a two-hot state to its recovery branch when every explicit case item is one-hot. |

### L06 · Iterative arithmetic

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-06.1 | Accumulate one partial product | Each set bit of an unsigned multiplier contributes the multiplicand shifted left by that bit's position. |
| DSD-06.2 | Count multiplier bits remaining | A remaining-bit counter starts at the operand width and decrements once per processed multiplier bit. |
| DSD-06.3 | Signal the final accumulation | When one bit remains, the edge that processes it can also mark the updated accumulator valid. |
| DSD-06.4 | Trace three times five | For multiplier bits 101 read least significant first, the accumulator adds three, zero, and twelve to produce fifteen. |

### L07 · Scheduling operations

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-07.1 | Draw a data dependency | An edge from an addition to a shift records that the shift consumes the sum. |
| DSD-07.2 | Schedule around a registered result | A consumer can use a producer's registered result in the cycle following the edge that captures it. |
| DSD-07.3 | Bind operations to hardware | Resource binding assigns each scheduled operation to a particular functional unit. |
| DSD-07.4 | Resolve an adder conflict | Two independent additions competing for one single-cycle adder need separate issue cycles. |

### L08 · Memory interfaces

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-08.1 | Time a synchronous read | A synchronous read port with a registered output returns the addressed word after the edge that samples the read address. |
| DSD-08.2 | Specify a read during write | A read-first memory returns the old word when a read and write target the same address on one edge. |
| DSD-08.3 | Match the memory inference pattern | Matching the RTL read and write behavior to a supported memory primitive lets synthesis infer that primitive. |
| DSD-08.4 | Forward a colliding write | A write-data bypass aligned with the read response provides the new word on a same-address collision. |

### L09 · Pipelining

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-09.1 | Split a combinational path | Placing a register between two arithmetic operations gives each operation a separate clock period to settle. |
| DSD-09.2 | Balance paths before a join | Parallel pipeline paths that rejoin must deliver values from the same transaction together. |
| DSD-09.3 | Move valid with its payload | Each stage advances its valid bit under the same enable as its payload. |
| DSD-09.4 | Keep a tag with its product | Adding one register to a product path requires one matching delay on its parallel tag path to preserve their pairing. |

### L10 · Streaming protocols

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-10.1 | Identify a transfer edge | A ready/valid interface transfers one item on each active clock edge where both signals are high. |
| DSD-10.2 | Apply backpressure | A receiver deasserts ready when it lacks space to accept another item. |
| DSD-10.3 | Hold a stalled offer | Once the source asserts valid, it keeps valid asserted and the payload stable until the transfer edge. |
| DSD-10.4 | Trace a handshake deadlock | A source that waits for ready before asserting valid can deadlock with a receiver that waits for valid before asserting ready. |

### L11 · Elastic buffers

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-11.1 | Refill a one-entry buffer | A full one-entry buffer can accept a replacement item on the edge that transfers its current item downstream. |
| DSD-11.2 | Trace the combinational ready path | In a chain of full buffers that allow same-edge replacement, downstream ready propagates combinationally back to the source. |
| DSD-11.3 | Size skid storage | Registering backpressure with one cycle of delay requires space for one extra item on a one-item-per-cycle link. |
| DSD-11.4 | Drain a skid buffer in order | When ready returns, the blocked output item must transfer before the newer item held in skid storage. |

### L12 · FIFO design

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-12.1 | Wrap the FIFO pointers | Each pointer advances through the slots in order, returning to slot zero after the last slot. |
| DSD-12.2 | Distinguish full from empty | In a power-of-two FIFO with equal pointer addresses, matching wrap bits indicate empty and differing wrap bits indicate full. |
| DSD-12.3 | Account for simultaneous transfers | An accepted enqueue and dequeue on the same edge leave FIFO occupancy unchanged. |
| DSD-12.4 | Read across a pointer wrap | Two dequeues starting at slot three of a four-entry FIFO read slot three first and slot zero second. |

### L13 · Arbitration

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-13.1 | Choose a fixed-priority winner | A fixed-priority arbiter grants the highest-ranked active request whenever it selects a winner. |
| DSD-13.2 | Rotate priority after service | A round-robin arbiter starts its next search immediately after the requester whose transfer completed. |
| DSD-13.3 | Bound the wait for service | Four-port round-robin arbitration with single-transfer turns allows at most three competing transfers while a request waits continuously. |
| DSD-13.4 | Construct a starvation trace | A continuously active highest-priority port can take every transfer while a lower-priority port waits indefinitely. |

### L14 · Clock boundaries

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-14.1 | Synchronize a single-bit level | For a slowly changing level, two destination-clock flip-flops in series reduce the probability that metastability reaches downstream logic. |
| DSD-14.2 | Acknowledge a crossing request | A toggle handshake permits a new request only after the synchronized acknowledgment matches the current request toggle. |
| DSD-14.3 | Hold a crossing operand stable | A bundled-data crossing holds the operand through acknowledgment and times destination capture so all bits have settled. |
| DSD-14.4 | Trace a torn binary count | Independently synchronizing the bits of a binary count changing from 01 to 10 can expose 00 at the destination. |

### L15 · Reset and startup

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-15.1 | Synchronize reset release locally | Each clock domain synchronizes asynchronous reset deassertion to its own clock so its registers resume operation together. |
| DSD-15.2 | Flush a pipeline with valid bits | Clearing every stage's valid bit discards all in-flight transactions even if payload registers retain their contents. |
| DSD-15.3 | Define the initial output state | An empty FIFO starts with output valid low until an accepted write makes a word available. |
| DSD-15.4 | Trace reset during a stall | If reset flushes a stalled output, the pre-reset item must never transfer as a surviving transaction after reset release. |

### L16 · Self-checking simulation

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-16.1 | Model the expected product | A cocotb reference model computes the expected full-width unsigned product from the operand pair accepted by the RTL. |
| DSD-16.2 | Check results with a scoreboard | An in-order scoreboard compares each transferred result with the oldest pending expected value. |
| DSD-16.3 | Generate independent stalls | Randomizing when the producer offers its next item independently of receiver ready exercises different FIFO occupancy patterns. |
| DSD-16.4 | Catch a dequeue during a stall | If a stalled FIFO silently drops 12 and next transfers 15, the scoreboard reports that it still expected 12. |

### L17 · Properties over time

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-17.1 | Assert a stalled output holds | Outside reset, a stalled output must still be valid with the same payload at the next sampling edge. |
| DSD-17.2 | Interpret a bounded check | A passing bounded model check excludes assertion failures only within the explored depth under the stated assumptions. |
| DSD-17.3 | Cover a transfer after full | A cover trace in SymbiYosys witnesses one allowed execution where a FIFO reaches full and later transfers an output word. |
| DSD-17.4 | Expose a vacuous stall check | Covering valid high with ready low tests whether the assumptions allow the stall that triggers the assertion. |

### L18 · Synthesis inspection

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-18.1 | Locate an inferred latch | An inferred latch can identify a combinational branch that requires an output to retain its previous value. |
| DSD-18.2 | Map arithmetic to target cells | Technology mapping replaces a generic RTL adder with cells available in the selected target library. |
| DSD-18.3 | Read a logic depth report | A mapped path's logic depth counts the combinational cell levels between its endpoints. |
| DSD-18.4 | Measure the cost of adder sharing | Comparing Yosys cell counts under identical mapping settings shows how operand multiplexers affect the cell savings from sharing an adder. |

### L19 · Subsystem integration

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-19.1 | Decode an operand register write | An operand register loads only on an accepted write whose address selects that register. |
| DSD-19.2 | Expose result availability in status | A result-available status bit stays set while the subsystem holds an unread product. |
| DSD-19.3 | Count outstanding transactions | Starting empty, accepted operand pairs minus transferred products equals the number of transactions still in the subsystem between resets. |
| DSD-19.4 | Account for a stalled product | Moving a product from the multiplier into its output FIFO leaves the subsystem's outstanding transaction count unchanged. |

### L20 · Design review

| Video | Title | The one idea |
| --- | --- | --- |
| DSD-20.1 | Trace an unbounded output stall | If the receiver can hold ready low indefinitely, the worst-case time to transfer a pending product has no finite bound. |
| DSD-20.2 | Compare mapped area | Mapping the shared and pipelined datapaths to the same cell library lets a reviewer compare their reported cell areas. |
| DSD-20.3 | Measure latency on matching transfers | Subtracting an operand pair's acceptance cycle from its product's transfer cycle gives its end-to-end latency, including stalls. |
| DSD-20.4 | Find a FIFO coverage gap | Separate coverage of pointer wraparound and simultaneous transfers leaves open whether a test exercised both on the same edge. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Build an iterative multiplier in Verilog. Compare it cycle by cycle with a Python integer model using cocotb and Verilator.
- Implement a ready/valid FIFO and test pointer wraparound under independent producer and consumer stalls. Save a trace of simultaneous transfers.
- Use SymbiYosys to prove that a stalled output holds its payload and cover a transfer after the FIFO has been full.
- Synthesize a shared and a pipelined datapath with Yosys. Report cell counts, latency, and accepted transactions per cycle for the same workload.

## Readings

- Sarah L. Harris and David Harris. *Digital Design and Computer Architecture*, RISC-V edition.
- Pong P. Chu. *FPGA Prototyping by Verilog Examples: Xilinx Spartan-3 Version*, 1st edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
