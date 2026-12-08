---
title: Bounding the earliest output change
part: true
code: DLD-11.2
course: Digital Logic Design
lecture: 11
lecture_title: Combinational timing
idea: Contamination delay specifies how long the old output is guaranteed to hold after an input changes.
youtube: ''
prev: DLD-11.1
next: DLD-11.3
tries:
- code: Question 1 of 5
  q: 'A cooler''s trip signal reaches its running light through an inverter followed by an AND gate whose other input stays high. After a long steady interval the trip signal rises at $15\,\text{ns}$, and the two gates have contamination delays of $2\,\text{ns}$ and $3\,\text{ns}$, respectively. What is the earliest time on the trace at which the light''s logic signal could begin to fall, in whole nanoseconds?

    '
  answer: '20'
  accept:
    num: 20
  explain: 'Before the trip signal rises, its value is zero. The inverter therefore supplies a one to the AND gate. With the other AND input also high, the running light receives a one. The question asks how long that old level is protected once the trip signal changes.


    Follow the change along the wire. The inverter''s contamination delay guarantees its old output for the first two nanoseconds, so the earliest its output could begin falling is $15+2=17$ ns. This is also the earliest a changing input could reach the AND gate. Count another three nanoseconds from that instant to get $17+3=20$ ns. Working backward gives the same result. For the light signal to begin falling at 19 ns, the AND gate would need to see an input change by 16 ns, while the inverter is still guaranteed to supply its old value.


    A tempting answer is 18 ns, obtained by adding the final gate''s three nanoseconds directly to the trip time. That skips the inverter on the only route to the light. The actual fall can occur later than 20 ns because contamination delays give lower bounds. Designers use such bounds to determine how soon a signal already present at another chip''s input could start changing.

    '
- code: Question 2 of 5
  q: 'A wire has been low for a long time. Its driver has a contamination delay of $4\,\text{ns}$. An input change calls for a high output. A student says the wire is guaranteed still low six nanoseconds after that change. Does the contamination bound support the claim? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'Set the input change at time zero. The driver guarantees the old low level for the first four nanoseconds. At the four-nanosecond mark the wire may begin to rise. The proposed reading is two nanoseconds beyond that mark, so the answer is no. It would be possible to find the wire low then, but the student needs a guarantee that holds for every allowed response.


    Try drawing a wire that starts to rise at five nanoseconds and has already reached high by six. That trace respects the four-nanosecond lower bound and defeats the claim. Answering yes often comes from assuming that a delay specification keeps the old value valid until you actually see the new one. Here you have no observation of the wire at six nanoseconds, only a bound on the earliest movement.

    '
- code: Question 3 of 5
  q: 'On three separate trials a probe measures $9$, $4$, and $7\,\text{ns}$ from an input change to the first movement of the output. What is the largest whole-number contamination delay, in nanoseconds, that these three observations would all allow the manufacturer to claim?

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Interpret a proposed value as a promise about every trial. If the manufacturer claimed seven nanoseconds, the old output would have to last at least that long each time. The second trial already shows it beginning to move after four. Any claim above four would conflict with that trace. A four-nanosecond claim fits the second trial exactly and also fits the trials lasting seven and nine.


    You can put the three first-movement marks on a common time axis, with every input change at zero. The longest interval before any of the marks ends at the earliest mark, four nanoseconds. Choosing nine would use the longest time someone saw the old value last. A new trial could reveal an earlier movement still. These measurements limit what the manufacturer can claim from the three traces without establishing a guarantee for all operating conditions.

    '
- code: Question 4 of 5
  q: 'A rising input $X$ reaches an OR gate by two routes. The fast route is an AND of $X$ with a permanently low input, with contamination delay $1\,\text{ns}$. The other route copies $X$ through a buffer with contamination delay $5\,\text{ns}$. The OR has contamination delay $2\,\text{ns}$. All signals start steady and $X$ rises at $30\,\text{ns}$. What is the earliest time the OR output could begin to rise, in whole nanoseconds? Use the logic-gate delay model.

    '
  answer: '37'
  accept:
    num: 37
  explain: 'Work out which OR pin can actually deliver a rising edge. The AND has a permanent zero on one input. For either value of $X$, its product is zero, so that pin of the OR stays low. The buffer on the other route starts low and can begin to rise once five nanoseconds have elapsed. That places the first possible movement at the active OR pin at 35 ns.


    The OR then keeps its own old value for at least two more nanoseconds. Its earliest possible rise is at $35+2=37$ ns. For a rise at 33 ns, as the shorter route might suggest, an OR input would need to start changing by 31 ns. The buffer is still holding zero then and the AND is held low throughout the test. A short route only affects this calculation if it can carry the change.

    '
- code: Question 5 of 5
  q: 'Two initially low inputs independently drive an OR output through separate paths. Their contamination bounds all the way to the output are $9\,\text{ns}$ for $L$ and $2\,\text{ns}$ for $R$. The circuit starts settled. $L$ rises at $3\,\text{ns}$ and $R$ at $8\,\text{ns}$. At probe times $6,8,10,12\,\text{ns}$, is the old low output guaranteed? Enter four bits in probe order, with 1 for guaranteed and 0 otherwise.

    '
  answer: '1100'
  accept:
    text:
    - '1100'
    - '0b1100'
    - 0B1100
  explain: 'Mark the earliest possible effect of each rise at the output. The rise on $L$ can arrive at $3+9=12$ ns. The one on $R$ can arrive at $8+2=10$ ns. Either rise can make the OR high, so the first opportunity for the output to leave low is at 10 ns. The readings at 6 and 8 ns both come before that boundary and both earn a one.


    At 10 ns the faster route is allowed to start changing the output. At 12 ns both routes have had enough time to do so. The guarantee has expired at both marks, giving the last two zeros of `1100`. A result of `1110` would extend the guarantee through the boundary itself. Each answer bit records what the bounds promise. The actual output could still read low later if the responses took longer.

    '
---

When you change a switch, how much longer can you rely on the output value that was there a moment ago? Start with a circuit whose inputs and output have been steady. A change takes time to travel from the switch to the output pin. During the first part of that journey, the old reading is still good.

**Contamination delay** is a lower bound on the time from an input change until the output can begin to change. The **old value** is the settled output level immediately before the input moves. Mark the input change on the time axis and add the contamination delay. The old value is guaranteed up to that boundary. Right at the boundary, the output is free to begin moving.

Take a buffer, a gate that copies its input. Its contamination delay is $3\,\text{ns}$ and its propagation delay is $8\,\text{ns}$. Both pins start low. The input rises at $10\,\text{ns}$ and stays high. Read three points on the output trace.

| Time | What you can say about the output |
| --- | --- |
| $12\,\text{ns}$ | Still low. Only two nanoseconds have elapsed. |
| $15\,\text{ns}$ | The old level could have changed by now. |
| $18\,\text{ns}$ | Settled high. The full propagation allowance has elapsed. |

Drawing the output rise exactly at $13\,\text{ns}$ gives one possible trace. Treating that drawing as the only possible trace leads to a wrong prediction at $15\,\text{ns}$. A buffer that begins to rise at $16\,\text{ns}$ and settles by $18\,\text{ns}$ also meets both limits. If an input changes on a gate whose other input already fixes the answer, the output can even keep its old value throughout.

### Remember

- Establish the settled output before the input moves.
- Add the contamination delay to locate the first possible departure from that level.
- Use the propagation delay to locate the deadline for the final value.
