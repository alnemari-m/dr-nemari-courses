# Engineering with Dr. Nemari

Dr. Mohammed Alnemari teaches 28 university-style courses in English, from digital logic and algorithms to machine learning systems.\
His academic work focuses on computer engineering and edge AI, including TinyML.\
Each course comprises 30 hours of instruction in 20 × 90-minute lectures, free on YouTube.

[Watch the Dr. Nemari channel on YouTube](https://www.youtube.com/@mohammedalnemari7225)

## Suggested learning path

Start with [Data Structures and Algorithms](./data-structures-and-algorithms/) for programming and [Mathematics for Machine Learning](./mathematics-for-machine-learning/) for machine learning. From there, choose a path according to what you want to build. The prerequisites on each course page identify the specific background it uses.

- **Design a processor.** Begin with [Digital Logic Design](./digital-logic-design/), then take [Digital System Design](./digital-system-design/) and [Computer Architecture](./computer-architecture/). Continue to [Advanced Computer Architecture](./advanced-computer-architecture/) to study speculation and multicore systems, or [FPGA Design](./fpga-design/) to implement an RTL design on a board.
- **Deploy a sensor classifier.** After Computer Architecture, take [Embedded System Design](./embedded-system-design/), [Embedded Systems Programming](./embedded-systems-programming/), and [Edge AI](./edge-ai/). [Digital Signal Processing](./digital-signal-processing/) develops the filtering and spectral analysis used in audio and sensor front ends.
- **Build systems software.** Start with [Computer Systems](./computer-systems/), then study [Operating Systems](./operating-systems/) and [Computer Networks](./computer-networks/) before [Distributed Systems](./distributed-systems/). For the compiler path, combine Computer Systems and Data Structures and Algorithms with [Compiler Construction](./compiler-construction/), then bring in [Parallel and GPU Programming](./parallel-and-gpu-programming/) for [Compilers for Machine Learning](./compilers-for-machine-learning/).
- **Train and serve models.** Follow Mathematics for Machine Learning with [Machine Learning](./machine-learning/) and [Deep Learning](./deep-learning/). Branch into [Reinforcement Learning](./reinforcement-learning/) or [Computer Vision](./computer-vision/), or take [LLMs from Scratch](./llms-from-scratch/) followed by [LLM Engineering](./llm-engineering/). [Modern Software Engineering and Programming](./modern-software-engineering-and-programming/) can accompany any path once you can maintain a multi-file program.

## Foundations

![Foundations](assets/tracks/foundations.jpg)

| Course | Description |
| --- | --- |
| [Data Structures and Algorithms](./data-structures-and-algorithms/) | Arrays to graphs, sorting and searching, recursion, dynamic programming, analysing cost. |
| [Mathematics for Machine Learning](./mathematics-for-machine-learning/) | Linear algebra, calculus, probability and optimization: the maths every ML course assumes. |

## Digital design and hardware

![Digital design and hardware](assets/tracks/digital-hardware.jpg)

| Course | Description |
| --- | --- |
| [Digital Logic Design](./digital-logic-design/) | Number systems, Boolean algebra, combinational and sequential circuits, finite-state machines. |
| [Digital System Design](./digital-system-design/) | Datapaths and controllers, RTL design in Verilog, timing, verification of whole systems. |
| [Computer Architecture](./computer-architecture/) | Instruction sets, the single-cycle and pipelined processor, caches, memory and I/O. |
| [Advanced Computer Architecture](./advanced-computer-architecture/) | Out-of-order and superscalar cores, branch prediction, memory hierarchies, multicore, GPUs and accelerators. |
| [VLSI Design](./vlsi-design/) | CMOS transistors to standard cells, layout, timing and power, the path from RTL to silicon. |
| [AI Hardware Accelerators](./ai-hardware-accelerators/) | How TPUs, NPUs and GPUs are built for neural networks: systolic arrays, dataflow, memory bandwidth, quantized arithmetic. |
| [FPGA Design](./fpga-design/) | FPGA fabric, synthesis and place-and-route, timing closure, building real designs on a board. |

## Embedded systems and edge

![Embedded systems and edge](assets/tracks/embedded-edge.jpg)

| Course | Description |
| --- | --- |
| [Embedded System Design](./embedded-system-design/) | Microcontrollers, sensors and actuators, real-time constraints, power, hardware-software co-design. |
| [Embedded Systems Programming](./embedded-systems-programming/) | Bare-metal C, registers and interrupts, drivers, RTOS, debugging on real hardware. |
| [Edge AI](./edge-ai/) | Running neural networks on small devices: quantization, pruning, memory budgets, TinyML deployment. |
| [Digital Signal Processing](./digital-signal-processing/) | Sampling, filters, the FFT, audio and sensor signals, fixed-point DSP on small chips. |
| [Hardware and Embedded Security](./hardware-and-embedded-security/) | Side channels, fault attacks, secure boot, trusted execution, attacking and defending real devices. |

## Systems and compilers

![Systems and compilers](assets/tracks/systems-compilers.jpg)

| Course | Description |
| --- | --- |
| [Computer Systems](./computer-systems/) | How programs really run: data representation, assembly, linking, memory, the machine under the code. |
| [Operating Systems](./operating-systems/) | Processes and threads, scheduling, virtual memory, file systems, concurrency and synchronization. |
| [Computer Networks](./computer-networks/) | From links to the internet: TCP/IP, routing, sockets, network programming, IoT and data-centre networks. |
| [Parallel and GPU Programming](./parallel-and-gpu-programming/) | Threads and SIMD, the GPU memory hierarchy, CUDA kernels, profiling and making code fast. |
| [Distributed Systems](./distributed-systems/) | Consistency, consensus, replication and fault tolerance, and how large models are trained and served across machines. |
| [Compiler Construction](./compiler-construction/) | Lexing, parsing, semantic analysis, intermediate representations, optimization and code generation. |
| [Compilers for Machine Learning](./compilers-for-machine-learning/) | Graph IRs, operator fusion, tiling and scheduling, MLIR, TVM and Triton, from model to kernel. |

## Machine learning and AI

![Machine learning and AI](assets/tracks/machine-learning.jpg)

| Course | Description |
| --- | --- |
| [Machine Learning](./machine-learning/) | Supervised and unsupervised learning, linear models to ensembles, generalization and evaluation. |
| [Deep Learning](./deep-learning/) | Backpropagation, CNNs, RNNs and transformers, training at scale, from the maths to working code. |
| [Reinforcement Learning](./reinforcement-learning/) | MDPs, dynamic programming, Q-learning, policy gradients, actor-critic, deep RL. |
| [Computer Vision](./computer-vision/) | Images as data, CNNs to vision transformers, detection and segmentation, vision on the edge. |
| [LLMs from Scratch](./llms-from-scratch/) | Build a language model end to end: tokenizer, attention, pretraining, fine-tuning, sampling. |
| [LLM Engineering](./llm-engineering/) | Serving and scaling LLMs: retrieval, agents, evaluation, inference optimization, production systems. |

## Software engineering

![Software engineering](assets/tracks/software-engineering.jpg)

| Course | Description |
| --- | --- |
| [Modern Software Engineering and Programming](./modern-software-engineering-and-programming/) | Clean code, design and architecture, testing, version control, CI/CD, working with AI coding tools. |
