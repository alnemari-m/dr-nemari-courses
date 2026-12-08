---
'title': 'Using don’t-care conditions'
'part': true
'code': 'DLD-06.2'
'course': 'Digital Logic Design'
'lecture': 6
'lecture_title': 'Logic minimization'
'idea': 'An unspecified output can join a group of ones when doing so removes a literal.'
'youtube': ''
'prev': 'DLD-06.1'
'next': 'DLD-06.3'
'lab':
- 'type': 'guess'
  'prompt': |
    A pump must run on $0100$ and $0101$. Codes $0110$, $0111$ and $1111$ are unused and may give either output. All other codes must keep the pump off. Which change can you make to the test for a prefix of $010$?
  'options':
  - |
    Shorten it to a prefix of $01$.
  - |
    Keep all three tests because running on any unused code would be a fault.
  - |
    Keep only the second bit high so the pump also runs on every unused code.
  'reveal': |
    A prefix of $01$ admits four words. Its endings $00$ and $01$ give the two required pump settings. Its endings $10$ and $11$ give two unused settings, both of which are allowed to run the pump. The first two bits therefore suffice. You can leave the third unused word, $1111$, outside the group. An unused word carries no obligation to turn the pump on.

    It is tempting to keep just the second bit because that would collect all three unused settings in one group. Try $1100$ on that wire. The second bit is high, yet the pump must stay off there. A don't-care, written $X$, lets you include that particular cell when it helps form a larger group. It gives you no permission to include a required zero that the same shortened test would also accept.
- 'type': 'choice'
  'prompt': |
    A chime must sound on mode $4$, may sound on $0,5,7$, and must stay silent elsewhere. The wired chime sounds only on $4$ and $5$. Which test report should you sign?
  'options':
  - |
    Fail because optional modes 0 and 7 are silent.
  - |
    Pass because every required sound and silence is correct.
  - |
    Fail because optional mode 5 sounds.
  'correct': 1
  'explain': |
    Check the required sound first. Mode four produces a tone, so the required one is covered. Next list the modes with fixed silent outputs. Of the eight modes, one, two, three and six fall into that category. The circuit sounds only on four and five, so each of those four silence tests passes. That settles all the specified rows.

    The answer is **yes**. Of the three optional rows, the circuit sounds on five and stays quiet on zero and seven. You can picture the pair it uses by writing four and five as $100$ and $101$. They differ only in the last bit, so a single group can sound the chime for both. Answering no because seven stays quiet would treat every optional row as a required one. The designer is free to use just the optional row that helps form this pair.
- 'type': 'input'
  'prompt': |
    A tag reader must accept $100,101,110$. To cover them in one four-cell group driven by the leading bit alone, which **additional decimal code** must be allowed to pass? Read the left bit as most significant.
  'answer': '7'
  'accept':
    'num': 7
  'explain': |
    Keep the leading bit at one and list the possible endings. The two remaining bits can be $00$, $01$, $10$ or $11$. The first three endings give the three required tag codes. The last produces $111$, which has decimal value $4+2+1=7$. The proposed group works if code **7** may produce one, for example if that code is a don't-care.

    Check the shape by splitting the group into pairs. The pair $100,101$ lets the last bit vary while the middle bit is zero. For a matching pair with the middle bit high, $110$ needs $111$ alongside it. That completes the rectangle. A tempting shortcut is to circle just the three given codes and declare the leading bit sufficient. A wire that tests only the leading bit has no way to distinguish the missing fourth word, so its required output matters too.
- 'type': 'grid'
  'prompt': |
    Spotlight modes $2$ and $6$ must be on. Modes $3$ and $7$ have unspecified outputs, and all other modes must be off. Two cells in the map are left for you to set. Choose their **implemented outputs** to make the largest legal group containing both required ones. Then read the group's surviving literal from the labels.
  'head':
  - 'A / BC'
  - '00'
  - '01'
  - '11'
  - '10'
  'rows':
  - - '0'
    - '0'
    - '0'
    - '?'
    - '1'
  - - '1'
    - '0'
    - '0'
    - '?'
    - '1'
  'values': '01'
  'answer': '11'
  'explain': |
    Write the two required on modes as three-bit words. Mode 2 is $010$ and mode 6 is $110$. They already form a pair because only $A$ changes. If you stopped there, you would need to test two inputs to recognize the pair. The middle bit $B$ must be one and the last bit $C$ must be zero.

    Look at what would happen if you took out the test on $C$. Alongside $010$ you would pick up $011$, which is mode 3. Alongside $110$ you would pick up $111$, which is mode 7. Both extra rows are unused. Set both blanks in column $11$ to one and the rectangle stretches across both rows and both right-hand columns. The group now contains every combination of $A$ and $C$ with $B=1$. Its product is the single literal $B$.

    Leaving both blanks at zero keeps an unnecessary second literal by treating an unused mode as if it had to stay dark. The designer is free to choose its output when making the group. Dropping the last literal as well would turn the spotlight on for every mode, including mode 0, which must stay dark. In a physical selector, leaving some switch codes unassigned can let one switch wire drive the spotlight control directly.
- 'type': 'grid'
  'prompt': |
    A scanner must light on $8,10$, may light on $9,11,12,14$, and must stay dark elsewhere. A technician tries using just the leading bit. In the sweep below, fill the **specified** output with $1$, $0$ or $X$ for either. Compare it with the measured column to find the first code that proves the wire illegal.
  'head':
  - 'Code (decimal)'
  - 'Measured'
  - 'Specification'
  'rows':
  - - '8'
    - '1'
    - '?'
  - - '9'
    - '1'
    - '?'
  - - '10'
    - '1'
    - '?'
  - - '11'
    - '1'
    - '?'
  - - '12'
    - '1'
    - '?'
  - - '13'
    - '1'
    - '?'
  - - '14'
    - '1'
    - '?'
  - - '15'
    - '1'
    - '?'
  'values': '01X'
  'answer': '1X1XX0X0'
  'explain': |
    Every code in the test starts with a binary one, so the proposed wire lights the scanner throughout the sweep. Check the specification in that same order. Eight must light. Nine may light. Ten must light, and eleven and twelve may both light. All five observations are allowed. The next code is thirteen. It appears on neither the required-on list nor the optional list, which puts it among the codes that must stay dark. The first failure is **13**.

    As a check, remove the six allowed codes from the upper half of the four-bit table. The two forbidden ones left there are thirteen and fifteen. Both expose the fault, but the tester reaches thirteen first. Choosing nine would catch the first time the proposed group lights on a don't-care. Such a reading is acceptable. Keep the entries for fourteen and fifteen distinct too. Fourteen takes $X$, since either reading passes there. Fifteen takes zero and exposes the second failure.
- 'type': 'input'
  'prompt': |
    A route board requires ones on unsigned $ABC$ codes $0,3,5$, allows either output at $1,2,7$, and requires zeros at $4,6$. What is the fewest total literal occurrences in a sum of products that meets the specification?
  'answer': '2'
  'accept':
    'num': 2
  'explain': |
    Take the four codes with $A=0$. They are zero through three, all required ones or don't-cares. The literal $\overline{A}$ therefore covers required codes zero and three. Now take the odd codes, one, three, five and seven. Each is allowed to be high, so the literal $C$ covers the remaining required code five. The two groups overlap at one and three, which is harmless for OR. Neither reaches four or six. This construction costs **2** literal occurrences.

    To see why one occurrence cannot suffice, compare the required words $000$, $011$ and $101$. Every bit position takes both values somewhere in that short list. A single plain or inverted literal would exclude at least one required word. A constant high would include the required zeros. It is tempting to draw three separate minterms, costing nine literals. That gives the right outputs, but it spends tests on distinctions you can drop by including the optional cells.
- 'type': 'explain'
  'prompt': |
    A portrait light must turn on at $ABC=100$, may turn on at $101$ and $111$, and must stay off elsewhere. Teach a partner how to use one optional cell to shorten the product. Explain what goes wrong if they try to cover every word starting with one.
  'rubric':
  - |
    I named the pair, the bit it frees, and the product for that pair.
  - |
    I explained why the remaining optional cell can stay outside the group.
  - |
    I identified a required zero a leading-bit-only circuit would light and traced that word through the proposed wire.
---

What if a switch panel has settings for which the specification allows either output? Those settings give you a choice when drawing a Karnaugh-map group. If adding one of them completes a larger rectangle of ones, you can omit another input test. Make that choice by checking what the specification requires on every cell the new rectangle would cover.

A **don't-care condition**, written $X$ on the map, is an input combination for which either output is acceptable. A **required zero** is a cell where the output must be low. A term you use to turn the output on must keep every required zero outside its group. Once you wire the circuit, it produces an ordinary output bit even on a don't-care row.

Suppose a four-bit sample selector needs its pump on for codes $4$ and $5$. Codes $6$, $7$ and $15$ are unused and have unspecified outputs. All other codes require the pump off. The two required ones, $0100$ and $0101$, let you ignore the last bit already. Their product still tests the first three bits for $010$. Try dropping the third test. You now cover $0110$ and $0111$ as well. Those are the allowed don't-cares $6$ and $7$. All four words share the first two bits $01$, so the shorter product is $\overline{A}B$ for bits $ABCD$ from left to right.

**Where it breaks.** You might try to include code $15$ just because it also carries an $X$. Extending this group to all words with $B=1$ also includes $1100$, code $12$. The pump must be off there. Leaving $15$ uncovered satisfies the specification.

**Remember**

- Cover every required one and keep every required zero out of a group.
- Include an $X$ when it helps complete a legal rectangle.
- Check the actual words admitted by each test you drop.
