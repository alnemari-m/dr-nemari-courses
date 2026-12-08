---
'title': 'Forming a canonical sum of products'
'part': true
'code': 'DLD-05.3'
'course': 'Digital Logic Design'
'lecture': 5
'lecture_title': 'Canonical forms'
'idea': 'ORing the minterms for all rows with output one gives the canonical sum of products.'
'youtube': ''
'prev': 'DLD-05.2'
'next': 'DLD-05.4'
'lab':
- 'type': 'guess'
  'prompt': |
    Three match lamps sit on a sorting bench. One recognizes $001$, one $100$, and one $110$. You want the bell to sound on any of those codes. What happens if you connect the three lamps' signals to an OR gate?
  'options':
  - |
    The bell sounds on every code with at least one high input bit.
  - |
    The bell can sound only if all three match lamps are lit together.
  - |
    The bell sounds on each of the three labeled codes and stays silent on the other five.
  'reveal': |
    Put $110$ on the bench. The first lamp expects a leading zero, and the second expects a zero in the middle. Both stay dark. The third sees exactly its own code, lights up, and supplies the one that rings the bell. Now change the last bit to get $111$. Each lamp has at least one failed comparison, so the OR receives three zeros and the bell falls silent.

    The tempting prediction that any high bit rings the bell puts the OR on the wrong side of the lamps. Its inputs are whole-word matches. Each match can be built as a minterm, an AND with one literal for every input bit. Giving each desired row its own match and ORing their outputs produces the canonical sum of products. An AND in place of that final OR would demand three different words on the same switches at once.
- 'type': 'grid'
  'prompt': |
    The dye sampler dispenses on $m_1+m_4+m_7$, where $m_i$ matches only batch code $i$. The batches arrive in the order shown. Fill the dispense signal for each arrival.
  'head':
  - 'Batch code (decimal)'
  - 'Dispense'
  'rows':
  - - '4'
    - '?'
  - - '0'
    - '?'
  - - '7'
    - '?'
  - - '1'
    - '?'
  'values': '01'
  'answer': '1011'
  'explain': |
    Read the expression as three ways to dispense a drop. Minterm $m_1$ responds only to code one, $m_4$ only to code four, and $m_7$ only to code seven. On the first batch, $m_4$ supplies a one to the final OR. The next batch has code zero, so all three products are zero. The third batch activates $m_7$ and the last activates $m_1$. Reading the results in time order gives **$1011$**.

    You can check the trace by looking for the gap. Three of the four batch codes appear in the sampler's list and exactly one code is missing. That missing code comes second, so the second output must be the only zero. Sorting the batch codes before writing the output would give $0111$. Sorting can make it easier to find a minterm on paper, but the physical batches still arrive in the order given.
- 'type': 'grid'
  'prompt': |
    A three-seat car has room for exactly one more rider when precisely one seat is free. A high seat bit means **occupied**. Set the lamp for every row. Read the decimal indices of your lit rows as the minterms for the canonical sum.
  'head':
  - 'Index'
  - 'Seats ABC'
  - 'Lamp'
  'rows':
  - - '0'
    - '000'
    - '?'
  - - '1'
    - '001'
    - '?'
  - - '2'
    - '010'
    - '?'
  - - '3'
    - '011'
    - '?'
  - - '4'
    - '100'
    - '?'
  - - '5'
    - '101'
    - '?'
  - - '6'
    - '110'
    - '?'
  - - '7'
    - '111'
    - '?'
  'values': '01'
  'answer': '00010110'
  'explain': |
    Start with the free seat. If $A$ is free, its bit is 0 and the other two are 1. This gives row $011$, whose number is $2+1=3$. If $B$ is free, the bits are $101$, giving $4+1=5$. Finally, if $C$ is free, the bits are $110$, giving $4+2=6$. Choosing the free seat accounts for every way exactly two of the seats can be occupied. Reading the lit rows from top to bottom gives **3, 5, 6**. The other five lamp cells stay low.

    Each listed row gives one product in the canonical form. For instance, the product for row 3 is $\overline{A}BC$. On that row all three literals equal 1. On any other row at least one literal is zero. ORing this product with the products for rows 5 and 6 therefore lights the lamp whenever any one of the three specified patterns appears.

    A tempting list is 1, 2, 4. Those rows each have a single 1 and would work if 1 meant free. Here a single 1 represents one occupied seat, leaving two seats free. Check row 1, for instance. Its pattern is $001$, so both $A$ and $B$ are free and the lamp should stay dark. A hardware loading panel can combine the three selected patterns to alert a ride attendant that there is space for a single rider.
- 'type': 'circuit'
  'prompt': |
    The museum map should light on rows $0,2,5,7$ in unsigned $ABC$ order. The inspector's **Required** lamp marks those rows. The installed **Map** has products $\overline{A}\,\overline{B}\,\overline{C}$, $\overline{A}B\overline{C}$, and $ABC$. The board combines the first two into one branch. Find the missing row by lighting **Required** while **Map** stays dark.
  'inputs':
  - 'A'
  - 'B'
  - 'C'
  'gates':
  - 'id': 'lowEnds'
    'type': 'NOR'
    'in':
    - 'A'
    - 'C'
  - 'id': 'highEnds'
    'type': 'AND'
    'in':
    - 'A'
    - 'C'
  - 'id': 'threeHigh'
    'type': 'AND'
    'in':
    - 'highEnds'
    - 'B'
  - 'id': 'installed'
    'type': 'OR'
    'in':
    - 'lowEnds'
    - 'threeHigh'
  - 'id': 'required'
    'type': 'XNOR'
    'in':
    - 'A'
    - 'C'
  'outputs':
    'Required': 'required'
    'Map': 'installed'
  'mode': 'target'
  'target':
    'Required': 1
    'Map': 0
  'explain': |
    Translate each connected product back to its single high row. Three barred variables require three zeros, giving row $000$, or zero. The product with only the middle variable plain selects $010$, or two. The product with every variable plain selects $111$, or seven. The OR gate can light on any of those rows. Comparing their indices with the four required indices leaves **5** as the missing row.

    Follow the two lamps on $101$. The outside bits agree, so the inspector lights Required. The NOR branch on the installed map stays low because the outside bits are high. It represents both products that need $A=C=0$. The other branch needs three high bits, and $B=0$ breaks that path. Both inputs to the installed OR stay low. Row seven might look like the omission if you expect every product to contain a bar. Try $111$ and the three-high branch lights Map immediately.
- 'type': 'input'
  'prompt': |
    A camera flags four-bit lens codes $5$ through $11$ inclusive. Append one pin on the right. Either value of the new pin must preserve the old result. How many full minterms does the **five-input canonical** sum need?
  'answer': '14'
  'accept':
    'num': 14
  'explain': |
    Count the original lens codes including both ends of the interval. They are $5,6,7,8,9,10,11$, giving seven flagged rows. Pick the first row, $0101$. On the new connector it becomes two distinct words, $01010$ and $01011$. The same split occurs for every old row, so the five-input table has $7\times2=14$ flagged rows. Each gets one minterm, giving **14** in the canonical sum.

    As a check, appending a zero doubles an unsigned number and appending a one gives the next number. The two new indices for code five are therefore ten and eleven. The pairs continue without gaps through twenty-two and twenty-three for the last old code. That interval contains fourteen numbers. An answer of seven would leave the new pin out of each product. Such a circuit can flag the right lenses, but a canonical product for five inputs includes a literal for the new pin too.
- 'type': 'input'
  'prompt': |
    A recorder marks a sample if $A=1$ or if both $B=0$ and $C=0$. Write one canonical product per distinct high row. Counting repeated appearances of the same letter in different products, how many literal occurrences are there altogether?
  'answer': '15'
  'accept':
    'num': 15
  'explain': |
    Split the truth table at the first bit. For $A=1$ the recorder marks every sample, giving four high rows because $B,C$ can take four settings. For $A=0$ only $BC=00$ qualifies. This contributes one more row, so five distinct rows need products. Each canonical product mentions all three variables. That gives $5\times3=15$ written literal occurrences.

    You can check by listing the selected words in order, $000$, $100$, $101$, $110$ and $111$. Every word translates into three literals even though the products share some of the same letters. A tempting count of eighteen comes from adding the four rows with $A=1$ to the two rows with $BC=00$ and multiplying by three. The word $100$ meets both rules, so that calculation pays twice for the same minterm. The literal budget for the requested form is **15**.
- 'type': 'explain'
  'prompt': |
    A student has to light a bench lamp on $ABC=001$ or $110$. Explain how to go from those two rows to the canonical circuit. Trace a code that lights it and a neighboring code that leaves it dark.
  'rubric':
  - |
    I used all three inputs in each product and chose each inversion from the corresponding bit.
  - |
    I explained why an OR of the two match signals lights the lamp on either selected row.
  - |
    I traced one selected word and a one-bit neighbor, accounting for both products on the rejected word.
---

How do you turn a truth table into a circuit when several different rows need the same output lamp to light? You already know how to build a minterm that recognizes one row. Give each row that needs a one its own minterm. Connect those minterms to an OR gate so that a match on any selected row lights the lamp.

A **product** is an AND of literals. A **canonical sum of products** is an OR of full minterms, one for each row where the function is one. A **minterm index** is the unsigned row number in the stated input order. With $A$ first and $C$ last, for instance, $m_4$ selects the three-bit word $100$.

A sorting bench sounds a bell on codes $001$, $100$ and $110$. Start with $001$. Its product is $\overline{A}\,\overline{B}C$, since the first two bits must be low and the last high. For $100$ you get $A\overline{B}\,\overline{C}$. For $110$ you get $AB\overline{C}$. Connect the three products together as $m_1+m_4+m_6$. Try code $110$. The first two products give zero and the third gives one, so the bell sounds. Now try $111$. Even the third product fails because its last literal requires a zero. All three OR inputs are low and the bell is quiet.

**Where it breaks.** The two words starting with $1$ might tempt you to replace their products by $A$ alone. That also rings the bell on $111$. Keeping every literal in each product makes it possible to check the construction directly against the original rows.

**Remember**

- Read the input order before assigning numbers to the rows.
- Write one full product for every row with output one.
- OR those products and test a row that should leave the output low.
