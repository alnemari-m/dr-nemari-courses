# Compiler Construction

For systems programmers interested in language implementation, this course builds a compiler for a small imperative language with functions, branches, and loops. You will move from tokens to executable code, make control and data dependencies explicit, and test that optimizations preserve observable results.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Systems and compilers · Course code: CC

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Data Structures and Algorithms](../data-structures-and-algorithms/) supplies trees, graphs, and algorithmic complexity. [Computer Systems](../computer-systems/) supplies assembly, procedure calls, and object files.

## Learning outcomes

- Construct a lexer and parser that report source locations.
- Resolve names and type-check a program against a written language specification.
- Lower structured control flow into basic blocks and SSA values.
- Compute a data-flow solution and justify an optimization using its facts.
- Generate callable code and compare its behavior with an interpreter.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read CC-LL.V (lecture, video).

### L01 · A language contract

| Video | Title | The one idea |
| --- | --- | --- |
| CC-01.1 | Specify the shape of a statement | A syntax rule fixes where the condition and body can appear in a loop. |
| CC-01.2 | Give assignment a meaning | Assignment evaluates the right-hand side in the current state before updating the variable with the result. |
| CC-01.3 | Define observable behavior | The language contract identifies which effects of execution a compiler must preserve, including the value a function returns. |
| CC-01.4 | Interpret a countdown loop | Executing a countdown loop in the reference interpreter gives an expected return value for testing the compiled loop. |

### L02 · Lexical analysis

| Video | Title | The one idea |
| --- | --- | --- |
| CC-02.1 | Describe tokens with regular expressions | An identifier pattern can allow digits after the first character while excluding them from the first position. |
| CC-02.2 | Recognize tokens with finite automata | A finite automaton recognizes a lexeme by following character transitions from its start state to an accepting state. |
| CC-02.3 | Choose the longest token | A longest-match lexer remembers the last accepting position so it can emit the longest valid prefix when scanning stops. |
| CC-02.4 | Break a keyword tie | Giving the keyword rule priority over the identifier rule resolves their equal-length matches for `if`. |

### L03 · Context-free syntax

| Video | Title | The one idea |
| --- | --- | --- |
| CC-03.1 | Read a grammar production | A production specifies one sequence of terminals and nonterminals that can replace its left-hand nonterminal. |
| CC-03.2 | Describe nesting with recursion | A recursive expression production can describe arbitrarily nested parentheses using a finite grammar. |
| CC-03.3 | Read a parse tree | Each internal node records a production whose right-hand side appears in order as that node’s children. |
| CC-03.4 | Demonstrate ambiguity with two trees | Two parse trees for the same token sequence, such as the two groupings of `a - b - c`, establish ambiguity. |

### L04 · Top-down parsing

| Video | Title | The one idea |
| --- | --- | --- |
| CC-04.1 | Turn productions into parser calls | A recursive-descent routine recognizes a nonterminal by consuming terminals and calling routines for the nonterminals in its chosen production. |
| CC-04.2 | Predict alternatives with FIRST sets | Disjoint FIRST sets let one lookahead token select among alternatives that each consume at least one token. |
| CC-04.3 | Use FOLLOW for empty alternatives | In a predictive parsing table, a nullable alternative occupies the columns for tokens in the nonterminal’s FOLLOW set. |
| CC-04.4 | Recover after a malformed statement | Skipping tokens through a statement terminator lets the parser resume at the next statement after a syntax error. |

### L05 · Expressions and bottom-up parsing

| Video | Title | The one idea |
| --- | --- | --- |
| CC-05.1 | Climb precedence levels | A precedence-climbing call stops before an operator whose precedence falls below the call’s minimum. |
| CC-05.2 | Shift or reduce | Shifting consumes the lookahead token, while reducing replaces a recognized right-hand side on the parser stack with its nonterminal. |
| CC-05.3 | Resolve an equal-precedence conflict | For two occurrences of a left-associative operator, a shift/reduce parser reduces the first operation before shifting the second operator. |
| CC-05.4 | Trace a subtraction chain | Reducing the first subtraction in `8 - 3 - 2` groups the expression as `(8 - 3) - 2`, yielding three. |

### L06 · Abstract syntax

| Video | Title | The one idea |
| --- | --- | --- |
| CC-06.1 | Build an abstract syntax tree | A parser can represent a parenthesized expression with the enclosed AST node because the tree already records grouping. |
| CC-06.2 | Record source spans | A source span identifies a node’s text by its start position and its exclusive end position. |
| CC-06.3 | Dispatch a tree visitor | A visitor selects the operation for an AST node by dispatching on the node’s kind. |
| CC-06.4 | Locate an invalid call argument | The argument node’s span lets a diagnostic underline the offending expression inside a larger call. |

### L07 · Binding names

| Video | Title | The one idea |
| --- | --- | --- |
| CC-07.1 | Nest lexical scopes | Each nested block introduces a scope whose parent is the lexically enclosing scope. |
| CC-07.2 | Index declarations by name | A per-scope symbol table maps each declared name to the declaration that introduced it there. |
| CC-07.3 | Resolve a shadowed name | Searching outward from a use selects the nearest visible declaration of that name. |
| CC-07.4 | Trace a shadowed assignment | Assigning to an inner block’s local `x` leaves the outer `x` holding its previous value. |

### L08 · Static types

| Video | Title | The one idea |
| --- | --- | --- |
| CC-08.1 | Read a typing judgment | A typing judgment states the type of an expression under a particular set of assumptions about its free variables. |
| CC-08.2 | Check arguments against a signature | A call matches a fixed signature when it supplies one argument of the required type for each parameter in order. |
| CC-08.3 | Contain a type error | Propagating an error type from a faulty subexpression suppresses further diagnostics caused solely by that fault. |
| CC-08.4 | Diagnose a missing argument | Comparing a one-argument call with its two-parameter signature identifies an arity error at the call site. |

### L09 · Intermediate code

| Video | Title | The one idea |
| --- | --- | --- |
| CC-09.1 | Emit three-address arithmetic | A three-address arithmetic instruction names a destination and applies one operator to at most two source operands. |
| CC-09.2 | Name intermediate results | A temporary gives a subexpression’s result a name that later instructions can use. |
| CC-09.3 | Preserve evaluation order | Lowering side-effecting operands into separate instructions must respect the evaluation order specified by the source language. |
| CC-09.4 | Lower a nested function call | Lowering `f(g(x))` places the result of `g(x)` in a temporary that becomes the argument to `f`. |

### L10 · Control-flow graphs

| Video | Title | The one idea |
| --- | --- | --- |
| CC-10.1 | Find basic block boundaries | A branch target starts a basic block because control can enter there independently of the preceding instruction. |
| CC-10.2 | Connect branch targets | A block’s outgoing edges identify the blocks that can execute immediately after it. |
| CC-10.3 | Lower short-circuit conjunction | A branch on the left operand of `&&` reaches the right operand’s block only along its true edge. |
| CC-10.4 | Trace a skipped increment | If `bump()` increments a counter, taking the false edge in `ready && bump()` leaves the counter unchanged. |

### L11 · Data-flow analysis

| Video | Title | The one idea |
| --- | --- | --- |
| CC-11.1 | Transfer liveness across an assignment | Scanning backward across an assignment removes its destination from the live set before adding the variables its right-hand side uses. |
| CC-11.2 | Choose a meet for liveness | Liveness takes the union of successor live-in sets, their meet under reverse inclusion, to retain values needed along either branch. |
| CC-11.3 | Schedule work when facts change | When a block’s live-in set changes, a backward worklist solver schedules its predecessors for reconsideration. |
| CC-11.4 | Follow liveness around a loop | If the loop header reads `i` before redefining it, the back edge makes `i` live on exit from the body. |

### L12 · Dominance

| Video | Title | The one idea |
| --- | --- | --- |
| CC-12.1 | Test dominance with paths | Block A dominates reachable block B if every path from entry to B passes through A. |
| CC-12.2 | Build the dominator tree | Each reachable block except entry has its closest strict dominator, called its immediate dominator, as its parent. |
| CC-12.3 | Locate a dominance frontier | A block belongs to D’s dominance frontier if D dominates one of its predecessors but does not strictly dominate the block. |
| CC-12.4 | Identify a natural loop header | An edge whose target dominates its source is a back edge to a natural loop header. |

### L13 · Static single assignment

| Video | Title | The one idea |
| --- | --- | --- |
| CC-13.1 | Place phi nodes at joins | Iterating dominance frontiers from a variable’s definition blocks identifies where to place its phi nodes. |
| CC-13.2 | Rename with a definition stack | During dominator-tree traversal, the top of each variable’s stack supplies its current SSA name at an ordinary use. |
| CC-13.3 | Associate phi operands with edges | A phi node selects the operand associated with the incoming edge that control just followed. |
| CC-13.4 | Trace a loop counter’s phi | A loop header’s phi takes the counter’s initial value on entry and its updated value on the back edge. |

### L14 · Local optimization

| Video | Title | The one idea |
| --- | --- | --- |
| CC-14.1 | Fold constant expressions | Constant folding evaluates an operation at compile time using the arithmetic rules of the code being optimized. |
| CC-14.2 | Reuse a common subexpression | Within a basic block, a repeated pure computation on unchanged operands can reuse its earlier result. |
| CC-14.3 | Account for side effects | A write to a location invalidates any cached load result that depends on the location’s old contents. |
| CC-14.4 | Test load reuse across a call | If a function increments a global counter, reusing a load from before the call yields the counter’s old value. |

### L15 · Global optimization

| Video | Title | The one idea |
| --- | --- | --- |
| CC-15.1 | Propagate constants across a join | A variable stays constant at a join when every executable incoming path supplies the same constant. |
| CC-15.2 | Eliminate a dead computation | A terminating, side-effect-free instruction that cannot trap can be deleted when its result has no uses. |
| CC-15.3 | Hoist a loop-invariant computation | A pure operation safe to speculate can move to a loop preheader when all its operands are available there and loop-invariant. |
| CC-15.4 | Test hoisting on an empty loop | On a target where division by zero traps, hoisting `1 / n` before a zero-trip loop can introduce a trap. |

### L16 · Instruction selection

| Video | Title | The one idea |
| --- | --- | --- |
| CC-16.1 | Match instruction tree patterns | A target instruction can implement an entire matching subtree of the intermediate representation. |
| CC-16.2 | Select an addressing mode | A load can absorb part of an address calculation when the target addressing mode expresses that calculation. |
| CC-16.3 | Satisfy a tied operand constraint | A two-address add requires its destination to occupy the same location as one input. |
| CC-16.4 | Match a scaled array address | An x86 load can encode `base + index * 4` directly using its scaled-index addressing mode. |

### L17 · Register allocation

| Video | Title | The one idea |
| --- | --- | --- |
| CC-17.1 | Construct a live interval | A single live interval spans from the first live position of a value to its last in linear instruction order. |
| CC-17.2 | Read an interference graph | An interference edge records that two values need distinct contents at the same time and therefore cannot share a register. |
| CC-17.3 | Insert spill code | Spilling keeps a value in a stack slot between the instructions that need it in a register. |
| CC-17.4 | Find a hole in an interval | A single interval can span blocks where its value is dead, making register pressure appear higher than it is. |

### L18 · Procedures and ABI

| Video | Title | The one idea |
| --- | --- | --- |
| CC-18.1 | Lay out a stack frame | Frame layout assigns stack objects offsets that satisfy their size and alignment requirements. |
| CC-18.2 | Locate incoming arguments | The calling convention determines which register or stack location carries each scalar argument at function entry. |
| CC-18.3 | Preserve callee-saved registers | A function that changes a callee-saved register must restore its incoming value before returning to its caller. |
| CC-18.4 | Detect swapped arguments from C | Calling compiled subtraction from C with 2 and 7 distinguishes correct argument order (−5) from reversed order (5). |

### L19 · Object emission and testing

| Video | Title | The one idea |
| --- | --- | --- |
| CC-19.1 | Export a function symbol | Exporting a function symbol lets the linker resolve a reference to it from the C harness’s object file. |
| CC-19.2 | Assemble a relocatable object | The assembler emits a relocation when an address in the generated code still needs adjustment by the linker. |
| CC-19.3 | Compare native and interpreted execution | Running the same function on identical inputs through the interpreter and native harness exposes disagreements in observable results. |
| CC-19.4 | Trace an unresolved symbol | A local definition of `step` in the compiled object cannot satisfy the C harness’s external reference to `step`. |

### L20 · Compiler validation

| Video | Title | The one idea |
| --- | --- | --- |
| CC-20.1 | Generate well-typed expressions | To generate an integer expression, a typed generator can choose integer addition and recursively request two integer operands. |
| CC-20.2 | Compare behavior around one pass | Running LLVM IR before and after a single pass with lli can isolate a change in the program’s return value. |
| CC-20.3 | Shrink a failing program | A reducer accepts a smaller input when it still has defined behavior and reproduces the failure under investigation. |
| CC-20.4 | Reduce a short-circuit failure | A reduced test can expose an erroneous call in `false && bump()` by returning the counter that `bump()` increments. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Write a lexer and recursive-descent parser in Python. Use pytest to check precedence, source ranges, and recovery after a malformed statement.
- Implement a scope and type checker alongside a tree-walking interpreter. Include nested shadowing, invalid calls, and short-circuit side effects.
- Lower the language to LLVM IR. Run LLVM’s verifier and compare results from lli with the interpreter on generated well-typed programs.
- Implement liveness or constant propagation over your own basic blocks. Inspect changed IR and verify behavior before and after the pass.
- Compile a function to a native object with LLVM and link it to a C harness with Clang. Check signed arguments, calls, and return values across the boundary.

## Readings

- Alfred V. Aho, Monica S. Lam, Ravi Sethi, and Jeffrey D. Ullman. *Compilers: Principles, Techniques, and Tools*, 2nd edition.
- Keith D. Cooper and Linda Torczon. *Engineering a Compiler*, 3rd edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
