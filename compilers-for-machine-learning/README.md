# Compilers for Machine Learning

For compiler students who can follow a parallel loop nest, this course studies how tensor expressions become executable kernels. You will represent shape and layout constraints, transform a computation in MLIR or TVM, and check whether a faster schedule preserves numerical results on its target.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Systems and compilers · Course code: MLC

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Compiler Construction](../compiler-construction/) supplies intermediate representations and program analysis. [Parallel and GPU Programming](../parallel-and-gpu-programming/) supplies tiling, GPU execution, and memory-performance models. Familiarity with matrix multiplication is sufficient for the model examples.

## Learning outcomes

- Infer tensor shapes and state the constraints required by a lowering.
- Determine whether loop interchange, fusion, or buffer reuse is legal.
- Lower structured tensor operations to loops and target instructions.
- Separate numerical discrepancies from scheduling or layout mistakes.
- Benchmark schedules across shapes with compilation and execution costs recorded separately.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read MLC-LL.V (lecture, video).

### L01 · From graph to executable

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-01.1 | Follow a tensor through the graph | An edge connects the operation that produces a tensor value to an operation that consumes it. |
| MLC-01.2 | Specify one output element | A matrix product defines each output element as a dot product of one input row and one input column. |
| MLC-01.3 | Choose a target kernel | A compiler can implement the same bias addition with CPU vector instructions or GPU threads. |
| MLC-01.4 | Count kernels for bias and activation | A fused kernel can execute both graph nodes in a single launch. |

### L02 · Tensor indexing

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-02.1 | Infer a matrix product’s shape | Multiplying an M-by-K matrix by a K-by-N matrix produces an M-by-N result. |
| MLC-02.2 | Index a broadcasted bias | Adding a length-N bias to an M-by-N matrix uses the column index to select the bias for every row. |
| MLC-02.3 | Convert indices to element offsets | In a strided layout, each index contributes its coordinate times its stride to the element offset. |
| MLC-02.4 | Trace a transposed view | A transposed view of a row-major 2-by-3 matrix has element strides 1 and 3, so entry `[1,0]` has offset 1. |

### L03 · A compiler IR for tensors

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-03.1 | Trace an SSA use | Each use of an SSA tensor value refers to one definition, even when several operations consume it. |
| MLC-03.2 | Read a ranked tensor type | The type `tensor<?x64xf32>` leaves the first extent of a rank-two float32 tensor unspecified and fixes the second at 64. |
| MLC-03.3 | Check an operation’s type constraints | An MLIR verifier checks operand and result types against the constraints in the operation definition. |
| MLC-03.4 | Diagnose a mismatched bias add | `arith.addf` rejects a rank-two tensor and a rank-one bias because its operand types must match. |

### L04 · MLIR dialects

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-04.1 | Read a dialect operation definition | An MLIR operation definition specifies which operands, results, attributes, and regions an instance may have. |
| MLC-04.2 | Bind a scalar block argument | In `linalg.generic`, the body block receives the current operand elements as scalar arguments. |
| MLC-04.3 | Trace a yield across a region | In a structured bias add, `linalg.yield` supplies the value for the current output element. |
| MLC-04.4 | Find the dialect boundary | The `arith.addf` inside a `linalg.generic` body keeps its arithmetic semantics even though Linalg controls the iteration. |

### L05 · Rewriting graphs

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-05.1 | Match a producer and consumer | A rewrite pattern can follow a consumer operand to test whether its producer has the required form. |
| MLC-05.2 | Compose consecutive transposes | Canonicalization can replace two consecutive tensor transposes with one transpose using the composed permutation. |
| MLC-05.3 | Erase a dead operation | A pure tensor operation can be erased once all its results have no uses. |
| MLC-05.4 | Follow the second use | Folding a pair of inverse transposes leaves the first transpose live if another consumer still uses its result. |

### L06 · Shape specialization

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-06.1 | Fix the batch extent | Specializing a subgraph for batch size eight gives its batch loop a constant trip count. |
| MLC-06.2 | Guard the specialized kernel | A runtime shape guard dispatches to a specialized kernel only when the input satisfies its shape assumptions. |
| MLC-06.3 | Lower a dynamic fallback | A general kernel takes its batch loop bound from the input shape at runtime. |
| MLC-06.4 | Test a guard at its boundary | Batches of seven and nine expose a one-sided guard on a kernel compiled for exactly eight. |

### L07 · Structured operators

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-07.1 | Map iterations to operand indices | A Linalg indexing map turns iteration coordinates into the indices for one operand access. |
| MLC-07.2 | Identify parallel iterators | In a matrix product, different row and column coordinates compute independent output elements. |
| MLC-07.3 | Identify the reduction iterator | Varying the contracting index visits the products that contribute to a single matrix output element. |
| MLC-07.4 | Map a row sum | In a row sum over coordinates `(i,j)`, the output map `(i,j) -> (i)` sends every column contribution to its row. |

### L08 · Loop bounds and dependences

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-08.1 | Describe an affine iteration domain | The affine bounds `0 ≤ j ≤ i < N` describe the lower triangle of an N-by-N matrix. |
| MLC-08.2 | Locate a loop-carried dependence | A sequential prefix sum carries a dependence because each iteration after the first reads the sum written by its predecessor. |
| MLC-08.3 | Test an interchange | Loop interchange must preserve the execution order of the source and sink of every required dependence. |
| MLC-08.4 | Find the reversed dependence | Swapping two ascending loops reverses a dependence from `(i,j)` to `(i+1,j-1)` because the smaller column index runs first. |

### L09 · Operator fusion

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-09.1 | Fuse a producer into its consumer | A fused bias-and-activation kernel feeds each biased value directly to the activation that consumes it. |
| MLC-09.2 | Place activation after accumulation | Applying ReLU to partial dot products can change the result because later terms may cancel earlier ones. |
| MLC-09.3 | Identify a shared intermediate | Fusing a producer into one consumer can leave its intermediate live for a second consumer. |
| MLC-09.4 | Count intermediate traffic | Eliminating one float32 intermediate store and its matching load removes eight bytes of requested memory traffic per element. |

### L10 · Tiling and locality

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-10.1 | Estimate a tile’s cache footprint | Three 32-by-32 float32 tiles for a matrix product occupy 12 KiB of element storage. |
| MLC-10.2 | Choose which tile to reuse | With row and reduction tiles fixed, stepping across output column tiles reuses the same tile of the left matrix. |
| MLC-10.3 | Bound a partial tile | Clamping a tile’s exclusive upper bound to the dimension extent keeps the final tile in bounds. |
| MLC-10.4 | Check the last output columns | With 32-column tiles and 70 output columns, a NumPy comparison over the last six columns tests the remainder loop. |

### L11 · Vector lowering

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-11.1 | Read a row into vector lanes | A rank-one transfer read along a contiguous row maps successive elements into successive vector lanes. |
| MLC-11.2 | Write a vector slice | A transfer write places vector lanes into the destination slice selected by its starting indices and permutation map. |
| MLC-11.3 | Reduce across vector lanes | A horizontal sum combines lane-local partial sums into one scalar result. |
| MLC-11.4 | Mask the final vector | An eight-lane store starting at column 64 of a 70-column row must disable its last two lanes. |

### L12 · Bufferization

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-12.1 | Preserve the old tensor value | A tensor update produces a new SSA value while existing uses of the original retain its old contents. |
| MLC-12.2 | Identify an alias conflict | An in-place write would violate tensor semantics if a later read through an alias needs the overwritten value. |
| MLC-12.3 | Reuse a destination buffer | A destination-style elementwise operation can reuse its writable destination buffer when the update creates no conflicting reads. |
| MLC-12.4 | Trace a conflicting slice update | If a slice update overwrites row zero, a later read of the original row requires preserving its old values. |

### L13 · Lowering to a CPU

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-13.1 | Lower a reduction to structured loops | An `scf.for` loop can carry a row sum through successive iterations as a scalar accumulator. |
| MLC-13.2 | Read a strided memory reference | A strided memref descriptor supplies the offset and strides needed to locate an element relative to its aligned pointer. |
| MLC-13.3 | Convert loop control to LLVM | Lowering a counted loop to the LLVM dialect expresses its exit test as a conditional branch. |
| MLC-13.4 | Trace one lowered matrix load | For a contiguous row-major matrix with N columns and zero offset, LLVM lowering advances the element pointer by `i*N+j`. |

### L14 · GPU mapping

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-14.1 | Map threads to output coordinates | Assigning one matrix output tile to each block lets thread coordinates select elements within that tile. |
| MLC-14.2 | Stage a shared input tile | Staging a matrix tile in shared memory lets several threads reuse elements fetched from global memory. |
| MLC-14.3 | Synchronize shared tile reads | A block barrier after cooperative loading makes shared tile writes visible before other threads consume them. |
| MLC-14.4 | Protect the tile before reuse | When threads reuse one shared buffer, a second barrier prevents the next tile load from overwriting data still being read. |

### L15 · TVM scheduling

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-15.1 | Read a TensorIR block | A TensorIR matrix product block binds surrounding loop indices to its spatial and reduction axes. |
| MLC-15.2 | Split a column loop | Splitting a column loop by eight expresses each original column index as eight times the outer index plus the inner index. |
| MLC-15.3 | Place a producer with compute_at | TVM’s `compute_at` places a producer under a loop where it computes the region its consumers need. |
| MLC-15.4 | Count repeated work after placement | Placing a row sum inside a consumer’s column-tile loop recomputes that sum for each column tile of the row. |

### L16 · Searching schedules

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-16.1 | Enumerate candidate schedules | Pairing each legal loop order with its feasible tile sizes defines a search space for the matrix product. |
| MLC-16.2 | Measure timing variation | Repeated timings of one compiled schedule at a fixed shape reveal the spread a candidate comparison must account for. |
| MLC-16.3 | Allocate a tuning budget | Reserving trials for repeat measurements reduces the number of distinct schedules a fixed trial budget can cover. |
| MLC-16.4 | Retest the apparent winner | Fresh timings of the fastest observed tile size help detect a ranking driven by one unusually short run. |

### L17 · Triton kernels

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-17.1 | Assign one tile per program | Multiplying a Triton program ID by the tile width gives the starting column in a one-dimensional row tiling. |
| MLC-17.2 | Form a block of pointers | Adding a vector of column offsets to a row pointer forms the addresses for a block of contiguous elements. |
| MLC-17.3 | Mask a partial bias load | A column mask on `tl.load` prevents lanes beyond the feature dimension from reading past the bias vector. |
| MLC-17.4 | Catch a missing store mask | Padding a 65-column output with sentinel values exposes stray writes from the fused kernel’s final tile. |

### L18 · Precision transformations

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-18.1 | Promote a dot product’s accumulator | Accumulating float16 products in float32 reduces rounding during summation. |
| MLC-18.2 | Reassociate a floating-point sum | Regrouping additions can change which small terms survive rounding during a reduction. |
| MLC-18.3 | Bound a quantized accumulator | The reduction length times the largest absolute centered product bounds the magnitude of an integer dot product accumulated from zero. |
| MLC-18.4 | Find the int32 overflow boundary | Summing 131,072 products of −128 by −128 reaches 2³¹, one beyond the signed int32 maximum. |

### L19 · Runtime integration

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-19.1 | Pass a strided tensor argument | The calling convention determines how the caller supplies a tensor’s pointer, offset, extents, and strides to the compiled kernel. |
| MLC-19.2 | Size a kernel’s workspace | The runtime must provide enough scratch storage for the temporary buffers that are live together during execution. |
| MLC-19.3 | Construct a compilation cache key | A compilation cache key must distinguish inputs, target features, and compiler settings whenever their differences invalidate reuse. |
| MLC-19.4 | Expose a layout cache collision | Contiguous and transposed square matrices share a shape, so a shape-only key can select a kernel with incompatible stride assumptions. |

### L20 · Evaluating a lowering

| Video | Title | The one idea |
| --- | --- | --- |
| MLC-20.1 | Measure latency by batch size | Timing warmed kernels at each batch size shows where a specialized schedule improves on the general one. |
| MLC-20.2 | Set a reference tolerance | An elementwise comparison with PyTorch can allow an absolute error floor plus an error term proportional to the reference magnitude. |
| MLC-20.3 | Account for compilation cost | Across N calls to one compiled kernel, a one-time compilation cost C contributes C/N to mean latency. |
| MLC-20.4 | Find the break-even call count | A specialization that costs 30 extra milliseconds to compile and saves two milliseconds per call breaks even on call fifteen. |

Videos are published on the channel as each one is released.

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

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
