---
title: Following a ripple carry
part: true
code: DLD-09.3
course: Digital Logic Design
lecture: 9
lecture_title: Binary arithmetic circuits
idea: When adding 0001 to 0111, the carry from the lowest bit ripples through the next two stages to the sign bit.
youtube: ''
prev: DLD-09.2
next: DLD-09.4
tries:
- code: Question 1 of 5
  q: 'A four-bit seat counter uses a ripple adder to add $0001$ to $0111$, with zero carry into bit 0. A test lamp is attached to the carry out of each bit, including the carry out of bit 3. Once the addition settles, how many of the four carry lamps are lit?

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Begin at bit 0, the rightmost column, because its carry input is the one supplied from outside the adder. Its two operand bits are both one. Their total is two, so bit 0 puts zero on its sum wire and one on its carry wire. That high carry lights the first lamp and also supplies one unit to bit 1. To trace the remaining wires on paper, copy each carry out into the next row''s carry-in box before doing that addition.


    | Bit | Operand bits | Carry in | Sum | Carry out |

    | --- | --- | --- | --- | --- |

    | 0 | 1 and 1 | 0 | 0 | 1 |

    | 1 | 1 and 0 | 1 | 0 | 1 |

    | 2 | 1 and 0 | 1 | 0 | 1 |

    | 3 | 0 and 0 | 1 | 1 | 0 |


    Bits 1 and 2 each start with a one and receive another one, so each sends a carry on to the next column. Bit 3 receives that carry with both its own operand bits low. Its sum wire goes high and the chain stops there. Reading the carry-out column gives **3** lit lamps.


    An answer of 4 counts the carry entering bit 3 as though it also left bit 3. Check the arithmetic in decimal. Seven plus one reaches eight, which needs the bit with weight eight but no bit with weight sixteen. In a ripple adder, each full adder''s carry-out wire physically feeds the next column, so an increment can affect a bit several places away.

    '
- code: Question 2 of 5
  q: 'A cover hides the upper two stages of a four-bit ripple adder. The low two bits of the operands are $10$ and $11$, and carry into bit zero is low. What level reaches the carry input of bit two? Enter exactly one bit.

    '
  answer: '1'
  accept:
    text:
    - '1'
    - '0b1'
    - 0B1
  explain: 'Work only with the two columns you can see. At bit zero the operand bits are zero and one. The external carry adds nothing, so the sum is one and the carry into bit one is zero. At bit one the operands both supply a one. Together they make two units of that column, giving a sum bit of zero and a carry out of one. That wire runs straight to the carry input of bit two, so the probe there reads $1$.


    As a check, the visible pieces of the operands are worth two and three. Their total of five needs a unit in the fours place, just above the two visible sum bits. Guessing zero from the first column alone overlooks the pair formed in the second column. You can determine this carry even with the cover in place because neither upper stage feeds a carry back toward the right.

    '
- code: Question 3 of 5
  q: 'A six-bit ripple adder increments $101011$ by adding $000001$ with external carry zero. Number the bits from zero at the right. Which stage first receives a high carry and sends a low carry onward? Enter the decimal stage index.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'At bit zero the increment supplies a one alongside the low bit of the original word, also a one. This stage starts the carry and writes zero in the units place. At bit one the original word has another one. The increment has a zero here, but the arriving carry supplies the second unit. Bit one therefore writes zero and sends a high carry on to bit two.


    The original word has a zero at bit two, as does the increment. The carry arriving there is the only unit. It goes straight into the sum for that position and the carry out falls to zero. The stage index is **2**. Bit one is an easy answer to pick if you look for the last stage that passes a high carry. The question asks for the stage that receives that last high carry and uses it to fill an empty sum position.

    '
- code: Question 4 of 5
  q: 'A four-bit ripple adder holds $A=1010$ and $B=0101$. Only the external carry into bit zero changes, from zero to one. How many of the four sum wires have different levels in the two settled readings? Enter a decimal wire count.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Line up the two operand words. Every column contains one high operand and one low operand. In the first reading, the bottom column therefore makes a sum of one with no carry. Each succeeding column sees the same situation. All four sum wires read high. For the second reading the added unit at bit zero makes a pair in that column. Its sum falls to zero and a carry reaches bit one.


    The same argument now applies at every higher stage. Each arriving carry finds one high operand, makes a pair and leaves a zero in that sum position. The four sum wires go from $1111$ to $0000$, so **4** change level. The final carry out also changes level. Counting it would give five changed outputs across the whole adder, but the question counts only the four wires that hold the result word.

    '
- code: Question 5 of 5
  q: 'A four-bit ripple adder adds $0101$ and $0011$ with external carry zero. A broken connection forces the carry input of bit two to zero. All other connections work. What faulty sum word appears? Enter exactly four bits, highest weight on the left.

    '
  answer: '0100'
  accept:
    text:
    - '0100'
    - '0b0100'
    - 0B0100
  explain: 'The fault lies above the lowest two sum positions, so trace those positions normally. Bit zero adds two ones, writes zero and sends a carry. Bit one has operands zero and one. The arriving carry makes another pair, so bit one also writes zero and tries to send a carry. At the broken connection bit two actually receives zero.


    Now look at the upper bits of the original operands. At bit two they are one and zero. With the forced carry input low, this gives a sum of one and no carry. At bit three all three inputs are zero. Reading back from bit three to bit zero gives $0100$. The healthy sum $1000$ is the result of adding five and three with the connection intact. Losing the unit headed into bit two removes four from that healthy result, which independently accounts for the four shown by the faulty adder.

    '
---

Why does adding $0001$ to $0111$ change the leftmost sum bit when neither operand has a one there? Start at the right of the addition. You know the two bits in that column and the external carry input, so you can settle its arithmetic before moving left. Each pair you make supplies one unit to the next column.

A **stage** is the full adder that handles one bit position. In a **ripple-carry adder**, the carry output of one stage feeds the carry input of the next higher stage. Write $C_i$ for the carry entering bit $i$. The carry leaving that bit is $C_{i+1}$. For example, the wire marked $C_2$ leaves bit one and enters bit two. Its value goes in both boxes when you trace those stages on paper.

| Bit, starting at the right | Operand bits | Carry in | Sum | Carry out |
| --- | --- | --- | --- | --- |
| 0 | 1 and 1 | 0 | 0 | 1 |
| 1 | 1 and 0 | 1 | 0 | 1 |
| 2 | 1 and 0 | 1 | 0 | 1 |
| 3 | 0 and 0 | 1 | 1 | 0 |

Bit zero starts the carry. Each of the next two stages already has one operand high, so the arriving unit makes a new pair. At bit three the arriving unit stands alone. Read the sum column from bottom to top to get $1000$. In unsigned arithmetic that is eight, exactly one more than seven.

The tempting mistake is to skip the leftmost stage because its operands are both zero. That stage receives a carry and contributes the one in the sign-bit position. A separate wire carries the zero that leaves the block.

### Remember

- Trace from the lowest weight toward the highest.
- Copy each carry out into the next stage's carry input.
- Keep the sum at the top stage separate from the carry leaving it.
