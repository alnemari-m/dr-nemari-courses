---
title: Grouping adjacent Karnaugh map cells
part: true
code: DLD-06.1
course: Digital Logic Design
lecture: 6
lecture_title: Logic minimization
idea: In a rectangular group with power-of-two side lengths, the variables that change across its cells disappear from the product term.
youtube: ''
prev: DLD-05.4
next: DLD-06.2
tries:
- code: Question 1 of 5
  q: 'A greenhouse mist controller has a four-input Karnaugh map whose $AB$ rows and $CD$ columns both run in the order $00,01,11,10$. The designer circles the four ones where rows $01$ and $11$ meet columns $00$ and $10$, wrapping across the left and right edges. How many literals (individual input tests) remain in the product term for that group?

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Read the row labels first. In row $01$, $A$ is zero and $B$ is one. In row $11$, $A$ is one and $B$ is still one. A test for $B=1$ admits both rows. A test for either value of $A$ would throw away one of the rows the designer circled.


    Now read the column labels in the same way. Going from $00$ to $10$ changes $C$ while $D$ stays zero. These two columns touch across the edge of a Karnaugh map. Wherever the two selected rows cross the two selected columns, the same two conditions hold together, $B=1$ and $D=0$. The product $B\overline{D}$ therefore uses **2 literals**.


    You can check the coverage by choosing either value for $A$ and either value for $C$. Those choices give $2\times2=4$ distinct input combinations, exactly the four circled cells. An answer of 3 can come from drawing a separate vertical pair in each outside column. Each pair alone would still need a test on $C$, but the full group accepts both values of $C$. In the greenhouse controller, the gate that recognizes this part of the misting rule needs connections to just $B$ and the inverted $D$ signal.

    '
- code: Question 2 of 5
  q: 'A bench map puts $BC$ across the columns in the order $00,01,11,10$. Your pencil starts at column $10$ and moves one column to the right, wrapping at the edge and staying in the same row. Which column does it reach? Enter exactly two binary digits in $BC$ order (for example, $11$).

    '
  answer: '00'
  accept:
    text:
    - '00'
    - '0b00'
    - 0B00
  explain: 'Write the four column labels on a strip of paper in the stated order. The starting label occupies the last place on the strip. Bring the two ends of the strip together as they are connected on a Karnaugh map. The next label to the right of the last place is the first label, **$00$**. The row label stays fixed during the move.


    Check the bits across that join. In going from $10$ to $00$, the first bit changes and the second stays zero. That is exactly the one-bit change you expect between neighboring map cells. The answer $11$ also differs from the starting label by one bit, so the bit-change test alone cannot settle the direction. On this labeled map $11$ lies immediately to the left of $10$. Following the requested direction takes you across the seam.

    '
- code: Question 3 of 5
  q: 'A fan circuit has a three-input map with one group covering unsigned $ABC$ rows $0,1,4,5$, with $A$ most significant. The group alone drives the fan. What does it output on $110$, $101$, $010$, $000$, in that order? Enter exactly four binary digits, first test on the left (for example, $1010$).

    '
  answer: '0101'
  accept:
    text:
    - '0101'
    - '0b0101'
    - 0B0101
  explain: 'Expand the group indices into three-bit words. They are $000$, $001$, $100$ and $101$. The outside bits take all four combinations while the middle bit stays at zero. A single test for a low middle bit therefore identifies the entire group. Read that bit from the four test words in order. Its values are one, zero, one and zero, so the group''s output is **$0101$**.


    For a second check, read the test words as decimal row indices. They give six, five, two and zero. Only five and zero appear in the group, so the second and fourth tests turn the fan on. An answer of $1010$ would copy the levels of the middle wire directly. A fixed zero in a group calls for the inverse of its variable, so a high middle wire actually takes the fan outside this group.

    '
- code: Question 4 of 5
  q: 'A four-switch alarm has ones only on unsigned $ABCD$ rows $1$ and $7$, with $A$ most significant. A sketch keeps just the literals common to those two rows and claims the resulting product implements the alarm. What is the lowest decimal row index on which this product wrongly raises the alarm? Enter the exact integer.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Write the intended rows as $0001$ and $0111$. Both start with zero and end with one, so the sketch keeps $\overline{A}D$. Once the two middle tests disappear, the product also accepts either bit in either middle position. Fill in $BC$ with $00$, $01$, $10$ and $11$. The resulting words are $0001$, $0011$, $0101$ and $0111$, with decimal indices one, three, five and seven.


    Compare that list with the two required ones. Rows three and five are false alarms, and the first of them in decimal order is **3**. Row five is a real failure too, but choosing it skips the lower index. The original cells differ in two input bits. To drop both tests, the map would need the other two corners of the rectangle to be ones as well. The stated alarm has zeros in both of those corners.

    '
- code: Question 5 of 5
  q: 'A four-input map has ones across all four $CD$ columns in each of rows $AB=00$ and $AB=10$, and zeros elsewhere. A parts list counts literal occurrences in one product per row. How many literal occurrences does it save by joining the two rows across the map edge into one group? Enter the exact decimal number saved.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'First count what the two separate products cost. Within a complete row, the column bits take all four settings. The product for row $00$ therefore needs just $\overline{A}\,\overline{B}$, and the product for row $10$ needs $A\overline{B}$. Each costs two literal occurrences, giving four occurrences on the original parts list.


    Now put the rows together. Their labels touch across the edge in Gray order. The combined group includes both values of $A$ with $B=0$ and every value of $CD$. It needs only $\overline{B}$, costing one occurrence. The saving is $4-1=3$. You can account for the **3** removed occurrences directly. Both occurrences involving $A$ disappear, and the two copies of $\overline{B}$ become one. An answer of one counts only the variable that becomes free during the merge. The question counts every occurrence in the two written products.

    '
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
