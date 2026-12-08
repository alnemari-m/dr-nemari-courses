---
'title': 'Meeting the hold requirement'
'part': true
'code': 'DLD-14.3'
'course': 'Digital Logic Design'
'lecture': 14
'lecture_title': 'Synchronous timing'
'idea': 'The receiving flip-flop needs its data input stable for the hold interval after the sampling edge.'
'youtube': ''
'prev': 'DLD-14.2'
'next': 'DLD-14.4'
'lab':
- 'type': 'guess'
  'prompt': |
    A switch is sampled at 18 ns. The receiver needs its data to stay steady for 3 ns afterward, and
    setup is met. The switch moves at its connector at 19 ns. A gate delays that change until 22 ns
    at the receiver's data pin. What would you record for this hold check?
  'options':
  - |
    Pass, with 1 ns to spare at the data pin.
  - |
    Fail, because the switch moved after only 1 ns.
  - |
    Exactly on the limit, because the connector-to-pin delay is 3 ns.
  'reveal': |
    The trace passes with one nanosecond to spare. Place a cursor on the receiving clock edge at 18
    ns and a second cursor on the first change at the receiving data pin at 22 ns. The gap is four
    nanoseconds. The old switch level is still present at the pin throughout the three nanoseconds
    the receiver needs. It even stays there for one additional nanosecond before the new level
    arrives.

    To check that result, put the earliest allowed data change on the trace at 21 ns. At that
    instant the change from the connector is still traveling through the gate. Looking only at the
    connector suggests a failure because the switch moved just one nanosecond after sampling.
    Counting just the three nanoseconds spent in the gate also misses part of the interval. The pin
    held its old value both before the switch moved and while the change was traveling.
- 'type': 'grid'
  'prompt': |
    A receiver samples on the falling edge at 27 ns and requires 4 ns of hold. The old data met
    setup. Try moving the first subsequent change at the data pin to each tick below. Set 1 if that
    tick is allowed and 0 if it breaks hold.
  'head':
  - 'First change at D (ns)'
  - 'Allowed?'
  'rows':
  - - '29'
    - '?'
  - - '30'
    - '?'
  - - '31'
    - '?'
  - - '32'
    - '?'
  'values': '01'
  'answer': '0011'
  'explain': |
    Use the falling transition at twenty-seven as the reference because that is the edge on which
    this part takes its sample. Keep the sampled bit in place as the time moves forward from that
    edge. Four nanoseconds later the full hold interval has elapsed. The first permitted change at
    the pin is therefore at thirty-one nanoseconds. Counting back from that change gives four
    nanoseconds of uninterrupted old data after sampling.

    Trying a change at thirty illustrates why the boundary matters. The receiver would get only
    three nanoseconds of hold even if the bit had been steady for the entire morning before the
    edge. A time of twenty-three would come from moving four nanoseconds to the left. That side is
    relevant when checking setup. The downward direction of this clock transition changes which edge
    is active, while elapsed hold time still runs forward.
- 'type': 'input'
  'prompt': |
    A conveyor controller samples a sensor bit at a clock edge at $40\,\text{ns}$, with setup
    already met. The flip-flop requires $5\,\text{ns}$ of hold time, but the sensor bit is due to
    change next at $43\,\text{ns}$. If you can move that next change later in whole nanoseconds,
    what is the smallest delay you must add to meet hold?
  'answer': '2'
  'accept':
    'num': 2
  'explain': |
    Put the sampling edge at 40 ns on the trace and mark off five nanoseconds to its right. The
    receiver needs the value it sampled to stay at its data pin through that interval. The first
    acceptable time for the next change is $40+5=45$ ns. The proposed change at 43 ns already
    provides three nanoseconds of stable data after the edge, leaving two nanoseconds to make up.

    Slide that next change forward one nanosecond at a time. At 44 ns the stable interval after the
    edge would be four nanoseconds, which is still short of the requirement. At 45 ns it would be
    five nanoseconds, exactly enough. The smallest added delay is thus $45-43=2$ ns. The length of
    time the sensor was steady before 40 ns counts toward setup. The receiver's hold interval starts
    at the sampling edge even if the data had been steady for a long time beforehand.

    An answer of five nanoseconds adds the entire hold requirement to the proposed transition,
    overlooking the three nanoseconds already available. In hardware, a signal that takes a very
    short route to a receiving flip-flop can arrive too soon after the edge, which is why designers
    also check the earliest possible data change.
- 'type': 'grid'
  'prompt': |
    Data is high and meets setup at the 80 ns edge. It falls at 82 ns, returns high at 83 ns and
    stays there. Test this same trace against each candidate hold requirement. A change exactly when
    the required interval has elapsed is allowed. Mark 1 for a pass and 0 for a failure.
  'head':
  - 'Required hold (ns)'
  - 'Meets hold?'
  'rows':
  - - '1'
    - '?'
  - - '2'
    - '?'
  - - '3'
    - '?'
  - - '4'
    - '?'
  'values': '01'
  'answer': '1100'
  'explain': |
    Start with the first change at the receiving pin after the clock edge. The sampled bit stays
    high from 80 to 82 ns, which gives two uninterrupted nanoseconds. That covers a one-nanosecond
    requirement with room to spare and exactly meets a two-nanosecond requirement. The first fall
    arrives too early for either three or four. From top to bottom the marks are therefore one, one,
    zero and zero.

    For the four-nanosecond check, put a probe halfway between 82 and 83 ns. The required interval
    still has time to run, yet the probe is low. The high readings at 80 and 84 ns can make this
    trace look like a pass if you compare just the two ends. Returning high at 83 cannot restore
    time that was interrupted by the pulse. A scope can still show the intended stored bit on a
    particular run even when the input trace breaks the hold specification.
- 'type': 'choice'
  'prompt': |
    One wire has been steady since 20 ns. A samples it at 30 ns and needs 2 ns of hold. B samples it
    at 31 ns and needs 4 ns of hold. A change reaches both pins together. Choose the earliest tick
    when you can switch the wire after both captures.
  'options':
  - |
    32 ns
  - |
    34 ns
  - |
    35 ns
  - |
    37 ns
  'correct': 2
  'explain': |
    Draw one hold interval for each receiving pin. A measures from its own edge at thirty and needs
    two nanoseconds, so A's hold interval ends at thirty-two. B starts its measurement a nanosecond
    later, at thirty-one. Its four-nanosecond interval ends at thirty-five. Since a movement of this
    wire appears at both pins, it must wait until both intervals have elapsed. The first usable time
    is thirty-five nanoseconds.

    Test that time directly. A has then had five nanoseconds of steady data after its edge and B has
    had exactly four. Moving the wire at thirty-four would still suit A but would leave B with only
    three nanoseconds. Adding both hold times to the later edge would give thirty-seven. That
    calculation spends the intervals one after the other even though the two receivers are holding
    the same bit and their required quiet times overlap.
- 'type': 'input'
  'prompt': |
    Both logic paths have settled and $D$ meets setup at the $70\,\text{ns}$ sampling edge. The
    source can start changing at that same instant. Its change can reach $D$ along either of two
    paths. The gates in series on path A have contamination delays of $2$ and $3\,\text{ns}$. On
    path B they have $1$ and $2\,\text{ns}$. With either path possible and only these bounds, what
    is the largest guaranteed hold interval at $D$? Enter whole nanoseconds.
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    A contamination delay tells you how long a gate is guaranteed to preserve its old output when an
    input changes. Follow the earliest disturbance along path A. It can reach the second gate no
    sooner than seventy-two nanoseconds and reach the receiver no sooner than seventy-five. On path
    B the corresponding times are seventy-one and seventy-three. The old data at the receiver is
    protected until at least seventy-three even if the change takes the faster route.

    Measure from the sampling edge at seventy to that earliest possible arrival. This gives three
    nanoseconds of guaranteed hold. To test a larger claim, give B gates that change their outputs
    at the earliest permitted times. This obeys both specifications yet allows $D$ to move before a
    four-nanosecond hold interval ends. Choosing five credits the slower path's protection to every
    possible change. The receiver must also tolerate a change arriving on B.
- 'type': 'explain'
  'prompt': |
    A teammate signs off a 4 ns hold requirement because the wire reads high at the edge and again 4
    ns later. Describe a trace that would pass those two spot checks and still break hold. Tell them
    which two events to measure instead.
  'rubric':
  - |
    I specified a sampling time and placed both ends of a low pulse inside the required hold
    interval.
  - |
    I timed the gap from the receiver's active edge to the first transition at its data pin.
  - |
    I explained why the matching end readings and any quiet time before the edge cannot repair the
    interrupted hold interval.
---

Once the sampling edge reaches a flip-flop, how soon can the source put the next bit on its data pin? Keep the bit being sampled in place for the short interval the receiver still needs after the edge. A new bit that arrives too soon can interfere with the capture already in progress.

**Hold time** is the minimum time for which the receiver's data input must stay stable after its active clock edge. The **earliest allowed change** at that pin is the edge time plus the hold requirement. Draw this limit on the right of the edge. To check the trace, follow the sampled level to the first data transition that comes after the edge and measure the gap.

Take a flip-flop that samples a high switch reading at $18\,\text{ns}$ and needs $3\,\text{ns}$ of hold. Setup is already satisfied. The switch starts moving the signal at its own connector at $19\,\text{ns}$, but a gate between the connector and the receiver keeps the old level at the data pin until $22\,\text{ns}$. Mark the end of the hold interval at $18+3=21\,\text{ns}$. The receiver actually gets four nanoseconds of steady high after the sampling edge, so the trace meets hold.

Checking the time at the connector would make this capture look unsafe. The receiver sees the transition on its own data pin. A different mistake is to allow an early transition there because the switch had been steady for a long time before the edge. That earlier quiet time helps with setup. The receiver needs the entire hold interval on the other side of the edge as well.

### Remember

- Start the hold interval at the receiving clock edge.
- Compare its end with the first subsequent change at the data pin.
- When checking a delay bound, consider how soon new data can arrive.
