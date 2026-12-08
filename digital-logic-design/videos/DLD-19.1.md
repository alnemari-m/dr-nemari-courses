---
title: Why a sampler can become metastable
part: true
code: DLD-19.1
course: Digital Logic Design
lecture: 19
lecture_title: Asynchronous inputs
idea: An asynchronous transition inside a flip-flop’s setup or hold interval can delay resolution to a valid logic level.
youtube: ''
prev: DLD-18.4
next: DLD-19.2
tries:
- code: Question 1 of 5
  q: 'A flip-flop samples an asynchronous tank-level sensor at rising edges at 10, 20, 30 and 40 ns. It requires 2 ns of setup and 1 ns of hold, and the sensor changes only at 8.5, 21.5, 30.5 and 37 ns. At how many of the four edges does a change fall inside the required stability interval, making delayed resolution possible?

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Draw a short interval around each rising edge, starting 2 ns before it and ending 1 ns after it. At the 10 ns edge the interval runs from 8 to 11 ns. The change at 8.5 ns is inside, with only 1.5 ns of setup time available. At the 20 ns edge the interval runs from 18 to 21 ns. The change at 21.5 ns comes after that interval has ended.


    For the 30 ns edge the interval is 28 to 31 ns. The change at 30.5 ns is inside because the input held steady for only half a nanosecond after the edge. For the 40 ns edge the interval is 38 to 41 ns, and the sensor had already changed at 37 ns. That leaves **2** edges with a timing violation, one involving setup and one involving hold.


    Answering 1 by checking only the time before each edge misses the hold violation. The flip-flop needs time on both sides of the edge to settle reliably. A change inside either interval can leave its internal voltage temporarily between the levels for zero and one. The listed times identify opportunities for metastability, and the actual resolution time can vary. A tank-level sensor can switch at any point in the controller''s clock cycle as liquid passes its probe.

    '
- code: Question 2 of 5
  q: 'A film scanner samples a frame sensor at 30 ns. The sensor has been low for 12 ns before that edge and rises at 31 ns. The sampler requires 4 ns of setup and 2 ns of hold. Which requirement does this transition violate? Enter setup or hold.

    '
  answer: hold
  accept:
    text:
    - hold
    - Hold
    - HOLD
  explain: 'Put the edge at 30 ns in the middle of your sketch. The scanner needs four steady nanoseconds leading up to it. Follow the sensor back from the edge to 26 ns. It is low the entire way, since its low interval already extends twelve nanoseconds into the past. That accounts for the setup requirement.


    Now follow the low level forward from the edge. The scanner needs it to last until 32 ns. The rise at 31 ns gives the device just one of those two nanoseconds, so the violated requirement is **hold**. Choosing setup would place the rise on the wrong side of the sampling edge. The twelve quiet nanoseconds before sampling cannot supply the missing nanosecond afterward. The transition creates a risk of delayed resolution even though the sensor was steady as the edge arrived.

    '
- code: Question 3 of 5
  q: 'A receiver samples a ready line at 65 ns and requires 4 ns of setup. The line makes its final transition at 63 ns and stays high. With the edge fixed, how much earlier must that transition occur to just meet setup? Enter a whole number of nanoseconds.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Start at the edge and move backward by the specified setup time. The latest acceptable transition is at $65-4=61$ ns. The line currently makes its transition at 63 ns. Moving that change from 63 ns to 61 ns shifts it earlier by **2 ns**. Once it reaches 61 ns, the line supplies the full four steady nanoseconds that lead into the sample.


    You can also measure the interval the receiver already gets. From 63 ns to 65 ns there are two steady nanoseconds. The receiver needs four altogether, so two are missing. An answer of four would move the transition to 59 ns and give the receiver six nanoseconds of setup. That move would meet the requirement, but the question asks for the shift that just meets it. Time after 65 ns contributes to a different requirement.

    '
- code: Question 4 of 5
  q: 'In one bench trial a switch rises inside a sampler''s setup interval. A probe reads a valid one a full clock period later. Does that reading prove the sampler resolved within its usual clock-to-Q delay on this trial? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'Work back from what the probe measures. At the later instant, the output voltage is in the range for a one. One possible history is that the sampler settles quickly to one and stays there. Another is that the close input transition leaves the sampler unsettled beyond its usual delay, and it resolves to one before the probe reads it. Both histories end with the same reading.


    The answer is **no** because the probe records a final level without recording the time when that level first became valid. A yes answer often comes from expecting metastability to leave a permanent sign, such as an incorrect stored bit. Delayed resolution can end at the value you expected all along. To distinguish these two histories you would need information about the output during the interval that the probe skipped.

    '
- code: Question 5 of 5
  q: 'Two flip-flops sample the same high flag on one adjustable edge with zero skew. The flag rises at 70 ns and falls at 81 ns. The first device needs 4 ns of setup and 1 ns of hold. The second needs 1 ns of setup and 3 ns of hold. Meeting a stated minimum exactly counts. How many whole-nanosecond edge positions allow both devices to sample high within specification? Enter a decimal count.

    '
  answer: '5'
  accept:
    num: 5
  explain: 'Find where the first device can put its edge. It needs four nanoseconds of high input after the rise before it samples, so its earliest edge is at 74 ns. It needs one high nanosecond left before the fall, so its latest is at 80 ns. The second device can sample as early as 71 ns, but it must place its edge no later than 78 ns to leave its three nanoseconds of hold.


    The shared choices are 74, 75, 76, 77 and 78 ns. That gives **5** whole-nanosecond positions. You can check the endpoints by taking the stricter setup requirement from the first device and the stricter hold requirement from the second. An answer of four measures the distance from 74 to 78. The question counts positions, and both ends of that interval are usable.

    '
---

What does a flip-flop store if a sensor switches just as the clock tells it to sample? On paper you can draw a vertical line at the edge and put a dot on the input waveform. Inside the flip-flop, feedback drives the stored voltage toward a low or a high. If the input changes close to the edge, the voltage can linger between those levels before the feedback settles it.

An **asynchronous input** is a signal whose transitions have no fixed timing relationship to the receiving clock. **Setup time** is the time the input must already have been stable before the sampling edge. **Hold time** is the time it must stay stable afterward. **Metastability** is a temporary condition in which the flip-flop takes extra time to resolve to a valid low or high level.

Suppose a position switch rises at 49 ns and a flip-flop samples at 50 ns. The device requires 3 ns of setup and 2 ns of hold. Mark 47 ns and 52 ns on your drawing. The input must stay steady across that whole interval for the normal sampling guarantee to apply. Here it gives the flip-flop only $50-49=1$ ns of setup. Keeping the switch high for a long time afterward still leaves that early part of the requirement unmet.

It is tempting to write a definite one beside the edge because the switch has already risen. The timing information lets you identify a risk. It cannot tell you which value wins or exactly when the output becomes usable. On another trial the same timing violation can even appear to give an ordinary, prompt result.

### Remember

- Mark the required stable interval on both sides of the sampling edge.
- A change inside that interval can delay the output's resolution.
- A settled zero or one by itself tells you little about how it settled.
