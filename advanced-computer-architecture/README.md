# Advanced Computer Architecture

▶ **Lectures on YouTube:** [Advanced Computer Architecture playlist](https://www.youtube.com/playlist?list=PLbjPJWe3_Q7k)

For students who can trace a scalar pipeline, this course asks which dependencies a modern processor can hide and what the hardware pays to hide them. You will reason about speculative execution and shared memory, design controlled simulator experiments, and use bottleneck measurements to justify an architectural change.

20 lectures × 90 minutes · 30 hours · English · Track: Digital design and hardware

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Computer Architecture](../computer-architecture/) supplies pipelining, hazard handling, caches, and address translation.

## Learning outcomes

- Estimate the parallelism available in an instruction window.
- Trace register renaming, issue, and in-order retirement.
- Compare predictors using misprediction cost and storage budget.
- Explain coherence traffic and outcomes allowed by a memory model.
- Design a simulation study with a controlled workload and baseline.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Quantitative evaluation | Geometric mean speedup · Counter attribution · Benchmark representativeness |
| 2 | Instruction-level parallelism | True and false dependencies · Dependency DAGs · Critical-path bounds |
| 3 | Multiple issue | Issue width · Port conflicts · Front-end bandwidth |
| 4 | Dynamic scheduling | Reservation stations · Operand tags · Wakeup and select |
| 5 | Register renaming | Physical register files · Rename maps · Free lists |
| 6 | Speculative execution | Reorder buffers · In-order commit · Exception recovery |
| 7 | Predicting branches | Saturating counters · Global history · Predictor aliasing |
| 8 | Fetching across branches | Branch target buffers · Return-address stacks · Redirect latency |
| 9 | Load/store speculation | Store-to-load forwarding · Memory disambiguation · Replay |
| 10 | Nonblocking caches | Miss status holding registers · Hit under miss · Memory-level parallelism |
| 11 | Prefetching | Stream predictors · Coverage and accuracy · Cache pollution |
| 12 | Main memory scheduling | DRAM banks · Row buffer locality · Fairness across requests |
| 13 | Coherent private caches | Single-writer invariant · Snooping transactions · MESI transitions |
| 14 | Scaling coherence | Directory entries · Invalidation acknowledgments · False sharing |
| 15 | Memory consistency | Sequential consistency · Store buffering · Acquire and release |
| 16 | Interconnects | Ring and mesh topology · Bisection bandwidth · Contention latency |
| 17 | Hardware multithreading | Fine-grained scheduling · Simultaneous multithreading · Resource partitioning |
| 18 | GPU cores | SIMT execution · Warp scheduling · Latency hiding by occupancy |
| 19 | Domain-specific acceleration | Vector lanes · Spatial dataflow · Host transfer overhead |
| 20 | Architecture study | Warm-up and measurement windows · Sensitivity analysis · CPI and bandwidth attribution |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Use gem5 to run the same loop on in-order and out-of-order CPU models. Match clocks and memory settings and explain the CPI difference.
- Build two equal-storage branch predictors in Python and replay one branch trace. Report cold-start effects and aliasing by branch address.
- Use gem5’s Ruby memory system to compare padded and contiguous per-thread counters. Relate invalidation traffic to runtime.
- Use herd7 to enumerate outcomes of message-passing litmus tests with relaxed and acquire/release operations. Relate each allowed outcome to an ordering rule.

## Readings

- John L. Hennessy and David A. Patterson. *Computer Architecture: A Quantitative Approach*, 6th edition.
- David A. Patterson and John L. Hennessy. *Computer Organization and Design RISC-V Edition: The Hardware/Software Interface*, 2nd edition.

---

Part of the Dr. Nemari courses · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
