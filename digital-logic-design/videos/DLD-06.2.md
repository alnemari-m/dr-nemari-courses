---
title: Using don’t-care conditions
part: true
code: DLD-06.2
course: Digital Logic Design
lecture: 6
lecture_title: Logic minimization
idea: An unspecified output can join a group of ones when doing so removes a literal.
youtube: ''
prev: DLD-06.1
next: DLD-06.3
tries:
- code: Question 1 of 5
  q: 'A stage-light selector reads a three-bit mode $ABC$, with $A$ the most significant bit. Modes 2 and 6 need the spotlight on, modes 3 and 7 are unused and may have either output, and every other mode needs it off. After using the unused modes to make the largest legal group containing 2 and 6, how many literals remain in its product term?

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Write the two required on modes as three-bit words. Mode 2 is $010$ and mode 6 is $110$. They already form a pair because only $A$ changes. If you stopped there, you would need to test two inputs to recognize the pair. The middle bit $B$ must be one and the last bit $C$ must be zero.


    Look at what would happen if you took out the test on $C$. Alongside $010$ you would pick up $011$, which is mode 3. Alongside $110$ you would pick up $111$, which is mode 7. Both extra rows are unused, so lighting the spotlight on those rows satisfies the specification. The group now contains every combination of $A$ and $C$ with $B=1$. Its product is just the single literal $B$, giving an answer of **1**.


    The tempting answer of 2 treats an unused mode as if its output had to be zero. The designer is free to choose its output when making the group. Dropping the last literal as well would turn the spotlight on for every mode, including mode 0, which must stay dark. In a physical selector, leaving some switch codes unassigned can let one switch wire drive the spotlight control directly.

    '
- code: Question 2 of 5
  q: 'A three-bit chime must sound on mode $4$, may do either thing on modes $0,5,7$, and must stay silent elsewhere. A circuit sounds only on modes $4$ and $5$. Does it satisfy the entire specification? Enter yes or no.

    '
  answer: 'yes'
  accept:
    text:
    - 'yes'
  explain: 'Check the required sound first. Mode four produces a tone, so the required one is covered. Next list the modes with fixed silent outputs. Of the eight modes, one, two, three and six fall into that category. The circuit sounds only on four and five, so each of those four silence tests passes. That settles all the specified rows.


    The answer is **yes**. Of the three optional rows, the circuit sounds on five and stays quiet on zero and seven. You can picture the pair it uses by writing four and five as $100$ and $101$. They differ only in the last bit, so a single group can sound the chime for both. Answering no because seven stays quiet would treat every optional row as a required one. The designer is free to use just the optional row that helps form this pair.

    '
- code: Question 3 of 5
  q: 'A tag reader must accept codes $100$, $101$ and $110$. To cover them with one four-cell group that tests only the leading one, which other code needs permission to be accepted? Enter the missing code as an exact decimal index, reading the left bit as most significant.

    '
  answer: '7'
  accept:
    num: 7
  explain: 'Keep the leading bit at one and list the possible endings. The two remaining bits can be $00$, $01$, $10$ or $11$. The first three endings give the three required tag codes. The last produces $111$, which has decimal value $4+2+1=7$. The proposed group works if code **7** may produce one, for example if that code is a don''t-care.


    Check the shape by splitting the group into pairs. The pair $100,101$ lets the last bit vary while the middle bit is zero. For a matching pair with the middle bit high, $110$ needs $111$ alongside it. That completes the rectangle. A tempting shortcut is to circle just the three given codes and declare the leading bit sufficient. A wire that tests only the leading bit has no way to distinguish the missing fourth word, so its required output matters too.

    '
- code: Question 4 of 5
  q: 'A film scanner must light on four-bit codes $8,10$, may light on $9,11,12,14$, and must stay dark elsewhere. A proposed group drives the light from the leading bit alone. As a tester applies decimal codes $8$ through $15$ in order, which is the first code that proves the group illegal? Enter the exact decimal index.

    '
  answer: '13'
  accept:
    num: 13
  explain: 'Every code in the test starts with a binary one, so the proposed wire lights the scanner throughout the sweep. Check the specification in that same order. Eight must light. Nine may light. Ten must light, and eleven and twelve may both light. All five observations are allowed. The next code is thirteen. It appears on neither the required-on list nor the optional list, which puts it among the codes that must stay dark. The first failure is **13**.


    As a check, remove the six allowed codes from the upper half of the four-bit table. The two forbidden ones left there are thirteen and fifteen. Both expose the fault, but the tester reaches thirteen first. Choosing nine would catch the first time the proposed group lights on a don''t-care. Such a reading is acceptable. Only a required zero can disqualify this group during the sweep.

    '
- code: Question 5 of 5
  q: 'A route board needs ones at unsigned $ABC$ codes $0,3,5$, allows either output at $1,2,7$, and requires zeros at $4,6$. With $A$ most significant, what is the smallest total number of literal occurrences in a sum of products covering the required ones? Enter the exact decimal literal count.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Take the four codes with $A=0$. They are zero through three, all required ones or don''t-cares. The literal $\overline{A}$ therefore covers required codes zero and three. Now take the odd codes, one, three, five and seven. Each is allowed to be high, so the literal $C$ covers the remaining required code five. The two groups overlap at one and three, which is harmless for OR. Neither reaches four or six. This construction costs **2** literal occurrences.


    To see why one occurrence cannot suffice, compare the required words $000$, $011$ and $101$. Every bit position takes both values somewhere in that short list. A single plain or inverted literal would exclude at least one required word. A constant high would include the required zeros. It is tempting to draw three separate minterms, costing nine literals. That gives the right outputs, but it spends tests on distinctions you can drop by including the optional cells.

    '
---

What if a switch panel has settings for which the specification allows either output? Those settings give you a choice when drawing a Karnaugh-map group. If adding one of them completes a larger rectangle of ones, you can omit another input test. Make that choice by checking what the specification requires on every cell the new rectangle would cover.

A **don't-care condition**, written $X$ on the map, is an input combination for which either output is acceptable. A **required zero** is a cell where the output must be low. A term you use to turn the output on must keep every required zero outside its group. Once you wire the circuit, it produces an ordinary output bit even on a don't-care row.

Suppose a four-bit sample selector needs its pump on for codes $4$ and $5$. Codes $6$, $7$ and $15$ are unused and have unspecified outputs. All other codes require the pump off. The two required ones, $0100$ and $0101$, let you ignore the last bit already. Their product still tests the first three bits for $010$. Try dropping the third test. You now cover $0110$ and $0111$ as well. Those are the allowed don't-cares $6$ and $7$. All four words share the first two bits $01$, so the shorter product is $\overline{A}B$ for bits $ABCD$ from left to right.

**Where it breaks.** You might try to include code $15$ just because it also carries an $X$. Extending this group to all words with $B=1$ also includes $1100$, code $12$. The pump must be off there. Leaving $15$ uncovered satisfies the specification.

**Remember**

- Cover every required one and keep every required zero out of a group.
- Include an $X$ when it helps complete a legal rectangle.
- Check the actual words admitted by each test you drop.
