# FPGA Design

For RTL designers implementing a circuit on a board, this course follows a design from Verilog through a configured FPGA. You will infer fabric resources, interpret routing and timing reports, and bring up a streaming peripheral whose behavior you can observe at the pins.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Digital design and hardware · Course code: FPGA

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Digital System Design](../digital-system-design/) provides synthesizable RTL, cycle-level interfaces, and self-checking simulation.

## Learning outcomes

- Map Boolean logic, storage, and arithmetic to FPGA resources.
- Constrain board pins and specify a target clock frequency.
- Compare inferred memories and arithmetic units in synthesis reports.
- Identify the routing or logic delay that limits a design.
- Validate a bitstream with repeatable tests at the board interface.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read FPGA-LL.V (lecture, video).

### L01 · Reconfigurable fabric

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-01.1 | A truth table in a LUT | The four inputs of an iCE40 lookup table select one of sixteen stored output bits. |
| FPGA-01.2 | Holding a bit between edges | A flip-flop samples its data input on the active clock edge and holds that value until the next update. |
| FPGA-01.3 | Connecting logic cells | Configuration bits select the routing switches that connect a logic cell's output to its destinations. |
| FPGA-01.4 | Building a toggle from feedback | Feeding an inverted flip-flop output back to its input makes the output toggle on every active clock edge. |

### L02 · The board contract

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-02.1 | Tracing an LED to its pin | The board schematic identifies the FPGA package pin wired to the LED. |
| FPGA-02.2 | Matching a bank voltage | An output's I/O standard must be compatible with the supply wired to its bank. |
| FPGA-02.3 | Finding the board clock | The oscillator frequency determines how many FPGA clock cycles correspond to one second when the design uses that clock directly. |
| FPGA-02.4 | Reading the reset button circuit | A reset input pulled high and switched to ground reads low while the button is pressed. |

### L03 · From RTL to bitstream

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-03.1 | Elaborating a Verilog hierarchy | Elaboration resolves module instances and parameter values into the specific circuit described by the top module. |
| FPGA-03.2 | Mapping logic to iCE40 cells | Technology mapping replaces generic logic in the synthesized circuit with primitives available on the target FPGA. |
| FPGA-03.3 | What configuration memory holds | Configuration memory holds the settings that determine the implemented circuit, including LUT contents and routing switch selections. |
| FPGA-03.4 | Packing the blink bitstream | Project IceStorm's `icepack` converts the routed blink design's ASCII configuration into a binary bitstream. |

### L04 · Portable RTL

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-04.1 | Giving sample width one definition | A single width parameter keeps the filter's sample ports and sample registers consistent across configurations. |
| FPGA-04.2 | Generating one stage per tap | A Verilog generate loop creates a separate hardware instance for each filter tap at elaboration. |
| FPGA-04.3 | Sizing a counter limit | Replicating a one-bit constant across the counter width produces its maximum unsigned value at any positive width. |
| FPGA-04.4 | When an address width vanishes | For a one-entry buffer, `$clog2(1)` returns zero, so an indexed implementation needs an explicit minimum address width. |

### L05 · Inferring logic

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-05.1 | Mapping a two-input multiplexer | A two-to-one bit multiplexer fits in one iCE40 LUT because it needs only three inputs. |
| FPGA-05.2 | Decomposing a wider multiplexer | A single-bit four-to-one multiplexer with independent inputs needs multiple iCE40 LUTs because its function has six inputs. |
| FPGA-05.3 | Following a carry chain | An inferred counter increment can use dedicated carry links to propagate the carry between adjacent bit positions. |
| FPGA-05.4 | Counting carry cells in Yosys | The `SB_CARRY` count in the isolated counter's mapped netlist shows how many dedicated carry cells Yosys used. |

### L06 · On-chip memories

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-06.1 | When a LUT stores RAM | On devices with writable LUTs, distributed RAM stores data in the logic fabric. |
| FPGA-06.2 | Matching the block RAM ports | An iCE40 embedded block RAM has separate read and write ports, matching a line buffer with one reader and one writer. |
| FPGA-06.3 | Predicting the first read result | iCE40 block RAM samples the read address on an enabled clock edge and presents the corresponding word after that edge. |
| FPGA-06.4 | Comparing two line buffers | Yosys cell counts show how many flip-flops an inferred block RAM saves over a register implementation of the same line buffer. |

### L07 · Fixed-point datapaths

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-07.1 | Placing the binary point | With eight fractional bits, a stored integer of 64 represents a filter sample of 0.25. |
| FPGA-07.2 | Preserving the full product | A full-precision signed product fits in a width equal to the sum of the two operand widths. |
| FPGA-07.3 | Rounding a filter result | Rounding to the nearest output step limits quantization error to half a step for results within the representable range. |
| FPGA-07.4 | Saturating a positive overflow | When a rounded filter result reaches 128, saturation to a signed eight-bit integer returns 127. |

### L08 · Arithmetic resources

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-08.1 | Using an embedded multiplier | On iCE40 UltraPlus, a DSP block can compute a 16-by-16-bit product for a filter tap. |
| FPGA-08.2 | Pipelining a multiply–accumulate | Registering the product in a multiply–accumulate separates multiplication and accumulator addition into different clock cycles. |
| FPGA-08.3 | Building a multiplier in fabric | Without an embedded multiplier, synthesis can implement a product by forming and adding partial products in fabric. |
| FPGA-08.4 | Measuring the multiplier's LUT cost | Comparing Yosys LUT counts with DSP mapping enabled and disabled quantifies the fabric cost of the same UltraPlus filter tap. |

### L09 · Clock and reset distribution

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-09.1 | Distributing a low-skew clock | A global clock network limits differences in clock arrival time across the registers it drives. |
| FPGA-09.2 | Updating on a clock enable | A clock enable lets a register update on selected edges of the board clock. |
| FPGA-09.3 | Releasing reset on a clock edge | Each clock domain can use its own reset synchronizer to release an asynchronously asserted reset on a local clock edge. |
| FPGA-09.4 | Predicting the heartbeat period | At 12 MHz, toggling the heartbeat LED every six million clock cycles gives it a one-second period. |

### L10 · Physical constraints

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-10.1 | Binding a port to a pin | An iCE40 pin constraint binds a top-level Verilog port to the package pin identified on the board schematic. |
| FPGA-10.2 | Setting the clock period | A 25 MHz clock target gives timing analysis a 40 ns period for single-cycle paths. |
| FPGA-10.3 | Budgeting an input arrival | For a shared clock with negligible skew, the sender's maximum clock-to-output delay plus board delay sets the latest input arrival. |
| FPGA-10.4 | Budgeting time at an output | With zero clock skew, 2 ns of board delay and 3 ns of receiver setup reserve the last 5 ns before capture. |

### L11 · Placement and routing

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-11.1 | Placing a critical connection | A timing-driven placer favors locations that reduce estimated delay on connections with little slack. |
| FPGA-11.2 | Following a routed net | Each programmable switch along a routed net contributes delay between the driver and its loads. |
| FPGA-11.3 | Recognizing routing congestion | Congestion occurs where more nets compete for local routing tracks than those tracks can accommodate. |
| FPGA-11.4 | Measuring a filter net's routing delay | Comparing the same filter connection across two nextpnr placements reveals how its routed delay changes with its physical path. |

### L12 · Reading timing reports

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-12.1 | Finding the launch and capture registers | A register-to-register timing path starts at the register launching a value and ends at the register sampling it. |
| FPGA-12.2 | Separating logic and routing delay | The path breakdown shows how much data delay comes from logic cells and how much comes from their connections. |
| FPGA-12.3 | Identifying the worst setup slack | The path with the smallest setup slack has the least margin against its required arrival time. |
| FPGA-12.4 | Calculating a filter path's slack | A filter result required at 40 ns but arriving at 42 ns has setup slack of −2 ns. |

### L13 · Closing timing

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-13.1 | Splitting the critical path | Inserting a pipeline register between filter operations gives each resulting stage its own clock period. |
| FPGA-13.2 | Duplicating a high-fanout register | Duplicating a register lets each copy drive nearby loads, which can reduce routing delay. |
| FPGA-13.3 | Aligning parallel filter paths | If a pipeline change delays one adder input by a cycle, delaying the other equally preserves the original sample pairing. |
| FPGA-13.4 | Measuring the pipeline's timing gain | Comparing worst setup slack before and after pipelining at the same clock target measures the change in timing margin. |

### L14 · Crossing clock domains

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-14.1 | Holding a pulse request | A source can convey a one-cycle event across domains by holding a request until a synchronized acknowledgment returns. |
| FPGA-14.2 | Encoding adjacent FIFO pointers | Consecutive Gray-coded FIFO pointer values differ in one bit, including at wraparound for a power-of-two depth. |
| FPGA-14.3 | Synchronizing the remote pointer | With Gray-bus skew suitably constrained, a synchronizer chain per bit carries the remote pointer into the local FIFO clock domain. |
| FPGA-14.4 | Why empty can stay asserted | After a write to an empty asynchronous FIFO, the read side sees data available only after the write pointer crosses domains. |

### L15 · Switches and serial pins

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-15.1 | Sampling an asynchronous switch | A two-flop synchronizer reduces the chance that metastability at the switch input propagates into board-clock logic. |
| FPGA-15.2 | Rejecting contact bounce | A debounce counter accepts a new switch level only after the synchronized input holds it for a chosen number of samples. |
| FPGA-15.3 | Generating UART bit ticks | An integer baud divider emits one transmit bit tick every fixed number of board clock cycles. |
| FPGA-15.4 | Calculating baud-rate error | At 12 MHz, dividing by 104 generates about 115,385 bit ticks per second, roughly 0.16% above the 115,200 baud target. |

### L16 · Streaming pipelines

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-16.1 | Keeping valid aligned with data | Advancing a stage's valid bit with its data identifies exactly which cycles carry a filter sample. |
| FPGA-16.2 | Recognizing a sample transfer | A ready/valid interface transfers one sample on each active edge where ready and valid are both asserted. |
| FPGA-16.3 | Holding a stalled sample | Once a source asserts valid, it must hold valid and the sample steady until the receiver accepts the transfer. |
| FPGA-16.4 | Sizing a FIFO for a burst | An empty FIFO needs eight free entries to accept one sample per cycle during an eight-cycle downstream stall. |

### L17 · Verifying the mapped design

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-17.1 | Simulating mapped primitives | Loading iCE40 primitive models gives Icarus Verilog the behavior of each device cell in the mapped netlist. |
| FPGA-17.2 | Checking block RAM initialization | Reading a known address before the first write tests whether its intended initial value survived block RAM mapping. |
| FPGA-17.3 | Exercising the reset sequence | Applying the board's reset sequence in simulation tests whether the mapped valid registers start in the idle state. |
| FPGA-17.4 | Catching an early valid pulse | A cycle-indexed comparison with the RTL trace exposes a mapped filter that asserts output valid one edge early. |

### L18 · Board bring-up

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-18.1 | Checking configuration completion | On iCE40, a high CDONE pin after bitstream loading indicates that the FPGA has completed configuration. |
| FPGA-18.2 | Checking the heartbeat frequency | Measuring the heartbeat period tests whether the programmed divider is running at the expected board clock frequency. |
| FPGA-18.3 | Looping UART bytes through the FPGA | Echoing each received byte through the FPGA transmitter exercises the serial path before the filter is connected. |
| FPGA-18.4 | Timing a UART bit at the pin | Transmitting repeated 0x55 bytes exposes single-bit intervals on the TX pin for a direct baud-rate measurement. |

### L19 · Instrumenting an FPGA

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-19.1 | Triggering on a stalled transfer | A trigger on asserted valid and deasserted ready marks a cycle when the filter output is stalled. |
| FPGA-19.2 | Choosing trace depth | At one trace word per clock, RAM depth in words sets the number of consecutive cycles available for inspection. |
| FPGA-19.3 | Preserving history before a trigger | A circular trace buffer retains the most recent samples when a trigger freezes writing. |
| FPGA-19.4 | Reading a frozen trace over UART | Draining frozen trace RAM over UART lets the FPGA capture at the board clock despite the slower serial link. |

### L20 · Board demonstration

| Video | Title | The one idea |
| --- | --- | --- |
| FPGA-20.1 | Checking known-answer filter vectors | Comparing UART replies with a bit-exact Python reference checks the board's filter output for each test vector. |
| FPGA-20.2 | Measuring sustained sample rate | Over a long run with no growing backlog, correctly returned samples per second measure the UART-controlled filter's sustained throughput. |
| FPGA-20.3 | Reading the implemented resource counts | The post-route utilization report shows how many logic cells and embedded blocks the demonstrated filter occupies. |
| FPGA-20.4 | Checking the demonstrated clock target | Nonnegative worst setup slack in the demonstrated build's post-route report shows that its analyzed setup paths meet their timing constraints. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Target an iCE40 board with Yosys, nextpnr-ice40, and Project IceStorm. Assign pins from the board schematic and verify a programmable blink rate.
- Infer a line buffer in block RAM and compare it with a register implementation. Check read latency in Icarus Verilog and storage in the Yosys report.
- Pipeline a fixed-point filter to meet a chosen board clock. Compare nextpnr critical paths before and after the change and check the output delay.
- Load a UART-controlled filter onto the board. Send test vectors with pySerial, compare returned samples with Python, and record the highest sustained input rate.

## Readings

- Pong P. Chu. *FPGA Prototyping by Verilog Examples: Xilinx Spartan-3 Version*, 1st edition.
- Sarah L. Harris and David Harris. *Digital Design and Computer Architecture*, RISC-V edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
