---
'title': 'Missing a short pulse'
'part': true
'code': 'DLD-19.4'
'course': 'Digital Logic Design'
'lecture': 19
'lecture_title': 'Asynchronous inputs'
'idea': 'An asynchronous pulse that begins and ends between receiving clock edges can pass unseen by a two-flop synchronizer.'
'youtube': ''
'prev': 'DLD-19.3'
'next': 'DLD-20.1'
'lab':
- 'type': 'guess'
  'prompt': |
    Slide a 5 ns sensor pulse along a scope trace. The receiving clock rises at 0, 12 and 24 ns. In
    one trial the pulse runs from 3 to 8 ns. In another it runs from 10 to 15 ns. Both synchronizer
    stages start low, and setup and hold each take 1 ns at the sensor. Which trial will ever light
    the second-stage lamp?
  'options':
  - |
    Both trials, since each pulse lasts five nanoseconds.
  - |
    Only the trial with the pulse from 10 to 15 ns.
  - |
    Neither trial, since each pulse is shorter than a clock period.
  'reveal': |
    Put a finger on the edge at 12 ns. In the first trial the sensor has already been low again for
    four nanoseconds. It was also low at the preceding edge. The first flip-flop stores zero at
    both edges, and the second flip-flop keeps receiving zero. In the other trial the sensor is
    high for two nanoseconds before the 12 ns edge and three after it. Those margins meet both
    requirements. The first stage captures one, and the second stage receives it at 24 ns, well
    after the sensor itself has fallen.

    You can keep the two pulses exactly the same width and get different results because their
    positions relative to the sampling edge differ. Rejecting both trials on width alone misses the
    edge inside the second pulse. Counting both gives the first stage credit for watching its input
    continuously while it waits for the clock.
- 'type': 'choice'
  'prompt': |
    A scope on the two stage outputs reads low throughout a test. Rising edges occur at 0, 12 and
    24 ns. Both stages start low, and the first stage needs 1 ns each for setup and hold. Could a
    normally low source have gone high from 3 to 9 ns?
  'options':
  - |
    Yes. All the stored samples would still be low.
  - |
    No. At least one stage would hold a one for the scope to see.
  'correct': 0
  'explain': |
    Mark the proposed rise at 3 ns and fall at 9 ns on the source trace. At the edge at 0 ns the
    source is still low. At 12 ns it has already been low again for three nanoseconds, and it stays
    low at the edge at 24 ns. Both changes are far enough from the sampling edges for the stated
    timing requirements. The first stage therefore samples the same level it would see with a
    completely quiet source.

    Follow those zeros into the second stage one edge later. With both stages initially low, the
    observed trace is consistent with the pulse, so the answer is **yes**. A no answer treats the
    stored levels as a continuous recording of the wire. A probe on the wire could show the pulse,
    while probes on the two stored outputs show only the levels that reached sampling edges.
- 'type': 'grid'
  'prompt': |
    An optical sensor is high only from 2 to 8 ns and from 18 to 23 ns. A samples the sensor and B
    samples A on the same rising edges. Both start low. Allow 1 ns each for sensor setup and hold,
    and draw the ideal trace with zero clock-to-output delay. Fill both outputs after each edge to
    locate B’s first rise.
  'head':
  - 'Edge (ns)'
  - 'A after'
  - 'B after'
  'rows':
  - - '0'
    - '0'
    - '0'
  - - '10'
    - '?'
    - '?'
  - - '20'
    - '?'
    - '?'
  - - '30'
    - '?'
    - '?'
  'values': '01'
  'answer': '001001'
  'explain': |
    Mark the receiving edges at 0, 10, 20 and 30 ns. The first sensor pulse starts after the edge
    at 0 and ends before the one at 10. The input is low for both samples, so the first stage has
    no record of that pulse to send on. The second pulse spans the edge at 20 ns. It starts 2 ns
    before that edge and lasts 3 ns beyond it, satisfying the stated setup and hold times.

    At 20 ns the first stage captures a one. The second stage samples the old first-stage value,
    which is still zero just before the edge. Between 20 and 30 ns the first stage holds its
    captured one, even as the sensor falls at 23 ns. At **30 ns** the second stage captures that
    stored one and goes high. On the same edge the first stage samples the sensor low again.

    Answering 20 ns correctly identifies the first edge that sees a high sensor input, but places
    the high at the second stage one edge too soon. Comparing the two pulses shows why their
    alignment matters. Even the shorter second pulse was sampled because an edge fell inside it. An
    optical parts counter can miss a passing object entirely if its sensor pulse fits between
    receiving edges.
- 'type': 'input'
  'prompt': |
    A sensor is high only from 29 to 35 ns. Rising edges of its two-flop synchronizer are 16 ns
    apart starting at 0 ns. Both stages start low. Assume clean samples and zero clock-to-output
    delay for drawing the waveform. For how long is the second-stage output continuously high?
    Enter a whole number of nanoseconds.
  'answer': '16'
  'accept':
    'num': 16
  'explain': |
    Put marks at 16, 32, 48 and 64 ns. Only the mark at 32 ns falls inside the high pulse. On that
    edge the first stage captures one. It keeps that one until 48 ns, even though the source has
    already fallen at 35 ns. At 48 ns the second stage captures the stored one while the first
    stage returns to zero. At 64 ns the second stage receives that zero and its high interval ends.

    Subtracting the two second-stage transition times gives $64-48=16$ ns. You can check this by
    counting high samples at the source. There is exactly one, which occupies exactly one clock
    interval on each stored output as it moves through the stages. An answer of six nanoseconds
    measures the source pulse. The receiving register can change its stored value only on a
    sampling edge, so it cannot reproduce those two source transition times.
- 'type': 'grid'
  'prompt': |
    A sensor is high from 7 to 13 ns and from 17 to 23 ns, and low otherwise. Both stages start low
    and meet timing. Fill the settled second-stage output after every listed rising edge. Each
    uninterrupted run of ones is one high interval.
  'head':
  - 'Edge (ns)'
  - 'Second stage'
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
  'answer': '00110'
  'explain': |
    Look for a receiving edge in the low gap between 13 and 17 ns. The surrounding edges are at 10
    and 20 ns, so the first stage never samples that gap. Those two edges both capture a high. At
    30 ns the first stage finally samples low again. Its stored output has gone high once and
    stayed high across the boundary between the two sensor pulses.

    Move the stored readings along by one edge to get the second-stage trace. After the five listed
    edges its values are `00110`. The two ones touch, giving **1** continuous high interval. An
    answer of two counts physical pulses on the sensor, or counts high readings without checking
    what came between them. The synchronizer has captured a high from each pulse. What it has
    missed in this case is the short low level that makes them separate events.
- 'type': 'input'
  'prompt': |
    A receiving clock runs continuously with a 14 ns period. Its first synchronizer stage needs 2
    ns of high setup and 3 ns of high hold to sample a pulse reliably. Exact equality meets either
    minimum. What minimum pulse width guarantees that at least one edge satisfies both requirements
    for every possible pulse placement? Enter a whole number of nanoseconds.
  'answer': '19'
  'accept':
    'num': 19
  'explain': |
    Slide a possible sampling edge along the high interval. At the beginning, exclude the first two
    nanoseconds so the input has time for setup. At the end, reserve the last three nanoseconds for
    hold. For a pulse of width $W$, the earliest and latest usable edge positions are then $W-2-3$
    nanoseconds apart. Both endpoints count because the device accepts exact equality.

    Consecutive clock edges are fourteen nanoseconds apart. Any closed interval that wide contains
    an edge. A shorter usable interval could sit completely between two edges. The minimum pulse
    width is therefore $14+2+3=19$ ns. To see where an answer of fourteen fails, start a
    fourteen-nanosecond pulse one nanosecond before an edge. That edge has too little setup, and by
    the next edge the pulse has ended. Length alone guarantees a clean sample only when the usable
    part covers an entire clock period.
- 'type': 'explain'
  'prompt': |
    A scope on a parts counter shows two sensor pulses, but the controller records one high
    interval. Explain to the technician how that can happen. Give edge and pulse times they could
    mark on the scope to test your explanation.
  'rubric':
  - |
    I placed the rising edges relative to both pulses and the low gap.
  - |
    I checked setup and hold for the sensor samples I relied on.
  - |
    I traced a captured level from the first stage to the second one edge later.
  - |
    I identified the unobserved high or low interval that accounts for the controller’s reading.
---

Can a sensor pulse be clean on an oscilloscope and still leave no trace in a controller? A two-flop synchronizer samples a level at particular instants. If the input rises and falls while the first flip-flop is waiting for its next edge, the flip-flop can see a zero at both ends of the wait. The second stage then has no stored one to pass along.

**Pulse width** is the elapsed time from the leading edge of a pulse to its trailing edge. **Phase** here means where that pulse falls relative to the receiving clock edges. A **sampling edge** is the instant when the first flip-flop reads the sensor. To predict reliable capture of a high level, look for an edge with enough high time on both sides to meet setup and hold.

Try two placements of the same five-nanosecond pulse. Both stages start low, the receiving edges are at 0, 12 and 24 ns, and setup and hold at the first stage are each 1 ns. Assume the path between stages meets timing.

| Sensor high interval | Sensor at 12 ns | First stage after 12 ns | Second stage after 24 ns |
| --- | --- | --- | --- |
| 3 to 8 ns | 0 | 0 | 0 |
| 10 to 15 ns | 1 | 1 | 1 |

In the second trial the pulse is already over when the second stage finally shows one. The first stage holds the sample for it. In the first trial the pulse fits entirely in the gap. Treating the second flip-flop as a second observer of the sensor leads to a false prediction here. Both stages sample on the same edges, and only the first is wired to the sensor.

### Remember

- Mark the receiving edges on the sensor waveform.
- Check for a full setup and hold interval inside the high pulse.
- A pulse missed by the first stage leaves no event for the second stage to recover.
