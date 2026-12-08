---
'title': 'Bounding the earliest output change'
'part': true
'code': 'DLD-11.2'
'course': 'Digital Logic Design'
'lecture': 11
'lecture_title': 'Combinational timing'
'idea': 'Contamination delay specifies how long the old output is guaranteed to hold after an input changes.'
'youtube': ''
'prev': 'DLD-11.1'
'next': 'DLD-11.3'
'lab':
- 'type': 'guess'
  'prompt': |
    A buffer has been driving a zero. At 10 ns you raise its input. Its label gives a 3 ns contamination
    delay and an 8 ns maximum settling time. If you probe at 12 ns and again at 15 ns, what can you promise
    about the old zero?
  'options':
  - |
    It is guaranteed at 12 ns. At 15 ns the wire may already have left zero.
  - |
    It is guaranteed at both times because the settling deadline is 18 ns.
  - |
    It has gone by 12 ns because a buffer copies its input.
  'reveal': |
    Place the input edge at 10 ns and leave the output pencil at its old level. The three-nanosecond
    contamination delay is the minimum time before the output can begin to respond. At 12 ns only two
    nanoseconds have passed, so the old zero is still safe to read. At 13 ns a response may begin. A reading
    at 15 ns falls beyond that boundary.

    Imagine two buffers with these same labels. One draws a clean rising edge at 14 ns and the other at 16
    ns. At 15 ns the first would read high and the second would still read low. Both have held the old zero
    long enough, and both reach high by the 18 ns settling deadline. Extending the promise of a zero all the
    way to 18 ns mixes up the earliest permitted movement with the latest permitted finish.
- 'type': 'grid'
  'prompt': |
    A wire starts low. At time zero an input changes and calls for a high. The driver's contamination delay
    is 4 ns. Mark **1** where the old low is guaranteed and **0** where it could already be changing. Decide
    whether you would trust a low at 6 ns.
  'head':
  - 'Time after change (ns)'
  - 'Old low guaranteed?'
  'rows':
  - - '3'
    - '?'
  - - '4'
    - '?'
  - - '6'
    - '?'
  'values': '01'
  'answer': '100'
  'explain': |
    Set the input change at time zero. The driver guarantees the old low level for the first four
    nanoseconds. At the four-nanosecond mark the wire may begin to rise. The marks at four and six both get
    zeros. Only the three-nanosecond mark gets a one. It would be possible to find the wire low then, but
    the student needs a guarantee that holds for every allowed response.

    Try drawing a wire that starts to rise at five nanoseconds and has already reached high by six. That
    trace respects the four-nanosecond lower bound and defeats the claim. Answering yes often comes from
    assuming that a delay specification keeps the old value valid until you actually see the new one. Here
    you have no observation of the wire at six nanoseconds, only a bound on the earliest movement.
- 'type': 'input'
  'prompt': |
    On three trials, the output first moves 9 ns, 4 ns, and 7 ns after an input change. What is the largest
    whole-number contamination delay, in nanoseconds, consistent with all three observations?
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    Interpret a proposed value as a promise about every trial. If the manufacturer claimed seven
    nanoseconds, the old output would have to last at least that long each time. The second trial already
    shows it beginning to move after four. Any claim above four would conflict with that trace. A
    four-nanosecond claim fits the second trial exactly and also fits the trials lasting seven and nine.

    You can put the three first-movement marks on a common time axis, with every input change at zero. The
    longest interval before any of the marks ends at the earliest mark, four nanoseconds. Choosing nine
    would use the longest time someone saw the old value last. A new trial could reveal an earlier movement
    still. These measurements limit what the manufacturer can claim from the three traces without
    establishing a guarantee for all operating conditions.
- 'type': 'grid'
  'prompt': |
    A cooler's trip signal rises at 15 ns. It goes through an inverter and then an AND whose other input
    stays high. Both gate outputs start high. Their contamination delays are 2 ns and 3 ns, respectively.
    Mark **1** while each gate's old high is guaranteed and **0** once it could begin to fall.
  'head':
  - 'Time (ns)'
  - 'Inverter high guaranteed?'
  - 'Light high guaranteed?'
  'rows':
  - - '16'
    - '?'
    - '?'
  - - '17'
    - '?'
    - '?'
  - - '19'
    - '?'
    - '?'
  - - '20'
    - '?'
    - '?'
  'values': '01'
  'answer': '11010100'
  'explain': |
    Before the trip signal rises, its value is zero. The inverter therefore supplies a one to the AND gate.
    With the other AND input also high, the running light receives a one. The question asks how long that
    old level is protected once the trip signal changes.

    Follow the change along the wire. The inverter's contamination delay guarantees its old output for the
    first two nanoseconds, so the earliest its output could begin falling is $15+2=17$ ns. This is also the
    earliest a changing input could reach the AND gate. Count another three nanoseconds from that instant to
    get $17+3=20$ ns. Working backward gives the same result. For the light signal to begin falling at 19
    ns, the AND gate would need to see an input change by 16 ns, while the inverter is still guaranteed to
    supply its old value.

    A tempting answer is 18 ns, obtained by adding the final gate's three nanoseconds directly to the trip
    time. That skips the inverter on the only route to the light. The actual fall can occur later than 20 ns
    because contamination delays give lower bounds. Only the first row still guarantees both highs. The AND
    protects the light through the next two probe times even though the inverter could already be moving.
- 'type': 'grid'
  'prompt': |
    Two inputs can independently raise an initially low OR output. The contamination bounds all the way to
    the output are 9 ns from L and 2 ns from R. L rises at 3 ns and R at 8 ns. Fill the probe log with **1**
    where the old low is guaranteed and **0** where it could already be changing.
  'head':
  - 'Probe time (ns)'
  - 'Old low guaranteed?'
  'rows':
  - - '6'
    - '?'
  - - '8'
    - '?'
  - - '10'
    - '?'
  - - '12'
    - '?'
  'values': '01'
  'answer': '1100'
  'explain': |
    Mark the earliest possible effect of each rise at the output. The rise on $L$ can arrive at $3+9=12$ ns.
    The one on $R$ can arrive at $8+2=10$ ns. Either rise can make the OR high, so the first opportunity for
    the output to leave low is at 10 ns. The readings at 6 and 8 ns both come before that boundary and both
    earn a one.

    At 10 ns the faster route is allowed to start changing the output. At 12 ns both routes have had enough
    time to do so. The guarantee has expired at both marks, giving the last two zeros of `1100`. A result of
    `1110` would extend the guarantee through the boundary itself. Each answer bit records what the bounds
    promise. The actual output could still read low later if the responses took longer.
- 'type': 'input'
  'prompt': |
    X rises at 30 ns after a long steady low. One route to an OR pin is an AND of X with a permanent zero.
    The other route is a buffer that copies X. The contamination delays are 1 ns for the AND, 5 ns for the
    buffer and 2 ns for the OR. In the logic-gate delay model, at what earliest time in nanoseconds could
    the OR output begin to rise?
  'answer': '37'
  'accept':
    'num': 37
  'explain': |
    Work out which OR pin can actually deliver a rising edge. The AND has a permanent zero on one input. For
    either value of $X$, its product is zero, so that pin of the OR stays low. The buffer on the other route
    starts low and can begin to rise once five nanoseconds have elapsed. That places the first possible
    movement at the active OR pin at 35 ns.

    The OR then keeps its own old value for at least two more nanoseconds. Its earliest possible rise is at
    $35+2=37$ ns. For a rise at 33 ns, as the shorter route might suggest, an OR input would need to start
    changing by 31 ns. The buffer is still holding zero then and the AND is held low throughout the test. A
    short route only affects this calculation if it can carry the change.
- 'type': 'explain'
  'prompt': |
    A technician circles the shortest delay printed on a board and declares the old output invalid from that
    time. Explain how you would place the first possible output edge. Use the two routes from X and tell the
    technician what a probe could still read at that boundary.
  'rubric':
  - |
    I established the old output level before X moved.
  - |
    I identified which route could carry the edge and included every gate on that route.
  - |
    I gave the earliest possible departure and explained why a later low reading can fit the bounds.
---

When you change a switch, how much longer can you rely on the output value that was there a moment ago? Start with a circuit whose inputs and output have been steady. A change takes time to travel from the switch to the output pin. During the first part of that journey, the old reading is still good.

**Contamination delay** is a lower bound on the time from an input change until the output can begin to change. The **old value** is the settled output level immediately before the input moves. Mark the input change on the time axis and add the contamination delay. The old value is guaranteed up to that boundary. Right at the boundary, the output is free to begin moving.

Take a buffer, a gate that copies its input. Its contamination delay is $3\,\text{ns}$ and its propagation delay is $8\,\text{ns}$. Both pins start low. The input rises at $10\,\text{ns}$ and stays high. Read three points on the output trace.

| Time | What you can say about the output |
| --- | --- |
| $12\,\text{ns}$ | Still low. Only two nanoseconds have elapsed. |
| $15\,\text{ns}$ | The old level could have changed by now. |
| $18\,\text{ns}$ | Settled high. The full propagation allowance has elapsed. |

Drawing the output rise exactly at $13\,\text{ns}$ gives one possible trace. Treating that drawing as the only possible trace leads to a wrong prediction at $15\,\text{ns}$. A buffer that begins to rise at $16\,\text{ns}$ and settles by $18\,\text{ns}$ also meets both limits. If an input changes on a gate whose other input already fixes the answer, the output can even keep its old value throughout.

### Remember

- Establish the settled output before the input moves.
- Add the contamination delay to locate the first possible departure from that level.
- Use the propagation delay to locate the deadline for the final value.
