---
'title': 'Tracing a pulse between edges'
'part': true
'code': 'DLD-13.4'
'course': 'Digital Logic Design'
'lecture': 13
'lecture_title': 'Storing a bit'
'idea': 'A data pulse entirely between sampling edges leaves the flip-flop’s stored bit unchanged when timing requirements are met.'
'youtube': ''
'prev': 'DLD-13.3'
'next': 'DLD-14.1'
'lab':
- 'type': 'guess'
  'prompt': |
    A paper sensor normally reads zero. A slip drives it high from 13 to 21 ns. A recorder starts at
    zero and its only rising sampling edges are at 10 and 24 ns, with setup and hold met. Predict
    the trace on the recorder's output pin.
  'options':
  - |
    It goes high when the paper arrives and low when it leaves.
  - |
    It stays low throughout.
  - |
    It goes high after the 24 ns edge to report that paper passed during the cycle.
  'reveal': |
    The recorder's output stays low throughout. Draw one trace for an empty sensor and keep it low
    across both clock marks. Now draw a second trace which rises at 13 ns and falls at 21 ns. At the
    first sampling edge the slip has yet to arrive. At the second it has already left. Put a dot on
    each trace at each sampling time and all four dots sit at zero.

    A probe on the sensor at 17 ns could distinguish the two histories, because the slip would still
    be there. A probe on the settled output at that time sees the reading from 10 ns in either case.
    Interpreting the second zero as proof that the sensor was clear for the entire cycle assumes the
    recorder remembers every excursion on its input. This device saves the level present at its
    active edge, which lets a pulse between edges pass unseen.
- 'type': 'grid'
  'prompt': |
    A cover sensor is normally high. It is sampled high at 10 ns and $Q$ has settled by 11 ns. The
    sensor goes low from 12 to 17 ns. The next sampling edge is at 20 ns and timing is met. Put one
    probe on $D$ and another on $Q$. Fill both readings at each time.
  'head':
  - 'Time (ns)'
  - 'Sensor D'
  - 'Stored Q'
  'rows':
  - - '11'
    - '?'
    - '?'
  - - '15'
    - '?'
    - '?'
  - - '18'
    - '?'
    - '?'
  'values': '01'
  'answer': '110111'
  'explain': |
    At the time of the reading, the flip-flop has completed the capture made at ten nanoseconds. The
    data pin was high at that edge, so the stored bit is one. The low interval starts two
    nanoseconds after the edge. At fifteen nanoseconds the sensor is in the middle of that interval,
    but there has been no further sampling edge. The output still presents the one already stored.

    Trace forward to check whether the dip ever reaches storage. It ends at seventeen, leaving the
    sensor high again when the clock samples at twenty. Both bounding edges therefore see the same
    high level. Answering zero would correctly describe a probe on the sensor wire at fifteen
    nanoseconds. The question puts the probe on the output pin, where a temporary low between these
    edges leaves the stored high level undisturbed. The paired probe readings are therefore `11`,
    `01` and `11`.
- 'type': 'grid'
  'prompt': |
    A bicycle sensor is low except for high pulses from 2 to 7 ns, 13 to 23 ns, and 32 to 38 ns.
    Each row is a rising sampling edge and all samples meet setup and hold. Fill the sample column,
    then use it to count how many of the three pulses went unseen.
  'head':
  - 'Rising edge (ns)'
  - 'Captured bit'
  'rows':
  - - '0'
    - '?'
  - - '10'
    - '?'
  - - '20'
    - '?'
  - - '30'
    - '?'
  - - '40'
    - '?'
  'values': '01'
  'answer': '00100'
  'explain': |
    Draw a vertical mark at each rising edge and shade the three intervals during which the sensor
    is high. For a pulse to leave a high sample, at least one mark must fall inside its shaded
    interval. The first pulse begins after the 0 ns edge and ends before the 10 ns edge. The data
    has returned to zero by the time the flip-flop samples again.

    The second pulse begins at 13 ns and ends at 23 ns. The mark at 20 ns falls inside it, so the
    flip-flop captures a one. The third pulse fits entirely between the 30 ns and 40 ns marks. Just
    like the first pulse, it has already ended when the next mark arrives. Reading the sensor at the
    five marks gives zero, zero, one, zero, zero. One of the three pulses is captured, leaving
    **two** that go unseen.

    An answer of zero missed pulses assumes that raising the data input automatically sets the
    stored output. A rising-edge flip-flop can have a high level at its data pin for several
    nanoseconds while continuing to store the zero it sampled earlier. Hardware tests for pulse
    inputs often vary the pulse position relative to the sampling clock to reveal exactly this kind
    of missed event.
- 'type': 'input'
  'prompt': |
    A tester produces a high pulse from $15$ to $19\,\text{ns}$. It can delay both ends together by
    exactly $0,2,4$ or $6\,\text{ns}$. Which smallest available delay puts the data high at the
    $24\,\text{ns}$ rising edge? Setup and hold are each $0.5\,\text{ns}$. Enter the delay in whole
    nanoseconds.
  'answer': '6'
  'accept':
    'num': 6
  'explain': |
    Sliding a pulse moves its start and end by the same amount. With no delay it has ended by
    nineteen nanoseconds. With two nanoseconds of delay it ends at twenty-one. With four it ends at
    twenty-three, still before the edge at twenty-four. With six nanoseconds of delay the pulse
    starts at twenty-one and ends at twenty-five. The rising edge falls inside that interval. Data
    has been high for three nanoseconds before the edge and stays high for one afterward, enough on
    both sides.

    To check the choice from the other direction, the pulse must end at least half a nanosecond
    after twenty-four. Its original end at nineteen therefore has to move by at least five and a
    half nanoseconds. Six is the first available setting that can do that. Choosing four because the
    pulse is four nanoseconds wide confuses its width with how far its position must move.
- 'type': 'choice'
  'prompt': |
    A recorder samples zero, one, zero at 10, 20 and 30 ns. Data must be steady for 0.5 ns on each
    side of each edge. A technician says this proves the input was high for at least 10 ns. Select a
    single high pulse that disproves the claim while respecting all three captures. Assume the input
    is low outside the chosen pulse.
  'options':
  - |
    High from 15 to 25 ns
  - |
    High from 19 to 21 ns
  - |
    High from 19.75 to 21 ns
  'correct': 1
  'explain': |
    A pulse from 19 to 21 ns gives the recorder the three reported bits. At 10 ns the line is still
    low. At 20 ns it has already been high for one nanosecond and will stay high for one more. That
    covers the half nanosecond required on each side. By 30 ns it has been low for nine nanoseconds.
    Its entire high interval lasted two nanoseconds, so the claim about a minimum of ten fails.

    The pulse from 15 to 25 ns also gives the three samples, but its width is exactly ten
    nanoseconds. It cannot serve as a counterexample. The pulse beginning at 19.75 ns is shorter and
    covers the middle edge, but it leaves only a quarter nanosecond for setup. The stored output can
    show one from one capture to the next even when the input was high for only a fraction of that
    time.
- 'type': 'input'
  'prompt': |
    A pulse generator can start a high pulse on any whole-nanosecond tick. Its pulse lasts exactly
    $4\,\text{ns}$. The pulse must begin strictly after the rising edge at $40\,\text{ns}$ and end
    strictly before the next one at $54\,\text{ns}$. A gap of $1\,\text{ns}$ suffices for timing at
    either edge. How many distinct start ticks hide the whole pulse between these edges? Enter a
    decimal count.
  'answer': '9'
  'accept':
    'num': 9
  'explain': |
    Find the first and last legal starts before counting. The first whole tick strictly after forty
    is forty-one. Starting there makes the pulse end at forty-five, safely inside the gap. At the
    other end, the last legal finish is fifty-three, one nanosecond before the next sample. Subtract
    the four-nanosecond pulse width from that finish to get a latest start of forty-nine. All
    integer starts from forty-one through forty-nine fit because shifting any of them by one tick
    shifts the finish by exactly one tick as well.

    The inclusive count is $49-41+1=9$. You can check by listing the possible finishes instead. They
    run from forty-five through fifty-three, again giving nine choices. A tenth start at fifty would
    put the return to low exactly at fifty-four. That would violate the stated separation from the
    sampling edge, so it cannot count as a pulse safely hidden between samples.
- 'type': 'explain'
  'prompt': |
    A bicycle technician sees only zeros on a flip-flop's output and concludes the wheel sensor
    never pulsed. Give two possible sensor histories for rising edges at 0 and 10 ns. Point to one
    time a second probe could tell the histories apart. Allow 1 ns of setup and hold at each edge.
  'rubric':
  - |
    I gave one sensor trace that stays low and one with explicit pulse start and end times.
  - |
    I checked the sensor level and the required quiet time on both sides of each edge.
  - |
    I placed a data probe inside the pulse and explained why the stored readings are identical.
---

Could a probe on the data pin show a clear pulse while a probe on the stored bit shows a perfectly flat line? Look at where the clock samples. An edge is guaranteed to capture the pulse’s active level when the data has that level at the edge and meets the timing requirements there. A pulse can occupy much of a clock cycle and still fit between two such edges.

A **pulse** is a temporary change of level followed by a return to the original level. Its **width** is the time between those two transitions. A **sampling edge** is the clock transition at which the flip-flop reads the data. To trace a pulse, mark the sampling edges first, then put the whole pulse on the same time axis.

Suppose a paper sensor normally drives zero. A slip of paper drives it high from $13$ to $21\,\text{ns}$. The flip-flop samples on rising edges at $10$ and $24\,\text{ns}$, with setup and hold met.

| Time (ns) | What happens | Sensor $D$ | Settled $Q$ |
| --- | --- | --- | --- |
| 10 | Clock rises | 0 | 0 |
| 13 | Paper enters | 1 | 0 |
| 21 | Paper leaves | 0 | 0 |
| 24 | Clock rises | 0 | 0 |

The first edge stores zero. While the paper passes, the sensor remains high for eight nanoseconds. By the next edge that same wire again reads zero. Both edges store exactly what is on the wire at their own sampling times.

Concluding from the flat output that no paper passed would give the wrong account of this trace. Try erasing the pulse from the sensor line. Every sampled value stays the same, so the stored bit alone cannot distinguish the two input histories.

### Remember

- Draw both ends of the pulse against the active clock edges.
- A pulse wholly between sampling edges can pass unseen.
- A stored bit describes a sample taken at a particular instant.
