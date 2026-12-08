---
title: Shifting a word one place
part: true
code: DLD-15.2
course: Digital Logic Design
lecture: 15
lecture_title: Register structures
idea: On a shift edge, the first stage samples the serial input and each later stage samples its predecessor’s old bit.
youtube: ''
prev: DLD-15.1
next: DLD-15.3
tries:
- code: Question 1 of 5
  q: 'A sign''s four-stage shift register initially holds `1011` in $Q_3,Q_2,Q_1,Q_0$ order. At each rising edge the serial input enters $Q_3$ and each old bit shifts one stage toward $Q_0$. The next two edges sample serial bits 1 and then 0. What word is stored after the second edge, written as exactly 4 bits in $Q_3,Q_2,Q_1,Q_0$ order (for example `0011`)?

    '
  answer: '0110'
  accept:
    text:
    - '0110'
    - '0b0110'
    - 0B0110
  explain: 'Write one row for the state before either shift and a fresh row for each edge. At the first edge, place the incoming one on the left. Copy the first three bits of the old row, `101`, into the other three positions. The old rightmost bit leaves the register. This gives `1101` after the first edge.


    Use that whole word as the source for the next shift. The new serial bit is zero, so the new leftmost bit is zero. The old first three positions now read `110`, making the completed word `0110`. A check is to follow the two incoming bits individually. The first one has moved to the second position by the end, while the more recent zero is still in the first position. The last two positions contain the original two leftmost bits, one and zero.


    A result of `0000` can come from writing the new zero into the first stage and immediately copying that updated value down the row. Every stage samples its predecessor''s value from just before the edge, so one edge advances a bit only one place. A sign driver uses successive shifts like these to move bits from a single serial wire into separate lamp positions.

    '
- code: Question 2 of 5
  q: 'Five stages are numbered 1 through 5 along a wire path. Serial data enters stage 1 and each stage feeds the next higher number. Only stage 3 holds a one, and the serial input stays zero. Which stage holds the one after one shift edge? Enter the decimal stage number.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Find the wire leaving the stage that currently holds the one. Its far end is the data input of stage 4. At the edge, stage 4 samples that one. Stage 3 samples the old zero from stage 2 at the same instant, so the one disappears from its old position as part of the shift. Stage 5 samples the zero that stage 4 held before the edge.


    You can check the result by writing the stages in numerical order. The old row is `00100`. Put the serial zero at the front and copy the first four positions of the old row after it. The new row is `00010`, with the one in position four. Choosing stage 2 would send the bit toward the serial input. The stated connections carry it toward the higher-numbered stages.

    '
- code: Question 3 of 5
  q: 'A badge reader shifts through $A$ to $B$ to $C$ to $D$, with serial data entering $A$. After exactly four shifts the display reads `0011` in $A,B,C,D$ order. What four serial bits arrived? Enter exactly four bits in time order, earliest on the left.

    '
  answer: '1100'
  accept:
    text:
    - '1100'
    - '0b1100'
    - 0B1100
  explain: 'Follow the first arriving bit. It enters $A$ on the first edge, reaches $B$ on the second, reaches $C$ on the third and ends in $D$ on the fourth. Reading the final $D$ therefore gives the first arrival, a one. The next arrival has had time to reach $C$, also a one. The third bit ends in $B$ and the fourth stays in $A$. Both of those positions read zero. The arrivals, earliest first, are `1100`.


    Try sending that answer through an empty register. The words after the four edges are `1000`, `1100`, `0110` and `0011`. Any old bits are gone by the fourth edge, so the empty starting word is sufficient for this check. Entering `0011` would copy the display from left to right. That starts at the stage holding the most recent arrival and reverses the requested time order.

    '
- code: Question 4 of 5
  q: 'A recorder reads the old last stage $D$ just before each shift along $A,B,C,D$. The register starts at `1010` in that order. The next five serial bits entering $A$ are `11001`, earliest first. What does the recorder read on those five shifts? Enter exactly five bits, earliest reading on the left.

    '
  answer: '01011'
  accept:
    text:
    - '01011'
    - '0b01011'
    - 0B01011
  explain: 'Work backward along the physical row from the recorder. At the first read, the original $D$ is still present, so the recorder gets zero. The first shift moves the original $C$ into $D$, ready to supply a one on the second read. The third and fourth reads pick up the original $B$ and $A$ respectively, giving zero and one. The original contents have now all passed the recorder.


    The first incoming one enters $A$ on edge one and reaches $D$ on edge four. It supplies the fifth reading, completing `01011`. A check is to list the words before the five edges. They are `1010`, `1101`, `1110`, `0111` and `0011`. Their rightmost bits give the same record. Copying the serial input sequence would report what arrives at the front of the chain. The recorder is four storage stages farther along.

    '
- code: Question 5 of 5
  q: 'A five-stage register shifts along $A,B,C,D,E$, with new bits entering $A$. It receives a one and then a zero on two shift edges. The final word reads `01101` in $A,B,C,D,E$ order. How many distinct five-bit starting words could produce that result? Enter a decimal count.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Label the five original bits $a,b,c,d,e$. After the first shift, the stages contain $1,a,b,c,d$. After the second they contain $0,1,a,b,c$. Line that last row up with `01101`. The first two bits agree with the known inputs. The last three tell you that $a,b,c$ were one, zero and one. There is no remaining copy of $d$ or $e$ inside the register.


    Each missing bit can independently be zero or one, giving $2\times2=4$ starting words. You can list them as a check. They are `10100`, `10101`, `10110` and `10111`. In each case the final two positions of the starting word leave during the two shifts. Answering two counts the bit positions that are unknown. The question asks for the number of combinations those two positions can hold, which includes both equal and unequal pairs.

    '
---

If you connect a row of flip-flops to one clock, how far does a bit travel when the clock rises once? Draw a wire from each output to the next flip-flop's data pin. The value on each of those wires just before the edge is the value its receiver captures. A bit you feed into the first stage takes one edge to enter and another edge for each further step along the row.

A **shift register** stores a word and moves each stored bit one stage along a fixed path on a shift edge. A **stage** is one flip-flop on that path. The **serial input** supplies the single new bit entering the first stage. Label the stages before writing down any bits. A drawing can put the first stage on either side of the page.

Take three stages in the order $A,B,C$, with the input entering $A$. Start at `010` and supply a one, then a zero. Read each row across before you write the next row.

| Rising edge | Input | Old $ABC$ | New $ABC$ | Old bit leaving $C$ |
| --- | --- | --- | --- | --- |
| First | 1 | 010 | 101 | 0 |
| Second | 0 | 101 | 010 | 1 |

Follow the original one in $B$. On the first edge it reaches $C$. On the second edge it leaves. The one you now see back in $B$ is the bit that entered $A$ on the first edge. The final pattern can look familiar even when the individual bits have moved.

The calculation breaks if you erase the old $A$ and then use the newly written $A$ when filling in $B$. That lets a bit travel two places on one edge. Keeping the old row visible preserves the value actually present at each data pin.

### Remember

- Mark where the serial input enters.
- Read every source bit from the row before the shift.
- Read the old last stage to find the bit leaving on that edge.
