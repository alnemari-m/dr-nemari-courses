---
'title': 'Holding a one through a transition'
'part': true
'code': 'DLD-11.4'
'course': 'Digital Logic Design'
'lecture': 11
'lecture_title': 'Combinational timing'
'idea': 'Adding the term BC to AB + (¬A)C keeps the output high while A changes with B and C both high.'
'youtube': ''
'prev': 'DLD-11.3'
'next': 'DLD-12.1'
'lab':
- 'type': 'guess'
  'prompt': |
    Two commands B and C are both high. As selector A moves, the two paths in $AB+\overline{A}C$ may both go
    low briefly. You have one spare input on the final OR. Which wire would keep the output high through
    this handoff and still give the correct settled output on every switch setting?
  'options':
  - |
    A wire tied permanently high.
  - |
    A wire high when B and C are both high.
  - |
    A wire carrying B directly.
  'reveal': |
    Try the wire that carries the product $BC$. With both commands already high, that wire carries a one
    before the selector moves. It still carries a one if both of the original paths briefly drop out. Even
    in that gap the OR sees a high input. The selector can finish moving at its own pace.

    Check the price of that extra connection on the other rows. Whenever either command is low, the product
    is zero and the original paths decide the output. When both commands are high, either position of the
    selector already asks for a high. Now try a permanent one at the spare pin. With both commands low it
    lights the output by mistake. Wiring B directly has a subtler fault. Set B high, C low and select C.
    That spare wire would override the selected low.
- 'type': 'circuit'
  'mode': 'mystery'
  'prompt': |
    A supplier sends an unlabelled two-input gate for the spare socket. Test it before fitting it. Probe a
    pair where B and C differ, then probe both high. Which gate produced those two readings?
  'inputs':
  - 'B'
  - 'C'
  'gates':
  - 'id': 'cover'
    'type': 'AND'
    'in':
    - 'B'
    - 'C'
  'outputs':
    'Extra': 'cover'
  'probes': 2
  'options':
  - 'AND'
  - 'OR'
  - 'XOR'
  'answer': 'AND'
  'explain': |
    Start at the pair for which the selector can move between two high sources. At $B=C=1$ the spare gate
    must supply a steady one, including any moment when both selector-dependent paths supply zero. AND gives
    one on this pair. Examine the other three pairs. Each has a zero on at least one pin, so AND supplies
    zero and lets the original paths determine the result. That gives exactly the product $BC$.

    OR is an attractive choice because it gives a one on the pair you want to protect. It also gives a one
    with $B=0$ and $C=1$. If $A=1$ selects the zero on $B$, the extra OR would wrongly force the output
    high. XOR fails the very first test because its two inputs agree when both are high. Checking the three
    remaining pairs protects the function at the steady selector positions as well as during a change.
- 'type': 'grid'
  'prompt': |
    Five aisle lights use $AB+\overline{A}C$ with a shared selector A. Each light has its own extra $BC$
    wire into its OR. The command pairs below have been steady for a long time. Mark **1** for each aisle
    where that extra wire alone guarantees a high through the selector change, and **0** elsewhere.
  'head':
  - 'Aisle'
  - 'B'
  - 'C'
  - 'Protected by BC?'
  'rows':
  - - '1'
    - '1'
    - '1'
    - '?'
  - - '2'
    - '1'
    - '0'
    - '?'
  - - '3'
    - '0'
    - '0'
    - '?'
  - - '4'
    - '1'
    - '1'
    - '?'
  - - '5'
    - '0'
    - '1'
    - '?'
  'values': '01'
  'answer': '10010'
  'explain': |
    Look for an OR input that can supply a one all the way through the selector change. The new AND gate
    reads only the two local signals, so once they have settled its output is independent of the selector.
    Aisle 1 has both local signals high and therefore supplies a one on the new wire. Aisles 2 and 3 each
    have at least one zero. Aisle 4 supplies a one, and aisle 5 has a zero on $B$. Only aisles 1 and 4
    qualify, giving a count of two.

    To see why these are the aisles that need the extra wire, consider aisle 1 at the two selector
    positions. When $A=1$, the original circuit gets its one from $AB$. When $A=0$, it gets its one from
    $\overline{A}C$. Either path can take time to respond. Even if both original wires briefly carry zero,
    the third wire already carries one and the OR output stays high. The same reasoning applies to aisle 4.

    Counting four aisles would give credit whenever *either* local signal is high. The extra gate forms
    their product, which requires both. A lighting controller can use this extra term to keep its enable
    line continuously asserted while it switches between two active command sources.
- 'type': 'circuit'
  'mode': 'target'
  'prompt': |
    A technician tries wiring B directly to the spare pin. The first lamp shows the original
    $AB+\overline{A}C$. The second shows the result with B added to its final OR. Find a settled setting
    where the **original is low** and the **repair is high**. Read your three switches as the row number, A
    most significant.
  'inputs':
  - 'A'
  - 'B'
  - 'C'
  'gates':
  - 'id': 'na'
    'type': 'NOT'
    'in':
    - 'A'
  - 'id': 'p'
    'type': 'AND'
    'in':
    - 'A'
    - 'B'
  - 'id': 'q'
    'type': 'AND'
    'in':
    - 'na'
    - 'C'
  - 'id': 'f'
    'type': 'OR'
    'in':
    - 'p'
    - 'q'
  - 'id': 'bad'
    'type': 'OR'
    'in':
    - 'f'
    - 'B'
  'outputs':
    'Original': 'f'
    'Repair': 'bad'
  'target':
    'Original': 0
    'Repair': 1
  'explain': |
    Search for a row where the original output is low and the new wire is high. An extra input to an OR can
    only change a zero into a one. The new wire is $B$, so take $B=1$. If $A=1$, the original product $AB$
    already supplies a one and the repair makes no difference. That leaves $A=0$. In that selector position
    the original output takes the value of $C$, which must therefore be zero for the repair to be wrong.

    In the requested order the three bits are `010`. Its only set bit has weight two, so the bad row is 2.
    Choosing row three also puts a one on the new wire, but its $C$ input is one as well. The original
    output on that row was already high. The extra $C$ in the correct repair $BC$ excludes exactly the
    troublesome row when the selector chooses $C$.
- 'type': 'input'
  'prompt': |
    Three sealed circuits have separate outputs $F_i=A_iB+\overline{A_i}C$ and share B and C. Form $BC$
    once, then OR it into each accessible output separately. Only two-input AND and OR gates are available.
    One output wire may feed several gates. How many additional gates do you need?
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    Start at the two shared inputs. One AND computes the product $BC$. Its output can feed three input pins,
    so you can run a copy of that wire to each of the existing circuits. Each protected output now needs one
    OR with its own $F_i$ on one pin and the shared product on the other. The parts list contains one AND
    and three ORs, giving four added gates.

    Check why the sharing stops there. When $B$ and $C$ differ, the three selector settings can give
    different $F_i$ values. Each output therefore needs its own connection through an OR. When $B=C=1$ and
    the product has settled, the shared high covers every handoff. A count of six would build a separate AND
    for each output even though all three of those gates would read the same two input wires and produce the
    same value.
- 'type': 'input'
  'prompt': |
    Start settled at $A=0,B=0,C=1$. B rises at 20 ns and stays high. The extra $BC$ reaches high at the
    final OR within 6 ns. C stays high. When you raise A, the old $\overline{A}C$ wire holds high for at
    least 3 ns. You need the extra wire high for at least 1 ns before the old wire can begin to fall. What
    is the earliest whole-nanosecond time you may raise A?
  'answer': '24'
  'accept':
    'num': 24
  'explain': |
    The old product initially supplies a one because $A$ is low and $C$ is high. The extra product starts
    low. When $B$ rises at 20 ns, the extra product can take until 26 ns to reach high at the OR. To
    guarantee one full nanosecond with both wires high, the earliest possible fall of the old product must
    be at 27 ns or later.

    Work backward along the old path. Raising the selector three nanoseconds before 27 ns places its rise at
    24 ns. Even the fastest allowed fall then leaves the required overlap. As a boundary check, try raising
    the selector at 23 ns. The old wire could begin falling at 26 ns just as the new wire reaches high,
    giving zero guaranteed overlap. Waiting until 27 ns to move the selector would work, but it overlooks
    the three nanoseconds for which the old path is already guaranteed to hold.
- 'type': 'explain'
  'prompt': |
    Someone wants to remove the $BC$ gate because the two circuits match on every settled truth-table row.
    Use one selector handoff to explain what that comparison misses. Tell them what has to be true about the
    extra wire before the handoff.
  'rubric':
  - |
    I checked what adding BC does when one command is low and when both are high.
  - |
    I traced the final OR inputs during a gap between the two selector-dependent paths.
  - |
    I explained when the extra wire must reach high for it to cover the gap.
---

How can you keep a high output through a change of selector without having to match two gate delays? In $F=AB+\overline{A}C$, the selector $A$ chooses which product can supply a one. With $B$ and $C$ both high, you already know the answer for either position of the selector. Give that fact its own wire to the output gate.

The **consensus term** here is $BC$, the product of the two conditions that stay high on both sides of the handoff. A **redundant term** is a term you can add without changing any settled truth-table answer. Check that description against $BC$. When either input to this product is zero, it contributes zero to the OR. When both inputs are one, the original function already gives one at either value of $A$.

Connect $BC$ to a third input of the final OR. Hold $B=C=1$ long enough for the new wire to settle, then let $A$ fall. Suppose $AB$ falls at $9\,\text{ns}$ and $\overline{A}C$ rises at $14\,\text{ns}$. During those five nanoseconds the original pair reads $0,0$. Read all three OR inputs now. They are $0,0,1$. The OR has a high input before, during and after the handoff, so there is no low pulse to pass on.

It is tempting to tie the third pin permanently high because that also fixes this one trace. Try $A=1$, $B=0$, $C=1$. The selected input is $B$, so the output must be zero. A permanent high gives the wrong answer there. The product $BC$ gives zero and preserves that row.

### Remember

- Use the two conditions that remain true as the selector changes.
- Check that the extra product preserves every settled output.
- The extra wire must already be high when the original paths lose their high.
