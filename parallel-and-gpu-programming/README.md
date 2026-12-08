# Parallel and GPU Programming

For C or C++ programmers who can measure a serial program, this course develops parallel implementations for multicore CPUs and GPUs. You will use dependency and memory-traffic estimates to predict speedup, write kernels for irregular as well as dense work, and test the prediction with timing and profiler evidence.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Systems and compilers · Course code: GPU

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Computer Systems](../computer-systems/) supplies memory layout, caches, and profiling. Be comfortable with C arrays and pointer arithmetic.

## Learning outcomes

- Identify parallel work and bound speedup using work and span.
- Implement race-free CPU loops, reductions, and task decompositions.
- Map a multidimensional iteration space to GPU threads and blocks.
- Reduce memory traffic using coalesced access and tile reuse.
- Report speedup with transfer costs, numerical error, and hardware limits.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read GPU-LL.V (lecture, video).

### L01 · Decomposing work

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-01.1 | Draw a dependency DAG | An edge in a dependency DAG means the successor must wait for the predecessor to finish. |
| GPU-01.2 | Bound runtime from total work | If the total work is W, then P identical processors need at least W/P time to complete it. |
| GPU-01.3 | Find the critical path | Even with unlimited processors, runtime is at least the duration of the longest dependency path. |
| GPU-01.4 | Apply Amdahl’s law | If a serial histogram merge takes one tenth of the original runtime, accelerating only accumulation limits speedup to tenfold. |

### L02 · Shared-memory threads

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-02.1 | Trace a private pointer | Giving each worker a private copy of a pointer still leaves all copies pointing to the same array. |
| GPU-02.2 | Identify a data race | Two threads incrementing the same ordinary histogram bin without synchronization cause a C++ data race. |
| GPU-02.3 | Pass arguments to a worker | An argument passed by address to a worker must stay alive until the worker finishes using it. |
| GPU-02.4 | Join workers before merging | After joining all workers, the parent can safely read their completed private histograms to merge the bins. |

### L03 · Parallel loops

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-03.1 | Distribute iterations with OpenMP | An OpenMP worksharing loop assigns each logical iteration to exactly one thread in the team. |
| GPU-03.2 | Assign static chunks | With a specified static chunk size, OpenMP assigns successive chunks to threads in round-robin order. |
| GPU-03.3 | Schedule chunks dynamically | With dynamic scheduling, a thread requests another chunk when it finishes its current one. |
| GPU-03.4 | Measure sparse row imbalance | Counting nonzeros processed by each thread exposes load imbalance that equal row counts can hide. |

### L04 · Synchronization

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-04.1 | Make a bin increment atomic | An atomic increment prevents concurrent increments to the same histogram bin from losing counts. |
| GPU-04.2 | Separate phases with a barrier | A barrier holds each participating thread until all participants have reached the end of the current phase. |
| GPU-04.3 | Trace contention on one lock | A single lock around histogram updates serializes increments even when threads target different bins. |
| GPU-04.4 | Measure contention under skew | Timing the same number of atomic increments under uniform and skewed inputs shows how concentrating updates affects throughput. |

### L05 · CPU locality

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-05.1 | Recognize false sharing | Threads writing separate counters on the same cache line can repeatedly invalidate each other’s copies. |
| GPU-05.2 | Block a matrix loop | Working on cache-sized matrix tiles lets a core reuse elements before their cache lines are evicted. |
| GPU-05.3 | Predict NUMA page placement | Under a first-touch NUMA policy, the thread that first writes a new page influences where its physical memory resides. |
| GPU-05.4 | Measure false sharing | A drop in cache-line transfers after padding per-thread counters onto separate lines is evidence of false sharing. |

### L06 · SIMD execution

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-06.1 | Map array elements to lanes | One vector instruction can add several pairs of array elements, one pair per active lane. |
| GPU-06.2 | Check matrix row alignment | With an aligned matrix base, row starts stay aligned when the byte stride is a multiple of the required alignment. |
| GPU-06.3 | Mask the final vector | Masked memory operations exclude out-of-range lanes from loads and stores in the final vector iteration. |
| GPU-06.4 | Count useful lanes | Processing 18 elements in eight-lane vectors uses 18 of the 24 lane slots across three iterations. |

### L07 · GPU execution

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-07.1 | Trace a SIMT warp | A warp issues a common instruction to its active lanes. |
| GPU-07.2 | Cooperate within a thread block | Threads in a block can exchange values through shared memory by placing a block barrier between writes and reads. |
| GPU-07.3 | Place blocks on multiprocessors | Each block runs on one streaming multiprocessor, which can host several blocks when resources permit. |
| GPU-07.4 | Trace a divergent branch | When lanes in a warp take different branch paths, each path executes with only its participating lanes active. |

### L08 · Launching kernels

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-08.1 | Map a grid to matrix coordinates | Along each matrix axis, the global coordinate equals the block index times the block dimension plus the local thread index. |
| GPU-08.2 | Guard the grid edges | An elementwise kernel checks row and column bounds before accessing a matrix when the grid extends past its edges. |
| GPU-08.3 | Transfer input to the device | With separate host and device allocations, a host-to-device copy populates the buffer the kernel will read. |
| GPU-08.4 | Time an asynchronous launch | A host timer stopped immediately after an asynchronous launch can miss most of the kernel’s execution. |

### L09 · GPU memory hierarchy

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-09.1 | Keep an accumulator in registers | A thread can reuse a register-resident partial sum across loop iterations without loading it from memory. |
| GPU-09.2 | Stage values in shared memory | Staging a tile in shared memory lets threads in a block reuse values loaded from global memory. |
| GPU-09.3 | Pass results through global memory | A global memory buffer can carry results from one kernel to the next when the launches are ordered. |
| GPU-09.4 | Identify a register spill | A CUDA register spill to local memory turns a register access into a memory access that can miss in cache. |

### L10 · Memory access patterns

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-10.1 | Coalesce neighboring word accesses | Adjacent, aligned word accesses across a warp can share global memory transactions. |
| GPU-10.2 | Trace a strided warp load | Increasing the stride between lanes can leave fewer useful words in each fetched memory segment. |
| GPU-10.3 | Identify a shared-memory bank conflict | When lanes request distinct words from one shared-memory bank, serving the requests can take multiple cycles. |
| GPU-10.4 | Pad a shared matrix tile | Padding a tile from 32 to 33 words per row distributes column accesses across 32 interleaved word-wide banks. |

### L11 · Tiled matrix multiplication

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-11.1 | Assign an output tile | Each block owns one output tile and accumulates its dot products across tiles of the inner dimension. |
| GPU-11.2 | Load input tiles cooperatively | After threads cooperatively load an input tile, a block barrier makes the full tile available to every consuming thread. |
| GPU-11.3 | Reuse tile storage safely | A barrier after the multiply step prevents early threads from overwriting shared inputs that slower threads still need. |
| GPU-11.4 | Multiply a partial tile | In the final inner-dimension tile, substituting zeros for out-of-range inputs preserves each dot product without reading beyond either matrix. |

### L12 · Occupancy and latency

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-12.1 | Count resident warps | Occupancy is the number of resident warps divided by the hardware maximum on a streaming multiprocessor. |
| GPU-12.2 | Budget registers per block | Increasing registers per thread can reduce the number of blocks that fit in a multiprocessor’s register file. |
| GPU-12.3 | Exploit instruction-level parallelism | A warp can issue an independent instruction while a previously issued load is waiting for data. |
| GPU-12.4 | Explain stalls at full occupancy | If every resident warp awaits a load result before it can proceed, even full occupancy leaves the scheduler without a ready warp. |

### L13 · Parallel reduction

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-13.1 | Build a reduction tree | Pairwise addition reduces the number of partial sums by about half at each level of the tree. |
| GPU-13.2 | Exchange partial sums within a warp | A shuffle lets a lane read a participating partner’s partial sum without staging it in shared memory. |
| GPU-13.3 | Combine block reductions | Writing one partial sum per block turns a grid-wide reduction into a smaller reduction for the next kernel. |
| GPU-13.4 | Regroup three floating-point values | With binary32 round-to-nearest arithmetic, `(10⁸ + 1) − 10⁸` yields zero because the first addition rounds away the one. |

### L14 · Prefix sums

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-14.1 | Build segment totals in the upsweep | The upsweep builds a tree in which each parent stores the sum of its two child segments. |
| GPU-14.2 | Propagate prefixes in the downsweep | Starting with zero at the root, the downsweep gives each segment the sum of all elements to its left. |
| GPU-14.3 | Offset each block’s local scan | Adding the sum of preceding block totals to each local exclusive prefix yields the corresponding global exclusive prefix. |
| GPU-14.4 | Compact a flagged array | The exclusive scan of binary keep flags gives each retained element its destination index in original order. |

### L15 · Stencils

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-15.1 | Size a stencil halo | The stencil’s reach determines how many layers of neighboring cells a block needs beyond its output tile. |
| GPU-15.2 | Apply a periodic boundary | For a periodic boundary, an out-of-range stencil neighbor wraps to the opposite side of the domain. |
| GPU-15.3 | Reuse values across time steps | Computing successive time steps from on-chip intermediate values avoids writing and rereading those intermediates in global memory. |
| GPU-15.4 | Trace a two-step stencil | Two steps of a radius-one stencil need a two-cell halo to compute an interior output tile independently of neighboring blocks. |

### L16 · Histograms

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-16.1 | Trace collisions at a hot bin | Atomic increments targeting one hot bin contend even when all other bins are idle. |
| GPU-16.2 | Privatize bins per block | Giving each block its own histogram limits contention during accumulation to threads within that block. |
| GPU-16.3 | Merge block histograms by bin | Each final bin is the sum of the corresponding counts across all block-private histograms. |
| GPU-16.4 | Measure privatization overhead | With many bins and few samples per block, clearing and merging private bins can take longer than direct global updates. |

### L17 · Sparse computation

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-17.1 | Decode compressed sparse rows | Consecutive row offsets delimit each sparse row’s entries in the column-index and value arrays. |
| GPU-17.2 | Trace unequal row lengths | Assigning one row per thread makes a warp’s row loop run until its longest row finishes. |
| GPU-17.3 | Divide work by nonzero count | Partitioning the nonzero array into equal segments balances entry counts even when a segment boundary splits a row. |
| GPU-17.4 | Reassemble a split row | Summing a split row’s partial dot products recovers that row’s entry in the matrix-vector product. |

### L18 · Overlapping execution

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-18.1 | Order operations in a stream | A kernel submitted after an input copy in the same stream waits for that copy to finish. |
| GPU-18.2 | Pin host buffers | Pinned host storage lets a DMA engine transfer a buffer without staging it through a separate page-locked allocation. |
| GPU-18.3 | Express a cross-stream dependency | A compute stream can wait on an event recorded after its input transfer in a separate copy stream. |
| GPU-18.4 | Pipeline two chunks | On hardware supporting concurrent copy and compute, transferring the next chunk into a separate buffer can overlap the current chunk’s kernel. |

### L19 · Performance models

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-19.1 | Bound throughput with the roofline | The roofline bounds throughput by the smaller of peak compute throughput and memory bandwidth times arithmetic intensity. |
| GPU-19.2 | Measure achieved DRAM bandwidth | Dividing the total measured DRAM bytes read and written by kernel time gives achieved DRAM bandwidth. |
| GPU-19.3 | Time a stencil kernel | Recording device timestamps before and after a stencil kernel in the same stream gives its elapsed device time. |
| GPU-19.4 | Calculate end-to-end stencil speedup | End-to-end stencil speedup compares CPU and GPU runtimes measured from host input availability until the output is ready on the host. |

### L20 · Portability study

| Video | Title | The one idea |
| --- | --- | --- |
| GPU-20.1 | Compare throughput across matrix sizes | For an N-by-N matrix product, dividing roughly 2N³ floating-point operations by elapsed time gives throughput at that size. |
| GPU-20.2 | Locate the CPU/GPU crossover | The crossover is the problem size where the faster end-to-end implementation switches between CPU and GPU. |
| GPU-20.3 | Compare results within tolerance | A combined absolute and relative tolerance allows small absolute errors near zero and scales the allowance for larger reference values. |
| GPU-20.4 | Test a partial matrix tile | Comparing a 17-by-17 product using 16-by-16 tiles against a CPU reference tests boundary masking in both matrix dimensions. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Parallelize a histogram with GCC and OpenMP. Compare shared atomics and thread-private bins under uniform and skewed inputs.
- Implement a naive GPU matrix product and a shared-memory tiled version using CUDA or HIP. Validate partial tiles against a CPU reference.
- Write a two-level parallel scan and use it to compact an array. Check empty inputs, non-power-of-two lengths, and ordering against NumPy.
- Profile a stencil with ROCm tools on AMD hardware or Nsight Compute on NVIDIA hardware. Report transferred bytes, kernel time, and end-to-end time across input sizes.

## Readings

- Wen-mei W. Hwu, David B. Kirk, and Izzat El Hajj. *Programming Massively Parallel Processors: A Hands-on Approach*, 4th edition.
- Peter S. Pacheco. *An Introduction to Parallel Programming*, 1st edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
