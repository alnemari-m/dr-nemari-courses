# Computer Systems

For programmers moving from source code to the machine that executes it, this course traces a C program through compilation, linking, loading, and execution on Linux. You will read compiler output, account for the layout of an object or process, and use measurements to explain unexpected behavior or poor locality.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Systems and compilers · Course code: CSYS

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

Basic C, including pointers, arrays, structures, and functions. The course introduces the assembly language and Linux tools used in the labs.

## Learning outcomes

- Predict the result of conversions among integer and floating-point representations.
- Recover arguments, branches, and stack frames from x86-64 assembly.
- Explain how a symbol reference becomes a runtime address.
- Trace a process’s interactions with the kernel through system calls.
- Measure a program’s working set and improve its cache locality.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read CSYS-LL.V (lecture, video).

### L01 · From C to a process

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-01.1 | What the compiler sees | After preprocessing, a C source file and the headers it includes form one translation unit. |
| CSYS-01.2 | An object with an unresolved call | A relocatable object file can contain a call whose target the linker still needs to resolve. |
| CSYS-01.3 | A process’s address space | The addresses a running C program uses belong to its process’s virtual address space. |
| CSYS-01.4 | Locate a global in memory | The address GDB prints for a global variable identifies the mapping that contains it in `/proc/PID/maps`. |

### L02 · Bytes and words

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-02.1 | Read a byte in hexadecimal | Two hexadecimal digits represent an eight-bit byte because each digit encodes four bits. |
| CSYS-02.2 | Which byte comes first | Little-endian storage places the least significant byte of a word at its lowest address. |
| CSYS-02.3 | Check an address for alignment | An address satisfies a type’s alignment requirement when it is a multiple of the required alignment in bytes. |
| CSYS-02.4 | Decode a GDB byte dump | On x86-64, the bytes `78 56 34 12` at increasing addresses represent the 32-bit integer `0x12345678`. |

### L03 · Integer representations

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-03.1 | The weight of the sign bit | In an eight-bit two’s complement integer, the high bit contributes −128 to the value. |
| CSYS-03.2 | When a short becomes an int | An `unsigned short` promotes to `int` when `int` can represent its full range. |
| CSYS-03.3 | Comparing signed and unsigned operands | Comparing an `int` with an `unsigned int` converts the `int` operand to `unsigned int`. |
| CSYS-03.4 | Why minus one compares greater | The C expression `-1 < 1u` is false because converting −1 to `unsigned int` yields `UINT_MAX`. |

### L04 · Floating-point arithmetic

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-04.1 | Decode a normal binary32 value | A normal binary32 value has a sign bit, an exponent biased by 127, and a significand with an implicit leading one. |
| CSYS-04.2 | Round a midpoint to even | At an exact midpoint, rounding to nearest with ties to even selects the significand whose low bit is zero. |
| CSYS-04.3 | Distinguish infinity from NaN | With all binary32 exponent bits set, a zero fraction encodes infinity and a nonzero fraction encodes NaN. |
| CSYS-04.4 | When adding one changes nothing | In binary32 with ties to even, 16,777,216 plus one rounds back to 16,777,216. |

### L05 · Reading x86-64

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-05.1 | Writing a narrower register | Writing `eax` clears the upper 32 bits of `rax`. |
| CSYS-05.2 | Read an addressing mode | An x86-64 memory operand can add a displacement and a scaled index to a base address. |
| CSYS-05.3 | How a comparison sets flags | The `cmp` instruction sets condition codes from a subtraction while preserving both operands. |
| CSYS-05.4 | Compute an array element’s address | With base `0x1000`, index 3, scale 4, and displacement 8, the effective address is `0x1014`. |

### L06 · Control flow in assembly

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-06.1 | Read a signed conditional jump | After `cmp`, the signed less-than jump `jl` takes its branch when the sign and overflow flags differ. |
| CSYS-06.2 | Trace a loop’s backward branch | A compiler can translate a C `do … while` loop into a loop body followed by a conditional backward branch. |
| CSYS-06.3 | Index a switch jump table | A jump table uses the switch index to select a branch destination. |
| CSYS-06.4 | Check a jump table’s bounds | For cases 0 through 3, a single unsigned test for values above 3 sends negative `int` inputs to the default branch. |

### L07 · Procedure calls

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-07.1 | Locate six integer arguments | For six `int` parameters, System V AMD64 passes their values in `edi`, `esi`, `edx`, `ecx`, `r8d`, and `r9d`, in order. |
| CSYS-07.2 | Read a stack frame | A function can reserve space for local storage in its stack frame by subtracting from the stack pointer. |
| CSYS-07.3 | Preserve the caller’s registers | A System V AMD64 callee that uses `rbx` as scratch space must restore its incoming value before returning. |
| CSYS-07.4 | Find the return address in GDB | Immediately after an x86-64 near `call`, the eight bytes at `rsp` hold the address of the next instruction in the caller. |

### L08 · Objects in memory

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-08.1 | Why structure fields have gaps | A C compiler can insert padding between structure members to meet the next member’s alignment requirement. |
| CSYS-08.2 | Measure an array’s stride | Adjacent array elements are separated by the element type’s size, including any trailing padding. |
| CSYS-08.3 | Count elements with pointer subtraction | Subtracting pointers to elements of the same array gives their distance in elements when the result fits in `ptrdiff_t`. |
| CSYS-08.4 | Place an int after a char | Under System V AMD64, a structure containing a `char` followed by an `int` has three padding bytes between them. |

### L09 · Compilation units

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-09.1 | Follow a macro through preprocessing | GCC’s `-E` output shows the tokens substituted for a macro before the compiler parses the C expression. |
| CSYS-09.2 | Read the compiler’s assembly output | GCC’s `-S` output shows the target instructions the compiler selected for a C function. |
| CSYS-09.3 | Rebuild one translation unit | After editing one C file, you can relink its new object file with the existing objects from unaffected translation units. |
| CSYS-09.4 | Find multiplication in optimized assembly | At `-O2`, GCC can compile integer multiplication by five into one x86-64 `lea` instruction that computes `x + 4*x`. |

### L10 · Static linking

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-10.1 | Match a reference to a definition | The static linker can resolve an external function reference in one object file using a definition from another. |
| CSYS-10.2 | Read a relocation entry | A relocation entry tells the linker which calculation to apply at a particular offset in an object file. |
| CSYS-10.3 | Extract a static archive member | When a linker searches a static archive, an unresolved reference can pull in the entire member that defines the symbol. |
| CSYS-10.4 | Follow one symbol with nm | A function marked `U` in the caller’s object can appear as `T` in the executable once the linker finds its definition. |

### L11 · Loading programs

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-11.1 | Read a loadable ELF segment | A `PT_LOAD` program header describes a segment the loader maps into the process with the specified permissions. |
| CSYS-11.2 | Account for the load bias | In a position-independent executable, a segment’s runtime address equals its ELF virtual address plus the load bias. |
| CSYS-11.3 | Bind a shared library function | The dynamic linker resolves an imported function name to the address of its definition in a loaded object. |
| CSYS-11.4 | Trace the first library call | With lazy binding enabled, the first call through a procedure linkage table entry can trigger resolution of the imported function. |

### L12 · Exceptional control flow

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-12.1 | Pinpoint a synchronous exception | An x86 integer division instruction with a zero divisor raises a synchronous exception at that instruction. |
| CSYS-12.2 | Enter the kernel with syscall | On x86-64 Linux, `syscall` transfers control to the kernel entry point with the system call number in `rax`. |
| CSYS-12.3 | Deliver a signal to a handler | When Linux delivers a caught signal, the receiving thread runs the handler registered for that signal. |
| CSYS-12.4 | Explain a pipeline’s SIGPIPE | Writing one byte to a pipe whose read ends are all closed generates `SIGPIPE` for the writing thread. |

### L13 · Processes

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-13.1 | Distinguish the two fork returns | A successful `fork` returns zero in the child and the child’s process ID in the parent. |
| CSYS-13.2 | Replace a process image | A successful `exec` replaces the calling process’s program image while preserving its process ID. |
| CSYS-13.3 | Trace an inherited descriptor | After `fork`, an inherited file descriptor refers to the same open file description in both processes. |
| CSYS-13.4 | Decode a pipeline child’s exit status | When `WIFEXITED(status)` is true after `waitpid` reports a child’s termination, `WEXITSTATUS(status)` gives the child’s exit code. |

### L14 · Unix I/O

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-14.1 | Where the file offset lives | Duplicated descriptors for a regular file share an offset because the offset belongs to the open file description. |
| CSYS-14.2 | Continue after a short transfer | After a positive short read or write, a loop resumes at the first untransferred byte if more data is required. |
| CSYS-14.3 | Redirect standard output into a pipe | In a pipeline child, `dup2` can make standard output refer to the pipe’s write end. |
| CSYS-14.4 | Diagnose a missing end-of-file | An empty pipe reports end-of-file to its reader only after every descriptor for the write end has been closed. |

### L15 · Virtual memory

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-15.1 | Translate a page address | Translating a virtual page to a physical frame preserves the byte offset within the page. |
| CSYS-15.2 | Fault on first access | The first access to a valid demand-paged mapping can fault so the kernel can supply the missing page. |
| CSYS-15.3 | Defer copying until a write | Copy on write lets private mappings share a physical page until a write requires a separate copy. |
| CSYS-15.4 | Change a heap array after fork | After `fork`, changing a private heap array element in the child leaves the parent’s value for that element intact. |

### L16 · Dynamic allocation

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-16.1 | Find the next heap block | In an implicit free list, a block’s header records the size used to locate the next block. |
| CSYS-16.2 | Split a free block | An allocator can split an oversized free block when the remainder is large enough to form another free block. |
| CSYS-16.3 | Coalesce neighboring free blocks | Coalescing combines adjacent free blocks into one block that can serve a larger request. |
| CSYS-16.4 | Explain a fragmented heap | Two separated 64-byte free blocks cannot supply a single contiguous 96-byte allocation. |

### L17 · The memory hierarchy

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-17.1 | What a cache line holds | A cache line holds an aligned block of consecutive bytes fetched together on a line fill. |
| CSYS-17.2 | Compute the cache set | In a cache with modulo indexing, the line number modulo the number of sets selects the set. |
| CSYS-17.3 | When stores reach the next level | Write-through forwards each store to the next level, while write-back can defer that transfer until the modified line is evicted. |
| CSYS-17.4 | Trace two conflicting lines | Alternating reads of two distinct lines mapping to the same direct-mapped cache set repeatedly evict each other. |

### L18 · Locality in programs

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-18.1 | Identify a compulsory miss | In a cold cache without prefetching, the first access to each distinct line incurs a compulsory miss. |
| CSYS-18.2 | Interchange the transpose loops | Interchanging the loops in a naive row-major matrix transpose switches which matrix the inner loop traverses contiguously. |
| CSYS-18.3 | Transpose one tile at a time | Blocking a matrix transpose shortens the interval between updates to the same destination cache line. |
| CSYS-18.4 | Trace a capacity miss | Scanning nine lines cyclically in an eight-line fully associative LRU cache incurs a capacity miss on every access after warmup. |

### L19 · Performance measurement

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-19.1 | Time a transpose with a monotonic clock | Subtracting two readings of Linux’s monotonic clock measures elapsed time across a benchmark even if the wall clock is reset. |
| CSYS-19.2 | Interpret a hardware counter | A hardware counter measures occurrences of a particular processor event, such as retired instructions, during the counting interval. |
| CSYS-19.3 | Reproduce a timing baseline | Repeating the same binary on the same matrix input under fixed conditions reveals the baseline’s run-to-run timing variation. |
| CSYS-19.4 | Normalize misses by work done | If transposing five million elements incurs 250,000 measured cache misses, the rate is 0.05 misses per element. |

### L20 · Explaining a slow program

| Video | Title | The one idea |
| --- | --- | --- |
| CSYS-20.1 | Match a matrix access to assembly | With debug line information, `objdump -dS` can show the machine instructions associated with a matrix access in the C source. |
| CSYS-20.2 | Locate the live heap bytes | Grouping live bytes by allocation site shows how much heap space the matrix allocation occupies at the measured peak. |
| CSYS-20.3 | Locate misses in the transpose | Cachegrind attributes simulated misses to source lines, revealing how many write misses come from the strided store in a naive transpose. |
| CSYS-20.4 | Test a matrix layout change | When only matrix layout changes, fewer misses per element alongside lower elapsed time support a locality explanation for the speedup. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Compile short C routines with GCC at two optimization levels. Use objdump and GDB to annotate register arguments, branches, and return values.
- Build a program from two object files and a static library. Use readelf and nm to follow one symbol from an unresolved reference to the linked executable.
- Implement a two-process pipeline in C. Use strace to account for descriptor ownership, close calls, short reads, and child exit status.
- Benchmark naive and blocked matrix transposition. Compare timing with Valgrind Cachegrind miss counts across several sizes and explain a crossover.

## Readings

- Randal E. Bryant and David R. O’Hallaron. *Computer Systems: A Programmer’s Perspective*, 3rd edition.
- Remzi H. Arpaci-Dusseau and Andrea C. Arpaci-Dusseau. *Operating Systems: Three Easy Pieces*, version 1.10. [Free chapters](https://pages.cs.wisc.edu/~remzi/OSTEP/).

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
