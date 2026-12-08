---
'title': 'Why a sampler can become metastable'
'part': true
'code': 'DLD-19.1'
'course': 'Digital Logic Design'
'lecture': 19
'lecture_title': 'Asynchronous inputs'
'idea': 'An asynchronous transition inside a flip-flop’s setup or hold interval can delay resolution to a valid logic level.'
'youtube': ''
'prev': 'DLD-18.4'
'next': 'DLD-19.2'
'lab':
- 'type': 'guess'
  'prompt': |
    A scope shows a switch rising at 49 ns and staying high. A flip-flop samples it at 50 ns. The
    data sheet calls for three steady nanoseconds before the edge and two after. What would you
    predict if you put a second probe on the output?
  'options':
  - |
    A prompt one on every trial, since the switch rose before the edge.
  - |
    A prompt zero on every trial, since the switch rose too late.
  - |
    The output may take extra time to reach a valid zero or one.
  'reveal': |
    Place the scope cursors at 47 and 52 ns. That is the window in which the switch should have
    stayed steady. It rose at 49 ns, leaving just one of the three required nanoseconds before
    sampling. Holding it high past 52 ns supplies all the required hold time. The two missing
    nanoseconds were needed while the flip-flop was preparing to sample.

    Inside the flip-flop, feedback drives the stored voltage toward one of two stable levels. With
    the switch moving this close to the edge, the voltage can hover between them long enough to
    delay a usable reading. A quick one is possible on an individual trial. Predicting a prompt one
    every time treats the vertical clock line on the scope as the entire sampling process.
    Predicting a prompt zero every time would also promise more than the timing diagram can tell
    you.
- 'type': 'grid'
  'prompt': |
    A film scanner samples a sensor at 30 ns. The sensor has been low for 12 ns before the edge and
    rises at 31 ns. The scanner needs 4 ns of setup and 2 ns of hold. Mark each requirement `1` if
    met or `0` if violated.
  'head':
  - 'Requirement'
  - 'Met?'
  'rows':
  - - 'Setup'
    - '?'
  - - 'Hold'
    - '?'
  'values': '01'
  'answer': '10'
  'explain': |
    Put the edge at 30 ns in the middle of your sketch. The scanner needs four steady nanoseconds
    leading up to it. Follow the sensor back from the edge to 26 ns. It is low the entire way,
    since its low interval already extends twelve nanoseconds into the past. That accounts for the
    setup requirement.

    Now follow the low level forward from the edge. The scanner needs it to last until 32 ns. The
    rise at 31 ns gives the device just one of those two nanoseconds, so the violated requirement
    is **hold**. Choosing setup would place the rise on the wrong side of the sampling edge. The
    twelve quiet nanoseconds before sampling cannot supply the missing nanosecond afterward. The
    transition creates a risk of delayed resolution even though the sensor was steady as the edge
    arrived.
- 'type': 'choice'
  'prompt': |
    A switch rises inside the setup interval. A probe takes a single reading one period later and
    shows a valid one. Which settling history does that reading allow?
  'options':
  - |
    Only a one that became valid within the usual clock-to-Q delay.
  - |
    Only a one that became valid after the usual clock-to-Q delay.
  - |
    Either history, provided the one was valid by the probe reading.
  'correct': 2
  'explain': |
    Put a dot at the only time the probe took a reading. Draw one trace that reaches a valid high
    within the usual clock-to-Q delay and stays there. Draw a second that spends extra time
    settling, then reaches high just before the dot. At the dot both traces have exactly the
    voltage range the probe recorded. Either history fits.

    Does the reading prove ordinary settling on this trial? **No.** To measure settling time you
    need to know when the output first entered and stayed in the valid range. The late reading
    gives you only an upper bound on that time for these two histories. Choosing the slow trace
    alone makes a different mistake. A setup violation removes a timing guarantee. A particular
    trial can still produce the expected level promptly, and a delayed trial can reach the very
    same level.
- 'type': 'input'
  'prompt': |
    A receiver samples a ready line at 65 ns and requires 4 ns of setup. The line makes its final
    transition at 63 ns and stays high. With the edge fixed, how much earlier must that transition
    occur to just meet setup? Enter a whole number of nanoseconds.
  'answer': '2'
  'accept':
    'num': 2
  'explain': |
    Start at the edge and move backward by the specified setup time. The latest acceptable
    transition is at $65-4=61$ ns. The line currently makes its transition at 63 ns. Moving that
    change from 63 ns to 61 ns shifts it earlier by **2 ns**. Once it reaches 61 ns, the line
    supplies the full four steady nanoseconds that lead into the sample.

    You can also measure the interval the receiver already gets. From 63 ns to 65 ns there are two
    steady nanoseconds. The receiver needs four altogether, so two are missing. An answer of four
    would move the transition to 59 ns and give the receiver six nanoseconds of setup. That move
    would meet the requirement, but the question asks for the shift that just meets it. Time after
    65 ns contributes to a different requirement.
- 'type': 'grid'
  'prompt': |
    A tank sensor changes only at 8.5, 21.5, 30.5 and 37 ns. The sampler needs 2 ns of setup and 1
    ns of hold. For each rising edge mark a violation with `1` in the column for the affected side.
    Use `0` when that side has enough stable time.
  'head':
  - 'Edge (ns)'
  - 'Setup violation'
  - 'Hold violation'
  'rows':
  - - '10'
    - '?'
    - '?'
  - - '20'
    - '?'
    - '?'
  - - '30'
    - '?'
    - '?'
  - - '40'
    - '?'
    - '?'
  'values': '01'
  'answer': '10000100'
  'explain': |
    Draw a short interval around each rising edge, starting 2 ns before it and ending 1 ns after
    it. At the 10 ns edge the interval runs from 8 to 11 ns. The change at 8.5 ns is inside, with
    only 1.5 ns of setup time available. At the 20 ns edge the interval runs from 18 to 21 ns. The
    change at 21.5 ns comes after that interval has ended.

    For the 30 ns edge the interval is 28 to 31 ns. The change at 30.5 ns is inside because the
    input held steady for only half a nanosecond after the edge. For the 40 ns edge the interval is
    38 to 41 ns, and the sensor had already changed at 37 ns. That leaves **2** edges with a timing
    violation, one involving setup and one involving hold.

    Answering 1 by checking only the time before each edge misses the hold violation. The flip-flop
    needs time on both sides of the edge to settle reliably. A change inside either interval can
    leave its internal voltage temporarily between the levels for zero and one. The listed times
    identify opportunities for metastability, and the actual resolution time can vary. A tank-level
    sensor can switch at any point in the controller's clock cycle as liquid passes its probe.
- 'type': 'input'
  'prompt': |
    Two flip-flops sample the same high flag on one adjustable edge with zero skew. The flag rises
    at 70 ns and falls at 81 ns. The first device needs 4 ns of setup and 1 ns of hold. The second
    needs 1 ns of setup and 3 ns of hold. Meeting a stated minimum exactly counts. How many
    whole-nanosecond edge positions allow both devices to sample high within specification? Enter a
    decimal count.
  'answer': '5'
  'accept':
    'num': 5
  'explain': |
    Find where the first device can put its edge. It needs four nanoseconds of high input after the
    rise before it samples, so its earliest edge is at 74 ns. It needs one high nanosecond left
    before the fall, so its latest is at 80 ns. The second device can sample as early as 71 ns, but
    it must place its edge no later than 78 ns to leave its three nanoseconds of hold.

    The shared choices are 74, 75, 76, 77 and 78 ns. That gives **5** whole-nanosecond positions.
    You can check the endpoints by taking the stricter setup requirement from the first device and
    the stricter hold requirement from the second. An answer of four measures the distance from 74
    to 78. The question counts positions, and both ends of that interval are usable.
- 'type': 'explain'
  'prompt': |
    A colleague says a sensor must have met timing because the stored bit looked right a clock
    later. Explain how you would check that claim using marks on the input and output traces.
  'rubric':
  - |
    I placed the setup and hold limits on opposite sides of a sampling edge.
  - |
    I used a transition time to show which required interval it cuts short.
  - |
    I described what delayed resolution means for the output voltage.
  - |
    I gave two settling histories that fit the same later reading.
---

What does a flip-flop store if a sensor switches just as the clock tells it to sample? On paper you can draw a vertical line at the edge and put a dot on the input waveform. Inside the flip-flop, feedback drives the stored voltage toward a low or a high. If the input changes close to the edge, the voltage can linger between those levels before the feedback settles it.

An **asynchronous input** is a signal whose transitions have no fixed timing relationship to the receiving clock. **Setup time** is the time the input must already have been stable before the sampling edge. **Hold time** is the time it must stay stable afterward. **Metastability** is a temporary condition in which the flip-flop takes extra time to resolve to a valid low or high level.

Suppose a position switch rises at 49 ns and a flip-flop samples at 50 ns. The device requires 3 ns of setup and 2 ns of hold. Mark 47 ns and 52 ns on your drawing. The input must stay steady across that whole interval for the normal sampling guarantee to apply. Here it gives the flip-flop only $50-49=1$ ns of setup. Keeping the switch high for a long time afterward still leaves that early part of the requirement unmet.

It is tempting to write a definite one beside the edge because the switch has already risen. The timing information lets you identify a risk. It cannot tell you which value wins or exactly when the output becomes usable. On another trial the same timing violation can even appear to give an ordinary, prompt result.

### Remember

- Mark the required stable interval on both sides of the sampling edge.
- A change inside that interval can delay the output's resolution.
- A settled zero or one by itself tells you little about how it settled.
