# FPGA Design

▶ **Lectures on YouTube:** [FPGA Design playlist](https://www.youtube.com/playlist?list=PLR6VronQa3cU)

For RTL designers implementing a circuit on a board, this course follows a design from Verilog through a configured FPGA. You will infer fabric resources, interpret routing and timing reports, and bring up a streaming peripheral whose behavior you can observe at the pins.

20 lectures × 90 minutes · 30 hours · English · Track: Digital design and hardware

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Digital System Design](../digital-system-design/) provides synthesizable RTL, cycle-level interfaces, and self-checking simulation.

## Learning outcomes

- Map Boolean logic, storage, and arithmetic to FPGA resources.
- Constrain board pins and specify a target clock frequency.
- Compare inferred memories and arithmetic units in synthesis reports.
- Identify the routing or logic delay that limits a design.
- Validate a bitstream with repeatable tests at the board interface.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Reconfigurable fabric | Lookup tables · Flip-flops · Programmable interconnect |
| 2 | The board contract | Package pins · I/O voltage banks · Clock and reset sources |
| 3 | From RTL to bitstream | Elaboration · Technology mapping · Configuration memory |
| 4 | Portable RTL | Parameterization · Generate blocks · Width-safe constants |
| 5 | Inferring logic | Multiplexer mapping · Carry chains · Resource reports |
| 6 | On-chip memories | Distributed RAM · Block RAM ports · Synchronous read latency |
| 7 | Fixed-point datapaths | Binary point placement · Product bit growth · Rounding and saturation |
| 8 | Arithmetic resources | Embedded multipliers · Pipelined multiply–accumulate · Fabric fallbacks |
| 9 | Clock and reset distribution | Global clock networks · Clock enables · Synchronous reset release |
| 10 | Physical constraints | Pin assignments · Clock period targets · I/O timing budgets |
| 11 | Placement and routing | Placement cost · Routing switches · Congestion hot spots |
| 12 | Reading timing reports | Launch and capture registers · Logic versus routing delay · Worst slack |
| 13 | Closing timing | Pipeline insertion · Register duplication · Latency alignment |
| 14 | Crossing clock domains | Pulse handshakes · Gray-coded FIFO pointers · Pointer synchronization |
| 15 | Switches and serial pins | Input synchronization · Debouncing counters · UART baud-rate generation |
| 16 | Streaming pipelines | Valid propagation · Backpressure · FIFO sizing for bursts |
| 17 | Verifying the mapped design | Primitive simulation models · Memory initialization · Reset sequencing |
| 18 | Board bring-up | Configuration loading · Heartbeat outputs · UART loopback |
| 19 | Instrumenting an FPGA | Trigger conditions · Trace RAM depth · Serial trace readout |
| 20 | Board demonstration | Known-answer vectors · Sustained sample rate · Post-route resource and timing evidence |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Target an iCE40 board with Yosys, nextpnr-ice40, and Project IceStorm. Assign pins from the board schematic and verify a programmable blink rate.
- Infer a line buffer in block RAM and compare it with a register implementation. Check read latency in Icarus Verilog and storage in the Yosys report.
- Pipeline a fixed-point filter to meet a chosen board clock. Compare nextpnr critical paths before and after the change and check the output delay.
- Load a UART-controlled filter onto the board. Send test vectors with pySerial, compare returned samples with Python, and record the highest sustained input rate.

## Readings

- Pong P. Chu. *FPGA Prototyping by Verilog Examples: Xilinx Spartan-3 Version*, 1st edition.
- Sarah L. Harris and David Harris. *Digital Design and Computer Architecture*, RISC-V edition.

---

Part of the Dr. Nemari courses · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
