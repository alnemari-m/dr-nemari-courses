---
title: Driving a wire with assign
part: true
code: DLD-12.1
course: Digital Logic Design
lecture: 12
lecture_title: Describing combinational logic
idea: A Verilog continuous assignment drives a net with the value of its right-hand expression as its operands change.
youtube: ''
prev: DLD-11.4
next: DLD-12.2
tries:
- code: Question 1 of 5
  q: 'A loading dock drives its green lamp with the Verilog line `assign green = parked & clear;`, where all three signals are single bits. Starting from $(\text{parked},\text{clear})=(0,0)$, the inputs visit $(1,0)$, $(1,1)$, $(0,1)$, and $(0,0)$ in order, settling at every step. How many times does the value on the green wire change after the initial state has settled?

    '
  answer: '2'
  accept:
    num: 2
  explain: 'The continuous assignment connects the green wire to the result of a one-bit AND. To draw the wire''s trace, work out the value of the expression at each step, including the starting point. That first value gives you something to compare with the value after the first input move.


    | Parked | Clear | Green |

    | --- | --- | --- |

    | 0 | 0 | 0 |

    | 1 | 0 | 0 |

    | 1 | 1 | 1 |

    | 0 | 1 | 0 |

    | 0 | 0 | 0 |


    Read down the green column. When the truck parks, the uncleared dock keeps the lamp low. Clearing the dock while the truck is parked makes the wire rise. When the truck leaves, the wire falls. Removing clearance from the empty dock then leaves the lamp low. The single visit to the lit condition has two boundaries, one rise on the way in and one fall on the way out.


    Four is a tempting count because the inputs move four times. The assignment keeps driving the value of its expression through all four moves, and two of the moves produce the same result as the preceding row. In hardware the same behavior comes from an AND gate wired directly to the lamp driver, so a change of either sensor can affect the lamp as soon as the gate responds.

    '
- code: Question 2 of 5
  q: 'A three-bit pattern generator uses `assign stripe = ink ^ mask;`, where the caret means bitwise XOR. All three wires are three bits wide. With `ink` held at `101`, the mask changes from `011` to `111`. What settles on `stripe`? Enter exactly three bits, most significant first.

    '
  answer: '010'
  accept:
    text:
    - '010'
    - '0b010'
    - 0B010
  explain: 'Use the mask present after the change. XOR gives one in each position where the two operand bits differ. On the left, both bits are one and the result is zero. In the middle the ink bit is zero and the mask bit is one, giving one. The right pair again contains two ones, giving zero. The result on the three wires in the requested order is `010`.


    Since the new mask is all ones, you can also check the result by flipping every ink bit. This turns `101` into `010`. A probe that shows `110` would be giving the result for the original mask, `011`. Leaving the ink alone does not freeze the pattern. The mask is an operand of the same continuous assignment, and changing it updates the value driven onto the stripe wires.

    '
- code: Question 3 of 5
  q: 'All signals are declared as one bit. A box lists `assign alarm = ~ok;` above `assign ok = lid & seal;`. The lid stays high, the seal rises from low to high, and you wait for both wires to settle. A student predicts the alarm stays high until the lid moves because the alarm line comes first in the file. Is the prediction correct? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'Draw a wire from the output of the AND to the input of the inverter. With the lid high and the seal low the AND gives zero, so the alarm starts high. Raising the seal gives the AND two high inputs. Its output wire `ok` takes the value one. That wire is the operand of the alarm assignment, so the inverter now drives the alarm low. The prediction is false and the answer is no.


    Try substituting the settled input values into both assignments. A high alarm would require a low `ok`, which is inconsistent with the AND of two ones. Reading the file as a list of one-time actions gives the wrong prediction because it treats the first line as finished before the second line drives its wire. Both lines describe connections that keep driving their results.

    '
- code: Question 4 of 5
  q: 'An audio selector uses `assign tone = sel ? right_tone : left_tone;`. A high `sel` chooses the right input. At four successive settled readings the one-bit signals $(\mathrm{sel},\mathrm{left\_tone},\mathrm{right\_tone})$ are $(0,1,0),(0,1,1),(1,0,1),(1,1,0)$. What does the tone probe record? Enter exactly four bits, earliest reading first.

    '
  answer: '1110'
  accept:
    text:
    - '1110'
    - '0b1110'
    - 0B1110
  explain: 'Work across each row by reading the selector first. The first two selector values are zero, so use the left tone for those readings. The left tone is high both times. The change at the right input during the second reading cannot change the value chosen in that row. The selector is high in the third and fourth rows, so copy the right tone, first a one and then a zero. Together the four samples give `1110`.


    You can check the last two readings by covering up the left column with your finger. It changes from zero to one, while the wire actually being selected goes the opposite way. Reading `1101` would follow the left column for all four readings. The conditional expression has the same settled behavior as a multiplexer whose select pin is wired to `sel`.

    '
- code: Question 5 of 5
  q: 'A tester reads two settled one-bit wires, `lamp` high and `tag` low. The circuit uses `assign pair = a ^ b;`, `assign lamp = pair & enable;`, and `assign tag = a & enable;`. All inputs are single bits. Which input setting accounts for both readings? Enter exactly three bits in the order `a`, `b`, `enable`.

    '
  answer: '011'
  accept:
    text:
    - '011'
    - '0b011'
    - 0B011
  explain: 'Begin at the high lamp. The AND that drives it requires a one on both pins, which fixes `enable` at one and `pair` at one. Now follow that same enable wire to the tag assignment. With the enable high, the tag has the value of `a`. The tester sees a low tag, so `a` must be zero. For the XOR with that zero to produce the high pair signal, `b` must be one.


    Put the bits back in connector order to get `011`. Substituting that word gives a high XOR result, a high lamp and a low tag. A tempting alternative is `101`. It also gives a high pair result and passes the lamp check, but it gives the tag two high inputs. Using both probe readings removes the ambiguity that the lamp alone leaves.

    '
---

How do you tell Verilog that a wire should always carry the result of a gate? Picture a two-input OR with a probe on its output. The probe follows the gate whenever either input changes. A line starting with `assign` lets you describe that connection by naming the output on the left and giving the calculation on the right.

A **net** is a connection that carries a driven value. In Verilog you can declare a net with `wire`. A **continuous assignment** drives a net with the current value of an expression. The **operands** are the signals or values that the expression uses. Read the equals sign from right to left to trace how a value gets to the named wire.

Suppose two buttons can call a lift. Each button gives a one while pressed. Declare `wire call_lift;` and write `assign call_lift = hall | cabin;`. The vertical bar is the Verilog bitwise OR operator. With single-bit buttons you can read the result straight from the OR truth table.

| Action | Hall | Cabin | Call wire after settling |
| --- | --- | --- | --- |
| Both released | 0 | 0 | 0 |
| Press hall | 1 | 0 | 1 |
| Press cabin too | 1 | 1 | 1 |
| Release hall | 0 | 1 | 1 |
| Release cabin | 0 | 0 | 0 |

If you read `assign` as a one-time copy at startup, you predict a zero through the whole example. If you expect every button movement to toggle the call, you miss the two middle actions that leave the expression high. Draw the gates named by the expression and evaluate them with the buttons in their current positions.

### Remember

- Declare the driven connection as a wire.
- Read the right-hand expression using the current operand values.
- A change of an operand can leave the driven value the same.
