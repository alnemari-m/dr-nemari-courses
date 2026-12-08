---
title: Writing XOR as a product
part: true
code: DLD-05.4
course: Digital Logic Design
lecture: 5
lecture_title: Canonical forms
idea: ANDing (A + B) with (¬A + ¬B) excludes rows 00 and 11, giving XOR in canonical product-of-sums form.
youtube: ''
prev: DLD-05.3
next: DLD-06.1
tries:
- code: Question 1 of 5
  q: 'A mixing console should light its cue lamp when exactly one of the channel buttons $A$ and $B$ is high. The lamp currently follows $A+B$, and you now connect the full product $(A+B)(\overline{A}+\overline{B})$. For which input pair does the lamp change from on to off? Enter $AB$ as exactly two binary digits, with $A$ first (for example, $01$).

    '
  answer: '11'
  accept:
    text:
    - '11'
    - '0b11'
    - 0B11
  explain: 'For a lamp that was on to turn off, the first factor must already be 1 and the new factor must be 0. The new factor is an OR of two inverted button signals. To make that OR zero, both inverted signals must be zero. Work back to the buttons themselves and you get $A=1$ and $B=1$. With those inputs the first factor is 1, so the lamp really does change from on to off on row **$11$**.


    | Buttons $AB$ | First factor | New factor | Full product |

    | --- | --- | --- | --- |

    | $00$ | 0 | 1 | 0 |

    | $01$ | 1 | 1 | 1 |

    | $10$ | 1 | 1 | 1 |

    | $11$ | 1 | 0 | 0 |


    The other tempting answer is $00$, since the finished lamp is off there too. On that row the first factor had already turned the lamp off before you connected the second one. Each factor rules out one of the equal-button rows. Taking their AND lets only the two unequal rows through, giving exactly the truth table of XOR. This construction is called a canonical product of sums. Both button signals appear in each sum, so finding the row where each sum is zero accounts for every row where the product turns the lamp off. In hardware, a mismatch indicator can use the same function to light when two signal lines disagree in either direction.

    '
- code: Question 2 of 5
  q: 'A cable tester applies $A=1,B=0$ to a mismatch lamp. Its two probes read $A+B$ first and $\overline{A}+\overline{B}$ second. What do the probes read? Enter exactly two binary digits in probe order (for example, $01$).

    '
  answer: '11'
  accept:
    text:
    - '11'
    - '0b11'
    - 0B11
  explain: 'At the first probe, $A$ drives one OR input high. That gives a high reading even though $B$ is zero. For the second probe, invert the two cable signals first. The inverted $A$ is zero and the inverted $B$ is one. The second OR also has a high input, so the two probe readings in sequence are **$11$**.


    Check them by thinking about which cable fault each sum would rule out. The first sum falls only when both wires are low. The second falls only when both are high. With one wire at each level, neither reason for a low reading applies. Writing $10$ copies the cable levels across to the answer as though the probes touched the original wires. Each probe actually sits at the output of a gate that reads both wires.

    '
- code: Question 3 of 5
  q: 'A parts drawer has a spare two-input gate for the second factor of $(A+B)(\overline{A}+\overline{B})$. Only plain $A$ and $B$ reach its pins. Which standard two-input gate directly supplies that second factor? Enter the gate name.

    '
  answer: NAND
  accept:
    text:
    - NAND
    - NAND gate
  explain: 'Ask when the second factor must fall to zero. Its two literals are the inverses of the input signals, and their OR falls only when both literals are zero. That happens only on $A=B=1$. On the other three input pairs, at least one original input is low and its inverse makes the second factor high. A **NAND** gate connected to the plain inputs has exactly this truth table.


    You can also move the two negations through the OR using De Morgan''s law. The result is $\overline{AB}$, the output of a NAND with the original signals at its pins. NOR is an easy wrong choice because the factor contains an OR and two bars. Test NOR on $00$. It gives one, as desired, but on $01$ it gives zero. That would extinguish the mismatch lamp on a pair that should light it.

    '
- code: Question 4 of 5
  q: 'A rail indicator should light when $A$ and $B$ differ. A wiring error makes its product $(A+B)(\overline{A}+B)$. Which unequal pair now leaves the indicator dark? Enter exactly two binary digits in $AB$ order (for example, $00$).

    '
  answer: '10'
  accept:
    text:
    - '10'
    - '0b10'
    - 0B10
  explain: 'On an unequal pair, the first sum always has a one because one of the two inputs is high. For the product to fall, the second sum must therefore be zero. That requires both $\overline{A}=0$ and $B=0$. The first condition sets $A=1$, so the pair that loses its light is **$10$**. The working circuit would have used $\overline{B}$ in that second sum, giving the one needed to keep the light on.


    There are only two unequal pairs, which gives a quick independent check. On $01$, the high $B$ feeds both sums in the faulty circuit and both pass. On $10$, only the first passes. Choosing $01$ can come from noticing the inversion error on the second wire and assuming it spoils every case with $B=1$. Here the plain high signal on that wire actually holds the faulty factor high.

    '
- code: Question 5 of 5
  q: 'A test fixture checks an XOR built as $(A+B)(\overline{A}+\overline{B})$ by observing only its final output. Either sum output could be stuck at one, or the final AND output could be stuck at zero, with only one fault present at a time. What is the smallest number of distinct input pairs that detects every listed fault? Enter the exact decimal count.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'To expose the first sum stuck high, apply $00$. This is the only pair where that sum should be zero, and the healthy second sum is one there, so the fault reaches the final output. For the second sum stuck high you need $11$ by the same reasoning. Those two tests are compulsory because each fault is invisible everywhere else.


    A healthy XOR gives zero on both tests. A final output stuck low would pass them both, so apply an unequal pair such as $01$. The expected output is now one and the stuck output reads zero. Three pairs suffice, and the separate requirements prove that **3** is the minimum. Testing only $01$ and $10$ might seem thorough because it checks both directions of disagreement. On both of those pairs the two sum outputs are already high, leaving either stuck-high sum fault invisible.

    '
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
