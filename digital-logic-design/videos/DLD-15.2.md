---
'title': 'Shifting a word one place'
'part': true
'code': 'DLD-15.2'
'course': 'Digital Logic Design'
'lecture': 15
'lecture_title': 'Register structures'
'idea': 'On a shift edge, the first stage samples the serial input and each later stage samples its predecessor’s old bit.'
'youtube': ''
'prev': 'DLD-15.1'
'next': 'DLD-15.3'
'lab':
- 'type': 'guess'
  'prompt': |
    Three lamps show the bits in stages A, B and C as `010`. A feeds B and B feeds C. Put a 1 on the serial
    input to A and give the register a single rising edge. What will the lamps show once they settle?
  'options':
  - |
    `101`
  - |
    `111`
  - |
    `110`
  'reveal': |
    Trace each wire before the clock rises. A has a one waiting on its serial input. B's data wire comes
    from A, whose lamp still shows zero. C's wire comes from B, whose lamp shows one. Those are the three
    values that the stages capture on this edge. Reading the new lamps in A, B, C order gives `101`. The
    original one has moved from B to C, and the one in A has just entered the chain.

    Try following only the new serial one. Its first opportunity to reach B will be the *next* rising edge,
    when B can sample the one already stored in A. Predicting `111` lets that new bit run through several
    stages during one edge. Predicting `110` leaves the old one in B, even though B took a fresh sample of
    A's old zero.
- 'type': 'bits'
  'prompt': |
    Light the stage that receives the lone 1. The five toggles represent stages 1 through 5, left to right.
    Only stage 3 starts high, serial data enters stage 1 at zero, and each stage feeds the next higher
    number. Set the lamps after one shift.
  'width': 5
  'answer': '00010'
  'show': 'none'
  'explain': |
    Find the wire leaving the stage that currently holds the one. Its far end is the data input of stage 4.
    At the edge, stage 4 samples that one. Stage 3 samples the old zero from stage 2 at the same instant,
    so the one disappears from its old position as part of the shift. Stage 5 samples the zero that stage 4
    held before the edge.

    You can check the result by writing the stages in numerical order. The old row is `00100`. Put the
    serial zero at the front and copy the first four positions of the old row after it. The new row is
    `00010`, with the one in position four. Choosing stage 2 would send the bit toward the serial input.
    The stated connections carry it toward the higher-numbered stages.
- 'type': 'grid'
  'prompt': |
    A sign starts at `1011` in Q3, Q2, Q1, Q0 order. Each rising edge takes a new serial bit into Q3 and
    shifts one place toward Q0. Fill the four lamps after each edge. Use the first completed row as the old
    state for the second edge.
  'head':
  - 'Edge'
  - 'Serial in'
  - 'Q3 after'
  - 'Q2 after'
  - 'Q1 after'
  - 'Q0 after'
  'rows':
  - - '1'
    - '1'
    - '?'
    - '?'
    - '?'
    - '?'
  - - '2'
    - '0'
    - '?'
    - '?'
    - '?'
    - '?'
  'values': '01'
  'answer': '11010110'
  'explain': |
    Write one row for the state before either shift and a fresh row for each edge. At the first edge, place
    the incoming one on the left. Copy the first three bits of the old row, `101`, into the other three
    positions. The old rightmost bit leaves the register. This gives `1101` after the first edge.

    Use that whole word as the source for the next shift. The new serial bit is zero, so the new leftmost
    bit is zero. The old first three positions now read `110`, making the completed word `0110`. A check is
    to follow the two incoming bits individually. The first one has moved to the second position by the
    end, while the more recent zero is still in the first position. The last two positions contain the
    original two leftmost bits, one and zero.

    A result of `0000` can come from writing the new zero into the first stage and immediately copying that
    updated value down the row. Every stage samples its predecessor's value from just before the edge, so
    one edge advances a bit only one place. A sign driver uses successive shifts like these to move bits
    from a single serial wire into separate lamp positions.
- 'type': 'bits'
  'prompt': |
    A badge reader shifts along A, B, C, D, taking each new bit into A. After four shifts its lamps read
    `0011` in that order. Rebuild the four serial arrivals on the toggles, with the earliest bit on the
    left.
  'width': 4
  'answer': '1100'
  'show': 'none'
  'explain': |
    Follow the first arriving bit. It enters $A$ on the first edge, reaches $B$ on the second, reaches $C$
    on the third and ends in $D$ on the fourth. Reading the final $D$ therefore gives the first arrival, a
    one. The next arrival has had time to reach $C$, also a one. The third bit ends in $B$ and the fourth
    stays in $A$. Both of those positions read zero. The arrivals, earliest first, are `1100`.

    Try sending that answer through an empty register. The words after the four edges are `1000`, `1100`,
    `0110` and `0011`. Any old bits are gone by the fourth edge, so the empty starting word is sufficient
    for this check. Entering `0011` would copy the display from left to right. That starts at the stage
    holding the most recent arrival and reverses the requested time order.
- 'type': 'grid'
  'prompt': |
    A recorder is clipped to D at the end of the chain A, B, C, D. The initial word is `1010` in that
    order. The recorder reads D just before each shift and the serial input enters A. Fill the five samples
    in time order.
  'head':
  - 'Shift edge'
  - 'Serial into A'
  - 'D before shift'
  'rows':
  - - '1'
    - '1'
    - '?'
  - - '2'
    - '1'
    - '?'
  - - '3'
    - '0'
    - '?'
  - - '4'
    - '0'
    - '?'
  - - '5'
    - '1'
    - '?'
  'values': '01'
  'answer': '01011'
  'explain': |
    Work backward along the physical row from the recorder. At the first read, the original $D$ is still
    present, so the recorder gets zero. The first shift moves the original $C$ into $D$, ready to supply a
    one on the second read. The third and fourth reads pick up the original $B$ and $A$ respectively,
    giving zero and one. The original contents have now all passed the recorder.

    The first incoming one enters $A$ on edge one and reaches $D$ on edge four. It supplies the fifth
    reading, completing `01011`. A check is to list the words before the five edges. They are `1010`,
    `1101`, `1110`, `0111` and `0011`. Their rightmost bits give the same record. Copying the serial input
    sequence would report what arrives at the front of the chain. The recorder is four storage stages
    farther along.
- 'type': 'input'
  'prompt': |
    A five-stage register shifts along $A,B,C,D,E$, with new bits entering $A$. It receives a one and then
    a zero on two shift edges. The final word reads `01101` in $A,B,C,D,E$ order. How many distinct
    five-bit starting words could produce that result? Enter a decimal count.
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    Label the five original bits $a,b,c,d,e$. After the first shift, the stages contain $1,a,b,c,d$. After
    the second they contain $0,1,a,b,c$. Line that last row up with `01101`. The first two bits agree with
    the known inputs. The last three tell you that $a,b,c$ were one, zero and one. There is no remaining
    copy of $d$ or $e$ inside the register.

    Each missing bit can independently be zero or one, giving $2\times2=4$ starting words. You can list
    them as a check. They are `10100`, `10101`, `10110` and `10111`. In each case the final two positions
    of the starting word leave during the two shifts. Answering two counts the bit positions that are
    unknown. The question asks for the number of combinations those two positions can hold, which includes
    both equal and unequal pairs.
- 'type': 'explain'
  'prompt': |
    A friend updates A, copies its new bit to B, then copies B to C, all for one rising edge. Use the chain
    that started at `010` to show how to trace two shifts instead. Feed in a one, then a zero. Where did
    the original middle one go?
  'rubric':
  - |
    I traced each stage to its source just before the first edge and obtained the first new word.
  - |
    I used that completed word to trace the second edge with a serial zero.
  - |
    I followed the original middle one to C and out, and identified the source of the one now in B.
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
