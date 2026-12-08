---
'title': 'Specifying a function by rows'
'part': true
'code': 'DLD-04.1'
'course': 'Digital Logic Design'
'lecture': 4
'lecture_title': 'Boolean functions'
'idea': 'A truth table specifies the output of a Boolean function for every combination of input bits.'
'youtube': ''
'prev': 'DLD-03.4'
'next': 'DLD-04.2'
'lab':
- 'type': 'guess'
  'prompt': |
    A two-button panel has been tested on three switch settings. Its lamp was off for $00$, on for $01$ and on for $10$. The power cuts out before anyone tries $11$. What can you enter in the last row from these observations alone?
  'options':
  - |
    On, because either button lit the lamp by itself.
  - |
    Off, because pressing the second button must cancel the first.
  - |
    Either value is still possible. The last setting needs a test or a rule.
  'reveal': |
    Leave that entry open until you have a rule or a measurement for it. Imagine wiring the lamp to light whenever at least one button is held. That panel would pass all three tests and light on $11$. Now imagine a panel that lights when exactly one button is held. It too would pass all three tests, and it would go dark on $11$. The log so far would look identical on the two benches.

    There are four ways to set two independent buttons. The untested setting deserves a row even if its eventual output repeats one you have already seen. Predicting that the lamp must light because each button worked alone adds an assumption about how the buttons interact. Predicting that it must go dark adds a different assumption. Recording what happens with both buttons held would settle which output belongs on that row.
- 'type': 'input'
  'prompt': |
    A seed sorter lists its two sensor bits in the order left, right. Its test card lists the input pairs $10$, $00$, $11$, $01$, with route bits $0$, $0$, $1$, $0$ respectively. Both sensors are high. What route bit does the card specify? Enter exactly one binary digit.
  'answer': '1'
  'accept':
    'text':
    - '1'
    - '0b1'
    - '0B1'
  'explain': |
    Translate the physical observation into the two input bits first. A high left sensor supplies one and a high right sensor also supplies one, so the pair you need is $11$. Look for that pair on the card. It is the third entry, and the third route bit is one. The sorter therefore gets a route bit of **$1$** for this setting.

    You can check by copying the card onto four separate lines, keeping each input pair attached to its route bit as you write it. If you then sort the lines into increasing binary order, the line for $11$ moves to the end and takes its one with it. A reader who jumps straight to the fourth output on the original card gets zero. That shortcut assumes the inputs already appear in counting order. Their labels determine the lookup even when a technician lists the rows in a different order.
- 'type': 'grid'
  'prompt': |
    A packing bench compares two trays. Each occupancy bit is $1$ for occupied and $0$ for empty. The balance lamp lights when the occupancies match. Fill its output on each row, including the row before either package arrives.
  'head':
  - 'Left tray'
  - 'Right tray'
  - 'Lamp'
  'rows':
  - - '0'
    - '0'
    - '?'
  - - '0'
    - '1'
    - '?'
  - - '1'
    - '0'
    - '?'
  - - '1'
    - '1'
    - '?'
  'values': '01'
  'answer': '1001'
  'explain': |
    Start with $00$. Both trays are empty, so their occupancy agrees and the indicator lights. On $01$ only the second tray holds a package. The trays differ and the indicator stays dark. On $10$ the occupied tray changes sides, but there is still a difference, so this row also gives zero. On $11$ both trays hold a package and the indicator lights again. Taking the answers in the specified order gives **$1001$**.

    Check the middle two entries by exchanging the trays in your mind. The rule treats the two trays alike, so exchanging them has to preserve the output. The outside entries each describe two trays in the same condition, which is just what the lamp tests for. The answer $0001$ would suit a lamp labeled “both occupied.” It would miss the first row, where the two empty trays satisfy the stated rule just as well as the two occupied trays.
- 'type': 'bits'
  'prompt': |
    A technician recorded $101$, $000$, $111$, $010$, $110$, $001$, $011$, $010$ on a three-switch panel. Set the switches to the combination that still needs a test. Keep the same switch order as the log.
  'width': 3
  'answer': '100'
  'show': 'none'
  'explain': |
    Divide the possible settings into two groups using the first switch. With that switch low, the suffixes should be $00$, $01$, $10$ and $11$. The log contains all four through $000$, $001$, $010$ and $011$. With the switch high, the log shows $101$, $110$ and $111$. Their suffixes cover $01$, $10$ and $11$, leaving $00$ to be tried. Putting the high first switch back in front gives **$100$**.

    As a check, read the logged settings as the unsigned numbers $5$, $0$, $7$, $2$, $6$, $1$, $3$ and $2$. Counting from zero through seven reveals that four is absent and two appears twice. It is tempting to pick $010$ because it is the row where the logging mistake becomes visible. Testing it again would give a third observation of the same combination. To specify the missing output you need a measurement with the switches actually set to $100$.
- 'type': 'grid'
  'prompt': |
    The library book drop needs service if the bin is full, or if a book is stuck while the hatch is closed. Each sensor reads $1$ when its label is true. Fill the lamp column, then count how many settings call for service.
  'head':
  - 'Full'
  - 'Stuck'
  - 'Closed'
  - 'Service lamp'
  'rows':
  - - '0'
    - '0'
    - '0'
    - '?'
  - - '0'
    - '0'
    - '1'
    - '?'
  - - '0'
    - '1'
    - '0'
    - '?'
  - - '0'
    - '1'
    - '1'
    - '?'
  - - '1'
    - '0'
    - '0'
    - '?'
  - - '1'
    - '0'
    - '1'
    - '?'
  - - '1'
    - '1'
    - '0'
    - '?'
  - - '1'
    - '1'
    - '1'
    - '?'
  'values': '01'
  'answer': '00011111'
  'explain': |
    Start with the rows in which the bin is full. Once the full bit is 1, the rule turns the lamp on for every setting of the other two bits. In the order stuck, closed, those settings are $00$, $01$, $10$, and $11$. That gives four distinct rows with the lamp on.

    Now fix the full bit at 0. A stuck book alone does not meet the remaining condition, and a closed hatch alone does not meet it either. Both bits must be 1. This adds just one row, $011$ in the order full, stuck, closed. Reading down the lamp column gives $00011111$, so **5** rows call for service. As a check, the only rows with the lamp off are $000$, $001$, and $010$. That accounts for all eight possible input combinations.

    An answer of 6 often comes from counting four full-bin rows and two stuck-book-with-closed-hatch rows. Both counts include $111$. A truth table gives each input combination a single row with a single output bit, even if the operator can give two reasons for lighting the lamp on that row. Hardware designers can use these rows as test cases, setting the three sensor inputs in turn and checking that the service lamp follows the stated rule.
- 'type': 'input'
  'prompt': |
    A four-input panel has one output bit per row. The designer has fixed the output on every row with $A=0$ and every row with $B=1$. On each remaining row you may freely choose either output bit. With input order $A,B,C,D$ fixed, how many different completed output columns are possible? Enter the exact decimal count.
  'answer': '16'
  'accept':
    'num': 16
  'explain': |
    A row is still open only if it escaped both decisions. It must have $A=1$ to escape the first decision and $B=0$ to escape the second. That fixes the first two digits at $10$. The last two can be $00$, $01$, $10$ or $11$, so there are four open rows. Each one gives you a choice between zero and one. Those choices are independent, giving $2\times2\times2\times2=16$ different completed output columns.

    You can check by writing down just the four missing outputs in a fixed order. Every four-bit word is a possible set of choices, from $0000$ through $1111$. Changing even one of those digits changes the specified output for a real input combination. Answering four would give the number of open rows. A completed column contains a decision for every one of those rows, which is why **16** different columns can agree on all the entries already fixed.
- 'type': 'explain'
  'prompt': |
    You’re handing a three-switch panel to a technician who has eight measurements, two of them taken at $101$. Explain how to check whether that log specifies a Boolean function on every setting and how to finish the job.
  'rubric':
  - |
    I fixed a switch order and explained how to list every distinct input pattern.
  - |
    I explained how a repeated measurement can hide an untested setting even in a log with eight entries.
  - |
    I described how to find and test the missing settings and record one definite lamp bit for each.
  - |
    I explained why a blank output leaves open two behaviors that an explicit zero would distinguish.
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
