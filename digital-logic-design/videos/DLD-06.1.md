---
'title': 'Grouping adjacent Karnaugh map cells'
'part': true
'code': 'DLD-06.1'
'course': 'Digital Logic Design'
'lecture': 6
'lecture_title': 'Logic minimization'
'idea': 'In a rectangular group with power-of-two side lengths, the variables that change across its cells disappear from the product term.'
'youtube': ''
'prev': 'DLD-05.4'
'next': 'DLD-06.2'
'lab':
- 'type': 'guess'
  'prompt': |
    A lamp lights on $ABC=000,010,100,110$ and on no other word. You can unplug two switch wires if the remaining wire, possibly inverted, still gives the right lamp reading on all eight settings. Which wire would you keep?
  'options':
  - |
    Keep A and invert it.
  - |
    Keep C and invert it.
  - |
    Keep B and invert it.
  'reveal': |
    Look at the four lit words in pairs. The pair $000,100$ lets the first switch move without changing the lamp. The pair $010,110$ does the same with the middle switch high. Put the pairs together and the first two switches have taken all four combinations. The last switch stayed low throughout. Inverting that last wire therefore lights the lamp on exactly the four given words. The four other words all end in one and give a dark lamp.

    Keeping inverted $A$ looks promising if you test only $000$ and $010$. Try $100$ as well and that wire goes low on a required lit row. A Karnaugh map places the four lit words in a rectangle, which can cross an edge. Reading every label in the rectangle shows which inputs are free to change and which single test still matters.
- 'type': 'grid'
  'prompt': |
    Keep your pencil in the same row. It starts in column $BC=10$ and moves one position **right**, wrapping at the edge. Mark the landing column with a one and the other three columns with zeros.
  'head':
  - 'BC'
  - '00'
  - '01'
  - '11'
  - '10'
  'rows':
  - - 'Landing column'
    - '?'
    - '?'
    - '?'
    - '?'
  'values': '01'
  'answer': '1000'
  'explain': |
    Write the four column labels on a strip of paper in the stated order. The starting label occupies the last place on the strip. Bring the two ends of the strip together as they are connected on a Karnaugh map. The next label to the right of the last place is the first label, **$00$**. Mark that first column with one. The pencil has one landing place, so all three remaining cells take zero.

    Check the bits across that join. In going from $10$ to $00$, the first bit changes and the second stays zero. That is exactly the one-bit change you expect between neighboring map cells. Column $11$ also differs from the starting label by one bit, so the bit-change test alone cannot settle the direction. On this labeled map $11$ lies immediately to the left of $10$. Following the requested direction takes you across the seam.
- 'type': 'grid'
  'prompt': |
    A single group drives the fan on unsigned $ABC$ rows $0,1,4,5$. Which bit stays fixed throughout the group? Use it to set the fan output for these four tests, in the order shown.
  'head':
  - 'Test word ABC'
  - 'Fan'
  'rows':
  - - '110'
    - '?'
  - - '101'
    - '?'
  - - '010'
    - '?'
  - - '000'
    - '?'
  'values': '01'
  'answer': '0101'
  'explain': |
    Expand the group indices into three-bit words. They are $000$, $001$, $100$ and $101$. The outside bits take all four combinations while the middle bit stays at zero. A single test for a low middle bit therefore identifies the entire group. Read that bit from the four test words in order. Its values are one, zero, one and zero, so the group's output is **$0101$**.

    For a second check, read the test words as decimal row indices. They give six, five, two and zero. Only five and zero appear in the group, so the second and fourth tests turn the fan on. An answer of $1010$ would copy the levels of the middle wire directly. A fixed zero in a group calls for the inverse of its variable, so a high middle wire actually takes the fan outside this group.
- 'type': 'grid'
  'prompt': |
    Two ones mark opposite corners of a greenhouse map group. Complete the **smallest** rectangle containing both, using the edge connection. Set each blank to one if it belongs to that group and zero otherwise. Read the labels across the completed group to find how many literal tests survive.
  'head':
  - 'AB / CD'
  - '00'
  - '01'
  - '11'
  - '10'
  'rows':
  - - '00'
    - '0'
    - '0'
    - '0'
    - '0'
  - - '01'
    - '1'
    - '?'
    - '?'
    - '?'
  - - '11'
    - '?'
    - '?'
    - '?'
    - '1'
  - - '10'
    - '0'
    - '0'
    - '0'
    - '0'
  'values': '01'
  'answer': '001100'
  'explain': |
    Read the row labels first. In row $01$, $A$ is zero and $B$ is one. In row $11$, $A$ is one and $B$ is still one. A test for $B=1$ admits both rows. A test for either value of $A$ would throw away one of the rows the designer circled.

    Now read the column labels in the same way. Going from $00$ to $10$ changes $C$ while $D$ stays zero. These two columns touch across the edge of a Karnaugh map. Fill the two unmarked corners where those rows cross the outside columns. Each selected row now reads $1001$. All four corners satisfy the same two conditions, $B=1$ and $D=0$. The product $B\overline{D}$ therefore uses **2 literals**.

    You can check the coverage by choosing either value for $A$ and either value for $C$. Those choices give $2\times2=4$ distinct input combinations, exactly the four circled cells. An answer of 3 can come from drawing a separate vertical pair in each outside column. Each pair alone would still need a test on $C$, but the full group accepts both values of $C$. In the greenhouse controller, the gate that recognizes this part of the misting rule needs connections to just $B$ and the inverted $D$ signal.
- 'type': 'input'
  'prompt': |
    A four-switch alarm should sound only on unsigned $ABCD$ rows $1$ and $7$. A sketch keeps just the literals common to those two rows. Which is the **lowest decimal row** on which that product gives a false alarm?
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    Write the intended rows as $0001$ and $0111$. Both start with zero and end with one, so the sketch keeps $\overline{A}D$. Once the two middle tests disappear, the product also accepts either bit in either middle position. Fill in $BC$ with $00$, $01$, $10$ and $11$. The resulting words are $0001$, $0011$, $0101$ and $0111$, with decimal indices one, three, five and seven.

    Compare that list with the two required ones. Rows three and five are false alarms, and the first of them in decimal order is **3**. Row five is a real failure too, but choosing it skips the lower index. The original cells differ in two input bits. To drop both tests, the map would need the other two corners of the rectangle to be ones as well. The stated alarm has zeros in both of those corners.
- 'type': 'input'
  'prompt': |
    Two entire $CD$ rows of a four-input map are high, $AB=00$ and $AB=10$. Every other cell is zero. Compare one product per high row with one group joined across the edge. How many written literal occurrences does the merge save?
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    First count what the two separate products cost. Within a complete row, the column bits take all four settings. The product for row $00$ therefore needs just $\overline{A}\,\overline{B}$, and the product for row $10$ needs $A\overline{B}$. Each costs two literal occurrences, giving four occurrences on the original parts list.

    Now put the rows together. Their labels touch across the edge in Gray order. The combined group includes both values of $A$ with $B=0$ and every value of $CD$. It needs only $\overline{B}$, costing one occurrence. The saving is $4-1=3$. You can account for the **3** removed occurrences directly. Both occurrences involving $A$ disappear, and the two copies of $\overline{B}$ become one. An answer of one counts only the variable that becomes free during the merge. The question counts every occurrence in the two written products.
- 'type': 'explain'
  'prompt': |
    Someone circles $000$ and $110$ and crosses out both changing inputs. Use a three-input map to explain which other cells must belong to that group, how its rectangle wraps, and when the shorter product works.
  'rubric':
  - |
    I named the two extra words admitted when both changing inputs are free.
  - |
    I placed the words in both rows of a Gray-ordered map and identified the columns that touch across the edge.
  - |
    I gave the surviving literal with the correct polarity and explained what a required zero inside the rectangle would do.
---

If four truth-table rows turn on the same lamp, do you always need four separate products? Put the rows on a grid where neighboring cells differ in just one input bit. A rectangle of ones can often be described by a few tests that all its cells pass. Any input that runs through both values freely inside the rectangle disappears from its product term.

A **Karnaugh map** gives each input combination one cell labeled with its output. **Gray order** arranges the labels so that neighboring positions differ in one bit, including the last and first positions. A **group** is a rectangle of selected cells whose height and width are each a power of two. Opposite edges of the map touch.

Here a lamp reads three switches. Use $A$ to choose the row and $BC$ to choose the column. The entries are the lamp outputs.

| Row $A$ / column $BC$ | $00$ | $01$ | $11$ | $10$ |
| --- | --- | --- | --- | --- |
| $0$ | $1$ | $0$ | $0$ | $1$ |
| $1$ | $1$ | $0$ | $0$ | $1$ |

Join the two outside columns across the seam and take both rows. Read the four words in this group as $000$, $010$, $100$ and $110$. For either value of $A$, both values of $B$ occur. The last bit stays zero throughout. The single literal $\overline{C}$ therefore lights the lamp on precisely those four words.

**Where it breaks.** Taking just $000$ and $110$ and crossing out both changing bits would also admit $010$ and $100$. You earn the right to drop both tests by checking all four cells of the rectangle.

**Remember**

- Read the labels in Gray order, including across the edges.
- Check every cell inside the rectangle you select.
- Keep each fixed input as a literal with the polarity its value requires.
