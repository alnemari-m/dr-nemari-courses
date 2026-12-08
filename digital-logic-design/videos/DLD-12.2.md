---
'title': 'Tracing a width mismatch'
'part': true
'code': 'DLD-12.2'
'course': 'Digital Logic Design'
'lecture': 12
'lecture_title': 'Describing combinational logic'
'idea': 'Assigning a five-bit sum to a four-bit wire discards the most significant bit.'
'youtube': ''
'prev': 'DLD-12.1'
'next': 'DLD-12.3'
'lab':
- 'type': 'guess'
  'prompt': |
    A five-bit total holds 12 white parts plus 7 blue parts. A four-bit unsigned display wire is driven by
    `assign out = total;`. Predict the number on the display once the wires settle.
  'options':
  - |
    15, the largest value the display can show.
  - |
    9, from reading the leftmost four digits of the total.
  - |
    3, from reading the four lowest-weight positions.
  'reveal': |
    Build nineteen with place weights. Use one sixteen, one two and one one. That gives the five-bit word
    `10011`. At the connector, line up the ones pin on the total with the ones pin on the display. Do the
    same with twos, fours and eights. Those four display pins receive `0011`, which is worth three. The
    source still carries a high on its sixteens pin. This particular display has nowhere to connect it.

    Try reading the left four digits instead. You get `1001`, or nine, by treating the source's sixteens pin
    as if it were an eights pin. All four place weights would move. A reading of fifteen would require every
    low pin to be high whenever the total exceeds fifteen. Following the wires shows where the two low zeros
    in the middle of this total actually go.
- 'type': 'bits'
  'prompt': |
    A mixer connects `wire [4:0] full` to `wire [3:0] tap` with `assign tap = full;`. Use the five toggles
    as **markers** for source indices 4, 3, 2, 1, 0 from left to right. Raise the marker for the single
    source bit that has no destination on `tap`.
  'width': 5
  'answer': '10000'
  'show': 'none'
  'explain': |
    Write the destination labels in increasing order. The tap has positions zero, one, two and three.
    Connect the source's bit zero to the tap's bit zero, and do the same for the next three positions. The
    source still has a bit numbered four. The tap is already full, so the unconnected source index is 4.
    That bit can still be read by a probe attached directly to the full sum. Only the leftmost marker goes
    up, giving `10000`.

    To check the mapping, ask which place weights the narrow probe can show. It has wires for one, two, four
    and eight. The next source weight is sixteen, and $2^4=16$ places that weight at index four. An answer
    of five confuses the number of source wires with the label on the last wire. Numbering five wires
    starting at zero makes four the final label.
- 'type': 'bits'
  'prompt': |
    A seed dispenser puts the full unsigned sum of 13 and 9 on five-bit `total`. Use the four toggles to
    wire the display for `assign shown = total;`. Read the unsigned counter to see what quantity the display
    reports.
  'width': 4
  'answer': '0110'
  'show': 'unsigned'
  'explain': |
    First find what is on the wide wire. The two portions add to $13+9=22$. In five bits, the place weights
    from left to right are 16, 8, 4, 2, and 1. Making 22 takes 16, 4, and 2, so the full pattern on `total`
    is `10110`. The leftmost one is a real part of the sum and is present on that wire.

    Now line up the two wires at the ones place. The four positions on `shown` receive the bits for weights
    8, 4, 2, and 1. Reading those positions on `total` gives `0110`, worth $4+2=6$. Another way to check is
    to split the full value into one group of 16 and a remainder of 6. The bit representing that group has
    no destination on the narrow wire, so only the remainder appears there.

    An answer of 22 gives the value on `total`. You can catch that mistake by checking the range of `shown`.
    Even with all four bits high, the largest unsigned value it can carry is fifteen. Keeping the leftmost
    four bits would also give the wrong result because it would discard the ones place. In a hardware
    dispenser, a display connected to just the four low wires of an adder could show six even while the full
    total sent elsewhere is twenty-two.
- 'type': 'bits'
  'prompt': |
    A five-bit unsigned `total` holds the full sum of 14 and 3. `assign lo = total;` feeds a four-bit
    unsigned wire. Then `assign report = lo;` feeds a five-bit unsigned wire. Widening an unsigned source
    fills new high positions with zero. Set all five `report` bits.
  'width': 5
  'answer': '00001'
  'show': 'none'
  'explain': |
    At the adder output the full sum is seventeen. That uses the sixteen and one positions of the five-bit
    word, giving `10001`. Trace the first assignment down to the four-bit connection. Only `0001` reaches
    `lo`. The second assignment copies those four bits into the low end of `report` and supplies a zero in
    the newly available high position. The full report pattern is `00001`.

    A useful check is to imagine feeding the first assignment a full total of one. That would give exactly
    the same four wires on `lo`. Everything downstream of those wires receives identical inputs in the two
    cases. An answer of `10001` assumes the extra report position somehow reconnects to the high bit of the
    adder. Its only source in the second assignment is the unsigned narrow wire.
- 'type': 'input'
  'prompt': |
    An unsigned four-bit setting is added to 11. A five-bit wire carries the full sum, but only its four low
    bits reach the display. The display reads `0011`. What was the setting? Enter its decimal value from 0
    through 15.
  'answer': '8'
  'accept':
    'num': 8
  'explain': |
    The display tells you the contribution of the four lowest places. The pattern `0011` is worth three. The
    full sum has one other place, worth sixteen, so it could be three or nineteen. Even the smallest allowed
    setting makes the sum at least eleven. That rules out three and fixes the full sum at nineteen. Subtract
    the known portion to find the setting, $19-11=8$.

    Run the connection forward as a check. An eight added to eleven gives `10011` on the five-bit wire.
    Dropping its leftmost digit leaves exactly the displayed word. An answer of three reads the display as
    the unknown setting and overlooks the addition that happens before truncation. Adding a setting of three
    to eleven would give fourteen, for which the narrow display would read `1110`.
- 'type': 'input'
  'prompt': |
    Two unsigned four-bit switches P and Q each range from 0 to 15. The tester needs a nonzero full five-bit
    sum and `0000` on a separate four-bit copy. How many ordered switch settings meet both conditions? Count
    reversed settings separately when they differ.
  'answer': '15'
  'accept':
    'num': 15
  'explain': |
    Four low zeros mean the sum is a multiple of sixteen. The switch values give a sum between zero and
    thirty inclusive. The only nonzero multiple of sixteen in that range is sixteen itself. Fix the first
    switch and work out the second from $Q=16-P$. For $P=1$ the partner is fifteen. Each increase in $P$
    lowers its partner by one until the pair is fifteen and one. Each of those fifteen first-switch settings
    gives exactly one allowed pair.

    As a check, group the settings around eight and eight. The pairs starting with one through seven each
    have a distinct reversed partner, giving fourteen settings. The middle setting adds one more. Counting
    sixteen would include a first switch of zero with a partner of sixteen, which exceeds its four-bit
    range. Zero with zero also shows four low zeros but fails the full-sum test.
- 'type': 'explain'
  'prompt': |
    A colleague moves the probe from the five-bit sum to the four-bit connection, then widens that
    connection to five bits. They expect the original value to reappear. Walk them through one sum that
    would let them see what happened at each connector.
  'rubric':
  - |
    I gave the full sum and wrote its five-bit pattern.
  - |
    I matched the low positions by weight and showed the four bits on the narrow wire.
  - |
    I traced the widened unsigned word and explained where its new high bit comes from.
---

Where does the extra bit go when you connect a five-bit sum to a four-bit wire? Trace the assignment one bit at a time, starting at the ones place. Each position on the narrow wire receives the source bit with the same weight. When you run out of destinations, the remaining high bit has nowhere to go.

**Width** is the number of bits in a signal. The **most significant bit** of an unsigned word is the position with the greatest weight. **Truncation** discards high positions when a value is assigned to a narrower destination. In Verilog, `wire [4:0] total;` declares five positions because the numbering includes zero. With `wire [3:0] out;` and `assign out = total;`, you can line up the wires by their indices.

Suppose a tray contains twelve white parts and seven blue parts. A five-bit adder result holds the full sum, $12+7=19$. Read the two signals at the same instant after they settle.

| Signal | Weight 16 | Weight 8 | Weight 4 | Weight 2 | Weight 1 |
| --- | --- | --- | --- | --- | --- |
| `total` | 1 | 0 | 0 | 1 | 1 |
| `out` | — | 0 | 0 | 1 | 1 |

The surviving weights give $2+1=3$. Taking the first four digits as you read from the left would give `1001`, which means nine. Follow the original ones bit in that answer and you can see the error. Keeping the left end throws away the original ones position and shifts the other weights. A narrowing assignment keeps the ones position aligned. The full nineteen is still available to any other circuit connected to `total`.

### Remember

- Count positions at both ends of the assignment.
- Keep bit zero aligned and copy through the highest destination index.
- Four low bits give the remainder after division of the unsigned sum by sixteen.
