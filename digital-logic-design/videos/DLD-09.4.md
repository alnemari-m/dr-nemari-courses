---
'title': 'Looking ahead across four bits'
'part': true
'code': 'DLD-09.4'
'course': 'Digital Logic Design'
'lecture': 9
'lecture_title': 'Binary arithmetic circuits'
'idea': 'Carry lookahead computes the carry out of a four-bit block directly from its incoming carry and each stage’s generate and propagate terms.'
'youtube': ''
'prev': 'DLD-09.3'
'next': 'DLD-10.1'
'lab':
- 'type': 'guess'
  'prompt': |
    Cover the lowest three stages of a four-bit adder. Both operands have a one in the top position.
    Before anyone probes under the cover, what can you predict about the carry **leaving** the block?
  'options':
  - |
    It is already determined to be high.
  - |
    It is already determined to be low.
  - |
    It could be either until the incoming carry is known.
  'reveal': |
    The top column starts with two units of its own weight. If the covered stages send it nothing, those
    two units make one pair and the block sends a carry. If the covered stages send it one more unit,
    there is still one pair, this time with a spare unit on the top sum wire. The block carry is high in
    both cases. The top column **generates** a carry.

    The prediction that you must uncover a wire would be reasonable for a mixed top pair. With one local
    unit, the arriving carry decides whether there is enough to make a pair. That column **propagates**
    its input carry. Put two zeros at the top instead and even an arriving unit cannot make a pair.
    Lookahead uses these three cases to decide which sources can affect the output using the operand bits
    already available.
- 'type': 'grid'
  'prompt': |
    Clip the probe to the propagate pin of one slice. For $A=1100$ and $B=0110$, try the operand pair from
    each row on the circuit. Fill the four $P$ pins from bit three down to bit zero. This board uses XOR
    for propagate.
  'circuit':
    'inputs':
    - 'A'
    - 'B'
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
    'outputs':
      'P': 'p'
      'G': 'g'
  'head':
  - 'Bit'
  - 'A'
  - 'B'
  - 'P'
  'rows':
  - - '3'
    - '1'
    - '0'
    - '?'
  - - '2'
    - '1'
    - '1'
    - '?'
  - - '1'
    - '0'
    - '1'
    - '?'
  - - '0'
    - '0'
    - '0'
    - '?'
  'values': '01'
  'answer': '1010'
  'explain': |
    Compare the two operand wires at each position. On the left, bit three sees one and zero. That leaves
    exactly one unit already in the column, so an incoming carry would make a pair and a missing carry
    would leave a single unit. Carry out therefore copies carry in, giving a high propagate bit. Bit two
    sees one and one. That column creates a carry regardless of its incoming value, so its XOR propagate
    bit is low.

    Bit one sees zero and one, another mixed pair that propagates. Bit zero sees two zeros, so it stops
    any carry that arrives. In order from high position to low the four propagate bits are $1010$. The
    word $1110$ comes from ORing the operands and includes bit two. With the XOR convention specified
    here, that position is marked by the generate wire alone.
- 'type': 'grid'
  'prompt': |
    Now hold $A=1001$ and $B=0110$. Test the block twice in your head, first driving the external carry
    low, then high. Fill the block output for each trial.
  'head':
  - 'Trial'
  - 'External carry C0'
  - 'Block carry C4'
  'rows':
  - - '1'
    - '0'
    - '?'
  - - '2'
    - '1'
    - '?'
  'values': '01'
  'answer': '01'
  'explain': |
    There is exactly one high operand in every column. This makes all four propagate signals high and all
    four generate signals low. In the lookahead equation, each path starting at a generate signal
    contributes zero. The path that begins at the external carry remains open through every stage. The
    value at the block output is therefore the value the tester drives at the bottom.

    In the first trial there is no incoming carry to travel along that path, so the output stays low. In
    the second trial the tester supplies a carry and the output goes high. The two readings form $01$. As
    a check, the operands add to fifteen. The second trial raises that total to sixteen, which needs a
    carry beyond the four result bits. Predicting $11$ would treat an open path as a source of carry. A
    propagate signal only permits an existing carry to pass.
- 'type': 'input'
  'prompt': |
    A distance meter adds $A=1011$, $B=0111$ and $C_0=1$. Two stages generate carries. Working down from
    the top, which bit generates the carry with an unbroken propagate path to the block output? Enter the
    bit index, with zero at the right.
  'answer': '1'
  'accept':
    'num': 1
  'explain': |
    Start at the top of the block and ask what the carry out depends on. Bit 3 has operands 1 and 0. It
    passes a carry from below, so look at bit 2. Its operands are 0 and 1, so it also passes a carry. Bit
    1 has operands 1 and 1. It generates a carry of its own whatever comes from bit 0. The source with an
    unbroken path to the output is therefore bit **1**.

    To see what the lookahead circuit tests directly, write $G_i$ for “bit $i$ generates” and $P_i$ for
    “bit $i$ propagates.” A carry from bit 1 can reach the top exactly when $P_3P_2G_1=1$. Here all three
    factors are one. The other possible sources are easy to rule out. Neither upper bit generates, and any
    source below bit 1 would need $P_1=1$ to pass through it. Both inputs at bit 1 are high, so $P_1=0$.

    Answering 0 correctly spots that bit 0 generates too, but misses the break in its propagation path.
    Even changing both operands at bit 0 to zero would leave the block carry high. A carry-lookahead adder
    uses gates to test combinations such as $P_3P_2G_1$ directly from the operand signals, without waiting
    for a carry to ripple through each lower stage.
- 'type': 'input'
  'prompt': |
    Lay out the expanded four-bit $C_4$ circuit. $G_i$, $P_i$ and $C_0$ are available. Wire $G_3$ straight
    to the final OR. Give each of the other four product terms its own AND gate with as many inputs as it
    needs. How many AND-gate input pins do you wire altogether?
  'answer': '14'
  'accept':
    'num': 14
  'explain': |
    Work down from the highest possible carry source. A carry generated at bit two must pass bit three, so
    its product uses one generate pin and one propagate pin. A carry generated at bit one must pass two
    higher stages, so that gate has three input pins. The bit-zero generate path needs the source and
    three propagates, or four pins. Finally the external carry must pass all four stages, so its gate has
    five pins. Adding the gate sizes gives $2+3+4+5=14$.

    Check by sorting the connections by their role. Four input pins receive the four sources being gated.
    The other pins receive one, two, three and four propagate connections respectively. Together they give
    the same total. Counting the distinct signal names would miss repeated connections. For example, the
    single wire named $P_3$ reaches an input pin on each of these four AND gates.
- 'type': 'choice'
  'prompt': |
    A board uses XOR for propagate and is missing just the $P_3P_2G_1$ term. You have time for one test.
    Which setting exposes the fault at the block carry pin?
  'options':
  - |
    Test 1. $A=1000$, $B=1000$, $C_0=0$.
  - |
    Test 2. $A=1001$, $B=0110$, $C_0=1$.
  - |
    Test 3. $A=1110$, $B=0010$, $C_0=0$.
  - |
    Test 4. $A=0110$, $B=0101$, $C_0=0$.
  'correct': 2
  'explain': |
    To expose the missing term, make a carry at bit one and give it a clear path through bits two and
    three. In test three both operands have bit one high. In each higher column the first operand supplies
    a one and the second supplies a zero. Those columns pass the carry without generating one. The correct
    block carry is high, as you can check from fourteen plus two, but the faulty circuit has lost the only
    term that could raise it.

    Test one still gets its carry directly from bit three. Test two gets one from the external input
    through four mixed pairs. Test four has two ones at bit two, which might suggest another failure. Its
    two top bits are both zero, though, so even a healthy circuit gives a low block carry. Only test **3**
    depends on the missing path.
- 'type': 'explain'
  'prompt': |
    A partner proposes ORing the four generate pins to get the block carry. Use a carry generated below
    the top stage to explain what their circuit misses. Then describe what happens if the only source is
    the external carry.
  'rubric':
  - |
    I described what equal and mixed operand pairs do to an incoming carry.
  - |
    I traced a generated carry and identified every higher propagate condition it needs.
  - |
    I explained when the external carry reaches the output and how lookahead tests these paths directly.
---

Can you tell whether a carry leaves a four-bit block just by looking at the operands and the carry entering the block? Begin with one column and ask what its two operand bits do to an arriving carry. Two ones make a new carry on their own. Two zeros stop a carry. A mixed pair passes whatever carry arrives.

The **generate** bit $G_i=A_iB_i$ says that stage $i$ makes a carry for either incoming value. The **propagate** bit $P_i=A_i\oplus B_i$ says that its carry out copies its carry in. **Carry lookahead** uses these operand tests to evaluate the possible paths to an output carry directly. In the following Boolean equations, multiplication means AND and addition means OR.

For one stage, $C_{i+1}=G_i+P_iC_i$. Start at bit three and substitute the corresponding rule wherever a lower carry appears. You get $C_4=G_3+P_3G_2+P_3P_2G_1+P_3P_2P_1G_0+P_3P_2P_1P_0C_0$. Read each product as a path. For example, a carry made at bit two needs only bit three to pass it.

Try $A=1010$, $B=0110$ and $C_0=0$. Bit two has a mixed pair, as does bit three. Bit one has two ones. Those readings make $P_3P_2G_1$ high, which settles the block carry at one. As an arithmetic check, ten plus six reaches sixteen, exactly enough to carry out of four bits.

Finding any high generate bit can be tempting grounds for declaring a block carry. Change the top pair in the example to two zeros and the path ends there, even though bit one still generates.

### Remember

- Test each operand pair for generate and propagate.
- A generated carry needs every higher stage on its path to propagate.
- The external carry reaches the output through all four propagate bits.
