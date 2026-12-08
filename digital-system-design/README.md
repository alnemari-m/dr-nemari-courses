# Digital System Design

▶ **Lectures on YouTube:** [Digital System Design playlist](https://www.youtube.com/playlist?list=PLXMsC_PV5x9g)

For students who can design gates and state machines, this course develops the register-transfer level (RTL) description of a complete digital subsystem. You will partition an algorithm into a datapath and controller, connect it to a streaming interface, and verify its behavior when the receiver stalls.

20 lectures × 90 minutes · 30 hours · English · Track: Digital design and hardware

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Digital Logic Design](../digital-logic-design/) supplies the combinational logic, flip-flop timing, and finite-state machines used in RTL.

## Learning outcomes

- Partition a multicycle operation into registers, functional units, and control states.
- Write synthesizable Verilog with explicit widths and clock semantics.
- Specify ready/valid behavior across stalls and resets.
- Verify data ordering and control invariants against a reference model.
- Relate an RTL change to resource counts and critical-path depth.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | From behavior to cycles | Transaction specifications · Latency and throughput · Register-transfer diagrams |
| 2 | Combinational RTL | Expression sizing · Signed operands · Complete case assignments |
| 3 | Clocked RTL | Nonblocking assignments · Clock enables · Synchronous reset priority |
| 4 | Datapath construction | Register files · Multiplexer selection · Shared arithmetic units |
| 5 | Control design | State encoding · Default control words · Illegal-state recovery |
| 6 | Iterative arithmetic | Shift-and-add multiplication · Iteration counters · Completion signals |
| 7 | Scheduling operations | Dependency graphs · Cycle schedules · Resource binding |
| 8 | Memory interfaces | Synchronous reads · Read-during-write behavior · Memory inference |
| 9 | Pipelining | Register placement · Latency balancing · Valid-bit propagation |
| 10 | Streaming protocols | Ready/valid transfers · Backpressure · Stable payload obligations |
| 11 | Elastic buffers | One-entry buffers · Skid storage · Combinational ready paths |
| 12 | FIFO design | Circular pointers · Full and empty detection · Simultaneous reads and writes |
| 13 | Arbitration | Fixed-priority grants · Round-robin rotation · Starvation bounds |
| 14 | Clock boundaries | Single-bit synchronizers · Request/acknowledge crossings · Multi-bit coherence |
| 15 | Reset and startup | Reset release synchronization · Pipeline flushing · Initial interface state |
| 16 | Self-checking simulation | Reference models · Scoreboards · Random stall generation |
| 17 | Properties over time | Safety assertions · Bounded model checking · Cover traces |
| 18 | Synthesis inspection | Inferred latches · Technology mapping · Logic depth reports |
| 19 | Subsystem integration | Address decoding · Status registers · End-to-end transaction accounting |
| 20 | Design review | Worst-case stall traces · Area and latency evidence · Verification coverage gaps |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Build an iterative multiplier in Verilog. Compare it cycle by cycle with a Python integer model using cocotb and Verilator.
- Implement a ready/valid FIFO and test pointer wraparound under independent producer and consumer stalls. Save a trace of simultaneous transfers.
- Use SymbiYosys to prove that a stalled output holds its payload and cover a transfer after the FIFO has been full.
- Synthesize a shared and a pipelined datapath with Yosys. Report cell counts, latency, and accepted transactions per cycle for the same workload.

## Readings

- Sarah L. Harris and David Harris. *Digital Design and Computer Architecture*, RISC-V edition.
- Pong P. Chu. *FPGA Prototyping by Verilog Examples: Xilinx Spartan-3 Version*, 1st edition.

---

Part of the Dr. Nemari courses · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
