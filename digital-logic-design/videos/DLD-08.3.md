---
title: Resolving simultaneous requests
part: true
code: DLD-08.3
course: Digital Logic Design
lecture: 8
lecture_title: Routing and encoding
idea: A priority encoder returns the index of the highest-priority asserted input.
youtube: ''
prev: DLD-08.2
next: DLD-08.4
tries:
- code: Question 1 of 5
  q: 'A freight lift''s priority encoder ranks request lines 2, 1, 3 and 0 from highest priority to lowest. Lines 1, 2 and 3 are high, then line 2 drops low while all the other lines hold their levels. Once the inputs settle, which decimal request index does the encoder report?

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Update the request lines before consulting the priority order. Line 2 has gone low, lines 1 and 3 are still high, and line 0 was low throughout. There are two requests for the encoder to choose between. Write their line numbers beside their places in the lift''s priority list. Line 1 is second in that list and line 3 is third.


    Read the list from the top. Its first entry, line 2, is now inactive, so continue to the next entry. Line 1 is active, and this is the first active line you meet. The encoder reports that line''s index, **1**. The word “second” describes its place in the priority list. The output code still identifies the actual request line, so the lift can tell which request won.


    An answer of 3 picks the larger active line number. That shortcut works for an encoder designed to give larger indices higher priority. This lift has an explicit ranking that puts line 1 ahead of line 3. Line 3 can remain high without changing the answer as long as line 1 stays high and line 2 stays low. In hardware, a priority encoder lets several request switches share a single coded output while preserving a designer''s chosen service order.

    '
- code: Question 2 of 5
  q: 'An instrument ranks request lines 1, 3, 0 and 2 from highest to lowest. Its encoder reports line 3. Could line 2 also be requesting service in that same reading? Enter yes or no.

    '
  answer: 'yes'
  accept:
    text:
    - 'yes'
    - 'Yes'
    - 'YES'
  explain: 'Place line 2 in the ranking relative to the reported line. It comes after line 3, so the encoder has already found a winner before it needs to consider line 2. For a concrete reading, hold lines 1 and 0 low and set lines 3 and 2 high. The search passes line 1, finds a request at line 3 and reports that index. Line 2 is high in this example, so the answer is yes.


    Check by turning off only line 2 in the same example. The search still reaches line 3 first, giving exactly the same output code. A no answer would make sense if the inputs were required to be one-hot. A priority encoder can receive several requests at once. From this report you can infer that line 3 is active and line 1 is inactive. You have no evidence about the levels of the lower-ranked lines.

    '
- code: Question 3 of 5
  q: 'A four-key encoder has a fixed priority order with no ties. Tests with only two keys down show that 2 beats 0, 0 beats 1, and 1 beats 3. In a new test only keys 2 and 3 are down. What code does the encoder send? Enter exactly two bits giving the winning key index, high bit first.

    '
  answer: '10'
  accept:
    text:
    - '10'
    - '0b10'
    - 0B10
  explain: 'Use the first pair test to place key 2 ahead of key 0. The next test places key 1 below key 0, and the last places key 3 below key 1. Joining those observations gives the order 2, 0, 1, 3. Now cross out the two released keys, 0 and 1. Of the keys still down, key 2 appears first. Its index has a one in the two''s place and a zero in the units place, giving $10$.


    To check, try placing key 3 above key 2. The tests would then require a chain going from 2 down to 0, down to 1, down to 3 and back above 2. A fixed ranking cannot satisfy that chain. Answering $00$ because the winner comes first in the ranking assigns it the number of a different key. The output must identify the key a user actually pressed.

    '
- code: Question 4 of 5
  q: 'A switchboard ranks lines 2, 0, 3 and 1 from highest to lowest. The table records every asserted line in each test and the reported decimal winner. Exactly one report is wrong. Enter its decimal test number.


    | Test | Asserted lines | Report |

    | --- | --- | --- |

    | 1 | 1, 3 | 3 |

    | 2 | 0, 1 | 0 |

    | 3 | 0, 2, 3 | 0 |

    | 4 | 1 | 1 |

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Compare each set of requests with the switchboard''s ranking. In test 1 the first two choices, 2 and 0, are quiet, so line 3 beats line 1 as reported. In test 2 line 2 is quiet again, and line 0 gets the choice ahead of line 1. In test 3 the first entry in the ranking is active. As soon as line 2 asserts, its index must be the report regardless of the levels on lines 0 and 3. The reported zero is wrong. Test 4 has just one request, so its report of line 1 works.


    The requested test number is $3$. You can also audit the reports by asking whether any active line outranks the reported winner. Only the report in the third row has such a challenger. Answering 2 gives the corrected winner for the faulty reading. The test number locates that reading in the record.

    '
- code: Question 5 of 5
  q: 'An eight-line encoder ranks its request indices 6, 1, 5, 7, 0, 3, 4 and 2 from highest to lowest. Each input may independently be zero or one. How many different nonempty request words produce winner 5? Enter a decimal count of words.

    '
  answer: '32'
  accept:
    num: 32
  explain: 'For line 5 to win, it must be high. Lines 6 and 1 must both be low since either one would take priority over line 5. These three requirements fix three of the eight positions. The remaining lines, 7, 0, 3, 4 and 2, all rank below 5. Each can be low or high independently without changing which request is reported. Five free bits give $2^5=32$ request words. Every one includes line 5, so every one is nonempty.


    As a check, begin with all 256 eight-bit words. Requiring line 6 low leaves half, requiring line 1 low leaves half of those, and requiring line 5 high leaves half again. This gives $256/8=32$. An answer of 1 counts only the word with line 5 requesting alone. That is one legal way for it to win, and each additional lower-ranked request remains invisible in the output index.

    '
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
