# Engineering with Dr. Nemari

Dr. Mohammed Alnemari teaches 28 university-style courses in English, from digital logic and algorithms to machine learning systems.\
His academic work focuses on computer engineering and edge AI, including TinyML.

[Watch Engineering with Dr. Nemari on YouTube](https://www.youtube.com/@DrNemari)

## How a course works

- **20 lectures per course, about one hour each.** Every lecture is four videos of 12–15 minutes, and each video teaches **one idea** you can state afterwards. That is about 20 hours of video per course, plus the labs.
- **Codes.** Every course has a short code, and every video a number: `EDGE-09.2` is Edge AI, lecture 9, video 2. The playlist for each course runs in this order.
- **The family in the room.** The lessons are drawn on a black board with paper-cut characters. Malak asks the simple "why?" or guesses before the answer. Rory, the practical engineer, asks whether it fits on real hardware. Aziz reacts when it clicks. Dr. Nemari explains, works the example and closes with the recap.
- **Recurring moments.** *Predict the next step* (pause and guess before the board moves), *Where it breaks* (the tempting shortcut and why it fails), and *Budget box* (bytes, cycles, gates or FLOPs, counted).
- **A page for every video.** Click a video code in a course table to open its page: the video, a lesson summary and 5–7 practice questions. Each question gives five tries; after the fifth, the answer opens with a full step-by-step explanation and the usual wrong answer explained. Digital Logic Design is complete; the other courses follow as their videos are made.
- **Free.** Videos on YouTube, syllabi, labs and readings here, under CC BY-NC-SA 4.0.

## Suggested learning path

Start with [Data Structures and Algorithms](./data-structures-and-algorithms/) for programming and [Mathematics for Machine Learning](./mathematics-for-machine-learning/) for machine learning. From there, choose a path according to what you want to build. The prerequisites on each course page identify the specific background it uses.

- **Design a processor.** Begin with [Digital Logic Design](./digital-logic-design/), then take [Digital System Design](./digital-system-design/) and [Computer Architecture](./computer-architecture/). Continue to [Advanced Computer Architecture](./advanced-computer-architecture/) to study speculation and multicore systems, or [FPGA Design](./fpga-design/) to implement an RTL design on a board.
- **Deploy a sensor classifier.** After Computer Architecture, take [Embedded System Design](./embedded-system-design/), [Embedded Systems Programming](./embedded-systems-programming/), and [Edge AI](./edge-ai/). [Digital Signal Processing](./digital-signal-processing/) develops the filtering and spectral analysis used in audio and sensor front ends.
- **Build systems software.** Start with [Computer Systems](./computer-systems/), then study [Operating Systems](./operating-systems/) and [Computer Networks](./computer-networks/) before [Distributed Systems](./distributed-systems/). For the compiler path, combine Computer Systems and Data Structures and Algorithms with [Compiler Construction](./compiler-construction/), then bring in [Parallel and GPU Programming](./parallel-and-gpu-programming/) for [Compilers for Machine Learning](./compilers-for-machine-learning/).
- **Train and serve models.** Follow Mathematics for Machine Learning with [Machine Learning](./machine-learning/) and [Deep Learning](./deep-learning/). Branch into [Reinforcement Learning](./reinforcement-learning/) or [Computer Vision](./computer-vision/), or take [LLMs from Scratch](./llms-from-scratch/) followed by [LLM Engineering](./llm-engineering/). [Modern Software Engineering and Programming](./modern-software-engineering-and-programming/) can accompany any path once you can maintain a multi-file program.

## Foundations

![Foundations](assets/tracks/foundations.jpg)

| Code | Course | Description |
| --- | --- | --- |
| `DSA` | [Data Structures and Algorithms](./data-structures-and-algorithms/) | Arrays to graphs, sorting and searching, recursion, dynamic programming, analysing cost. |
| `MML` | [Mathematics for Machine Learning](./mathematics-for-machine-learning/) | Linear algebra, calculus, probability and optimization: the maths every ML course assumes. |

## Digital design and hardware

![Digital design and hardware](assets/tracks/digital-hardware.jpg)

| Code | Course | Description |
| --- | --- | --- |
| `DLD` | [Digital Logic Design](./digital-logic-design/) | Number systems, Boolean algebra, combinational and sequential circuits, finite-state machines. |
| `DSD` | [Digital System Design](./digital-system-design/) | Datapaths and controllers, RTL design in Verilog, timing, verification of whole systems. |
| `CA` | [Computer Architecture](./computer-architecture/) | Instruction sets, the single-cycle and pipelined processor, caches, memory and I/O. |
| `ACA` | [Advanced Computer Architecture](./advanced-computer-architecture/) | Out-of-order and superscalar cores, branch prediction, memory hierarchies, multicore, GPUs and accelerators. |
| `VLSI` | [VLSI Design](./vlsi-design/) | CMOS transistors to standard cells, layout, timing and power, the path from RTL to silicon. |
| `AIHW` | [AI Hardware Accelerators](./ai-hardware-accelerators/) | How TPUs, NPUs and GPUs are built for neural networks: systolic arrays, dataflow, memory bandwidth, quantized arithmetic. |
| `FPGA` | [FPGA Design](./fpga-design/) | FPGA fabric, synthesis and place-and-route, timing closure, building real designs on a board. |

## Embedded systems and edge

![Embedded systems and edge](assets/tracks/embedded-edge.jpg)

| Code | Course | Description |
| --- | --- | --- |
| `ESD` | [Embedded System Design](./embedded-system-design/) | Microcontrollers, sensors and actuators, real-time constraints, power, hardware-software co-design. |
| `ESP` | [Embedded Systems Programming](./embedded-systems-programming/) | Bare-metal C, registers and interrupts, drivers, RTOS, debugging on real hardware. |
| `EDGE` | [Edge AI](./edge-ai/) | Running neural networks on small devices: quantization, pruning, memory budgets, TinyML deployment. |
| `DSP` | [Digital Signal Processing](./digital-signal-processing/) | Sampling, filters, the FFT, audio and sensor signals, fixed-point DSP on small chips. |
| `HWSEC` | [Hardware and Embedded Security](./hardware-and-embedded-security/) | Side channels, fault attacks, secure boot, trusted execution, attacking and defending real devices. |

## Systems and compilers

![Systems and compilers](assets/tracks/systems-compilers.jpg)

| Code | Course | Description |
| --- | --- | --- |
| `CSYS` | [Computer Systems](./computer-systems/) | How programs really run: data representation, assembly, linking, memory, the machine under the code. |
| `OS` | [Operating Systems](./operating-systems/) | Processes and threads, scheduling, virtual memory, file systems, concurrency and synchronization. |
| `NET` | [Computer Networks](./computer-networks/) | From links to the internet: TCP/IP, routing, sockets, network programming, IoT and data-centre networks. |
| `GPU` | [Parallel and GPU Programming](./parallel-and-gpu-programming/) | Threads and SIMD, the GPU memory hierarchy, CUDA kernels, profiling and making code fast. |
| `DIST` | [Distributed Systems](./distributed-systems/) | Consistency, consensus, replication and fault tolerance, and how large models are trained and served across machines. |
| `CC` | [Compiler Construction](./compiler-construction/) | Lexing, parsing, semantic analysis, intermediate representations, optimization and code generation. |
| `MLC` | [Compilers for Machine Learning](./compilers-for-machine-learning/) | Graph IRs, operator fusion, tiling and scheduling, MLIR, TVM and Triton, from model to kernel. |

## Machine learning and AI

![Machine learning and AI](assets/tracks/machine-learning.jpg)

| Code | Course | Description |
| --- | --- | --- |
| `ML` | [Machine Learning](./machine-learning/) | Supervised and unsupervised learning, linear models to ensembles, generalization and evaluation. |
| `DL` | [Deep Learning](./deep-learning/) | Backpropagation, CNNs, RNNs and transformers, training at scale, from the maths to working code. |
| `RL` | [Reinforcement Learning](./reinforcement-learning/) | MDPs, dynamic programming, Q-learning, policy gradients, actor-critic, deep RL. |
| `CV` | [Computer Vision](./computer-vision/) | Images as data, CNNs to vision transformers, detection and segmentation, vision on the edge. |
| `LLMS` | [LLMs from Scratch](./llms-from-scratch/) | Build a language model end to end: tokenizer, attention, pretraining, fine-tuning, sampling. |
| `LLME` | [LLM Engineering](./llm-engineering/) | Serving and scaling LLMs: retrieval, agents, evaluation, inference optimization, production systems. |

## Software engineering

![Software engineering](assets/tracks/software-engineering.jpg)

| Code | Course | Description |
| --- | --- | --- |
| `SWE` | [Modern Software Engineering and Programming](./modern-software-engineering-and-programming/) | Clean code, design and architecture, testing, version control, CI/CD, working with AI coding tools. |
