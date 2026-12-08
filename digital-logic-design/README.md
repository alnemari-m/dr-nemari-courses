# Digital Logic Design

For students entering computer engineering, this course develops digital circuits from voltage levels and truth tables to a clocked controller. You will turn a behavioral specification into logic, trace it across clock edges, and test the implementation against its truth table or state diagram.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Digital design and hardware · Course code: DLD

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

Elementary algebra and powers of two. The course introduces binary arithmetic, circuit notation, and Verilog.

## Learning outcomes

- Translate signed and unsigned values between bit patterns and integers.
- Minimize Boolean functions and implement them with gates.
- Construct arithmetic and selection circuits from reusable components.
- Derive a state-transition table from a behavioral specification.
- Use a simulator to distinguish logic errors from clocking errors.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read DLD-LL.V (lecture, video).

### L01 · Logic levels and bits

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-01.1](videos/DLD-01.1.md) | Reading a logic level | Input thresholds specify which voltages a receiver must recognize as low or high. |
| [DLD-01.2](videos/DLD-01.2.md) | Encoding choices with bits | Two bits provide four distinct patterns that can label four choices. |
| [DLD-01.3](videos/DLD-01.3.md) | Finding the low noise margin | The low noise margin is the receiver’s maximum low-input voltage minus the driver’s maximum low-output voltage. |
| [DLD-01.4](videos/DLD-01.4.md) | Checking a high output | A guaranteed high output of 2.4 V leaves 0.4 V of margin above a receiver’s 2.0 V high threshold. |

### L02 · Positional number systems

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-02.1](videos/DLD-02.1.md) | Reading binary place values | Each bit contributes its value times the power of two assigned to its position. |
| [DLD-02.2](videos/DLD-02.2.md) | Finding the unsigned range | An unsigned word of n bits represents every integer from zero through 2ⁿ − 1. |
| [DLD-02.3](videos/DLD-02.3.md) | Grouping bits into hexadecimal digits | Starting at the right of a binary integer, each group of four bits maps to one hexadecimal digit. |
| [DLD-02.4](videos/DLD-02.4.md) | Converting 45 to binary | The binary representation of 45 is 101101 because the set bits contribute 32, 8, 4 and 1. |

### L03 · Signed arithmetic

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-03.1](videos/DLD-03.1.md) | Reading two’s complement | In a two’s complement word, the most significant bit has the negative of its usual unsigned weight. |
| [DLD-03.2](videos/DLD-03.2.md) | Extending a signed word | Copying the sign bit into each new high position preserves the two’s complement value. |
| [DLD-03.3](videos/DLD-03.3.md) | Detecting signed addition overflow | Two’s complement addition overflows when same-sign operands produce a stored result with the opposite sign. |
| [DLD-03.4](videos/DLD-03.4.md) | Tracing the four-bit carry | In four bits, 1111 + 0001 produces 0000 with a carry, although the signed sum of −1 and 1 fits. |

### L04 · Boolean functions

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-04.1](videos/DLD-04.1.md) | Specifying a function by rows | A truth table specifies the output of a Boolean function for every combination of input bits. |
| [DLD-04.2](videos/DLD-04.2.md) | Moving a negation through a gate | De Morgan’s laws exchange AND and OR when a negation moves from the output to both inputs. |
| [DLD-04.3](videos/DLD-04.3.md) | Building a complete gate set | NAND is functionally complete because NAND gates can implement NOT, AND and OR. |
| [DLD-04.4](videos/DLD-04.4.md) | Wiring OR with NAND gates | Inverting each input with a tied-input NAND and feeding both results into a third NAND implements OR. |

### L05 · Canonical forms

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-05.1](videos/DLD-05.1.md) | Matching one row with a minterm | A minterm ANDs one literal per input and equals one on exactly its chosen row. |
| [DLD-05.2](videos/DLD-05.2.md) | Excluding one row with a maxterm | A maxterm ORs one literal per input and equals zero on exactly its chosen row. |
| [DLD-05.3](videos/DLD-05.3.md) | Forming a canonical sum of products | ORing the minterms for all rows with output one gives the canonical sum of products. |
| [DLD-05.4](videos/DLD-05.4.md) | Writing XOR as a product | ANDing (A + B) with (¬A + ¬B) excludes rows 00 and 11, giving XOR in canonical product-of-sums form. |

### L06 · Logic minimization

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-06.1](videos/DLD-06.1.md) | Grouping adjacent Karnaugh map cells | In a rectangular group with power-of-two side lengths, the variables that change across its cells disappear from the product term. |
| [DLD-06.2](videos/DLD-06.2.md) | Using don’t-care conditions | An unspecified output can join a group of ones when doing so removes a literal. |
| [DLD-06.3](videos/DLD-06.3.md) | Recognizing a prime implicant | A group of ones and optional don’t-cares is prime when no larger valid group contains it. |
| [DLD-06.4](videos/DLD-06.4.md) | Grouping binary-coded decimal inputs | For the top segment, grouping digits 8–9 with unused BCD codes 10–15 gives the most significant bit as one prime implicant. |

### L07 · Building with multiplexers

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-07.1](videos/DLD-07.1.md) | Taking a cofactor | Fixing one input at zero or one gives a cofactor expressed in the remaining inputs. |
| [DLD-07.2](videos/DLD-07.2.md) | Implementing Shannon expansion | A two-input multiplexer implements Shannon expansion when its select input chooses between the function’s zero and one cofactors. |
| [DLD-07.3](videos/DLD-07.3.md) | Building a multiplexer tree | A four-input multiplexer uses one select bit to choose within each pair and another to choose between the pair outputs. |
| [DLD-07.4](videos/DLD-07.4.md) | Selecting XOR with one multiplexer | With A as select, choosing B when A is zero and ¬B when A is one implements XOR. |

### L08 · Routing and encoding

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-08.1](videos/DLD-08.1.md) | Decoding an address | An enabled active-high binary decoder raises the output line indexed by its input code. |
| [DLD-08.2](videos/DLD-08.2.md) | Checking a one-hot signal | A one-hot word has exactly one asserted bit, so 0110 violates the encoding. |
| [DLD-08.3](videos/DLD-08.3.md) | Resolving simultaneous requests | A priority encoder returns the index of the highest-priority asserted input. |
| [DLD-08.4](videos/DLD-08.4.md) | Distinguishing request zero from idle | A valid bit distinguishes an asserted request at index zero from an idle encoder that also outputs code zero. |

### L09 · Binary arithmetic circuits

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-09.1](videos/DLD-09.1.md) | Adding two bits | A half adder represents the sum of two input bits with an XOR sum bit and an AND carry bit. |
| [DLD-09.2](videos/DLD-09.2.md) | Including the incoming carry | A full adder encodes the number of ones among its three inputs as a carry bit and a sum bit. |
| [DLD-09.3](videos/DLD-09.3.md) | Following a ripple carry | When adding 0001 to 0111, the carry from the lowest bit ripples through the next two stages to the sign bit. |
| [DLD-09.4](videos/DLD-09.4.md) | Looking ahead across four bits | Carry lookahead computes the carry out of a four-bit block directly from its incoming carry and each stage’s generate and propagate terms. |

### L10 · An arithmetic logic unit

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-10.1](videos/DLD-10.1.md) | Reusing the adder for subtraction | Subtraction mode inverts every bit of the second operand and sets the adder’s carry input to one. |
| [DLD-10.2](videos/DLD-10.2.md) | Applying a bitwise operation | A bitwise ALU operation computes each result bit from the corresponding operand bits independently. |
| [DLD-10.3](videos/DLD-10.3.md) | Testing equality with the zero flag | Subtracting equal-width operands yields a zero result exactly when their bit patterns match. |
| [DLD-10.4](videos/DLD-10.4.md) | Correcting a signed comparison | After A − B, the result’s sign bit XOR the overflow flag tells whether signed A is less than signed B. |

### L11 · Combinational timing

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-11.1](videos/DLD-11.1.md) | Bounding the latest output change | Propagation delay bounds how long a combinational output may take to settle after the inputs settle. |
| [DLD-11.2](videos/DLD-11.2.md) | Bounding the earliest output change | Contamination delay specifies how long the old output is guaranteed to hold after an input changes. |
| [DLD-11.3](videos/DLD-11.3.md) | Tracing a static hazard | Unequal delays along reconverging paths can make an output pulse during a single input change that should leave it constant. |
| [DLD-11.4](videos/DLD-11.4.md) | Holding a one through a transition | Adding the term BC to AB + (¬A)C keeps the output high while A changes with B and C both high. |

### L12 · Describing combinational logic

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-12.1](videos/DLD-12.1.md) | Driving a wire with assign | A Verilog continuous assignment drives a net with the value of its right-hand expression as its operands change. |
| [DLD-12.2](videos/DLD-12.2.md) | Tracing a width mismatch | Assigning a five-bit sum to a four-bit wire discards the most significant bit. |
| [DLD-12.3](videos/DLD-12.3.md) | Enumerating the decoder inputs | A testbench that applies BCD values zero through nine exercises every specified decimal input of the seven-segment decoder. |
| [DLD-12.4](videos/DLD-12.4.md) | Catching a swapped segment | Comparing the decoder output for digit one against the expected lit segments b and c exposes a swap between c and e. |

### L13 · Storing a bit

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-13.1](videos/DLD-13.1.md) | Holding state with feedback | Cross-coupled NOR gates retain one of two stable states when both set and reset are low. |
| [DLD-13.2](videos/DLD-13.2.md) | Following data through a latch | An active-high D latch follows its data input while enabled and holds the last value when the enable falls. |
| [DLD-13.3](videos/DLD-13.3.md) | Sampling on a clock edge | A rising-edge D flip-flop stores the data value present at the rising edge when setup and hold requirements are met. |
| [DLD-13.4](videos/DLD-13.4.md) | Tracing a pulse between edges | A data pulse entirely between sampling edges leaves the flip-flop’s stored bit unchanged when timing requirements are met. |

### L14 · Synchronous timing

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-14.1](videos/DLD-14.1.md) | Measuring clock-to-Q delay | Clock-to-Q delay runs from the active clock edge to the corresponding change at the flip-flop output. |
| [DLD-14.2](videos/DLD-14.2.md) | Meeting the setup requirement | The receiving flip-flop needs its data input stable for the setup interval before the sampling edge. |
| [DLD-14.3](videos/DLD-14.3.md) | Meeting the hold requirement | The receiving flip-flop needs its data input stable for the hold interval after the sampling edge. |
| [DLD-14.4](videos/DLD-14.4.md) | Calculating the minimum clock period | At zero skew, 2 ns maximum clock-to-Q, 7 ns maximum logic delay and 1 ns setup give a 10 ns minimum period. |

### L15 · Register structures

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-15.1](videos/DLD-15.1.md) | Loading a word in parallel | A parallel-load register captures all bits of its input word on the same active clock edge. |
| [DLD-15.2](videos/DLD-15.2.md) | Shifting a word one place | On a shift edge, the first stage samples the serial input and each later stage samples its predecessor’s old bit. |
| [DLD-15.3](videos/DLD-15.3.md) | Holding a register with enable | When enable is low, selecting the register’s own output as its next input preserves the word across a clock edge. |
| [DLD-15.4](videos/DLD-15.4.md) | Tracing simultaneous reset and enable | If synchronous reset has priority over load enable, their simultaneous assertion at the active edge loads the reset value. |

### L16 · Counters and dividers

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-16.1](videos/DLD-16.1.md) | Wrapping a modulo counter | A modulo-N up-counter returns to zero on the enabled increment after N − 1. |
| [DLD-16.2](videos/DLD-16.2.md) | Decoding terminal count | A zero-based modulo-ten up-counter is at terminal count whenever its stored value is nine. |
| [DLD-16.3](videos/DLD-16.3.md) | Dividing with a clock enable | A modulo-N counter advancing every clock can enable a downstream register once every N clocks at terminal count. |
| [DLD-16.4](videos/DLD-16.4.md) | Pausing at terminal count | A GTKWave trace shows that gating terminal count with count enable suppresses the wrap pulse while the counter pauses at nine. |

### L17 · Finite-state models

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-17.1](videos/DLD-17.1.md) | Deciding which histories share a state | Two input histories can share a state if their outputs agree for every possible continuation. |
| [DLD-17.2](videos/DLD-17.2.md) | Reading a Moore output | A Moore state diagram labels each state with its output because the current state alone determines that output. |
| [DLD-17.3](videos/DLD-17.3.md) | Reading a Mealy output | A Mealy diagram labels a transition with its output because the current input can affect the output within the same state. |
| [DLD-17.4](videos/DLD-17.4.md) | Translating a self-loop into a row | A detector’s self-loop on zero gives a transition-table row whose next state equals its current state for input zero. |

### L18 · Implementing controllers

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-18.1](videos/DLD-18.1.md) | Assigning binary state codes | Three controller states fit in a two-bit binary state register with one unused code. |
| [DLD-18.2](videos/DLD-18.2.md) | Assigning one-hot state bits | A one-hot controller uses one flip-flop per state, with only the current state’s flip-flop set. |
| [DLD-18.3](videos/DLD-18.3.md) | Deriving a next-state bit | In a one-hot controller, ORing the conditions for all incoming transitions gives the destination state bit’s next value. |
| [DLD-18.4](videos/DLD-18.4.md) | Choosing the detector’s reset state | Reset places the sequence detector in the state representing zero matched bits, ready to process the first input. |

### L19 · Asynchronous inputs

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-19.1](videos/DLD-19.1.md) | Why a sampler can become metastable | An asynchronous transition inside a flip-flop’s setup or hold interval can delay resolution to a valid logic level. |
| [DLD-19.2](videos/DLD-19.2.md) | Synchronizing a single-bit level | A second flip-flop on the receiving clock gives the first stage time to resolve, reducing the chance that metastability propagates. |
| [DLD-19.3](videos/DLD-19.3.md) | Debouncing a synchronized button | A debouncer accepts a new button level only after synchronized samples agree on that level for the required interval. |
| [DLD-19.4](videos/DLD-19.4.md) | Missing a short pulse | An asynchronous pulse that begins and ends between receiving clock edges can pass unseen by a two-flop synchronizer. |

### L20 · A sequence detector

| Video | Title | The one idea |
| --- | --- | --- |
| [DLD-20.1](videos/DLD-20.1.md) | Tracking a pattern prefix | Each state in the Mealy detector records the longest suffix of the input history that is a proper prefix of 101. |
| [DLD-20.2](videos/DLD-20.2.md) | Keeping the overlap in 101 | When the detector recognizes 101, it keeps the final one as the first bit of a possible new match. |
| [DLD-20.3](videos/DLD-20.3.md) | Tracing two overlapping matches | In a Mealy detector, sampling 10101 produces a match on the third and fifth samples because the occurrences share a one. |
| [DLD-20.4](videos/DLD-20.4.md) | Checking transition coverage | Recording each current state and input bit in cocotb reveals which detector transitions the short test sequences exercise. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Construct a four-bit adder/subtractor in Logisim-evolution and tabulate where signed overflow and unsigned carry disagree.
- Minimize a seven-segment decoder by hand, implement it in Verilog, and exhaustively check the decimal inputs with Icarus Verilog.
- Build a synchronous modulo counter with enable and reset. Annotate a GTKWave trace for wraparound and simultaneous control requests.
- Design an overlapping sequence detector. Use a Python reference model and cocotb to check every short input sequence.

## Readings

- M. Morris Mano and Michael D. Ciletti. *Digital Design*, 5th edition.
- Sarah L. Harris and David Harris. *Digital Design and Computer Architecture*, RISC-V edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
