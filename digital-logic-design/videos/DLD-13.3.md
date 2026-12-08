---
'title': 'Sampling on a clock edge'
'part': true
'code': 'DLD-13.3'
'course': 'Digital Logic Design'
'lecture': 13
'lecture_title': 'Storing a bit'
'idea': 'A rising-edge D flip-flop stores the data value present at the rising edge when setup and hold requirements are met.'
'youtube': ''
'prev': 'DLD-13.2'
'next': 'DLD-13.4'
'lab':
- 'type': 'guess'
  'prompt': |
    A rising-edge flip-flop stores zero. Its clock rises with $D=1$. After $Q$ settles, you flip $D$
    to zero while the clock is still high. All timing requirements are met. When will $Q$ first show
    that zero if you leave $D$ alone?
  'options':
  - |
    When the data switch moves
  - |
    At the clock's fall, after the output delay
  - |
    After the next rising clock edge
  'reveal': |
    The next rising edge captures the zero. Start by marking the rise that has already happened. The
    switch read one at that instant, so the flip-flop accepted a one and its output had time to
    settle high. Moving the data switch later changes the value waiting at the input. The clock
    still being high gives the flip-flop no new instruction to sample. The fall that ends this high
    interval also leaves the stored one in place.

    At the following rise the input has settled at zero. It has been steady for the required setup
    time and will remain steady for the required hold time, so this capture supplies the zero you
    eventually see on the output pin. Predicting an immediate response to the switch movement is
    exactly how you would trace an enabled D latch. To trace this flip-flop, mark the upward
    transitions on the clock and read the switch only at those marks.
- 'type': 'choice'
  'prompt': |
    A rising-edge flip-flop starts at $Q=0$. The clock rises at 3, 15 and 27 ns and falls at 9 and
    21 ns. Data rises at 7 ns and stays high. Setup and hold are met. Select the scope mark at which
    the first one is captured.
  'options':
  - |
    7 ns, when data goes high
  - |
    9 ns, at the next change on the clock
  - |
    15 ns, at the next rising edge
  'correct': 2
  'explain': |
    Write the three rising clock times on a line, leaving room underneath for the data at each one.
    At three nanoseconds data is low, so the first capture preserves the stored zero. The input goes
    high at seven. The clock is already high then, and the change at nine takes it downward. The
    next upward transition occurs at fifteen nanoseconds. Data has stayed high up to and through
    that transition, so this is the first capture of a one.

    You can also start from the data rise and scan forward for the first eligible clock event. Nine
    is the next clock event of any kind, which makes it a tempting answer. Its direction rules it
    out on this device. The input at twenty-seven is also one, but by that edge the flip-flop has
    already held the requested sample for a whole clock cycle.
- 'type': 'grid'
  'prompt': |
    A wind gauge reads a flag on rising edges. The flag starts high, falls at 8 ns and rises at 18
    ns. The clock falls at 10, 20, 30 and 40 ns. Setup and hold are met. Fill the sample at
    **every** rising edge, including repeats.
  'head':
  - 'Rising edge (ns)'
  - 'Captured bit'
  'rows':
  - - '5'
    - '?'
  - - '15'
    - '?'
  - - '25'
    - '?'
  - - '35'
    - '?'
  'values': '01'
  'answer': '1011'
  'explain': |
    Mark the four upward clock transitions on a time axis. At each mark, read the level already
    present on the data wire. The flag starts high and its first change is at 8 ns, so the 5 ns edge
    captures one. The flag is low from 8 ns until 18 ns, which puts the 15 ns edge inside the low
    interval. The second captured bit is zero.

    After 18 ns the flag is high again. Both the 25 ns and the 35 ns rising edges capture one.
    Include both samples in the answer even though the stored output has the same value after those
    last two edges. Reading the four captures in time order gives `1011`. Another check is to circle
    the rising edges that fall inside the flag's single low interval. Only the second mark is
    circled, so only the second answer position can be zero.

    The pattern `0111` would come from sampling the flag at 10, 20, 30, and 40 ns. Those are falling
    edges, and this device samples on a rising edge. A wind gauge can use such a flip-flop to take a
    direction reading at a particular clock instant and present a steady bit to the rest of the
    instrument between readings.
- 'type': 'grid'
  'prompt': |
    Audit four independent tests of a rising-edge flip-flop with setup and hold met. Each claimed
    value was reported after settling. Set your own expected $Q$ in the last column, then compare it
    with the technician's claim on each row.
  'head':
  - 'Row'
  - 'Q before'
  - 'Clock'
  - 'D'
  - 'Claimed Q'
  - 'Expected Q'
  'rows':
  - - '1'
    - '0'
    - 'rises'
    - '1'
    - '1'
    - '?'
  - - '2'
    - '1'
    - 'falls'
    - '0'
    - '1'
    - '?'
  - - '3'
    - '1'
    - 'rises'
    - '1'
    - '0'
    - '?'
  - - '4'
    - '0'
    - 'falls'
    - '1'
    - '0'
    - '?'
  'values': '01'
  'answer': '1110'
  'explain': |
    Separate the two rising transitions first. In row one the data is one while the old output is
    zero. The rising edge stores the one, exactly as the row claims. In row three the data is also
    one. This time the old output already holds a one. Storing it again leaves the output high, so
    the reported fall to zero in row three is the error.

    Now inspect the falling transitions as a check that the error is unique. Row two starts high and
    ends high. Row four starts low and ends low. Both preserve the old bit as required for this
    clock direction. Choosing row two because its final output differs from its data would apply the
    sampling rule at a falling edge. Expecting a toggle at every rising edge leads to the mistake in
    row three. The captured data determines whether a visible change occurs.
- 'type': 'input'
  'prompt': |
    A rising-edge D flip-flop initially stores one. At six successive rising edges its data pin
    reads `100110`, earliest sample first. Setup and hold are met, and $Q$ settles between edges.
    How many times does $Q$ change value as a result of these six captures? Enter a decimal count.
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    Put the initial one immediately to the left of the six sampled bits. This gives you the previous
    value against which to compare the first sample. The first edge captures one over one and the
    output stays high. The second captures zero over one and produces a fall. The third captures
    another zero and leaves the output low. At the fourth edge the sampled one produces a rise. The
    fifth preserves that one. The sixth captures zero and produces a second fall.

    Counting the two falls and one rise gives three changes. A shorter check is to group the initial
    state and the captures into runs of equal bits. The groups read as ones, zeros, ones and finally
    a zero. Three boundaries separate those four runs. An answer of six counts clock edges, each of
    which performs a capture even when the bit already in storage equals the new reading.
- 'type': 'input'
  'prompt': |
    An inverter connects $Q$ of a rising-edge D flip-flop back to $D$. Initially $Q=0$ and the
    inverter has settled. Timing requirements are met and the feedback settles well before each next
    rising edge. Number the rising edges starting at 1. On which numbered rising edge does the
    output make its third fall? Enter the decimal edge number.
  'answer': '6'
  'accept':
    'num': 6
  'explain': |
    Start just before the first edge. The stored zero makes the inverter drive a one onto the data
    pin. The first edge captures that one, so the output rises. The inverter then supplies a zero
    ready for the next capture. At the second rising clock edge the stored bit falls to zero. The
    returned one on the data pin now prepares the same starting condition you had before edge one.

    Each pair of rising clock edges therefore produces one output rise followed by one output fall.
    The falling output transitions occur on edges two, four and six. Three complete pairs give edge
    six as the answer. Choosing edge three counts every stored-bit change as a fall and overlooks
    its direction. The inverted data that appears after each capture waits for another rising clock
    edge before it can change the stored bit again.
- 'type': 'explain'
  'prompt': |
    An inverter connects $Q$ back to $D$. A classmate expects the two pins to keep flipping while
    the clock stays high. Start at $Q=0$. Talk them through two rising edges and the high interval
    between them. Include when the returning data must be steady for each capture.
  'rubric':
  - |
    I read the inverter output just before the first rise and named the bit that was captured.
  - |
    I traced the resulting change back to $D$ and explained what kept $Q$ steady until the next
    rise.
  - |
    I named the bit at the second capture and explained when its data must be stable for setup and
    hold.
---

How do you take exactly one reading of a switch even if the clock stays high long enough for the switch to move again? Use the upward transition of the clock to choose the reading. Once that transition has taken place, the stored bit holds the reading until another upward transition supplies a new one.

A **rising edge** is the change of the clock from zero to one. A **rising-edge D flip-flop** stores the value on its data pin $D$ at each such edge. Its output $Q$ lets you read the stored bit. **Setup time** is the minimum time for which data must already be stable before the edge. **Hold time** is the minimum time for which it must stay stable afterward. In this trace the switch moves far enough from every rising edge to satisfy both requirements.

| Time (ns) | Event | Switch $D$ | Stored $Q$ after settling |
| --- | --- | --- | --- |
| 0 | Clock low initially | 1 | 0 |
| 4 | Clock rises | 1 | 1 |
| 7 | Switch falls | 0 | 1 |
| 10 | Clock falls | 0 | 1 |
| 16 | Clock rises | 0 | 0 |

Put your finger on the first rising edge. The high switch setting there replaces the initial stored zero. Move your finger to the second rising edge and the switch now reads low. Between those marks the output still reports the first reading, even after the switch falls and even after the clock falls.

Treating the high clock level as an enable gives a wrong prediction at seven nanoseconds. An open latch could pass the switch movement then. The flip-flop has already taken its reading for that clock cycle.

### Remember

- Mark just the clock transitions that go from zero to one.
- At each mark, read the data that meets setup and hold there.
- Carry that reading forward, even if the clock or data falls.
