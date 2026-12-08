---
'title': 'Reading a Mealy output'
'part': true
'code': 'DLD-17.3'
'course': 'Digital Logic Design'
'lecture': 17
'lecture_title': 'Finite-state models'
'idea': 'A Mealy diagram labels a transition with its output because the current input can affect the output within the same state.'
'youtube': ''
'prev': 'DLD-17.2'
'next': 'DLD-17.4'
'lab':
- 'type': 'guess'
  'prompt': |
    A ticket reader is Armed. Its arrows are labeled valid-ticket/admit. `0/0` loops at Armed,
    `1/1` leads to Used, and Used has a `1/0` loop. A ticket becomes valid between rising edges
    and stays valid across the next edge. With zero gate delay, when will the admit lamp light?
  'options':
  - |
    It lights when the ticket becomes valid and goes dark as the reader enters Used.
  - |
    It first lights when the reader enters Used and stays lit for that clock cycle.
  - |
    It lights when the ticket becomes valid and stays lit until the ticket goes away.
  'reveal': |
    Keep one finger on Armed and use another to point to the arrow matching the ticket input.
    At first the input is zero, so the second finger points to the loop and its admit digit is
    zero. When the ticket becomes valid, move only the finger on the arrow. It now points to
    `1/1` and the lamp lights. The register can still read Armed for that whole stretch of
    time.

    At the rising edge the register enters Used. The ticket is still valid, so look up the
    high-input arrow leaving Used. Its admit digit is zero and the lamp goes dark. Predicting a
    whole lit cycle after arrival would apply the label on the arrow you just took to a
    different state. A Mealy output uses the arrow selected by the current state and the input
    present at the instant you probe.
- 'type': 'circuit'
  'prompt': |
    A meter's warn circuit is hidden in this box. The state is held at Check, so only the input
    can vary. Probe low and high. Which gate gives the observed warn bit while the meter stays
    in Check?
  'inputs':
  - 'X'
  'gates':
  - 'id': 'invert'
    'type': 'NOT'
    'in':
    - 'X'
  'outputs':
    'Warn': 'invert'
  'mode': 'mystery'
  'probes': 2
  'options':
  - 'BUF'
  - 'NOT'
  'answer': 'NOT'
  'explain': |
    With the input low, the warn probe reads one. With the input high, it reads zero. Those two
    measurements cover every value of the single input wire. Written as input/output labels on
    the arrows out of Check, the results are `0/1` and `1/0`. A NOT gate gives exactly those
    values. You can test the diagnosis in reverse by choosing a desired warning of one.
    Inverting the input produces that warning only when the input is zero, as the first probe
    showed.

    A buffer is a plausible guess if you assume that raising the input raises the warning. A
    buffer would give zero on the low test and one on the high test, failing both measurements.
    Holding Check throughout the experiment matters. A different stored state would select a
    different set of arrows and could give the same input wire a different effect on warn.
- 'type': 'input'
  'prompt': |
    A sensor hub stays in its Poll state from time 0 until a rising edge at 20 ns. Its Mealy
    arrows out of Poll are labeled `0/0` and `1/1`, with sensor-ready before the slash and
    read-enable after it. Sensor-ready is high only from 6 ns until 14 ns, and the diagram
    assumes zero gate delay. For how many whole nanoseconds is read-enable high during this
    clock period?
  'answer': '8'
  'accept':
    'num': 8
  'explain': |
    Split the time in Poll wherever the input changes. From 0 to 6 ns the sensor is still busy,
    so the applicable arrow is labeled `0/0`. Its second digit gives a low read-enable. At 6 ns
    the sensor becomes ready. The applicable arrow is now `1/1`, which gives a high
    read-enable. At 14 ns the sensor-ready bit falls, selecting `0/0` again for the rest of the
    clock period. The interval with a high output has length $14 - 6 = 8$ ns.

    A Mealy output can change during a stay in one state because the logic uses both the stored
    state and the present input. The clock determines when the hub can commit to the next
    state. While it waits for that edge, the output on the selected arrow is already available.
    As a check, draw the ready trace and copy it directly below as the enable trace. The two
    labels in Poll give equal input and output bits, and the assumed gate delay is zero.

    Answering 0 assumes the output must wait for the edge at 20 ns, by which time the input is
    low again. A real sensor interface can use a Mealy output to assert a control line during
    the cycle in which a device signals that data is ready.
- 'type': 'grid'
  'prompt': |
    In Seek, `1/0` leads to Lock. In Lock, `1/1` loops and `0/0` leads to Seek. Labels give
    input/output. The input stays high across a rising edge, then falls before the next one.
    Fill the settled output at each probe time.
  'head':
  - 'Probe time'
  - 'Stored state'
  - 'Input'
  - 'Output'
  'rows':
  - - 'Before rising edge'
    - 'Seek'
    - '1'
    - '?'
  - - 'After rising edge'
    - 'Lock'
    - '1'
    - '?'
  - - 'After input falls'
    - 'Lock'
    - '0'
    - '?'
  'values': '01'
  'answer': '010'
  'explain': |
    For the first reading, the state register still holds Seek. Its outgoing arrow for a high
    input has zero after the slash. At the edge the controller takes that arrow and arrives in
    Lock. The input is still high for the second reading, but the place to look has changed.
    The high-input loop out of Lock has one after the slash. When the input falls, the
    zero-input arrow from Lock becomes the selected arrow, and its output digit is zero. The
    word is `010`.

    To check the two changes separately, cover the input trace at the edge and remember that
    its level stays high on both sides. The first output change must come from the new state.
    For the later change the register stays in Lock, so the input accounts for the falling
    output. Writing `011` keeps using the loop after the low input has selected a different
    arrow.
- 'type': 'grid'
  'prompt': |
    A reader's Hold arrows are `0/1` to Hold and `1/0` to Read. Its Read arrows are `0/0` to
    Hold and `1/1` to Read. Each label gives input/output. Reconstruct the output just
    **before** the edge in each log row. Which claim fails?
  'head':
  - 'Row'
  - 'Current'
  - 'Input'
  - 'Destination'
  - 'Claim'
  - 'Your output'
  'rows':
  - - '1'
    - 'Hold'
    - '0'
    - 'Hold'
    - '1'
    - '?'
  - - '2'
    - 'Read'
    - '0'
    - 'Hold'
    - '0'
    - '?'
  - - '3'
    - 'Read'
    - '1'
    - 'Read'
    - '1'
    - '?'
  - - '4'
    - 'Hold'
    - '1'
    - 'Read'
    - '1'
    - '?'
  'values': '01'
  'answer': '1010'
  'explain': |
    Use the first two data columns to locate an arrow for each row. In row 1, zero from Hold
    selects the loop with output one. In row 2, zero from Read leads to the same destination,
    Hold, but the selected arrow gives zero. Row 3 starts in Read and selects its high-input
    loop, correctly giving one. Row 4 starts in Hold. Its one-input arrow goes to Read and
    carries zero after the slash. The destination in that row is correct and its output is
    wrong, so row **4** is the one to repair.

    Compare the last two rows as a check. Both have input one and both point to Read. The arrow
    into Read from Hold has a different output from the loop out of Read. Marking both rows
    correct would take the output for an input of one in Read and apply it a clock edge too
    early in the final row.
- 'type': 'input'
  'prompt': |
    A tester alternates between A and B at every rising edge, starting in A. In A the Mealy
    grant is high for input 1 only. In B it is high for input 0 only. An event counter samples
    grant just before each state change at 10, 20, 30, 40 and 50 ns. The input is high from 2
    to 6 ns, 17 to 25 ns and 28 to 39 ns, and low otherwise. With zero logic delay, how many
    increments does the counter make? Enter a decimal count.
  'answer': '2'
  'accept':
    'num': 2
  'explain': |
    Write the state on the approach to each edge. The sequence is A, B, A, B, A. Now read the
    input at the five edge times. The pulse from 2 to 6 is over by 10. The next two pulses
    cover 20 and 30 respectively, and the input is low again at 40 and 50. That gives the input
    sequence zero, one, one, zero, zero.

    In A only the high sample at 30 qualifies. In B the high at 20 fails, while the low at 40
    qualifies. The counter therefore makes **2** increments. You can check by marking every
    edge that sees the opposite of the required input. Those are 10, 20 and 50, leaving two
    hits among five edges. Counting the short pulse near the start would confuse a real
    interval of high grant with an increment. The counter needs that level to be present at one
    of its sampling edges.
- 'type': 'explain'
  'prompt': |
    A teammate wires the ticket reader's admit lamp to the Used state bit. Talk them through a
    ticket that becomes valid before a rising edge and stays in place afterward. Tell them
    where to put two probes to catch the difference.
  'rubric':
  - |
    I gave the state, ticket input and selected arrow just before the edge, and predicted the
    admit reading.
  - |
    I repeated the prediction after the edge while the ticket was still valid.
  - |
    I explained what a probe on Used would read at both times and how that differs from a probe
    on admit.
---

Can a ticket reader raise its admit signal while the state register still says Armed? Look for the admit bit on the arrows. From Armed, a valid ticket selects an arrow labeled `1/1` that leads to Used. The reader can already assert admit while it waits for the edge that records Used.

A **Mealy output** is a command determined by the current state and the present input together. A **transition label** such as `1/1` gives the input condition before the slash and the output for that condition after it. The **destination** is the state at the arrowhead, which the register loads if the condition holds at the active edge. To read the output, start at the occupied circle and find its outgoing arrow for the input you see now.

Suppose Armed also has a `0/0` loop. Used has a `1/0` loop so that holding the same ticket in place keeps admit low. Take zero delay in this trace and let the input stay high across the edge at 10 ns.

| When | State | Valid ticket | Selected label | Admit |
| --- | --- | --- | --- | --- |
| 2 ns | Armed | 0 | 0/0 | 0 |
| 6 ns | Armed | 1 | 1/1 | 1 |
| Just after the 10 ns edge | Used | 1 | 1/0 | 0 |

Two different changes explain the readings. Between the first two observations, the ticket input changes and selects the other Armed arrow. At the edge, the stored state changes, so you start reading arrows from Used. Waiting until the reader enters Used to assert admit misses the interval in which the reader actually sees a valid ticket while armed.

### Remember

- Start at the current state and match the present input.
- Read the output after the slash on the selected arrow.
- Recheck the selected arrow whenever the input or the stored state changes.
