---
'title': 'Resolving simultaneous requests'
'part': true
'code': 'DLD-08.3'
'course': 'Digital Logic Design'
'lecture': 8
'lecture_title': 'Routing and encoding'
'idea': 'A priority encoder returns the index of the highest-priority asserted input.'
'youtube': ''
'prev': 'DLD-08.2'
'next': 'DLD-08.4'
'lab':
- 'type': 'guess'
  'prompt': |
    Benches 1, 2 and 3 all call for one instrument. The bench labels are permanent. The service order on the instrument is 0, then 2, then 3, then 1. Which bench number do you expect on the display?
  'options':
  - '1'
  - '2'
  - '3'
  'reveal': |
    The display shows **2**. Imagine the technician reading the service list aloud and pausing at each bench that has its hand up. Bench 0 is silent. Bench 2 has a request, so the technician can send the instrument there immediately. Benches 3 and 1 can keep their requests asserted throughout that decision. The output identifies the bench that gets the instrument on this reading.

    As a check, remove the two losing requests and leave bench 2 calling alone. The display still names the same bench. Now put them back one at a time. Each comes later in the service order and leaves the display unchanged. Picking bench 3 because its number is largest would suit a different service order. Picking bench 1 because you read its call first uses the order of the written inputs. The circuit’s priority list specifies which call wins.
- 'type': 'grid'
  'prompt': |
    A freight lift ranks lines 2, 1, 3 and 0 from highest priority to lowest. At first, lines 1, 2 and 3 are high. Then line 2 drops. Fill in the two-bit **winning index** at each settled reading, high bit first.
  'head':
  - 'Reading'
  - 'Asserted lines'
  - 'High code bit'
  - 'Low code bit'
  'rows':
  - - 'Before'
    - '1, 2, 3'
    - '?'
    - '?'
  - - 'After'
    - '1, 3'
    - '?'
    - '?'
  'values': '01'
  'answer': '1001'
  'explain': |
    Before the change the very first line in the ranking is active. That line is number 2, which puts a one on the high code wire and a zero on the low wire. After line 2 drops, keep the other requests exactly as they were. The search now passes the quiet line 2 and reaches an active line 1. Its index puts zero on the high code wire and one on the low wire. The display moves from $10$ to $01$, reporting decimal **1** after the change.

    Check the second reading by starting with only line 1 high. It wins by itself, and turning line 3 back on cannot dislodge it because line 3 ranks lower. Writing $11$ for the new reading would give service to the largest active index. This lift follows its specified service order and gives line 1 priority over line 3.
- 'type': 'circuit'
  'prompt': |
    An instrument ranks lines 1, 3, 0 and 2 in that order. Line 0 is held low on this test board. **Wins3** lights when the encoder reports line 3, and **Req2** monitors line 2 itself. Find a setting that lights both lamps in the same reading.
  'inputs':
  - 'R1'
  - 'R3'
  - 'R2'
  'gates':
  - 'id': 'g1'
    'type': 'NOT'
    'in':
    - 'R1'
  - 'id': 'g2'
    'type': 'AND'
    'in':
    - 'g1'
    - 'R3'
  - 'id': 'g3'
    'type': 'BUF'
    'in':
    - 'R2'
  'outputs':
    'Wins3': 'g2'
    'Req2': 'g3'
  'mode': 'target'
  'target':
    'Wins3': 1
    'Req2': 1
  'explain': |
    Place line 2 in the ranking relative to the reported line. It comes after line 3, so the encoder has already found a winner before it needs to consider line 2. For a concrete reading, hold lines 1 and 0 low and set lines 3 and 2 high. The search passes line 1, finds a request at line 3 and reports that index. Line 2 is high in this example, so the answer is yes.

    Check by turning off only line 2 in the same example. The search still reaches line 3 first, giving exactly the same output code. A no answer would make sense if the inputs were required to be one-hot. A priority encoder can receive several requests at once. From this report you can infer that line 3 is active and line 1 is inactive. You have no evidence about the levels of the lower-ranked lines.
- 'type': 'bits'
  'prompt': |
    A four-key encoder has a fixed priority order with no ties. In pair tests, 2 beats 0, 0 beats 1, and 1 beats 3. Now hold only keys 2 and 3 down. Set the two output bits to the winning key’s index, high bit first.
  'width': 2
  'answer': '10'
  'show': 'none'
  'explain': |
    Use the first pair test to place key 2 ahead of key 0. The next test places key 1 below key 0, and the last places key 3 below key 1. Joining those observations gives the order 2, 0, 1, 3. Now cross out the two released keys, 0 and 1. Of the keys still down, key 2 appears first. Its index has a one in the two's place and a zero in the units place, giving $10$.

    To check, try placing key 3 above key 2. The tests would then require a chain going from 2 down to 0, down to 1, down to 3 and back above 2. A fixed ranking cannot satisfy that chain. Answering $00$ because the winner comes first in the ranking assigns it the number of a different key. The output must identify the key a user actually pressed.
- 'type': 'input'
  'prompt': |
    A switchboard ranks lines 2, 0, 3 and 1 from highest to lowest. The table records every asserted line in each test and the reported decimal winner. Exactly one report is wrong. Enter its decimal test number.

    | Test | Asserted lines | Report |
    | --- | --- | --- |
    | 1 | 1, 3 | 3 |
    | 2 | 0, 1 | 0 |
    | 3 | 0, 2, 3 | 0 |
    | 4 | 1 | 1 |
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    Compare each set of requests with the switchboard's ranking. In test 1 the first two choices, 2 and 0, are quiet, so line 3 beats line 1 as reported. In test 2 line 2 is quiet again, and line 0 gets the choice ahead of line 1. In test 3 the first entry in the ranking is active. As soon as line 2 asserts, its index must be the report regardless of the levels on lines 0 and 3. The reported zero is wrong. Test 4 has just one request, so its report of line 1 works.

    The requested test number is $3$. You can also audit the reports by asking whether any active line outranks the reported winner. Only the report in the third row has such a challenger. Answering 2 gives the corrected winner for the faulty reading. The test number locates that reading in the record.
- 'type': 'input'
  'prompt': |
    An eight-line encoder ranks its request indices 6, 1, 5, 7, 0, 3, 4 and 2 from highest to lowest. Each input may independently be zero or one. How many different nonempty request words produce winner 5? Enter a decimal count of words.
  'answer': '32'
  'accept':
    'num': 32
  'explain': |
    For line 5 to win, it must be high. Lines 6 and 1 must both be low since either one would take priority over line 5. These three requirements fix three of the eight positions. The remaining lines, 7, 0, 3, 4 and 2, all rank below 5. Each can be low or high independently without changing which request is reported. Five free bits give $2^5=32$ request words. Every one includes line 5, so every one is nonempty.

    As a check, begin with all 256 eight-bit words. Requiring line 6 low leaves half, requiring line 1 low leaves half of those, and requiring line 5 high leaves half again. This gives $256/8=32$. An answer of 1 counts only the word with line 5 requesting alone. That is one legal way for it to win, and each additional lower-ranked request remains invisible in the output index.
- 'type': 'explain'
  'prompt': |
    A colleague sees winner 5 on an eight-line encoder and says this proves that only line 5 is high. Use the order 6, 1, 5, 7, 0, 3, 4, 2 to explain what the report tells them about the request wires.
  'rubric':
  - 'I identified the requesting line and the higher-priority lines that must be quiet.'
  - 'I gave two distinct request patterns with the same winner and explained why a lower-priority call can be hidden.'
  - 'I distinguished the winning line’s binary index from its position in the service order.'
---

Two benches call for the same instrument at the same instant. Which bench number should appear on its display? Assign an order to the benches before either call arrives. Then the circuit can make a definite choice even when several request lines are high together.

A **request** is an input whose asserted level says that its source wants service. A **priority order** ranks the sources from first choice to last. A **priority encoder** examines the asserted requests and produces the binary index of the first one in that order. Two bits on the display can identify any of four benches. The bits form one number, so you need a rule for choosing which number to send.

Suppose the benches rank 0, 2, 3 and 1, from highest to lowest. Take a reading in which benches 1, 2 and 3 are calling. Walk down the ranking with the request levels beside it.

| Bench in priority order | Calling? | Decision |
| --- | --- | --- |
| 0 | No | Continue |
| 2 | Yes | Report bench 2 |
| 3 | Yes | Lower priority |
| 1 | Yes | Lower priority |

The display shows $10$, the two-bit index of bench 2. Even though bench 2 comes second in the ranking, the instrument still needs its bench number. A tempting shortcut is to start from the leftmost high bit of the written request word $R_3R_2R_1R_0=1110$. That would choose bench 3. The written order tells you which wire belongs to which bench, while the priority list tells you where to look first. Bench 3 can keep calling throughout this reading without changing the displayed number.

**Remember**

- Mark the requests that are currently asserted.
- Scan them in the specified priority order.
- Encode the winning input's index on the output pins.
