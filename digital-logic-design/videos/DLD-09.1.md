---
'title': 'Adding two bits'
'part': true
'code': 'DLD-09.1'
'course': 'Digital Logic Design'
'lecture': 9
'lecture_title': 'Binary arithmetic circuits'
'idea': 'A half adder represents the sum of two input bits with an XOR sum bit and an AND carry bit.'
'youtube': ''
'prev': 'DLD-08.4'
'next': 'DLD-09.2'
'lab':
- 'type': 'guess'
  'prompt': |
    A parking display has one lamp marked “at least one car arrived.” You add a second lamp marked
    “both entrances saw a car.” Can you use the second lamp as the twos digit and the original lamp as
    the units digit of a binary count?
  'options':
  - |
    Yes. Detecting a single arrival and detecting a pair cover every possible count.
  - |
    Only if the original lamp turns off when both entrances see a car.
  - |
    Only if the two lamps swap places on the display.
  'reveal': |
    Try the proposed display with coins. With one coin, the original lamp lights, the pair lamp stays
    dark and you can read the correct total. Now lay down a second coin. Both conditions on the lamp
    labels are true. If you read their lights as binary digits, you would count a pair and a spare unit.
    The two coins on the bench cannot cover that reading.

    Move both coins into the spot marked “pair” and see what remains in the units spot. It is empty.
    The original lamp needs to go dark whenever a pair forms. Swapping the lamps cannot rescue the
    original wiring because swapping two lit lamps leaves both lit. The two incoming cars have equal
    weights. The output lamps have different weights, and the units lamp must account for exactly what
    remains after forming a pair.
- 'type': 'bits'
  'prompt': |
    Both parking sensors now report a car. Set the counter's two output bits for this reading. Carry is on
    the left and sum is on the right.
  'width': 2
  'answer': '10'
  'show': 'none'
  'explain': |
    Start with the cars themselves. One enters at each gate, so this reading is worth two. The smallest
    output position can hold one spare unit. The next position can hold a pair. Move the two cars into
    that pair and there are zero left over. Carry therefore reads one and sum reads zero. In the connector
    order given on the panel, the word is $10$.

    You can check a proposed display by decoding it. Double the carry bit and add the sum bit to recover
    the number of cars. Here that gives $2(1)+0=2$. Copying the two high sensor levels onto the two output
    pins gives $11$, which decodes to three. Reversing the correct pins gives $01$, which decodes to one.
    Either error is visible without knowing how the counter is wired inside.
- 'type': 'circuit'
  'mode': 'mystery'
  'prompt': |
    A parts scale hides the gate that drives its units lamp. Probe a row with one input high, then raise
    the other input while keeping the first high. Which gate accounts for both readings?
  'inputs':
  - 'A'
  - 'B'
  'gates':
  - 'id': 'units'
    'type': 'XOR'
    'in':
    - 'A'
    - 'B'
  'outputs':
    'S': 'units'
  'probes': 2
  'options':
  - 'AND'
  - 'OR'
  - 'XOR'
  'answer': 'XOR'
  'explain': |
    Start with the first input high and the other low. The scale sees one unit, so the units lamp lights.
    Raise the second input while holding the first high. There are now two units, enough to form a pair.
    The carry wire takes the value one and the units lamp goes dark. Starting with the second input high
    and raising the first gives the same sequence because the two inputs have equal weight.

    The required gate therefore lights the lamp for either of the two ways to supply a single unit. It
    leaves the lamp dark when the inputs agree, whether they are both high or both low. That is the truth
    table for **XOR**. Choosing OR would keep the lamp lit as the second input rises. That would leave a
    unit on display after both units had already been counted as a pair.
- 'type': 'grid'
  'prompt': |
    Move the probe to **carry**. The barriers give four readings in the order shown. Fill the probe log
    from top to bottom, keeping the readings in time order.
  'head':
  - 'Reading'
  - 'Left barrier'
  - 'Right barrier'
  - 'Carry'
  'rows':
  - - '1'
    - '0'
    - '1'
    - '?'
  - - '2'
    - '1'
    - '1'
    - '?'
  - - '3'
    - '0'
    - '0'
    - '?'
  - - '4'
    - '1'
    - '0'
    - '?'
  'values': '01'
  'answer': '0100'
  'explain': |
    For each reading, ask whether the two barrier signals together make a pair of ones. At the first
    reading only the right barrier is high. That gives one unit and leaves the carry probe low. At the
    second reading both barriers are high, so a pair exists and the probe rises. Both signals fall for the
    third reading. Just the left one is high for the fourth. Neither of the last two readings supplies a
    pair.

    Writing those probe levels from first to fourth gives $0100$. You can check the record by listing the
    ordinary counts in order. They are one, two, zero and one. Only the count of two needs a binary digit
    in the twos place. A record of $1001$ would be sensible on the sum probe, which responds to a single
    high barrier. The lead in this experiment is attached to carry.
- 'type': 'input'
  'prompt': |
    Order gates for six independent switch pairs. Two pairs need both half-adder outputs, three need only
    sum, and one needs only carry. Use one XOR per required sum and one AND per required carry. How many
    gates go on the order?
  'answer': '8'
  'accept':
    'num': 8
  'explain': |
    Look at the two switch pairs with both outputs connected. For each pair an XOR produces the units
    digit and an AND produces the carry. Those pairs use four gates between them. Each of the next three
    pairs drives only a sum output. Each needs its own XOR, adding three gates. The last pair drives only
    a carry output, so one AND completes the circuit. The total is $4+3+1=8$ gates.

    You can also group the parts by gate type before ordering them. Five pairs need an XOR and three need
    an AND, which gives the same count of eight. Ordering twelve would provide a complete half adder for
    every switch pair. Four of those gates would drive unused outputs. The two gates of a half adder take
    their inputs directly from the switches, so you can leave out either gate when its output has no job.
- 'type': 'input'
  'prompt': |
    A tester keeps just the sum bit from each row $00,01,10,11$. How many unordered pairs of distinct rows
    have the same saved bit **and** different input totals? Count each pair once.
  'answer': '1'
  'accept':
    'num': 1
  'explain': |
    Sort the four rows into two groups using the bit the tester actually saves. The group with sum zero
    contains $00$ and $11$. Their input totals are zero and two. These two rows make one pair that the
    tester cannot tell apart even though the true totals differ. The carry wire would distinguish them,
    because only the second row contains a complete pair of ones.

    The group with sum one contains $01$ and $10$. Both have an ordinary total of one. Their input
    patterns differ, but the question also requires their totals to differ, so this pair does not qualify.
    Any comparison between groups already has different saved bits. That leaves **1** qualifying unordered
    pair. A count of two can arise from listing the first pair once starting at $00$ and once starting at
    $11$. Reversing the order describes the same two test rows.
- 'type': 'explain'
  'prompt': |
    A technician wants to unplug carry because the units lamp already responds to either entrance. Use two
    sensor readings to show what information the parking counter would lose.
  'rubric':
  - |
    I gave two input rows with the same sum bit and different car counts.
  - |
    I explained why XOR gives the leftover unit and AND detects a pair.
  - |
    I recovered each count by giving carry weight two and sum weight one.
---

How can a circuit add two bits when the answer to $1+1$ will not fit on a single wire? Give the circuit a second output wire. One output tells you how many units are left after making a pair. The other tells you whether you have a complete pair. Together they can report every total that two input bits can make.

A **half adder** adds two bits of the same weight. Its **sum bit** $S$ is the units digit of the answer. Its **carry bit** $C$ represents a pair of units and has twice the weight of $S$. To build the circuit, write down the ordinary count first. Then split the count into those two digits.

| Input $A$ | Input $B$ | Count | Carry $C$ | Sum $S$ |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 2 | 1 | 0 |

Suppose two trays each hold one part. Together they hold two parts, enough to make one pair with zero left over. In the last row you therefore read $CS=10$. Follow the sum column down the table. It goes high exactly when the input bits differ, so XOR supplies that output. The carry column goes high only on the last row, so AND supplies the carry. Both gates read the same two input wires.

An OR gate on the sum wire looks right through the first three rows. On the last row it leaves the units digit high even though both units have gone into the pair. Alongside the correct carry that would report three parts.

### Remember

- XOR gives the digit for units left over.
- AND detects a complete pair.
- Check any row by evaluating $2C+S=A+B$ as ordinary arithmetic.
