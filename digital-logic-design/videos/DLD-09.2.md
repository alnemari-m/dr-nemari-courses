---
'title': 'Including the incoming carry'
'part': true
'code': 'DLD-09.2'
'course': 'Digital Logic Design'
'lecture': 9
'lecture_title': 'Binary arithmetic circuits'
'idea': 'A full adder encodes the number of ones among its three inputs as a carry bit and a sum bit.'
'youtube': ''
'prev': 'DLD-09.1'
'next': 'DLD-09.3'
'lab':
- 'type': 'guess'
  'prompt': |
    A pair of tickets in the lower column has already been bundled into one carry for this column. Here
    $A=0$ and $B=1$. Predict the total in **this** column when the carry arrives.
  'options':
  - |
    One unit. The bundle was already counted below.
  - |
    Three units. The carry brings a pair to add to the one here.
  - |
    Two units. The bundle is worth one unit here.
  'reveal': |
    Imagine exchanging two one-ticket slips for a single two-ticket slip. In the column that counts
    two-ticket slips, the new slip occupies one place. The bundle on the carry wire has already undergone
    exactly that exchange. In its new column it contributes one unit, just like a high on either operand
    wire. With one operand high as well, this column holds two units. It sends a pair onward and keeps
    zero loose units.

    A check in the original ticket weights makes the exchange visible. Take this to be the twos column.
    Its high operand is worth two tickets, and the arriving bundle is also worth two tickets. Four tickets
    make one unit in the fours column. Counting the bundle as two units again here would report six
    tickets. Ignoring it altogether would leave only the two tickets from the operand.
- 'type': 'circuit'
  'mode': 'play'
  'prompt': |
    Predict the two lamps when all three inputs are high, then dial that row. Explore all eight rows.
    Compare rows with the same number of high inputs, reading the lamps in carry-out, sum order.
  'inputs':
  - 'A'
  - 'B'
  - 'Cin'
  'gates':
  - 'id': 'p'
    'type': 'XOR'
    'in':
    - 'A'
    - 'B'
  - 'id': 'g'
    'type': 'AND'
    'in':
    - 'A'
    - 'B'
  - 'id': 's'
    'type': 'XOR'
    'in':
    - 'p'
    - 'Cin'
  - 'id': 'h'
    'type': 'AND'
    'in':
    - 'p'
    - 'Cin'
  - 'id': 'c'
    'type': 'OR'
    'in':
    - 'g'
    - 'h'
  'outputs':
    'Cout': 'c'
    'S': 's'
  'explain': |
    Count one unit for each asserted input. The two operand pins account for two units and the incoming
    carry supplies a third. Make one pair and you still have a unit left on the bench. The pair sets carry
    out to one. The remaining unit sets the sum bit to one as well. In the requested connector order the
    word is $11$, which has the ordinary value three.

    Another way to follow the count is to add just the operands first. They form a pair and leave the
    units position empty. Adding the incoming unit fills that empty position while preserving the pair. An
    answer of $10$ drops the incoming unit from the count. A carry arriving from the lower column has
    already been converted into a unit of this column, so it has the same weight here as either operand
    pin.

    Across the completed table, moving a single high between pins always leaves the lamps at $01$. Moving
    a pair of highs between pins leaves them at $10$. Their locations change which gates handle the pair,
    while the two lamps keep the same count.
- 'type': 'grid'
  'prompt': |
    Both operand pins stay high. Flip only the carry input. Fill the two settled readings, then mark each
    wire that changed with a one in the last row.
  'head':
  - 'Reading'
  - 'Carry out'
  - 'Sum'
  'rows':
  - - 'Carry in low'
    - '?'
    - '?'
  - - 'Carry in high'
    - '?'
    - '?'
  - - 'Wire changed?'
    - '?'
    - '?'
  'values': '01'
  'answer': '101101'
  'explain': |
    With both operands high there is already a pair before you look at the carry input. At the first
    reading the carry input is zero, so the total stays at two. The output wires show one on carry out and
    zero on sum. At the second reading another unit arrives. The total rises to three, so the outputs now
    show one on carry out and one on sum.

    Compare each wire with its own earlier level. Carry out stays high throughout the two readings. Sum
    goes from low to high. That gives **1** output wire with different endpoints. A count of two can come
    from counting both high outputs at the second reading. One of those wires was high at the first
    reading too. There can be a change in the units digit without a change in how many complete pairs the
    column contains.
- 'type': 'input'
  'prompt': |
    On a ticket counter, $A=1$ and $B=0$. The sum probe is low and carry out is high. What logic level
    must be on the hidden carry input?
  'answer': '1'
  'accept':
    'num': 1
  'explain': |
    Start at the probe and read the two output wires as a count. A one on carry out contributes two units
    of this column, and a zero on sum contributes none. Together the probes account for exactly two ones
    among the inputs to the full adder. One of those ones is already present on the first operand wire.
    The second operand wire is low, which leaves one more one to account for. The incoming carry must be
    **1**.

    There are only two possibilities for the missing signal, so you can also test them in the forward
    direction. With a low carry input the column would add $1+0+0=1$. Its sum wire would be high and its
    carry out low. With a high carry input it adds $1+0+1=2$, which gives the measured sum of zero and
    carry out of one.

    Choosing 0 because one operand is zero uses the carry rule for adding just two bits. A full adder has
    three inputs of equal weight within its column. Any two high inputs are enough to make a carry,
    including one operand together with the incoming carry. In a ticket counter, this connection lets a
    pair formed in a lower column contribute one unit to the next column.
- 'type': 'circuit'
  'mode': 'target'
  'prompt': |
    The bench lamp **Bench** checks $AB$ and $A C_{\mathrm{in}}$ for a pair. The reference lamp **Carry**
    checks all three possible pairs. Set the switches so the bench misses a real carry. Read your winning
    switches as the binary row number $A,B,\mathrm{Cin}$.
  'inputs':
  - 'A'
  - 'B'
  - 'Cin'
  'gates':
  - 'id': 'ab'
    'type': 'AND'
    'in':
    - 'A'
    - 'B'
  - 'id': 'ac'
    'type': 'AND'
    'in':
    - 'A'
    - 'Cin'
  - 'id': 'bc'
    'type': 'AND'
    'in':
    - 'B'
    - 'Cin'
  - 'id': 'bench'
    'type': 'OR'
    'in':
    - 'ab'
    - 'ac'
  - 'id': 'carry'
    'type': 'OR'
    'in':
    - 'bench'
    - 'bc'
  'outputs':
    'Bench': 'bench'
    'Carry': 'carry'
  'target':
    'Bench': 0
    'Carry': 1
  'explain': |
    Both tests in this circuit require a high on $A$. Try holding $A$ low. The circuit then holds carry
    out low for every setting of the other two wires. A correct full adder still has one way to make a
    pair with $A$ low. The $B$ wire and the incoming carry can both be high. That gives row $011$, with
    decimal number $0+2+1=3$.

    Check the remaining half of the table by raising $A$. One unit is now guaranteed, so the correct carry
    is high as soon as either remaining input supplies a second unit. The two installed tests cover
    exactly those cases. Row $111$ might look suspicious because the circuit lacks a separate test for the
    pair of highs on the last two wires. On that row the installed tests already succeed. Row **3** is the
    only place where the missing pair has to raise carry out on its own.
- 'type': 'input'
  'prompt': |
    A fixture samples six independent full adders. Four carry-out pins and three sum pins are high. How
    many of the eighteen **input** pins are high altogether?
  'answer': '11'
  'accept':
    'num': 11
  'explain': |
    For a single full adder you can recover its count of high inputs by giving its carry output weight two
    and its sum output weight one. Apply those weights across the whole fixture. The four high carry pins
    account for eight input ones arranged into pairs. The three high sum pins account for three more input
    ones left over. Altogether the fixture has $8+3=11$ high input pins.

    It makes no difference which sum pins belong to adders that also show a carry. If one adder has both
    outputs high, it contributes all three of its input pins to the total, two through the carry and one
    through the sum. Simply adding four and three gives seven. That counts the asserted output pins, each
    as a single wire. The two output positions encode different numbers of asserted inputs even though a
    probe reads the same high logic level on both.
- 'type': 'explain'
  'prompt': |
    A lab partner says that only the two operand pins can supply a pair. Explain where the carry input
    gets its weight and use the missed bench row to show how a full adder counts.
  'rubric':
  - |
    I explained why the incoming carry counts as one unit in this column.
  - |
    I traced a row where an operand and the incoming carry make a pair.
  - |
    I said what carry out and sum each record and used both to recover the count.
---

What happens if a column already has two operand bits to add and a carry arrives from the column on its right? Count the incoming carry as one more unit in the current column. A pair in the column on the right has exactly the weight of one unit here. All three input wires can therefore take part in the same count.

A **full adder** adds the three bits in one column. The **carry in** $C_{\mathrm{in}}$ is the bit arriving from the next lower position. The **sum bit** $S$ records the units digit of the three-input count. The **carry out** $C_{\mathrm{out}}$ records whether that count contains a pair. Since the greatest possible count is three, there can be at most one pair to send onward.

| Number of high inputs | Carry out | Sum |
| --- | --- | --- |
| 0 | 0 | 0 |
| 1 | 0 | 1 |
| 2 | 1 | 0 |
| 3 | 1 | 1 |

Take a column with $A=0$, $B=1$ and $C_{\mathrm{in}}=1$. Count the two high wires. They make one pair with no unit left over, so the carry out is one and the sum is zero. You get the same count if the two high wires happen to be the operand wires. This lets you read the whole table using just one question per row. How many inputs are high?

It is tempting to reuse the half adder's carry test and look only at $A$ and $B$. In this example their AND is zero and misses the pair made by $B$ and the incoming carry.

### Remember

- Give all three input bits equal weight within the column.
- The sum bit is high for an odd count of ones.
- Carry out is high whenever at least two of the three inputs are high.
