---
title: Catching a swapped segment
part: true
code: DLD-12.4
course: Digital Logic Design
lecture: 12
lecture_title: Describing combinational logic
idea: Comparing the decoder output for digit one against the expected lit segments b and c exposes a swap between c and e.
youtube: ''
prev: DLD-12.3
next: DLD-13.1
tries:
- code: Question 1 of 5
  q: 'A parcel scale sends digit 1 to a seven-segment display, so its decoder raises only the $b$ and $c$ outputs. The wires for $c$ and $e$ are swapped between the decoder and the display, and a high pin lights its segment. What pattern appears at the display pins in left-to-right order $a,b,c,d,e,f,g$? Enter exactly 7 bits, for example `1010101`.

    '
  answer: '0100100'
  accept:
    text:
    - '0100100'
    - '0b0100100'
    - 0B0100100
  explain: 'Draw two rows with the labels $a$ through $g$, one row for the decoder outputs and one for the display pins. For digit one, put a one under $b$ and $c$ in the decoder row and a zero everywhere else. Reading that row in the given order gives the expected pattern for a correctly wired display, `0110000`.


    Follow the two high outputs to their destinations. The wire from $b$ still reaches pin $b$, so the second position is one. The wire from $c$ reaches pin $e$, so the fifth position is one. To check the other side of the swap, trace the low output from $e$ to pin $c$. This puts a zero in the third position. The four pins outside those three positions all receive zeros. Reading across the display row therefore gives `0100100`, with two segments lit.


    Entering `0110000` would report the signals at the decoder end of the cable. Counting the lit segments alone would also miss the wiring mistake because exchanging two wires preserves that count. On a real scale, a test that checks each display pin against the expected digit-one pattern can identify both the missing high at $c$ and the unexpected high at $e$.

    '
- code: Question 2 of 5
  q: 'Applying digit 8 lights all seven bars on an active-high display. Every pin matches its expected value for 8. Does this single successful comparison rule out a swap between the $c$ and $e$ connections? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'Trace the two suspect wires while the decoder is driving eight. Output $c$ carries a one and output $e$ also carries a one. A correct cable delivers one to each matching pin. A crossed cable delivers the one from $c$ to pin $e$ and the one from $e$ to pin $c$. Both pins therefore read high in either case, and the other five pins have the same sources in both cables. The answer is no.


    A yes answer gives too much weight to checking all seven positions. The comparison is accurate for eight, but eight gives the two suspect wires identical signals to carry. To see how the choice of digit matters, picture the decoder changing to one. It then drives $c$ high and $e$ low, so exchanging their destinations would put a different level on each of those pins.

    '
- code: Question 3 of 5
  q: 'For digit 4 a tester expects `0110011` at the display and observes `0100111`. Both words use pin order $a,b,c,d,e,f,g$, with a high bit lighting a bar. The tester sets a flag bit at every position where the two words disagree. What is its flag word? Enter exactly seven bits in that same pin order.

    '
  answer: '0010100'
  accept:
    text:
    - '0010100'
    - '0b0010100'
    - 0B0010100
  explain: 'Align the words under seven pin labels. At $a$ they both start with zero and at $b$ they both have one, so the first two flags are zero. At $c$ the expected one has become a zero, which raises the third flag. The $d$ bits agree. At $e$ an expected zero has become a one, so raise the fifth flag. The two ones at the end of each word match their partners. Reading the flags in order gives `0010100`.


    You can also form a bitwise XOR of the two words. XOR puts a one wherever its two inputs differ, regardless of which word contains the higher bit. Reporting only `0010000` would catch the missing bar while ignoring the extra lit bar. A swap of a high and a low produces both kinds of mismatch on the same digit.

    '
- code: Question 4 of 5
  q: 'A meter tests each digit from 0 through 9 once. The decoder is correct and the only fault is a swap between the $c$ and $e$ wires. Its expected active-high levels are listed below. How many of the ten full-pattern comparisons will report a mismatch? Enter a decimal count.


    | Digit order | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |

    | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

    | $c$ | 1 | 1 | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

    | $e$ | 1 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 |

    '
  answer: '7'
  accept:
    num: 7
  explain: 'For each digit, compare the two entries in its column. If they are equal, exchanging them leaves both pins at the expected level. This happens for zero, six and eight, each of which needs both bars lit. Every other column has different entries, so exchanging those entries puts a wrong level on both pins. There are ten comparisons and three of them pass, leaving seven mismatches counted by digit.


    To check directly, list the digits for which $c$ should be high and $e$ low. They are one, three, four, five, seven and nine. Digit two detects the swap in the other direction because only $e$ should be high. That gives six plus one. An answer of fourteen would count two bad pin readings on each failing digit. The meter issues one comparison result for the whole seven-pin pattern on each visit.

    '
- code: Question 5 of 5
  q: 'A cable swaps $e$ with exactly one of $b,c,f$ on an active-high display. You can probe only the display''s $e$ pin. It reads high for digit 1, whose expected lit segments are $b,c$, and also for digit 5, whose expected lit segments are $a,c,d,f,g$. The decoder outputs are correct. Which decoder output now feeds the display''s $e$ pin? Enter one lowercase letter from b, c, f.

    '
  answer: c
  accept:
    text:
    - c
    - C
  explain: 'The probe always reads the decoder wire that the cable routes to pin $e$. It sees a high on digit one, so that wire has to be one of the two that the decoder raises for one. This leaves $b$ and $c$ as candidates and rules out $f$. On digit five the decoder raises $c$ and $f$ among the original candidates. Of the two wires still possible after the first reading, only $c$ is high on five. Enter c.


    Check the alternatives by predicting the two probe readings in digit order. Wire $b$ would give high then low. Wire $f$ would give low then high. Wire $c$ supplies the observed pair of highs. Guessing $f$ after seeing it in the digit-five list would discard the evidence from the first reading. Using the same physical probe on two different digits tells the two candidate wires apart.

    '
---

Why does a seven-segment display light two bars for digit one and still draw the wrong shape? The testbench needs to check which bars light. Start with the display drawing. Segment $b$ is the upper-right bar, $c$ is the lower-right bar, and $e$ is the lower-left bar. A one needs the two bars on the right. Seeing a bar on the lower left gives you a particular connection to investigate.

An **expected pattern** lists the levels the specification requires at the named display pins. An **observed pattern** lists the levels you actually read at those pins after the digit input settles. A **segment swap** exchanges the destinations of two segment signals. Use the same pin order and signal convention for both patterns. Here a high pin lights its bar.

Apply BCD `0001`. Write the expected row first, then trace a cable that exchanges $c$ and $e$. The high intended for $c$ reaches $e$. The low intended for $e$ reaches $c$.

| Digit one | a | b | c | d | e | f | g |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Expected | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| Observed | 0 | 1 | 0 | 0 | 1 | 0 | 0 |

Compare down the columns. The missing high and the unexpected high identify the two pins to trace back to the decoder. A test that only counts lit bars passes this faulty display because each row contains two ones. Trying another digit can also give a misleading pass if the exchanged signals happen to have equal values for that digit.

### Remember

- Fix the order of the seven pin names before comparing words.
- Check the expected dark bars as well as the expected lit ones.
- Choose a digit that drives the two suspect pins to different levels.
