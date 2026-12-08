---
'title': 'Dividing with a clock enable'
'part': true
'code': 'DLD-16.3'
'course': 'Digital Logic Design'
'lecture': 16
'lecture_title': 'Counters and dividers'
'idea': 'A modulo-N counter advancing every clock can enable a downstream register once every N clocks at terminal count.'
'youtube': ''
'prev': 'DLD-16.2'
'next': 'DLD-16.4'
'lab':
- 'type': 'guess'
  'prompt': |
    A display reads 4. It shares a rising-edge clock with a counter cycling through 0, 1, 2. The display
    loads only when the counter shows 2. One edge takes the counter from 1 to 2 with data 3. The following
    edge takes it from 2 to 0 with data 7. What will the display show after each edge?
  'options':
  - |
    3, then 3
  - |
    4, then 7
  - |
    3, then 7
  'reveal': |
    Look at the count just to the left of the first edge. It is one, so the display's load enable is low
    when the clock rises. The display keeps four even though three is available on its data pins. After
    this edge the counter holds two, the terminal value. That raises the enable in time for the following
    edge. At that edge the data is seven. The display captures seven as the counter wraps to zero, giving
    the pair of readings four and seven.

    Start another trace just after the wrap. The counter spends one interval at zero, one at one, and one
    at two before another enabled load. This makes the display update once every three clock periods.
    Predicting that it captures three on the first edge uses the count that appears after that edge. A
    register makes its decision using the signals already present when its clock rises.
- 'type': 'grid'
  'prompt': |
    Place the cursor at an enabled load at time 0. A free-running modulo-five counter wraps on that edge
    and its terminal level enables a recorder on the shared clock. Each period lasts 8 ns. Mark the
    recorder's next five clock edges with 1 for a load and 0 for a hold. Read the time of the next load.
  'head':
  - 'Time (ns)'
  - 'Recorder loads?'
  'rows':
  - - '8'
    - '?'
  - - '16'
    - '?'
  - - '24'
    - '?'
  - - '32'
    - '?'
  - - '40'
    - '?'
  'values': '01'
  'answer': '00001'
  'explain': |
    Pick an edge that loads the recorder. Just before that edge the counter holds four, so the terminal
    decoder enables the load. That same edge returns the counter to zero. The counts just before the next
    four edges are zero, one, two and three. The fifth edge after the chosen load sees four again and loads
    the recorder. The interval therefore spans five clock periods, or $5\times8=40$ ns.

    As a check, place the first load at time zero and write down the next five rising-edge times. They are
    8, 16, 24, 32 and 40 ns. At 32 ns the counter reaches four, making enable available for the capture at
    40 ns. An answer of 32 ns counts the four intervening edges that do no loading. The interval between
    loads includes one more period from the last of those edges to the next capture.
- 'type': 'bits'
  'prompt': |
    Set the four switches on a terminal decoder so a distance display will load every 48 ns. Its zero-based
    counter takes one step every 4 ns and wraps on the enabled display load. Set the binary code of the
    *last stored count*, highest weight first.
  'width': 4
  'answer': '1011'
  'show': 'unsigned'
  'explain': |
    Divide the required interval by the source period. There are $48/4=12$ clock periods between successive
    loads. Since the counter takes one step per period, it needs twelve states in each trip around its
    cycle. Label the first state zero and count out twelve labels. The last label is eleven, so the decoder
    should recognize eleven.

    Check by starting just after an enabled load, when the counter has returned to zero. After eleven more
    edges it reaches eleven, which raises the load enable. The twelfth edge uses that enable and wraps the
    count. Twelve periods have elapsed since the previous load, as required. Answering twelve would give
    the decoder one extra state to wait for. A zero-based counter with twelve as its last value visits
    thirteen states and spaces the loads by $13\times4=52$ ns.
- 'type': 'input'
  'prompt': |
    A scrolling sign loads a new column on a rising edge whenever its modulo-six counter holds 5
    immediately before that edge. The counter increments on every rising edge and holds 2 just before edge
    1. On which numbered edge does the sign load its third new column?
  'answer': '16'
  'accept':
    'num': 16
  'explain': |
    Give each edge a column on paper and write the count that is available just before it. Edges 1, 2 and 3
    see the values 2, 3 and 4. Edge 3 advances the stored count to 5, so the enable is high going into edge
    4. Edge 4 is the first time the sign loads a column. That same edge takes the counter back to zero.

    From there the counter has to visit 0, 1, 2, 3, 4 and 5 before the sign can load again. This gives a
    spacing of six edges between loads. Starting with edge 4, the second load is at edge 10 and the third
    is at edge **16**. To check the last step, edge 15 begins with 4 and leaves 5 stored. That is exactly
    the value the sign needs to see when edge 16 arrives.

    An answer of 15 counts the edge that produces the third 5 as the edge that uses it. Both registers
    sample together, so a value produced by the counter becomes available to the sign for the following
    edge. A display can use this enable to move its image once every six clocks while all its registers
    share the same clock wire.
- 'type': 'input'
  'prompt': |
    A modulo-eight counter advances every $5\,\text{ns}$. Its decoder drives a high enable exactly while
    the stored count is 7. Treat transitions as instantaneous. Measure from just after a wrap to just after
    the third following wrap. For how many whole nanoseconds in total is the enable high during this
    interval?
  'answer': '15'
  'accept':
    'num': 15
  'explain': |
    Start at zero just after the first wrap. In the next full cycle the counter spends one clock period at
    each value from zero through seven. Only the period at seven makes the decoder high. It begins on the
    edge that enters seven and ends on the edge that takes seven back to zero. That contributes five
    nanoseconds of high time per cycle.

    The measurement ends three complete cycles later, so it contains three such intervals. The total is
    $3\times5=15$ ns. For another check, the whole measurement lasts $3\times8\times5=120$ ns. The enable
    is high for one of every eight equal count intervals, and one eighth of 120 ns is 15 ns. An answer of
    60 ns treats the enable as a square wave with equal high and low times. Its high duration comes from
    the single decoded state in each eight-state cycle.
- 'type': 'grid'
  'prompt': |
    A modulo-four counter holds 2 before edge 1. On every rising edge it advances, and a sampler records
    the data bit only if the count just before that edge is terminal. The trace is folded into rows. Read
    the data left to right, one bit per edge. Fill the single bit the sampler kept from each row.
  'head':
  - 'Edges in time order'
  - 'Data at those edges'
  - 'Recorded bit'
  'rows':
  - - '1–4'
    - '1100'
    - '?'
  - - '5–8'
    - '1001'
    - '?'
  - - '9–12'
    - '1100'
    - '?'
  - - '13–14'
    - '10'
    - '?'
  'values': '01'
  'answer': '1010'
  'explain': |
    The counts just before the first four edges are two, three, zero and one. Three enables the sampler, so
    the first data capture belongs to edge two. The same sequence repeats every four edges. Continuing the
    list gives capture edges two, six, ten and fourteen. Look up the data only at those edges. It is high
    at two, low at six, high at ten and low at fourteen, giving `1010`.

    To check, split the edge numbers into successive groups of four starting at edge one. The second
    position in each group is the capture position. The last group contains edges thirteen and fourteen, so
    it still includes its capture. An answer of `1111` would come from reading the data on edges one, five,
    nine and thirteen. Those are the edges that put three into the counter. The sampler uses the enable
    produced by that three on the following edge.
- 'type': 'explain'
  'prompt': |
    A teammate put the display's capture marker on the edge that first *produces* terminal count. Use the
    display that cycles with counts 0, 1 and 2 to place the marker correctly. Then explain how to predict
    the time of the next capture.
  'rubric':
  - |
    I gave the counts immediately before and after the edge that enters 2.
  - |
    I identified the data sampled on the edge leaving 2 and explained how both registers use the same
    clock.
  - |
    I counted the source periods from that capture to the next one and related the spacing to the modulus.
---

How can a display take one new reading every three clocks while its register still uses the same clock as the rest of the circuit? Put a modulo-three counter beside the display register and advance it on every rising edge. Connect the decoder for the counter's last value to the display register's load enable. The display then takes its data on one particular edge of each three-edge cycle.

A **clock enable** is a control that allows a register to update on a clock edge when the control is high. Here the **division factor** is the number of source clock periods between successive enabled loads. A modulo-$N$ counter supplies a factor of $N$ because it visits its terminal value once per trip through its $N$ states.

Start with the counter at zero and the display showing four. Each row gives the data and control values available immediately before a rising edge, followed by the settled results.

| Edge | Count before | Data | Load enable | Count after | Display after |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 6 | 0 | 1 | 4 |
| 2 | 1 | 3 | 0 | 2 | 4 |
| 3 | 2 | 7 | 1 | 0 | 7 |
| 4 | 0 | 5 | 0 | 1 | 7 |

It is easy to give the display the three that is present on edge two. That edge first puts two in the counter. The terminal decoder can only respond once that count appears at the outputs. By edge three the enable is ready, and the data pins carry seven. Continue the count around once more and the next enabled load falls on edge six. The clock wire still delivers every rising edge to both registers.

### Remember

- Advance the divider counter on every source edge.
- Use the count just before the edge to decide whether the other register loads.
- Multiply the source period by $N$ to get the time between enabled loads.
