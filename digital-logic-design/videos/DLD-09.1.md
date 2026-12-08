---
title: Adding two bits
part: true
code: DLD-09.1
course: Digital Logic Design
lecture: 9
lecture_title: Binary arithmetic circuits
idea: A half adder represents the sum of two input bits with an XOR sum bit and an AND carry bit.
youtube: ''
prev: DLD-08.4
next: DLD-09.2
tries:
- code: Question 1 of 5
  q: 'A parking counter uses a half adder to combine two entrance sensors, each high for one arriving car. Both sensors are high in the same reading. What word appears on the two half-adder outputs? Enter exactly 2 bits, carry first and sum second, for example $01$.

    '
  answer: '10'
  accept:
    text:
    - '10'
    - '0b10'
    - 0B10
  explain: 'Each entrance contributes one car, so the total for this reading is $1+1=2$. The sum output of a half adder occupies the units place. The carry output has weight two. Two cars make one complete pair with zero cars left over, so the carry is one and the sum is zero. Writing the carry first gives **10**.


    You can check the individual wires using the gates inside the half adder. The sum gate is XOR. It goes high if exactly one of the entrances reports a car, which is false when both entrances report one. The carry gate is AND. It goes high when both entrances report a car, which is true for this reading. These two gate decisions give the same word as counting in binary.


    It is tempting to put 11 because each input wire is high. On the output side, however, the two wires have different weights. A high on both outputs would mean $2+1=3$ cars, more than these two entrances could report in one reading. In a hardware counter that combines a pair of one-bit event signals, the carry wire preserves the second car even though the units wire returns to zero.

    '
- code: Question 2 of 5
  q: 'A parts scale has two one-bit inputs. Its units lamp must go dark when a second input rises while the first is already high, and light when just one input is high. Which two-input gate drives the units lamp in a half adder? Enter one gate name from AND, OR, XOR.

    '
  answer: XOR
  accept:
    text:
    - XOR
    - xor
  explain: 'Start with the first input high and the other low. The scale sees one unit, so the units lamp lights. Raise the second input while holding the first high. There are now two units, enough to form a pair. The carry wire takes the value one and the units lamp goes dark. Starting with the second input high and raising the first gives the same sequence because the two inputs have equal weight.


    The required gate therefore lights the lamp for either of the two ways to supply a single unit. It leaves the lamp dark when the inputs agree, whether they are both high or both low. That is the truth table for **XOR**. Choosing OR would keep the lamp lit as the second input rises. That would leave a unit on display after both units had already been counted as a pair.

    '
- code: Question 3 of 5
  q: 'Two light barriers feed a half adder. At four successive readings the input pairs are $01$, $11$, $00$, $10$. What does the carry probe record? Enter exactly four bits, earliest reading on the left.

    '
  answer: '0100'
  accept:
    text:
    - '0100'
    - '0b0100'
    - 0B0100
  explain: 'For each reading, ask whether the two barrier signals together make a pair of ones. At the first reading only the right barrier is high. That gives one unit and leaves the carry probe low. At the second reading both barriers are high, so a pair exists and the probe rises. Both signals fall for the third reading. Just the left one is high for the fourth. Neither of the last two readings supplies a pair.


    Writing those probe levels from first to fourth gives $0100$. You can check the record by listing the ordinary counts in order. They are one, two, zero and one. Only the count of two needs a binary digit in the twos place. A record of $1001$ would be sensible on the sum probe, which responds to a single high barrier. The lead in this experiment is attached to carry.

    '
- code: Question 4 of 5
  q: 'Six independent pairs of switches each need some half-adder outputs. Two pairs need both outputs, three need only sum, and one needs only carry. Use one two-input XOR for each required sum and one two-input AND for each required carry. How many gates do you install? Enter a decimal gate count.

    '
  answer: '8'
  accept:
    num: 8
  explain: 'Look at the two switch pairs with both outputs connected. For each pair an XOR produces the units digit and an AND produces the carry. Those pairs use four gates between them. Each of the next three pairs drives only a sum output. Each needs its own XOR, adding three gates. The last pair drives only a carry output, so one AND completes the circuit. The total is $4+3+1=8$ gates.


    You can also group the parts by gate type before ordering them. Five pairs need an XOR and three need an AND, which gives the same count of eight. Ordering twelve would provide a complete half adder for every switch pair. Four of those gates would drive unused outputs. The two gates of a half adder take their inputs directly from the switches, so you can leave out either gate when its output has no job.

    '
- code: Question 5 of 5
  q: 'A tester saves only the sum bit from each half-adder input row $00,01,10,11$. Among all unordered pairs of distinct rows, how many have the same saved bit but different ordinary input totals? Count each pair of rows once. Enter a decimal count.

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Sort the four rows into two groups using the bit the tester actually saves. The group with sum zero contains $00$ and $11$. Their input totals are zero and two. These two rows make one pair that the tester cannot tell apart even though the true totals differ. The carry wire would distinguish them, because only the second row contains a complete pair of ones.


    The group with sum one contains $01$ and $10$. Both have an ordinary total of one. Their input patterns differ, but the question also requires their totals to differ, so this pair does not qualify. Any comparison between groups already has different saved bits. That leaves **1** qualifying unordered pair. A count of two can arise from listing the first pair once starting at $00$ and once starting at $11$. Reversing the order describes the same two test rows.

    '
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
