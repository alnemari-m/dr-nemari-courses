---
title: Reusing the adder for subtraction
part: true
code: DLD-10.1
course: Digital Logic Design
lecture: 10
lecture_title: An arithmetic logic unit
idea: Subtraction mode inverts every bit of the second operand and sets the adder’s carry input to one.
youtube: ''
prev: DLD-09.4
next: DLD-10.2
tries:
- code: Question 1 of 5
  q: 'A dispenser has 12 tokens and uses a four-bit adder to subtract the 5 tokens it releases. The first operand is $1100$ for 12, and subtraction mode sets the separate carry input to 1. What unsigned decimal value should be on the four pins for the adder''s second operand?

    '
  answer: '10'
  accept:
    num: 10
  explain: 'Start with the amount to be removed. Five written as a four-bit word is $0101$. In subtraction mode the hardware flips each of those four bits before sending the word to the second operand pins. Reading from the left, the zeros become ones and the ones become zeros, giving $1010$. Its high bits have weights eight and two, so the unsigned value on those pins is **10**.


    The separate carry input accounts for the extra one needed to form a two''s complement negative. Check the entire operation using the pin values. The adder takes $12+10+1=23$, whose binary representation is $10111$. The four result wires carry $0111$, or seven tokens, exactly the stock left after releasing five. This works because a four-bit word and its bitwise inverse add to fifteen. Adding one more makes sixteen, which leaves zero on the four result wires.


    An answer of 11 puts the complete four-bit representation of negative five on the second operand pins. The high carry input would then add the extra one a second time, leaving eight tokens on the display. A dispenser controller can share the same adder for stocking and dispensing by switching the second operand between its original and inverted bits and setting the carry input to match the mode.

    '
- code: Question 2 of 5
  q: 'In an adder/subtractor, the gate feeding pin $B_0$ must pass the original data bit when the mode is zero and flip it when the mode is one. Which two-input gate does that with the data and mode as inputs? Enter one gate name from AND, OR, XOR.

    '
  answer: XOR
  accept:
    text:
    - XOR
    - xor
  explain: 'Hold the mode at zero and try both data values. The desired outputs are zero for data zero and one for data one. Now hold the mode at one. This time the desired outputs are one for data zero and zero for data one. Looking over the four trials, the output is high exactly when the data and mode inputs differ. That is the rule for **XOR**.


    Check the alternatives at the mode settings where they can hide the data. AND forces a low whenever the mode is zero, so it would lose a high data bit in addition mode. OR forces a high whenever the mode is one, so it would keep a high data bit high in subtraction mode. An XOR in front of each second-operand pin lets a single shared mode wire select the correct version of every data bit.

    '
- code: Question 3 of 5
  q: 'A five-bit adder/subtractor is in subtraction mode with $A=00110$ and $B=01001$. What appears on the five result wires? Enter exactly five bits, most significant first.

    '
  answer: '11101'
  accept:
    text:
    - '11101'
    - '0b11101'
    - 0B11101
  explain: 'Leave the first operand at $00110$. Subtraction mode flips every bit of the second operand, changing $01001$ to $10110$. The carry input at the lowest column is also one. In ordinary unsigned values the adder therefore receives six, twenty-two and one. Their sum is twenty-nine, whose five-bit representation is $11101$. All five of those bits fit on the specified result wires.


    To check the pattern as a signed answer, do the intended subtraction directly. Six minus nine is negative three. In five-bit two''s complement, the leftmost one of $11101$ has weight negative sixteen. The other high bits contribute eight, four and one, bringing the value to negative three. The nearby pattern $11100$ represents negative four and comes from adding the flipped operand without the incoming unit. The low carry pin supplies that unit even when there is no carry out of the top position.

    '
- code: Question 4 of 5
  q: 'In an eight-bit adder/subtractor, three original $B$ bits are permanently zero and the other five are independent data bits. Replace each XOR on a fixed zero by a direct wire. How many adder input pins does the mode wire then drive directly, including the external carry input? Enter a decimal pin count.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Pick one of the three positions whose original data bit is zero. In addition mode a zero must reach that adder pin. In subtraction mode its inverse, a one, must reach the pin. The pin thus needs exactly the mode signal in both cases. All three fixed positions behave this way, so the mode wire can branch directly to three second-operand pins.


    A fourth branch runs to the carry input of the lowest stage, supplying the extra unit for subtraction. The five variable data positions still use XOR gates, since their conditioned values depend on the data as well as the mode. The mode drives an input of each of those gates, but the gate output drives the corresponding adder pin. Counting nine would include all eight operand pins plus carry. Only **4** adder pins have direct connections to the mode wire in this layout.

    '
- code: Question 5 of 5
  q: 'A five-bit subtractor should compute $10011-00110$. Carry in is correctly set to one, but exactly one XOR on $B$ passes its original bit in subtraction mode. The faulty result is $01111$. Which XOR is faulty? Enter its decimal bit index, with zero at the right.

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Work out the healthy answer first. The first operand is nineteen and the second is six, so the intended difference is thirteen, or $01101$. The observed result $01111$ is fifteen. A single wrongly conditioned input has therefore raised the result by two. Changing the second operand at bit one changes its contribution by two, the weight of that position. The original bit there is one. Passing it unchanged does indeed supply one where subtraction mode needs a zero.


    Check directly at the adder pins. The healthy inverse of $00110$ is $11001$. Letting bit one pass changes that word to $11011$. Adding nineteen, this new value of twenty-seven, and the carry input gives forty-seven. Its low five bits represent fifteen, just as observed. Answering two confuses the change in value with the bit index. A weight of two belongs to bit **1** when numbering begins at zero.

    '
---

How can the same row of full adders handle both a delivery and a withdrawal? Leave the first operand $A$ connected to the adder and put a selectable inverter on each bit of the second operand $B$. A single control wire chooses which version of $B$ reaches the adder and supplies the carry that enters its lowest bit.

The **mode bit** $M$ selects addition at zero and subtraction at one. An **XOR gate** acts as a selectable inverter because $B_i\oplus 0=B_i$ and $B_i\oplus 1=\overline{B_i}$. The **two's complement** of a word is its bitwise inverse plus one, keeping the original width. That last unit explains why the mode wire also goes to the adder's carry input. For an $n$-bit word, $B$ and its inverse sum to $2^n-1$. Adding the extra one completes a whole turn through the $2^n$ possible values.

Try a four-bit stock count of $A=1001$ and an amount $B=0011$. With $M=0$, the adder sees nine plus three with no carry in, giving $1100$. Set $M=1$ to remove the three items. The second operand becomes $1100$ and the carry input becomes one. The total at the adder is $9+12+1=22$. The four result wires hold $0110$, or six, and the carry beyond them is one. Six is the stock left after the withdrawal.

If you flip the four operand bits and leave the incoming carry at zero, the low four wires show five. The missing unit is exactly the step between forming the inverse and forming the two's complement.

### Remember

- Use the same mode bit at every XOR on the second operand.
- Connect that bit to carry in at the lowest position.
- Read the result at the operand width for both addition and subtraction.
