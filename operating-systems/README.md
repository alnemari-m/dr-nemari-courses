# Operating Systems

For systems programmers ready to study a kernel, this course uses xv6 and Linux to connect operating-system abstractions with the mechanisms that implement them. You will follow a trap into the kernel, reason about concurrent access to shared state, and use invariants to evaluate changes to memory and file-system code.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Systems and compilers · Course code: OS

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Computer Systems](../computer-systems/) supplies C-level memory layout, process execution, virtual addresses, and the Unix system-call interface.

## Learning outcomes

- Trace a system call across the user–kernel boundary.
- Compare scheduling policies using response time, fairness, and throughput.
- Walk a page table and account for page faults and translation costs.
- Protect a shared kernel invariant using locks and sleep/wakeup.
- Explain which file-system updates survive a crash and why.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read OS-LL.V (lecture, video).

### L01 · Kernel boundaries

| Video | Title | The one idea |
| --- | --- | --- |
| OS-01.1 | Who controls the page table? | On RISC-V, the hardware prevents user-mode code from changing the supervisor register that selects the active page table. |
| OS-01.2 | Passing a system call in registers | The xv6 system-call ABI places the call number in `a7` and up to six arguments in `a0` through `a5`. |
| OS-01.3 | Defining a protection domain | A protection domain specifies which operations code may perform on which resources. |
| OS-01.4 | Returning a process statistic | Returning a statistic in `a0` lets a caller read one value while the process descriptor stays in kernel memory. |

### L02 · Boot and traps

| Video | Title | The one idea |
| --- | --- | --- |
| OS-02.1 | Entering the kernel at boot | At boot, xv6 uses `mret` to transfer control from machine-mode setup to the kernel’s `main` in supervisor mode. |
| OS-02.2 | Saving user registers on a trap | On a user trap, the xv6 trampoline saves the user registers in the process’s trap frame before calling C code. |
| OS-02.3 | Returning to user mode | Once xv6 selects user privilege for the return, `sret` resumes user execution at the address in `sepc`. |
| OS-02.4 | Stepping past ecall in GDB | xv6 advances the saved program counter by four bytes so a returning system call resumes just after `ecall`. |

### L03 · Processes

| Video | Title | The one idea |
| --- | --- | --- |
| OS-03.1 | Finding a process’s kernel state | An xv6 process descriptor ties the process ID to kernel state such as its page table and open file descriptors. |
| OS-03.2 | Two returns from fork | After a successful `fork`, parent and child resume at the same instruction with different return values. |
| OS-03.3 | Replacing a process image | A successful `exec` installs a new program in the calling process while preserving its process ID. |
| OS-03.4 | Reaping an exited child | An exited xv6 child retains its process slot as a zombie until a parent reaps it with `wait`. |

### L04 · Threads and context switching

| Video | Title | The one idea |
| --- | --- | --- |
| OS-04.1 | Keeping a kernel stack per thread | A thread’s kernel stack preserves its unfinished call frames while another thread runs. |
| OS-04.2 | Saving the switch context | xv6’s `swtch` saves the return address, stack pointer, and callee-saved registers needed to resume a kernel call. |
| OS-04.3 | Becoming runnable | Waking a sleeping xv6 process makes it eligible for dispatch even if every CPU is busy. |
| OS-04.4 | Following a yield in GDB | When an xv6 process yields, its CPU resumes the scheduler’s saved context before choosing a runnable process. |

### L05 · Scheduling policy

| Video | Title | The one idea |
| --- | --- | --- |
| OS-05.1 | Taking turns with round robin | Round robin moves a task that exhausts its quantum to the tail of the ready queue. |
| OS-05.2 | Dropping a priority level | A multilevel feedback queue can demote a task that consumes its CPU allotment at its current priority. |
| OS-05.3 | Measuring interactive response time | For a terminal request, response time runs from input arrival until the first visible response. |
| OS-05.4 | Waiting behind two CPU-bound tasks | On one CPU, two full 5 ms quanta ahead of a newly runnable task add 10 ms to its wait. |

### L06 · Concurrency failures

| Video | Title | The one idea |
| --- | --- | --- |
| OS-06.1 | Interleaving threads on one CPU | Preemption can switch threads between the load and store of a shared counter increment. |
| OS-06.2 | Losing a counter update | Two increments that read the same old value can both store the same new value. |
| OS-06.3 | Drawing a critical section | A critical section must cover every step that relies on shared state staying unchanged during an update. |
| OS-06.4 | Claiming the last queue slot | Two producers can claim the last slot if both check capacity before either reserves it. |

### L07 · Mutual exclusion

| Video | Title | The one idea |
| --- | --- | --- |
| OS-07.1 | Claiming a lock with atomic exchange | Atomic exchange returns the lock bit’s previous value, so only the contender that changes zero to one acquires the lock. |
| OS-07.2 | Publishing updates on unlock | A spinlock’s release and acquire ordering makes the previous holder’s protected writes visible to the next holder. |
| OS-07.3 | Ordering nested locks | A caller holding one lock must respect the acquisition order of any locks its callee takes. |
| OS-07.4 | Counting spinlock retries | Counting exchanges that find an xv6 spinlock held measures how often contenders retry acquisition. |

### L08 · Blocking synchronization

| Video | Title | The one idea |
| --- | --- | --- |
| OS-08.1 | Testing the queue predicate | A bounded-queue consumer can remove an item only when the item count is positive under the queue lock. |
| OS-08.2 | Handing off the lock before sleep | xv6 acquires the process lock before dropping the condition lock so a concurrent wakeup cannot miss the transition to sleep. |
| OS-08.3 | Rechecking after wakeup | A woken consumer must recheck the queue because another consumer may have taken the available item. |
| OS-08.4 | Losing the only wakeup | If a producer signals after the consumer releases the queue lock but before it registers its wait, the wakeup is lost. |

### L09 · Deadlock

| Video | Title | The one idea |
| --- | --- | --- |
| OS-09.1 | Drawing a wait-for graph | For an exclusive lock, a wait-for edge points from the blocked thread to the thread holding that lock. |
| OS-09.2 | Detecting deadlock in a cycle | With blocking, exclusive locks and no timeout, a wait-for cycle identifies threads that cannot release the locks their neighbors need. |
| OS-09.3 | Preventing cycles with lock ranks | Acquiring nested locks in strictly increasing rank order makes a circular wait impossible. |
| OS-09.4 | Tracing a two-lock reversal | If one thread holds A and waits for B while B’s holder waits for A, neither acquisition can finish. |

### L10 · Address translation

| Video | Title | The one idea |
| --- | --- | --- |
| OS-10.1 | Mapping addresses per process | The same virtual address can name different physical pages because each xv6 process has its own user page table. |
| OS-10.2 | Walking an Sv39 page table | In an Sv39 walk, successive groups of virtual page number bits select entries until a leaf supplies the physical mapping. |
| OS-10.3 | Hitting in the TLB | A TLB hit supplies a cached translation without a page-table walk. |
| OS-10.4 | Translating a byte address | With 4 KiB pages, mapping virtual page 3 to physical frame 9 translates address `0x3456` to `0x9456`. |

### L11 · Physical memory

| Video | Title | The one idea |
| --- | --- | --- |
| OS-11.1 | Allocating from the free list | The xv6 page allocator satisfies a request by removing one physical page from its free list. |
| OS-11.2 | Finding waste inside a page | Internal fragmentation is the space left unused inside an allocation rounded up to whole pages. |
| OS-11.3 | Releasing the last reference | A reference-counted page becomes eligible for reuse only when its last reference is released. |
| OS-11.4 | Sizing a two-page allocation | A 4,097-byte allocation rounded to 4 KiB pages leaves 4,095 bytes unused in its second page. |

### L12 · Demand paging

| Video | Title | The one idea |
| --- | --- | --- |
| OS-12.1 | Classifying a page fault | The kernel checks whether the process’s address-space rules permit the attempted access at the faulting address. |
| OS-12.2 | Deferring heap allocation | Lazy allocation reserves a heap address range and postpones allocating each physical page until first access. |
| OS-12.3 | Zeroing a newly mapped page | Clearing a recycled frame before mapping it into a new user heap prevents disclosure of its previous contents. |
| OS-12.4 | Counting first touches in xv6 | Two writes to the same untouched lazy heap page allocate one data frame on the first write. |

### L13 · Sharing pages

| Video | Title | The one idea |
| --- | --- | --- |
| OS-13.1 | Sharing private pages after fork | Copy-on-write fork lets parent and child share a formerly writable frame by making both mappings read-only. |
| OS-13.2 | Writing through a shared mapping | Processes with shared mappings of the same frame can observe each other’s writes to its contents. |
| OS-13.3 | Handling a copy-on-write fault | On a write to a copy-on-write page shared with another process, the kernel gives the writer a writable private copy. |
| OS-13.4 | Skipping the last owner’s copy | After the child exits, a parent with the only reference to a copy-on-write frame can regain write permission without copying it. |

### L14 · Replacement

| Video | Title | The one idea |
| --- | --- | --- |
| OS-14.1 | Finding the working set | A process’s working set consists of the distinct pages it referenced during a chosen recent window. |
| OS-14.2 | Giving pages a second chance | Clock clears each set reference bit it encounters and evicts the first page it finds with a clear bit. |
| OS-14.3 | Recognizing thrashing | When active working sets exceed available frames, repeated eviction of pages needed again soon can make paging dominate execution. |
| OS-14.4 | Moving the clock hand | Starting at A with A’s reference bit set and B’s clear, clock clears A’s bit and evicts its successor B. |

### L15 · Device I/O

| Video | Title | The one idea |
| --- | --- | --- |
| OS-15.1 | Queuing disk requests | A disk request queue lets the driver track submitted operations until the device reports which requests have finished. |
| OS-15.2 | Waking the waiting disk caller | On disk completion, the xv6 interrupt handler wakes the process waiting on the completed buffer. |
| OS-15.3 | Keeping an I/O buffer alive | A buffer submitted for direct memory access must remain valid until the device finishes accessing it. |
| OS-15.4 | Recycling a read buffer too early | If a driver recycles a disk-read buffer before completion, the device can overwrite the new owner’s data. |

### L16 · Files and directories

| Video | Title | The one idea |
| --- | --- | --- |
| OS-16.1 | Locating file data through an inode | An xv6 inode records the file size and the block addresses needed to locate its contents. |
| OS-16.2 | Looking up a directory entry | An xv6 directory entry maps one name in its directory to an inode number. |
| OS-16.3 | Giving one inode two names | A hard link adds a directory entry for an existing inode, so writes through either name change the same file. |
| OS-16.4 | Reading after the last unlink | An open file descriptor keeps a file accessible after its last directory entry is removed. |

### L17 · File-system layout

| Video | Title | The one idea |
| --- | --- | --- |
| OS-17.1 | Reserving a disk block | The xv6 block allocator claims a free disk block by setting its bit in the allocation bitmap. |
| OS-17.2 | Sharing one cached block | xv6 keeps one cached buffer per disk block so all callers lock the same copy when accessing that block. |
| OS-17.3 | Following an indirect pointer | An indirect block holds data-block addresses, extending the file beyond the reach of its inode’s direct pointers. |
| OS-17.4 | Locating the thirteenth data block | After twelve direct pointers, xv6 finds the address of a file’s thirteenth data block at index zero in its indirect block. |

### L18 · Crash consistency

| Video | Title | The one idea |
| --- | --- | --- |
| OS-18.1 | Ordering a pointer after its block | Making a new data block durable before publishing its pointer prevents a crash from exposing uninitialized contents through that pointer. |
| OS-18.2 | Committing the xv6 log | xv6 writes every modified block image to the log before persisting the header that commits the transaction. |
| OS-18.3 | Replaying a block twice | Replaying an xv6 log entry twice leaves the same contents in the destination block as replaying it once. |
| OS-18.4 | Recovering a two-file update | If two files change in one committed transaction, xv6 replay restores both updates even if installation stopped halfway. |

### L19 · Isolation and accounting

| Video | Title | The one idea |
| --- | --- | --- |
| OS-19.1 | Enforcing a descriptor’s access mode | xv6 rejects a write through a read-only file descriptor even when the underlying file has other writers. |
| OS-19.2 | Limiting a process’s address space | On Linux, a process’s address-space limit caps the virtual memory it can reserve. |
| OS-19.3 | Charging CPU time | Process CPU time accumulates while its threads execute in user or kernel mode and excludes time spent asleep. |
| OS-19.4 | Counting a shared resident page | A page resident in two processes’ address spaces counts toward both resident set sizes even though it occupies one physical frame. |

### L20 · Kernel change review

| Video | Title | The one idea |
| --- | --- | --- |
| OS-20.1 | Checking an allocator invariant | A check at free-list insertion can catch a double free by testing whether the page is already on the list. |
| OS-20.2 | Stressing competing queue operations | Running multiple producers and consumers against a one-slot queue repeatedly exercises the empty and full transitions that trigger waits. |
| OS-20.3 | Choosing where to interrupt a commit | Crashing xv6 just before its commit header reaches disk tests whether recovery preserves the last committed state. |
| OS-20.4 | Checking recovered link counts | If two recovered names are the only links to one regular file, its inode must report a link count of two. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Boot xv6-riscv in QEMU. Add a read-only system call that returns a process statistic and trace its arguments and return path with GDB.
- Implement a bounded producer–consumer queue with pthreads and condition variables. Stress empty/full transitions and inspect waits with a trace.
- Add lazy page allocation to xv6. Test first touch, invalid addresses, and process exit while accounting for allocated and released pages.
- Trace a two-file update in the xv6 log. Use a disposable disk image and controlled restarts to compare recovered directory entries and inode counts.

## Readings

- Remzi H. Arpaci-Dusseau and Andrea C. Arpaci-Dusseau. *Operating Systems: Three Easy Pieces*, version 1.10. [Free chapters](https://pages.cs.wisc.edu/~remzi/OSTEP/).
- Abraham Silberschatz, Peter Baer Galvin, and Greg Gagne. *Operating System Concepts*, 10th edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
