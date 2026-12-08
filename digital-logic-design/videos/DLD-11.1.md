---
'title': 'Bounding the latest output change'
'part': true
'code': 'DLD-11.1'
'course': 'Digital Logic Design'
'lecture': 11
'lecture_title': 'Combinational timing'
'idea': 'Propagation delay bounds how long a combinational output may take to settle after the inputs settle.'
'youtube': ''
'prev': 'DLD-10.4'
'next': 'DLD-11.2'
'lab':
- 'type': 'guess'
  'prompt': |
    One switch on an AND gate is already high. You raise the other at 12 ns and leave both alone. The part
    is marked “5 ns maximum.” Predict what a probe could show at 14 ns and what you could promise someone
    sampling at 17 ns.
  'options':
  - |
    The probe must stay low at 14 ns and first go high at 17 ns.
  - |
    The probe could already be high at 14 ns and must have settled high by 17 ns.
  - |
    The probe must be high at both times because both switches are high.
  'reveal': |
    Follow the probe from the switch to the output pin. Before the switch moves, the gate sees a low on one
    input and drives a low. After the move, both inputs are high, so the final output is high. A gate that
    takes two nanoseconds to respond could already give that reading at 14 ns. Another gate could use the
    full five nanoseconds. Someone sampling at 14 ns would have to allow for either device.

    Put the sampling mark at 17 ns instead. Five whole nanoseconds have elapsed since the last input moved.
    Every gate that meets the stated bound must now give the high reading and keep it while the switches
    stay put. Drawing a single edge exactly at 17 ns is tempting. It describes the slowest allowed response
    and leaves out all the faster ones.
- 'type': 'choice'
  'prompt': |
    A detector can take up to 7 ns to settle. Its input rises at 20 ns. The output reaches its correct level
    at 23 ns and stays there. Would you accept this trace?
  'options':
  - |
    Accept. The observed settling time fits inside the seven-nanosecond allowance.
  - |
    Reject. A part marked 7 ns must wait until 27 ns to reach its final level.
  'correct': 0
  'explain': |
    Place one cursor on the input change and a second on the instant when the output reaches its final
    value. The distance between the cursors is $23-20=3$ ns. The part is allowed to take up to seven
    nanoseconds. A response that takes three uses only part of that allowance, so the answer is yes.

    You can also mark the deadline directly on the trace. It falls at $20+7=27$ ns. By then the detector has
    already been giving the correct reading for four nanoseconds. Answering no would treat the delay as an
    appointment at which the output has to move. The specification gives a limit on lateness. Another
    transition through this very detector could take the full seven nanoseconds and both readings would fit
    the same specification.
- 'type': 'grid'
  'prompt': |
    A parking barrier can take up to 8 ns to settle. Its permit input last moves at 7 ns and its vehicle
    sensor at 11 ns. Mark **1** at each probe time when the final open signal is guaranteed settled, and
    **0** while the bound still allows it to change.
  'head':
  - 'Probe time (ns)'
  - 'Guaranteed settled?'
  'rows':
  - - '11'
    - '?'
  - - '15'
    - '?'
  - - '18'
    - '?'
  - - '19'
    - '?'
  - - '20'
    - '?'
  'values': '01'
  'answer': '00011'
  'explain': |
    Put a mark on the time axis each time an input changes. At the first mark, 7 ns, the permit has reached
    its final value. The vehicle sensor can still change the decision about opening the barrier. At the
    second mark, 11 ns, the circuit has the final values of both inputs. Start the eight-nanosecond settling
    interval there. Its right end is at $11+8=19$ ns.

    To check the guarantee, imagine looking at the output at 18 ns. The sensor has been steady for seven
    nanoseconds. A circuit that takes the full eight nanoseconds to respond to the sensor still satisfies
    its specification, so the value at 18 ns could be too early to use. At 19 ns the full allowance has
    elapsed. A particular barrier might reach the correct level sooner, especially if the permit already
    determines the outcome by itself.

    An answer of 15 ns comes from starting the interval at the permit change. That leaves only four
    nanoseconds for the effect of the sensor change to reach the output. The first three marks therefore get
    zeros. The last two get ones, whether the final barrier command calls for opening or staying closed.
- 'type': 'input'
  'prompt': |
    A label reader's input settles at 6 ns. Its signal goes through a code checker and then a lamp driver.
    The lamp must settle by 23 ns. Reserve up to 5 ns for the driver. How many whole nanoseconds can you
    allow the checker at most?
  'answer': '12'
  'accept':
    'num': 12
  'explain': |
    Work backward from the lamp deadline. The driver needs its input ready by $23-5=18$ ns to guarantee the
    right lamp signal by the deadline. The checker starts with settled inputs at 6 ns. That leaves $18-6=12$
    ns for the checker, even on a transition that uses the driver's entire allowance.

    To test the limit, give the checker twelve nanoseconds and follow the signal forward. Its result is
    ready by 18 ns and the lamp signal by 23 ns. If you allowed the checker thirteen, those times could be
    19 and 24 ns. A tempting budget is seventeen nanoseconds, the difference between the first and last
    marks. That spends the whole available interval on the checker, although the driver still has to respond
    to the value that comes out of it.
- 'type': 'grid'
  'prompt': |
    The left sensor settles at 4 ns and its branch takes up to 11 ns. The right sensor settles at 10 ns and
    its branch takes up to 2 ns. They meet at an OR gate that takes up to 3 ns. At each probe time, mark
    each pin **1** if it is guaranteed settled and **0** otherwise. Use only these bounds.
  'head':
  - 'Time (ns)'
  - 'Left OR input'
  - 'Right OR input'
  - 'OR output'
  'rows':
  - - '12'
    - '?'
    - '?'
    - '?'
  - - '15'
    - '?'
    - '?'
    - '?'
  - - '18'
    - '?'
    - '?'
    - '?'
  'values': '01'
  'answer': '010110111'
  'explain': |
    Label the two input pins of the OR with the times by which their values are ready. The left pin is ready
    by $4+11=15$ ns. The right pin is ready by $10+2=12$ ns. Both pins therefore have their final values by
    15 ns, and the gate gets its own three nanoseconds from there. The deadline at its output is 18 ns. At
    the first sampling time only the right pin earns a one. At the second both inputs do, and at the third
    all three pins do.

    As a check, trace each sensor all the way to the output. Their deadlines are $4+11+3=18$ ns and
    $10+2+3=15$ ns. The later one covers both routes. Taking the later sensor time and adding the longer
    branch delay would give 24 ns after the OR is included. That calculation attaches the right sensor to
    the left branch. Keeping the two arrival times beside their actual wires preserves the timing
    information the problem gives you.
- 'type': 'input'
  'prompt': |
    A board must settle within 14 ns of its inputs. Parallel branches taking up to 3 ns and 10 ns feed a
    final gate that takes up to 2 ns. Each buffer you put in series on the 3 ns branch adds up to 2 ns. What
    is the largest number of buffers you can fit and still guarantee the deadline?
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    First set aside two nanoseconds for the gate that both branches feed. That leaves twelve nanoseconds
    from the board inputs to either pin of the gate. The longer branch uses ten and already fits. The branch
    you can change uses three, so it has nine nanoseconds available for extra buffers. Four buffers use
    eight of those nanoseconds. A fifth would need ten.

    Check the board with four fitted. The two branch bounds are now eleven and ten nanoseconds. Starting
    when both branches are ready, the last gate can finish by $11+2=13$ ns. With five buffers the modified
    route alone could take $3+10+2=15$ ns. Stopping at three buffers to keep the modified branch shorter
    than its neighbor leaves usable time on the table. The stated limit applies to the deadline at the board
    output.
- 'type': 'explain'
  'prompt': |
    A teammate always starts a timer when the first switch clicks. Teach them how to choose a safe sampling
    time for a circuit where two sensors reach the same output by different routes. Use the two branches
    from the probe grid as your example.
  'rubric':
  - |
    I traced each sensor from its own last change to the pin it drives.
  - |
    I used the later pin deadline and allowed time for the final gate.
  - |
    I gave a safe sample time and explained how a faster observed transition fits the same bound.
---

When can you trust the answer coming out of a circuit after you move its switches? The truth table gives you the answer for the new switch positions. It takes time for that answer to reach the output. A gate near the end of a chain can still be responding to a change that has already passed through the first gate.

**Propagation delay** is the maximum time the circuit can take to settle after its inputs settle. An output is **settled** when it has reached the correct value for the current inputs and stays there while they stay fixed. On a timing trace, mark the last input change and measure the specified delay to the right. At the end of that interval you can use the truth-table value.

Suppose an AND gate drives a lamp signal and has a propagation delay of $5\,\text{ns}$. One switch is already high. The other rises at $12\,\text{ns}$ and both stay high. The row for two high inputs gives a high output. At $14\,\text{ns}$ you might already see the lamp signal high. At $17\,\text{ns}$ you can count on it being high because the circuit has had its full five nanoseconds.

Try moving the second switch back down at $15\,\text{ns}$. The expected answer changes to zero, and the guarantee for that answer now starts from the later switch movement. Using the original deadline would allow just two nanoseconds for the fall. A part that takes five nanoseconds to respond could still pass its timing specification.

### Remember

- Use the final input values to find the expected output.
- Start the settling interval when the inputs reach those values.
- A maximum delay gives a deadline. An individual transition can finish earlier.
