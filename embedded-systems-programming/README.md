# Embedded Systems Programming

For students who have integrated a microcontroller system, this course examines the software between reset and the application. You will write a small bare-metal runtime, implement an interrupt-driven driver, and debug the transition to scheduled tasks on a Cortex-M board.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Embedded systems and edge · Course code: ESP

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Embedded System Design](../embedded-system-design/) supplies microcontroller peripherals, interrupt timing, and scheduling concepts. Be able to use C pointers, structures, and bitwise operations.

## Learning outcomes

- Trace execution from the reset vector to main using the ELF image.
- Write register-level drivers with documented ownership of shared state.
- Implement a bounded buffer for communication between an interrupt and a task.
- Diagnose a Cortex-M exception from the saved processor context.
- Measure stack use, service latency, and the effects of RTOS configuration.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read ESP-LL.V (lecture, video).

### L01 · Cross-compilation

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-01.1 | Select the target triple | The `arm-none-eabi` target triple identifies a bare-metal Arm build using the embedded ABI. |
| ESP-01.2 | Resolve a call across object files | A relocatable object can leave a call to `main` unresolved until the linker finds its definition. |
| ESP-01.3 | Read an ELF section table | The ELF section table shows how many bytes of machine code the compiler placed in `.text`. |
| ESP-01.4 | Disassemble the reset handler | Disassembling `Reset_Handler` with `arm-none-eabi-objdump` reveals the Thumb instructions that implement the startup routine. |

### L02 · Memory maps

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-02.1 | Locate flash and SRAM | The STM32 memory map gives the address range and capacity of each flash and SRAM region. |
| ESP-02.2 | Find a peripheral register | Adding a register’s byte offset to its peripheral’s base address gives the register address. |
| ESP-02.3 | Check register alignment | A register that requires a word-aligned access must have an address divisible by four on Cortex-M. |
| ESP-02.4 | Place the initial stack pointer | For SRAM spanning `0x20000000` through `0x20007FFF`, a descending stack can start at `0x20008000`. |

### L03 · Startup code

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-03.1 | Follow the reset vector | The second vector table word holds the reset handler address with bit zero set for Thumb execution. |
| ESP-03.2 | Copy initialized data | Before calling `main`, the reset handler copies the initial bytes for `.data` from flash to SRAM. |
| ESP-03.3 | Clear zero-initialized storage | Clearing `.bss` gives static integers without explicit initializers their required zero value before C application code runs. |
| ESP-03.4 | Catch a skipped data copy | A GDB breakpoint at `main` lets you compare a writable global in SRAM with its initializer in flash. |

### L04 · Linker scripts

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-04.1 | Collect input sections | A linker script can collect each object file’s code sections into one output section in flash. |
| ESP-04.2 | Give data two addresses | The script gives `.data` a load address in flash and a run address in SRAM. |
| ESP-04.3 | Export a section boundary | A linker symbol at the end of `.bss` gives the startup loop its exclusive stopping address. |
| ESP-04.4 | Trace SRAM use by object | The linker map identifies how many bytes each object file contributes to `.bss` in SRAM. |

### L05 · Embedded C semantics

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-05.1 | Choose a fixed-width integer | A `uint16_t` can represent every unsigned 16-bit timer count exactly. |
| ESP-05.2 | Predict integer promotion | On Cortex-M with 32-bit `int`, subtracting two `uint8_t` values produces an `int` result. |
| ESP-05.3 | Poll a volatile register | Reading a volatile status register in the loop condition makes each polling iteration read the register again. |
| ESP-05.4 | Explain a surprising mask test | On Cortex-M, complementing a `uint8_t` mask of `0xFF` yields an `int` with value −256, so testing for zero fails. |

### L06 · Register-level I/O

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-06.1 | Isolate a status bit | Applying a single-bit mask with bitwise AND isolates one flag in a status register. |
| ESP-06.2 | Acknowledge a write-one-to-clear flag | In a register containing only write-one-to-clear flags, writing the target flag’s mask clears just that flag. |
| ESP-06.3 | Spot a stale register write | A task writing back an old control register value can overwrite a bit that an interrupt just changed. |
| ESP-06.4 | Trace an accidental acknowledgment | Reading two asserted write-one-to-clear flags and writing the value back clears both, even when the handler serviced only one. |

### L07 · GPIO driver design

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-07.1 | Route a peripheral to a pin | The pin’s alternate-function selection connects the chosen peripheral signal to the physical pin. |
| ESP-07.2 | Update GPIO outputs atomically | A single STM32 GPIO set/reset register write changes selected output bits without disturbing neighboring pins. |
| ESP-07.3 | Define pin ownership | A GPIO driver contract names the component allowed to reconfigure each pin. |
| ESP-07.4 | Drive an active-low enable | For an active-low enable output, the driver implements an assert request by clearing the pin’s output bit. |

### L08 · Timers in C

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-08.1 | Set the timer prescaler | With a 48 MHz timer input, an STM32 prescaler register value of 47 produces a 1 MHz counter clock. |
| ESP-08.2 | Trigger a compare interrupt | An output compare match sets the channel flag that requests service when its interrupt is enabled. |
| ESP-08.3 | Compute elapsed ticks across rollover | Unsigned subtraction modulo the counter’s full range gives elapsed ticks for intervals shorter than one full counter period. |
| ESP-08.4 | Time a wrapped acquisition interval | A free-running 16-bit counter advancing from 65530 to 4 measures a ten-tick interval if fewer than 65536 ticks elapsed. |

### L09 · Exception handling

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-09.1 | Read the basic exception frame | On exception entry, Cortex-M stacks R0–R3, R12, LR, the return PC, and xPSR in the basic frame. |
| ESP-09.2 | Locate an interrupt vector | For external interrupt number n, the Cortex-M vector table holds its handler address at entry n + 16. |
| ESP-09.3 | Interpret preemption priorities | A lower numerical preemption priority gives a Cortex-M interrupt greater urgency. |
| ESP-09.4 | Trace a nested timer interrupt | An unmasked timer interrupt at preemption priority 1 can interrupt a UART handler running at preemption priority 3. |

### L10 · Sharing data with interrupts

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-10.1 | Recognize a torn read | A task reading a 64-bit counter in two loads can combine halves from different interrupt updates. |
| ESP-10.2 | Protect a shared snapshot | Masking the updating interrupt across both loads lets a task take one consistent counter snapshot. |
| ESP-10.3 | Assign ring index ownership | In a single-producer, single-consumer UART ring, only the interrupt advances the head and only the consumer advances the tail. |
| ESP-10.4 | Publish a completed ring entry | A release store to the head makes the preceding byte write visible to a consumer that acquires the new head. |

### L11 · A UART driver

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-11.1 | Drain received bytes | The receive handler moves available bytes from the UART receive register into the software ring. |
| ESP-11.2 | Feed the transmitter on demand | Each transmit-ready interrupt lets the handler move the next queued byte into the UART transmit register. |
| ESP-11.3 | Choose a receive overflow policy | A drop-newest policy preserves unread bytes when the receive ring fills. |
| ESP-11.4 | Account for a loopback burst | With seven free ring slots and no consumer reads, ten received loopback bytes increment the drop-newest counter by three. |

### L12 · An I²C transaction driver

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-12.1 | Recognize transaction boundaries | With SCL high, a falling SDA edge signals START and a rising SDA edge signals STOP. |
| ESP-12.2 | Detect an address NACK | SDA remaining high on the ninth clock after the address byte tells the controller that no target acknowledged the address. |
| ESP-12.3 | Bound the transaction wait | One deadline shared across driver states bounds the total time spent waiting for I²C progress. |
| ESP-12.4 | Read a register with repeated START | A repeated START lets the controller switch from writing a register address to reading its value without releasing the bus. |

### L13 · DMA in firmware

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-13.1 | Assign DMA buffer ownership | While DMA owns an acquisition buffer, the consumer waits before accessing its samples. |
| ESP-13.2 | Match alignment to transfer width | DMA configured for aligned halfword memory transfers needs a buffer whose starting address is divisible by two. |
| ESP-13.3 | Hand off a completed buffer | The DMA completion callback identifies which acquisition buffer is ready for the consumer. |
| ESP-13.4 | Find the double-buffer deadline | With two alternating DMA buffers, the consumer has one buffer-fill interval before DMA starts overwriting the completed buffer. |

### L14 · Debugging on target

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-14.1 | Break at main over SWD | A GDB hardware breakpoint through OpenOCD halts the STM32 when execution reaches `main`. |
| ESP-14.2 | Watch a ring index | A hardware write watchpoint on the UART ring head halts the core when code writes that index. |
| ESP-14.3 | Classify a configurable fault | On Cortex-M4, the configurable fault status register records which fault conditions the processor detected. |
| ESP-14.4 | Locate a precise bus fault | For a precise data bus fault, disassembling at the stacked PC identifies the instruction that caused the fault. |

### L15 · RTOS tasks

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-15.1 | Give each thread a stack | A Zephyr consumer thread keeps its active C call frames on its own stack while it waits for samples. |
| ESP-15.2 | Identify runnable threads | A thread waiting for a sample stays outside the ready queue until its wait ends. |
| ESP-15.3 | Resume a suspended call | Restoring a thread’s saved processor context lets it continue from the point where it switched out. |
| ESP-15.4 | Trace the consumer’s first dispatch | When the DMA interrupt wakes a higher-priority consumer, Zephyr can dispatch it on interrupt return if the interrupted thread is preemptible. |

### L16 · RTOS communication

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-16.1 | Pass samples through a message queue | A Zephyr message queue copies each fixed-size sample into queue storage when it must buffer the message. |
| ESP-16.2 | Count completions with a semaphore | While the consumer is busy, a counting semaphore can accumulate DMA completions up to its configured limit. |
| ESP-16.3 | Signal a condition with event bits | A Zephyr event bit lets a thread wait until the driver signals a particular condition. |
| ESP-16.4 | Trace two posts before a wakeup | Posting the same event bit twice before the consumer clears it leaves a single bit set. |

### L17 · Timing and blocking

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-17.1 | Quantize timeouts to ticks | A tick-based timeout can expire only at the clock’s tick granularity. |
| ESP-17.2 | Trace priority inversion | A medium-priority thread can delay a high-priority consumer by preempting the low-priority thread that holds its mutex. |
| ESP-17.3 | Bound an interrupt-masked section | Moving work with an unbounded wait outside an interrupt-masked section removes that wait from the interrupt’s blocking time. |
| ESP-17.4 | Measure time with interrupts masked | A GPIO pulse around an interrupt-masked section estimates how long that section can delay the UART interrupt in a measured run. |

### L18 · Memory discipline

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-18.1 | Budget static storage | A statically allocated receive ring reserves its full byte capacity before the first interrupt arrives. |
| ESP-18.2 | Read a stack high-water mark | The deepest overwritten stack-fill pattern estimates peak stack use during the measured workload. |
| ESP-18.3 | Handle pool exhaustion | A nonblocking allocation from an empty fixed-block pool fails immediately, giving the driver a chance to count the missed sample. |
| ESP-18.4 | Size a sample pool | If four distinct buffers can be queued while DMA owns one more, those simultaneous owners need at least five pool blocks. |

### L19 · Testing firmware

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-19.1 | Fake a peripheral on the host | A UART fake can supply scripted receive bytes to driver code running in a host test. |
| ESP-19.2 | Test ring wraparound with Unity | A Unity test can force both indices to wrap and compare the drained bytes with the original input sequence. |
| ESP-19.3 | Exercise the simulated reset path | A simulated Cortex-M target can execute the linked reset handler and check the SRAM image at entry to `main`. |
| ESP-19.4 | Repeat a board loopback test | Looping UART transmit back to receive on the STM32 lets a regression test check byte order through the real peripheral. |

### L20 · Driver integration

| Video | Title | The one idea |
| --- | --- | --- |
| ESP-20.1 | Enable the producer last | Arming the timer only after DMA has a valid destination prevents the first trigger from reaching an unprepared acquisition path. |
| ESP-20.2 | Find the first missed buffer | Increasing the trigger rate in steps reveals the first tested workload at which the driver reports a missed buffer. |
| ESP-20.3 | Measure maximum service latency | Subtracting callback time from consumer start time for each buffer reveals the longest observed wait for service. |
| ESP-20.4 | Compare losses at two queue depths | Reporting dropped samples per thousand produced at the same trigger rate makes losses comparable across two queue depths. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Build a minimal STM32 firmware image with GNU Arm Embedded tools. Inspect the vector table and linker symbols with objdump and stop at main with GDB and OpenOCD.
- Write a UART receive driver with a bounded ring. Exercise empty, full, and wraparound paths using Unity C tests before a board loopback test.
- Implement a timer-triggered DMA acquisition path. Record completion times and missed buffers while increasing the sample rate.
- Move the data consumer to a Zephyr thread. Compare two queue depths using stack high-water marks, dropped samples, and maximum service latency.

## Readings

- Joseph Yiu. *The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors*, 3rd edition.
- Edward A. Lee and Sanjit A. Seshia. *Introduction to Embedded Systems: A Cyber-Physical Systems Approach*, 2nd edition. [Free online](https://ptolemy.berkeley.edu/books/leeseshia/).

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
