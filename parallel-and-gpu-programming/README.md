# Parallel and GPU Programming

For C or C++ programmers who can measure a serial program, this course develops parallel implementations for multicore CPUs and GPUs. You will use dependency and memory-traffic estimates to predict speedup, write kernels for irregular as well as dense work, and test the prediction with timing and profiler evidence.

20 lectures × 90 minutes · 30 hours · English · Track: Systems and compilers

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Computer Systems](../computer-systems/) supplies memory layout, caches, and profiling. Be comfortable with C arrays and pointer arithmetic.

## Learning outcomes

- Identify parallel work and bound speedup using work and span.
- Implement race-free CPU loops, reductions, and task decompositions.
- Map a multidimensional iteration space to GPU threads and blocks.
- Reduce memory traffic using coalesced access and tile reuse.
- Report speedup with transfer costs, numerical error, and hardware limits.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Decomposing work | Dependency DAGs · Work and span · Amdahl’s law |
| 2 | Shared-memory threads | Private and shared state · Data races · Thread lifecycle |
| 3 | Parallel loops | OpenMP work sharing · Static and dynamic scheduling · Load balance |
| 4 | Synchronization | Atomic updates · Barriers · Lock contention |
| 5 | CPU locality | False sharing · Cache blocking · NUMA placement |
| 6 | SIMD execution | Vector lanes · Alignment · Masked tails |
| 7 | GPU execution | SIMT warps · Thread blocks · Streaming multiprocessors |
| 8 | Launching kernels | Grid indexing · Bounds checks · Host/device transfers |
| 9 | GPU memory hierarchy | Registers · Shared memory · Global memory |
| 10 | Memory access patterns | Coalesced transactions · Stride effects · Shared-memory bank conflicts |
| 11 | Tiled matrix multiplication | Tile ownership · Cooperative loads · Boundary masking |
| 12 | Occupancy and latency | Register pressure · Active warps · Instruction-level parallelism |
| 13 | Parallel reduction | Tree reduction · Warp-level exchange · Floating-point order |
| 14 | Prefix sums | Upsweep and downsweep · Block totals · Stream compaction |
| 15 | Stencils | Halo regions · Boundary conditions · Temporal reuse |
| 16 | Histograms | Atomic collisions · Per-block privatization · Merging bins |
| 17 | Sparse computation | Compressed sparse rows · Row-length imbalance · Segmented work distribution |
| 18 | Overlapping execution | Streams · Pinned host memory · Copy and compute dependencies |
| 19 | Performance models | Roofline bounds · Achieved bandwidth · Kernel versus end-to-end timing |
| 20 | Portability study | Problem-size scaling · CPU/GPU crossover · Tolerance-based validation |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Parallelize a histogram with GCC and OpenMP. Compare shared atomics and thread-private bins under uniform and skewed inputs.
- Implement a naive GPU matrix product and a shared-memory tiled version using CUDA or HIP. Validate partial tiles against a CPU reference.
- Write a two-level parallel scan and use it to compact an array. Check empty inputs, non-power-of-two lengths, and ordering against NumPy.
- Profile a stencil with ROCm tools on AMD hardware or Nsight Compute on NVIDIA hardware. Report transferred bytes, kernel time, and end-to-end time across input sizes.

## Readings

- Wen-mei W. Hwu, David B. Kirk, and Izzat El Hajj. *Programming Massively Parallel Processors: A Hands-on Approach*, 4th edition.
- Peter S. Pacheco. *An Introduction to Parallel Programming*, 1st edition.

---

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
