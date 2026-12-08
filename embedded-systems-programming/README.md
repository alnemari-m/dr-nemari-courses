# Embedded Systems Programming

▶ **Lectures on YouTube:** [Embedded Systems Programming playlist](https://www.youtube.com/playlist?list=PLc6fBKGzVxGQ)

For students who have integrated a microcontroller system, this course examines the software between reset and the application. You will write a small bare-metal runtime, implement an interrupt-driven driver, and debug the transition to scheduled tasks on a Cortex-M board.

20 lectures × 90 minutes · 30 hours · English · Track: Embedded systems and edge

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Embedded System Design](../embedded-system-design/) supplies microcontroller peripherals, interrupt timing, and scheduling concepts. Be able to use C pointers, structures, and bitwise operations.

## Learning outcomes

- Trace execution from the reset vector to main using the ELF image.
- Write register-level drivers with documented ownership of shared state.
- Implement a bounded buffer for communication between an interrupt and a task.
- Diagnose a Cortex-M exception from the saved processor context.
- Measure stack use, service latency, and the effects of RTOS configuration.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Cross-compilation | Target triples · Object files · ELF sections |
| 2 | Memory maps | Flash and SRAM regions · Peripheral addresses · Alignment requirements |
| 3 | Startup code | Vector table · Initialized data copy · Zero-initialized storage |
| 4 | Linker scripts | Section placement · Exported symbols · Map-file inspection |
| 5 | Embedded C semantics | Fixed-width integers · Integer promotion · Volatile accesses |
| 6 | Register-level I/O | Bit masks · Write-one-to-clear flags · Read-modify-write hazards |
| 7 | GPIO driver design | Pin multiplexing · Atomic set/reset registers · Driver contracts |
| 8 | Timers in C | Prescaler arithmetic · Compare interrupts · Rollover-safe time differences |
| 9 | Exception handling | Stacked registers · Interrupt vector selection · Priority levels |
| 10 | Sharing data with interrupts | Atomicity · Critical sections · Single-producer rings |
| 11 | A UART driver | Receive interrupts · Transmit queues · Overflow policies |
| 12 | An I²C transaction driver | Start and stop conditions · Acknowledgment errors · Timeout handling |
| 13 | DMA in firmware | Buffer ownership · Completion callbacks · Transfer alignment |
| 14 | Debugging on target | SWD breakpoints · Data watchpoints · Fault status registers |
| 15 | RTOS tasks | Thread stacks · Ready queues · Context switches |
| 16 | RTOS communication | Message queues · Semaphores · Event notification |
| 17 | Timing and blocking | Tick granularity · Priority inversion · Bounded critical sections |
| 18 | Memory discipline | Static allocation · Stack high-water marks · Pool exhaustion |
| 19 | Testing firmware | Host-side peripheral fakes · Simulated target tests · On-board regression |
| 20 | Driver integration | Startup ordering · Stress workloads · Latency and loss reports |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Build a minimal STM32 firmware image with GNU Arm Embedded tools. Inspect the vector table and linker symbols with objdump and stop at main with GDB and OpenOCD.
- Write a UART receive driver with a bounded ring. Exercise empty, full, and wraparound paths using Unity C tests before a board loopback test.
- Implement a timer-triggered DMA acquisition path. Record completion times and missed buffers while increasing the sample rate.
- Move the data consumer to a Zephyr thread. Compare two queue depths using stack high-water marks, dropped samples, and maximum service latency.

## Readings

- Joseph Yiu. *The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors*, 3rd edition.
- Edward A. Lee and Sanjit A. Seshia. *Introduction to Embedded Systems: A Cyber-Physical Systems Approach*, 2nd edition. [Free online](https://ptolemy.berkeley.edu/books/leeseshia/).

---

Part of the Dr. Nemari courses · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
