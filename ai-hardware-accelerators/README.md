# AI Hardware Accelerators

For architecture students designing inference hardware, this course treats a neural-network layer as a set of loops whose operands must move through a memory hierarchy. You will map those loops to processing elements, implement a quantized arithmetic unit, and estimate which design offers the best throughput within a specified storage budget.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Digital design and hardware · Course code: AIHW

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Computer Architecture](../computer-architecture/) supplies pipelines, memory hierarchies, and performance models. Be comfortable multiplying matrices and reading indexed sums.

## Learning outcomes

- Count operations, live activations, and compulsory data movement for a layer.
- Derive a tile shape that fits a local SRAM budget.
- Trace a systolic matrix product and quantify idle cycles.
- Implement bit-accurate integer accumulation and requantization.
- Compare mappings using latency, traffic, utilization, and estimated energy.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read AIHW-LL.V (lecture, video).

### L01 · Inference workloads

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-01.1 | Read an activation shape | A batch-one activation tensor with 16 channels and an 8×8 spatial grid contains 1,024 values. |
| AIHW-01.2 | Trace a layer dependency | A consumer can compute an output once its producer has supplied all the values that output needs. |
| AIHW-01.3 | Measure batch-one latency | For batch size one, latency is the elapsed time between input readiness and completion of the corresponding output. |
| AIHW-01.4 | Time a fork and join | If two branches start together and take six and four cycles, a layer requiring both results can start after six cycles. |

### L02 · Dense operators

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-02.1 | Assign indices to outputs | Each row and column index pair selects one output of a matrix product. |
| AIHW-02.2 | Follow the reduction index | As the reduction index advances, products from one input row and one input column accumulate into the same output. |
| AIHW-02.3 | Schedule the output epilogue | For a dense layer with bias and ReLU, the epilogue applies ReLU to the completed dot product plus bias. |
| AIHW-02.4 | Count a rectangular product’s MACs | Multiplying a 2×3 matrix by a 3×4 matrix takes 24 MACs because each of eight outputs needs three products. |

### L03 · Convolution operators

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-03.1 | Slide the convolution window | Stride sets the distance in input positions between the starts of neighboring convolution windows. |
| AIHW-03.2 | Separate spatial and channel filtering | A depthwise separable layer filters each input channel spatially before mixing channels with a pointwise convolution. |
| AIHW-03.3 | Lower convolution to matrix multiplication | Lowering makes each receptive field a matrix row, exposing the dot products that direct convolution computes from the input tensor. |
| AIHW-03.4 | Count a lowered input’s entries | Lowering all valid 3×3 windows of a single-channel 4×4 input at unit stride produces four rows of nine entries each. |

### L04 · Performance bounds

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-04.1 | Calculate peak MAC rate | Peak MAC rate equals PE count times peak MACs per PE per cycle times clock frequency for identical PEs. |
| AIHW-04.2 | Choose the arithmetic intensity boundary | Arithmetic intensity divides useful work by bytes transferred across a specified memory boundary. |
| AIHW-04.3 | Read a bandwidth roofline | At a given arithmetic intensity, throughput cannot exceed the lower of peak compute rate and bandwidth times intensity. |
| AIHW-04.4 | Bound a bandwidth-limited layer | At two MACs per DRAM byte, 16 GB/s caps throughput at 32 GMAC/s on a 64 GMAC/s array. |

### L05 · Processing elements

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-05.1 | Trace a multiply–accumulate update | A MAC adds the product of its two operands to a running partial sum. |
| AIHW-05.2 | Distinguish latency from issue interval | A fully pipelined MAC can accept independent operands every cycle even when each result takes several cycles. |
| AIHW-05.3 | Size the accumulator for partial sums | The accumulator must represent every possible intermediate sum, including sums larger in magnitude than the final output. |
| AIHW-05.4 | Test the signed int8 extreme | Two products of −128 by −128 sum to 32,768, one above the signed 16-bit maximum. |

### L06 · Fixed-point inference

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-06.1 | Decode an affine activation | An affine activation code decodes to its scale times the difference between the code and its zero point. |
| AIHW-06.2 | Resolve a rounding tie | Round-to-nearest-even maps an exact half-integer to its even neighbor, so 2.5 and 3.5 round to 2 and 4 respectively. |
| AIHW-06.3 | Saturate an output code | Saturation maps a rounded code outside the output range to the nearest representable endpoint. |
| AIHW-06.4 | Pad an asymmetric activation tensor | With activation zero point 128, padding with stored byte 128 contributes zero to a centered dot product. |

### L07 · Low-precision datapaths

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-07.1 | Size a mixed-width product | Multiplying a signed 8-bit activation by a signed 4-bit weight can require all 12 signed product bits. |
| AIHW-07.2 | Encode a requantization scale ratio | An integer multiplier and a shift approximate the ratio of accumulator scale to output scale. |
| AIHW-07.3 | Bound the product before shifting | The requantization product must fit its intermediate width before the shift reduces its magnitude. |
| AIHW-07.4 | Test a 16-bit intermediate | Tripling 12,000 overflows a signed 16-bit temporary even though shifting the exact product right by nine yields 70. |

### L08 · Local storage

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-08.1 | Reuse operands from registers | Keeping an operand in a PE register file lets several MACs reuse it after a single SRAM read. |
| AIHW-08.2 | Read SRAM banks in parallel | Independent single-ported SRAM banks can each serve one read in the same cycle. |
| AIHW-08.3 | Alternate two tile buffers | Double buffering lets DMA fill one tile buffer while the array computes from the other. |
| AIHW-08.4 | Check whether a transfer fits | With independent DMA and separate buffers, a 60-cycle tile transfer fits inside 80 cycles of computation on the preceding tile. |

### L09 · Loop transformations

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-09.1 | Interchange independent loops | Swapping independent loops changes the order of operand accesses and can shorten the interval between uses of the same value. |
| AIHW-09.2 | Tile a reduction for local storage | Splitting the reduction into tiles lets a matrix product reuse one block of each operand at a time in SRAM. |
| AIHW-09.3 | Unroll a loop across PEs | Spatial unrolling assigns different iterations of a loop to different PEs for simultaneous execution. |
| AIHW-09.4 | Fit a matrix tile in SRAM | One 4×8 int8 tile, one 8×4 int8 tile, and one 4×4 int32 output tile occupy 128 bytes together. |

### L10 · Stationary dataflows

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-10.1 | Hold a weight stationary | A weight-stationary PE retains a weight while successive activations arrive for different output positions. |
| AIHW-10.2 | Keep an output sum stationary | An output-stationary PE keeps a partial sum local until its reduction is complete. |
| AIHW-10.3 | Map a filter row | A row-stationary PE reuses a filter row across sliding input windows to form local partial sums. |
| AIHW-10.4 | Count weight loads for pointwise convolution | A PE using one pointwise weight at eight spatial positions can supply eight MACs from one weight load. |

### L11 · Systolic arrays

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-11.1 | Align a systolic wavefront | Staggered injection makes operands with matching reduction indices meet at the intended PE in an output-stationary array. |
| AIHW-11.2 | Account for fill and drain | With one-cycle hops and MACs, a full R×C output tile with reduction length K completes its local sums in K+R+C−2 cycles. |
| AIHW-11.3 | Map a boundary tile | When a boundary tile covers only part of the array, PEs outside its rows or columns have no output to compute. |
| AIHW-11.4 | Trace the bottom-right output | Starting on cycle one with K=4, a 2×3 array’s Verilator trace shows the bottom-right PE accumulating on cycles four through seven. |

### L12 · Feeding an array

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-12.1 | Choose the operand’s recipients | A multicast delivers an operand to selected PEs, while a broadcast delivers it to every PE in the group. |
| AIHW-12.2 | Reduce products across PEs | A reduction tree combines products for one output through successive levels of pairwise sums. |
| AIHW-12.3 | Recognize a bank conflict | Simultaneous requests for distinct words in one single-ported SRAM bank require separate service cycles. |
| AIHW-12.4 | Trace a strided bank conflict | With four single-ported banks indexed by word address modulo four, reading words 0, 4, 8, and 12 takes four cycles. |

### L13 · Mapping convolution

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-13.1 | Find the convolution halo | Neighboring output tiles can require overlapping input regions because windows near a tile boundary extend beyond it. |
| AIHW-13.2 | Tile the input channels | Each input-channel tile contributes a partial sum to the same output during a dense convolution. |
| AIHW-13.3 | Identify a partial-sum spill | Evicting an unfinished output tile from local storage forces a write and a later read to resume accumulation. |
| AIHW-13.4 | Count bytes for one spill | Spilling and reloading a 4×4 tile of int32 partial sums moves 128 extra bytes per output channel. |

### L14 · Sparsity

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-14.1 | Decode a compressed sparse row | Row offsets delimit each row’s entries in parallel arrays of nonzero values and column indices. |
| AIHW-14.2 | Account for index storage | Every stored column index consumes some of the space saved by omitting zeros. |
| AIHW-14.3 | Locate the busiest sparse PE | With one row per PE and equal MAC rates, the row with the most nonzeros sets the group’s compute time. |
| AIHW-14.4 | Find the storage break-even density | Ignoring row offsets, int8 values with one-byte indices occupy less space than dense int8 values only below 50% density. |

### L15 · Vector and GPU execution

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-15.1 | Count active vector lanes | Only active lanes contribute results when a vector instruction executes under a mask. |
| AIHW-15.2 | Map a tensor instruction | A GPU tensor instruction distributes a matrix multiply–accumulate tile across a cooperating group of lanes. |
| AIHW-15.3 | Coalesce lane memory requests | Lane requests that fall in the same aligned memory segment can share a memory transaction. |
| AIHW-15.4 | Measure a vector tail | Processing 33 elements in two 32-lane groups uses 33 of 64 lane slots. |

### L16 · Attention workloads

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-16.1 | Size the attention score matrix | Dense attention forms one score per query–key pair, so full score storage per head scales with query length times key length. |
| AIHW-16.2 | Tile attention by query row | Each query tile can compute its output rows independently once it has access to all permitted keys and their values. |
| AIHW-16.3 | Reuse a key/value tile | Processing several query rows against one resident key/value tile amortizes its transfer from DRAM. |
| AIHW-16.4 | Count score bytes for one head | Materializing all scores for one 1,024-token self-attention head at two bytes per score takes 2 MiB. |

### L17 · Layer fusion

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-17.1 | Pass producer tiles to consumers | A fused consumer can read the required producer tile directly from on-chip storage. |
| AIHW-17.2 | Locate an intermediate’s last use | An intermediate’s storage can be reclaimed after its last consumer has read it. |
| AIHW-17.3 | Check the peak live storage | A fused schedule fits on chip only if its simultaneously live tiles and other required buffers fit at peak occupancy. |
| AIHW-17.4 | Measure traffic saved by fusion | Keeping a 4 KiB intermediate on chip saves 8 KiB of DRAM traffic when fusion eliminates one write and one read. |

### L18 · System integration

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-18.1 | Describe a DMA transfer | A DMA descriptor supplies the engine with the source, destination, and byte count for a transfer. |
| AIHW-18.2 | Queue accelerator commands | A command queue holds work submitted by the host until the accelerator can dispatch it. |
| AIHW-18.3 | Overlap host and accelerator work | Asynchronous submission lets the host prepare an independent input while the accelerator executes the current inference. |
| AIHW-18.4 | Trace an input buffer hazard | The host must wait for an outstanding DMA read to finish before overwriting the source bytes. |

### L19 · Design-space exploration

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-19.1 | Sample contrasting layer shapes | Sampling both pointwise and depthwise convolutions tests a candidate array on different input-channel reduction lengths. |
| AIHW-19.2 | Apply an area constraint | A candidate is feasible only if its PEs, SRAM, and supporting logic fit the area budget. |
| AIHW-19.3 | Identify the Pareto frontier | A feasible design is Pareto-optimal if no other feasible design matches or improves every objective while improving at least one. |
| AIHW-19.4 | Compare two equal-latency mappings | Given equal latency and Accelergy estimates of 6 and 8 µJ, the 6 µJ mapping dominates on energy and latency. |

### L20 · Mapping defense

| Video | Title | The one idea |
| --- | --- | --- |
| AIHW-20.1 | Measure PE utilization | For PEs capable of one MAC per cycle, measured utilization equals useful MACs divided by total available PE cycles. |
| AIHW-20.2 | Count DRAM bytes per inference | Each Timeloop DRAM read or write contributes its transfer size in bytes to the traffic total for one inference. |
| AIHW-20.3 | Test sensitivity to layer shape | Repeating a mapping comparison across layer shapes with fixed PE and SRAM budgets reveals where the ranking changes. |
| AIHW-20.4 | Explain idle lanes in depthwise convolution | With eight lanes fixed to one output’s input-channel reduction, depthwise convolution uses one lane because each filter sees one input channel. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Build a NumPy reference for integer matrix multiplication with asymmetric activations. Test rounding and accumulator bounds on extreme inputs.
- Simulate a small systolic array in Verilog and Verilator. Annotate when each output becomes valid and measure utilization for rectangular matrices.
- Evaluate two mappings with Timeloop and Accelergy under the same storage constraints. Break down accesses and estimated energy by level.
- Use Python to sweep array shapes over pointwise and depthwise convolutions. Select one design under a fixed PE and SRAM budget and explain the losing cases.

## Readings

- Vivienne Sze, Yu-Hsin Chen, Tien-Ju Yang, and Joel S. Emer. *Efficient Processing of Deep Neural Networks*, 1st edition.
- John L. Hennessy and David A. Patterson. *Computer Architecture: A Quantitative Approach*, 6th edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
