---
title: Detecting signed addition overflow
part: true
code: DLD-03.3
course: Digital Logic Design
lecture: 3
lecture_title: Signed arithmetic
idea: Two’s complement addition overflows when same-sign operands produce a stored result with the opposite sign.
youtube: ''
prev: DLD-03.2
next: DLD-03.4
tries:
- code: Question 1 of 5
  q: 'A game keeps its score in four-bit two’s complement. The current score is $1010$, and the game adds a penalty encoded as $1101$, keeping only the four result bits. Does this addition cause signed overflow? Enter yes or no.

    '
  answer: 'yes'
  accept:
    text:
    - 'yes'
  explain: 'Both starting words have a 1 in the sign position, so both represent negative numbers. Add the words from the right. The ones column gives $0+1=1$, the twos column gives $1+0=1$, and the fours column gives $0+1=1$. In the last column $1+1$ writes a zero in the sign position and sends a carry beyond the four stored bits. The game stores $0111$, which reads as positive seven.


    Adding two negative numbers must give a negative mathematical result. The stored result has the opposite sign, so the answer is **yes**. You can confirm where the sum falls by decoding the original score as $-8+2=-6$ and the penalty as $-8+4+1=-3$. Their sum is $-9$. A four-bit signed score can reach down to $-8$, so the game has stepped one point below its lowest possible score.


    A tempting answer is “no” after checking that $0111$ is a perfectly valid four-bit score. Every four-bit pattern has a signed meaning. What matters is whether that meaning agrees with the sum of the two original scores. Hardware that adds signed quantities can compare the operand signs with the stored sign to flag exactly this kind of out-of-range result.

    '
- code: Question 2 of 5
  q: 'A four-bit two’s complement level is $0110$. The word added to it can be any four-bit word whose sign bit is $1$. Can any such choice cause signed overflow in the four-bit result? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
  explain: 'Read the first bit of each operand. The level has a zero there, and every allowed second word has a one there. The operands therefore have opposite signs. Adding a positive and a negative quantity puts their sum between the starting values. Both starting values already fit in the four-bit signed range, so the answer is **no** for every allowed choice.


    You can check the whole set using its endpoints. The initial level is six. The most negative word you can add is $1000$, or $-8$, taking the level to $-2$. The least negative is $1111$, or $-1$, taking it to $5$. Every possible result lies between $-2$ and $5$. It is tempting to flag the $-2$ result because the level began positive. That change tells you the negative input was larger in size than six. The new level still has a valid, exact signed representation.

    '
- code: Question 3 of 5
  q: 'A five-bit two’s complement tally starts at $01011$. Update 1 adds $00001$ once, and every later update does the same to the stored word. On which update does signed overflow first occur? Enter the decimal update number.

    '
  answer: '5'
  accept:
    num: 5
  explain: 'Decode the starting tally as $8+2+1=11$. Five-bit two’s complement has a largest positive value of $15$, represented by $01111$. Four increments take the tally through $12$, $13$, $14$ and $15$. That fourth update still gives the exact mathematical answer. The next addition asks for $16$ and stores $10000$, whose signed value is $-16$. Both operands in that addition have sign zero, while the stored sign is one. Overflow first occurs on **update 5**.


    A quick check is to work backward from the bit change. A string of four low ones must already be present for an increment to carry through all four places into the sign position. Reaching that string takes $15-11=4$ updates. The tempting answer of four counts the update that reaches the last legal value. It takes one further update to leave the range and produce the first wrong tally.

    '
- code: Question 4 of 5
  q: 'A tester logs four-bit two’s complement additions. The four stored sums are correct, but exactly one signed-overflow entry is wrong. Which row needs correction? Enter its decimal row number.


    | Row | First | Second | Stored | Overflow logged |

    | --- | --- | --- | --- | --- |

    | 1 | $0011$ | $0011$ | $0110$ | no |

    | 2 | $1011$ | $1101$ | $1000$ | no |

    | 3 | $1100$ | $1100$ | $1000$ | yes |

    | 4 | $0100$ | $0101$ | $1001$ | yes |

    '
  answer: '3'
  accept:
    num: 3
  explain: 'In row 1 both inputs begin with zero and so does the sum. The logged “no” agrees with the sign test. In row 2 both inputs begin with one and the sum still begins with one. Row 3 has exactly that same sequence of three sign bits, yet it carries a different overflow entry. In row 4 two positive inputs produce a word beginning with one, so its “yes” is justified. The entry to correct is **row 3**.


    The two middle rows provide a check in decimal. Row 2 adds $-5$ and $-3$, while row 3 adds $-4$ and $-4$. Each pair sums to $-8$, exactly the value of $1000$. It is easy to mark that pattern as an error because it is the result seen when positive seven is increased by one. The same stored pattern also represents a genuine sum at the lower endpoint. The operand signs tell you which situation produced it.

    '
- code: Question 5 of 5
  q: 'A five-bit two’s complement depth reading can start at any five-bit pattern. A test adds the fixed correction $11101$ once. For how many distinct starting patterns does the five-bit result have signed overflow? Enter the exact decimal count.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Read $11101$ with five signed weights. Its set positions give $-16+8+4+1=-3$. The correction moves the reading down by three, so concentrate on the lower endpoint, $-16$. Starting at $-13$ lands exactly on that endpoint and fits. Starting at $-14$, $-15$ or $-16$ asks the field to hold $-17$, $-18$ or $-19$. Each starting integer has exactly one five-bit encoding, giving **3 starting patterns**.


    You can see the sign test catch the same cases by looking at the stored words. The three starting words, in that order, are $10010$, $10001$ and $10000$. Adding the correction gives low words $01111$, $01110$ and $01101$. Two negative operands produce a word with sign zero each time. Counting four cases would include the start at $-13$. Its stored word is $10000$, whose sign still agrees with both operands and whose value is the exact sum.

    '
---

If two positive readings go into an addition, how can a negative reading come out? First decide how much space the result gets. In four-bit two’s complement the exact sum must lie between $-8$ and $7$ to fit. The **stored result** is the word you get by keeping the low bits of the sum up to the available width. **Signed overflow** occurs when the mathematical sum lies outside the range of values those bits can represent.

Suppose you have $0101$ credits and receive another $0011$. Start on the right. Adding the two ones gives binary $10$, so write zero and carry one to the next place. There the incoming one joins another one and produces a zero and another carry. The same thing happens in the fours place. The last carry lands in the sign position, giving the stored word $1000$. As ordinary numbers you added $5+3=8$, yet the four bits you kept represent $-8$.

You can detect this problem by looking at just three bits. Compare the signs of the two inputs. If they match, check whether the stored sign differs from theirs. Two nonnegative inputs that produce a negative word have crossed the top of the range. Two negative inputs that produce a nonnegative word have crossed the bottom. With one input of each sign, the sum lies between the two inputs, so it fits.

The check breaks if you compare the result with just one input. Adding $-2$ to $1$ gives $-1$. The result differs in sign from the positive input and is still exactly right.

**Remember**

- Use the width of the stored sum to find its signed range.
- For two operands of that same width, check their signs first.
- A change of sign signals overflow when the two input signs match.
