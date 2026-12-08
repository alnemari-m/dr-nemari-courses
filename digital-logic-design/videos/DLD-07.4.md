---
'title': 'Selecting XOR with one multiplexer'
'part': true
'code': 'DLD-07.4'
'course': 'Digital Logic Design'
'lecture': 7
'lecture_title': 'Building with multiplexers'
'idea': 'With A as select, choosing B when A is zero and ¬B when A is one implements XOR.'
'youtube': ''
'prev': 'DLD-07.3'
'next': 'DLD-08.1'
'lab':
- 'type': 'guess'
  'prompt': |
    A mismatch lamp should light exactly when switches $A$ and $B$ disagree. With $A=0$ a mux passes $B$ straight to the lamp. You get to wire the pin selected when $A=1$. Which signal belongs there?
  'options':
  - 'A constant high level'
  - 'Another copy of $B$'
  - 'The inverted level of $B$'
  'reveal': |
    Hold the control at one and try the two positions of the other switch. With $B=0$ the switches disagree and the lamp needs a one. With $B=1$ the switches agree and the lamp needs a zero. The signal with those two readings is the complement of $B$. Connect an inverter between the switch and the pin selected by a high control.

    You can check the whole design by closing both switches and then opening both. The first setting passes the inverted level of a closed switch, giving zero. The second passes the direct level of an open switch, also giving zero. A constant high on the second pin would pass the first test with only $A$ high, then light the lamp again when $B$ closes. Taking both positions into account is what makes one mux and an inverter act as an exclusive OR.
- 'type': 'circuit'
  'prompt': |
    A meter’s range switch $A$ selects either contact $B$ directly (zero range) or its complement (one range). The gates implement those two paths. A technician sees both the **Range** probe and the **Meter** probe high. Reproduce that reading with the two switches.
  'inputs':
  - 'A'
  - 'B'
  'gates':
  - 'id': 'g1'
    'type': 'BUF'
    'in':
    - 'A'
  - 'id': 'g2'
    'type': 'NOT'
    'in':
    - 'A'
  - 'id': 'g3'
    'type': 'NOT'
    'in':
    - 'B'
  - 'id': 'g4'
    'type': 'AND'
    'in':
    - 'g2'
    - 'B'
  - 'id': 'g5'
    'type': 'AND'
    'in':
    - 'g1'
    - 'g3'
  - 'id': 'g6'
    'type': 'OR'
    'in':
    - 'g4'
    - 'g5'
  'outputs':
    'Range': 'g1'
    'Meter': 'g6'
  'mode': 'target'
  'target':
    'Range': 1
    'Meter': 1
  'explain': |
    Read the select probe first. Its high level tells you the output probe is connected to the complemented contact signal. Since the output is high, the inverter must be producing a one. Trace that signal back through the inverter to its input. The only input level that an inverter turns into one is zero, so the contact carries $0$.

    As a check, start with the other possible contact level. If $B$ were one, both the range bit and the contact would be one. Equal bits give a low XOR result, which disagrees with the output probe. Copying the measured high straight back to the contact would be a good shortcut in the pass-through range, where $A=0$. The selected path here contains an inversion, so the level at one end of that path is the opposite of the level at the other.
- 'type': 'grid'
  'prompt': |
    Four parcels arrive at a scanner in the order shown. Orientation $A=0$ selects the label bit $B$. Orientation $A=1$ selects its complement. Set each output cell to the reading for that parcel.
  'head':
  - 'Parcel'
  - 'Orientation A'
  - 'Label B'
  - 'Output'
  'rows':
  - - 'First'
    - '1'
    - '1'
    - '?'
  - - 'Second'
    - '1'
    - '0'
    - '?'
  - - 'Third'
    - '0'
    - '0'
    - '?'
  - - 'Fourth'
    - '0'
    - '1'
    - '?'
  'values': '01'
  'answer': '0101'
  'explain': |
    Follow the selected wire for each parcel, keeping the arrival order on the sheet. The first parcel selects the inverted wire and carries a high label, so its output is zero. The second takes the same wire with a low label, so its output is one. The last two parcels use the direct wire. Their low and high labels reach the output unchanged. The four recorded bits therefore read $0101$.

    Check the column by covering the output and circling pairs whose two inputs differ. Only the second and fourth parcels get circles, exactly where the ones appear. Copying the label column straight across gives $1001$. That agrees on the last two parcels because the mux happens to select the direct wire there. Try it on the first parcel. The inverted pin is the one connected to the scanner output and it carries zero.
- 'type': 'input'
  'prompt': |
    A lens tester uses $A$ to select $B$ or its complement, implementing XOR. It starts at $(A,B)=(0,1)$ and ends at $(1,0)$. Compare the settled readings at those two settings. Does the output bit differ between the readings? Enter yes or no.
  'answer': 'no'
  'accept':
    'text':
    - 'no'
    - 'No'
    - 'NO'
  'explain': |
    At the start the zero select passes the direct data wire. That wire carries one, so the initial reading is high. At the end the select has moved to the complemented wire. By this point $B$ is zero, giving a one on the complemented wire. The final reading is high too. The answer to whether the two readings differ is no.

    The definition of XOR gives a check that works without tracing the pins. In the first setting the control bit is the zero member of a mismatched pair. In the second setting the data bit is the zero member. Both pairs contain exactly one high bit, which is enough for XOR to give one. A yes answer might follow from flipping $A$ on paper while leaving $B$ at its first value. That calculation tests a third input pair. Use both of the stated end values when comparing the readings.
- 'type': 'input'
  'prompt': |
    A board intended to compute $A\mathbin{\oplus}B$ has $A$ on select, but its mux data pins are swapped. It passes $\overline B$ at $A=0$ and $B$ at $A=1$. For how many of the four possible input pairs does the board still give the intended XOR value? Enter a decimal count of pairs.
  'answer': '0'
  'accept':
    'num': 0
  'explain': |
    Take the two pairs with $A=0$ first. The required output on these pairs is $B$. The swapped mux passes its complement, which differs from $B$ both when $B=0$ and when $B=1$. Neither pair works. Now hold $A=1$. The required output is the complement of $B$, and the swapped mux passes $B$ directly. Again, either value you choose for $B$ gives the opposite of the required answer. The number of matching pairs is $0$.

    There is a useful check in the meaning of the resulting lamp signal. With the swapped pins, the lamp lights for $00$ and $11$. Those are precisely the two pairs with equal inputs. XOR lights on the other two pairs. Counting 2 because the swapped board has two lit rows checks only how often the lamp goes on. To test a logic function, each lit row must also have the right input label.
- 'type': 'input'
  'prompt': |
    Six independent bits $B_0$ through $B_5$ each need an output $A\mathbin{\oplus}B_i$ for one shared control $A$. You have one ordinary mux per output. Either XOR operand may serve as that mux's select, and a wire may feed several pins. Only raw inputs and the outputs of added NOT gates are available for wiring. What is the minimum number of added NOT gates? Enter a decimal gate count.
  'answer': '1'
  'accept':
    'num': 1
  'explain': |
    Try putting $B_i$ on the select pin of its own mux. When that bit is zero, the lane should give $A$, so connect $A$ to every zero pin. When the bit is one, the lane should give the complement of $A$. Run $A$ through one NOT gate and branch its output to every one pin. Each lane can now pick either version independently. The six outputs together use just $1$ added gate.

    To check the minimum, consider even one lane with its select held high. Its output must be the complement of the remaining operand for *both* levels of that operand. No raw wire supplies that relationship for independent inputs, so the design needs at least one inversion. A count of 6 comes from choosing $A$ as select everywhere and inverting each $B_i$ separately. That circuit works, but XOR also allows the inputs to exchange roles, making it possible to share the single inverted signal.
- 'type': 'explain'
  'prompt': |
    Show a partner how to wire a two-input mux as an XOR gate. Give them a bench test for swapped pins, then explain how you would share an inverter across six lanes with one common operand.
  'rubric':
  - 'I named the select wire and stated which level the direct and inverted data wires deliver in each mode.'
  - 'I walked through an input pair and predicted the readings on a correctly wired mux and one with the data pins swapped.'
  - 'I explained why exchanging the XOR operands lets all six lanes use the same inverted signal.'
---

How can one control wire make a lamp show the opposite of a switch setting? Start with a switch bit $B$ and ask for the lamp to copy it when control $A$ is zero. When $A$ is one, ask for the lamp to light if the switch is off and go dark if the switch is on. Those two requests give you the two data connections of a mux.

**Exclusive OR (XOR)** gives a one when its two inputs differ. A **complement** is the opposite level of a bit, written $\overline{B}$ for input $B$. Look at what disagreement means with $A=0$. The inputs differ exactly when $B=1$, so the zero cofactor is $B$. With $A=1$, they differ exactly when $B=0$, so the one cofactor is $\overline{B}$. Wire $A$ to select, $B$ to $I_0$, and the output of an inverter on $B$ to $I_1$.

| $A$ | $B$ | Signal passed | Lamp |
| --- | --- | --- | --- |
| $0$ | $0$ | $B$ | $0$ |
| $0$ | $1$ | $B$ | $1$ |
| $1$ | $0$ | $\overline{B}$ | $1$ |
| $1$ | $1$ | $\overline{B}$ | $0$ |

Try the last row at the mux pins. The switch puts a one on $I_0$ and the inverter puts a zero on $I_1$. A high select connects the lamp to that zero. Treating a high select as an instruction to light the lamp gives the wrong result on this row. Keep the select high and open switch $B$. The lamp now comes on, just as you expect when the two inputs differ. The same mux handles both settings. A single inverter supplies the opposite switch level at its second data pin.

**Remember**

- With $A=0$, the output copies $B$.
- With $A=1$, the output copies the complement of $B$.
- Use the two equal-input rows to check that XOR goes low on both.
