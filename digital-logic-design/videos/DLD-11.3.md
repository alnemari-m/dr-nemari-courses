---
title: Tracing a static hazard
part: true
code: DLD-11.3
course: Digital Logic Design
lecture: 11
lecture_title: Combinational timing
idea: Unequal delays along reconverging paths can make an output pulse during a single input change that should leave it constant.
youtube: ''
prev: DLD-11.2
next: DLD-11.4
tries:
- code: Question 1 of 5
  q: 'A ticket reader drives its ready signal with $AB+\overline{A}C$, with $B=C=1$. When $A$ falls, the $AB$ input of the final OR gate falls at $13\,\text{ns}$ and its $\overline{A}C$ input rises at $19\,\text{ns}$. The OR gate delays each output transition by exactly $2\,\text{ns}$. How long is the low pulse on ready, in whole nanoseconds?

    '
  answer: '6'
  accept:
    num: 6
  explain: 'Start with the two ways of keeping the reader ready. Before the change, $A=1$ and $B=1$, so the first product supplies a one. After the change has settled, $A=0$ and $C=1$, so the second product supplies a one. A truth table predicts ready at both ends of the transition. To find out what happens in between, keep the two OR inputs on separate lines in the trace.


    At 13 ns the first line drops to zero. The second is still zero, so the OR gate now sees two zeros. Its output falls two nanoseconds later, at 15 ns. At 19 ns the second line rises to one, and the output rises at 21 ns. The low pulse lasts $21-15=6$ ns. You can also measure the six-nanosecond gap directly at the inputs because the OR gate shifts both ends of that gap by the same amount.


    An answer of 8 ns counts from the first input fall to the final output rise. The output is still high for the first two of those nanoseconds. This brief loss of an expected high level is a static hazard. In hardware, a fast device listening to the ready line could respond to that pulse during the handoff between the two paths.

    '
- code: Question 2 of 5
  q: 'Three scope captures each start settled, include a single input change, and end settled. The output samples in time order are `1111` in capture 1, `1001` in capture 2, and `1100` in capture 3. Which capture shows a static-1 hazard producing a visible pulse? Enter the decimal capture number.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Start with the first and last readings of each capture. A visible pulse from a static-1 hazard needs a high at both ends, since the intended output for this input change stays high. Captures one and two meet that first test. Read their middle samples. The ones in the first capture give no evidence of a dip. In the second capture the output reaches zero and returns to one. That is the pulse, so enter 2.


    Capture three does have a fall, which makes it an easy one to pick if you look only for an edge. Its last reading is a settled zero. The fall takes the output to its new required level. Another check is to count the visible changes in capture two. There is one edge leaving the expected level and a second edge bringing it back while the external input makes just one change.

    '
- code: Question 3 of 5
  q: 'An OR gate combines two enable paths. Its old high input stays high until $12\,\text{ns}$ and then falls. Its other input starts low, rises at $8\,\text{ns}$, and remains high. These are the only changes at the OR pins. Can this handoff produce a low pulse at the initially high OR output in the gate-delay model? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'Break the trace into intervals at the two input edges. Before eight nanoseconds, the old path supplies a one. From eight until twelve nanoseconds the new path and the old path both supply ones. After twelve nanoseconds the new path continues to supply a one. The OR truth table gives high in all three intervals. There is no falling transition in its logic result for a gate delay to pass along, so the answer is no.


    A yes answer can come from noticing the four-nanosecond difference and treating any difference in arrival times as a pulse. Look at what actually fills those four nanoseconds. The incoming high arrives while the outgoing high is still present. If you draw a horizontal bar for each high interval, the bars overlap all the way across the handoff. A low pulse would require an uncovered interval.

    '
- code: Question 4 of 5
  q: 'A circuit implements $Y=(A+B)(\overline{A}+C)$ with two OR gates feeding an AND. Hold $B=C=0$ and raise $A$ after a long steady interval. The first OR output rises at $4\,\text{ns}$ and the second OR output falls at $9\,\text{ns}$. The AND reproduces each change of its logic result exactly $1\,\text{ns}$ later. What does a probe on $Y$ read at $3,6,12\,\text{ns}$? Enter exactly three bits, earliest first.

    '
  answer: '010'
  accept:
    text:
    - '010'
    - '0b010'
    - 0B010
  explain: 'With $A$ initially low, the first OR supplies zero and the second supplies one. Their AND is zero. At four nanoseconds the first OR goes high while the second is still high. This gives the AND two ones and its output rises at five nanoseconds. At nine nanoseconds the second OR goes low. One nanosecond later the AND output returns to zero. The three probes fall before, inside and after that high interval, giving `010`.


    You can also move each probe time back by the AND delay and inspect its pins at two, five and eleven nanoseconds. Only the middle reading finds both pins high. Answering `000` follows the settled product at the two values of $A$ and misses the temporary overlap. Here the expected level is zero, so a pulse upward is the visible sign of a static-0 hazard.

    '
- code: Question 5 of 5
  q: 'During a handoff at an ideal OR, one product falls once and the other rises once. Times below are in nanoseconds after the same selector change. Each edge can occur anywhere in its inclusive range, independently of the other. Which layout must give a low interval for every allowed pair of times? Enter its decimal row number.


    | Layout | Old product falls | New product rises |

    | --- | --- | --- |

    | 1 | $5$ to $8$ | $6$ to $9$ |

    | 2 | $8$ to $10$ | $4$ to $7$ |

    | 3 | $3$ to $5$ | $7$ to $9$ |

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Give the old product its best chance to cover the handoff. Let it stay high until its latest allowed fall, and let the new product rise as early as allowed. In layout three those choices give five and seven nanoseconds. Even then the OR sees two zeros for two nanoseconds. An earlier fall or a later rise can only widen the gap, so layout 3 always produces a low interval.


    In layout two even the latest rise at seven comes before the earliest fall at eight. The two highs overlap. Layout one is the tempting wrong choice because a fall at five and a rise at nine do give a pulse. Try the equally legal rise at six and fall at eight. The new path takes over in time. That single allowed overlap rules out a pulse guarantee for layout one.

    '
---

How can an output briefly go low when the truth table says it should stay high? Follow a single input along two different routes to the output. One route can stop supplying a one before the other route starts supplying its one. A truth table tells you the settled values on either side of that handoff. To see the gap, you need a timing trace.

**Reconverging paths** are routes that split from the same signal and meet again at a gate. A **static hazard** is the possibility of a temporary pulse when a single input changes between two rows with the same output. In a **static-1 hazard**, the expected level is high and the possible pulse goes low.

Consider $Y=AB+\overline{A}C$. Hold $B=C=1$ and let $A$ rise from zero. At first the second product holds $Y$ high. Eventually the first product holds it high. Suppose the second product falls at $7\,\text{ns}$ and the first rises at $12\,\text{ns}$. For this trace let the OR copy each change in its logic result one nanosecond later.

| Time | What happens |
| --- | --- |
| $7\,\text{ns}$ | Both OR inputs are now low. |
| $8\,\text{ns}$ | The output falls. |
| $12\,\text{ns}$ | The first product goes high. |
| $13\,\text{ns}$ | The output rises again. |

It's tempting to substitute $B=C=1$ and use $A+\overline{A}=1$ to draw a straight high line. That simplification assumes both copies of $A$ describe the same instant. At the OR pins the two products arrive through different gates. If their high times overlap, the OR stays high. If there's a long enough gap, the output shows the pulse in the table.

### Remember

- Check that just one external input changes and the two settled outputs agree.
- Track when each branch changes at the gate where the branches meet.
- Inspect the interval between arrivals as well as the two settled readings.
