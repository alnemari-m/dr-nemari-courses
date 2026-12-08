---
title: Building a multiplexer tree
part: true
code: DLD-07.3
course: Digital Logic Design
lecture: 7
lecture_title: Building with multiplexers
idea: A four-input multiplexer uses one select bit to choose within each pair and another to choose between the pair outputs.
youtube: ''
prev: DLD-07.2
next: DLD-07.4
tries:
- code: Question 1 of 5
  q: 'Four temperature probes feed a multiplexer tree with readings $D_0=12$, $D_1=5$, $D_2=9$ and $D_3=6$, all in whole degrees Celsius. Bit $S_0$ selects the first (0) or second (1) reading within each pair, and $S_1$ selects the $D_0,D_1$ pair (0) or the $D_2,D_3$ pair (1). For select word $S_1S_0=10$, what reading reaches the display in whole degrees Celsius?

    '
  answer: '9'
  accept:
    num: 9
  explain: 'Label the two small selectors nearest the probes with their input pairs. One sees 12 and 5, in that order. The other sees 9 and 6. Both selectors have the same wire $S_0$ controlling them. In the given word $10$, $S_0$ is the rightmost bit and equals zero. Each small selector therefore passes its first input. The two wires heading toward the final selector carry 12 and 9.


    Now use $S_1$, the leftmost bit. Its value is one, which connects the second pair''s output to the display. That pair is already supplying 9, so the displayed temperature is **9 degrees Celsius**. You can check the path by starting at the display and working backward. The high select bit leads to the pair containing probes 2 and 3, and the low select bit leads to probe 2 within that pair.


    Getting 5 means the select bits traded jobs. A one within each pair would pass 5 and 6, and a zero at the final selector would then pass 5. That sequence corresponds to select word $01$. In a temperature monitor, the same two select wires can control a tree for each bit of the probe reading, so all bits arriving at the display come from the same probe.

    '
- code: Question 2 of 5
  q: 'A tree reads four contact levels $(D_0,D_1,D_2,D_3)=(0,1,1,0)$. Its first mux takes $(D_0,D_1)$ and its second takes $(D_2,D_3)$. Their common select $S_0=1$ chooses the second member of each pair. What do probes on the two pair outputs read? Enter exactly two bits, first mux on the left.

    '
  answer: '10'
  accept:
    text:
    - '10'
    - '0b10'
    - 0B10
  explain: 'Mark the selected contact at each small mux before looking at either probe. In the first pair a high select opens the path from $D_1$, which carries one. In the second pair the very same select level opens the path from $D_3$, which carries zero. Put the first probe reading on the left and the second on the right to get $10$.


    You can check this by crossing out the first member of each pair in the original list. The values left on the page, in their original order, are one and zero. The final mux could pass either of them to the tree output, depending on its own select bit. A proposed reading of $11$ gives the value of $D_1$ to both probes. The common wire delivers the same *choice* to both muxes. Each mux still gets its data from a separate pair of contacts.

    '
- code: Question 3 of 5
  q: 'A technician drives only socket $D_1$ high in a four-input tree and observes a steady high at the final output. $S_0$ selects first (0) or second (1) within each consecutive pair. $S_1$ selects the lower-numbered (0) or higher-numbered (1) pair. What are the select settings? Enter exactly two bits in $S_1S_0$ order.

    '
  answer: '01'
  accept:
    text:
    - '01'
    - '0b01'
    - 0B01
  explain: 'Work backward from the observed high. The pair containing sockets 2 and 3 has two low inputs, so its output must be low for either setting of the within-pair select. The high at the final output must have come through the pair containing sockets 0 and 1. The final mux reaches that pair at $S_1=0$. Inside it the high is on the second socket, so the first-stage mux must be set to $S_0=1$. In the requested order the settings read $01$.


    Trace forward to check. The two pair outputs at $S_0=1$ carry $D_1$ and $D_3$, or one and zero. A zero at the final select passes the one. Answering $10$ records the within-pair choice first. Applied to the labeled select wires, that word would choose the first member of the higher-numbered pair, which is socket 2 and is being driven low.

    '
- code: Question 4 of 5
  q: 'A four-socket tester should use $S_0$ within each consecutive pair and $S_1$ between pairs. The board instead uses $S_1$ within both pairs and $S_0$ between pairs. All data pins are in the intended order, and each socket carries a distinct label. For how many of the four addresses does it still pass the intended label? Enter a decimal count.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Start with the addresses that give both select wires the same level. At $00$, each pair passes its first socket and the final mux takes the first pair. Both wirings lead to socket 0. At $11$, taking the second socket of the second pair leads to socket 3 on both boards. These two addresses already give two successful tests.


    Check the mixed addresses to see whether there are any others. Address $01$ should reach socket 1, but the faulty board takes the first socket of the second pair and reaches socket 2. Address $10$ makes the reverse exchange. The labels are distinct, so both errors show up at the output. The count stays at $2$. A count of zero assumes swapping two wires must spoil every address. Whenever those wires carry equal values, each mux sees exactly the select level it would have received with the correct wiring.

    '
- code: Question 5 of 5
  q: 'Four instruments each supply a five-bit reading. Build one ordinary four-to-one mux tree for each bit position, using only one-bit, two-input muxes. All five trees share the two select wires. How many one-bit muxes are required to pass a complete reading? Enter a decimal component count.

    '
  answer: '15'
  accept:
    num: 15
  explain: 'Follow just the lowest bit of the four readings. It takes two muxes to pick that bit from each of the two instrument pairs, then one mux to choose between the pair outputs. That is three muxes for one output bit. Repeat the same wiring for each of the five positions to get $5\times3=15$ one-bit muxes. Each output position has to carry its own value even though every position comes from the same instrument.


    Count by stage as a check. At the first stage, each of two pairs needs five one-bit paths, giving ten muxes. Five more muxes connect the chosen pair to the five output wires. Adding ten and five gives the same total. An answer of 3 would fit three components that could each switch a whole five-bit word. The parts in the question have one-bit data pins. Sharing their select wires saves separate controls for each position, while all fifteen data paths still need their muxes.

    '
---

How can a selector with room for only two inputs find its way to any one of four sockets? Draw the four sockets on the left of a page and one display on the right. Put a two-input mux beside each pair of sockets. You now have two pair outputs to choose between, so a third mux can finish the job.

A **multiplexer tree** connects small muxes in stages so that a selected input has a path to the output. The **low select bit** $S_0$ chooses the first or second socket in each pair. Wire it to both first-stage muxes. The **high select bit** $S_1$ chooses which pair reaches the display. Wire it to the final mux, with the pair for sockets 0 and 1 on its zero pin.

Suppose four drawers have two-bit labels. Drawers 0 through 3 carry $11$, $00$, $01$ and $10$, respectively. Each mux switches both wires of a label together. Set $S_0=1$ and work from the drawers toward the display.

| Pair | First label | Second label | Label passed at $S_0=1$ |
| --- | --- | --- | --- |
| Drawers 0 and 1 | $11$ | $00$ | $00$ |
| Drawers 2 and 3 | $01$ | $10$ | $10$ |

Set $S_1=0$. The final mux takes the upper row of the table, and the display reads $00$. Move just $S_1$ to one and it reads $10$. Both pair outputs were already available. Where does the trace go wrong if you follow the printed word $01$ from left to right through the stages? Its left digit is $S_1$. Applying it within a pair leads you to the first drawer in that pair, although the right digit requests the second.

**Remember**

- Pair consecutive inputs as $(D_0,D_1)$ and $(D_2,D_3)$.
- Apply $S_0$ to both pair selectors.
- Use $S_1$ to choose which pair output to pass.
