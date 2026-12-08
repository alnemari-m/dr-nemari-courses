# Data Structures and Algorithms

▶ **Lectures on YouTube:** [Data Structures and Algorithms playlist](https://www.youtube.com/playlist?list=PLPNADhpnm2jI)

This course is for programmers who can write a working solution and want to predict how it will behave as its input grows. You will implement core data structures, prove when an algorithm returns the right answer, and use measurements to check the cost predicted by your analysis.

20 lectures × 90 minutes · 30 hours · English · Track: Foundations

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

Be able to write functions, loops, and tests in a language such as Python. Familiarity with sets, logarithms, and basic algebra is sufficient.

## Learning outcomes

- State a loop invariant and use it to prove correctness.
- Derive worst-case and amortized bounds for common operations.
- Implement dictionaries, priority queues, and graph traversals from their specifications.
- Choose among greedy, divide-and-conquer, and dynamic programming methods.
- Design inputs that distinguish competing time and space bounds.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Specifying an algorithm | Input contracts · Loop invariants · Termination arguments |
| 2 | Measuring cost | Input size · Counting primitive operations · Asymptotic upper and lower bounds |
| 3 | Arrays and resizing | Contiguous storage · Geometric growth · Aggregate cost of appends |
| 4 | Lists and deques | Node references · Sentinel nodes · Constant-time endpoint operations |
| 5 | Stacks and recursion | Call frames · Matching delimiters · Explicit traversal stacks |
| 6 | Ordered search | Binary search invariants · Lower bounds on sorted arrays · Boundary cases with duplicates |
| 7 | Divide and conquer | Merge sort · Recursion trees · Stable merging |
| 8 | Partitioning and selection | Partition invariants · Randomized quicksort · Expected cost of quickselect |
| 9 | Hash tables | Load factor · Separate chaining · Open addressing and deletion |
| 10 | Trees and order | Binary search tree invariants · Successor queries · Deletion by transplant |
| 11 | Balanced search trees | AVL height bounds · Single and double rotations · Restoring balance after insertion |
| 12 | Priority queues | Array heaps · Bottom-up heap construction · Heapsort |
| 13 | Graph traversal | Adjacency lists and matrices · Breadth-first layers · Depth-first forests |
| 14 | Dependencies in directed graphs | Back edges · Topological ordering · Cycle witnesses |
| 15 | Shortest paths | Edge relaxation · Dijkstra’s algorithm · Bellman–Ford and negative cycles |
| 16 | Greedy choice | Interval scheduling · Exchange arguments · A weighted counterexample |
| 17 | Minimum spanning trees | Cut property · Kruskal’s algorithm · Disjoint sets with path compression |
| 18 | Dynamic programming | State definitions · Memoization and tabulation · Reconstructing a knapsack solution |
| 19 | Sequence alignment | Prefix subproblems · Edit-distance recurrence · Backtracking an edit script |
| 20 | Limits of efficient computation | Decision problems · Polynomial reductions · Vertex cover and certificates |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Implement a resizable array in Python with an explicit backing capacity. Plot total element copies for additive and geometric growth.
- Write a stable merge sort and randomized quicksort. Use pytest to check duplicate keys and count comparisons on sorted, reversed, and shuffled inputs.
- Build a route planner with adjacency lists and a heap. Compare its shortest paths with NetworkX on disconnected and weighted graphs.
- Implement edit distance and recover an edit script. Cross-check short strings by exhaustive enumeration and measure memory use with tracemalloc.

## Readings

- Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, and Clifford Stein. *Introduction to Algorithms*, 4th edition.
- Jon Kleinberg and Éva Tardos. *Algorithm Design*, 1st edition.

---

Part of the Dr. Nemari courses · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
