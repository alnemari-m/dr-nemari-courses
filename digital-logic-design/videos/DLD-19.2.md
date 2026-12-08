---
'title': 'Synchronizing a single-bit level'
'part': true
'code': 'DLD-19.2'
'course': 'Digital Logic Design'
'lecture': 19
'lecture_title': 'Asynchronous inputs'
'idea': 'A second flip-flop on the receiving clock gives the first stage time to resolve, reducing the chance that metastability propagates.'
'youtube': ''
'prev': 'DLD-19.1'
'next': 'DLD-19.3'
'lab':
- 'type': 'guess'
  'prompt': |
    A switch feeds flip-flop A. You can give the controller A’s output directly or put flip-flop B
    between A and the controller. Both flip-flops use the same rising edge. If A is slow to settle
    after sampling the switch, what does adding B buy?
  'options':
  - |
    A second sample of the switch later in the same clock cycle.
  - |
    Time for A to settle before the controller receives B’s sample.
  - |
    Agreement between two independent readings of the switch.
  'reveal': |
    Try a trial with rising edges at 10 and 20 ns. A was low before the first edge. The switch
    moves close to that edge, and A takes until 14 ns to settle high. At 10 ns B samples the low
    already present at its input. If B needs 2 ns of setup, A has until 18 ns to deliver the new
    level over a wire with negligible delay. In this trial it arrives with 4 ns to spare for the
    sample at 20 ns.

    The gain comes from those successive sampling opportunities. Putting both clock pins on the
    same wire rules out a second edge halfway through the cycle. Tracing B’s data pin also rules
    out a vote between two switch readings. B sees only A. A can occasionally take longer than the
    time available, so the second stage reduces the chance of passing delayed resolution into the
    controller.
- 'type': 'choice'
  'prompt': |
    A cable’s ready signal feeds A, A feeds B, and both flip-flops use the controller clock. Choose
    the connection for a status lamp that needs the synchronized ready level.
  'options':
  - |
    Drive the lamp logic from A.
  - |
    Drive the lamp logic from B.
  'correct': 1
  'explain': |
    Follow the cable inward from the connector. The first clocked element it reaches is A. A
    samples a signal that can move close to a controller clock edge, so its output is the one that
    may take extra time to settle. Follow the connection one step farther. B samples A on another
    edge of the same clock. A value captured by A has an interval in which to settle before B needs
    it.

    Take the lamp's signal from **B**. You can check the choice by tracing back from the lamp and
    counting the clocked stages between the controller logic and the cable. Through B the path
    includes both stages. Through A the path includes just the exposed sampler. Choosing A to make
    the lamp respond sooner would also connect the lamp logic to the point where delayed resolution
    is most likely.
- 'type': 'grid'
  'prompt': |
    A service key has been high for many clocks. It goes low well before the next edge and stays
    low. Both stages meet timing. Fill the settled outputs of A and B after each of the next two
    rising edges.
  'head':
  - 'Instant'
  - 'Key'
  - 'A'
  - 'B'
  'rows':
  - - 'Before first edge'
    - '0'
    - '1'
    - '1'
  - - 'After first edge'
    - '0'
    - '?'
    - '?'
  - - 'After second edge'
    - '0'
    - '?'
    - '?'
  'values': '01'
  'answer': '0100'
  'explain': |
    Read the input pins just before the first edge. The key already presents zero to A, while A
    still presents its stored one to B. Both flip-flops sample at that edge, so the settled pair is
    `01`, with A on the left. Carry that row down to the next edge. The key remains low, and now A
    has held zero for the whole interval. B can capture that zero, giving `00` on the second row.

    To check the trace, cover the A column and slide its old readings down one row into the B
    column. Each value on B has a source that was available before its clock tick. Putting `00` in
    the first answer row effectively lets B see the new A while the same edge is still sampling.
    That would move the change through two stages in one sampling opportunity.
- 'type': 'input'
  'prompt': |
    A controller receives three independent single-bit levels, one each from a lid, a pedal and a
    selector. Each needs a two-flop synchronizer on the controller clock. Four displays all read
    the same synchronized lid level. Ignoring the displays' own logic, what is the minimum number
    of synchronizer flip-flops required? Enter a decimal count.
  'answer': '6'
  'accept':
    'num': 6
  'explain': |
    Start with the lid wire. Give it a first stage that faces the asynchronous source and a second
    stage that supplies the synchronized copy. All four displays ask about the same lid, in the
    same clock domain, so the output wire from that second stage can branch to all four. This uses
    two flip-flops for the lid. The pedal and selector each carry their own information and each
    needs another pair. Together the three pairs use $2+2+2=6$ flip-flops.

    You can also sketch two columns with three flip-flops in each. Each row carries one signal all
    the way across. An answer of twelve would give a separate pair to each of the four lid displays
    as well as a pair each to the other inputs. Counting distinct receiving circuits that way
    duplicates the lid chain even though one synchronized level serves every display.
- 'type': 'input'
  'prompt': |
    A door contact feeds the first of two flip-flops connected in series on the same 12 ns
    rising-edge clock. After a contact change near the edge at 24 ns, the first stage's output
    settles at 1 at 28 ns and stays there. The second stage requires 2 ns of setup time, and wire
    delay is zero. How many whole nanoseconds separate that settling time from the latest time its
    input may settle for the next rising edge?
  'answer': '6'
  'accept':
    'num': 6
  'explain': |
    Find the sampling edge for the second stage. Both flip-flops see the edge at 24 ns together, so
    the newly settled value at the first stage will have its next sampling opportunity one clock
    period later. Adding 12 ns puts that edge at 36 ns. Work back from it by the required 2 ns of
    setup time. The second stage needs its input stable by 34 ns.

    With zero wire delay, the first stage's settled output reaches the second stage at 28 ns. The
    time between arrival and the deadline is $34 - 28 = 6$ ns. You can account for the whole period
    to check. The first stage took 4 ns after the original edge to settle, 6 ns remained spare, and
    the last 2 ns provided the required setup interval. Those pieces add up to 12 ns.

    An answer of 8 measures all the way from 28 ns to the sampling edge, including the 2 ns already
    reserved for setup. The benefit of the second flip-flop is that the first stage has time to
    resolve before the rest of the circuit uses the sampled level. The first stage could take
    longer on another sample, so this arrangement reduces the chance of passing metastability
    onward. Door-monitoring hardware can use the second stage as its clocked copy of the contact
    level.
- 'type': 'grid'
  'prompt': |
    Both synchronizer stages start low. A selector rises near the 8 ns edge and stays high. A may
    resolve either way on that edge but settles before B’s next setup deadline. Every later sample
    meets timing. Fill B’s settled readings. Use `X` where either valid bit fits the evidence.
  'head':
  - 'Edge (ns)'
  - 'B after edge'
  'rows':
  - - '8'
    - '?'
  - - '16'
    - '?'
  - - '24'
    - '?'
  - - '32'
    - '?'
  'values': '01X'
  'answer': '0X11'
  'explain': |
    At 8 ns B receives the zero that A held going into the edge. At 16 ns B samples the result of
    A’s close call. It could see zero or one, depending on how A resolved on the earlier edge. Mark
    that cell `X`. In either case A captures a clean one at 16 ns. B therefore receives one at 24
    ns, and again at 32 ns.

    Check the row by running the trial twice on paper. If A initially resolves high, B reads
    `0111`. If A initially resolves low, B reads `0011`. The first entry agrees in both trials, the
    second differs, and the last **two** entries are certainly high. Filling the second entry with
    a guaranteed one confuses a voltage that has settled with a guarantee about which value it
    settled to. Both trials respect the setup deadline for B.
- 'type': 'explain'
  'prompt': |
    Explain to a wiring partner where to tap a two-flop synchronizer and what could happen if the
    switch moves close to a rising edge. Use two successive edges in your explanation.
  'rubric':
  - |
    I traced the asynchronous wire into A and the controller connection back to B.
  - |
    I identified what B sees at the same edge where A samples the switch.
  - |
    I accounted for B’s setup time when describing how long A has to settle.
  - |
    I explained why the extra time reduces the chance of delayed resolution reaching the
    controller.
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
