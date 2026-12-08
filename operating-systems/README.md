# Operating Systems

For systems programmers ready to study a kernel, this course uses xv6 and Linux to connect operating-system abstractions with the mechanisms that implement them. You will follow a trap into the kernel, reason about concurrent access to shared state, and use invariants to evaluate changes to memory and file-system code.

20 lectures × 90 minutes · 30 hours · English · Track: Systems and compilers

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Computer Systems](../computer-systems/) supplies C-level memory layout, process execution, virtual addresses, and the Unix system-call interface.

## Learning outcomes

- Trace a system call across the user–kernel boundary.
- Compare scheduling policies using response time, fairness, and throughput.
- Walk a page table and account for page faults and translation costs.
- Protect a shared kernel invariant using locks and sleep/wakeup.
- Explain which file-system updates survive a crash and why.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Kernel boundaries | User and supervisor modes · System-call ABI · Protection domains |
| 2 | Boot and traps | Kernel entry · Trap frames · Return to user mode |
| 3 | Processes | Process descriptors · Fork and exec · Exit and wait |
| 4 | Threads and context switching | Kernel stacks · Saved registers · Runnable states |
| 5 | Scheduling policy | Round robin · Multilevel feedback queues · Interactive response time |
| 6 | Concurrency failures | Interleavings · Lost updates · Critical sections |
| 7 | Mutual exclusion | Atomic exchange · Spinlocks · Lock ordering |
| 8 | Blocking synchronization | Condition predicates · Sleep and wakeup · Lost wakeups |
| 9 | Deadlock | Wait-for graphs · Lock hierarchies · Detection and prevention |
| 10 | Address translation | Per-process maps · Multilevel page tables · TLB behavior |
| 11 | Physical memory | Page allocators · Internal fragmentation · Reference counts |
| 12 | Demand paging | Fault classification · Lazy allocation · Zero-filled pages |
| 13 | Sharing pages | Copy on write · Shared mappings · Permission transitions |
| 14 | Replacement | Working sets · Clock algorithm · Thrashing |
| 15 | Device I/O | Interrupt completion · Request queues · Buffer lifetime |
| 16 | Files and directories | Inodes · Directory entries · Hard links |
| 17 | File-system layout | Block allocation · Buffer cache · Indirect blocks |
| 18 | Crash consistency | Write ordering · Write-ahead logging · Recovery and replay |
| 19 | Isolation and accounting | Descriptor permissions · Resource limits · CPU and memory accounting |
| 20 | Kernel change review | Invariant checks · Concurrent stress tests · Crash and restart outcomes |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Boot xv6-riscv in QEMU. Add a read-only system call that returns a process statistic and trace its arguments and return path with GDB.
- Implement a bounded producer–consumer queue with pthreads and condition variables. Stress empty/full transitions and inspect waits with a trace.
- Add lazy page allocation to xv6. Test first touch, invalid addresses, and process exit while accounting for allocated and released pages.
- Trace a two-file update in the xv6 log. Use a disposable disk image and controlled restarts to compare recovered directory entries and inode counts.

## Readings

- Remzi H. Arpaci-Dusseau and Andrea C. Arpaci-Dusseau. *Operating Systems: Three Easy Pieces*, version 1.10. [Free chapters](https://pages.cs.wisc.edu/~remzi/OSTEP/).
- Abraham Silberschatz, Peter Baer Galvin, and Greg Gagne. *Operating System Concepts*, 10th edition.

---

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
