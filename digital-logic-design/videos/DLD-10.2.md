---
'title': 'Applying a bitwise operation'
'part': true
'code': 'DLD-10.2'
'course': 'Digital Logic Design'
'lecture': 10
'lecture_title': 'An arithmetic logic unit'
'idea': 'A bitwise ALU operation computes each result bit from the corresponding operand bits independently.'
'youtube': ''
'prev': 'DLD-10.1'
'next': 'DLD-10.3'
'lab':
- 'type': 'guess'
  'prompt': |
    Two neighboring lamps read $01$. Send the panel an OR request of $01$, asking it to light the right
    lamp again. Predict the pair of lamps after the request.
  'options':
  - |
    They show $10$. The two ones carry into the next position.
  - |
    They show $00$. The repeated request toggles the lit lamp off.
  - |
    They show $01$. The right lamp stays lit.
  'reveal': |
    Look at the right lamp first. Its old value is one and its request bit is one. OR asks whether either
    input is high. The answer is yes, so the right lamp stays lit. At the left lamp both inputs are low.
    Nothing in the right lamp's circuit feeds into that decision, so the left lamp stays dark. Together
    they still show $01$.

    Think of both inputs as people asking for the same room light. A second request leaves that room lit
    and gives nobody a reason to switch on a neighboring room. The prediction $10$ would make sense on an
    adder, where a pair of ones creates a carry wire into the next column. Predicting $00$ treats the
    request as a toggle. An XOR mask can do that, but an OR request sets a selected lamp even when the
    lamp is already on.
- 'type': 'bits'
  'prompt': |
    Five rooms currently show $01001$. Apply bitwise OR with the requests $00111$. Set the five lamps to
    the word the panel will actually display.
  'width': 5
  'answer': '01111'
  'show': 'none'
  'explain': |
    Start with the three rightmost positions, where the request word has ones. OR gives a one whenever
    either of its inputs is one. Each of those three lamps must therefore light. One was already lit in
    the original word, and asking to set it again leaves it lit. For the two positions on the left the
    request bits are zero. OR with zero copies the original bit, giving zero and one in those two
    positions.

    Putting the left pair beside the three set lamps gives $01111$. Check by marking every position that
    was lit originally and then adding a mark wherever the request has a one. A position with two marks
    still drives just one lamp. Adding the words arithmetically would give sixteen and put a one in the
    leftmost position. Neither input requested that lamp, and a bitwise OR cannot move a one from another
    position to turn it on.
- 'type': 'grid'
  'prompt': |
    The pump panel ANDs the running word $101101$ with the inspection mask $011110$. Each row is one pump.
    Fill the inspection lamps using the gate shown, then add the weights of the lamps you lit to read the
    output in decimal.
  'circuit':
    'inputs':
    - 'Running'
    - 'Due'
    'gates':
    - 'id': 'lit'
      'type': 'AND'
      'in':
      - 'Running'
      - 'Due'
    'outputs':
      'Lamp': 'lit'
  'head':
  - 'Weight'
  - 'Running'
  - 'Due'
  - 'Lamp'
  'rows':
  - - '32'
    - '1'
    - '0'
    - '?'
  - - '16'
    - '0'
    - '1'
    - '?'
  - - '8'
    - '1'
    - '1'
    - '?'
  - - '4'
    - '1'
    - '1'
    - '?'
  - - '2'
    - '0'
    - '1'
    - '?'
  - - '1'
    - '1'
    - '0'
    - '?'
  'values': '01'
  'answer': '001100'
  'explain': |
    Line up the six positions so that both bits for the same pump sit in the same column. Starting at the
    left, the first column has a running pump that is outside the inspection mask, giving zero. The next
    column has a pump due for inspection that is stopped, also giving zero. In each of the next two
    columns both conditions hold, so both result bits are one. The last two columns each contain a zero in
    one of the words. The result is $001100$.

    The six place weights run from 32 on the left to 1 on the right. The shared ones are in the positions
    with weights eight and four, so the requested value is $8+4=12$. You can also mark the running pumps
    by their weights, 32, 8, 4 and 1, then cross out the ones outside the mask. Only 8 and 4 survive.

    An answer of 2 counts the pumps left after masking. The question asks for the value of the word, which
    keeps a one in each surviving pump's original position. AND evaluates each column independently, so no
    result bit moves or sends a carry into its neighbor. A pump controller can use the resulting word to
    light a separate inspection lamp for each running pump that needs attention.
- 'type': 'input'
  'prompt': |
    Two six-channel readings are $101101$ and $111000$. Use XOR to locate the switches that changed. How
    many channels changed, counting either direction?
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    Compare the readings from left to right. The first switch stays high. The second moves from zero to
    one, while the third stays high. The fourth moves from one to zero, the fifth stays low and the sixth
    moves from one to zero. This is exactly the work done by XOR. It writes a one for each pair of unequal
    readings and a zero for each equal pair, yielding $010101$.

    There are three ones in that word, so **3** channels changed. As a check, one switch turned on and two
    turned off, accounting for the same three transitions. Subtracting the total number of lit switches in
    the two readings gives a difference of only one. That method loses information because switches moving
    in opposite directions can cancel in a count. XOR keeps the decision for each switch in its original
    position until you count the changes.
- 'type': 'bits'
  'prompt': |
    A display service tool can flip any of eight positions. Set its XOR **mask** so hexadecimal $96$
    becomes hexadecimal $39$. The readout shows your mask as two hex digits.
  'width': 8
  'answer': '10101111'
  'show': 'hex'
  'explain': |
    An XOR mask must carry a one at every position where the starting and target bits differ. Expand each
    hexadecimal digit into four bits so the columns line up. The high digit changes from $1001$ to $0011$.
    Its first and third bits from the left change, requiring mask bits $1010$. The low digit changes from
    $0110$ to $1001$. Every one of those four positions changes, so the low half of the mask is $1111$.

    Group the mask bits in fours again. The high group is hexadecimal A and the low group is F, giving
    **AF**. Check by applying the mask to the target. Each selected bit flips a second time, restoring the
    starting byte. Using the target digits themselves as the mask is tempting, but a target one only tells
    you the desired final state. If a bit already has that state, the mask must leave it alone.
- 'type': 'choice'
  'prompt': |
    A board should use one fixed two-input rule at every position on every reading. Two readings appear in
    the log. Which conclusion accounts for every column?

    | Reading | $A$ | $B$ | Output |
    | --- | --- | --- | --- |
    | First | $1100$ | $1010$ | $1000$ |
    | Second | $0110$ | $0011$ | $0111$ |
  'options':
  - |
    Yes. AND explains both readings.
  - |
    No. The same input pair gives different outputs in the two readings.
  - |
    Yes. OR explains both readings.
  'correct': 1
  'explain': |
    Use the first reading to recover what the rule does. Its four input pairs, from left to right, are
    $11$, $10$, $01$ and $00$. The output is high for the first pair and low for the other three. Those
    are all the possibilities for two input bits, so the first reading completely determines the gate
    rule. It is AND.

    Apply that rule to the second reading. Only the bit with weight two is high in both operands, so the
    output would have to be $0010$. The reported $0111$ has extra ones. The answer is **no**. You can also
    catch the inconsistency by inspecting just the pair $10$. It produces zero in the second position of
    the first reading and one in the second position of the second reading. Accepting both because each
    word resembles a possible gate output would overlook that the board uses one fixed rule for both
    trials.
- 'type': 'explain'
  'prompt': |
    A panel technician adds two lamp words to find which switches changed. Give a two-bit counterexample
    and teach the technician how to choose a mask operation for detecting changes, setting lamps or
    keeping only selected lamps.
  'rubric':
  - |
    I worked a two-bit example where addition carries into a neighboring lamp.
  - |
    I explained how XOR marks each changed switch and leaves equal readings clear.
  - |
    I described what mask zeros and ones do under OR and under AND.
---

How can an arithmetic logic unit switch on selected indicator lamps without disturbing the others? Treat each bit position as a separate decision. Line up the two input words so that the bits for the same lamp meet. Apply the selected gate rule to each pair and leave its answer in that same position.

An **arithmetic logic unit** (ALU) selects an operation on its input words. A **bitwise operation** applies a one-bit rule independently at every position. A **mask** is a word whose individual bits tell the operation which positions to affect. For AND, a mask one keeps the original bit and a zero clears it. For OR, a one sets the bit and a zero keeps it. For XOR, a one toggles the bit and a zero keeps it. You can get each rule by fixing the mask input of the corresponding gate to zero or one.

Suppose a four-lamp panel currently shows $0101$. You want to reverse the two outer lamps and leave the middle pair alone. Choose XOR with mask $1001$. The leftmost zero meets a mask one and becomes one. The two middle bits meet zeros and pass through as one and zero. The rightmost one meets a mask one and becomes zero. Read across to get $1100$. You can check it against the panel one lamp at a time.

Adding the same two words as numbers would give $1110$. The two ones at the right would make a carry and affect the next lamp. There is no wire between those columns in the bitwise XOR operation.

### Remember

- Match each input bit with the bit of the same weight.
- Read mask ones according to the selected gate's truth table.
- Keep the result at the original width, including any leading zeros.
