# Digital Logic Design

▶ **Lectures on YouTube:** [Digital Logic Design playlist](https://www.youtube.com/playlist?list=PLJA81DB3ub8E)

For students entering computer engineering, this course develops digital circuits from voltage levels and truth tables to a clocked controller. You will turn a behavioral specification into logic, trace it across clock edges, and test the implementation against its truth table or state diagram.

20 lectures × 90 minutes · 30 hours · English · Track: Digital design and hardware

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

Elementary algebra and powers of two. The course introduces binary arithmetic, circuit notation, and Verilog.

## Learning outcomes

- Translate signed and unsigned values between bit patterns and integers.
- Minimize Boolean functions and implement them with gates.
- Construct arithmetic and selection circuits from reusable components.
- Derive a state-transition table from a behavioral specification.
- Use a simulator to distinguish logic errors from clocking errors.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Logic levels and bits | Voltage thresholds · Noise margins · Binary encoding |
| 2 | Positional number systems | Binary and hexadecimal notation · Unsigned range · Radix conversion |
| 3 | Signed arithmetic | Two’s complement · Sign extension · Overflow and carry |
| 4 | Boolean functions | Truth tables · De Morgan’s laws · Functional completeness |
| 5 | Canonical forms | Minterms and maxterms · Sum of products · Product of sums |
| 6 | Logic minimization | Karnaugh maps · Don’t-care conditions · Prime implicants |
| 7 | Building with multiplexers | Shannon expansion · Multiplexer trees · Function implementation |
| 8 | Routing and encoding | Decoders · Priority encoders · One-hot signals |
| 9 | Binary arithmetic circuits | Half and full adders · Ripple carry · Carry lookahead |
| 10 | An arithmetic logic unit | Add and subtract control · Bitwise operations · Comparison flags |
| 11 | Combinational timing | Propagation delay · Contamination delay · Static hazards |
| 12 | Describing combinational logic | Verilog continuous assignments · Bit widths · Exhaustive testbenches |
| 13 | Storing a bit | Cross-coupled gates · Level-sensitive latches · Edge-triggered flip-flops |
| 14 | Synchronous timing | Clock-to-Q delay · Setup and hold requirements · Minimum clock period |
| 15 | Register structures | Parallel load · Shift registers · Enable and reset priority |
| 16 | Counters and dividers | Modulo counting · Terminal count · Clock-enable pulses |
| 17 | Finite-state models | State diagrams · Moore and Mealy outputs · Transition tables |
| 18 | Implementing controllers | Binary and one-hot encodings · Next-state equations · Reset state |
| 19 | Asynchronous inputs | Metastability · Two-flop synchronizers · Button debouncing |
| 20 | A sequence detector | Overlapping patterns · Clock-by-clock traces · Coverage of state transitions |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Construct a four-bit adder/subtractor in Logisim-evolution and tabulate where signed overflow and unsigned carry disagree.
- Minimize a seven-segment decoder by hand, implement it in Verilog, and exhaustively check the decimal inputs with Icarus Verilog.
- Build a synchronous modulo counter with enable and reset. Annotate a GTKWave trace for wraparound and simultaneous control requests.
- Design an overlapping sequence detector. Use a Python reference model and cocotb to check every short input sequence.

## Readings

- M. Morris Mano and Michael D. Ciletti. *Digital Design*, 5th edition.
- Sarah L. Harris and David Harris. *Digital Design and Computer Architecture*, RISC-V edition.

---

Part of the Dr. Nemari courses · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
