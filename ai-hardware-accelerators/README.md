# AI Hardware Accelerators

▶ **Lectures on YouTube:** [AI Hardware Accelerators playlist](https://www.youtube.com/playlist?list=PLRsOB9ilANVQ)

For architecture students designing inference hardware, this course treats a neural-network layer as a set of loops whose operands must move through a memory hierarchy. You will map those loops to processing elements, implement a quantized arithmetic unit, and estimate which design offers the best throughput within a specified storage budget.

20 lectures × 90 minutes · 30 hours · English · Track: Digital design and hardware

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Computer Architecture](../computer-architecture/) supplies pipelines, memory hierarchies, and performance models. Be comfortable multiplying matrices and reading indexed sums.

## Learning outcomes

- Count operations, live activations, and compulsory data movement for a layer.
- Derive a tile shape that fits a local SRAM budget.
- Trace a systolic matrix product and quantify idle cycles.
- Implement bit-accurate integer accumulation and requantization.
- Compare mappings using latency, traffic, utilization, and estimated energy.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Inference workloads | Tensor dimensions · Layer dependencies · Batch-one latency |
| 2 | Dense operators | Matrix multiplication loops · Reduction dimensions · Bias and activation epilogues |
| 3 | Convolution operators | Sliding windows · Depthwise separable convolution · Direct versus lowered convolution |
| 4 | Performance bounds | Peak MAC rate · Arithmetic intensity · Bandwidth rooflines |
| 5 | Processing elements | Multiply–accumulate datapaths · Pipeline latency · Accumulator width |
| 6 | Fixed-point inference | Affine scales and zero points · Rounding · Saturation |
| 7 | Low-precision datapaths | Mixed-width products · Requantization multipliers · Overflow bounds |
| 8 | Local storage | Register files · Banked SRAM · Double buffering |
| 9 | Loop transformations | Interchange · Tiling · Spatial unrolling |
| 10 | Stationary dataflows | Weight reuse · Output accumulation · Row-stationary mapping |
| 11 | Systolic arrays | Wavefront scheduling · Fill and drain · Boundary tiles |
| 12 | Feeding an array | Broadcast and multicast · Reduction networks · Bank conflicts |
| 13 | Mapping convolution | Halo regions · Channel tiling · Partial-sum spills |
| 14 | Sparsity | Compressed formats · Metadata overhead · Load imbalance |
| 15 | Vector and GPU execution | Lane utilization · Tensor instructions · Memory coalescing |
| 16 | Attention workloads | Score matrix footprint · Sequence tiling · Key/value reuse |
| 17 | Layer fusion | Producer–consumer tiles · Intermediate lifetimes · On-chip capacity |
| 18 | System integration | DMA descriptors · Command queues · Overlap with host execution |
| 19 | Design-space exploration | Workload sampling · Area constraints · Pareto frontiers |
| 20 | Mapping defense | Measured PE utilization · Bytes per inference · Sensitivity to layer shape |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Build a NumPy reference for integer matrix multiplication with asymmetric activations. Test rounding and accumulator bounds on extreme inputs.
- Simulate a small systolic array in Verilog and Verilator. Annotate when each output becomes valid and measure utilization for rectangular matrices.
- Evaluate two mappings with Timeloop and Accelergy under the same storage constraints. Break down accesses and estimated energy by level.
- Use Python to sweep array shapes over pointwise and depthwise convolutions. Select one design under a fixed PE and SRAM budget and explain the losing cases.

## Readings

- Vivienne Sze, Yu-Hsin Chen, Tien-Ju Yang, and Joel S. Emer. *Efficient Processing of Deep Neural Networks*, 1st edition.
- John L. Hennessy and David A. Patterson. *Computer Architecture: A Quantitative Approach*, 6th edition.

---

Part of the Dr. Nemari courses · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
