---
title: Bounding the latest output change
part: true
code: DLD-11.1
course: Digital Logic Design
lecture: 11
lecture_title: Combinational timing
idea: Propagation delay bounds how long a combinational output may take to settle after the inputs settle.
youtube: ''
prev: DLD-10.4
next: DLD-11.2
tries:
- code: Question 1 of 5
  q: 'A parking barrier''s open signal comes from a combinational circuit with a maximum propagation delay of $8\,\text{ns}$. The permit input makes its last change at $7\,\text{ns}$ and the vehicle sensor makes its last change at $11\,\text{ns}$, after which both stay steady. Using only this delay bound, by what time on the trace is the open signal guaranteed to have settled? Give the earliest such time in whole nanoseconds.

    '
  answer: '19'
  accept:
    num: 19
  explain: 'Put a mark on the time axis each time an input changes. At the first mark, 7 ns, the permit has reached its final value. The vehicle sensor can still change the decision about opening the barrier. At the second mark, 11 ns, the circuit has the final values of both inputs. Start the eight-nanosecond settling interval there. Its right end is at $11+8=19$ ns.


    To check the guarantee, imagine looking at the output at 18 ns. The sensor has been steady for seven nanoseconds. A circuit that takes the full eight nanoseconds to respond to the sensor still satisfies its specification, so the value at 18 ns could be too early to use. At 19 ns the full allowance has elapsed. A particular barrier might reach the correct level sooner, especially if the permit already determines the outcome by itself.


    An answer of 15 ns comes from starting the interval at the permit change. That leaves only four nanoseconds for the effect of the sensor change to reach the output. On a hardware test bench, an engineer can use the propagation bound to choose when to compare the barrier''s open signal with the expected decision.

    '
- code: Question 2 of 5
  q: 'A level detector has a maximum propagation delay of $7\,\text{ns}$. Its only changing input rises at $20\,\text{ns}$ and stays high. The output reaches its correct new value at $23\,\text{ns}$ and stays there. Is this trace consistent with the delay specification? Enter yes or no.

    '
  answer: 'yes'
  accept:
    text:
    - 'yes'
    - 'Yes'
    - 'YES'
  explain: 'Place one cursor on the input change and a second on the instant when the output reaches its final value. The distance between the cursors is $23-20=3$ ns. The part is allowed to take up to seven nanoseconds. A response that takes three uses only part of that allowance, so the answer is yes.


    You can also mark the deadline directly on the trace. It falls at $20+7=27$ ns. By then the detector has already been giving the correct reading for four nanoseconds. Answering no would treat the delay as an appointment at which the output has to move. The specification gives a limit on lateness. Another transition through this very detector could take the full seven nanoseconds and both readings would fit the same specification.

    '
- code: Question 3 of 5
  q: 'A label reader''s input settles at $6\,\text{ns}$. Its signal passes through a code checker and then a lamp driver. The lamp signal must settle by $23\,\text{ns}$, and the driver can take up to $5\,\text{ns}$. What is the largest whole-number propagation delay you can allow the checker, in nanoseconds, using these bounds?

    '
  answer: '12'
  accept:
    num: 12
  explain: 'Work backward from the lamp deadline. The driver needs its input ready by $23-5=18$ ns to guarantee the right lamp signal by the deadline. The checker starts with settled inputs at 6 ns. That leaves $18-6=12$ ns for the checker, even on a transition that uses the driver''s entire allowance.


    To test the limit, give the checker twelve nanoseconds and follow the signal forward. Its result is ready by 18 ns and the lamp signal by 23 ns. If you allowed the checker thirteen, those times could be 19 and 24 ns. A tempting budget is seventeen nanoseconds, the difference between the first and last marks. That spends the whole available interval on the checker, although the driver still has to respond to the value that comes out of it.

    '
- code: Question 4 of 5
  q: 'Two sensors feed separate branches that meet at an OR gate. The left sensor settles at $4\,\text{ns}$ and its branch takes at most $11\,\text{ns}$. The right sensor settles at $10\,\text{ns}$ and its branch takes at most $2\,\text{ns}$. The final OR takes at most $3\,\text{ns}$. Using the individual bounds, by what earliest time is the output guaranteed settled? Enter whole nanoseconds.

    '
  answer: '18'
  accept:
    num: 18
  explain: 'Label the two input pins of the OR with the times by which their values are ready. The left pin is ready by $4+11=15$ ns. The right pin is ready by $10+2=12$ ns. Both pins therefore have their final values by 15 ns, and the gate gets its own three nanoseconds from there. The deadline at its output is 18 ns.


    As a check, trace each sensor all the way to the output. Their deadlines are $4+11+3=18$ ns and $10+2+3=15$ ns. The later one covers both routes. Taking the later sensor time and adding the longer branch delay would give 24 ns after the OR is included. That calculation attaches the right sensor to the left branch. Keeping the two arrival times beside their actual wires preserves the timing information the problem gives you.

    '
- code: Question 5 of 5
  q: 'A board allows $14\,\text{ns}$ from settled inputs to a settled output. Two branches with maximum delays of $3$ and $10\,\text{ns}$ feed one final gate with a maximum delay of $2\,\text{ns}$. You can add buffers in series on the $3\,\text{ns}$ branch. Each adds at most $2\,\text{ns}$. How many buffers can you fit at most while guaranteeing the board''s deadline? Enter a decimal count.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'First set aside two nanoseconds for the gate that both branches feed. That leaves twelve nanoseconds from the board inputs to either pin of the gate. The longer branch uses ten and already fits. The branch you can change uses three, so it has nine nanoseconds available for extra buffers. Four buffers use eight of those nanoseconds. A fifth would need ten.


    Check the board with four fitted. The two branch bounds are now eleven and ten nanoseconds. Starting when both branches are ready, the last gate can finish by $11+2=13$ ns. With five buffers the modified route alone could take $3+10+2=15$ ns. Stopping at three buffers to keep the modified branch shorter than its neighbor leaves usable time on the table. The stated limit applies to the deadline at the board output.

    '
---

When can you trust the answer coming out of a circuit after you move its switches? The truth table gives you the answer for the new switch positions. It takes time for that answer to reach the output. A gate near the end of a chain can still be responding to a change that has already passed through the first gate.

**Propagation delay** is the maximum time the circuit can take to settle after its inputs settle. An output is **settled** when it has reached the correct value for the current inputs and stays there while they stay fixed. On a timing trace, mark the last input change and measure the specified delay to the right. At the end of that interval you can use the truth-table value.

Suppose an AND gate drives a lamp signal and has a propagation delay of $5\,\text{ns}$. One switch is already high. The other rises at $12\,\text{ns}$ and both stay high. The row for two high inputs gives a high output. At $14\,\text{ns}$ you might already see the lamp signal high. At $17\,\text{ns}$ you can count on it being high because the circuit has had its full five nanoseconds.

Try moving the second switch back down at $15\,\text{ns}$. The expected answer changes to zero, and the guarantee for that answer now starts from the later switch movement. Using the original deadline would allow just two nanoseconds for the fall. A part that takes five nanoseconds to respond could still pass its timing specification.

### Remember

- Use the final input values to find the expected output.
- Start the settling interval when the inputs reach those values.
- A maximum delay gives a deadline. An individual transition can finish earlier.
