# Advanced Computer Architecture

For students who can trace a scalar pipeline, this course asks which dependencies a modern processor can hide and what the hardware pays to hide them. You will reason about speculative execution and shared memory, design controlled simulator experiments, and use bottleneck measurements to justify an architectural change.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Digital design and hardware · Course code: ACA

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Computer Architecture](../computer-architecture/) supplies pipelining, hazard handling, caches, and address translation.

## Learning outcomes

- Estimate the parallelism available in an instruction window.
- Trace register renaming, issue, and in-order retirement.
- Compare predictors using misprediction cost and storage budget.
- Explain coherence traffic and outcomes allowed by a memory model.
- Design a simulation study with a controlled workload and baseline.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read ACA-LL.V (lecture, video).

### L01 · Quantitative evaluation

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-01.1 | Combine benchmark speedups | The geometric mean of two equally weighted speedups is their product’s square root, so 2× and 0.5× yield 1×. |
| ACA-01.2 | Attribute stall cycles | Two cache misses can overlap, so multiplying a miss count by average latency can overstate stall cycles. |
| ACA-01.3 | Choose representative workload phases | Timing only a cache-resident phase can overstate how much a faster core benefits a workload that also streams from DRAM. |
| ACA-01.4 | Time the same loop in gem5 | At equal clocks, a loop taking 12,000 cycles in order and 8,000 cycles out of order speeds up by 1.5×. |

### L02 · Instruction-level parallelism

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-02.1 | Follow a true dependency | An instruction that consumes a register value must wait until its producer makes that value available. |
| ACA-02.2 | Identify a false dependency | Independent calculations that write the same register have an output dependency solely because they reuse its name. |
| ACA-02.3 | Find the critical path | In a dependency DAG, the longest chain of dependent operation latencies gives a lower bound on execution time. |
| ACA-02.4 | Bound parallelism in a window | Twelve unit-latency instructions with a four-cycle critical path can sustain at most three instructions per cycle on average over that window. |

### L03 · Multiple issue

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-03.1 | Interpret issue width | A four-wide issue stage can issue at most four ready micro-ops in one cycle. |
| ACA-03.2 | Identify a port conflict | Two ready operations compete for the same issue slot when both require a port that accepts only one operation per cycle. |
| ACA-03.3 | Bound issue by front-end bandwidth | If the front end supplies two micro-ops per cycle, issuing four per cycle drains the queue by two each cycle. |
| ACA-03.4 | Count issue cycles for six loads | With two ports that each accept one load per cycle, six ready loads need at least three issue cycles. |

### L04 · Dynamic scheduling

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-04.1 | Hold an operation for issue | A reservation station holds a dispatched operation while it waits for operands or a compatible execution unit. |
| ACA-04.2 | Tag a missing operand | An unresolved source operand carries the tag of the producer that will supply its value. |
| ACA-04.3 | Wake dependent operations | A matching result tag wakes a waiting operand, making the operation eligible for selection once all its operands are ready. |
| ACA-04.4 | Select between two ready adds | When two ready adds share an adder that accepts one operation per cycle, selection leaves one add waiting. |

### L05 · Register renaming

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-05.1 | Keep distinct register versions | Successive writes to one architectural register can occupy different physical registers while both values are in flight. |
| ACA-05.2 | Read the rename map | Looking up a source in the rename map identifies the physical register holding or awaiting the youngest preceding writer’s value. |
| ACA-05.3 | Allocate from the free list | Each newly allocated destination consumes a free physical register, so exhausting the free list can stall renaming. |
| ACA-05.4 | Reclaim the old mapping | When a write remaps R1 from P4 to P9, retiring that write releases P4 for reuse. |

### L06 · Speculative execution

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-06.1 | Track speculative work | A reorder buffer records in-flight instructions in program order even when their results arrive out of order. |
| ACA-06.2 | Commit in program order | A completed instruction at the head of the reorder buffer can retire without waiting for younger instructions to finish. |
| ACA-06.3 | Recover from a precise exception | Taking a fault at the reorder buffer head lets recovery discard the faulting and younger instructions while preserving all older results. |
| ACA-06.4 | Squash a wrong-path store | Squashing a wrong-path store discards its buffered data before it can change architectural memory. |

### L07 · Predicting branches

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-07.1 | Trace a saturating counter | A two-bit counter initialized strongly taken still predicts taken after a single not-taken outcome. |
| ACA-07.2 | Use global branch history | Global history lets a predictor distinguish occurrences of the same branch by the outcomes of preceding branches. |
| ACA-07.3 | Recognize destructive predictor aliasing | Branches with opposite biases can undo each other’s counter updates when their addresses map to the same predictor entry. |
| ACA-07.4 | Calculate misprediction cost | On the same trace, an equal-storage predictor with 20 fewer misses saves 300 cycles at a fixed 15-cycle penalty per miss. |

### L08 · Fetching across branches

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-08.1 | Fetch from a predicted target | A branch target buffer indexed by the fetch address can supply a predicted target before the branch is decoded. |
| ACA-08.2 | Predict a return address | A return-address stack predicts a return using the address saved by the most recent unmatched call. |
| ACA-08.3 | Measure redirect latency | Redirect latency counts the cycles from detecting a wrong prediction until fetch restarts on the correct path. |
| ACA-08.4 | Overflow the return-address stack | A call chain deeper than the return-address stack can evict the address needed to predict an outer return. |

### L09 · Load/store speculation

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-09.1 | Forward a buffered store | A load can obtain its bytes from an older store to the same address before that store updates the cache. |
| ACA-09.2 | Predict load independence | Memory disambiguation lets a load pass an older unresolved store when the core predicts their addresses will not overlap. |
| ACA-09.3 | Replay a stale load | Replaying a load that read stale data requires re-executing dependent instructions that used that value. |
| ACA-09.4 | Choose between two forwarding stores | When two older buffered stores cover the same word, a load of that word takes its value from the younger store. |

### L10 · Nonblocking caches

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-10.1 | Track an outstanding miss | A miss status holding register (MSHR) tracks an outstanding cache-line fill and the requests waiting for it. |
| ACA-10.2 | Serve a hit under miss | A nonblocking cache can serve a hit to a resident line while a miss to another line remains outstanding. |
| ACA-10.3 | Exploit memory-level parallelism | Overlapping independent cache misses can reduce stall cycles per miss even when individual memory latency stays constant. |
| ACA-10.4 | Trace a pointer chase | A pointer chase that obtains each address from the preceding miss can leave all but one MSHR idle. |

### L11 · Prefetching

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-11.1 | Detect a sequential stream | A stream prefetcher that detects accesses to consecutive cache lines can request the next line before demand reaches it. |
| ACA-11.2 | Measure prefetch coverage | Coverage measures the fraction of baseline demand misses that prefetching eliminates. |
| ACA-11.3 | Calculate prefetch accuracy | If 60 of 100 prefetched lines serve a demand access before eviction, line-based prefetch accuracy is 60%. |
| ACA-11.4 | Trace a pollution miss | A prefetch causes a pollution miss when it displaces a line that would otherwise have served a later hit. |

### L12 · Main memory scheduling

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-12.1 | Overlap work across DRAM banks | One DRAM bank can begin activating a row while another bank is still opening its own row. |
| ACA-12.2 | Exploit row buffer locality | A request hitting an open row avoids the precharge and activation required to switch that bank to another row. |
| ACA-12.3 | Limit request bypass | A scheduler can protect an aging request by limiting how many younger row hits may pass it. |
| ACA-12.4 | Trace starvation across cores | An uninterrupted stream of row hits from one core can starve another core’s older row conflict under row-hit-first scheduling. |

### L13 · Coherent private caches

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-13.1 | State the single-writer invariant | A core with write permission for a line must hold the only valid private copy in a MESI system. |
| ACA-13.2 | Snoop an ownership request | Caches snooping an ownership request invalidate their matching shared copies before the requester gains write permission. |
| ACA-13.3 | Write an exclusive line | A store to an Exclusive line silently changes its MESI state to Modified because no other private cache holds the line. |
| ACA-13.4 | Read another core’s modified line | On a remote read of a Modified line, the owner must make the latest value available before both copies can become Shared. |

### L14 · Scaling coherence

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-14.1 | Locate sharers with a directory | A directory entry records which caches may hold a line so the protocol can direct coherence requests to those caches. |
| ACA-14.2 | Wait for invalidation acknowledgments | Invalidation acknowledgments let the protocol establish that all previous sharers have relinquished their copies before a new writer proceeds. |
| ACA-14.3 | Identify false sharing | Writes to distinct per-thread counters can transfer ownership back and forth when the counters occupy one cache line. |
| ACA-14.4 | Measure counter padding in Ruby | Placing each per-thread counter on its own line in gem5 Ruby removes invalidations caused by writes to neighboring counters. |

### L15 · Memory consistency

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-15.1 | Construct a sequentially consistent order | Under sequential consistency, all memory operations appear in one total order that preserves each thread’s program order. |
| ACA-15.2 | Trace the store-buffering outcome | With flags initially zero, each core can read zero from the other flag while its own flag update remains buffered. |
| ACA-15.3 | Synchronize through a flag | An acquire load that reads from a release store orders the publisher’s preceding writes before the subscriber’s subsequent reads. |
| ACA-15.4 | Check message passing in herd7 | In herd7, once an acquire reads the release flag store publishing `data=1`, a subsequent data load cannot read the initial zero. |

### L16 · Interconnects

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-16.1 | Count ring and mesh hops | The most distant nodes are eight hops apart on a 16-node bidirectional ring and six hops apart on a 4×4 mesh. |
| ACA-16.2 | Find the limiting bisection | Bisection bandwidth is the minimum aggregate link bandwidth crossing any cut that divides the nodes into equal halves. |
| ACA-16.3 | Account for contention latency | Packets competing for the same output link can incur queueing delay even when their routes have the same hop count. |
| ACA-16.4 | Measure a mesh cut | Four links across a 4×4 mesh bisection, each carrying 16 bytes per cycle eastbound, provide 64 bytes per cycle eastbound. |

### L17 · Hardware multithreading

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-17.1 | Interleave ready threads | Fine-grained multithreading can switch issue to a different ready thread each cycle while an earlier thread waits. |
| ACA-17.2 | Share issue slots within a cycle | Simultaneous multithreading can fill one cycle’s issue slots with ready operations from multiple threads. |
| ACA-17.3 | Partition reorder buffer entries | Reserving reorder buffer entries per thread prevents one stalled thread from consuming the entire buffer. |
| ACA-17.4 | Measure throughput across threads | If two threads each achieve 2 IPC alone and 1.5 IPC together, sharing the core raises aggregate throughput to 3 IPC. |

### L18 · GPU cores

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-18.1 | Issue one instruction across lanes | In SIMT execution, one warp instruction applies an operation across the threads whose lanes are active. |
| ACA-18.2 | Choose a ready warp | A warp scheduler can issue a ready warp while another waits for a load result. |
| ACA-18.3 | Relate occupancy to latency hiding | Higher occupancy gives a scheduler more resident warps that could supply independent work during a long memory access. |
| ACA-18.4 | Stall at full occupancy | Even at full occupancy, a scheduler has nothing to issue when every resident warp is waiting for a dependency. |

### L19 · Domain-specific acceleration

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-19.1 | Map elements to vector lanes | Vector lanes apply the same operation to independent elements in parallel. |
| ACA-19.2 | Map a pipeline onto hardware | In a spatial dataflow accelerator, producer and consumer operations occupy hardware stages connected by paths that carry intermediate values. |
| ACA-19.3 | Account for host transfers | When host transfers and kernel execution run serially, end-to-end accelerator time includes both transfer directions and kernel time. |
| ACA-19.4 | Find the transfer break-even point | A 2 ms kernel beats a 10 ms CPU loop only when total serial transfer overhead is below 8 ms. |

### L20 · Architecture study

| Video | Title | The one idea |
| --- | --- | --- |
| ACA-20.1 | Warm up the simulator | Executing the workload before collecting gem5 statistics reduces bias from initially empty caches and untrained predictors. |
| ACA-20.2 | Match the measurement windows | Measuring the same dynamic loop iterations on both CPU models ties their CPI estimates to the same work. |
| ACA-20.3 | Test sensitivity to issue width | Sweeping issue width while holding the workload and other settings fixed reveals how strongly loop CPI depends on width. |
| ACA-20.4 | Test a bandwidth bottleneck | If increasing only DRAM bandwidth lowers loop CPI in gem5, bandwidth limited performance at the original setting. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Use gem5 to run the same loop on in-order and out-of-order CPU models. Match clocks and memory settings and explain the CPI difference.
- Build two equal-storage branch predictors in Python and replay one branch trace. Report cold-start effects and aliasing by branch address.
- Use gem5’s Ruby memory system to compare padded and contiguous per-thread counters. Relate invalidation traffic to runtime.
- Use herd7 to enumerate outcomes of message-passing litmus tests with relaxed and acquire/release operations. Relate each allowed outcome to an ordering rule.

## Readings

- John L. Hennessy and David A. Patterson. *Computer Architecture: A Quantitative Approach*, 6th edition.
- David A. Patterson and John L. Hennessy. *Computer Organization and Design RISC-V Edition: The Hardware/Software Interface*, 2nd edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
