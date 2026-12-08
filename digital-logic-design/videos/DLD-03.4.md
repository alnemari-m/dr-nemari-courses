---
'title': 'Tracing the four-bit carry'
'part': true
'code': 'DLD-03.4'
'course': 'Digital Logic Design'
'lecture': 3
'lecture_title': 'Signed arithmetic'
'idea': 'In four bits, 1111 + 0001 produces 0000 with a carry, although the signed sum of −1 and 1 fits.'
'youtube': ''
'prev': 'DLD-03.3'
'next': 'DLD-04.1'
'lab':
- 'type': 'guess'
  'prompt': |
    A four-bit adder has four sum lamps and a separate carry-out lamp. Start with no incoming carry and add $1111$ to $0001$. Which pattern will you see, and will the four sum lamps show the correct signed answer?
  'options':
  - |
    Sum $0000$, carry lit, signed answer exact.
  - |
    Sum $0000$, carry lit, signed overflow.
  - |
    Sum $0000$, carry dark, signed answer exact.
  'reveal': |
    The four sum lamps go dark and the carry lamp lights. At the right edge, one plus one uses up both units in that place. It writes zero and sends a one to the next place. That incoming one meets another one, so the next lamp also goes dark and another carry travels left. This repeats in the last two positions. The one leaving the fourth position has its own lamp outside the stored word.

    Read the original words as unsigned and the lamps account for $15+1=16$. The separate lamp supplies the sixteen and the four sum lamps supply zero. Now read the same operands as four-bit two’s complement. They mean $-1$ and $+1$, so the four dark sum lamps show their exact signed sum. Calling the lit carry lamp a signed-overflow warning would flag an error on a transaction that landed exactly at zero.
- 'type': 'grid'
  'prompt': |
    Trace $1111+0001$ on the turntable controller with no incoming carry. Start at the rightmost column (row 0 below). Fill the sum bit and the carry sent by each column, including the carry that leaves column 3. How many columns send a one?
  'head':
  - 'Column'
  - 'First bit'
  - 'Second bit'
  - 'Sum bit'
  - 'Carry sent'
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
    - '1'
    - '0'
    - '?'
    - '?'
  'values': '01'
  'answer': '01010101'
  'explain': |
    Start at the ones column. Its two input bits are both 1, so their sum is two, written $10$ in binary. Write the 0 in that column and pass a 1 to the left. At the twos column the inputs are 1 and 0, but the carry from the ones column contributes another 1. The total is two again. Write another 0 and pass another 1 to the left.

    The fours and eights columns each face the same calculation. Each has an original 1, a 0 from the added word, and a 1 arriving from its right. Both columns send a carry. There are therefore **4** columns that send one. The first three carries enter another column inside the word. The fourth leaves the eights column, which explains why counting only the connections between the four columns gives the tempting answer 3.

    Read the complete addition as unsigned and you get $15+1=16$, a 1 followed by four zeros. The low four bits are zero. Read the operands as signed instead and the very same four stored zeros correctly represent $-1+1=0$. A hardware adder can expose the carry leaving its last column even when the signed calculation fits exactly.
- 'type': 'input'
  'prompt': |
    A four-bit dial adds $1101$ and $0001$ with no incoming carry. Number the columns $0,1,2,3$ starting at the right. Which column receives a carry of one but sends no carry onward? Enter the decimal column number.
  'answer': '1'
  'accept':
    'num': 1
  'explain': |
    Look first at column zero. Both words end in one, giving a total of two. That column writes zero and sends the first carry. At column one the original bit in each word is zero. Add those two zeros and the incoming one. The total is one, which fits in that column, so the adder writes one there and sends zero onward. The carry stops in **column 1**.

    To check the trace, read $1101$ as unsigned thirteen. Adding one gives fourteen, or $1110$. Only the last two bits change, exactly what you expect when the last one clears and the zero to its left becomes one. Choosing column zero identifies where the carry begins. A column that stops a carry must first receive it, and column zero starts with its incoming carry explicitly cleared. The higher columns keep their original bits because they receive zero from column one.
- 'type': 'bits'
  'prompt': |
    The tester adds $1110$ and $0010$ with no incoming carry. Set its five print positions. The leftmost switch reports carry-out. The other four report the stored sum, most significant bit first.
  'width': 5
  'answer': '10000'
  'show': 'none'
  'explain': |
    The lowest column adds two zeros, so it writes zero and sends zero. In the twos column the input bits are both one. Their total is two units of that column, which leaves a zero there and sends one unit to the fours column. The fours column receives that one alongside its original one, and the same thing happens in the eights column. Each writes zero and passes a one left. The last of those carries occupies the first place in the tester’s printout. The complete record is **$10000$**.

    As an unsigned check, the input patterns read as fourteen and two. Their sum is sixteen, which has exactly those five binary digits. A printout of $00000$ might look plausible if you read the operands as signed $-2$ and $2$. Their signed sum really is zero, which explains the four stored zeros. The tester also prints the carry that actually leaves the last column.
- 'type': 'grid'
  'prompt': |
    Can a probe on carry-out alone identify the test with signed overflow? Both four-bit additions start with zero incoming carry. Fill in what the probe reads and what the signed-overflow flag should read. Use $1$ for a raised flag.
  'head':
  - 'Test'
  - 'First'
  - 'Second'
  - 'Carry-out'
  - 'Signed overflow'
  'rows':
  - - 'A'
    - '1011'
    - '0101'
    - '?'
    - '?'
  - - 'B'
    - '1011'
    - '1011'
    - '?'
    - '?'
  'values': '01'
  'answer': '1011'
  'explain': |
    Trace test A as an unsigned addition first. The patterns are eleven and five, totaling sixteen. The adder sends one out and keeps $0000$. In test B the unsigned total is $11+11=22$, so the adder also sends one out, this time keeping $0110$. The probe reads one on both tests. If you cover the overflow column, the two observations on the carry wire are identical.

    Now account for the different signed outcomes. In test A the operands mean $-5$ and $5$ and the stored zero is exact. In test B they mean $-5$ and $-5$. The exact sum of $-10$ falls below the four-bit minimum of $-8$, and the stored sign has changed to zero. Enter carry and overflow as $1,0$ for A and $1,1$ for B. Saying yes because the negative pair produces a carry would overlook the carry produced by the canceling pair. To distinguish the tests you need information about the signs that the probe never sees.
- 'type': 'bits'
  'prompt': |
    One operand has fallen off the test record. The first input is $1101$, carry-out is $1$, and the four stored bits are $0010$. There was no incoming carry. Set the missing second input so the adder reproduces the entire record.
  'width': 4
  'answer': '0101'
  'show': 'none'
  'explain': |
    Read the carry and the stored bits together to recover the full unsigned total. The carry accounts for sixteen and $0010$ accounts for two, giving eighteen. The first input has unsigned value thirteen. The missing input must therefore supply $18-13=5$, which occupies four wires as **$0101$**.

    Test that word by following the carries forward. The two ones in the lowest column write zero and send one. The next pair is two zeros, which uses that carry to write one and sends nothing. At the fours place both words have a one, so a new carry starts. In the highest place it joins the one from $1101$, producing the recorded carry-out and the last stored zero. Subtracting thirteen from the stored two alone gives $-11$, which cannot be the unsigned value of any four-bit input. The missing sixteen in that calculation is the contribution of the recorded carry.
- 'type': 'explain'
  'prompt': |
    A partner sees carry-out light up on $1111+0001$ and files a signed-overflow report. Walk them along the four-bit adder from the first carry to the last lamp. Explain how they can check the report.
  'rubric':
  - |
    I described what starts the carry and why it travels through the remaining columns.
  - |
    I distinguished the four stored bits from the carry leaving the word.
  - |
    I read the complete result as an unsigned sum and checked the stored result against the signed operands.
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
