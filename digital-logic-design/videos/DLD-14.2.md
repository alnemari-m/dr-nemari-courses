---
title: Meeting the setup requirement
part: true
code: DLD-14.2
course: Digital Logic Design
lecture: 14
lecture_title: Synchronous timing
idea: The receiving flip-flop needs its data input stable for the setup interval before the sampling edge.
youtube: ''
prev: DLD-14.1
next: DLD-14.3
tries:
- code: Question 1 of 5
  q: 'An irrigation controller''s receiving flip-flop samples a moisture flag at $60\,\text{ns}$ and requires $4\,\text{ns}$ of setup time. The flag makes its last change at $53\,\text{ns}$ and stays steady through the edge. By how many more whole nanoseconds could that change be delayed and still meet setup?

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Work backward from the instant when the receiving flip-flop will sample. It needs the flag to have its final value for the four nanoseconds leading up to 60 ns. The latest acceptable arrival of that value is therefore $60-4=56$ ns. On the measured trace the value arrives at 53 ns, so its arrival could move later by $56-53=3$ ns.


    A second way to count is to measure the quiet time already present at the input. From 53 ns through the edge at 60 ns there are seven nanoseconds available. Reserve the four that the receiver requires and there are three left over. Try moving the transition by exactly those three. It would land at 56 ns, leaving the full four nanoseconds of stable data. Moving it by one further nanosecond would leave only three, and the setup guarantee would no longer apply.


    Seven nanoseconds is a tempting answer if you count the entire gap as spare time. Spending all seven would put a change at the sampling edge itself. A hardware designer can use the three nanoseconds of spare setup time when deciding how much extra delay the path from the moisture logic to this flip-flop can tolerate.

    '
- code: Question 2 of 5
  q: 'A bench supply drives a flip-flop''s data pin to its final level at $22\,\text{ns}$ and keeps it there. The flip-flop needs $4\,\text{ns}$ of setup. You control when its single sampling edge occurs. What is the earliest time you can place that edge and meet setup? Enter whole nanoseconds.

    '
  answer: '26'
  accept:
    num: 26
  explain: 'The data arrival is fixed in this experiment, and you get to choose the clock time. Begin the quiet interval at twenty-two nanoseconds when the final level reaches the pin. Allow four whole nanoseconds to pass before placing the sampling edge. The earliest usable edge is therefore at twenty-six. Data stays at the final level afterward as well, so moving the edge still later would continue to satisfy setup.


    Check the boundary by trying a clock edge at twenty-five. Its four-nanosecond setup interval would begin at twenty-one, while the pin is still waiting for its final change at twenty-two. An edge at twenty-six moves the start of the required interval to exactly the final arrival. Subtracting four from twenty-two would give eighteen. Subtraction finds a data deadline when you already know the clock time. Here the known event is the data settling.

    '
- code: Question 3 of 5
  q: 'A reader samples at $64\,\text{ns}$ with a $5\,\text{ns}$ setup requirement. Its data pin normally reads one, dips to zero at $56\,\text{ns}$ and returns to one at $61\,\text{ns}$. It stays there through the edge. Does this trace meet setup? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'Put the end of the setup interval at sixty-four nanoseconds and its start five nanoseconds earlier, at fifty-nine. At the start of that interval the pin is still low because of the dip. It changes back to one at sixty-one, inside the time reserved for a steady level. Only the three nanoseconds from sixty-one to sixty-four count toward setup for the final one, so the answer is no.


    You can check by asking when the dip would have had to finish for this sample to meet the specification. A return at fifty-nine would have provided the full five nanoseconds. The actual return is two nanoseconds later. Saying yes because the pin reads one both before the dip and at the edge overlooks the interruption between those readings. Quiet time on opposite sides of a transition cannot be added together to meet one continuous setup interval.

    '
- code: Question 4 of 5
  q: 'Three test runs give the sampling edge time and the last change at $D$, respectively, as $(20,15)$, $(38,31)$ and $(55,52)$, all in nanoseconds. Each pin stays steady through its edge after the listed change. What is the largest whole-nanosecond setup requirement that all three traces satisfy? Enter whole nanoseconds.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Measure the uninterrupted data time leading up to the edge on each run. The first run supplies $20-15=5$ nanoseconds. The second supplies $38-31=7$. On the third, the last transition at fifty-two leaves $55-52=3$ nanoseconds. A common setup requirement must fit into every one of those available intervals. The shortest interval sets the limit, giving three nanoseconds.


    Check that choice by placing a three-nanosecond setup window before each sampling edge. The windows begin at seventeen, thirty-five and fifty-two. In each run the final value arrives by the start of its window, with the third run arriving exactly on the boundary. Choosing seven would use the longest observed interval as if the other runs had as much time. Even choosing four would make the third window begin at fifty-one, before the final change in that run.

    '
- code: Question 5 of 5
  q: 'A sensor makes its last change at $14\,\text{ns}$. Its signal passes through two gates in series whose maximum delays are $3$ and $4\,\text{ns}$ before reaching $D$. The receiver needs $4\,\text{ns}$ of setup. Its available rising edges are at $16,24,32,40\,\text{ns}$. Which earliest listed edge is guaranteed to have enough setup for the new value? Enter its time in whole nanoseconds.

    '
  answer: '32'
  accept:
    num: 32
  explain: 'Follow the latest possible arrival from the sensor to the receiving pin. The first gate can take until seventeen nanoseconds, and the second can take until twenty-one. Reserve another four nanoseconds with that final data steady. This puts the earliest guaranteed sampling time at twenty-five if you could place an edge anywhere. The actual clock has an edge at twenty-four and its next one at thirty-two. The first listed edge late enough is thirty-two nanoseconds.


    Working backward gives the same decision. The setup deadline for the twenty-four edge is twenty. The path can still be settling for another nanosecond then, even while both gates meet their specifications. The deadline for the thirty-two edge is twenty-eight, comfortably after the latest arrival. Answering twenty-five finds the end of the required quiet interval but would ask the receiver to sample at a time when its clock supplies no edge.

    '
---

How early must the data wire stop changing if a flip-flop is due to sample at a particular time? Work backward from the sampling edge at the receiving clock pin. Reserve the final stretch before that edge for the data to sit at the value you want captured.

**Setup time** is the minimum time for which the data input must already be stable before the active edge. The **setup deadline** is the latest time by which the final value can settle at that input. Subtract the required setup time from the time of the sampling edge to find it. The **arrival time** is when the final value actually settles at the receiving data pin. Include any changes caused by the gates on the way there.

Suppose a sorter must sample its route bit at $50\,\text{ns}$ and needs $4\,\text{ns}$ of setup. Draw the deadline at $50-4=46\,\text{ns}$. A parcel sensor changes at $40\,\text{ns}$ and its effect takes five nanoseconds to travel through the route logic. The final route bit therefore reaches the data pin at $45\,\text{ns}$ and stays there. Measure from that arrival to the clock edge. The receiver gets five quiet nanoseconds, enough to meet the four it needs.

A check made only on the sensor wire can look good even when the receiver misses setup. Imagine the same sensor change with eight nanoseconds of logic delay. The data pin then settles at $48\,\text{ns}$, leaving only two quiet nanoseconds. Seeing the desired bit at the exact sampling instant does not recover the missing time. A setup failure means the timing specification no longer guarantees the intended capture.

### Remember

- Measure setup at the receiving flip-flop's data and clock pins.
- Move left from the sampling edge to mark the deadline.
- Use the last data transition before the edge when measuring stable time.
