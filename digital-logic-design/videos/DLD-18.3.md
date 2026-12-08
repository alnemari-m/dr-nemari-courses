---
title: Deriving a next-state bit
part: true
code: DLD-18.3
course: Digital Logic Design
lecture: 18
lecture_title: Implementing controllers
idea: In a one-hot controller, ORing the conditions for all incoming transitions gives the destination state bit’s next value.
youtube: ''
prev: DLD-18.2
next: DLD-18.4
tries:
- code: Question 1 of 5
  q: 'A parcel sorter''s one-hot controller has three arrows into Divert, one from Scan on input 1, one from Retry on input 0, and a loop from Divert on input 1. Four independent checks supply the (current state, input) pairs (Scan, 1), (Retry, 1), (Divert, 1) and (Retry, 0), each just before a rising edge. In how many checks will the Divert flip-flop load a 1?

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Follow the arrows into the bit you are trying to predict. Each arrow contributes one way for Divert to become the stored state at the next edge. Both parts of an arrow must fit the check. Its source state must be active now, and its input label must match the sampled bit. The controller combines those incoming conditions with OR, so one complete match is enough.


    | Current state | Input | Does an arrow into Divert apply? |

    | --- | --- | --- |

    | Scan | 1 | Yes, from Scan |

    | Retry | 1 | No, the Retry arrow into Divert needs 0 |

    | Divert | 1 | Yes, the loop |

    | Retry | 0 | Yes, from Retry |


    The first, third and fourth checks each supply a one to the Divert flip-flop, for a total of **3**. In the second check, the input of 1 would work from Scan, but the one-hot register says Retry is active. An input that happens to match a label on some other state''s arrow cannot activate that arrow.


    A common count of 2 includes the arrivals from Scan and Retry and skips the loop. A loop also ends at Divert, so its condition must supply a one to keep the Divert bit set on that edge. Without that input to the OR gate, the register would lose the very state the loop was meant to preserve. In the parcel sorter that path can keep the diverter selected for another clock while a parcel is passing.

    '
- code: Question 2 of 5
  q: 'A one-hot press has two wires, each already testing a complete incoming transition to Stamp. You need a two-input gate that drives the Stamp data input high when either wire is high, including when a bench test forces both high. Which gate has the required truth table? Enter AND, OR or XOR.

    '
  answer: OR
  accept:
    text:
    - OR
    - or
  explain: 'Call the two wires the left arrival and the right arrival. With both low, no arrival selects Stamp, so its data input should be low. Raise only the left wire and Stamp should load a one. The right wire alone should do the same. The bench test with both wires high still indicates at least one way to reach Stamp, so the required result there is also one. Those four cases give the truth table of **OR**.


    An AND gate would block each single arrival while waiting for the other one. That loses two ordinary ways of entering the state. XOR can look plausible when the two arrivals come from different bits of a valid one-hot register, since only one source bit is active at a time. Forcing both arrival wires high exposes the difference. XOR would turn off exactly where the stated test still requires a one.

    '
- code: Question 3 of 5
  q: 'A printer has one-hot states Feed, Ink, Dry and Pack. Exactly one arrow enters Pack on input 0. With the input fixed at 0, a tester activates each state in that order and reads the Pack data input as `0100`, one reading per state. Which state bit belongs in the AND term for that zero-input arrow? Enter Feed, Ink, Dry or Pack.

    '
  answer: Ink
  accept:
    text:
    - Ink
    - ink
  explain: 'Write the four readings underneath the four source names. The first zero says that entering the test in Feed supplies no arrival at Pack. The second reading is one, and for that test Ink is the only high state bit. The third and fourth readings are zero when Dry and Pack are active. Since exactly one incoming arrow is specified for a zero input, its source must be **Ink**.


    Check by imagining an AND gate with the Ink state bit on one pin and the inverted external input on the other. During these tests the inverted input stays high, so the gate follows the Ink bit and reproduces all four readings. Answering Pack confuses the name on the flip-flop being tested with the source of the arrow. An AND term using Pack would give a one on the fourth test and leave the second test at zero.

    '
- code: Question 4 of 5
  q: 'A marker has one-hot states Ready, Mark and Send. Ready goes to Mark on 1 and stays on 0. Mark loops on 0 and goes to Send on 1. Send goes to Mark on 0 and to Ready on 1. Starting in Ready, five rising edges sample `10100` left to right. Record the Mark flip-flop''s data input just before each edge. Enter exactly five bits, earliest on the left.

    '
  answer: '11011'
  accept:
    text:
    - '11011'
    - '0b11011'
    - 0B11011
  explain: 'Mark has three ways to receive a one. Ready can send a one on input one, Mark can keep a one on input zero, and Send can return a one on input zero. The first edge sees Ready and one, so the data pin is high and the controller enters Mark. The second sees Mark and zero, keeping the pin high. The third sees Mark and one. This takes the exit to Send, so the Mark data pin is low.


    The fourth edge sees Send and zero, which brings the pin high and returns the controller to Mark. The final zero selects the loop again. The five data readings give `11011`. To check the timing, list the destinations Mark, Mark, Send, Mark and Mark. The data pin must already hold a one before every edge that loads Mark. Writing a leading zero would record the initial Mark register output instead of the data waiting to be sampled.

    '
- code: Question 5 of 5
  q: 'Three different one-hot states enter Fill on input 1. Fill also loops on 0. These are the only arrivals. Design A uses one two-input AND per arrow and joins their outputs with two-input OR gates. Design B first ORs the three source bits for the input-1 arrows, tests input 1 once, then includes the loop. Both input polarities are free wires. How many two-input gates does B save over A? Enter a decimal gate count.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Count Design A from the arrowheads inward. Four incoming arrows need four AND gates. To join four results using two-input OR gates, combine two pairs and then combine the pair results. That takes three OR gates, bringing the total to seven.


    In Design B two OR gates combine the three source bits into one signal. An AND with the input then tests whether one of those three sources can enter Fill. A separate AND tests the Fill bit with the inverted input for its loop. One final OR joins the two possible arrivals. That gives five gates and a saving of $7-5=2$. As a cross-check, each design uses three OR gates in total. The entire saving comes from replacing three identical input-value tests on the separate source paths with one shared test. A saving of three would eliminate all three AND gates on those paths and leave no gate checking the input.

    '
---

What should you wire to the data input of a particular state flip-flop? Put a finger on that state's circle and trace every arrow whose tip reaches it. Each arrow gives one way to load a one into the flip-flop. If any one of those ways applies, the state must be active after the edge.

An **incoming transition** is an arrow that ends at the state you are building. Its **condition** is true when its source state is active and its input test succeeds. The **next-state bit** is the value waiting at the destination flip-flop's data input for the next active edge. Use AND to check the parts of each conditional arrow and OR to collect the ways of reaching the destination.

Imagine a player's Sound state. An arrow arrives from Ready when the key $k$ is one, and a loop at Sound keeps the player there while the key is zero. These are the only arrows into Sound. Write $R$ for the current Ready bit and $S$ for the current Sound bit. The data input for Sound is $D_S=(R\land k)\lor(S\land\lnot k)$.

| Current state | Key | Ready arrival | Sound loop | Data for Sound |
| --- | --- | --- | --- | --- |
| Ready | 1 | 1 | 0 | 1 |
| Sound | 0 | 0 | 1 | 1 |
| Sound | 1 | 0 | 0 | 0 |

Follow the first two rows on successive edges. The first loads Sound, and the second loads a one again so the sound continues. Leaving the loop out of your wiring makes the player fall out of Sound during that second sample. A state flip-flop samples its data input even when the intended diagram move keeps the same state.

### Remember

- Find every arrowhead at the destination, including loops.
- Use the currently stored source bit in each arrow's condition.
- OR the incoming conditions to find what the destination bit loads.
