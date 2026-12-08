---
'title': 'Wrapping a modulo counter'
'part': true
'code': 'DLD-16.1'
'course': 'Digital Logic Design'
'lecture': 16
'lecture_title': 'Counters and dividers'
'idea': 'A modulo-N up-counter returns to zero on the enabled increment after N − 1.'
'youtube': ''
'prev': 'DLD-15.4'
'next': 'DLD-16.2'
'lab':
- 'type': 'guess'
  'prompt': |
    A printer has five positions marked 0 through 4. It has just advanced from 3 to 4. You pause its count
    enable for one rising edge, then enable it for the next edge. Predict the two position readings, one
    after each edge.
  'options':
  - |
    0, then 1
  - |
    4, then 0
  - |
    4, then 5
  'reveal': |
    Put a marker on the last printed label, 4. The first edge arrives during the pause. The disabled
    counter keeps its marker on that label for another interval, so the first reading is 4. Now follow the
    arrow for the enabled edge. There are five positions in the cycle and you have already visited the last
    of them. Its forward arrow leads to 0. The two readings are therefore 4 and 0.

    Try counting the positions aloud starting with zero. You have used five labels by the time you say
    four. Predicting a 5 on the second edge would add a sixth printing position. The prediction of 0
    followed by 1 skips the pause. Seeing the last label tells you where the next enabled increment will
    go. The counter can stay on that label for as long as the mechanism needs.
- 'type': 'input'
  'prompt': |
    A sample wheel uses every numbered slot from 0 through 12. Its counter visits each slot once in
    increasing order before wrapping to 0. What modulus does the wheel need? Enter a decimal integer.
  'answer': '13'
  'accept':
    'num': 13
  'explain': |
    Count the slots that the register has to distinguish during one trip. Labels one through twelve account
    for twelve slots. There is also a real slot labeled zero, where the wheel spends a full count interval.
    Together they make thirteen different positions, so the counter has modulus thirteen.

    Check by starting at slot zero and following the steps until the wheel gets back there. Twelve
    increments take it through slots one, two and so on up to twelve. One more increment takes it from
    twelve to zero. It takes thirteen increments to get back to the starting slot for the first time. An
    answer of twelve uses the largest label as the number of slots. A modulo-twelve counter that starts at
    zero would wrap from eleven and leave the last numbered slot unvisited.
- 'type': 'grid'
  'prompt': |
    An embroidery machine starts at stitch position 4 on a modulo-six counter. Each rising edge advances
    one position if enabled. Fill the missing binary probe readings after each edge, using weights 4, 2 and
    1 from left to right.
  'head':
  - 'Edge'
  - 'Enable'
  - '4'
  - '2'
  - '1'
  'rows':
  - - '1'
    - '1'
    - '1'
    - '?'
    - '?'
  - - '2'
    - '0'
    - '?'
    - '0'
    - '1'
  - - '3'
    - '1'
    - '?'
    - '?'
    - '?'
  - - '4'
    - '1'
    - '0'
    - '0'
    - '?'
  - - '5'
    - '0'
    - '0'
    - '?'
    - '1'
  - - '6'
    - '1'
    - '?'
    - '?'
    - '?'
  'values': '01'
  'answer': '01100010010'
  'explain': |
    Write the starting position, 4, to the left of the first edge. At edge 1 the enable is high, so the
    counter moves to 5. Edge 2 has a low enable and leaves it at 5. Edge 3 is the interesting one. It asks
    for an increment while the counter is at the last position, so the next position is 0. Edge 4 advances
    to 1, edge 5 holds at 1, and edge 6 advances to **2**.

    The settled words read `101`, `101`, `000`, `001`, `001` and `010`. You can check the trace by drawing
    the six position numbers around a circle. Four of the six enable values are high, so take four steps
    forward from 4. You land on 5, then 0, then 1, then 2. Placing zero on the circle explains why reaching
    5 and wrapping to 0 take two separate increments when you start at 4. Each number, including the last
    one, gets a turn as the stored position.

    An answer of 4 comes from taking a step at every clock edge. That would make a full trip around the
    circle, but two of those edges explicitly request a hold. In the embroidery machine, that hold lets the
    needle pause without losing its place in a repeating stitch pattern.
- 'type': 'grid'
  'prompt': |
    A carousel counts from zero in ordinary binary, modulo eleven. It uses the smallest register that fits.
    Codes 0 through 7 are already accounted for. For each remaining pattern, set 1 if the normal counting
    cycle skips it and 0 if the carousel visits it.
  'head':
  - 'Register pattern'
  - 'Skipped?'
  'rows':
  - - '1000'
    - '?'
  - - '1001'
    - '?'
  - - '1010'
    - '?'
  - - '1011'
    - '?'
  - - '1100'
    - '?'
  - - '1101'
    - '?'
  - - '1110'
    - '?'
  - - '1111'
    - '?'
  'values': '01'
  'answer': '00011111'
  'explain': |
    The required counts run from zero through ten. Three bits cover the first eight labels, zero through
    seven. For eight, nine and ten, you need a fourth bit to carry the weight of eight. Four bits provide
    $2^4=16$ distinct patterns. The counting sequence uses eleven of those, which leaves $16-11=5$ patterns
    outside the normal cycle.

    You can check the subtraction at the wrap. Ten is `1010`. Its enabled successor in this carousel is
    `0000`. If you continued ordinary four-bit addition instead, you would pass through `1011`, `1100`,
    `1101`, `1110` and `1111` before returning to zero. Those are exactly the five skipped patterns. An
    answer of six usually comes from subtracting the largest stored value, ten, from sixteen. Ten is a
    label in a sequence that also contains zero, so eleven patterns already have jobs.
- 'type': 'input'
  'prompt': |
    A modulo-seven counter holds 6 before a run of 40 rising edges. It is disabled at exactly 11 of those
    edges and increments at every other edge. How many times does it wrap during the run? Enter a decimal
    count of wraps.
  'answer': '5'
  'accept':
    'num': 5
  'explain': |
    Cross out the eleven disabled edges. They leave the position unchanged, so the remaining $40-11=29$
    increments determine how many times the counter crosses from six to zero. It starts at six, which makes
    the very first increment a wrap. That leaves twenty-eight increments starting from zero. Each complete
    group of seven produces another wrap, giving four more and a total of five.

    Another way to check is to number the enabled increments only. The returns to zero occur on increments
    one, eight, fifteen, twenty-two and twenty-nine. Inserting the eleven holds anywhere can change the
    clock times of those returns, but each return still appears once on the list. An answer of four counts
    the complete groups of seven within twenty-nine as though the run began at zero. The starting six puts
    the counter one enabled step away from its first return.
- 'type': 'input'
  'prompt': |
    An unknown zero-based modulo-$N$ counter starts at 4. After 11 enabled increments it holds 1. A probe
    confirms exactly one transition from the last value to zero in that run. What is $N$? Enter the modulus
    as a decimal integer.
  'answer': '14'
  'accept':
    'num': 14
  'explain': |
    Imagine keeping an ordinary running total on paper beside the counter. Starting from four and adding
    eleven brings the paper total to fifteen. Every time the hardware wraps, its stored value falls one
    full modulus behind that total. There is exactly one wrap and the hardware finishes at one. The
    difference $15-1=14$ therefore gives the modulus.

    To check with actual transitions, work backward from the final one. The last increment takes zero to
    one, so the tenth increment is the wrap to zero. The preceding nine increments take the starting four
    up to thirteen. That makes thirteen the final label and gives fourteen labels in all, from zero through
    thirteen. Answering thirteen would identify the last value reached before the wrap. With modulus
    thirteen the counter would instead wrap from twelve and finish this run at two.
- 'type': 'explain'
  'prompt': |
    A printer mechanic expects position 5 to flash after position 4 on a five-position wheel. Sketch the
    last two arrows of the cycle in words. Describe what the mechanic will see if you pause at 4 for two
    edges, then let the printer advance.
  'rubric':
  - |
    I counted the labels starting from zero and identified the last legal position.
  - |
    I described entering the last position, staying there on both disabled edges, and leaving on the
    enabled edge.
  - |
    I explained why a binary register wide enough to show 5 can still skip that pattern.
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
