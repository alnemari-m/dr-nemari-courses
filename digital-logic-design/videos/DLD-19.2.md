---
title: Synchronizing a single-bit level
part: true
code: DLD-19.2
course: Digital Logic Design
lecture: 19
lecture_title: Asynchronous inputs
idea: A second flip-flop on the receiving clock gives the first stage time to resolve, reducing the chance that metastability propagates.
youtube: ''
prev: DLD-19.1
next: DLD-19.3
tries:
- code: Question 1 of 5
  q: 'A door contact feeds the first of two flip-flops connected in series on the same 12 ns rising-edge clock. After a contact change near the edge at 24 ns, the first stage''s output settles at 1 at 28 ns and stays there. The second stage requires 2 ns of setup time, and wire delay is zero. How many whole nanoseconds separate that settling time from the latest time its input may settle for the next rising edge?

    '
  answer: '6'
  accept:
    num: 6
  explain: 'Find the sampling edge for the second stage. Both flip-flops see the edge at 24 ns together, so the newly settled value at the first stage will have its next sampling opportunity one clock period later. Adding 12 ns puts that edge at 36 ns. Work back from it by the required 2 ns of setup time. The second stage needs its input stable by 34 ns.


    With zero wire delay, the first stage''s settled output reaches the second stage at 28 ns. The time between arrival and the deadline is $34 - 28 = 6$ ns. You can account for the whole period to check. The first stage took 4 ns after the original edge to settle, 6 ns remained spare, and the last 2 ns provided the required setup interval. Those pieces add up to 12 ns.


    An answer of 8 measures all the way from 28 ns to the sampling edge, including the 2 ns already reserved for setup. The benefit of the second flip-flop is that the first stage has time to resolve before the rest of the circuit uses the sampled level. The first stage could take longer on another sample, so this arrangement reduces the chance of passing metastability onward. Door-monitoring hardware can use the second stage as its clocked copy of the contact level.

    '
- code: Question 2 of 5
  q: 'On a board diagram the cable''s ready wire feeds flip-flop A. A''s output feeds flip-flop B. Both use the controller clock. The controller needs the synchronized ready level for a status lamp. Which flip-flop''s output should drive the lamp logic? Enter A or B.

    '
  answer: B
  accept:
    text:
    - B
    - b
  explain: 'Follow the cable inward from the connector. The first clocked element it reaches is A. A samples a signal that can move close to a controller clock edge, so its output is the one that may take extra time to settle. Follow the connection one step farther. B samples A on another edge of the same clock. A value captured by A has an interval in which to settle before B needs it.


    Take the lamp''s signal from **B**. You can check the choice by tracing back from the lamp and counting the clocked stages between the controller logic and the cable. Through B the path includes both stages. Through A the path includes just the exposed sampler. Choosing A to make the lamp respond sooner would also connect the lamp logic to the point where delayed resolution is most likely.

    '
- code: Question 3 of 5
  q: 'A service key has been high for many clocks, so the two stages A then B of its synchronizer both hold one. The key goes low well before the next rising edge and stays low. All timing requirements are met. What is the settled pair immediately after that edge? Enter exactly two bits, A on the left and B on the right.

    '
  answer: '01'
  accept:
    text:
    - '01'
    - '0b01'
    - 0B01
  explain: 'Write the input to each flip-flop just before the specified edge. The service key already drives a steady zero into A. The input to B comes from the stored output of A, which is still one at that instant. When the rising edge arrives, A captures the zero and B captures the one. In the requested order the new pair is `01`.


    You can follow the falling level as a second check. This edge is its first chance to enter A. It becomes available on the wire to B after A responds to the edge, so B''s first chance to capture that zero comes at the next edge. An answer of `00` updates A and then lets B sample the updated value on the very same edge. That sequence would require two sampling opportunities where the diagram supplies only one.

    '
- code: Question 4 of 5
  q: 'A controller receives three independent single-bit levels, one each from a lid, a pedal and a selector. Each needs a two-flop synchronizer on the controller clock. Four displays all read the same synchronized lid level. Ignoring the displays'' own logic, what is the minimum number of synchronizer flip-flops required? Enter a decimal count.

    '
  answer: '6'
  accept:
    num: 6
  explain: 'Start with the lid wire. Give it a first stage that faces the asynchronous source and a second stage that supplies the synchronized copy. All four displays ask about the same lid, in the same clock domain, so the output wire from that second stage can branch to all four. This uses two flip-flops for the lid. The pedal and selector each carry their own information and each needs another pair. Together the three pairs use $2+2+2=6$ flip-flops.


    You can also sketch two columns with three flip-flops in each. Each row carries one signal all the way across. An answer of twelve would give a separate pair to each of the four lid displays as well as a pair each to the other inputs. Counting distinct receiving circuits that way duplicates the lid chain even though one synchronized level serves every display.

    '
- code: Question 5 of 5
  q: 'A two-flop synchronizer starts at zero in both stages. A selector rises near the edge at 8 ns and stays high. On that edge stage one can resolve to either value but settles before the next setup deadline. Every later sample meets timing. Of the four settled stage-two readings just after 8, 16, 24 and 32 ns, how many are certain to be high? Enter a decimal count.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'At 8 ns the second stage samples the old zero in the first stage. At 16 ns it samples whichever value the first stage settled to after the close transition. Both zero and one are possible for this second reading. Meanwhile the selector has stayed high, so the first stage reliably captures one at 16 ns. That reliable one reaches the second stage at 24 ns and is sampled again at 32 ns.


    Write the two possible second-stage traces beside each other. If the first stage initially resolves high, the four readings are `0111`. If it initially resolves low, they are `0011`. Only the last **2** positions contain ones in both traces. An answer of three assumes the first stage gets the new level on its earliest possible edge. Settling before the next deadline lets the second stage sample a valid bit even when that bit is the old level.

    '
---

If a switch can change close to any clock edge, where should a controller get its copy of the switch level? Connect two flip-flops in series and clock them on the same rising edge. The first faces the switch. The controller reads the second. This arrangement gives the first flip-flop time to settle before the controller uses the sampled bit.

A **two-flop synchronizer** passes one input level through two successive stages on the receiving clock. The **first stage** samples the asynchronous wire and is the stage most exposed to a timing violation. The **second stage** samples the first stage's output at the following edge. The time between those sampling opportunities lets a delayed first-stage output resolve, subject to the travel time along the wire and the setup time needed at the second stage.

Suppose the clock edges are 10 ns apart. Both stages start low, and a mode switch goes high at 6 ns and stays there. Assume every setup and hold requirement is met in this example. Read each row after the outputs settle.

| Edge (ns) | Switch at edge | First stage | Second stage |
| --- | --- | --- | --- |
| 0 | 0 | 0 | 0 |
| 10 | 1 | 1 | 0 |
| 20 | 1 | 1 | 1 |

At 10 ns both flip-flops sample together. The second still sees the zero stored by the first before that edge. Moving the one through both columns in the same row would take away the very settling time the circuit provides. For a switch change very close to an edge, the first sample can be uncertain and the controller can see the change a cycle later than this clean trace suggests.

### Remember

- Drive both flip-flops from the receiving clock.
- Read the synchronized level from the second output.
- Extra settling time reduces the chance of passing metastability onward.
