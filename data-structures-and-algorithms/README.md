# Data Structures and Algorithms

This course is for programmers who can write a working solution and want to predict how it will behave as its input grows. You will implement core data structures, prove when an algorithm returns the right answer, and use measurements to check the cost predicted by your analysis.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Foundations · Course code: DSA

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

Be able to write functions, loops, and tests in a language such as Python. Familiarity with sets, logarithms, and basic algebra is sufficient.

## Learning outcomes

- State a loop invariant and use it to prove correctness.
- Derive worst-case and amortized bounds for common operations.
- Implement dictionaries, priority queues, and graph traversals from their specifications.
- Choose among greedy, divide-and-conquer, and dynamic programming methods.
- Design inputs that distinguish competing time and space bounds.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read DSA-LL.V (lecture, video).

### L01 · Specifying an algorithm

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-01.1 | Write a contract for array summation | The function must return the sum of any finite array of integers, with the empty array’s sum defined as zero. |
| DSA-01.2 | State the loop invariant | At the start of every iteration, the running total equals the sum of the entries already processed. |
| DSA-01.3 | Prove the loop terminates | The count of unprocessed entries is a nonnegative integer that decreases on every iteration, so the loop must terminate. |
| DSA-01.4 | Use the invariant at loop exit | When the processed prefix spans the array, the invariant guarantees that the running total equals the required sum. |

### L02 · Measuring cost

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-02.1 | Choose the input size | For a search through an array of fixed-size keys, the natural size parameter is the number of entries. |
| DSA-02.2 | Count comparisons in a scan | A linear search that first finds its target at the fifth position makes exactly five key comparisons. |
| DSA-02.3 | Bound the growth of a count | Big O gives an asymptotic upper bound on an operation count, while big Omega gives an asymptotic lower bound. |
| DSA-02.4 | Force the worst case | Placing the only match last forces linear search to reach its upper bound of one key comparison per entry. |

### L03 · Arrays and resizing

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-03.1 | Locate an array slot | In contiguous storage, a slot’s address equals the base address plus its zero-based index times the slot width. |
| DSA-03.2 | Double the backing capacity | Copying a full array into a buffer twice its size leaves room for as many new entries as were copied. |
| DSA-03.3 | Add up the copies | Over n ≥ 1 appends from empty, doubling capacity copies fewer than 2n entries in total, giving constant amortized append cost. |
| DSA-03.4 | Count copies under fixed growth | Growing capacity one slot at a time makes the total copy count over n appends grow quadratically. |

### L04 · Lists and deques

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-04.1 | Unlink a known node | A doubly linked list can remove a known interior node by connecting its predecessor and successor directly. |
| DSA-04.2 | Give the list a sentinel | A circular sentinel gives every data node a predecessor and a successor, even at the ends. |
| DSA-04.3 | Reach both deque endpoints | The sentinel’s two links provide direct access to both ends, so inserting or removing an endpoint takes constant time. |
| DSA-04.4 | Remove the last deque element | Unlinking the only data node makes both links of the circular sentinel point back to itself. |

### L05 · Stacks and recursion

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-05.1 | Resume a suspended call | Each active recursive call has a frame recording the state needed to resume when its child returns. |
| DSA-05.2 | Match the innermost delimiter | A closing delimiter must match the opening delimiter at the top of the stack. |
| DSA-05.3 | Make the traversal stack explicit | An explicit traversal frame records the current node and its next unvisited child, preserving the state of a recursive call. |
| DSA-05.4 | Trace the return to a sibling | If A has children B then C, popping leaf B returns to A’s frame, whose next child is C. |

### L06 · Ordered search

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-06.1 | Specify the lower bound | In a sorted array, the lower bound is the first index whose key reaches or exceeds the target, or the array length. |
| DSA-06.2 | Preserve the search invariant | Keys before the left boundary stay below the target, and keys from the right boundary onward stay at least as large. |
| DSA-06.3 | Bound the number of comparisons | Testing the middle key leaves at most half the unresolved entries, giving a logarithmic comparison bound. |
| DSA-06.4 | Find the first duplicate | In `[2, 4, 4, 7]`, moving the right boundary to the midpoint on equality finds the first 4 at index 1. |

### L07 · Divide and conquer

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-07.1 | Sort by merging halves | Merge sort reduces sorting an array to merging two recursively sorted halves. |
| DSA-07.2 | Read the merge sort recursion tree | Linear merge work across each of logarithmically many levels gives merge sort its O(n log n) worst-case time. |
| DSA-07.3 | Preserve order on equal keys | Choosing from the left half when keys tie preserves the input order of equal keys across the merge. |
| DSA-07.4 | Test stability with tagged duplicates | Tagging equal keys with their original positions makes a stability failure visible in otherwise sorted output. |

### L08 · Partitioning and selection

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-08.1 | Maintain a three-way partition | Three-way partitioning shrinks an unclassified region while preserving regions smaller than, equal to, and greater than the pivot. |
| DSA-08.2 | Randomize the quicksort pivot | Choosing each pivot uniformly at random gives quicksort O(n log n) expected comparisons even on sorted input. |
| DSA-08.3 | Account for quickselect’s expected cost | Quickselect follows only the partition containing the requested rank, giving linear expected work with uniformly random pivots. |
| DSA-08.4 | Trace quickselect’s worst case | When seeking the maximum among distinct keys, repeatedly choosing the minimum pivot discards only one key per partition, yielding quadratic work. |

### L09 · Hash tables

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-09.1 | Calculate the load factor | A hash table’s load factor is its number of stored keys divided by its number of buckets or slots. |
| DSA-09.2 | Follow a collision chain | Separate chaining resolves collisions by keeping all keys that hash to the same bucket in that bucket’s collection. |
| DSA-09.3 | Follow the open addressing probe sequence | Open addressing finds a key by following its probe sequence until a match, a never-used slot, or sequence exhaustion. |
| DSA-09.4 | Search past a deleted slot | A tombstone lets lookup continue past a deleted slot to a key displaced by an earlier collision. |

### L10 · Trees and order

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-10.1 | State the search tree invariant | With distinct keys, every key in a node’s left subtree is smaller and every key in its right subtree is larger. |
| DSA-10.2 | Find the successor below a node | A node with a right subtree has its in-order successor at the leftmost node of that subtree. |
| DSA-10.3 | Find the successor among ancestors | Without a right subtree, the successor is the nearest ancestor whose left subtree contains the node, if such an ancestor exists. |
| DSA-10.4 | Transplant a successor during deletion | The successor can replace a deleted two-child node because its key lies between the remaining left and right subtree keys. |

### L11 · Balanced search trees

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-11.1 | Bound the height of an AVL tree | The AVL balance rule makes the minimum node count grow exponentially with height, so height is logarithmic in node count. |
| DSA-11.2 | Rotate after an outside insertion | A single rotation restores balance at the lowest unbalanced ancestor when insertion lengthens the outer branch of its taller child. |
| DSA-11.3 | Rotate twice after an inside insertion | An inside insertion requires rotating the taller child first to turn the bend into a single-rotation case. |
| DSA-11.4 | Trace a double rotation | After inserting 30, 10, then 20 into an empty tree, rotate left at 10 and right at 30 to restore AVL balance. |

### L12 · Priority queues

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-12.1 | Locate heap children by index | In a zero-based array heap, the children of index i occupy indices 2i + 1 and 2i + 2 when present. |
| DSA-12.2 | Restore order after extracting the maximum | Moving the last key to the root and sifting it toward its larger child restores max-heap order after extraction. |
| DSA-12.3 | Build a heap from the bottom | Sifting internal nodes down from last to first takes linear total time because few nodes can travel many levels. |
| DSA-12.4 | Grow the sorted suffix in heapsort | Swapping the maximum into the last heap slot extends the sorted suffix by one before the smaller heap is repaired. |

### L13 · Graph traversal

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-13.1 | Count the cost of listing neighbors | Enumerating neighbors scans just the stored neighbors in an adjacency list but an entire vertex row in an adjacency matrix. |
| DSA-13.2 | Discover vertices in breadth-first layers | Breadth-first search first reaches each reachable vertex in the layer matching its minimum edge count from the source. |
| DSA-13.3 | Build a depth-first forest | Starting depth-first search at each still-unvisited vertex creates a forest covering the entire graph. |
| DSA-13.4 | Test a disconnected route map | A destination left unvisited after breadth-first search from the origin has no route from that origin. |

### L14 · Dependencies in directed graphs

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-14.1 | Specify a topological order | A valid dependency order places the tail of each directed edge before its head. |
| DSA-14.2 | Recognize a back edge | A directed edge to a vertex still on the active depth-first path signals a cycle. |
| DSA-14.3 | Order vertices by finish time | In a directed acyclic graph, listing vertices in decreasing depth-first finish time gives a topological order. |
| DSA-14.4 | Recover a cycle witness | The tree path from the active ancestor to the current vertex, followed by the back edge, gives an explicit directed cycle. |

### L15 · Shortest paths

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-15.1 | Relax a route estimate | Relaxing an edge lowers the destination estimate when the route through its source costs less. |
| DSA-15.2 | Settle the cheapest tentative route | With nonnegative edge weights, Dijkstra’s algorithm can finalize the unsettled vertex with the smallest finite distance estimate. |
| DSA-15.3 | Bound the Bellman–Ford pass count | Without reachable negative cycles, every reachable vertex has a shortest simple path, so V − 1 full relaxation passes suffice. |
| DSA-15.4 | Detect a reachable negative cycle | A further decrease on a reachable edge after V − 1 full Bellman–Ford passes certifies a reachable negative cycle. |

### L16 · Greedy choice

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-16.1 | Choose the earliest finish | To maximize the number of nonoverlapping intervals, repeatedly take the compatible interval that finishes first. |
| DSA-16.2 | Exchange the first interval | Replacing an optimal schedule’s first interval with the earliest finisher leaves every later interval feasible. |
| DSA-16.3 | Identify the remaining scheduling problem | After selecting an interval, scheduling the intervals starting at or after its finish gives a smaller instance of the same problem. |
| DSA-16.4 | Break the rule with weights | Earliest finish picks `[0,1)` and `[1,2)` worth one each, missing `[0,2)` worth ten. |

### L17 · Minimum spanning trees

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-17.1 | Apply the cut property | A minimum-weight edge crossing a cut of a connected undirected graph belongs to at least one minimum spanning tree. |
| DSA-17.2 | Grow Kruskal’s forest | Kruskal’s algorithm processes edges in nondecreasing weight order, accepting each edge that joins two different components. |
| DSA-17.3 | Test connectivity with disjoint sets | Two vertices in Kruskal’s forest belong to the same component exactly when their disjoint-set representatives agree. |
| DSA-17.4 | Trace path compression | If a find follows A → B → C to root C, path compression makes A point directly to C. |

### L18 · Dynamic programming

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-18.1 | Define a knapsack state | A 0/1 knapsack state gives the maximum value attainable with a specified item prefix and capacity. |
| DSA-18.2 | Memoize repeated states | Caching each requested state by item count and capacity lets later recursive calls reuse its value. |
| DSA-18.3 | Fill the table in dependency order | Tabulating knapsack rows by increasing item count makes the previous row available for each take-or-skip decision. |
| DSA-18.4 | Reconstruct the chosen items | Walking backward through recorded take-or-skip decisions recovers an optimal item set by subtracting each taken item’s weight from remaining capacity. |

### L19 · Sequence alignment

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-19.1 | Define distance between prefixes | Cell (i, j) stores the minimum cost of transforming the first i source characters into the first j target characters. |
| DSA-19.2 | Choose the cheapest final edit | Each interior cell takes the least predecessor cost after charging one for insertion, deletion, or substitution and zero for a match. |
| DSA-19.3 | Backtrack an optimal edit script | Following predecessors that attain each cell’s minimum and reversing the recorded edits yields an optimal script. |
| DSA-19.4 | Count the cells in rolling rows | With a 100-character target, two rolling rows need just 202 cells to compute the distance, regardless of source length. |

### L20 · Limits of efficient computation

| Video | Title | The one idea |
| --- | --- | --- |
| DSA-20.1 | Turn vertex cover into a decision | Given a graph and a budget k, the decision problem asks whether at most k vertices can cover every edge. |
| DSA-20.2 | Read a polynomial reduction forward | A polynomial-time reduction from A to B lets a polynomial-time solver for B decide A in polynomial time. |
| DSA-20.3 | Verify a vertex cover certificate | A verifier checks that the proposed set contains at most k graph vertices and includes an endpoint of every edge. |
| DSA-20.4 | Reduce independent set to vertex cover | In an n-vertex graph, a size-k set is independent exactly when the remaining n − k vertices form a vertex cover. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Implement a resizable array in Python with an explicit backing capacity. Plot total element copies for additive and geometric growth.
- Write a stable merge sort and randomized quicksort. Use pytest to check duplicate keys and count comparisons on sorted, reversed, and shuffled inputs.
- Build a route planner with adjacency lists and a heap. Compare its shortest paths with NetworkX on disconnected and weighted graphs.
- Implement edit distance and recover an edit script. Cross-check short strings by exhaustive enumeration and measure memory use with tracemalloc.

## Readings

- Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, and Clifford Stein. *Introduction to Algorithms*, 4th edition.
- Jon Kleinberg and Éva Tardos. *Algorithm Design*, 1st edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
