---
'title': 'Writing XOR as a product'
'part': true
'code': 'DLD-05.4'
'course': 'Digital Logic Design'
'lecture': 5
'lecture_title': 'Canonical forms'
'idea': 'ANDing (A + B) with (¬A + ¬B) excludes rows 00 and 11, giving XOR in canonical product-of-sums form.'
'youtube': ''
'prev': 'DLD-05.3'
'next': 'DLD-06.1'
'lab':
- 'type': 'guess'
  'prompt': |
    Two button sensors share a lamp. One contact closes if **at least one button is down**. The other closes if **at least one button is up**. Current reaches the lamp only through both closed contacts. When do you expect it to light?
  'options':
  - |
    When exactly one button is down.
  - |
    Whenever either button is down, including both together.
  - |
    When the buttons are in the same position.
  'reveal': |
    Press just the left button. It supplies the down signal to the first contact, while the right button supplies the up signal to the second. Both contacts close, so the lamp lights. Swap the buttons and their jobs swap too. Release both buttons and the first contact opens. Press both and the second contact opens. The two equal settings each break the path at a different point.

    It is easy to predict that both buttons down will work because the first contact remains closed. Trace the current one contact farther to see why it stops. In logic notation the two contacts act like $A+B$ and $\overline{A}+\overline{B}$. Passing both checks means taking their AND. Each sum excludes one equal-input row, leaving exactly the two rows on which XOR lights.
- 'type': 'grid'
  'prompt': |
    A cable tester drives $A=1$ and $B=0$. Fill the two probe readings before the final AND. The left probe is on $A+B$ and the right probe is on $\overline{A}+\overline{B}$.
  'head':
  - 'A'
  - 'B'
  - 'Left probe'
  - 'Right probe'
  'rows':
  - - '1'
    - '0'
    - '?'
    - '?'
  'values': '01'
  'answer': '11'
  'explain': |
    At the first probe, $A$ drives one OR input high. That gives a high reading even though $B$ is zero. For the second probe, invert the two cable signals first. The inverted $A$ is zero and the inverted $B$ is one. The second OR also has a high input, so the two probe readings in sequence are **$11$**.

    Check them by thinking about which cable fault each sum would rule out. The first sum falls only when both wires are low. The second falls only when both are high. With one wire at each level, neither reason for a low reading applies. Writing $10$ copies the cable levels across to the answer as though the probes touched the original wires. Each probe actually sits at the output of a gate that reads both wires.
- 'type': 'circuit'
  'prompt': |
    The console originally drove its cue lamp from $A+B$. The revised lamp uses $(A+B)(\overline{A}+\overline{B})$. Set the buttons to make **Before** light and **After** go dark.
  'inputs':
  - 'A'
  - 'B'
  'gates':
  - 'id': 'either'
    'type': 'OR'
    'in':
    - 'A'
    - 'B'
  - 'id': 'na'
    'type': 'NOT'
    'in':
    - 'A'
  - 'id': 'nb'
    'type': 'NOT'
    'in':
    - 'B'
  - 'id': 'released'
    'type': 'OR'
    'in':
    - 'na'
    - 'nb'
  - 'id': 'bothTests'
    'type': 'AND'
    'in':
    - 'either'
    - 'released'
  'outputs':
    'Before': 'either'
    'After': 'bothTests'
  'mode': 'target'
  'target':
    'Before': 1
    'After': 0
  'explain': |
    Start with the lamp marked Before. It rules out $00$ immediately because its OR needs a high button. To make After go dark, the newly added sum must therefore go low. Its two inputs are inverted button signals. Both inverted signals are zero only when both buttons are one. On $11$ the first sum is high, the second is low, and the final AND turns the cue lamp off.

    Trace the unequal rows as a check. On $01$, button $B$ supplies a one to the first sum and inverted $A$ supplies a one to the second. On $10$ the buttons exchange jobs. Both lamps light on both rows. Choosing $00$ would make the finished lamp dark, but it would also make the original lamp dark. The repair changes the reading only on the row that the new factor excludes.
- 'type': 'circuit'
  'prompt': |
    Only plain $A$ and $B$ reach the spare gate in this box. It supplies the factor $\overline{A}+\overline{B}$ for the mismatch lamp. Probe one unequal pair and one pair with both inputs high, then identify the gate.
  'inputs':
  - 'A'
  - 'B'
  'gates':
  - 'id': 'spare'
    'type': 'NAND'
    'in':
    - 'A'
    - 'B'
  'outputs':
    'Factor': 'spare'
  'mode': 'mystery'
  'probes': 2
  'options':
  - 'NOR'
  - 'OR'
  - 'XNOR'
  - 'NAND'
  'answer': 'NAND'
  'explain': |
    Ask when the second factor must fall to zero. Its two literals are the inverses of the input signals, and their OR falls only when both literals are zero. That happens only on $A=B=1$. On the other three input pairs, at least one original input is low and its inverse makes the second factor high. A **NAND** gate connected to the plain inputs has exactly this truth table.

    You can also move the two negations through the OR using De Morgan's law. The result is $\overline{AB}$, the output of a NAND with the original signals at its pins. The unequal-pair probe is the quickest way to rule out NOR and XNOR. Each would give zero there, extinguishing a lamp that should light. OR survives that probe, but your second reading rules it out. With both plain inputs high an OR would stay high, while the spare gate goes low.
- 'type': 'bits'
  'prompt': |
    A wiring error changes the rail indicator to $(A+B)(\overline{A}+B)$. Set $A,B$ to the **unequal** pair on which the faulty indicator goes dark.
  'width': 2
  'answer': '10'
  'show': 'none'
  'explain': |
    On an unequal pair, the first sum always has a one because one of the two inputs is high. For the product to fall, the second sum must therefore be zero. That requires both $\overline{A}=0$ and $B=0$. The first condition sets $A=1$, so the pair that loses its light is **$10$**. The working circuit would have used $\overline{B}$ in that second sum, giving the one needed to keep the light on.

    There are only two unequal pairs, which gives a quick independent check. On $01$, the high $B$ feeds both sums in the faulty circuit and both pass. On $10$, only the first passes. Choosing $01$ can come from noticing the inversion error on the second wire and assuming it spoils every case with $B=1$. Here the plain high signal on that wire actually holds the faulty factor high.
- 'type': 'input'
  'prompt': |
    You can observe only the final XOR output. Either sum in $(A+B)(\overline{A}+\overline{B})$ could be stuck at one, or the final AND output could be stuck at zero. With one fault at a time, how many distinct button pairs are needed in the smallest test set that detects every listed fault?
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    To expose the first sum stuck high, apply $00$. This is the only pair where that sum should be zero, and the healthy second sum is one there, so the fault reaches the final output. For the second sum stuck high you need $11$ by the same reasoning. Those two tests are compulsory because each fault is invisible everywhere else.

    A healthy XOR gives zero on both tests. A final output stuck low would pass them both, so apply an unequal pair such as $01$. The expected output is now one and the stuck output reads zero. Three pairs suffice, and the separate requirements prove that **3** is the minimum. Testing only $01$ and $10$ might seem thorough because it checks both directions of disagreement. On both of those pairs the two sum outputs are already high, leaving either stuck-high sum fault invisible.
- 'type': 'explain'
  'prompt': |
    Teach a lab partner to build XOR starting with the two rows where its lamp must be dark. Explain how your two checks handle all four rows and what would happen if the final gate were OR.
  'rubric':
  - |
    I named the two sums and identified the equal-input row each sum rejects.
  - |
    I traced how the buttons supply a high to both sums on each unequal row.
  - |
    I explained why the final AND lets either low veto the lamp, and tested an equal row with the proposed OR.
---

How do you light a lamp when two switches disagree if you start from the settings where the lamp must be dark? There are just two settings to rule out. Build one maxterm that goes low when both switches are off and another that goes low when both are on. A pair of switch values must pass both checks to light the lamp, so join the two results with AND.

**Exclusive OR** (XOR) gives one when its two input bits differ. A **canonical product of sums** is an AND of maxterms, one for each row where the desired output is zero. Here each sum contains a literal for each switch. The first sum, $A+B$, asks whether at least one switch is on. The second, $\overline{A}+\overline{B}$, asks whether at least one switch is off.

| Switches $AB$ | $A+B$ | $\overline{A}+\overline{B}$ | Lamp |
| --- | --- | --- | --- |
| $00$ | $0$ | $1$ | $0$ |
| $01$ | $1$ | $1$ | $1$ |
| $10$ | $1$ | $1$ | $1$ |
| $11$ | $1$ | $0$ | $0$ |

Follow the second row across. Switch $B$ supplies the one in the first sum. The inverted signal from switch $A$ supplies the one in the second. The AND gate sees two ones and lights the lamp. Exchanging the switch positions exchanges which wire supplies each one, so the other unequal pair also lights it.

**Where it breaks.** If you join the sums with OR, try the first row. The second sum is high and would light the lamp even though both switches are off. A rejected row needs just one low factor to turn the whole product off.

**Remember**

- Find the two equal-input rows where XOR must be zero.
- Build a separate sum that goes low on each of those rows.
- Check that both sums are high on each unequal pair.
