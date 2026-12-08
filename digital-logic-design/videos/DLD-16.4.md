---
'title': 'Pausing at terminal count'
'part': true
'code': 'DLD-16.4'
'course': 'Digital Logic Design'
'lecture': 16
'lecture_title': 'Counters and dividers'
'idea': 'A GTKWave trace shows that gating terminal count with count enable suppresses the wrap pulse while the counter pauses at nine.'
'youtube': ''
'prev': 'DLD-16.3'
'next': 'DLD-17.1'
'lab':
- 'type': 'guess'
  'prompt': |
    A packing line is sitting at digit 9. Its batch tally should increase once for each actual trip from 9
    to 0. Two rising edges arrive while counting is paused. The third edge restarts the line and takes it
    to 0. What three bits should the tally register sample, earliest first?
  'options':
  - |
    `100`
  - |
    `111`
  - |
    `001`
  'reveal': |
    Watch the digit on the two sides of each clock edge. The first edge takes nine to nine, and so does the
    second. No packet has been completed on either edge. The third edge finally takes nine to zero. That
    edge completes one packet, so the samples in time order should be `001`. You can check the number of
    ones against the number of times the digit actually went from nine to zero. There is exactly one of
    each.

    The raw terminal wire stays high throughout the wait because it reports the digit currently stored.
    Feeding that wire straight to the tally would produce `111` and count the same packet three times. Use
    count enable as the second condition. It is low for both holds and high before the edge that releases
    the pause. After that edge the digit settles to zero and the terminal wire goes low.
- 'type': 'circuit'
  'mode': 'mystery'
  'prompt': |
    Probe the ticket counter's hidden batch gate. Terminal is high when the stored digit is 9. Enable is
    high when the counter may advance. Try a pause at 9, then an enabled departure from 9. Use those two
    lamp readings to identify the gate.
  'inputs':
  - 'Terminal'
  - 'Enable'
  'gates':
  - 'id': 'wrap'
    'type': 'AND'
    'in':
    - 'Terminal'
    - 'Enable'
  'outputs':
    'Batch': 'wrap'
  'probes': 2
  'options':
  - 'OR'
  - 'AND'
  - 'XOR'
  'answer': 'AND'
  'explain': |
    Consider the two ways a batch can be unfinished at a rising edge. The counter might be running but
    still show a digit below nine. Then enable is high and terminal count is low. It might instead be
    sitting at nine with the mechanism paused. Then terminal count is high and enable is low. The batch
    input must be low in both cases. It is also low when both inputs are zero.

    That leaves one combination that should give a one. With both terminal count and enable high, the
    coming edge advances the counter from nine to zero and the batch register should see a one. The
    two-input AND has exactly these four results. OR would also indicate completion when either input alone
    is high, including throughout a pause at nine. XOR would miss the actual completion because its output
    is low when both inputs are high.
- 'type': 'grid'
  'prompt': |
    A GTKWave trace of the seed packer starts at digit 8. At each rising edge, the receiver samples
    terminal count AND count enable, and the modulo-ten counter advances if enabled. Mark the receiver's
    sampled wrap bit on each edge. Use the time of the first 1 to locate the completed packet.
  'head':
  - 'Rising edge (ns)'
  - 'Enable before'
  - 'Wrap sampled'
  'rows':
  - - '10'
    - '1'
    - '?'
  - - '20'
    - '0'
    - '?'
  - - '30'
    - '0'
    - '?'
  - - '40'
    - '1'
    - '?'
  - - '50'
    - '1'
    - '?'
  'values': '01'
  'answer': '00010'
  'explain': |
    Read both inputs of the AND gate just before each clock edge. At 10 ns the enable is high, but the
    counter still holds 8. Terminal count is low, so the register samples a low wrap signal. The increment
    on that edge leaves 9 stored. The next two edges, at 20 ns and 30 ns, both see a count of 9 and an
    enable of zero. The count stays at 9 through the pause, while the zero on the enable input keeps the
    wrap signal low at each sample.

    At **40 ns** the count is still 9 and the enable has returned to one. This is the first edge with both
    inputs high. The register samples a high wrap signal and the counter advances to zero on that same
    edge. At 50 ns the old digit is zero, giving a final low sample and the trace `00010`. You can check
    the timing on the count trace alone by looking for the edge that takes the stored digit from 9 to 0.

    Choosing 20 ns picks the first sampling edge with 9 already stored. That answer overlooks the second
    input of the AND gate. In a seed packer, gating the signal this way lets the next register record one
    completed packet even if the mechanism pauses with the last seed in position.
- 'type': 'input'
  'prompt': |
    In a GTKWave recording of a modulo-ten counter, the first visit to 9 includes three rising edges with
    count enable low followed by one enabled wrap edge. The second visit includes two disabled rising edges
    followed by one enabled wrap edge. A tally register mistakenly counts every edge with raw terminal
    count high. Across those visits, how many extra batches does it record? Enter a decimal count.
  'answer': '5'
  'accept':
    'num': 5
  'explain': |
    Read the digit just before each edge of the first visit. It is nine on all three hold edges and still
    nine going into the wrap. The raw terminal signal therefore earns four tallies during that visit. Only
    the last edge completes a batch. On the second visit the same signal earns three tallies, one for each
    of the two holds and one for the wrap. Again just one batch finishes.

    The mistaken tally is seven and the correct tally is two, so the difference is five. A shorter check is
    to cross out the two wrap edges, since the correct and incorrect circuits agree there. Every remaining
    edge occurs during a pause at nine, giving three extra indications on the first visit and two on the
    second. Answering seven reports the entire raw tally and includes the two completions the counter
    really does make.
- 'type': 'input'
  'prompt': |
    A GTKWave trace starts at $0\,\text{ns}$ with count 9 and rising edges at $10,20,30,40\,\text{ns}$.
    Count enable starts low, is high from $12$ to $16\,\text{ns}$, then goes high again at $25\,\text{ns}$
    and stays high. The modulo-ten counter increments only on enabled edges. Assume instantaneous logic.
    For how many whole nanoseconds in total is the combinational wrap signal high from $0$ to
    $40\,\text{ns}$?
  'answer': '9'
  'accept':
    'num': 9
  'explain': |
    Start with terminal count high because the counter holds nine. At 10 ns enable is low, so the edge
    holds nine. From 12 ns to 16 ns both inputs of the wrap AND are high. That gives four nanoseconds of
    high signal. There is no rising clock edge inside this interval, so the counter stays at nine. Enable
    is low again at 20 ns and the pause continues.

    At 25 ns enable rises for the second time. The count is still nine, so wrap goes high again. At 30 ns
    the counter samples the high enable and advances to zero. With the given instantaneous logic, terminal
    count and wrap fall there even though enable stays high. The second interval contributes five
    nanoseconds, giving $4+5=9$ ns. An answer of five includes only the high interval that ends in a wrap.
    A waveform also shows high levels between edges that cause no stored change.
- 'type': 'grid'
  'prompt': |
    The counter starts at 8 and uses current enable. The receiver's faulty wrap gate instead ANDs terminal
    count with an enable flip-flop, initially zero. Complete both probe columns just *before* each rising
    edge. After both probes are read, the flip-flop takes the current enable and the counter updates.
  'head':
  - 'Edge'
  - 'Current enable'
  - 'Delayed enable'
  - 'Faulty wrap'
  'rows':
  - - '1'
    - '1'
    - '?'
    - '?'
  - - '2'
    - '0'
    - '?'
    - '?'
  - - '3'
    - '1'
    - '?'
    - '?'
  - - '4'
    - '1'
    - '?'
    - '?'
  - - '5'
    - '0'
    - '?'
    - '?'
  'values': '01'
  'answer': '0011001010'
  'explain': |
    Trace the counter with its actual enable. The digits immediately before the five edges are eight, nine,
    nine, zero and one. Edge two holds nine and edge three wraps it. This makes the terminal readings
    `01100`. Now write a separate row for the delayed enable. It begins at zero, then each position gets
    the previous edge's current enable. The values available before the five edges are `01011`.

    Take the bitwise AND of those two rows to get `01000`. You can check just the two edges that see nine.
    At edge two the old enable is one from edge one, so the faulty circuit reports a wrap during the pause.
    At edge three that enable flip-flop still holds the zero from the pause, so the circuit misses the real
    wrap. The pattern `00100` would describe the correctly wired signal using current enable. Sampling both
    flip-flops together makes the earlier enable the one available on the faulty path.
- 'type': 'explain'
  'prompt': |
    Show a packing-line operator how to read a GTKWave trace when the line pauses at nine. Use an edge
    inside the pause and the edge that ends it. Explain how the receiver can record a wrap even though a
    cursor just after that edge shows wrap low.
  'rubric':
  - |
    I related the long terminal-count level to the stored digit throughout the pause.
  - |
    I read terminal and enable just before each chosen edge and gave the two sampled wrap bits.
  - |
    I checked each sample against the digit on the far side of the edge and explained when the wrap level
    falls.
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
