# VLSI Design

For digital designers moving from RTL to chip implementation, this course follows a CMOS gate from transistor behavior through layout and timing characterization to its use in a placed and routed block. You will estimate delay and energy, interpret physical design checks, and identify which implementation changes can meet a timing constraint.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Digital design and hardware · Course code: VLSI

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Digital Logic Design](../digital-logic-design/) supplies gates and sequential timing. Basic circuit analysis, including capacitance and RC charging, is assumed.

## Learning outcomes

- Construct complementary pull-up and pull-down networks.
- Estimate gate delay and switching energy from load and supply.
- Draw a cell layout and check geometry and connectivity.
- Read setup and hold reports with explicit timing corners.
- Carry a small RTL block through synthesis, placement, clock-tree construction, and routing.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read VLSI-LL.V (lecture, video).

### L01 · MOS devices as switches

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-01.1 | Threshold for strong inversion | An enhancement NMOS forms a strong inversion channel when its gate-to-source voltage exceeds threshold. |
| VLSI-01.2 | Locate the saturation boundary | A long-channel NMOS above threshold enters saturation when drain-to-source voltage reaches gate-to-source voltage minus threshold. |
| VLSI-01.3 | The gate as a load | A driver must move charge onto or off the next gate’s capacitance to change its input voltage. |
| VLSI-01.4 | Follow a rising NMOS source | An NMOS passing a high loses strong inversion as its source rises to one threshold voltage below its gate. |

### L02 · The CMOS inverter

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-02.1 | Trace the voltage transfer curve | Sweeping the inverter input in ngspice traces the steady-state output voltage for each input voltage. |
| VLSI-02.2 | Find the switching point | The inverter’s switching point is the input voltage at which input and output voltages are equal. |
| VLSI-02.3 | Locate the input logic limits | The two points where the transfer curve has slope −1 define the inverter’s low and high input limits. |
| VLSI-02.4 | Measure the high noise margin | A minimum high output of 0.9 V and minimum high input of 0.7 V leave 0.2 V of high noise margin. |

### L03 · Static CMOS gates

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-03.1 | Build the NAND pull-down | Two series NMOS transistors pull the NAND output low only when both inputs are high. |
| VLSI-03.2 | Build the complementary pull-up | Two parallel PMOS transistors give the NAND a pull-up path whenever either input is low. |
| VLSI-03.3 | Relate width to drive strength | At the same bias and channel length, increasing transistor width reduces its on-resistance. |
| VLSI-03.4 | Size the NAND stack | Sizing both NAND pull-down devices to twice the reference inverter’s NMOS width approximately matches its pull-down resistance. |

### L04 · Interconnect and parasitics

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-04.1 | Identify output diffusion capacitance | At a CMOS output, drain junction capacitances add load even when the gate drives no other cells. |
| VLSI-04.2 | Count squares of wire | For a uniform metal wire, resistance equals sheet resistance times the ratio of length to width. |
| VLSI-04.3 | Model a wire in segments | Dividing a wire into RC segments captures how each upstream resistance delays the charging of downstream capacitances. |
| VLSI-04.4 | Double the wire length | Doubling a uniform wire’s length quadruples its intrinsic RC delay when driver resistance and receiver capacitance are negligible. |

### L05 · Delay estimation

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-05.1 | Model a gate’s effective resistance | An inverter’s effective resistance is the resistance that reproduces its measured delay for a given capacitive load in an RC model. |
| VLSI-05.2 | Weight capacitance by shared resistance | Elmore delay to a node sums each capacitance times the resistance shared by its charging path and the path to that node. |
| VLSI-05.3 | Count the fanout load | For identical receiver pins, each additional receiver adds one pin capacitance to the driver’s load. |
| VLSI-05.4 | Time an inverter transition | With 2 kΩ effective resistance and 10 fF load, a first-order RC model predicts about 14 ps to the 50% crossing. |

### L06 · Logical effort

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-06.1 | Compare gates at equal drive | Logical effort is a gate’s input capacitance relative to an inverter’s input capacitance at equal output drive. |
| VLSI-06.2 | Compute path effort | Path effort multiplies the gates’ logical efforts, the path branching effort, and the ratio of final load to initial input capacitance. |
| VLSI-06.3 | Equalize stage effort | For a fixed chain of gates, equal stage efforts minimize delay in the logical effort model. |
| VLSI-06.4 | Size a three-inverter chain | A three-inverter chain with input capacitances of 1, 4, and 16 fF gives equal stage efforts into a 64 fF load. |

### L07 · Energy and power

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-07.1 | Count charging events | Each full zero-to-one transition draws $CV^2$ of energy from a fixed supply $V$ to charge a load capacitance $C$. |
| VLSI-07.2 | Identify short-circuit current | While the input crosses the inverter’s switching region, both networks can conduct current directly from supply to ground. |
| VLSI-07.3 | Explain leakage below threshold | A transistor biased below threshold still carries subthreshold current, so an idle inverter can consume power. |
| VLSI-07.4 | Estimate a counter bit’s switching power | A 10 fF counter output charging 25 million times per second at 1 V draws 0.25 µW of capacitive switching power. |

### L08 · Cell layout

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-08.1 | Tie the well to supply | In bulk CMOS, an n-well contact ties the PMOS body to the positive supply. |
| VLSI-08.2 | Share diffusion in a NAND | Two series NMOS devices can share one diffusion region for their common internal NAND node. |
| VLSI-08.3 | Align the cell power rails | Placing supply rails at the library’s standard row positions lets abutting cells share continuous metal rails. |
| VLSI-08.4 | Trace a NAND output in Magic | Following the NAND output metal through its contacts in Magic identifies the diffusion regions belonging to that net. |

### L09 · Physical verification

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-09.1 | Check geometry against design rules | Magic flags shapes whose width, spacing, or enclosure violates the process rules. |
| VLSI-09.2 | Extract the layout netlist | Extraction turns recognized device shapes and conductive connections into a transistor netlist. |
| VLSI-09.3 | Compare layout with schematic | Netgen checks whether the extracted transistor network has the same connectivity as the schematic after accounting for equivalent device arrangements. |
| VLSI-09.4 | Find an open NAND output | A missing NAND output contact can satisfy minimum spacing rules yet leave a drain disconnected in the extracted netlist. |

### L10 · Sequential cells

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-10.1 | Pass both logic levels | Parallel NMOS and PMOS switches driven by complementary controls form a transmission gate that passes both logic levels. |
| VLSI-10.2 | Build an edge-triggered register | Opposite clock phases make the master and slave latches transparent in turn, giving the register edge-triggered behavior. |
| VLSI-10.3 | Measure clock-to-Q delay | With data stable before capture, clock-to-Q delay runs from the active clock edge to the corresponding output transition. |
| VLSI-10.4 | Sweep data toward the clock edge | A sweep of data arrival times locates the setup boundary at a specified increase in clock-to-Q delay. |

### L11 · Static timing analysis

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-11.1 | Propagate data arrival time | Adding clock-to-Q, cell, and net delays to the launch edge time gives the arrival time at the capture register’s data pin. |
| VLSI-11.2 | Read setup slack | Setup slack equals the latest permitted arrival time minus the latest predicted data arrival time. |
| VLSI-11.3 | Read hold slack | Hold slack equals the earliest predicted data arrival time minus the earliest permitted arrival time. |
| VLSI-11.4 | Apply setup uncertainty | With 80 ps of setup slack, adding 50 ps of setup uncertainty leaves 30 ps at the same corner. |

### L12 · Standard-cell libraries

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-12.1 | Read a NAND timing arc | A NAND timing arc describes how one input transition changes the output when the other inputs are high. |
| VLSI-12.2 | Index a delay table | A cell delay table uses input transition time and output load capacitance to select a characterized propagation delay. |
| VLSI-12.3 | Select a library corner | A library corner contains timing data characterized for a specified process condition, supply voltage, and temperature. |
| VLSI-12.4 | Interpolate an inverter delay | At fixed slew, a load halfway between two entries with delays of 20 and 30 ps gives 25 ps by linear interpolation. |

### L13 · Logic synthesis

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-13.1 | Map an adder to cells | Technology mapping in Yosys implements the adder’s Boolean functions with gates from the target library. |
| VLSI-13.2 | Calculate mapped cell area | Summing library cell areas over all instances gives the mapped counter’s total cell area. |
| VLSI-13.3 | Map for a timing target | A timing target can favor a shallower adder carry path even when the mapped cells occupy more area. |
| VLSI-13.4 | Check counter equivalence | An equivalence check asks whether the mapped counter can ever disagree with its RTL under the same reset and input assumptions. |

### L14 · Floorplanning

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-14.1 | Orient macros to shorten connections | Facing connected macro pins toward one another can shorten the distance between their endpoints. |
| VLSI-14.2 | Choose a core utilization | At fixed standard-cell area, lowering target utilization increases the placement area allocated to those cells. |
| VLSI-14.3 | Distribute power to cell rows | Power straps connect row rails to the supply grid through parallel current paths that reduce resistive voltage drop. |
| VLSI-14.4 | Budget the block’s placement area | At 60% target utilization, 6,000 µm² of standard cells require 10,000 µm² of available placement area. |

### L15 · Placement

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-15.1 | Estimate wirelength before routing | Half the perimeter of a net’s pin bounding box gives a lower bound on its rectilinear wirelength. |
| VLSI-15.2 | Read a congestion map | A placement congestion map highlights regions where estimated routing demand exceeds available track capacity. |
| VLSI-15.3 | Buffer a long net | A buffer can reduce delay on a long net by isolating downstream capacitance from the original driver. |
| VLSI-15.4 | Compare two block placements | Comparing estimated routing overflow at two core utilizations in OpenROAD shows whether spreading the block’s cells relieves congestion. |

### L16 · Clock-tree synthesis

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-16.1 | Measure clock insertion delay | Clock insertion delay is the propagation time from the clock-tree root to a register’s clock pin. |
| VLSI-16.2 | Measure skew between registers | Clock skew for a register pair is the difference between capture and launch clock arrival times for the same source edge. |
| VLSI-16.3 | Estimate clock switching power | Clock capacitance charges every active cycle, so at fixed voltage and frequency clock switching power scales with that capacitance. |
| VLSI-16.4 | Calculate the hold cost of skew | A 30 ps delay added only to the capture clock reduces same-edge hold slack by 30 ps. |

### L17 · Routing

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-17.1 | Choose routing layers | Preferred routing directions guide horizontal and vertical wire segments onto designated metal layers. |
| VLSI-17.2 | Count tracks across a channel | Channel width and routing pitch bound how many parallel tracks a layer offers before accounting for blockages. |
| VLSI-17.3 | Fit a via between layers | A via needs enough metal enclosure on both connected layers to satisfy process rules. |
| VLSI-17.4 | Find an unusable track | A free track beside a wide power strap can be unusable when a signal wire there would violate minimum spacing. |

### L18 · Post-route analysis

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-18.1 | Extract the routed net | Post-route extraction uses the actual wires and vias to assign resistance and capacitance to each net. |
| VLSI-18.2 | Read slack by timing corner | The smallest reported slack across analyzed corners identifies the limiting corner for a given path and timing check. |
| VLSI-18.3 | Repair a short data path | Adding delay to a short data path pushes its earliest arrival later, improving hold slack. |
| VLSI-18.4 | Check the setup cost of repair | If a hold repair adds 18 ps of data delay at the setup corner, 25 ps of setup slack becomes 7 ps. |

### L19 · Manufacturing test

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-19.1 | Model a stuck-at fault | A single stuck-at fault models one signal as permanently zero or one regardless of its intended value. |
| VLSI-19.2 | Shift state through scan chains | Scan mode connects register stages into a shift path so a tester can load or unload internal state. |
| VLSI-19.3 | Measure stuck-at fault coverage | Stuck-at fault coverage is the fraction of faults in the stated target list detected by the applied patterns. |
| VLSI-19.4 | Expose a stuck-at NAND input | Driving both NAND inputs high makes an input stuck at zero observable as a high output instead of the expected low. |

### L20 · Block closure review

| Video | Title | The one idea |
| --- | --- | --- |
| VLSI-20.1 | Trace the limiting setup path | Tracing OpenSTA’s worst setup path from launch to capture identifies which cell or net contributes the largest delay increment. |
| VLSI-20.2 | Account for the block’s cell area | Summing instance areas after routing includes clock and repair buffers added since synthesis. |
| VLSI-20.3 | Estimate power with counter activity | Annotating the routed counter with representative toggle rates ties its switching power estimate to a specific workload. |
| VLSI-20.4 | Decide whether the block can close | An unresolved post-route spacing violation keeps the block from signoff even when every reported timing check passes. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Sweep a CMOS inverter’s input, load, and supply in ngspice with an open process design kit. Extract noise margins and propagation delays.
- Lay out a NAND cell in Magic. Run design-rule checks and use Netgen to compare the extracted netlist with the schematic.
- Map a counter and an adder with Yosys and a standard-cell library. Use OpenSTA to trace the path that limits the clock period.
- Run a small block through OpenROAD using an installed open platform. Compare congestion and post-route slack at two core utilizations.

## Readings

- Neil H. E. Weste and David Money Harris. *CMOS VLSI Design: A Circuits and Systems Perspective*, 4th edition.
- Jan M. Rabaey, Anantha Chandrakasan, and Borivoje Nikolić. *Digital Integrated Circuits: A Design Perspective*, 2nd edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
