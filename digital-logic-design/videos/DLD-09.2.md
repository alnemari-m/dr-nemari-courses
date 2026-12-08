---
title: Including the incoming carry
part: true
code: DLD-09.2
course: Digital Logic Design
lecture: 9
lecture_title: Binary arithmetic circuits
idea: A full adder encodes the number of ones among its three inputs as a carry bit and a sum bit.
youtube: ''
prev: DLD-09.1
next: DLD-09.3
tries:
- code: Question 1 of 5
  q: 'In a ticket counter''s full adder, the two operand bits for one column are 1 and 0. A probe shows a sum bit of 0 and a carry out of 1 after the signals settle. What logic level, 0 or 1, must have arrived on that column''s carry input?

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Start at the probe and read the two output wires as a count. A one on carry out contributes two units of this column, and a zero on sum contributes none. Together the probes account for exactly two ones among the inputs to the full adder. One of those ones is already present on the first operand wire. The second operand wire is low, which leaves one more one to account for. The incoming carry must be **1**.


    There are only two possibilities for the missing signal, so you can also test them in the forward direction. With a low carry input the column would add $1+0+0=1$. Its sum wire would be high and its carry out low. With a high carry input it adds $1+0+1=2$, which gives the measured sum of zero and carry out of one.


    Choosing 0 because one operand is zero uses the carry rule for adding just two bits. A full adder has three inputs of equal weight within its column. Any two high inputs are enough to make a carry, including one operand together with the incoming carry. In a ticket counter, this connection lets a pair formed in a lower column contribute one unit to the next column.

    '
- code: Question 2 of 5
  q: 'The two operand pins and the carry-in pin on a full adder are all high. What does the result connector show? Enter exactly two bits in carry-out, sum order.

    '
  answer: '11'
  accept:
    text:
    - '11'
    - '0b11'
    - 0B11
  explain: 'Count one unit for each asserted input. The two operand pins account for two units and the incoming carry supplies a third. Make one pair and you still have a unit left on the bench. The pair sets carry out to one. The remaining unit sets the sum bit to one as well. In the requested connector order the word is $11$, which has the ordinary value three.


    Another way to follow the count is to add just the operands first. They form a pair and leave the units position empty. Adding the incoming unit fills that empty position while preserving the pair. An answer of $10$ drops the incoming unit from the count. A carry arriving from the lower column has already been converted into a unit of this column, so it has the same weight here as either operand pin.

    '
- code: Question 3 of 5
  q: 'A full adder has both operand bits fixed at one. Its carry input changes from zero to one. Comparing the two settled readings, how many of its two output wires change level? Enter a decimal wire count.

    '
  answer: '1'
  accept:
    num: 1
  explain: 'With both operands high there is already a pair before you look at the carry input. At the first reading the carry input is zero, so the total stays at two. The output wires show one on carry out and zero on sum. At the second reading another unit arrives. The total rises to three, so the outputs now show one on carry out and one on sum.


    Compare each wire with its own earlier level. Carry out stays high throughout the two readings. Sum goes from low to high. That gives **1** output wire with different endpoints. A count of two can come from counting both high outputs at the second reading. One of those wires was high at the first reading too. There can be a change in the units digit without a change in how many complete pairs the column contains.

    '
- code: Question 4 of 5
  q: 'A faulty full adder raises carry out if $A$ and $B$ are both high or if $A$ and carry in are both high. This misses exactly one input row. Number the rows by $ABC_{\mathrm{in}}$ in binary, with $A$ on the left. Enter the decimal number of the missed row.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Both tests in this circuit require a high on $A$. Try holding $A$ low. The circuit then holds carry out low for every setting of the other two wires. A correct full adder still has one way to make a pair with $A$ low. The $B$ wire and the incoming carry can both be high. That gives row $011$, with decimal number $0+2+1=3$.


    Check the remaining half of the table by raising $A$. One unit is now guaranteed, so the correct carry is high as soon as either remaining input supplies a second unit. The two installed tests cover exactly those cases. Row $111$ might look suspicious because the circuit lacks a separate test for the pair of highs on the last two wires. On that row the installed tests already succeed. Row **3** is the only place where the missing pair has to raise carry out on its own.

    '
- code: Question 5 of 5
  q: 'A bench fixture tests six separate full adders with independent inputs. Across the six readings there are four high carry-out pins and three high sum pins. How many of the eighteen input pins are high altogether? Enter a decimal pin count.

    '
  answer: '11'
  accept:
    num: 11
  explain: 'For a single full adder you can recover its count of high inputs by giving its carry output weight two and its sum output weight one. Apply those weights across the whole fixture. The four high carry pins account for eight input ones arranged into pairs. The three high sum pins account for three more input ones left over. Altogether the fixture has $8+3=11$ high input pins.


    It makes no difference which sum pins belong to adders that also show a carry. If one adder has both outputs high, it contributes all three of its input pins to the total, two through the carry and one through the sum. Simply adding four and three gives seven. That counts the asserted output pins, each as a single wire. The two output positions encode different numbers of asserted inputs even though a probe reads the same high logic level on both.

    '
---

What happens if a column already has two operand bits to add and a carry arrives from the column on its right? Count the incoming carry as one more unit in the current column. A pair in the column on the right has exactly the weight of one unit here. All three input wires can therefore take part in the same count.

A **full adder** adds the three bits in one column. The **carry in** $C_{\mathrm{in}}$ is the bit arriving from the next lower position. The **sum bit** $S$ records the units digit of the three-input count. The **carry out** $C_{\mathrm{out}}$ records whether that count contains a pair. Since the greatest possible count is three, there can be at most one pair to send onward.

| Number of high inputs | Carry out | Sum |
| --- | --- | --- |
| 0 | 0 | 0 |
| 1 | 0 | 1 |
| 2 | 1 | 0 |
| 3 | 1 | 1 |

Take a column with $A=0$, $B=1$ and $C_{\mathrm{in}}=1$. Count the two high wires. They make one pair with no unit left over, so the carry out is one and the sum is zero. You get the same count if the two high wires happen to be the operand wires. This lets you read the whole table using just one question per row. How many inputs are high?

It is tempting to reuse the half adder's carry test and look only at $A$ and $B$. In this example their AND is zero and misses the pair made by $B$ and the incoming carry.

### Remember

- Give all three input bits equal weight within the column.
- The sum bit is high for an odd count of ones.
- Carry out is high whenever at least two of the three inputs are high.
