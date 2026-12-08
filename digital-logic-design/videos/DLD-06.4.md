---
'title': 'Grouping binary-coded decimal inputs'
'part': true
'code': 'DLD-06.4'
'course': 'Digital Logic Design'
'lecture': 6
'lecture_title': 'Logic minimization'
'idea': 'For the top segment, grouping digits 8–9 with unused BCD codes 10–15 gives the most significant bit as one prime implicant.'
'youtube': ''
'prev': 'DLD-06.3'
'next': 'DLD-07.1'
'lab':
- 'type': 'guess'
  'prompt': |
    A decimal display needs one circuit branch to light the top bar for digits $8$ and $9$. Other branches handle the smaller digits. The six unused four-bit codes can display anything. How many of the four input wires does this branch need to inspect?
  'options':
  - |
    Three wires, to check the shared prefix of 8 and 9.
  - |
    Two wires, to check that the first bit is high and the next is low.
  - |
    One wire, to check that the first bit is high.
  'reveal': |
    Put digit eight on the connector as $1000$, then change it to nine, $1001$. The low wire changes while the branch stays on. Now hold the first bit high and try every setting of the last three wires. After eight and nine you reach ten through fifteen. Those codes never represent decimal digits, and the specification allows this branch to light the bar on all six. No valid smaller digit begins with a one. The leading wire alone therefore recognizes a legal eight-cell group.

    Checking the prefix $100$ would work, but would spend two extra tests to keep the branch off on unused codes. Checking $10$ would spend one extra test. Try digit seven before wiring the branch directly to the display. Its leading bit is low even though seven needs a top bar. Another term must light the segment there.
- 'type': 'grid'
  'prompt': |
    Probe the branch that covers codes $8$ through $15$, before it joins other top-segment terms. The jig presents these connector words from top to bottom. Set the **branch output** for each reading.
  'head':
  - 'Connector (8421)'
  - 'Branch output'
  'rows':
  - - '1100'
    - '?'
  - - '0111'
    - '?'
  - - '1001'
    - '?'
  'values': '01'
  'answer': '101'
  'explain': |
    Read the first test word as decimal twelve. This is an unused code that the designer includes in the group, so the probe reads one. The next word is digit seven. Seven needs a top bar on the finished display, but it lies outside this particular group. The probe reads zero. The last word is digit nine, one of the two required digits inside the group. The three readings are **$101$**.

    Check the trace directly on the connector. The group contains every word with a leading one, so the first bit of each test word predicts its probe reading. Writing a zero for the first test on the grounds that twelve has no decimal digit symbol would miss a design choice. The specification leaves the code free, and including it in this group makes the wire high there.
- 'type': 'grid'
  'prompt': |
    The ones at $8$ and $9$ start a top-segment group. Enlarge it as far as possible using unused BCD codes $10$ through $15$, while keeping every smaller digit outside this branch. Mark group membership with ones and zeros. Which wire stays high across your whole group if $ABCD$ have weights $8,4,2,1$?
  'head':
  - 'AB / CD'
  - '00'
  - '01'
  - '11'
  - '10'
  'rows':
  - - '00'
    - '?'
    - '0'
    - '?'
    - '?'
  - - '01'
    - '0'
    - '?'
    - '?'
    - '?'
  - - '11'
    - '?'
    - '?'
    - '?'
    - '?'
  - - '10'
    - '1'
    - '1'
    - '?'
    - '?'
  'values': '01'
  'answer': '000000111111'
  'explain': |
    Write the first two words in the group. Digit 8 is $1000$ and digit 9 is $1001$. Their lowest bit already changes, so a gate recognizing both digits can ignore the wire with weight 1. If these were the only two words in the group, the tests for the two middle zeros would still matter.

    The six unused codes supply the rest of the words from $1010$ through $1111$. Look at just the last three bits of all eight words, starting with digit 8. They run from $000$ to $111$, taking every possible value. On the map these are the bottom two rows, $AB=11$ and $AB=10$, with ones in every column. Every cell in the top two rows lies outside this branch. The leading bit stays one throughout the group. Sending that bit directly to the group output therefore selects exactly codes 8 through 15. Its place weight is **8**. The group is prime because dropping the leading-bit test would include every digit, even digit 1, whose top segment must be dark.

    An answer of 1 confuses the level on the surviving wire with the label on that wire. The wire goes high, a logic one, whenever the input word has the eight's-place bit set. In a seven-segment display driver, this wire can feed one input of the OR gate for the top segment, alongside terms that light it for other digits such as 0.
- 'type': 'input'
  'prompt': |
    A sign drives its entire active-high top segment from just the weight-eight wire. The top bar should light on $0,2,3,5,6,7,8,9$ and stay dark on $1,4$. Across all ten valid digits, how many show a missing bar?
  'answer': '6'
  'accept':
    'num': 6
  'explain': |
    Split the test into digits with a leading one and digits with a leading zero. Eight and nine are the only valid digits in the first set. Both require the bar to light and both receive a high signal. All digits from zero through seven give a low signal on this wire. Among those, zero, two, three, five, six and seven require light. These are the **6** digits with a missing bar.

    As a check, the specification has eight required ones altogether. The one-wire circuit provides two of them, leaving $8-2=6$ uncovered. An answer of eight might come from counting every digit below eight whose wire reads zero. Digits one and four belong in that count of low wire readings, but their top bars are supposed to be dark. A functional test reports an error only when the actual bar disagrees with the required one.
- 'type': 'choice'
  'prompt': |
    The fare display must now blank the top bar on code $12$. The old eight-cell term remains connected to the final OR. Can one extra product wired into that OR make the display pass the new test?
  'options':
  - |
    Yes. Make the added product low only on code 12.
  - |
    No. Either value of the added product leaves the OR high on code 12.
  - |
    Yes. Make the added product high only on code 12 to cancel the existing high.
  'correct': 1
  'explain': |
    Apply code twelve before deciding what the added product should do. Its word is $1100$, so the leading bit is one. The existing eight-cell term feeds a one into the final OR. Even if the new product is designed to give zero at twelve, the OR then sees a one and a zero and still lights the segment. Making the new product one on that code also leaves the output high. The answer is **no**.

    You can see the same issue by looking at the map. Adding a product to an OR adds its covered cells to those already lit. Any cell lit by the original group remains covered. A tempting fix is to add a product that goes low only on twelve, as if that low could veto the other groups. To achieve blanking, the design has to change how the original high signal reaches the segment on that code.
- 'type': 'input'
  'prompt': |
    A replacement display must keep the top bar dark on $1,4$ and all codes $10$ through $15$, and lit on $0,2,3,5,6,7,8,9$. Compared with the old one-literal term, how many **additional literal occurrences** does the shortest single legal product covering both $8$ and $9$ need?
  'answer': '2'
  'accept':
    'num': 2
  'explain': |
    Write the two required words as $1000$ and $1001$. A product covering both can omit the last bit. Keeping the leading three tests for $100$ gives a product of three literals that covers exactly this pair. Try freeing the first bit and the group would also contain $0001$, digit one, which must be dark. Freeing the second bit would include $1100$, code twelve. Freeing the third would include $1010$, code ten. Both of those codes also require darkness.

    Every attempt to remove one of the three tests admits a forbidden word. Removing even more tests would keep that word in the group, so three really is the minimum. The old product had one literal. The increase is $3-1=2$, giving **2** additional literals. Reporting three would give the new total cost. The leading-bit test was already present, and only the two middle-bit tests have to be added.
- 'type': 'explain'
  'prompt': |
    Explain to a display technician why the old board could use a single wire for the group containing 8 and 9. Then show how you would redesign that branch if every unused code had to be dark. Use a valid smaller digit to explain the job of the final OR.
  'rubric':
  - |
    I identified the fixed bit and its place weight in the original eight-cell group.
  - |
    I showed how the new product covers 8 and 9 and traced an unused code that it now excludes.
  - |
    I gave a smaller digit that needs the segment and explained how another product lights it through the final OR.
---

How can one wire account for the top bar of a digit display when the digit is eight or nine? Start with the input words the display is supposed to receive. There are four wires, so sixteen words are possible, but only ten stand for decimal digits. The specification for the other six words determines how large a group you can draw.

**Binary-coded decimal** (BCD) encodes one decimal digit on four bits with weights $8,4,2,1$. An **active-high segment** lights when its output is one. For the top segment of a standard seven-segment digit, the required ones are $0,2,3,5,6,7,8,9$. Digits $1$ and $4$ leave that bar dark. Here the unused codes $10$ through $15$ are **don't-cares**, so either segment level is acceptable on them.

Write eight and nine as $1000$ and $1001$. With $ABCD$ in order of decreasing weight, find both words in row $AB=10$ of the segment map.

| Row $AB$ / column $CD$ | $00$ | $01$ | $11$ | $10$ |
| --- | --- | --- | --- | --- |
| $00$ | $1$ | $0$ | $1$ | $1$ |
| $01$ | $0$ | $1$ | $1$ | $1$ |
| $11$ | $X$ | $X$ | $X$ | $X$ |
| $10$ | $1$ | $1$ | $X$ | $X$ |

Take the bottom two rows together. The two ones for eight and nine join all six unused words. Every possible three-bit ending occurs, and the leading bit stays one. This eight-cell group needs only the most significant input bit as its product term. It is prime because dropping its only literal would also light the segment for digit one.

**Where it breaks.** Wiring this term straight to the segment as its entire function would leave digit seven without its top bar. On $0111$ the leading bit is zero, yet the bar must light. Feed the term into an OR with terms covering the other required digits.

**Remember**

- Mark all ten BCD digits according to the segment they must display.
- Use the six unspecified codes to enlarge the group containing eight and nine.
- Check the whole segment function on digits outside that group as well.
