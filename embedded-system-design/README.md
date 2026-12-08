# Embedded System Design

For students who know processor fundamentals, this course develops a sensor instrument from its physical input to its scheduled output. You will choose peripherals, allocate time and energy budgets, and test whether an implementation on a microcontroller meets a measurable system requirement.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Embedded systems and edge · Course code: ESD

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Computer Architecture](../computer-architecture/) supplies processor execution, memory-mapped I/O, and interrupts. Basic C and elementary circuit analysis are assumed.

## Learning outcomes

- Convert a physical measurement requirement into sampling and resolution limits.
- Select peripheral interfaces using bandwidth, latency, and pin constraints.
- Bound the response time of a small periodic task set.
- Budget energy per sample from active and sleep currents.
- Validate an integrated sensing system against its timing and accuracy requirements.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read ESD-LL.V (lecture, video).

### L01 · Defining the instrument

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-01.1 | Name the measurand | For a logger measuring potentiometer output, the measurand is the voltage between the wiper and ground. |
| ESD-01.2 | Specify the input range | The input range states the lowest and highest voltages over which the instrument must meet its accuracy requirement. |
| ESD-01.3 | Set the reporting deadline | A deadline measured from the sampling trigger to the logged result includes acquisition, processing, and output time. |
| ESD-01.4 | Write a voltage acceptance criterion | At a 1.000 V reference input, a ±10 mV tolerance admits readings from 0.990 V through 1.010 V. |

### L02 · Microcontroller selection

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-02.1 | Budget flash from the firmware image | The firmware image must fit in the flash available to the application after reserved regions are excluded. |
| ESD-02.2 | Budget peak SRAM use | Peak SRAM use includes every buffer and task stack that must coexist with the logger’s other live data. |
| ESD-02.3 | Count usable peripheral channels | Two required peripherals may both be present yet unusable together if their signals need the same pin. |
| ESD-02.4 | Check the logger’s wake timer | A logger that wakes on a timer needs a sleep mode that keeps the timer and its clock running. |

### L03 · Connecting digital pins

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-03.1 | Check output levels against input limits | A direct connection needs guaranteed output levels that satisfy the receiver’s logic thresholds and stay within its operating voltage limits. |
| ESD-03.2 | Bias an undriven input | A pull resistor sets the default logic level when no device actively drives the line. |
| ESD-03.3 | Read a hysteretic input | After a rising signal crosses a Schmitt input’s upper threshold, the input stays high until the signal crosses the lower threshold. |
| ESD-03.4 | Test a pull-up against leakage | With 10 µA leakage to ground, a 100 kΩ pull-up to 3.3 V leaves only 2.3 V at the pin. |

### L04 · Sampling physical signals

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-04.1 | Recognize an alias | Different analog frequencies can produce identical sample sequences when sampled at uniform intervals. |
| ESD-04.2 | Relate bandwidth to sampling rate | A baseband signal limited to frequencies below half the sampling rate can be reconstructed from ideal uniform samples. |
| ESD-04.3 | Filter before sampling | An analog anti-alias filter must attenuate frequencies that would fold into the measurement band before they reach the sampler. |
| ESD-04.4 | Locate an aliased tone | A 700 Hz sinusoid sampled at 1,000 samples per second appears at 300 Hz in the baseband spectrum. |

### L05 · Analog-to-digital conversion

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-05.1 | Trace the voltage reference | An ideal ADC spanning ground to its reference encodes the input voltage as a fraction of that reference. |
| ESD-05.2 | Calculate one quantization step | An ideal 12-bit ADC with a 4.096 V input span has a nominal code width of 1 mV. |
| ESD-05.3 | Allow the sampling capacitor to settle | Higher source resistance requires a longer acquisition interval to charge the ADC sampling capacitor to the same accuracy. |
| ESD-05.4 | Check the potentiometer at midtravel | At midtravel, a 10 kΩ linear potentiometer across ideal supply rails presents 2.5 kΩ of source resistance to the ADC. |

### L06 · Calibration and uncertainty

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-06.1 | Fit a two-point calibration | Two distinct reference voltages and their corresponding ADC codes determine the slope and intercept of a linear calibration. |
| ESD-06.2 | Measure repeatability at fixed input | The spread of repeated readings at one stable voltage measures repeatability under the test conditions. |
| ESD-06.3 | Propagate uncertainty through the calibration | With fixed calibration coefficients, the voltage standard deviation equals the code standard deviation times the magnitude of the fitted slope. |
| ESD-06.4 | Check the fit between endpoints | If the fit reports 1.520 V at an independent 1.500 V reference, the calibrated reading is 20 mV high there. |

### L07 · Timers and capture

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-07.1 | Choose the timer prescaler | Dividing the timer clock by a larger factor extends the interval before rollover at the cost of coarser timestamps. |
| ESD-07.2 | Timestamp an edge in hardware | Input capture latches the counter on the selected edge, so interrupt service latency does not shift the captured timestamp. |
| ESD-07.3 | Subtract timestamps across rollover | For an up-counter, subtraction modulo the counter range gives elapsed ticks when the interval is shorter than one counter cycle. |
| ESD-07.4 | Measure a pulse across rollover | At 1 MHz, a 16-bit up-counter capturing rising and falling edges at 65,530 and 14 measures a 20 µs high pulse. |

### L08 · Pulse-width modulation

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-08.1 | Find the duty-cycle step | For edge-aligned PWM with 100 timer ticks per period, moving the compare edge by one tick changes duty by one percentage point. |
| ESD-08.2 | Time the duty update | A buffered compare register loaded once per PWM period limits duty updates to one per period. |
| ESD-08.3 | Filter the PWM output | Lowering the output filter’s cutoff reduces PWM ripple at the cost of slower settling after a duty change. |
| ESD-08.4 | Measure duty from a trace | On a sigrok trace, a 25 µs high pulse in a 100 µs period gives a 25% duty cycle. |

### L09 · Serial links

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-09.1 | Count UART frame bits | With one start bit, eight data bits, no parity, and one stop bit, each UART byte occupies ten bit periods. |
| ESD-09.2 | Select an SPI peripheral | On an SPI bus with separate chip selects, asserting one peripheral’s select directs the transfer to that peripheral. |
| ESD-09.3 | Read a seven-bit I²C address | The first byte after START carries the seven-bit I²C address followed by the read/write bit. |
| ESD-09.4 | Measure the I²C rise time | Comparing measured rise time with the I²C mode limit tests whether the pull-ups charge the bus capacitance fast enough. |

### L10 · Interrupt-driven acquisition

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-10.1 | Measure interrupt service latency | Interrupt service latency is the interval from the interrupt request to the start of its service routine. |
| ESD-10.2 | Assign acquisition interrupt priority | Giving acquisition a higher preemption priority lets it interrupt a lower-priority handler while acquisition interrupts are enabled. |
| ESD-10.3 | Account for missed events | Once pending work has drained, comparing a hardware event count with the number serviced reveals how many events went unhandled. |
| ESD-10.4 | Trace edges sharing one pending bit | Three edges arriving before a single pending bit is cleared leave the handler with only one indication to service. |

### L11 · DMA and buffering

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-11.1 | Trigger DMA from the ADC | A conversion-complete request can trigger DMA to copy the ADC result into memory without a per-sample interrupt handler. |
| ESD-11.2 | Alternate buffer ownership | Ping-pong buffering gives the logger one completed buffer to process while DMA fills the other. |
| ESD-11.3 | Detect a buffer overrun | If DMA starts refilling a buffer that the logger still owns, the logger has overrun its processing window. |
| ESD-11.4 | Calculate the buffer reuse deadline | At 8,000 samples per second, alternating 64-sample buffers give the logger 8 ms to release each completed buffer. |

### L12 · System models

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-12.1 | Model acquisition states | A statechart makes the logger’s response to a trigger depend on whether it is idle or already sampling. |
| ESD-12.2 | Model a conversion timeout | A timed event lets the logger leave its waiting state when a conversion takes too long. |
| ESD-12.3 | Guard a transition | A transition guarded by buffer availability can fire on a sample request only when a buffer is free. |
| ESD-12.4 | Trace a late conversion | If a timeout moves the logger into a fault state that ignores completion events, a late conversion cannot publish a reading. |

### L13 · Periodic tasks

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-13.1 | Set the sampling task period | The task period sets the spacing between nominal releases, even when individual jobs finish at different times. |
| ESD-13.2 | Specify a relative deadline | A relative deadline of 3 ms gives a job 3 ms from its release to finish. |
| ESD-13.3 | Bound release jitter | With releases delayed by up to 1 ms, a logger job nominally released at 20 ms can become ready at 21 ms. |
| ESD-13.4 | Bound the logger’s execution time | An execution-time bound must cover the logger’s buffer-flush path even when timing traces exercise only ordinary writes. |

### L14 · Scheduling analysis

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-14.1 | Assign fixed priorities | On one core, a preemptive fixed-priority scheduler selects the highest-priority ready task whenever priorities differ. |
| ESD-14.2 | Account for preemption | When acquisition preempts the logger, time spent running acquisition counts toward the logger’s response time. |
| ESD-14.3 | Bound worst-case response time | Without blocking or jitter, each response estimate adds higher-priority demand during the previous estimate’s interval to the logger’s worst-case execution time. |
| ESD-14.4 | Trace two acquisition releases | With simultaneous releases, a 5 ms logger job takes 7 ms if higher-priority acquisition runs 1 ms every 4 ms. |

### L15 · Resource contention

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-15.1 | Identify mutex blocking time | Acquisition can become blocked when it requests a mutex that the lower-priority logger still holds. |
| ESD-15.2 | Trace priority inversion | A medium-priority task can prolong acquisition’s wait by preempting the low-priority logger while it holds the required mutex. |
| ESD-15.3 | Apply priority inheritance | Priority inheritance temporarily raises the mutex owner’s priority so an intervening medium-priority task cannot delay its release. |
| ESD-15.4 | Measure blocking under priority inheritance | If the logger holds a mutex across a 2 ms transfer, acquisition can still wait for that transfer under priority inheritance. |

### L16 · Low-power design

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-16.1 | Calculate the active duty cycle | The logger’s active duty cycle is its total active time divided by the measurement period. |
| ESD-16.2 | Budget wake latency | The wake request must precede the required sampling instant by enough time for the sleeping hardware to become ready. |
| ESD-16.3 | Integrate energy over one reading | At constant supply voltage, energy per reading equals voltage times the area under the current trace over one measurement period. |
| ESD-16.4 | Calculate energy per logger reading | At 3 V, spending 1 ms at 10 mA and 99 ms at 10 µA costs 32.97 µJ per reading. |

### L17 · Hardware–software partitioning

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-17.1 | Move sample triggers into hardware | A timer can issue periodic ADC triggers without running an interrupt handler for each trigger. |
| ESD-17.2 | Compare CPU and DMA copies | DMA replaces the CPU’s per-item load and store operations with transfers performed by the DMA controller. |
| ESD-17.3 | Account for transfer overhead | A fixed CPU cost for DMA setup and completion consumes more cycles per sample in shorter blocks. |
| ESD-17.4 | Find when DMA saves CPU cycles | If DMA costs 24 CPU cycles per block and copying costs four per byte, DMA first saves CPU time at seven bytes. |

### L18 · Reliability mechanisms

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-18.1 | Tie watchdog service to progress | Servicing the watchdog only after a reading is logged lets it reset the instrument if logging stalls beyond the timeout. |
| ESD-18.2 | Set the brownout reset threshold | The brownout detector must trigger reset before falling supply voltage takes the processor outside its specified operating range. |
| ESD-18.3 | Preserve the reset cause | Copying reset-cause flags into a persistent log before clearing them preserves the hardware’s record of the reset. |
| ESD-18.4 | Test a stalled logger | Stalling the logging task while timer interrupts continue tests whether watchdog service depends on logger progress. |

### L19 · System validation

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-19.1 | Apply a reference stimulus | A known voltage applied at the instrument input tests the complete measurement path from the input pin to the logged reading. |
| ESD-19.2 | Mark the timing endpoints | Capturing the sampling trigger and a GPIO marker at log completion on one timebase measures end-to-end latency. |
| ESD-19.3 | Include reference uncertainty | Uncertainty in the applied reference voltage contributes to uncertainty in the reported measurement error. |
| ESD-19.4 | Judge a borderline measurement | A measured error of 9 mV with ±3 mV uncertainty spans both sides of a 10 mV tolerance limit. |

### L20 · Instrument acceptance

| Video | Title | The one idea |
| --- | --- | --- |
| ESD-20.1 | Evaluate calibration residuals | The largest absolute residual at independent test voltages gives the worst observed calibration error among those points. |
| ESD-20.2 | Check deadlines against the trace | Pairing each sampling trigger with its log completion exposes individual deadline misses that average latency can hide. |
| ESD-20.3 | Project logger battery life | Dividing usable battery capacity in ampere-hours by mean battery current in amperes projects operating life in hours for the measured duty cycle. |
| ESD-20.4 | Decide whether the instrument passes | A logger that meets its accuracy and battery-life targets still fails acceptance if one recorded reading misses its hard deadline. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Use the Arduino core on an open-hardware-compatible microcontroller board to sample a potentiometer. Fit a two-point calibration in NumPy and report residual error.
- Generate PWM and capture its edges with a second timer. Use sigrok with a supported logic analyzer to check period and duty cycle.
- Build a periodic sensor logger with Zephyr. Add a competing task, trace completion times, and compare the longest observed latency with your bound.
- Measure active and sleep intervals on the logger. Combine the trace with current measurements or labeled data-sheet estimates to calculate energy per reading.

## Readings

- Edward A. Lee and Sanjit A. Seshia. *Introduction to Embedded Systems: A Cyber-Physical Systems Approach*, 2nd edition. [Free online](https://ptolemy.berkeley.edu/books/leeseshia/).
- Joseph Yiu. *The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors*, 3rd edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
