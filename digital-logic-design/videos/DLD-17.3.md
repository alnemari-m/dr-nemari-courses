---
title: Reading a Mealy output
part: true
code: DLD-17.3
course: Digital Logic Design
lecture: 17
lecture_title: Finite-state models
idea: A Mealy diagram labels a transition with its output because the current input can affect the output within the same state.
youtube: ''
prev: DLD-17.2
next: DLD-17.4
tries:
- code: Question 1 of 5
  q: 'A sensor hub stays in its Poll state from time 0 until a rising edge at 20 ns. Its Mealy arrows out of Poll are labeled `0/0` and `1/1`, with sensor-ready before the slash and read-enable after it. Sensor-ready is high only from 6 ns until 14 ns, and the diagram assumes zero gate delay. For how many whole nanoseconds is read-enable high during this clock period?

    '
  answer: '8'
  accept:
    num: 8
  explain: 'Split the time in Poll wherever the input changes. From 0 to 6 ns the sensor is still busy, so the applicable arrow is labeled `0/0`. Its second digit gives a low read-enable. At 6 ns the sensor becomes ready. The applicable arrow is now `1/1`, which gives a high read-enable. At 14 ns the sensor-ready bit falls, selecting `0/0` again for the rest of the clock period. The interval with a high output has length $14 - 6 = 8$ ns.


    A Mealy output can change during a stay in one state because the logic uses both the stored state and the present input. The clock determines when the hub can commit to the next state. While it waits for that edge, the output on the selected arrow is already available. As a check, draw the ready trace and copy it directly below as the enable trace. The two labels in Poll give equal input and output bits, and the assumed gate delay is zero.


    Answering 0 assumes the output must wait for the edge at 20 ns, by which time the input is low again. A real sensor interface can use a Mealy output to assert a control line during the cycle in which a device signals that data is ready.

    '
- code: Question 2 of 5
  q: 'While a meter is in Check, its Mealy arrows have labels `0/1` and `1/0`, with input first and warn second. If you hold the state at Check, which one-input gate reproduces warn from the input? Enter BUF (copies the bit) or NOT (inverts the bit).

    '
  answer: NOT
  accept:
    text:
    - NOT
    - not
  explain: 'Read the two labels as a small truth table. Put zero in the input column for the first row and copy the digit after its slash into the warn column. This gives a one. In the second row put one in the input column and copy the zero into the warn column. The output takes the opposite value to the input in each possible row, which is the rule for a **NOT** gate.


    Hold the input high as a check. The meter selects the arrow beginning with one, and the warn probe must read zero for as long as the state and input stay that way. Choosing BUF would keep the probe high and contradict the second digit on that arrow. The state restriction matters here because a different state can have its own pair of arrow labels for the very same input wire.

    '
- code: Question 3 of 5
  q: 'In Seek, `1/0` leads to Lock. In Lock, `1/1` loops and `0/0` leads to Seek. Labels give input/output. The input is high as a rising edge moves Seek to Lock, then falls halfway to the next edge. Record the settled Mealy output just before that first edge, just after the state change, and after the fall while still in Lock. Enter exactly three bits in that order.

    '
  answer: '010'
  accept:
    text:
    - '010'
    - '0b010'
    - 0B010
  explain: 'For the first reading, the state register still holds Seek. Its outgoing arrow for a high input has zero after the slash. At the edge the controller takes that arrow and arrives in Lock. The input is still high for the second reading, but the place to look has changed. The high-input loop out of Lock has one after the slash. When the input falls, the zero-input arrow from Lock becomes the selected arrow, and its output digit is zero. The word is `010`.


    To check the two changes separately, cover the input trace at the edge and remember that its level stays high on both sides. The first output change must come from the new state. For the later change the register stays in Lock, so the input accounts for the falling output. Writing `011` keeps using the loop after the low input has selected a different arrow.

    '
- code: Question 4 of 5
  q: 'A Mealy reader in Hold has `0/1` to Hold and `1/0` to Read. In Read it has `0/0` to Hold and `1/1` to Read. Each label is input/output. Which row gives a wrong output immediately before an edge? Enter the decimal row number.


    | Row | Current | Input | Destination | Claimed output |

    | --- | --- | --- | --- | --- |

    | 1 | Hold | 0 | Hold | 1 |

    | 2 | Read | 0 | Hold | 0 |

    | 3 | Read | 1 | Read | 1 |

    | 4 | Hold | 1 | Read | 1 |

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Use the first two data columns to locate an arrow for each row. In row 1, zero from Hold selects the loop with output one. In row 2, zero from Read leads to the same destination, Hold, but the selected arrow gives zero. Row 3 starts in Read and selects its high-input loop, correctly giving one. Row 4 starts in Hold. Its one-input arrow goes to Read and carries zero after the slash. The destination in that row is correct and its output is wrong, so enter **4**.


    Compare the last two rows as a check. Both have input one and both point to Read. The arrow into Read from Hold has a different output from the loop out of Read. Marking both rows correct would take the output for an input of one in Read and apply it a clock edge too early in the final row.

    '
- code: Question 5 of 5
  q: 'A tester alternates between A and B at every rising edge, starting in A. In A the Mealy grant is high for input 1 only. In B it is high for input 0 only. An event counter samples grant just before each state change at 10, 20, 30, 40 and 50 ns. The input is high from 2 to 6 ns, 17 to 25 ns and 28 to 39 ns, and low otherwise. With zero logic delay, how many increments does the counter make? Enter a decimal count.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Write the state on the approach to each edge. The sequence is A, B, A, B, A. Now read the input at the five edge times. The pulse from 2 to 6 is over by 10. The next two pulses cover 20 and 30 respectively, and the input is low again at 40 and 50. That gives the input sequence zero, one, one, zero, zero.


    In A only the high sample at 30 qualifies. In B the high at 20 fails, while the low at 40 qualifies. The counter therefore makes **2** increments. You can check by marking every edge that sees the opposite of the required input. Those are 10, 20 and 50, leaving two hits among five edges. Counting the short pulse near the start would confuse a real interval of high grant with an increment. The counter needs that level to be present at one of its sampling edges.

    '
---

Can a ticket reader raise its admit signal while the state register still says Armed? Look for the admit bit on the arrows. From Armed, a valid ticket selects an arrow labeled `1/1` that leads to Used. The reader can already assert admit while it waits for the edge that records Used.

A **Mealy output** is a command determined by the current state and the present input together. A **transition label** such as `1/1` gives the input condition before the slash and the output for that condition after it. The **destination** is the state at the arrowhead, which the register loads if the condition holds at the active edge. To read the output, start at the occupied circle and find its outgoing arrow for the input you see now.

Suppose Armed also has a `0/0` loop. Used has a `1/0` loop so that holding the same ticket in place keeps admit low. Take zero delay in this trace and let the input stay high across the edge at 10 ns.

| When | State | Valid ticket | Selected label | Admit |
| --- | --- | --- | --- | --- |
| 2 ns | Armed | 0 | 0/0 | 0 |
| 6 ns | Armed | 1 | 1/1 | 1 |
| Just after the 10 ns edge | Used | 1 | 1/0 | 0 |

Two different changes explain the readings. Between the first two observations, the ticket input changes and selects the other Armed arrow. At the edge, the stored state changes, so you start reading arrows from Used. Waiting until the reader enters Used to assert admit misses the interval in which the reader actually sees a valid ticket while armed.

### Remember

- Start at the current state and match the present input.
- Read the output after the slash on the selected arrow.
- Recheck the selected arrow whenever the input or the stored state changes.
