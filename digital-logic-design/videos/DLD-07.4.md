---
title: Selecting XOR with one multiplexer
part: true
code: DLD-07.4
course: Digital Logic Design
lecture: 7
lecture_title: Building with multiplexers
idea: With A as select, choosing B when A is zero and ¬B when A is one implements XOR.
youtube: ''
prev: DLD-07.3
next: DLD-08.1
tries:
- code: Question 1 of 5
  q: 'A parcel scanner uses a two-input multiplexer to pass a label bit $B$ when the orientation switch $A$ is zero and to invert $B$ when $A$ is one. Four parcels give $(A,B)$ pairs $(1,1)$, $(1,0)$, $(0,0)$ and $(0,1)$ in that order. What output bits does the scanner produce? Enter exactly 4 bits, first parcel on the left, for example $0001$.

    '
  answer: '0101'
  accept:
    text:
    - '0101'
    - '0b0101'
    - 0B0101
  explain: 'Use the switch bit to pick a data pin for each parcel. The zero pin carries the label bit and the one pin carries its complement. For the first parcel, $A=1$ selects the complement of $B=1$, which is zero. The second parcel also selects the complement, but this time $B=0$, so the selected pin carries one.


    | Parcel | Switch $A$ | Label $B$ | Selected value | Output |

    | --- | --- | --- | --- | --- |

    | First | 1 | 1 | Inverted label | 0 |

    | Second | 1 | 0 | Inverted label | 1 |

    | Third | 0 | 0 | Original label | 0 |

    | Fourth | 0 | 1 | Original label | 1 |


    On the last two parcels the switch passes the label straight through. Reading downward and keeping the first zero gives **0101**. To see the pattern, hold $B$ at zero as it is for parcels two and three. Switching between zero and its complement makes the output follow $A$. When $B$ is one, the same switch makes the output the opposite of $A$. In both cases the output is one exactly when the inputs differ. That is exclusive OR (XOR), and only the second and fourth parcels have different input bits.


    Copying the original labels would give 1001. That would make sense if both data pins carried $B$, but the first two parcels select the pin wired to its inverse. In hardware, a selectable inverter like this lets a scanner use one orientation switch to decide how to interpret an incoming label signal.

    '
- code: Question 2 of 5
  q: 'A meter uses a mux to form XOR. Its range bit $A$ selects $B$ at zero and the complement of $B$ at one. A probe reads $A=1$ and a high mux output. What level must the meter contact $B$ carry? Enter exactly one bit.

    '
  answer: '0'
  accept:
    text:
    - '0'
    - '0b0'
    - 0B0
  explain: 'Read the select probe first. Its high level tells you the output probe is connected to the complemented contact signal. Since the output is high, the inverter must be producing a one. Trace that signal back through the inverter to its input. The only input level that an inverter turns into one is zero, so the contact carries $0$.


    As a check, start with the other possible contact level. If $B$ were one, both the range bit and the contact would be one. Equal bits give a low XOR result, which disagrees with the output probe. Copying the measured high straight back to the contact would be a good shortcut in the pass-through range, where $A=0$. The selected path here contains an inversion, so the level at one end of that path is the opposite of the level at the other.

    '
- code: Question 3 of 5
  q: 'A lens tester uses $A$ to select $B$ or its complement, implementing XOR. It starts at $(A,B)=(0,1)$ and ends at $(1,0)$. Compare the settled readings at those two settings. Does the output bit differ between the readings? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'At the start the zero select passes the direct data wire. That wire carries one, so the initial reading is high. At the end the select has moved to the complemented wire. By this point $B$ is zero, giving a one on the complemented wire. The final reading is high too. The answer to whether the two readings differ is no.


    The definition of XOR gives a check that works without tracing the pins. In the first setting the control bit is the zero member of a mismatched pair. In the second setting the data bit is the zero member. Both pairs contain exactly one high bit, which is enough for XOR to give one. A yes answer might follow from flipping $A$ on paper while leaving $B$ at its first value. That calculation tests a third input pair. Use both of the stated end values when comparing the readings.

    '
- code: Question 4 of 5
  q: 'A board intended to compute $A\mathbin{\oplus}B$ has $A$ on select, but its mux data pins are swapped. It passes $\overline B$ at $A=0$ and $B$ at $A=1$. For how many of the four possible input pairs does the board still give the intended XOR value? Enter a decimal count of pairs.

    '
  answer: '0'
  accept:
    num: 0
  explain: 'Take the two pairs with $A=0$ first. The required output on these pairs is $B$. The swapped mux passes its complement, which differs from $B$ both when $B=0$ and when $B=1$. Neither pair works. Now hold $A=1$. The required output is the complement of $B$, and the swapped mux passes $B$ directly. Again, either value you choose for $B$ gives the opposite of the required answer. The number of matching pairs is $0$.


    There is a useful check in the meaning of the resulting lamp signal. With the swapped pins, the lamp lights for $00$ and $11$. Those are precisely the two pairs with equal inputs. XOR lights on the other two pairs. Counting 2 because the swapped board has two lit rows checks only how often the lamp goes on. To test a logic function, each lit row must also have the right input label.

    '
- code: Question 5 of 5
  q: 'Six independent bits $B_0$ through $B_5$ each need an output $A\mathbin{\oplus}B_i$ for one shared control $A$. You have one ordinary mux per output. Either XOR operand may serve as that mux''s select, and a wire may feed several pins. Only raw inputs and the outputs of added NOT gates are available for wiring. What is the minimum number of added NOT gates? Enter a decimal gate count.

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Try putting $B_i$ on the select pin of its own mux. When that bit is zero, the lane should give $A$, so connect $A$ to every zero pin. When the bit is one, the lane should give the complement of $A$. Run $A$ through one NOT gate and branch its output to every one pin. Each lane can now pick either version independently. The six outputs together use just $1$ added gate.


    To check the minimum, consider even one lane with its select held high. Its output must be the complement of the remaining operand for *both* levels of that operand. No raw wire supplies that relationship for independent inputs, so the design needs at least one inversion. A count of 6 comes from choosing $A$ as select everywhere and inverting each $B_i$ separately. That circuit works, but XOR also allows the inputs to exchange roles, making it possible to share the single inverted signal.

    '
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
