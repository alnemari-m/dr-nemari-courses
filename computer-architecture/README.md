# Computer Architecture

▶ **Lectures on YouTube:** [Computer Architecture playlist](https://www.youtube.com/playlist?list=PLV5sOn3PSWuE)

For students familiar with clocked datapaths, this course follows a RISC-V instruction from its encoding through execution, memory access, and retirement. You will design a small processor, explain how a pipeline preserves the instruction-set contract, and estimate the cost of a program from its instruction and memory traces.

20 lectures × 90 minutes · 30 hours · English · Track: Digital design and hardware

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Digital System Design](../digital-system-design/) provides RTL, datapaths, and control design. Be able to trace a short loop in a high-level language.

## Learning outcomes

- Encode and trace integer instructions in RV32I.
- Derive datapath control signals from instruction semantics.
- Resolve pipeline hazards while preserving sequential program behavior.
- Calculate cache miss rates and average memory access time.
- Attribute execution time to instruction count, clock period, and stalls.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Measuring execution | CPU time equation · Cycles per instruction · Amdahl’s law |
| 2 | The instruction-set contract | Architectural state · Load/store discipline · Program counter semantics |
| 3 | Integer instructions | Register fields · Immediate encoding · Signed comparisons |
| 4 | Control flow | PC-relative branches · Jump and link · Loop translation |
| 5 | Procedures | Calling convention · Stack frames · Caller- and callee-saved registers |
| 6 | Representing instructions | RV32I formats · Sign extension · Decode tables |
| 7 | Arithmetic hardware | Adder/subtractor design · Shifts · Arithmetic flags and comparisons |
| 8 | The single-cycle datapath | Instruction fetch · ALU operand selection · Writeback sources |
| 9 | Single-cycle control | Opcode decoding · Branch decisions · Longest instruction path |
| 10 | Multicycle execution | Memory sharing · Intermediate registers · Control-state sequencing |
| 11 | A five-stage pipeline | Stage boundaries · Pipeline registers · Fill and drain costs |
| 12 | Data hazards | Read-after-write dependencies · Bypass paths · Load-use interlocks |
| 13 | Control hazards | Branch resolution · Pipeline flushing · Misprediction penalty |
| 14 | Exceptions and interrupts | Precise state · Trap entry · Return from a handler |
| 15 | Memory locality | Temporal reuse · Spatial reuse · Working sets |
| 16 | Cache organization | Tags and indices · Set associativity · Replacement choices |
| 17 | Memory traffic | Write-through and write-back · Write allocation · Average access time |
| 18 | Virtual addresses | Page offsets · Page-table translation · TLB misses |
| 19 | Devices and I/O | Memory-mapped registers · Polling and interrupts · DMA transfers |
| 20 | Processor evaluation | Instruction traces · Stall attribution · Performance per clock versus clock rate |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Assemble an RV32I array routine in Ripes. Trace a nested call and account for every saved register and stack access.
- Implement the integer register file, decoder, and single-cycle ALU path for a documented RV32I subset in Verilog. Compare register traces with Ripes.
- Run dependent instruction sequences on pipeline configurations in Ripes. Predict stall and flush cycles before recording the stage diagram.
- Write a cache trace simulator in Python. Compare loop orders and block sizes under a fixed total cache capacity and explain each change in misses.

## Readings

- David A. Patterson and John L. Hennessy. *Computer Organization and Design RISC-V Edition: The Hardware/Software Interface*, 2nd edition.
- Sarah L. Harris and David Harris. *Digital Design and Computer Architecture*, RISC-V edition.

---

Part of the Dr. Nemari courses · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
