---
'title': 'Building a multiplexer tree'
'part': true
'code': 'DLD-07.3'
'course': 'Digital Logic Design'
'lecture': 7
'lecture_title': 'Building with multiplexers'
'idea': 'A four-input multiplexer uses one select bit to choose within each pair and another to choose between the pair outputs.'
'youtube': ''
'prev': 'DLD-07.2'
'next': 'DLD-07.4'
'lab':
- 'type': 'guess'
  'prompt': |
    Four drawers carry labels W, X, Y and Z in order. Two little selectors choose within the pairs W/X and Y/Z. Both are set to “second.” The display currently shows X. Flip only the final selector to the other pair. Which label will you see?
  'options':
  - 'X'
  - 'Y'
  - 'Z'
  'reveal': |
    You will see **Z**. Put a finger on the second drawer of each pair. One finger lands on X and the other on Z. Those are the labels already waiting at the two pins of the final selector. Flipping that selector takes the display from the finger on X to the finger on Z. Neither of the two selectors beside the drawers has moved.

    Trace the new route backward to check. From the display, go to the Y/Z pair and follow its selected wire to the second drawer. Expecting Y amounts to restarting at the first drawer whenever the pair changes. The within-pair control is a physical wire shared by the two little selectors, so it holds its value during the change. This lets two controls address four drawers. One determines the position inside each pair and the other determines which pair reaches the display.
- 'type': 'bits'
  'prompt': |
    Contacts $D_0,D_1,D_2,D_3$ carry $0,1,1,0$ in order. The first mux reads $D_0,D_1$ and the second reads $D_2,D_3$. Their shared select $S_0$ is held at one, choosing the second member of each pair. Set the two toggles to the readings you expect at the pair outputs, first mux on the left.
  'width': 2
  'answer': '10'
  'show': 'none'
  'explain': |
    Mark the selected contact at each small mux before looking at either probe. In the first pair a high select opens the path from $D_1$, which carries one. In the second pair the very same select level opens the path from $D_3$, which carries zero. Put the first probe reading on the left and the second on the right to get $10$.

    You can check this by crossing out the first member of each pair in the original list. The values left on the page, in their original order, are one and zero. The final mux could pass either of them to the tree output, depending on its own select bit. A proposed reading of $11$ gives the value of $D_1$ to both probes. The common wire delivers the same *choice* to both muxes. Each mux still gets its data from a separate pair of contacts.
- 'type': 'input'
  'prompt': |
    Four temperature probes feed a multiplexer tree with readings $D_0=12$, $D_1=5$, $D_2=9$ and $D_3=6$, all in whole degrees Celsius. Bit $S_0$ selects the first (0) or second (1) reading within each pair, and $S_1$ selects the $D_0,D_1$ pair (0) or the $D_2,D_3$ pair (1). For select word $S_1S_0=10$, what reading reaches the display in whole degrees Celsius?
  'answer': '9'
  'accept':
    'num': 9
  'explain': |
    Label the two small selectors nearest the probes with their input pairs. One sees 12 and 5, in that order. The other sees 9 and 6. Both selectors have the same wire $S_0$ controlling them. In the given word $10$, $S_0$ is the rightmost bit and equals zero. Each small selector therefore passes its first input. The two wires heading toward the final selector carry 12 and 9.

    Now use $S_1$, the leftmost bit. Its value is one, which connects the second pair's output to the display. That pair is already supplying 9, so the displayed temperature is **9 degrees Celsius**. You can check the path by starting at the display and working backward. The high select bit leads to the pair containing probes 2 and 3, and the low select bit leads to probe 2 within that pair.

    Getting 5 means the select bits traded jobs. A one within each pair would pass 5 and 6, and a zero at the final selector would then pass 5. That sequence corresponds to select word $01$. In a temperature monitor, the same two select wires can control a tree for each bit of the probe reading, so all bits arriving at the display come from the same probe.
- 'type': 'circuit'
  'prompt': |
    Only socket $D_1$ is high. $S_0$ picks first (0) or second (1) within each pair. $S_1$ picks the lower (0) or upper (1) pair. The board shows the gates left on the live path with the other three sockets tied low. Set the two select switches to make the display light.
  'inputs':
  - 'S1'
  - 'S0'
  'gates':
  - 'id': 'g1'
    'type': 'NOT'
    'in':
    - 'S1'
  - 'id': 'g2'
    'type': 'AND'
    'in':
    - 'g1'
    - 'S0'
  'outputs':
    'Display': 'g2'
  'mode': 'target'
  'target':
    'Display': 1
  'explain': |
    Work backward from the observed high. The pair containing sockets 2 and 3 has two low inputs, so its output must be low for either setting of the within-pair select. The high at the final output must have come through the pair containing sockets 0 and 1. The final mux reaches that pair at $S_1=0$. Inside it the high is on the second socket, so the first-stage mux must be set to $S_0=1$. In the requested order the settings read $01$.

    Trace forward to check. The two pair outputs at $S_0=1$ carry $D_1$ and $D_3$, or one and zero. A zero at the final select passes the one. Answering $10$ records the within-pair choice first. Applied to the labeled select wires, that word would choose the first member of the higher-numbered pair, which is socket 2 and is being driven low.
- 'type': 'grid'
  'prompt': |
    A four-socket tester should use $S_0$ within each pair and $S_1$ between pairs. Its select wires are crossed, so $S_1$ acts within pairs and $S_0$ between them. Each socket has a different label. For each address, set **Pass** to 1 if the intended label still arrives, or 0 if a different label arrives.
  'head':
  - 'Address S1 S0'
  - 'Intended socket'
  - 'Pass'
  'rows':
  - - '00'
    - '0'
    - '?'
  - - '01'
    - '1'
    - '?'
  - - '10'
    - '2'
    - '?'
  - - '11'
    - '3'
    - '?'
  'values': '01'
  'answer': '1001'
  'explain': |
    Start at address $01$. A healthy tree takes the second socket of the lower pair, socket 1. The crossed tree takes the first socket of the upper pair, socket 2. Address $10$ makes the opposite exchange. Both tests fail because the two sockets carry different labels. At $00$ both select wires carry zero and every selector takes its first input on either board. At $11$ both wires carry one and every selector takes its second input.

    The pass column is $1001$, so **two** of the four addresses still work. A second way to check each row is to reverse the address digits and read the new socket number. Exactly the words with two identical digits survive reversal unchanged. Marking every row as a failure assumes a wiring change always changes the electrical level at a pin. On the two passing rows the exchanged wires carry the same level.
- 'type': 'input'
  'prompt': |
    Four instruments each supply a five-bit reading. Build one ordinary four-to-one mux tree for each bit position, using only one-bit, two-input muxes. All five trees share the two select wires. How many one-bit muxes are required to pass a complete reading? Enter a decimal component count.
  'answer': '15'
  'accept':
    'num': 15
  'explain': |
    Follow just the lowest bit of the four readings. It takes two muxes to pick that bit from each of the two instrument pairs, then one mux to choose between the pair outputs. That is three muxes for one output bit. Repeat the same wiring for each of the five positions to get $5\times3=15$ one-bit muxes. Each output position has to carry its own value even though every position comes from the same instrument.

    Count by stage as a check. At the first stage, each of two pairs needs five one-bit paths, giving ten muxes. Five more muxes connect the chosen pair to the five output wires. Adding ten and five gives the same total. An answer of 3 would fit three components that could each switch a whole five-bit word. The parts in the question have one-bit data pins. Sharing their select wires saves separate controls for each position, while all fifteen data paths still need their muxes.
- 'type': 'explain'
  'prompt': |
    A partner wants to read one of four instruments using only two-input muxes. Explain how to route one bit from a named instrument, then show how the same address can select its entire five-bit reading.
  'rubric':
  - 'I paired consecutive instruments and traced the low select bit through both first-stage muxes.'
  - 'I used the high bit at the final mux and followed a specific two-bit address back to its instrument.'
  - 'I counted the one-bit muxes in a five-bit tree and identified which control wires all five bit positions share.'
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
