---
title: Specifying a function by rows
part: true
code: DLD-04.1
course: Digital Logic Design
lecture: 4
lecture_title: Boolean functions
idea: A truth table specifies the output of a Boolean function for every combination of input bits.
youtube: ''
prev: DLD-03.4
next: DLD-04.2
tries:
- code: Question 1 of 5
  q: 'A library book drop lights its service lamp if the bin is full or if a book is stuck while the hatch is closed. Its truth table lists every combination of three input bits, full, stuck, and closed, with 1 meaning yes for each. How many rows must have lamp output 1? Enter the exact decimal count.

    '
  answer: '5'
  accept:
    num: 5
  explain: 'Start with the rows in which the bin is full. Once the full bit is 1, the rule turns the lamp on for every setting of the other two bits. In the order stuck, closed, those settings are $00$, $01$, $10$, and $11$. That gives four distinct rows with the lamp on.


    Now fix the full bit at 0. A stuck book alone does not meet the remaining condition, and a closed hatch alone does not meet it either. Both bits must be 1. This adds just one row, $011$ in the order full, stuck, closed. The total is **5** rows. As a check, the only rows with the lamp off are $000$, $001$, and $010$. That accounts for all eight possible input combinations.


    An answer of 6 often comes from counting four full-bin rows and two stuck-book-with-closed-hatch rows. Both counts include $111$. A truth table gives each input combination a single row with a single output bit, even if the operator can give two reasons for lighting the lamp on that row. Hardware designers can use these rows as test cases, setting the three sensor inputs in turn and checking that the service lamp follows the stated rule.

    '
- code: Question 2 of 5
  q: 'A seed sorter lists its two sensor bits in the order left, right. Its test card lists the input pairs $10$, $00$, $11$, $01$, with route bits $0$, $0$, $1$, $0$ respectively. Both sensors are high. What route bit does the card specify? Enter exactly one binary digit.

    '
  answer: '1'
  accept:
    text:
    - '1'
    - '0b1'
    - 0B1
  explain: 'Translate the physical observation into the two input bits first. A high left sensor supplies one and a high right sensor also supplies one, so the pair you need is $11$. Look for that pair on the card. It is the third entry, and the third route bit is one. The sorter therefore gets a route bit of **$1$** for this setting.


    You can check by copying the card onto four separate lines, keeping each input pair attached to its route bit as you write it. If you then sort the lines into increasing binary order, the line for $11$ moves to the end and takes its one with it. A reader who jumps straight to the fourth output on the original card gets zero. That shortcut assumes the inputs already appear in counting order. Their labels determine the lookup even when a technician lists the rows in a different order.

    '
- code: Question 3 of 5
  q: 'A packing bench lights a balance indicator when two trays have the same occupancy. Each tray bit is $1$ for occupied and $0$ for empty. In input order $00,01,10,11$, what is the indicator’s output column, read top to bottom? Enter exactly four binary digits, with $1$ meaning lit.

    '
  answer: '1001'
  accept:
    text:
    - '1001'
    - '0b1001'
    - 0B1001
  explain: 'Start with $00$. Both trays are empty, so their occupancy agrees and the indicator lights. On $01$ only the second tray holds a package. The trays differ and the indicator stays dark. On $10$ the occupied tray changes sides, but there is still a difference, so this row also gives zero. On $11$ both trays hold a package and the indicator lights again. Taking the answers in the specified order gives **$1001$**.


    Check the middle two entries by exchanging the trays in your mind. The rule treats the two trays alike, so exchanging them has to preserve the output. The outside entries each describe two trays in the same condition, which is just what the lamp tests for. The answer $0001$ would suit a lamp labeled “both occupied.” It would miss the first row, where the two empty trays satisfy the stated rule just as well as the two occupied trays.

    '
- code: Question 4 of 5
  q: 'A technician tests a panel with three independent input switches. The eight recorded settings, in order, are $101$, $000$, $111$, $010$, $110$, $001$, $011$, $010$. Which input combination still needs a test to complete the truth table? Enter exactly three binary digits in the same switch order.

    '
  answer: '100'
  accept:
    text:
    - '100'
    - '0b100'
    - 0B100
  explain: 'Divide the possible settings into two groups using the first switch. With that switch low, the suffixes should be $00$, $01$, $10$ and $11$. The log contains all four through $000$, $001$, $010$ and $011$. With the switch high, the log shows $101$, $110$ and $111$. Their suffixes cover $01$, $10$ and $11$, leaving $00$ to be tried. Putting the high first switch back in front gives **$100$**.


    As a check, read the logged settings as the unsigned numbers $5$, $0$, $7$, $2$, $6$, $1$, $3$ and $2$. Counting from zero through seven reveals that four is absent and two appears twice. It is tempting to pick $010$ because it is the row where the logging mistake becomes visible. Testing it again would give a third observation of the same combination. To specify the missing output you need a measurement with the switches actually set to $100$.

    '
- code: Question 5 of 5
  q: 'A four-input panel has one output bit per row. The designer has fixed the output on every row with $A=0$ and every row with $B=1$. On each remaining row you may freely choose either output bit. With input order $A,B,C,D$ fixed, how many different completed output columns are possible? Enter the exact decimal count.

    '
  answer: '16'
  accept:
    num: 16
  explain: 'A row is still open only if it escaped both decisions. It must have $A=1$ to escape the first decision and $B=0$ to escape the second. That fixes the first two digits at $10$. The last two can be $00$, $01$, $10$ or $11$, so there are four open rows. Each one gives you a choice between zero and one. Those choices are independent, giving $2\times2\times2\times2=16$ different completed output columns.


    You can check by writing down just the four missing outputs in a fixed order. Every four-bit word is a possible set of choices, from $0000$ through $1111$. Changing even one of those digits changes the specified output for a real input combination. Answering four would give the number of open rows. A completed column contains a decision for every one of those rows, which is why **16** different columns can agree on all the entries already fixed.

    '
---

How could you tell someone exactly when a desk lamp should light, including the cases when it should stay dark? Start with two input wires. Let $D=1$ mean the room is dark and $S=1$ mean the lamp’s sleep switch is on. The lamp should light in a dark room unless the sleep switch is on. A **Boolean function** assigns a single output bit to each possible combination of input bits. Here the output bit is one when the lamp should light.

Build a **truth table** by giving every distinct input combination its own row. Put the column names in a fixed order so you know which switch each digit describes. Hold $D$ at zero and try both values of $S$. Then hold $D$ at one and try both again. In a bright room the lamp stays off for either switch setting. In a dark room the switch decides the output.

| Dark $D$ | Sleep $S$ | Lamp |
| --- | --- | --- |
| $0$ | $0$ | $0$ |
| $0$ | $1$ | $0$ |
| $1$ | $0$ | $1$ |
| $1$ | $1$ | $0$ |

Now you can use the table in either direction. Given a dark room with the sleep switch on, follow the bottom row across and read zero. Given a report that the lamp is lit, scan the output column for a one and read the inputs on that row. Where can a specification break? Leaving the bottom row blank would leave two readers free to choose different outputs for the same setting. An explicit zero settles that case.

**Remember**

- Label the inputs and say what a one means on each wire.
- With $n$ independent input bits, cover all $2^n$ combinations.
- Give every row one definite output, even when several rows have the same output.
