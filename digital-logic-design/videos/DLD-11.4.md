---
title: Holding a one through a transition
part: true
code: DLD-11.4
course: Digital Logic Design
lecture: 11
lecture_title: Combinational timing
idea: Adding the term BC to AB + (¬A)C keeps the output high while A changes with B and C both high.
youtube: ''
prev: DLD-11.3
next: DLD-12.1
tries:
- code: Question 1 of 5
  q: 'Five aisle lights each use $AB+\overline{A}C$ with a shared selector $A$. Their local $(B,C)$ pairs, in aisle order, have been steady at $(1,1),(1,0),(0,0),(1,1),(0,1)$. Each light gets a third input to its OR gate carrying $BC$. For how many aisles does this third input guarantee a high light command throughout a change in $A$?

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Look for an OR input that can supply a one all the way through the selector change. The new AND gate reads only the two local signals, so once they have settled its output is independent of the selector. Aisle 1 has both local signals high and therefore supplies a one on the new wire. Aisles 2 and 3 each have at least one zero. Aisle 4 supplies a one, and aisle 5 has a zero on $B$. Only aisles 1 and 4 qualify, giving a count of two.


    To see why these are the aisles that need the extra wire, consider aisle 1 at the two selector positions. When $A=1$, the original circuit gets its one from $AB$. When $A=0$, it gets its one from $\overline{A}C$. Either path can take time to respond. Even if both original wires briefly carry zero, the third wire already carries one and the OR output stays high. The same reasoning applies to aisle 4.


    Counting four aisles would give credit whenever *either* local signal is high. The extra gate forms their product, which requires both. A lighting controller can use this extra term to keep its enable line continuously asserted while it switches between two active command sources.

    '
- code: Question 2 of 5
  q: 'A board has a spare two-input gate for the extra OR input on $AB+\overline{A}C$. Its inputs are $B$ and $C$. The spare gate must give one when both are high and zero for the three other pairs. Which gate do you fit? Enter one name from AND, OR, XOR.

    '
  answer: AND
  accept:
    text:
    - AND
    - and
  explain: 'Start at the pair for which the selector can move between two high sources. At $B=C=1$ the spare gate must supply a steady one, including any moment when both selector-dependent paths supply zero. AND gives one on this pair. Examine the other three pairs. Each has a zero on at least one pin, so AND supplies zero and lets the original paths determine the result. That gives exactly the product $BC$.


    OR is an attractive choice because it gives a one on the pair you want to protect. It also gives a one with $B=0$ and $C=1$. If $A=1$ selects the zero on $B$, the extra OR would wrongly force the output high. XOR fails the very first test because its two inputs agree when both are high. Checking the three remaining pairs protects the function at the steady selector positions as well as during a change.

    '
- code: Question 3 of 5
  q: 'A repair connects $B$ alone to the spare input of the final OR in $F=AB+\overline{A}C$. Compare the repaired circuit with the original at all eight settled inputs. Which single row now has the wrong output? Enter the decimal row number using $A,B,C$ as the bits, with $A$ most significant.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Search for a row where the original output is low and the new wire is high. An extra input to an OR can only change a zero into a one. The new wire is $B$, so take $B=1$. If $A=1$, the original product $AB$ already supplies a one and the repair makes no difference. That leaves $A=0$. In that selector position the original output takes the value of $C$, which must therefore be zero for the repair to be wrong.


    In the requested order the three bits are `010`. Its only set bit has weight two, so the bad row is 2. Choosing row three also puts a one on the new wire, but its $C$ input is one as well. The original output on that row was already high. The extra $C$ in the correct repair $BC$ excludes exactly the troublesome row when the selector chooses $C$.

    '
- code: Question 4 of 5
  q: 'Three selectors $A_1,A_2,A_3$ have separate existing outputs $F_i=A_i B+\overline{A_i}C$ and share the same $B,C$ wires. The existing gates are sealed. Form $BC$ once and OR it into each accessible $F_i$ to make three separate protected outputs. Only two-input AND and OR gates are available, and one wire may feed several gates. How many additional gates does this wiring require? Enter a decimal count.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Start at the two shared inputs. One AND computes the product $BC$. Its output can feed three input pins, so you can run a copy of that wire to each of the existing circuits. Each protected output now needs one OR with its own $F_i$ on one pin and the shared product on the other. The parts list contains one AND and three ORs, giving four added gates.


    Check why the sharing stops there. When $B$ and $C$ differ, the three selector settings can give different $F_i$ values. Each output therefore needs its own connection through an OR. When $B=C=1$ and the product has settled, the shared high covers every handoff. A count of six would build a separate AND for each output even though all three of those gates would read the same two input wires and produce the same value.

    '
- code: Question 5 of 5
  q: 'A protected circuit starts settled with $A=0,B=0,C=1$. At $20\,\text{ns}$, $B$ rises and stays high. The $BC$ wire at the final OR settles within $6\,\text{ns}$ of that rise. You will raise $A$ once, with $C$ still high. The old $\overline{A}C$ wire cannot begin falling until at least $3\,\text{ns}$ after $A$ rises. Require $BC$ to be high for at least $1\,\text{ns}$ before that wire can start falling. At what earliest whole-nanosecond time may you raise $A$?

    '
  answer: '24'
  accept:
    num: 24
  explain: 'The old product initially supplies a one because $A$ is low and $C$ is high. The extra product starts low. When $B$ rises at 20 ns, the extra product can take until 26 ns to reach high at the OR. To guarantee one full nanosecond with both wires high, the earliest possible fall of the old product must be at 27 ns or later.


    Work backward along the old path. Raising the selector three nanoseconds before 27 ns places its rise at 24 ns. Even the fastest allowed fall then leaves the required overlap. As a boundary check, try raising the selector at 23 ns. The old wire could begin falling at 26 ns just as the new wire reaches high, giving zero guaranteed overlap. Waiting until 27 ns to move the selector would work, but it overlooks the three nanoseconds for which the old path is already guaranteed to hold.

    '
---

How can you keep a high output through a change of selector without having to match two gate delays? In $F=AB+\overline{A}C$, the selector $A$ chooses which product can supply a one. With $B$ and $C$ both high, you already know the answer for either position of the selector. Give that fact its own wire to the output gate.

The **consensus term** here is $BC$, the product of the two conditions that stay high on both sides of the handoff. A **redundant term** is a term you can add without changing any settled truth-table answer. Check that description against $BC$. When either input to this product is zero, it contributes zero to the OR. When both inputs are one, the original function already gives one at either value of $A$.

Connect $BC$ to a third input of the final OR. Hold $B=C=1$ long enough for the new wire to settle, then let $A$ fall. Suppose $AB$ falls at $9\,\text{ns}$ and $\overline{A}C$ rises at $14\,\text{ns}$. During those five nanoseconds the original pair reads $0,0$. Read all three OR inputs now. They are $0,0,1$. The OR has a high input before, during and after the handoff, so there is no low pulse to pass on.

It is tempting to tie the third pin permanently high because that also fixes this one trace. Try $A=1$, $B=0$, $C=1$. The selected input is $B$, so the output must be zero. A permanent high gives the wrong answer there. The product $BC$ gives zero and preserves that row.

### Remember

- Use the two conditions that remain true as the selector changes.
- Check that the extra product preserves every settled output.
- The extra wire must already be high when the original paths lose their high.
