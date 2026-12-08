# Embedded System Design

▶ **Lectures on YouTube:** [Embedded System Design playlist](https://www.youtube.com/playlist?list=PLeV5zCO3wuPI)

For students who know processor fundamentals, this course develops a sensor instrument from its physical input to its scheduled output. You will choose peripherals, allocate time and energy budgets, and test whether an implementation on a microcontroller meets a measurable system requirement.

20 lectures × 90 minutes · 30 hours · English · Track: Embedded systems and edge

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Computer Architecture](../computer-architecture/) supplies processor execution, memory-mapped I/O, and interrupts. Basic C and elementary circuit analysis are assumed.

## Learning outcomes

- Convert a physical measurement requirement into sampling and resolution limits.
- Select peripheral interfaces using bandwidth, latency, and pin constraints.
- Bound the response time of a small periodic task set.
- Budget energy per sample from active and sleep currents.
- Validate an integrated sensing system against its timing and accuracy requirements.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Defining the instrument | Measurand and range · End-to-end deadline · Acceptance criteria |
| 2 | Microcontroller selection | Flash and SRAM budgets · Peripheral counts · Clock and sleep modes |
| 3 | Connecting digital pins | Voltage compatibility · Pull resistors · Input hysteresis |
| 4 | Sampling physical signals | Aliasing · Analog bandwidth · Anti-alias filters |
| 5 | Analog-to-digital conversion | Reference voltage · Quantization step · Acquisition time |
| 6 | Calibration and uncertainty | Offset and gain · Repeatability · Error propagation |
| 7 | Timers and capture | Prescaler selection · Counter rollover · Timestamp resolution |
| 8 | Pulse-width modulation | Duty-cycle resolution · Update frequency · Output filtering |
| 9 | Serial links | UART framing · SPI chip select · I²C addressing and pull-ups |
| 10 | Interrupt-driven acquisition | Service latency · Priority ordering · Missed-event accounting |
| 11 | DMA and buffering | Peripheral requests · Ping-pong buffers · Overrun detection |
| 12 | System models | Statecharts · Timed events · Transition guards |
| 13 | Periodic tasks | Periods and deadlines · Release jitter · Execution-time bounds |
| 14 | Scheduling analysis | Fixed priorities · Preemption · Worst-case response time |
| 15 | Resource contention | Blocking time · Priority inversion · Priority inheritance |
| 16 | Low-power design | Duty cycling · Wake latency · Energy per measurement |
| 17 | Hardware–software partitioning | Timer offload · DMA versus CPU copies · Transfer overhead |
| 18 | Reliability mechanisms | Watchdogs · Brownout reset · Persistent reset cause |
| 19 | System validation | Reference stimuli · Timing instrumentation · Measurement uncertainty |
| 20 | Instrument acceptance | Calibration residuals · Deadline traces · Projected battery life |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Use the Arduino core on an open-hardware-compatible microcontroller board to sample a potentiometer. Fit a two-point calibration in NumPy and report residual error.
- Generate PWM and capture its edges with a second timer. Use sigrok with a supported logic analyzer to check period and duty cycle.
- Build a periodic sensor logger with Zephyr. Add a competing task, trace completion times, and compare the longest observed latency with your bound.
- Measure active and sleep intervals on the logger. Combine the trace with current measurements or labeled data-sheet estimates to calculate energy per reading.

## Readings

- Edward A. Lee and Sanjit A. Seshia. *Introduction to Embedded Systems: A Cyber-Physical Systems Approach*, 2nd edition. [Free online](https://ptolemy.berkeley.edu/books/leeseshia/).
- Joseph Yiu. *The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors*, 3rd edition.

---

Part of the Dr. Nemari courses · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
