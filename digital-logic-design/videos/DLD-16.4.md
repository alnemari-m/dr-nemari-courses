---
title: Pausing at terminal count
part: true
code: DLD-16.4
course: Digital Logic Design
lecture: 16
lecture_title: Counters and dividers
idea: A GTKWave trace shows that gating terminal count with count enable suppresses the wrap pulse while the counter pauses at nine.
youtube: ''
prev: DLD-16.3
next: DLD-17.1
tries:
- code: Question 1 of 5
  q: 'A seed packer advances its modulo-ten counter only when count enable is high, and its wrap signal is terminal count AND count enable. A GTKWave trace starts with count 8 and shows rising edges at 10, 20, 30, 40 and 50 ns. Count enable is stable at 1, 0, 0, 1 and 1 respectively around those edges. At what time in whole nanoseconds does a register first sample a high wrap signal?

    '
  answer: '40'
  accept:
    num: 40
  explain: 'Read both inputs of the AND gate just before each clock edge. At 10 ns the enable is high, but the counter still holds 8. Terminal count is low, so the register samples a low wrap signal. The increment on that edge leaves 9 stored. The next two edges, at 20 ns and 30 ns, both see a count of 9 and an enable of zero. The count stays at 9 through the pause, while the zero on the enable input keeps the wrap signal low at each sample.


    At **40 ns** the count is still 9 and the enable has returned to one. This is the first edge with both inputs high. The register samples a high wrap signal and the counter advances to zero on that same edge. You can check the timing on the count trace alone by looking for the edge that takes the stored digit from 9 to 0.


    Choosing 20 ns picks the first sampling edge with 9 already stored. That answer overlooks the second input of the AND gate. In a seed packer, gating the signal this way lets the next register record one completed packet even if the mechanism pauses with the last seed in position.

    '
- code: Question 2 of 5
  q: 'A modulo-ten ticket counter uses active-high signals. Its batch register needs a high input only when the stored digit is 9 and the counter is enabled to advance. Which single two-input gate should connect terminal count and count enable to that input? Enter one gate name from AND, OR, XOR.

    '
  answer: AND
  accept:
    text:
    - AND
    - and
  explain: 'Consider the two ways a batch can be unfinished at a rising edge. The counter might be running but still show a digit below nine. Then enable is high and terminal count is low. It might instead be sitting at nine with the mechanism paused. Then terminal count is high and enable is low. The batch input must be low in both cases. It is also low when both inputs are zero.


    That leaves one combination that should give a one. With both terminal count and enable high, the coming edge advances the counter from nine to zero and the batch register should see a one. The two-input AND has exactly these four results. OR would also indicate completion when either input alone is high, including throughout a pause at nine. XOR would miss the actual completion because its output is low when both inputs are high.

    '
- code: Question 3 of 5
  q: 'In a GTKWave recording of a modulo-ten counter, the first visit to 9 includes three rising edges with count enable low followed by one enabled wrap edge. The second visit includes two disabled rising edges followed by one enabled wrap edge. A tally register mistakenly counts every edge with raw terminal count high. Across those visits, how many extra batches does it record? Enter a decimal count.

    '
  answer: '5'
  accept:
    num: 5
  explain: 'Read the digit just before each edge of the first visit. It is nine on all three hold edges and still nine going into the wrap. The raw terminal signal therefore earns four tallies during that visit. Only the last edge completes a batch. On the second visit the same signal earns three tallies, one for each of the two holds and one for the wrap. Again just one batch finishes.


    The mistaken tally is seven and the correct tally is two, so the difference is five. A shorter check is to cross out the two wrap edges, since the correct and incorrect circuits agree there. Every remaining edge occurs during a pause at nine, giving three extra indications on the first visit and two on the second. Answering seven reports the entire raw tally and includes the two completions the counter really does make.

    '
- code: Question 4 of 5
  q: 'A GTKWave trace starts at $0\,\text{ns}$ with count 9 and rising edges at $10,20,30,40\,\text{ns}$. Count enable starts low, is high from $12$ to $16\,\text{ns}$, then goes high again at $25\,\text{ns}$ and stays high. The modulo-ten counter increments only on enabled edges. Assume instantaneous logic. For how many whole nanoseconds in total is the combinational wrap signal high from $0$ to $40\,\text{ns}$?

    '
  answer: '9'
  accept:
    num: 9
  explain: 'Start with terminal count high because the counter holds nine. At 10 ns enable is low, so the edge holds nine. From 12 ns to 16 ns both inputs of the wrap AND are high. That gives four nanoseconds of high signal. There is no rising clock edge inside this interval, so the counter stays at nine. Enable is low again at 20 ns and the pause continues.


    At 25 ns enable rises for the second time. The count is still nine, so wrap goes high again. At 30 ns the counter samples the high enable and advances to zero. With the given instantaneous logic, terminal count and wrap fall there even though enable stays high. The second interval contributes five nanoseconds, giving $4+5=9$ ns. An answer of five includes only the high interval that ends in a wrap. A waveform also shows high levels between edges that cause no stored change.

    '
- code: Question 5 of 5
  q: 'A faulty wrap circuit ANDs the current terminal-count level with a flip-flop holding the count enable from the previous rising edge. The modulo-ten counter itself uses the current enable correctly. It starts at 8 and the enable flip-flop starts at 0. Current enable at edges 1 through 5 is `10110`, earliest first. What faulty wrap bits does a receiver sample on those edges? Enter exactly five bits, earliest sample first.

    '
  answer: '01000'
  accept:
    text:
    - '01000'
    - '0b01000'
    - 0B01000
  explain: 'Trace the counter with its actual enable. The digits immediately before the five edges are eight, nine, nine, zero and one. Edge two holds nine and edge three wraps it. This makes the terminal readings `01100`. Now write a separate row for the delayed enable. It begins at zero, then each position gets the previous edge''s current enable. The values available before the five edges are `01011`.


    Take the bitwise AND of those two rows to get `01000`. You can check just the two edges that see nine. At edge two the old enable is one from edge one, so the faulty circuit reports a wrap during the pause. At edge three that enable flip-flop still holds the zero from the pause, so the circuit misses the real wrap. The pattern `00100` would describe the correctly wired signal using current enable. Sampling both flip-flops together makes the earlier enable the one available on the faulty path.

    '
---

If a packing line pauses with nine items showing, how can you tell from its waveform whether a batch actually finishes? Put the clock, stored digit, count enable and wrap signal together in GTKWave. A nine tells you the counter is ready to wrap. To find an edge that actually takes it to zero, you also need to know whether the counter has permission to move.

**Terminal count** is the level that indicates the stored digit is nine. **Count enable** allows the modulo-ten counter to advance on the next rising edge. The **wrap signal** is the AND of those two levels. A receiving register can sample it on the same rising edge as the counter. Read the settled levels just to the left of that edge to predict the sample, then check the resulting digit to its right.

Start this trace at nine, with no reset during the measurement. The controller holds enable low for two edges and releases the pause before the third.

| Edge | Digit before | Terminal before | Enable before | Wrap sampled | Digit after |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | 1 | 0 | 0 | 9 |
| 2 | 9 | 1 | 0 | 0 | 9 |
| 3 | 9 | 1 | 1 | 1 | 0 |
| 4 | 0 | 0 | 1 | 0 | 1 |

The long high stretch on the terminal trace covers all three edges that see nine. Using that line alone would report three finished batches. The wrap trace stays low through the two holds and is high going into the third edge. After the count settles at zero, wrap goes low again. A cursor placed just after that edge shows the low level for the new digit, even though the receiver has already sampled a one.

### Remember

- At a paused nine, terminal count stays high.
- Read both terminal count and count enable before the sampling edge.
- Check each sampled wrap against a transition from nine to zero.
