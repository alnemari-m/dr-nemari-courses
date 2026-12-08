# Computer Systems

For programmers moving from source code to the machine that executes it, this course traces a C program through compilation, linking, loading, and execution on Linux. You will read compiler output, account for the layout of an object or process, and use measurements to explain unexpected behavior or poor locality.

20 lectures × 90 minutes · 30 hours · English · Track: Systems and compilers

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

Basic C, including pointers, arrays, structures, and functions. The course introduces the assembly language and Linux tools used in the labs.

## Learning outcomes

- Predict the result of conversions among integer and floating-point representations.
- Recover arguments, branches, and stack frames from x86-64 assembly.
- Explain how a symbol reference becomes a runtime address.
- Trace a process’s interactions with the kernel through system calls.
- Measure a program’s working set and improve its cache locality.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | From C to a process | Translation units · Object files · Process address space |
| 2 | Bytes and words | Hexadecimal notation · Endianness · Alignment |
| 3 | Integer representations | Two’s complement · Promotions · Signed and unsigned comparisons |
| 4 | Floating-point arithmetic | IEEE 754 fields · Rounding to nearest · Exceptional values |
| 5 | Reading x86-64 | Register widths · Addressing modes · Condition codes |
| 6 | Control flow in assembly | Conditional jumps · Loop lowering · Jump tables |
| 7 | Procedure calls | System V calling convention · Stack frames · Saved registers |
| 8 | Objects in memory | Structure padding · Array strides · Pointer arithmetic |
| 9 | Compilation units | Preprocessing · Assembly output · Separate compilation |
| 10 | Static linking | Symbol resolution · Relocations · Archive extraction |
| 11 | Loading programs | ELF segments · Virtual addresses · Shared library binding |
| 12 | Exceptional control flow | Synchronous exceptions · System-call transition · Signals |
| 13 | Processes | Fork and exec · Wait status · Inherited descriptors |
| 14 | Unix I/O | Open file descriptions · Short reads and writes · Pipes and redirection |
| 15 | Virtual memory | Pages and mappings · Page faults · Copy on write |
| 16 | Dynamic allocation | Block headers · Splitting and coalescing · Fragmentation |
| 17 | The memory hierarchy | Cache lines · Set indexing · Write policies |
| 18 | Locality in programs | Loop interchange · Blocking · Compulsory and capacity misses |
| 19 | Performance measurement | Monotonic clocks · Hardware counters · Reproducible baselines |
| 20 | Explaining a slow program | Source-to-assembly mapping · Heap and cache profiles · Evidence for a layout change |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Compile short C routines with GCC at two optimization levels. Use objdump and GDB to annotate register arguments, branches, and return values.
- Build a program from two object files and a static library. Use readelf and nm to follow one symbol from an unresolved reference to the linked executable.
- Implement a two-process pipeline in C. Use strace to account for descriptor ownership, close calls, short reads, and child exit status.
- Benchmark naive and blocked matrix transposition. Compare timing with Valgrind Cachegrind miss counts across several sizes and explain a crossover.

## Readings

- Randal E. Bryant and David R. O’Hallaron. *Computer Systems: A Programmer’s Perspective*, 3rd edition.
- Remzi H. Arpaci-Dusseau and Andrea C. Arpaci-Dusseau. *Operating Systems: Three Easy Pieces*, version 1.10. [Free chapters](https://pages.cs.wisc.edu/~remzi/OSTEP/).

---

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
