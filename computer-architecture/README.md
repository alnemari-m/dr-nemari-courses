# Computer Architecture

For students familiar with clocked datapaths, this course follows a RISC-V instruction from its encoding through execution, memory access, and retirement. You will design a small processor, explain how a pipeline preserves the instruction-set contract, and estimate the cost of a program from its instruction and memory traces.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Digital design and hardware · Course code: CA

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Digital System Design](../digital-system-design/) provides RTL, datapaths, and control design. Be able to trace a short loop in a high-level language.

## Learning outcomes

- Encode and trace integer instructions in RV32I.
- Derive datapath control signals from instruction semantics.
- Resolve pipeline hazards while preserving sequential program behavior.
- Calculate cache miss rates and average memory access time.
- Attribute execution time to instruction count, clock period, and stalls.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read CA-LL.V (lecture, video).

### L01 · Measuring execution

| Video | Title | The one idea |
| --- | --- | --- |
| CA-01.1 | Computing CPU time | CPU time equals executed instruction count times average cycles per instruction times clock period. |
| CA-01.2 | Weighting cycles per instruction | Each instruction class contributes its CPI weighted by its share of the executed instructions. |
| CA-01.3 | Bounding speedup with Amdahl’s law | If one quarter of the original runtime stays fixed, even eliminating all remaining work gives at most a fourfold speedup. |
| CA-01.4 | Timing a faster array loop | Halving the time of an array loop that accounts for six of ten seconds cuts total time to seven seconds. |

### L02 · The instruction-set contract

| Video | Title | The one idea |
| --- | --- | --- |
| CA-02.1 | Tracing architectural state | An RV32I instruction’s effect can be traced through the program counter, integer registers, and memory visible to software. |
| CA-02.2 | Moving data between registers and memory | In RV32I, loads bring values from memory into registers and stores copy register values to memory. |
| CA-02.3 | Advancing the program counter | An RV32I instruction that completes normally and falls through advances the PC by four bytes. |
| CA-02.4 | Loading into the zero register | A load into `x0` still accesses memory and can raise an exception even though the register discards the result. |

### L03 · Integer instructions

| Video | Title | The one idea |
| --- | --- | --- |
| CA-03.1 | Reading register fields | In an RV32I register-register addition, `rs1` and `rs2` name the operands and `rd` names the destination. |
| CA-03.2 | Encoding an immediate operand | The 12-bit immediate in `addi` represents an integer from −2048 through 2047 in two’s complement. |
| CA-03.3 | Comparing signed integers | The `slt` instruction writes one when its first operand is smaller in signed order and zero otherwise. |
| CA-03.4 | Comparing the same bits twice | Comparing `0xffffffff` with zero gives one under `slt` and zero under `sltu` because the instructions interpret the operands differently. |

### L04 · Control flow

| Video | Title | The one idea |
| --- | --- | --- |
| CA-04.1 | Finding a branch target | A taken RV32I branch adds its signed byte displacement to the address of the branch instruction. |
| CA-04.2 | Linking a jump to its return | An RV32I `jal ra, target` saves the address following the jump in `ra` as the return address. |
| CA-04.3 | Returning through a register | The return instruction `jalr x0, 0(ra)` jumps to the saved return address with its low bit cleared. |
| CA-04.4 | Closing an array loop | After processing an element and advancing the pointer, `bne` repeats the loop if the pointer differs from the end address. |

### L05 · Procedures

| Video | Title | The one idea |
| --- | --- | --- |
| CA-05.1 | Passing an array to a procedure | Under the standard RV32I calling convention, a routine taking an array pointer and word count receives them in `a0` and `a1`. |
| CA-05.2 | Reserving a stack frame | Subtracting the frame size from `sp` reserves a separate stack frame for each active call. |
| CA-05.3 | Preserving registers across calls | The callee must preserve callee-saved registers, while the caller protects any caller-saved values it still needs. |
| CA-05.4 | Tracing a nested call | A procedure that calls a helper with `jal ra, helper` must preserve its own return address before the jump overwrites `ra`. |

### L06 · Representing instructions

| Video | Title | The one idea |
| --- | --- | --- |
| CA-06.1 | Locating fields across instruction formats | RV32I keeps each register field in the same bit positions across the instruction formats that use it. |
| CA-06.2 | Sign-extending a load offset | The decoder forms a 32-bit load offset by copying instruction bit 31 into all bits above the 12-bit immediate. |
| CA-06.3 | Building an ALU decode table | For RV32I register-register arithmetic, the opcode and function fields together select the ALU operation. |
| CA-06.4 | Decoding a forward branch | Reassembling the B-format displacement in `0x00208463`, including its implicit low zero bit, gives a target eight bytes beyond the branch. |

### L07 · Arithmetic hardware

| Video | Title | The one idea |
| --- | --- | --- |
| CA-07.1 | Subtracting with an adder | Inverting the second operand and setting the carry input to one turns binary addition into subtraction. |
| CA-07.2 | Shifting a signed value right | An arithmetic right shift fills the vacated high bits with copies of the original sign bit. |
| CA-07.3 | Deriving signed less-than from subtraction | For signed subtraction, the exclusive OR of the result sign and the overflow flag tells whether the first operand is smaller. |
| CA-07.4 | Spotting overflow in a comparison | Subtracting one from `0x80000000` yields `0x7fffffff` in 32 bits, so the result sign alone gives the wrong signed comparison. |

### L08 · The single-cycle datapath

| Video | Title | The one idea |
| --- | --- | --- |
| CA-08.1 | Fetching the instruction word | The PC supplies the byte address at which instruction memory reads the current RV32I instruction. |
| CA-08.2 | Selecting the second ALU operand | A multiplexer supplies either the second register value or the decoded immediate to the ALU. |
| CA-08.3 | Selecting the writeback value | The writeback multiplexer routes the selected result, such as ALU output or load data, to the register file’s write port. |
| CA-08.4 | Following an array store | For `sw x5, 8(x6)`, the offset feeds the address calculation while `x5` supplies the word written to memory. |

### L09 · Single-cycle control

| Video | Title | The one idea |
| --- | --- | --- |
| CA-09.1 | Decoding the register write enable | The main decoder enables register writes for loads and disables them for stores. |
| CA-09.2 | Choosing the next PC | For `beq`, the control circuit selects the branch target when the two source register values match. |
| CA-09.3 | Finding the minimum clock period | The slowest required path between clocked elements sets the minimum safe period for every instruction in a single-cycle processor. |
| CA-09.4 | Timing the load path | If the full load path needs eight nanoseconds including register timing, a six-nanosecond clock can capture incorrect load data. |

### L10 · Multicycle execution

| Video | Title | The one idea |
| --- | --- | --- |
| CA-10.1 | Sharing one memory port | Scheduling instruction fetch and data access in different cycles lets them use the same memory port. |
| CA-10.2 | Holding an intermediate result | An intermediate register keeps a computed address available after the ALU moves on to another operation. |
| CA-10.3 | Sequencing the control states | After decode, the controller uses the opcode to choose the next state in the instruction’s execution. |
| CA-10.4 | Counting cycles for a load | A five-state load takes one cycle each for instruction fetch, decode, address calculation, memory read, and register writeback. |

### L11 · A five-stage pipeline

| Video | Title | The one idea |
| --- | --- | --- |
| CA-11.1 | Dividing execution into stages | Splitting fetch, decode, execute, memory access, and writeback into stages lets different instructions occupy those stages simultaneously. |
| CA-11.2 | Keeping control with its instruction | Pipeline registers carry each instruction’s control bits alongside its data so later stages act on the correct instruction. |
| CA-11.3 | Measuring steady-state throughput | Once full, a stall-free single-issue pipeline can retire one instruction per cycle. |
| CA-11.4 | Counting fill and drain cycles | Ten instructions take fourteen cycles from first fetch to last writeback in an initially empty five-stage pipeline without stalls or flushes. |

### L12 · Data hazards

| Video | Title | The one idea |
| --- | --- | --- |
| CA-12.1 | Finding a read-after-write dependency | A consumer of a register result needs the value from the latest preceding writer to that register in program order. |
| CA-12.2 | Bypassing the register file | A bypass path delivers a producer’s result directly to a dependent ALU input before register writeback. |
| CA-12.3 | Interlocking a load and its consumer | When load data arrives at the end of memory access, an immediately dependent execute stage must wait even with forwarding. |
| CA-12.4 | Scheduling around a load-use stall | In Ripes with five stages and forwarding, placing an independent instruction between a load and its dependent add avoids the stall. |

### L13 · Control hazards

| Video | Title | The one idea |
| --- | --- | --- |
| CA-13.1 | Resolving a conditional branch | Until the branch stage chooses between the target and fall-through addresses, fetching along either path is speculative. |
| CA-13.2 | Flushing wrong-path instructions | Flushing invalidates younger wrong-path instructions before they can change architectural state. |
| CA-13.3 | Measuring the misprediction penalty | The extra cycles needed to complete the same instruction sequence after a wrong prediction measure the misprediction penalty. |
| CA-13.4 | Counting lost cycles in Ripes | A five-stage pipeline that redirects fetch after the branch’s execute cycle loses two issue slots when both younger instructions are flushed. |

### L14 · Exceptions and interrupts

| Video | Title | The one idea |
| --- | --- | --- |
| CA-14.1 | Defining a precise trap boundary | At a precise interrupt boundary, architectural state reflects all instructions before the boundary and none after it. |
| CA-14.2 | Identifying the trap cause | On machine-mode trap entry, the interrupt bit in `mcause` tells the handler whether an interrupt or a synchronous exception occurred. |
| CA-14.3 | Returning from a machine trap | The `mret` instruction resumes execution at the address held in `mepc`. |
| CA-14.4 | Resuming after an environment call | To continue past a handled RV32I `ecall`, a machine-mode handler advances `mepc` by four bytes before returning. |

### L15 · Memory locality

| Video | Title | The one idea |
| --- | --- | --- |
| CA-15.1 | Recognizing temporal reuse | Repeated loads from the same address close together in a trace exhibit temporal locality. |
| CA-15.2 | Finding spatial reuse within a block | Consecutive array elements in the same cache block can share the data fetched by a single miss. |
| CA-15.3 | Measuring a loop’s working set | The distinct blocks touched within a chosen window of a memory trace form its working set at block granularity. |
| CA-15.4 | Reordering a matrix traversal | Traversing a row-major matrix one row at a time accesses adjacent elements on successive inner-loop iterations. |

### L16 · Cache organization

| Video | Title | The one idea |
| --- | --- | --- |
| CA-16.1 | Looking up a cache block | The address index selects a set, where a matching tag in a valid line identifies a hit. |
| CA-16.2 | Placing blocks in a set | A block can occupy any way of the set selected by its index. |
| CA-16.3 | Choosing a line to evict | On a miss in a full set, least-recently-used replacement evicts the line whose last access was earliest. |
| CA-16.4 | Tracing a two-way conflict | Cycling through three distinct blocks in one initially empty two-way set misses on every access under least-recently-used replacement. |

### L17 · Memory traffic

| Video | Title | The one idea |
| --- | --- | --- |
| CA-17.1 | Following writes to the next level | On a store hit, write-through forwards the write, while write-back marks the line dirty for later transfer. |
| CA-17.2 | Allocating on a store miss | Write allocation brings the missed block into the cache so subsequent stores can hit there. |
| CA-17.3 | Computing average memory access time | Average access time equals hit time plus miss rate times the additional miss penalty. |
| CA-17.4 | Timing an array access trace | At two cycles per lookup plus 30 per miss, ten misses in 100 array accesses give an average of five cycles. |

### L18 · Virtual addresses

| Video | Title | The one idea |
| --- | --- | --- |
| CA-18.1 | Keeping the page offset | Translation preserves the low twelve address bits for a four-kibibyte page because they select a byte within that page. |
| CA-18.2 | Walking a page table | A page-table walk uses the virtual page number to locate the leaf entry that names the physical page. |
| CA-18.3 | Handling a TLB miss | A TLB miss can be resolved by refilling the translation from a valid page-table mapping that permits the access. |
| CA-18.4 | Translating an array address | With four-kibibyte pages, mapping virtual page `0x12` to physical page `0x35` translates array address `0x12abc` to `0x35abc`. |

### L19 · Devices and I/O

| Video | Title | The one idea |
| --- | --- | --- |
| CA-19.1 | Addressing a device register | A load or store at a device register’s assigned address accesses that register through the memory interface. |
| CA-19.2 | Polling a ready bit | A polling loop reads a device’s status register repeatedly until the ready bit signals that service can proceed. |
| CA-19.3 | Receiving a device interrupt | A device can request service with an interrupt while the processor is executing unrelated instructions. |
| CA-19.4 | Filling a buffer with DMA | Once configured, a DMA engine transfers samples from a device into an array without a CPU instruction for each sample. |

### L20 · Processor evaluation

| Video | Title | The one idea |
| --- | --- | --- |
| CA-20.1 | Counting instructions in a trace | A retirement trace counts each execution of a loop instruction toward the program’s dynamic instruction count. |
| CA-20.2 | Attributing stall cycles | When two hazards block the same pipeline cycle, counting that cycle once prevents double counting in the runtime estimate. |
| CA-20.3 | Relating throughput to clock rate | Multiplying retired instructions per cycle by cycles per second gives the processor’s instruction throughput for that workload. |
| CA-20.4 | Comparing two array-loop runs | For the same array loop, 2 GHz at one instruction per cycle beats 3 GHz at half an instruction per cycle. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Assemble an RV32I array routine in Ripes. Trace a nested call and account for every saved register and stack access.
- Implement the integer register file, decoder, and single-cycle ALU path for a documented RV32I subset in Verilog. Compare register traces with Ripes.
- Run dependent instruction sequences on pipeline configurations in Ripes. Predict stall and flush cycles before recording the stage diagram.
- Write a cache trace simulator in Python. Compare loop orders and block sizes under a fixed total cache capacity and explain each change in misses.

## Readings

- David A. Patterson and John L. Hennessy. *Computer Organization and Design RISC-V Edition: The Hardware/Software Interface*, 2nd edition.
- Sarah L. Harris and David Harris. *Digital Design and Computer Architecture*, RISC-V edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
