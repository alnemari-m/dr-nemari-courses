# Compilers for Machine Learning

For compiler students who can follow a parallel loop nest, this course studies how tensor expressions become executable kernels. You will represent shape and layout constraints, transform a computation in MLIR or TVM, and check whether a faster schedule preserves numerical results on its target.

20 lectures × 90 minutes · 30 hours · English · Track: Systems and compilers

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Compiler Construction](../compiler-construction/) supplies intermediate representations and program analysis. [Parallel and GPU Programming](../parallel-and-gpu-programming/) supplies tiling, GPU execution, and memory-performance models. Familiarity with matrix multiplication is sufficient for the model examples.

## Learning outcomes

- Infer tensor shapes and state the constraints required by a lowering.
- Determine whether loop interchange, fusion, or buffer reuse is legal.
- Lower structured tensor operations to loops and target instructions.
- Separate numerical discrepancies from scheduling or layout mistakes.
- Benchmark schedules across shapes with compilation and execution costs recorded separately.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | From graph to executable | Operator graphs · Tensor semantics · Target-specific kernels |
| 2 | Tensor indexing | Shape inference · Broadcast axes · Strides and layouts |
| 3 | A compiler IR for tensors | SSA values · Ranked tensor types · Operation verification |
| 4 | MLIR dialects | Operation definitions · Regions and blocks · Dialect boundaries |
| 5 | Rewriting graphs | Pattern matching · Canonicalization · Dead operation removal |
| 6 | Shape specialization | Static extents · Runtime guards · Fallback paths |
| 7 | Structured operators | Indexing maps · Parallel iterators · Reduction iterators |
| 8 | Loop bounds and dependences | Affine expressions · Carried dependences · Interchange legality |
| 9 | Operator fusion | Producer–consumer chains · Reduction boundaries · Intermediate traffic |
| 10 | Tiling and locality | Cache footprint · Remainder handling · Tile order |
| 11 | Vector lowering | Transfer reads and writes · Reduction vectors · Masked tails |
| 12 | Bufferization | Tensor value semantics · Alias conflicts · In-place updates |
| 13 | Lowering to a CPU | Structured control flow · Memory references · LLVM dialect conversion |
| 14 | GPU mapping | Block and thread dimensions · Shared-memory staging · Synchronization |
| 15 | TVM scheduling | TensorIR blocks · Loop splitting · Compute placement |
| 16 | Searching schedules | Candidate spaces · Measurement noise · Tuning budgets |
| 17 | Triton kernels | Program IDs · Blocked pointers and offsets · Masked loads |
| 18 | Precision transformations | Type promotion · Reassociation error · Quantized accumulators |
| 19 | Runtime integration | Calling convention · Workspace allocation · Compilation cache keys |
| 20 | Evaluating a lowering | Per-shape latency · Reference tolerances · Compilation amortization |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Express a broadcasted bias and reduction in MLIR. Use mlir-opt to verify types and inspect the change from linalg operations to explicit loops.
- Tile a TVM TensorIR matrix product for a CPU. Compare loop order and tile sizes with a NumPy reference, including shapes with a partial final tile.
- Write a fused bias-and-activation GPU kernel in Triton. Check odd sizes against PyTorch and compare memory traffic with separate kernels.
- Compile one subgraph for several batch sizes. Report first-call time, steady-state latency, and error against PyTorch for specialized and general implementations.

## Readings

- Keith D. Cooper and Linda Torczon. *Engineering a Compiler*, 3rd edition.
- Wen-mei W. Hwu, David B. Kirk, and Izzat El Hajj. *Programming Massively Parallel Processors: A Hands-on Approach*, 4th edition.
- Vivienne Sze, Yu-Hsin Chen, Tien-Ju Yang, and Joel S. Emer. *Efficient Processing of Deep Neural Networks*, 1st edition.

---

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
