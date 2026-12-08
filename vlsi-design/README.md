# VLSI Design

▶ **Lectures on YouTube:** [VLSI Design playlist](https://www.youtube.com/playlist?list=PLT9wRhmtOtiM)

For digital designers moving from RTL to chip implementation, this course follows a CMOS gate from transistor behavior through layout and timing characterization to its use in a placed and routed block. You will estimate delay and energy, interpret physical design checks, and identify which implementation changes can meet a timing constraint.

20 lectures × 90 minutes · 30 hours · English · Track: Digital design and hardware

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Digital Logic Design](../digital-logic-design/) supplies gates and sequential timing. Basic circuit analysis, including capacitance and RC charging, is assumed.

## Learning outcomes

- Construct complementary pull-up and pull-down networks.
- Estimate gate delay and switching energy from load and supply.
- Draw a cell layout and check geometry and connectivity.
- Read setup and hold reports with explicit timing corners.
- Carry a small RTL block through synthesis, placement, clock-tree construction, and routing.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | MOS devices as switches | Threshold voltage · Operating regions · Gate capacitance |
| 2 | The CMOS inverter | Voltage transfer curve · Switching point · Noise margins |
| 3 | Static CMOS gates | Complementary networks · Series and parallel stacks · Transistor sizing |
| 4 | Interconnect and parasitics | Diffusion capacitance · Wire resistance · Distributed RC delay |
| 5 | Delay estimation | Effective resistance · Elmore delay · Fanout-dependent delay |
| 6 | Logical effort | Path effort · Stage effort · Buffer-chain sizing |
| 7 | Energy and power | Switching activity · Short-circuit current · Subthreshold leakage |
| 8 | Cell layout | Wells and contacts · Diffusion sharing · Power rails |
| 9 | Physical verification | Design-rule checks · Netlist extraction · Layout versus schematic |
| 10 | Sequential cells | Transmission gates · Master–slave registers · Clock-to-Q and setup time |
| 11 | Static timing analysis | Arrival and required times · Setup and hold slack · Clock uncertainty |
| 12 | Standard-cell libraries | Timing arcs · Slew and load tables · Process-voltage-temperature corners |
| 13 | Logic synthesis | Boolean mapping · Area and timing objectives · Netlist equivalence |
| 14 | Floorplanning | Macro and pin placement · Core utilization · Power distribution |
| 15 | Placement | Wirelength estimates · Congestion maps · Buffer insertion |
| 16 | Clock-tree synthesis | Insertion delay · Clock skew · Clock power |
| 17 | Routing | Routing layers · Track capacity · Via and spacing constraints |
| 18 | Post-route analysis | Parasitic extraction · Timing corners · Hold repair |
| 19 | Manufacturing test | Stuck-at faults · Scan chains · Fault coverage |
| 20 | Block closure review | Critical-path evidence · Area and power estimates · Remaining signoff checks |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Sweep a CMOS inverter’s input, load, and supply in ngspice with an open process design kit. Extract noise margins and propagation delays.
- Lay out a NAND cell in Magic. Run design-rule checks and use Netgen to compare the extracted netlist with the schematic.
- Map a counter and an adder with Yosys and a standard-cell library. Use OpenSTA to trace the path that limits the clock period.
- Run a small block through OpenROAD using an installed open platform. Compare congestion and post-route slack at two core utilizations.

## Readings

- Neil H. E. Weste and David Money Harris. *CMOS VLSI Design: A Circuits and Systems Perspective*, 4th edition.
- Jan M. Rabaey, Anantha Chandrakasan, and Borivoje Nikolić. *Digital Integrated Circuits: A Design Perspective*, 2nd edition.

---

Part of the Dr. Nemari courses · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
