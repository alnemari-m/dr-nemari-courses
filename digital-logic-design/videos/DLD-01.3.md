---
title: Finding the low noise margin
part: true
code: DLD-01.3
course: Digital Logic Design
lecture: 1
lecture_title: Logic levels and bits
idea: The low noise margin is the receiver’s maximum low-input voltage minus the driver’s maximum low-output voltage.
youtube: ''
prev: DLD-01.2
next: DLD-01.4
tries:
- code: Question 1 of 5
  q: 'A freezer door sensor guarantees a low output of at most $0.35$ V, and one unit measures $0.10$ V in the workshop. The alarm input accepts a low up through $0.80$ V. Across all units meeting the specification, what is the largest upward voltage disturbance a low signal can tolerate and still be guaranteed low? Enter the exact number of millivolts.

    '
  answer: '450'
  accept:
    num: 450
  explain: 'Picture the unit that starts closest to the receiver''s low limit. Its low output could be as high as $0.35$ V and still satisfy the sensor specification. An upward disturbance on the cable adds to that voltage. At the largest disturbance we can allow, the voltage arriving at the alarm will just reach $0.80$ V.


    The distance between the two voltages is $0.80-0.35=0.45$ V. There are 1000 millivolts in a volt, so the low noise margin is **450 mV**. Try that disturbance on the worst allowed unit. The alarm sees $350+450=800$ mV, exactly the highest voltage it promises to read as low. With even 451 mV of disturbance, that same unit could deliver 801 mV, outside the guarantee. A unit starting from a lower voltage has more room.


    An answer of 700 mV comes from subtracting the workshop reading of 100 mV from the 800 mV limit. That calculation describes the room available at the moment of that measurement. Applying it to a unit starting at 350 mV would put the input at 1050 mV. Board designers use the guaranteed low noise margin to judge how much interference a sensor cable can pick up near equipment such as a freezer motor.

    '
- code: Question 2 of 5
  q: 'Two switch modules feed the same kind of input, which accepts low through $750$ mV. Module A guarantees a low output at or below $290$ mV. Module B guarantees a low output at or below $410$ mV. Which module leaves the larger guaranteed allowance for an upward disturbance? Enter A or B.

    '
  answer: A
  accept:
    text:
    - A
    - a
  explain: 'Use the same finish line for both modules. Each low signal can rise to $750$ mV at the input and still be guaranteed low. For module A the worst starting point is $290$ mV, leaving $750-290=460$ mV. For module B the worst starting point is $410$ mV, leaving $750-410=340$ mV. Module **A** has the larger allowance.


    Try an upward disturbance of $400$ mV to see the difference. Even A''s highest allowed low output would reach only $690$ mV. B''s highest allowed low output could reach $810$ mV and lose the low guarantee. Choosing B because it has the larger output specification reverses the meaning of that number. A larger allowed voltage on a low output places the signal closer to the upper edge of the low range before any disturbance arrives.

    '
- code: Question 3 of 5
  q: 'A keypad maker allows a low output as high as $580$ mV. One keypad measures $440$ mV when low. A reader guarantees low only through $550$ mV. With zero voltage change along the wire, is a low reading guaranteed for every keypad meeting the maker''s limit? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
  explain: 'Try a keypad at the highest low voltage the maker permits. It can deliver $580$ mV and still pass the maker''s output test. On a wire with zero voltage change, the reader then sees exactly $580$ mV. Its low guarantee ends at $550$ mV. This one permitted keypad is enough to settle the question about every keypad. The answer is **no**.


    The margin calculation shows the same problem. Subtracting the driver''s limit from the reader''s gives $550-580=-30$ mV. The two specifications already miss each other by $30$ mV before any disturbance is added. A “yes” answer makes sense for the specific $440$ mV measurement, which is comfortably inside the low range. Generalizing from that keypad would miss all the output voltages the maker allows above the reader''s limit. At those voltages the reader''s response to a low is unspecified.

    '
- code: Question 4 of 5
  q: 'A floor mat sends low through a cable that can add as much as $230$ mV. Its controller accepts low through $720$ mV. You are writing the mat''s output specification. What is the largest maximum low-output voltage you can allow and still guarantee low at the controller? Enter a whole number of millivolts.

    '
  answer: '490'
  accept:
    num: 490
  explain: 'Work back from the voltage the controller can just accept. When the cable adds its full $230$ mV, the arriving signal can be as high as $720$ mV. Take the cable''s contribution out of that total to find how much can come from the mat itself. The highest output you can allow is $720-230=490$ mV. You can therefore specify a maximum low output of **490 mV**.


    Now send that worst allowed voltage forward. It arrives at $490+230=720$ mV, right on the inclusive low limit. Allow a mat with an output just one millivolt higher and the same cable could deliver $721$ mV. An answer of $230$ mV would use the cable pickup as the driver''s limit. Such a mat would work, but you could allow a higher output and still meet the controller''s requirement.

    '
- code: Question 5 of 5
  q: 'A switch sends at most $260$ mV when low. Its first cable can pick up $40$ mV on the way to a reader that accepts low through $680$ mV. Its second cable can pick up $180$ mV on the way to a reader that accepts low through $750$ mV. A test source adds the same upward disturbance to both branches in increments of $50$ mV. With both pickups at their maximum, how many whole increments can you add and still guarantee low on both inputs? Enter a decimal count.

    '
  answer: '6'
  accept:
    num: 6
  explain: 'Trace each path once before turning up the test source. The first input can start as high as $260+40=300$ mV, leaving $680-300=380$ mV. The second input can start at $260+180=440$ mV, leaving $750-440=310$ mV. The same added disturbance reaches both, so it has to fit inside the smaller allowance.


    Six increments add $300$ mV. The two inputs then reach at most $600$ mV and $740$ mV, both inside their low ranges. A seventh increment would make the addition $350$ mV. The first reader could still accept its $650$ mV signal, but the second could reach $790$ mV, beyond its limit. The largest count is **6**. Picking the reader with the lower threshold as the limiting one would give seven. That reader has more room left because its cable picks up so much less voltage.

    '
---

A switch sends a low level down a cable. How far can the voltage rise on its way to the receiver before you lose the guarantee of a low reading? Start at the sending end. The **driver** is the device that puts a voltage on the wire. Its **maximum low-output voltage**, $V_{OL(\max)}$, is the highest voltage it promises to produce when it sends low under the stated operating conditions.

At the other end, find the receiver's **maximum low-input voltage**, $V_{IL(\max)}$. This is the highest arriving voltage that still counts as a guaranteed low. Mark both limits on a voltage scale. The distance upward from the driver's mark to the receiver's mark is the **low noise margin**. Calculate it as $NM_L=V_{IL(\max)}-V_{OL(\max)}$. A positive result tells you how much voltage can be added to the worst allowed low output.

Imagine a foot pedal that sends at most $0.25$ V when pressed. Its reader accepts low through $0.70$ V. The margin is $0.70-0.25=0.45$ V. With a rise of exactly $0.45$ V, even the pedal starting at $0.25$ V delivers just $0.70$ V. Increase the rise to $0.46$ V and that pedal could deliver $0.71$ V, outside the reader's low guarantee.

Where does a budget based on a bench reading break down? Your pedal might measure $0.05$ V and appear to have $0.65$ V of room. A replacement pedal delivering the allowed $0.25$ V would use up the first $0.20$ V of that apparent room before any disturbance reached the wire.

### Remember

- Start with the highest low voltage the driver can deliver.
- Subtract that voltage from the receiver's upper limit for low.
- Check the budget by adding the disturbance back to the driver's low voltage.
