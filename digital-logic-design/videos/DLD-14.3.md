---
title: Meeting the hold requirement
part: true
code: DLD-14.3
course: Digital Logic Design
lecture: 14
lecture_title: Synchronous timing
idea: The receiving flip-flop needs its data input stable for the hold interval after the sampling edge.
youtube: ''
prev: DLD-14.2
next: DLD-14.4
tries:
- code: Question 1 of 5
  q: 'A conveyor controller samples a sensor bit at a clock edge at $40\,\text{ns}$, with setup already met. The flip-flop requires $5\,\text{ns}$ of hold time, but the sensor bit is due to change next at $43\,\text{ns}$. If you can move that next change later in whole nanoseconds, what is the smallest delay you must add to meet hold?

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Put the sampling edge at 40 ns on the trace and mark off five nanoseconds to its right. The receiver needs the value it sampled to stay at its data pin through that interval. The first acceptable time for the next change is $40+5=45$ ns. The proposed change at 43 ns already provides three nanoseconds of stable data after the edge, leaving two nanoseconds to make up.


    Slide that next change forward one nanosecond at a time. At 44 ns the stable interval after the edge would be four nanoseconds, which is still short of the requirement. At 45 ns it would be five nanoseconds, exactly enough. The smallest added delay is thus $45-43=2$ ns. The length of time the sensor was steady before 40 ns counts toward setup. The receiver''s hold interval starts at the sampling edge even if the data had been steady for a long time beforehand.


    An answer of five nanoseconds adds the entire hold requirement to the proposed transition, overlooking the three nanoseconds already available. In hardware, a signal that takes a very short route to a receiving flip-flop can arrive too soon after the edge, which is why designers also check the earliest possible data change.

    '
- code: Question 2 of 5
  q: 'A receiver samples on a falling edge at $27\,\text{ns}$ and needs $4\,\text{ns}$ of hold. The old data has met setup. At what earliest trace time may its data pin change to the next bit while meeting hold? Enter whole nanoseconds.

    '
  answer: '31'
  accept:
    num: 31
  explain: 'Use the falling transition at twenty-seven as the reference because that is the edge on which this part takes its sample. Keep the sampled bit in place as the time moves forward from that edge. Four nanoseconds later the full hold interval has elapsed. The first permitted change at the pin is therefore at thirty-one nanoseconds. Counting back from that change gives four nanoseconds of uninterrupted old data after sampling.


    Trying a change at thirty illustrates why the boundary matters. The receiver would get only three nanoseconds of hold even if the bit had been steady for the entire morning before the edge. A time of twenty-three would come from moving four nanoseconds to the left. That side is relevant when checking setup. The downward direction of this clock transition changes which edge is active, while elapsed hold time still runs forward.

    '
- code: Question 3 of 5
  q: 'At the $80\,\text{ns}$ sample, $D=1$ and setup is met. A pulse takes $D$ low at $82\,\text{ns}$ and high again at $83\,\text{ns}$. A tester sees a one at the edge and a one at $84\,\text{ns}$. Does the trace satisfy a $4\,\text{ns}$ hold requirement? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'The receiver needs the sampled one to persist from the edge at eighty until the four-nanosecond hold time has elapsed at eighty-four. Locate the first transition after the edge. It is the fall at eighty-two, leaving only two nanoseconds of uninterrupted high data. That falls short of four, so the trace fails the requirement and the answer is no.


    As a check, place a probe time strictly inside the required interval, halfway between eighty-two and eighty-three. The probe reads zero there, although the captured value was one. This explains why comparing just the readings at eighty and eighty-four could give a misleading yes. The pulse returns the pin to one before the tester''s second reading, but its return cannot undo the earlier movement at the receiver. A timing violation removes the guarantee of a reliable capture even if a particular trial appears to give the intended output.

    '
- code: Question 4 of 5
  q: 'A single data wire serves two flip-flops and has been steady since $20\,\text{ns}$. A samples at $30\,\text{ns}$ and needs $2\,\text{ns}$ of hold. B samples the same bit at $31\,\text{ns}$ and needs $4\,\text{ns}$ of hold. A transition on the wire reaches both pins together. What is the earliest time after both samples that the wire may change? Enter whole nanoseconds.

    '
  answer: '35'
  accept:
    num: 35
  explain: 'Draw one hold interval for each receiving pin. A measures from its own edge at thirty and needs two nanoseconds, so A''s hold interval ends at thirty-two. B starts its measurement a nanosecond later, at thirty-one. Its four-nanosecond interval ends at thirty-five. Since a movement of this wire appears at both pins, it must wait until both intervals have elapsed. The first usable time is thirty-five nanoseconds.


    Test that time directly. A has then had five nanoseconds of steady data after its edge and B has had exactly four. Moving the wire at thirty-four would still suit A but would leave B with only three nanoseconds. Adding both hold times to the later edge would give thirty-seven. That calculation spends the intervals one after the other even though the two receivers are holding the same bit and their required quiet times overlap.

    '
- code: Question 5 of 5
  q: 'Both logic paths have settled and $D$ meets setup at the $70\,\text{ns}$ sampling edge. The source can start changing at that same instant. Its change can reach $D$ along either of two paths. The gates in series on path A have contamination delays of $2$ and $3\,\text{ns}$. On path B they have $1$ and $2\,\text{ns}$. With either path possible and only these bounds, what is the largest guaranteed hold interval at $D$? Enter whole nanoseconds.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'A contamination delay tells you how long a gate is guaranteed to preserve its old output when an input changes. Follow the earliest disturbance along path A. It can reach the second gate no sooner than seventy-two nanoseconds and reach the receiver no sooner than seventy-five. On path B the corresponding times are seventy-one and seventy-three. The old data at the receiver is protected until at least seventy-three even if the change takes the faster route.


    Measure from the sampling edge at seventy to that earliest possible arrival. This gives three nanoseconds of guaranteed hold. To test a larger claim, give B gates that change their outputs at the earliest permitted times. This obeys both specifications yet allows $D$ to move before a four-nanosecond hold interval ends. Choosing five credits the slower path''s protection to every possible change. The receiver must also tolerate a change arriving on B.

    '
---

Once the sampling edge reaches a flip-flop, how soon can the source put the next bit on its data pin? Keep the bit being sampled in place for the short interval the receiver still needs after the edge. A new bit that arrives too soon can interfere with the capture already in progress.

**Hold time** is the minimum time for which the receiver's data input must stay stable after its active clock edge. The **earliest allowed change** at that pin is the edge time plus the hold requirement. Draw this limit on the right of the edge. To check the trace, follow the sampled level to the first data transition that comes after the edge and measure the gap.

Take a flip-flop that samples a high switch reading at $18\,\text{ns}$ and needs $3\,\text{ns}$ of hold. Setup is already satisfied. The switch starts moving the signal at its own connector at $19\,\text{ns}$, but a gate between the connector and the receiver keeps the old level at the data pin until $22\,\text{ns}$. Mark the end of the hold interval at $18+3=21\,\text{ns}$. The receiver actually gets four nanoseconds of steady high after the sampling edge, so the trace meets hold.

Checking the time at the connector would make this capture look unsafe. The receiver sees the transition on its own data pin. A different mistake is to allow an early transition there because the switch had been steady for a long time before the edge. That earlier quiet time helps with setup. The receiver needs the entire hold interval on the other side of the edge as well.

### Remember

- Start the hold interval at the receiving clock edge.
- Compare its end with the first subsequent change at the data pin.
- When checking a delay bound, consider how soon new data can arrive.
