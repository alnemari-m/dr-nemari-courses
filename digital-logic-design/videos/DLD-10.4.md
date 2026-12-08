---
'title': 'Correcting a signed comparison'
'part': true
'code': 'DLD-10.4'
'course': 'Digital Logic Design'
'lecture': 10
'lecture_title': 'An arithmetic logic unit'
'idea': 'After A − B, the result’s sign bit XOR the overflow flag tells whether signed A is less than signed B.'
'youtube': ''
'prev': 'DLD-10.3'
'next': 'DLD-11.1'
'lab':
- 'type': 'guess'
  'prompt': |
    A four-bit controller subtracts $B=-5$ from $A=7$. Its result $1100$ has a high sign bit. Predict what
    the lamp marked **A colder than B** should do.
  'options':
  - |
    Light, because the stored difference has a high sign bit.
  - |
    Stay dark, because the subtraction wrapped past the positive limit.
  'reveal': |
    Put the two temperatures on a number line. Seven is warmer than negative five, so the colder lamp
    should stay dark. The exact subtraction gives twelve. Four signed bits cover negative eight through
    seven, which leaves twelve outside the range. The low four bits of twelve are $1100$. Read as a signed
    temperature difference, those same wires stand for negative four. The direction suggested by their
    sign is reversed.

    The overflow flag records the information lost in that wrap. Here the stored sign and overflow are
    both one. XORing them turns the comparison lamp off, which agrees with the number line. Following the
    sign wire alone would light the lamp for the warmer room. If the difference had fit, overflow would
    have been zero and the same XOR gate would have passed the sign bit through.
- 'type': 'circuit'
  'mode': 'play'
  'prompt': |
    A cold-room probe reads $0110$ after $A-B$ and overflow is high. Set **N** to the stored sign and
    **V** to overflow. Read **LT**, then visit the other three settings. With $N$ fixed, predict what each
    flip of $V$ will do to the lamp.
  'inputs':
  - 'N'
  - 'V'
  'gates':
  - 'id': 'lt'
    'type': 'XOR'
    'in':
    - 'N'
    - 'V'
  'outputs':
    'LT': 'lt'
  'explain': |
    Read the leftmost bit of $0110$. That zero is the sign bit of the stored difference. Now check the
    overflow probe. Its one tells you that the exact signed difference lay beyond the four-bit range and
    wrapped around to the opposite sign. The signed less-than circuit corrects the stored sign by taking
    its XOR with overflow. Here it gives $0\oplus1=1$, so the lamp should receive **1**.

    You can check the direction of the wrap with actual temperatures. Suppose $A$ was $-7$ and $B$ was
    $3$. Subtracting gives $-10$, two units below the smallest four-bit signed value, $-8$. Adding sixteen
    to see where the four result bits wrap puts you at $6$, or $0110$, exactly the observed pattern.
    Negative seven really is colder than three. In fact, an exact four-bit subtraction that overflowed and
    left $0110$ must have started with a difference of $-10$, since the other possibility, $6+16=22$,
    exceeds the greatest possible difference of fifteen.

    Answering 0 by copying the sign of $0110$ would reverse the temperature decision. In a controller, one
    XOR gate lets the comparison use the stored sign directly when overflow is low and invert it when
    overflow is high.

    In the rest of the table, a low overflow lets either sign pass through. Raising overflow reverses the
    lamp for either starting sign.
- 'type': 'choice'
  'prompt': |
    The controller now compares signed four-bit $A=1110$ and $B=1011$. Should the strict $A<B$ lamp light?
  'options':
  - |
    Yes. The magnitude of the first temperature is smaller.
  - |
    No. The first temperature is closer to zero and both are negative.
  'correct': 1
  'explain': |
    Give the highest bit weight negative eight in both operands. The first word has value negative eight
    plus four plus two, or negative two. The second has value negative eight plus two plus one, or
    negative five. Negative two is closer to zero, so it lies above negative five. The answer to the
    strict less-than question is **no**.

    Follow the subtraction to check the lamp through its actual circuit. Subtracting negative five from
    negative two gives positive three, stored as $0011$. That value fits the four-bit signed range, so
    overflow is zero. The high result bit is also zero. Their XOR is zero and the lamp stays dark. Saying
    yes because two is smaller than five would compare the magnitudes after dropping both minus signs. For
    negative values, the larger magnitude puts a value farther below zero.
- 'type': 'bits'
  'prompt': |
    Subtract signed four-bit $B=1100$ from $A=0101$. Set the two **inputs** of the comparison XOR, stored
    sign $N$ first and signed overflow $V$ second.
  'width': 2
  'answer': '11'
  'show': 'none'
  'explain': |
    Decode the operands before reading the flags. The first operand is positive five and the second is
    negative four. Subtracting gives $5-(-4)=9$. The four result wires show $1001$. Their most significant
    bit is one, so the sign flag supplied to the XOR is high. Nine lies above the largest signed four-bit
    value, seven, so the overflow flag is high as well. The two XOR input levels are $11$.

    As a second check, apply the subtraction sign test. The operands have opposite signs, and the stored
    result has changed sign relative to the positive first operand. That combination signals overflow. A
    tempting answer is $00$, since the mathematical difference is positive and the signed less-than lamp
    stays dark. Those facts describe the sign of the exact difference and the final comparison. The
    question asks for the two physical flags whose XOR produces that dark lamp.
- 'type': 'grid'
  'prompt': |
    Both subtractions left $0101$ in the register. The operands are signed four-bit words. Set overflow
    for each trial, then decide what the strict $A<B$ lamp reads.
  'head':
  - 'Trial'
  - 'A'
  - 'B'
  - 'Stored difference'
  - 'Overflow'
  - 'A < B'
  'rows':
  - - '1'
    - '0011'
    - '1110'
    - '0101'
    - '?'
    - '?'
  - - '2'
    - '1011'
    - '0110'
    - '0101'
    - '?'
    - '?'
  'values': '01'
  'answer': '0011'
  'explain': |
    Both stored words start with zero, so both sign flags are low. For the first trial the operands are
    positive three and negative two. The exact difference is five, which fits at this width, giving a low
    overflow flag. The comparison wire reads zero XOR zero, or zero. You can confirm that directly on a
    number line because three is greater than negative two.

    For the second trial the operands are negative five and positive six. Their exact difference is
    negative eleven, below the lower limit of negative eight. Keeping four bits wraps it to five and
    raises the overflow flag. Now the comparison wire reads zero XOR one, or one, agreeing that negative
    five is less than six. The two readings form $01$. Reporting $00$ would use the identical stored signs
    twice and discard the one flag that distinguishes an exact five from a wrapped negative eleven.
- 'type': 'input'
  'prompt': |
    Hold $A=-5$ while $B$ runs through all sixteen four-bit signed values. One lamp shows the stored sign
    of $A-B$. Another shows sign XOR overflow. For how many values of $B$ do the lamps disagree?
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    XOR with zero preserves a bit and XOR with one reverses it. The two versions of the comparator
    therefore disagree exactly on trials that overflow. As $B$ runs from negative eight through positive
    seven, the exact difference $-5-B$ runs from positive three down to negative twelve. The upper end
    fits comfortably in four signed bits. Check the lower end against the smallest representable value,
    negative eight.

    At $B=3$ the exact difference is negative eight and still fits. The next four values of $B$, namely
    four, five, six and seven, produce differences from negative nine through negative twelve. Each wraps
    to a stored word with a zero sign bit even though the first operand is smaller. Connecting the
    overflow correction changes all four of those decisions, for a count of **4**. Counting five would
    include the boundary trial where the difference equals negative eight. Its sign bit already reports
    the correct ordering.
- 'type': 'explain'
  'prompt': |
    Two cold-room trials leave the same result word but call for opposite colder-than decisions. Use the
    trials with result $0101$ to explain to the installer which two wires belong on the comparison gate
    and why.
  'rubric':
  - |
    I decoded both signed operand pairs and checked the ordering directly.
  - |
    I explained which exact difference fits in four bits and which wraps.
  - |
    I traced sign and overflow through XOR and gave the lamp reading for each trial.
---

If the sign bit of a subtraction result is high, must the first signed operand be smaller? The exact difference is negative whenever $A<B$. The difficulty is that the ALU keeps a fixed number of bits. A difference outside the signed range wraps around and the stored result can have the opposite sign.

The **sign flag** $N$ is the most significant bit of the stored difference. The **signed overflow flag** $V$ is one when the exact difference cannot fit at that width. For subtraction this happens when the operands have opposite signs and the stored result has a different sign from $A$. The **signed less-than** decision is $N\oplus V$. If the difference fits, $V=0$ and the XOR passes the stored sign. If it overflows, $V=1$ and the XOR flips that sign back.

Try $A=0111$ and $B=1011$ in four bits. Read them as signed values and you get seven and negative five, so the exact difference is $7-(-5)=12$. Four signed bits cover negative eight through positive seven. Keeping the low four bits gives $1100$, whose sign bit is one. The positive operand $A$ and the negative operand $B$ have opposite signs, and the stored result looks negative. The overflow flag therefore goes high. The less-than wire reads $1\oplus1=0$, agreeing with the order of seven and negative five.

Copying the high bit of $1100$ directly would make this comparison come out backward. You can also check the rule at equality. The exact difference is then zero, both flags are low and the strict less-than wire stays low.

### Remember

- Subtract in the order $A-B$ to test whether $A<B$.
- Use overflow for the signed subtraction at the chosen width.
- XOR leaves the sign alone when the answer fits and reverses it when it wraps.
