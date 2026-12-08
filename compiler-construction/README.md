# Compiler Construction

For systems programmers interested in language implementation, this course builds a compiler for a small imperative language with functions, branches, and loops. You will move from tokens to executable code, make control and data dependencies explicit, and test that optimizations preserve observable results.

20 lectures × 90 minutes · 30 hours · English · Track: Systems and compilers

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Data Structures and Algorithms](../data-structures-and-algorithms/) supplies trees, graphs, and algorithmic complexity. [Computer Systems](../computer-systems/) supplies assembly, procedure calls, and object files.

## Learning outcomes

- Construct a lexer and parser that report source locations.
- Resolve names and type-check a program against a written language specification.
- Lower structured control flow into basic blocks and SSA values.
- Compute a data-flow solution and justify an optimization using its facts.
- Generate callable code and compare its behavior with an interpreter.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | A language contract | Syntax and dynamic semantics · Observable behavior · Reference interpretation |
| 2 | Lexical analysis | Regular expressions · Finite automata · Longest-match tokenization |
| 3 | Context-free syntax | Productions · Parse trees · Ambiguity |
| 4 | Top-down parsing | Recursive descent · FIRST and FOLLOW sets · Error recovery |
| 5 | Expressions and bottom-up parsing | Precedence climbing · Shift/reduce decisions · Associativity conflicts |
| 6 | Abstract syntax | AST construction · Source spans · Tree visitors |
| 7 | Binding names | Nested scopes · Symbol tables · Shadowing |
| 8 | Static types | Typing judgments · Function signatures · Error propagation |
| 9 | Intermediate code | Three-address operations · Temporaries · Evaluation order |
| 10 | Control-flow graphs | Basic blocks · Branch targets · Short-circuit expressions |
| 11 | Data-flow analysis | Transfer functions · Meet operators · Worklist iteration |
| 12 | Dominance | Dominator trees · Dominance frontiers · Loop headers |
| 13 | Static single assignment | Phi placement · Renaming stacks · Edge-specific operands |
| 14 | Local optimization | Constant folding · Common subexpressions · Side-effect constraints |
| 15 | Global optimization | Constant propagation · Dead-code elimination · Loop-invariant motion |
| 16 | Instruction selection | Tree patterns · Addressing modes · Target constraints |
| 17 | Register allocation | Live intervals · Interference graphs · Spill code |
| 18 | Procedures and ABI | Frame layout · Argument passing · Callee-saved registers |
| 19 | Object emission and testing | Symbol linkage · Assembler integration · Differential execution |
| 20 | Compiler validation | Generated well-typed inputs · Pass isolation · Minimizing failing examples |

Videos are published on the channel as each lecture is released.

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

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
