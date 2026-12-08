---
'title': 'Following a ripple carry'
'part': true
'code': 'DLD-09.3'
'course': 'Digital Logic Design'
'lecture': 9
'lecture_title': 'Binary arithmetic circuits'
'idea': 'When adding 0001 to 0111, the carry from the lowest bit ripples through the next two stages to the sign bit.'
'youtube': ''
'prev': 'DLD-09.2'
'next': 'DLD-09.4'
'lab':
- 'type': 'guess'
  'prompt': |
    A four-bit counter shows $0011$. You add $0001$. Neither operand has a one in the fours place. Predict
    what that sum lamp will do once the wires settle.
  'options':
  - |
    Stay dark because the two local operand bits are zero.
  - |
    Stay dark because a carry can reach only the adjacent stage.
  - |
    Light because the adjacent stage can pass a carry to it.
  'reveal': |
    Start at the units lamp. The counter has one unit there and you have supplied another, so the units
    stage sends a pair to the twos stage. There it meets the one already in the twos place. Those two twos
    make a four. Both operands had a zero in the fours place, yet the carry arriving from the twos stage
    lights the fours lamp. The settled word reads $0100$, just what you would expect from three plus one.

    Guessing that only the adjacent lamp can change gets the first connection right. Each carry wire does
    reach just one neighbor. That neighbor also has a carry output of its own, so it can affect the
    following stage. A local pair of zeros stops an incoming carry by keeping it as a sum bit. This is
    exactly what happens at the fours stage in this counter.
- 'type': 'circuit'
  'mode': 'play'
  'prompt': |
    Lift the cover on the low two stages only. $B=11$ in those stages and the external carry is zero. Set
    the visible $A$ switches to $10$ and predict **C2**, the wire entering the covered stage. Try every
    $A$ and look for the first time the two sum lamps wrap to zero.
  'inputs':
  - 'A1'
  - 'A0'
  'gates':
  - 'id': 'c1'
    'type': 'BUF'
    'in':
    - 'A0'
  - 'id': 's0'
    'type': 'NOT'
    'in':
    - 'A0'
  - 'id': 's1'
    'type': 'XNOR'
    'in':
    - 'A1'
    - 'c1'
  - 'id': 'c2'
    'type': 'OR'
    'in':
    - 'A1'
    - 'c1'
  'outputs':
    'C2': 'c2'
    'S1': 's1'
    'S0': 's0'
  'explain': |
    Work only with the two columns you can see. At bit zero the operand bits are zero and one. The
    external carry adds nothing, so the sum is one and the carry into bit one is zero. At bit one the
    operands both supply a one. Together they make two units of that column, giving a sum bit of zero and
    a carry out of one. That wire runs straight to the carry input of bit two, so the probe there reads
    $1$.

    As a check, the visible pieces of the operands are worth two and three. Their total of five needs a
    unit in the fours place, just above the two visible sum bits. Guessing zero from the first column
    alone overlooks the pair formed in the second column. You can determine this carry even with the cover
    in place because neither upper stage feeds a carry back toward the right.

    The OR gate on C2 makes sense here because the fixed operand already supplies a one at bit one. Either
    A1 or the carry from below can complete that pair. The fixed operand contributes three across its two
    positions. As you dial the visible operand from zero through three, the totals are three, four, five
    and six. The two low lamps wrap on four, and C2 stays high on the last three settings.
- 'type': 'grid'
  'prompt': |
    The seat counter adds $0111+0001$ with zero carry into bit zero. Fill sum and carry out, starting at
    the **rightmost** stage in the first row. Each carry you enter feeds the next row. How many carry-out
    lamps did you light?
  'head':
  - 'Bit'
  - 'A'
  - 'B'
  - 'Sum'
  - 'Carry out'
  'rows':
  - - '0'
    - '1'
    - '1'
    - '?'
    - '?'
  - - '1'
    - '1'
    - '0'
    - '?'
    - '?'
  - - '2'
    - '1'
    - '0'
    - '?'
    - '?'
  - - '3'
    - '0'
    - '0'
    - '?'
    - '?'
  'values': '01'
  'answer': '01010110'
  'explain': |
    Bit zero has both operand wires high. With no carry arriving, its two units make a pair, so write zero
    under sum and one under carry out. At bit one the operands contribute one unit. The carry from bit
    zero brings a second unit, so write the same two entries again. Bit two repeats that calculation. Bit
    three receives one unit and has two empty operand positions. Its sum lamp lights and its carry lamp
    stays dark.

    Read just the carry-out cells down the table. Three lamps are lit. A count of four usually means the
    carry arriving at bit three was also counted as leaving it. Read the sum cells in the other direction,
    highest weight first, and you get $1000$. Seven plus one reaches eight. A carry leaving the top stage
    would represent another sixteen seats, which the original count cannot supply.
- 'type': 'input'
  'prompt': |
    A six-bit adder increments $101011$ by $000001$, with external carry zero. Starting at bit zero on the
    right, which stage first **receives** a high carry and **sends** a low carry? Enter the stage index.
  'answer': '2'
  'accept':
    'num': 2
  'explain': |
    At bit zero the increment supplies a one alongside the low bit of the original word, also a one. This
    stage starts the carry and writes zero in the units place. At bit one the original word has another
    one. The increment has a zero here, but the arriving carry supplies the second unit. Bit one therefore
    writes zero and sends a high carry on to bit two.

    The original word has a zero at bit two, as does the increment. The carry arriving there is the only
    unit. It goes straight into the sum for that position and the carry out falls to zero. The stage index
    is **2**. Bit one is an easy answer to pick if you look for the last stage that passes a high carry.
    The question asks for the stage that receives that last high carry and uses it to fill an empty sum
    position.
- 'type': 'input'
  'prompt': |
    Hold $A=1010$ and $B=0101$. Switch just the external carry from zero to one. Comparing the two settled
    words, how many of the four **sum wires** change level?
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    Line up the two operand words. Every column contains one high operand and one low operand. In the
    first reading, the bottom column therefore makes a sum of one with no carry. Each succeeding column
    sees the same situation. All four sum wires read high. For the second reading the added unit at bit
    zero makes a pair in that column. Its sum falls to zero and a carry reaches bit one.

    The same argument now applies at every higher stage. Each arriving carry finds one high operand, makes
    a pair and leaves a zero in that sum position. The four sum wires go from $1111$ to $0000$, so **4**
    change level. The final carry out also changes level. Counting it would give five changed outputs
    across the whole adder, but the question counts only the four wires that hold the result word.
- 'type': 'bits'
  'prompt': |
    The board adds $0101+0011$ with external carry zero. A broken link clamps the **input** carry of bit
    two to zero. The other links work. Set the four faulty sum lamps, highest weight on the left.
  'width': 4
  'answer': '0100'
  'show': 'none'
  'explain': |
    The fault lies above the lowest two sum positions, so trace those positions normally. Bit zero adds
    two ones, writes zero and sends a carry. Bit one has operands zero and one. The arriving carry makes
    another pair, so bit one also writes zero and tries to send a carry. At the broken connection bit two
    actually receives zero.

    Now look at the upper bits of the original operands. At bit two they are one and zero. With the forced
    carry input low, this gives a sum of one and no carry. At bit three all three inputs are zero. Reading
    back from bit three to bit zero gives $0100$. The healthy sum $1000$ is the result of adding five and
    three with the connection intact. Losing the unit headed into bit two removes four from that healthy
    result, which independently accounts for the four shown by the faulty adder.
- 'type': 'explain'
  'prompt': |
    A classmate sees $0111+0001$ light the eights lamp and suspects a wiring fault because both eights
    inputs are zero. Talk them through the wires they could probe to settle the question.
  'rubric':
  - |
    I identified where the first pair forms and which carry wire goes high.
  - |
    I traced the carries through the twos and fours stages.
  - |
    I distinguished the carry arriving at the eights stage from its sum and its outgoing carry.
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
