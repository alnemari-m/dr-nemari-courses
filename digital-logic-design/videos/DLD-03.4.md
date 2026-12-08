---
title: Tracing the four-bit carry
part: true
code: DLD-03.4
course: Digital Logic Design
lecture: 3
lecture_title: Signed arithmetic
idea: In four bits, 1111 + 0001 produces 0000 with a carry, although the signed sum of −1 and 1 fits.
youtube: ''
prev: DLD-03.3
next: DLD-04.1
tries:
- code: Question 1 of 5
  q: 'A turntable controller adds $0001$ to a four-bit two’s complement position of $1111$, starting with no incoming carry. Working from right to left, how many of the four columns send a carry to their left, including any carry that leaves the word? Enter the exact decimal count.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Start at the ones column. Its two input bits are both 1, so their sum is two, written $10$ in binary. Write the 0 in that column and pass a 1 to the left. At the twos column the inputs are 1 and 0, but the carry from the ones column contributes another 1. The total is two again. Write another 0 and pass another 1 to the left.


    The fours and eights columns each face the same calculation. Each has an original 1, a 0 from the added word, and a 1 arriving from its right. Both columns send a carry. There are therefore **4** columns that send one. The first three carries enter another column inside the word. The fourth leaves the eights column, which explains why counting only the connections between the four columns gives the tempting answer 3.


    Read the complete addition as unsigned and you get $15+1=16$, a 1 followed by four zeros. The low four bits are zero. Read the operands as signed instead and the very same four stored zeros correctly represent $-1+1=0$. A hardware adder can expose the carry leaving its last column even when the signed calculation fits exactly.

    '
- code: Question 2 of 5
  q: 'A four-bit dial adds $1101$ and $0001$ with no incoming carry. Number the columns $0,1,2,3$ starting at the right. Which column receives a carry of one but sends no carry onward? Enter the decimal column number.

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Look first at column zero. Both words end in one, giving a total of two. That column writes zero and sends the first carry. At column one the original bit in each word is zero. Add those two zeros and the incoming one. The total is one, which fits in that column, so the adder writes one there and sends zero onward. The carry stops in **column 1**.


    To check the trace, read $1101$ as unsigned thirteen. Adding one gives fourteen, or $1110$. Only the last two bits change, exactly what you expect when the last one clears and the zero to its left becomes one. Choosing column zero identifies where the carry begins. A column that stops a carry must first receive it, and column zero starts with its incoming carry explicitly cleared. The higher columns keep their original bits because they receive zero from column one.

    '
- code: Question 3 of 5
  q: 'A tester prints one carry-out bit immediately followed by the four stored sum bits, most significant first. It adds $1110$ and $0010$ with no incoming carry. What does it print? Enter exactly five binary digits in the stated order.

    '
  answer: '10000'
  accept:
    text:
    - '10000'
    - '0b10000'
    - 0B10000
  explain: 'The lowest column adds two zeros, so it writes zero and sends zero. In the twos column the input bits are both one. Their total is two units of that column, which leaves a zero there and sends one unit to the fours column. The fours column receives that one alongside its original one, and the same thing happens in the eights column. Each writes zero and passes a one left. The last of those carries occupies the first place in the tester’s printout. The complete record is **$10000$**.


    As an unsigned check, the input patterns read as fourteen and two. Their sum is sixteen, which has exactly those five binary digits. A printout of $00000$ might look plausible if you read the operands as signed $-2$ and $2$. Their signed sum really is zero, which explains the four stored zeros. The tester also prints the carry that actually leaves the last column.

    '
- code: Question 4 of 5
  q: 'Two four-bit additions start with no incoming carry. Test A adds $1011$ and $0101$. Test B adds $1011$ and $1011$. A probe can see only the carry-out wire. Can its reading distinguish the test with signed overflow from the test without it? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
  explain: 'Trace test A as an unsigned addition first. The patterns are eleven and five, totaling sixteen. The adder sends one out and keeps $0000$. In test B the unsigned total is $11+11=22$, so the adder also sends one out, this time keeping $0110$. The probe reads one on both tests. Its reading cannot tell you which test overflows as a signed addition, so the answer is **no**.


    Now account for the different signed outcomes. In test A the operands mean $-5$ and $5$ and the stored zero is exact. In test B they mean $-5$ and $-5$. The exact sum of $-10$ falls below the four-bit minimum of $-8$, and the stored sign has changed to zero. Saying yes because the negative pair produces a carry would overlook the carry produced by the canceling pair. To distinguish the tests you need information about the signs that the probe never sees.

    '
- code: Question 5 of 5
  q: 'A four-bit adder starts with no incoming carry. The first input is $1101$. A test record shows carry-out $1$ and stored sum $0010$, but the second input is missing. What was that input? Enter exactly four binary digits, most significant first.

    '
  answer: '0101'
  accept:
    text:
    - '0101'
    - '0b0101'
    - 0B0101
  explain: 'Read the carry and the stored bits together to recover the full unsigned total. The carry accounts for sixteen and $0010$ accounts for two, giving eighteen. The first input has unsigned value thirteen. The missing input must therefore supply $18-13=5$, which occupies four wires as **$0101$**.


    Test that word by following the carries forward. The two ones in the lowest column write zero and send one. The next pair is two zeros, which uses that carry to write one and sends nothing. At the fours place both words have a one, so a new carry starts. In the highest place it joins the one from $1101$, producing the recorded carry-out and the last stored zero. Subtracting thirteen from the stored two alone gives $-11$, which cannot be the unsigned value of any four-bit input. The missing sixteen in that calculation is the contribution of the recorded carry.

    '
---

Where does the extra one go when a four-bit adder adds $1111$ and $0001$? Follow the pencil-and-paper addition from right to left. A **carry** is a one passed to the next higher column when the total in the current column reaches two or three. It represents two units of the column it leaves, which is exactly one unit of the column it enters. Start with no carry coming in from the right. As you move down the table, take each new carry in from the row just above it.

| Column, starting at the right | Input bits | Carry in | Bit written | Carry sent left |
| --- | --- | --- | --- | --- |
| $0$ | $1,1$ | $0$ | $0$ | $1$ |
| $1$ | $1,0$ | $1$ | $0$ | $1$ |
| $2$ | $1,0$ | $1$ | $0$ | $1$ |
| $3$ | $1,0$ | $1$ | $0$ | $1$ |

The first pair of ones starts the carry. In each remaining column the incoming one joins the one already there. Every column writes zero, and the one from the last column leaves the four-bit word. This last bit is the **carry-out**. Reading the input patterns as unsigned gives $15+1=16$, so all five digits of the unsigned total make sense. The four stored digits are $0000$.

Where can you go wrong with the very same trace? If the inputs represent signed numbers, it is tempting to declare an error as soon as you see the carry-out. Read the signed operands first. Their values are $-1$ and $1$, and their sum is exactly zero. The adder takes the same steps either way. The signed interpretation tells you why the four stored zeros are already the complete answer to the signed calculation.

**Remember**

- Include the incoming carry when you total each column.
- Record the bit leaving the highest column separately from the four stored bits.
- Check signed overflow using the operand signs and the stored sign.
