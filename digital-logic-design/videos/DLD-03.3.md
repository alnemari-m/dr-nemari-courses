---
'title': 'Detecting signed addition overflow'
'part': true
'code': 'DLD-03.3'
'course': 'Digital Logic Design'
'lecture': 3
'lecture_title': 'Signed arithmetic'
'idea': 'Two’s complement addition overflows when same-sign operands produce a stored result with the opposite sign.'
'youtube': ''
'prev': 'DLD-03.2'
'next': 'DLD-03.4'
'lab':
- 'type': 'guess'
  'prompt': |
    A four-bit signed counter holds $0101$ credits and receives $0011$ more. Predict what its four stored bits will mean and what its signed-overflow light should do.
  'options':
  - |
    They will mean $-8$, with the light on.
  - |
    They will mean $-8$, with the light off.
  - |
    They will mean $+7$, with the light on.
  'reveal': |
    The stored word means $-8$, and the light should come on. Follow the ones from the right edge. One plus one writes zero and sends a carry. In the next two positions the carry meets another one, so each writes zero and passes a carry left. The sign position receives the last carry and writes one. The four stored digits are $1000$. Their leading one has weight $-8$.

    Check the transaction in credits. Five credits plus three credits makes eight, one above the largest signed value the counter can hold. Two positive amounts have produced a negative display, which is enough to flag the overflow. Predicting that the display stops at seven assumes the counter clamps the balance to its maximum. Keeping the low four sum bits gives it a different behavior. Leaving the light off because no carry left the word would also miss this error.
- 'type': 'grid'
  'prompt': |
    The game adds a four-bit score of $1010$ to a penalty of $1101$. Fill the four stored sum bits from left to right. In the last cell set the signed-overflow flag to $1$ for yes or $0$ for no.
  'head':
  - 'Score'
  - 'Penalty'
  - 'Sum 3'
  - 'Sum 2'
  - 'Sum 1'
  - 'Sum 0'
  - 'Overflow'
  'rows':
  - - '1010'
    - '1101'
    - '?'
    - '?'
    - '?'
    - '?'
    - '?'
  'values': '01'
  'answer': '01111'
  'explain': |
    Both starting words have a 1 in the sign position, so both represent negative numbers. Add the words from the right. The ones column gives $0+1=1$, the twos column gives $1+0=1$, and the fours column gives $0+1=1$. In the last column $1+1$ writes a zero in the sign position and sends a carry beyond the four stored bits. The game stores $0111$, which reads as positive seven.

    Adding two negative numbers must give a negative mathematical result. The stored result has the opposite sign, so set the overflow cell to **one** after the four sum bits. You can confirm where the sum falls by decoding the original score as $-8+2=-6$ and the penalty as $-8+4+1=-3$. Their sum is $-9$. A four-bit signed score can reach down to $-8$, so the game has stepped one point below its lowest possible score.

    A tempting answer is “no” after checking that $0111$ is a perfectly valid four-bit score. Every four-bit pattern has a signed meaning. What matters is whether that meaning agrees with the sum of the two original scores. Hardware that adds signed quantities can compare the operand signs with the stored sign to flag exactly this kind of out-of-range result.
- 'type': 'choice'
  'prompt': |
    Start again at $0110$ in four-bit two’s complement. This time you can add **any** four-bit word beginning with $1$. Can you make signed overflow happen?
  'options':
  - |
    Yes, by choosing a word large enough in magnitude to change the sign of the level.
  - |
    No, every permitted sum fits between the two starting values.
  'correct': 1
  'explain': |
    Read the first bit of each operand. The level has a zero there, and every allowed second word has a one there. The operands therefore have opposite signs. Adding a positive and a negative quantity puts their sum between the starting values. Both starting values already fit in the four-bit signed range, so the answer is **no** for every allowed choice.

    You can check the whole set using its endpoints. The initial level is six. The most negative word you can add is $1000$, or $-8$, taking the level to $-2$. The least negative is $1111$, or $-1$, taking it to $5$. Every possible result lies between $-2$ and $5$. It is tempting to flag the $-2$ result because the level began positive. That change tells you the negative input was larger in size than six. The new level still has a valid, exact signed representation.
- 'type': 'input'
  'prompt': |
    A five-bit two’s complement tally starts at $01011$. Update 1 adds $00001$ once, and every later update does the same to the stored word. On which update does signed overflow first occur? Enter the decimal update number.
  'answer': '5'
  'accept':
    'num': 5
  'explain': |
    Decode the starting tally as $8+2+1=11$. Five-bit two’s complement has a largest positive value of $15$, represented by $01111$. Four increments take the tally through $12$, $13$, $14$ and $15$. That fourth update still gives the exact mathematical answer. The next addition asks for $16$ and stores $10000$, whose signed value is $-16$. Both operands in that addition have sign zero, while the stored sign is one. Overflow first occurs on **update 5**.

    A quick check is to work backward from the bit change. A string of four low ones must already be present for an increment to carry through all four places into the sign position. Reaching that string takes $15-11=4$ updates. The tempting answer of four counts the update that reaches the last legal value. It takes one further update to leave the range and produce the first wrong tally.
- 'type': 'grid'
  'prompt': |
    These four-bit sums were recorded correctly. Audit the tester’s overflow log. Mark **Change?** with $1$ if that row’s flag needs correcting and $0$ if it can stand.
  'head':
  - 'Row'
  - 'First'
  - 'Second'
  - 'Stored'
  - 'Logged'
  - 'Change?'
  'rows':
  - - '1'
    - '0011'
    - '0011'
    - '0110'
    - '0'
    - '?'
  - - '2'
    - '1011'
    - '1101'
    - '1000'
    - '0'
    - '?'
  - - '3'
    - '1100'
    - '1100'
    - '1000'
    - '1'
    - '?'
  - - '4'
    - '0100'
    - '0101'
    - '1001'
    - '1'
    - '?'
  'values': '01'
  'answer': '0010'
  'explain': |
    In row 1 both inputs begin with zero and so does the sum. The logged zero agrees with the sign test. In row 2 both inputs begin with one and the sum still begins with one. Row 3 has exactly that same sequence of three sign bits, yet it carries a different overflow entry. In row 4 two positive inputs produce a word beginning with one, so its logged one is justified. Only **row 3** needs correcting, so the Change column reads $0010$.

    The two middle rows provide a check in decimal. Row 2 adds $-5$ and $-3$, while row 3 adds $-4$ and $-4$. Each pair sums to $-8$, exactly the value of $1000$. It is easy to mark that pattern as an error because it is the result seen when positive seven is increased by one. The same stored pattern also represents a genuine sum at the lower endpoint. The operand signs tell you which situation produced it.
- 'type': 'input'
  'prompt': |
    A five-bit two’s complement depth reading can start at any five-bit pattern. A test adds the fixed correction $11101$ once. For how many distinct starting patterns does the five-bit result have signed overflow? Enter the exact decimal count.
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    Read $11101$ with five signed weights. Its set positions give $-16+8+4+1=-3$. The correction moves the reading down by three, so concentrate on the lower endpoint, $-16$. Starting at $-13$ lands exactly on that endpoint and fits. Starting at $-14$, $-15$ or $-16$ asks the field to hold $-17$, $-18$ or $-19$. Each starting integer has exactly one five-bit encoding, giving **3 starting patterns**.

    You can see the sign test catch the same cases by looking at the stored words. The three starting words, in that order, are $10010$, $10001$ and $10000$. Adding the correction gives low words $01111$, $01110$ and $01101$. Two negative operands produce a word with sign zero each time. Counting four cases would include the start at $-13$. Its stored word is $10000$, whose sign still agrees with both operands and whose value is the exact sum.
- 'type': 'explain'
  'prompt': |
    Two four-bit runs both store $1000$. One adds $0101$ and $0011$. The other adds $1100$ and $1100$. Teach a partner how to decide which run should raise the signed-overflow flag, even though the display looks identical.
  'rubric':
  - |
    I decoded both pairs and compared their exact sums with the four-bit signed range.
  - |
    I gave the flag for each run and used the operand signs and stored sign to justify it.
  - |
    I explained why the same stored word represents the exact sum in only one run.
---

If two positive readings go into an addition, how can a negative reading come out? First decide how much space the result gets. In four-bit two’s complement the exact sum must lie between $-8$ and $7$ to fit. The **stored result** is the word you get by keeping the low bits of the sum up to the available width. **Signed overflow** occurs when the mathematical sum lies outside the range of values those bits can represent.

Suppose you have $0101$ credits and receive another $0011$. Start on the right. Adding the two ones gives binary $10$, so write zero and carry one to the next place. There the incoming one joins another one and produces a zero and another carry. The same thing happens in the fours place. The last carry lands in the sign position, giving the stored word $1000$. As ordinary numbers you added $5+3=8$, yet the four bits you kept represent $-8$.

You can detect this problem by looking at just three bits. Compare the signs of the two inputs. If they match, check whether the stored sign differs from theirs. Two nonnegative inputs that produce a negative word have crossed the top of the range. Two negative inputs that produce a nonnegative word have crossed the bottom. With one input of each sign, the sum lies between the two inputs, so it fits.

The check breaks if you compare the result with just one input. Adding $-2$ to $1$ gives $-1$. The result differs in sign from the positive input and is still exactly right.

**Remember**

- Use the width of the stored sum to find its signed range.
- For two operands of that same width, check their signs first.
- A change of sign signals overflow when the two input signs match.
