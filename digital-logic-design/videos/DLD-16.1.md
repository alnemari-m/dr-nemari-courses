---
title: Wrapping a modulo counter
part: true
code: DLD-16.1
course: Digital Logic Design
lecture: 16
lecture_title: Counters and dividers
idea: A modulo-N up-counter returns to zero on the enabled increment after N − 1.
youtube: ''
prev: DLD-15.4
next: DLD-16.2
tries:
- code: Question 1 of 5
  q: 'An embroidery machine uses a modulo-six up-counter to select stitch positions numbered 0 through 5. It starts at position 4, and its increment enable at the next six rising edges is 1, 0, 1, 1, 0, 1 in that order. A low enable holds the position. What decimal position is stored just after the sixth edge?

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Write the starting position, 4, to the left of the first edge. At edge 1 the enable is high, so the counter moves to 5. Edge 2 has a low enable and leaves it at 5. Edge 3 is the interesting one. It asks for an increment while the counter is at the last position, so the next position is 0. Edge 4 advances to 1, edge 5 holds at 1, and edge 6 advances to **2**.


    You can check the trace by drawing the six position numbers around a circle. Four of the six enable values are high, so take four steps forward from 4. You land on 5, then 0, then 1, then 2. Placing zero on the circle explains why reaching 5 and wrapping to 0 take two separate increments when you start at 4. Each number, including the last one, gets a turn as the stored position.


    An answer of 4 comes from taking a step at every clock edge. That would make a full trip around the circle, but two of those edges explicitly request a hold. In the embroidery machine, that hold lets the needle pause without losing its place in a repeating stitch pattern.

    '
- code: Question 2 of 5
  q: 'A sample wheel uses every numbered slot from 0 through 12. Its counter visits each slot once in increasing order before wrapping to 0. What modulus does the wheel need? Enter a decimal integer.

    '
  answer: '13'
  accept:
    num: 13
  explain: 'Count the slots that the register has to distinguish during one trip. Labels one through twelve account for twelve slots. There is also a real slot labeled zero, where the wheel spends a full count interval. Together they make thirteen different positions, so the counter has modulus thirteen.


    Check by starting at slot zero and following the steps until the wheel gets back there. Twelve increments take it through slots one, two and so on up to twelve. One more increment takes it from twelve to zero. It takes thirteen increments to get back to the starting slot for the first time. An answer of twelve uses the largest label as the number of slots. A modulo-twelve counter that starts at zero would wrap from eleven and leave the last numbered slot unvisited.

    '
- code: Question 3 of 5
  q: 'A carousel uses an ordinary unsigned binary register of the smallest width that fits a zero-based modulo-eleven counter. How many bit patterns of this register are unused during normal counting? Enter a decimal count.

    '
  answer: '5'
  accept:
    num: 5
  explain: 'The required counts run from zero through ten. Three bits cover the first eight labels, zero through seven. For eight, nine and ten, you need a fourth bit to carry the weight of eight. Four bits provide $2^4=16$ distinct patterns. The counting sequence uses eleven of those, which leaves $16-11=5$ patterns outside the normal cycle.


    You can check the subtraction at the wrap. Ten is `1010`. Its enabled successor in this carousel is `0000`. If you continued ordinary four-bit addition instead, you would pass through `1011`, `1100`, `1101`, `1110` and `1111` before returning to zero. Those are exactly the five skipped patterns. An answer of six usually comes from subtracting the largest stored value, ten, from sixteen. Ten is a label in a sequence that also contains zero, so eleven patterns already have jobs.

    '
- code: Question 4 of 5
  q: 'A modulo-seven counter holds 6 before a run of 40 rising edges. It is disabled at exactly 11 of those edges and increments at every other edge. How many times does it wrap during the run? Enter a decimal count of wraps.

    '
  answer: '5'
  accept:
    num: 5
  explain: 'Cross out the eleven disabled edges. They leave the position unchanged, so the remaining $40-11=29$ increments determine how many times the counter crosses from six to zero. It starts at six, which makes the very first increment a wrap. That leaves twenty-eight increments starting from zero. Each complete group of seven produces another wrap, giving four more and a total of five.


    Another way to check is to number the enabled increments only. The returns to zero occur on increments one, eight, fifteen, twenty-two and twenty-nine. Inserting the eleven holds anywhere can change the clock times of those returns, but each return still appears once on the list. An answer of four counts the complete groups of seven within twenty-nine as though the run began at zero. The starting six puts the counter one enabled step away from its first return.

    '
- code: Question 5 of 5
  q: 'An unknown zero-based modulo-$N$ counter starts at 4. After 11 enabled increments it holds 1. A probe confirms exactly one transition from the last value to zero in that run. What is $N$? Enter the modulus as a decimal integer.

    '
  answer: '14'
  accept:
    num: 14
  explain: 'Imagine keeping an ordinary running total on paper beside the counter. Starting from four and adding eleven brings the paper total to fifteen. Every time the hardware wraps, its stored value falls one full modulus behind that total. There is exactly one wrap and the hardware finishes at one. The difference $15-1=14$ therefore gives the modulus.


    To check with actual transitions, work backward from the final one. The last increment takes zero to one, so the tenth increment is the wrap to zero. The preceding nine increments take the starting four up to thirteen. That makes thirteen the final label and gives fourteen labels in all, from zero through thirteen. Answering thirteen would identify the last value reached before the wrap. With modulus thirteen the counter would instead wrap from twelve and finish this run at two.

    '
---

How can a label printer visit its five print positions in order and go straight back to the first position? Store the current position in a register. On each enabled rising edge, advance one position. If the printer already holds its last position, choose zero as the next word. This lets every position, including the last, remain selected until an edge actually advances the printer.

The **modulus** is the number of positions in one complete cycle. A **modulo-$N$ up-counter** stores the integers from zero through $N-1$ in increasing order and then repeats. A **wrap** is the step from the final value back to zero. The **count enable** determines whether an active edge takes a step or keeps the current value.

Draw the printer's positions as five boxes labeled zero through four. Draw an arrow from each box to the next and an arrow from four to zero. Starting at three, follow an arrow only on rows where enable is high.

| Rising edge | Count before | Enable | Count after |
| --- | --- | --- | --- |
| 1 | 3 | 1 | 4 |
| 2 | 4 | 0 | 4 |
| 3 | 4 | 1 | 0 |
| 4 | 0 | 1 | 1 |

At edge one the printer arrives at the last position. At edge two it gets more time to print there. Edge three takes the arrow back to the beginning. If you wait until a stored five to select zero, the printer spends an extra interval at a position with no label. Three binary storage bits can represent five, six and seven as well, so the circuit has to choose the return to zero explicitly for this cycle.

### Remember

- Count zero as the first of the $N$ positions.
- Give $N-1$ its turn before taking the wrap step.
- On a disabled edge, stay in the current box, including the last one.
