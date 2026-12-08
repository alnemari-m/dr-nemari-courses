---
title: Correcting a signed comparison
part: true
code: DLD-10.4
course: Digital Logic Design
lecture: 10
lecture_title: An arithmetic logic unit
idea: After A − B, the result’s sign bit XOR the overflow flag tells whether signed A is less than signed B.
youtube: ''
prev: DLD-10.3
next: DLD-11.1
tries:
- code: Question 1 of 5
  q: 'A cold-room controller compares two four-bit two''s complement temperatures by subtracting $B$ from $A$. A probe on its ALU shows a four-bit result of $0110$ and a signed overflow flag of 1. What logic level, 0 or 1, should the controller send to the lamp that lights when $A$ is colder than $B$?

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Read the leftmost bit of $0110$. That zero is the sign bit of the stored difference. Now check the overflow probe. Its one tells you that the exact signed difference lay beyond the four-bit range and wrapped around to the opposite sign. The signed less-than circuit corrects the stored sign by taking its XOR with overflow. Here it gives $0\oplus1=1$, so the lamp should receive **1**.


    You can check the direction of the wrap with actual temperatures. Suppose $A$ was $-7$ and $B$ was $3$. Subtracting gives $-10$, two units below the smallest four-bit signed value, $-8$. Adding sixteen to see where the four result bits wrap puts you at $6$, or $0110$, exactly the observed pattern. Negative seven really is colder than three. In fact, an exact four-bit subtraction that overflowed and left $0110$ must have started with a difference of $-10$, since the other possibility, $6+16=22$, exceeds the greatest possible difference of fifteen.


    Answering 0 by copying the sign of $0110$ would reverse the temperature decision. In a controller, one XOR gate lets the comparison use the stored sign directly when overflow is low and invert it when overflow is high.

    '
- code: Question 2 of 5
  q: 'A four-bit controller reads signed two''s complement inputs $A=1110$ and $B=1011$. It subtracts $B$ from $A$ for a strict signed comparison. Should its $A<B$ lamp light? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'Give the highest bit weight negative eight in both operands. The first word has value negative eight plus four plus two, or negative two. The second has value negative eight plus two plus one, or negative five. Negative two is closer to zero, so it lies above negative five. The answer to the strict less-than question is **no**.


    Follow the subtraction to check the lamp through its actual circuit. Subtracting negative five from negative two gives positive three, stored as $0011$. That value fits the four-bit signed range, so overflow is zero. The high result bit is also zero. Their XOR is zero and the lamp stays dark. Saying yes because two is smaller than five would compare the magnitudes after dropping both minus signs. For negative values, the larger magnitude puts a value farther below zero.

    '
- code: Question 3 of 5
  q: 'A four-bit ALU subtracts signed $B=1100$ from signed $A=0101$. What reaches the inputs of its signed less-than XOR? Enter exactly two bits in sign-flag, overflow-flag order.

    '
  answer: '11'
  accept:
    text:
    - '11'
    - '0b11'
    - 0B11
  explain: 'Decode the operands before reading the flags. The first operand is positive five and the second is negative four. Subtracting gives $5-(-4)=9$. The four result wires show $1001$. Their most significant bit is one, so the sign flag supplied to the XOR is high. Nine lies above the largest signed four-bit value, seven, so the overflow flag is high as well. The two XOR input levels are $11$.


    As a second check, apply the subtraction sign test. The operands have opposite signs, and the stored result has changed sign relative to the positive first operand. That combination signals overflow. A tempting answer is $00$, since the mathematical difference is positive and the signed less-than lamp stays dark. Those facts describe the sign of the exact difference and the final comparison. The question asks for the two physical flags whose XOR produces that dark lamp.

    '
- code: Question 4 of 5
  q: 'Two signed four-bit comparisons both leave the stored difference $0101$. Trial one uses $(A,B)=(0011,1110)$ and trial two uses $(1011,0110)$. What does the $A<B$ output show on the two trials? Enter exactly two bits, first trial on the left.

    '
  answer: '01'
  accept:
    text:
    - '01'
    - '0b01'
    - 0B01
  explain: 'Both stored words start with zero, so both sign flags are low. For the first trial the operands are positive three and negative two. The exact difference is five, which fits at this width, giving a low overflow flag. The comparison wire reads zero XOR zero, or zero. You can confirm that directly on a number line because three is greater than negative two.


    For the second trial the operands are negative five and positive six. Their exact difference is negative eleven, below the lower limit of negative eight. Keeping four bits wraps it to five and raises the overflow flag. Now the comparison wire reads zero XOR one, or one, agreeing that negative five is less than six. The two readings form $01$. Reporting $00$ would use the identical stored signs twice and discard the one flag that distinguishes an exact five from a wrapped negative eleven.

    '
- code: Question 5 of 5
  q: 'A four-bit signed comparator holds $A=-5$ while $B$ takes every four-bit two''s complement value once. It first uses the stored sign of $A-B$ alone, then uses sign XOR signed overflow. For how many values of $B$ do the two decisions differ? Enter a decimal count.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'XOR with zero preserves a bit and XOR with one reverses it. The two versions of the comparator therefore disagree exactly on trials that overflow. As $B$ runs from negative eight through positive seven, the exact difference $-5-B$ runs from positive three down to negative twelve. The upper end fits comfortably in four signed bits. Check the lower end against the smallest representable value, negative eight.


    At $B=3$ the exact difference is negative eight and still fits. The next four values of $B$, namely four, five, six and seven, produce differences from negative nine through negative twelve. Each wraps to a stored word with a zero sign bit even though the first operand is smaller. Connecting the overflow correction changes all four of those decisions, for a count of **4**. Counting five would include the boundary trial where the difference equals negative eight. Its sign bit already reports the correct ordering.

    '
---

If the sign bit of a subtraction result is high, must the first signed operand be smaller? The exact difference is negative whenever $A<B$. The difficulty is that the ALU keeps a fixed number of bits. A difference outside the signed range wraps around and the stored result can have the opposite sign.

The **sign flag** $N$ is the most significant bit of the stored difference. The **signed overflow flag** $V$ is one when the exact difference cannot fit at that width. For subtraction this happens when the operands have opposite signs and the stored result has a different sign from $A$. The **signed less-than** decision is $N\oplus V$. If the difference fits, $V=0$ and the XOR passes the stored sign. If it overflows, $V=1$ and the XOR flips that sign back.

Try $A=0111$ and $B=1011$ in four bits. Read them as signed values and you get seven and negative five, so the exact difference is $7-(-5)=12$. Four signed bits cover negative eight through positive seven. Keeping the low four bits gives $1100$, whose sign bit is one. The positive operand $A$ and the negative operand $B$ have opposite signs, and the stored result looks negative. The overflow flag therefore goes high. The less-than wire reads $1\oplus1=0$, agreeing with the order of seven and negative five.

Copying the high bit of $1100$ directly would make this comparison come out backward. You can also check the rule at equality. The exact difference is then zero, both flags are low and the strict less-than wire stays low.

### Remember

- Subtract in the order $A-B$ to test whether $A<B$.
- Use overflow for the signed subtraction at the chosen width.
- XOR leaves the sign alone when the answer fits and reverses it when it wraps.
