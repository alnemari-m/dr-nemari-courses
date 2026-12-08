---
title: Measuring clock-to-Q delay
part: true
code: DLD-14.1
course: Digital Logic Design
lecture: 14
lecture_title: Synchronous timing
idea: Clock-to-Q delay runs from the active clock edge to the corresponding change at the flip-flop output.
youtube: ''
prev: DLD-13.4
next: DLD-14.2
tries:
- code: Question 1 of 5
  q: 'A camera engineer records two captures on a rising-edge D flip-flop. On the first, $D$ rises at $31\,\text{ns}$, the clock rises at $40\,\text{ns}$, and $Q$ rises at $43\,\text{ns}$. On the second, $D$ falls at $53\,\text{ns}$, the clock rises at $60\,\text{ns}$, and $Q$ falls at $65\,\text{ns}$. What is the larger of the two measured clock-to-$Q$ delays, in whole nanoseconds?

    '
  answer: '5'
  accept:
    num: 5
  explain: 'For each capture, identify the clock edge that samples the data. Then find the change on the output caused by that capture. On the first capture the clock rises at 40 ns with the data already high. The output rises at 43 ns, so the clock-to-$Q$ delay for this rising output is $43-40=3$ ns.


    On the second capture the data is low when the clock rises at 60 ns. The corresponding output change is a fall at 65 ns. The device still uses a rising *clock* edge even though the *output* edge points downward. This delay is $65-60=5$ ns. Taking the larger measurement gives five nanoseconds. To check the choice, place a five-nanosecond window after each clock edge. The first output change is inside its window and the second lands at the far end.


    An answer of 12 ns comes from measuring from the change on $D$ all the way to the change on $Q$. That interval includes time the data spends waiting for a clock edge. On an oscilloscope, an engineer measuring how soon the next camera circuit can see the captured value places the first cursor on the active clock edge and the second on the corresponding output transition.

    '
- code: Question 2 of 5
  q: 'A bench part samples on a falling clock edge. Data goes high at $9\,\text{ns}$. The clock rises at $12\,\text{ns}$, falls at $18\,\text{ns}$ and the previously low output rises at $21\,\text{ns}$. At what time should you place the start cursor for this clock-to-$Q$ measurement? Enter the time in whole nanoseconds.

    '
  answer: '18'
  accept:
    num: 18
  explain: 'Read the part''s sampling rule before looking for the output transition. This device accepts data when the clock changes from high to low. The clock rises at twelve nanoseconds, leaving the stored bit alone. It falls at eighteen and captures the one already on the data input. That event is the start of the response you are measuring, so the first cursor goes at eighteen nanoseconds.


    Check the placement using the second cursor. The output reaches its new high at twenty-one, which is three nanoseconds after the capture. Measuring from twelve would include the entire high part of the clock before the device even sampled its input. Matching the directions of the two trace edges can lead to that choice. A falling clock edge can produce a rising output whenever a stored zero is replaced by a one.

    '
- code: Question 3 of 5
  q: 'A rising-edge flip-flop specifies a maximum clock-to-$Q$ delay of $4\,\text{ns}$ for a rising output and $7\,\text{ns}$ for a falling output. It stores one, then captures a steady zero at $36\,\text{ns}$. By what trace time is $Q$ guaranteed to have fallen? Enter the earliest guaranteed deadline in whole nanoseconds.

    '
  answer: '43'
  accept:
    num: 43
  explain: 'Determine the direction of travel on the pin whose delay is specified. The old output is one and the captured data is zero, so the output must fall. Select the seven-nanosecond maximum for that transition. Starting from the active clock edge at thirty-six and allowing the full seven places the deadline at forty-three nanoseconds. A particular device can finish earlier and still obey that maximum.


    To see why an earlier guarantee would be too strong, imagine a compliant device that takes exactly seven nanoseconds on this capture. Checking it at forty-two would give it just six nanoseconds to respond. An answer of forty would come from using the four-nanosecond entry because the clock rose. Both entries apply to captures on rising clock edges. The difference between them is the direction in which the newly captured bit takes $Q$.

    '
- code: Question 4 of 5
  q: 'A tester starts with $Q=1$ and captures a steady $D=1$ on the only active edge in its record. The output stays high. Can the tester report a measured clock-to-$Q$ delay of zero nanoseconds from this record? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'Put the first cursor on the active clock edge. For the other end of the measurement, you need an output transition caused by that capture. The old bit and the sampled bit are both one, so the output stays at the same level on both sides of the edge. There is no place on that high line to put a second cursor that marks a response. The answer is no.


    A reading of zero would require evidence that an actual output transition coincided with the clock transition to the precision of the instrument. A flat line gives no such evidence. For instance, a device taking two nanoseconds to show a changed bit and one taking five could produce identical records in this trial. Preparing a zero in storage before capturing a one would give the output a rising transition that the tester could time.

    '
- code: Question 5 of 5
  q: 'A board exposes a flip-flop''s clock pin, but its output reaches the test jack through a buffer. The active edge at the pin is at $11\,\text{ns}$ and the corresponding rise at the jack is at $22\,\text{ns}$. The buffer adds exactly $4\,\text{ns}$ from $Q$ to the jack. What is the flip-flop''s clock-to-$Q$ delay for this capture? Enter whole nanoseconds.

    '
  answer: '7'
  accept:
    num: 7
  explain: 'Work backward from the jack to locate the missing event at the output pin. The buffer produces its rising transition four nanoseconds after the rise on its input. Since the jack rises at twenty-two, $Q$ must have risen at eighteen. You now have the two times belonging to the flip-flop itself. Its clock pin saw the active edge at eleven and its output pin changed at eighteen, giving a delay of seven nanoseconds.


    Check the whole path going forward. Starting at eleven, seven nanoseconds in the flip-flop gets you to eighteen, then four in the buffer takes you to the observed twenty-two. The eleven-nanosecond gap visible between the two probe traces is a tempting answer. That gap measures the response of both components connected in series. The known buffer delay lets you recover the part of the gap spent inside the flip-flop.

    '
---

Where do you put the two cursors on an oscilloscope to measure how long a flip-flop takes to show a newly captured bit? Find the active clock edge, then find the change that capture produces on the output pin. The time separating those two events is the delay you want.

The **active edge** is the clock transition that tells the flip-flop to sample. The **clock-to-$Q$ delay**, written $t_{\mathrm{CQ}}$, is the elapsed time from that edge to the corresponding transition at the flip-flop output. The letter $Q$ names the output pin. On a rising-edge part, every measurement begins with a rising clock edge. The output direction depends on the bit already stored and the value the flip-flop captures.

Suppose a direction indicator initially stores one. Its input goes low at $18\,\text{ns}$ and stays there. The clock rises at $26\,\text{ns}$ with setup and hold met. The output goes low at $30\,\text{ns}$. Place the first cursor at $26\,\text{ns}$ and the second at $30\,\text{ns}$. Subtracting the two trace positions gives $t_{\mathrm{CQ}}=30-26=4\,\text{ns}$. If your scope displays the clock edge at time zero, the same output fall appears at plus four nanoseconds.

Measuring from the data fall gives twelve nanoseconds. Look at the first eight of those twelve. During that time the flip-flop is still waiting for the instruction to sample. Also check that the capture actually changes the stored bit. If you repeat the measurement with the low bit already stored, the output stays low and provides no transition for your second cursor.

### Remember

- Start the interval at the active edge on the clock pin.
- End it at the resulting transition on the output pin.
- Subtract trace times to get an elapsed delay in the same units.
