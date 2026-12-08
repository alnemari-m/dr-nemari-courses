---
'title': 'Translating a self-loop into a row'
'part': true
'code': 'DLD-17.4'
'course': 'Digital Logic Design'
'lecture': 17
'lecture_title': 'Finite-state models'
'idea': 'A detector’s self-loop on zero gives a transition-table row whose next state equals its current state for input zero.'
'youtube': ''
'prev': 'DLD-17.3'
'next': 'DLD-18.1'
'lab':
- 'type': 'guess'
  'prompt': |
    A tap detector is in OneTap. The arrow marked zero curves from OneTap back to OneTap. The
    arrow marked one goes from OneTap to Done. You sample a quiet zero while converting the
    drawing into a table. What should you put in the next-state cell for this edge?
  'options':
  - |
    Waiting, since the tap input has gone quiet.
  - |
    Leave the cell empty, since the detector made no move.
  - |
    OneTap, so the next edge starts with the first tap still remembered.
  'reveal': |
    Trace the zero arrow with a finger from its tail all the way to its tip. Both ends touch
    OneTap. On this edge the register must load the value for OneTap again. Put OneTap in the
    next-state cell. You can test your entry with one more sample. If that sample is one, look
    up the row starting in OneTap with input one. It takes the detector to Done, recognizing
    the second tap even though the taps were separated by a quiet interval.

    Writing Waiting for the zero would throw away the first tap. The next one would then look
    like the start of a new pair. Leaving the cell blank also loses an instruction the circuit
    needs. The zero arrived on a real clock edge, and the table has to say what the register
    should hold after that edge just as it does for an arrow between two different circles.
- 'type': 'bits'
  'prompt': |
    A tone detector's table gives two destinations from Echo. Input zero goes to End, and input
    one goes to Echo. You are labeling the self-loop on the diagram. Set the single switch to
    the input that belongs on that loop.
  'width': 1
  'answer': '1'
  'show': 'none'
  'explain': |
    Start with the two rows that name Echo as their current state. For the first row, draw a
    tail at Echo, write zero on the line and place the tip at End. It takes you to a different
    circle. For the second row, start at Echo again and follow the destination column back to
    Echo. That line bends back to its starting circle, and the input written on it is `1`.

    As a check, suppose the detector starts in Echo and hears a long run of ones. The second
    row lets you stay in Echo for every sample in that run, exactly the behavior of the loop
    you drew. Choosing zero would make the drawing keep the detector listening in Echo on a
    sample that the original table explicitly uses to end its stay there.
- 'type': 'input'
  'prompt': |
    In a cable tester's fault detector, a 1 takes Clear to Watch and a 1 takes Watch to Fault.
    The arrow for input 0 at Watch loops back to Watch. Starting in Clear, the detector samples
    1, then 0, then 0. What state name belongs in the next-state cell of the transition-table
    row used for the final sample?
  'answer': 'Watch'
  'accept':
    'text':
    - 'Watch'
  'explain': |
    Start with the name Clear in the current-state column for the first sample. The input is 1,
    so follow the arrow from Clear to Watch. Carry its destination forward as the current state
    for the second sample. That sample is 0, so you follow the loop that starts at Watch and
    ends at Watch. The detector is therefore still in Watch when the third sample arrives.

    Now fill the requested row. Its current state is Watch and its input is 0. Those are the
    same two entries you used for the second sample, so the next-state entry must again be
    **Watch**. In the diagram you can check this by placing your pencil at the tail of the zero
    arrow and tracing the curve all the way around to its tip. A loop describes a complete
    response to a sample, even though the state name in the two columns is identical.

    Answering Clear gives a zero sample the effect of clearing the detector's memory. The zero
    arrow drawn at Watch explicitly preserves that memory. In a cable tester, the loop can keep
    a first fault on record across quiet samples so a later fault can move the tester into its
    Fault state.
- 'type': 'grid'
  'prompt': |
    A vibration detector starts each test in Armed. One loop covers either two-bit word ending
    in zero. Another loop is labeled `11`, and `01` leads to Trip. Expand the drawing into
    exact input rows. Set the next-state bit to one for Armed and zero for Trip. Count the
    exact inputs that keep the detector in Armed.
  'head':
  - 'Current state'
  - 'Input word'
  - 'Next is Armed'
  'rows':
  - - 'Armed'
    - '00'
    - '?'
  - - 'Armed'
    - '01'
    - '?'
  - - 'Armed'
    - '10'
    - '?'
  - - 'Armed'
    - '11'
    - '?'
  'values': '01'
  'answer': '1011'
  'explain': |
    Write the four possible inputs in binary order. The words are `00`, `01`, `10` and `11`.
    Both `00` and `10` end in zero. Draw a mark beside each of these words because the first
    loop covers both table rows. The loop labeled `11` contributes one more mark, giving **3**
    rows with Armed as their destination. The remaining row, for `01`, points to Trip.

    You can check the count from the detector's behavior. There is only one exact input that
    takes the detector away from Armed. Crossing that input off a list of four leaves three
    ways to stay. An answer of two counts the curved arrows actually drawn on the diagram. A
    designer can save space by writing a condition on an arrow that covers several inputs.
    Expanding that condition into exact input words costs one row for every word it covers.
- 'type': 'grid'
  'prompt': |
    A level detector loops on zero at Idle and Seen. A one takes Idle to Seen and Seen to High.
    High goes to Idle on zero and loops on one. Audit the proposed table. Mark one if the
    proposed destination **needs correction**, zero if it agrees with the drawing.
  'head':
  - 'Row'
  - 'Current'
  - 'Input'
  - 'Proposed next'
  - 'Needs correction'
  'rows':
  - - '1'
    - 'Idle'
    - '0'
    - 'Idle'
    - '?'
  - - '2'
    - 'Idle'
    - '1'
    - 'Seen'
    - '?'
  - - '3'
    - 'Seen'
    - '0'
    - 'Idle'
    - '?'
  - - '4'
    - 'Seen'
    - '1'
    - 'High'
    - '?'
  - - '5'
    - 'High'
    - '0'
    - 'Idle'
    - '?'
  - - '6'
    - 'High'
    - '1'
    - 'High'
    - '?'
  'values': '01'
  'answer': '001000'
  'explain': |
    Check the loops first. Idle on zero should show Idle in both state columns, as row 1 does.
    Seen on zero should show Seen in both columns, yet row 3 ends at Idle. High has its loop on
    one, which row 6 records correctly. Now check the three moves between different circles.
    Rows 2 and 4 move forward on one, and row 5 takes High back to Idle on zero. Only row **3**
    needs a change.

    Try the questionable row on a short sequence as a second check. Starting in Seen, a zero
    followed by a one should keep the detector in Seen and then take it to High. The proposed
    table would drop back to Idle and then reach only Seen. Blaming row 5 because it also goes
    to Idle on zero overlooks the source state. The diagram gives two different instructions
    for zero at Seen and at High.
- 'type': 'grid'
  'prompt': |
    Recover the inputs from a state trace. Low goes to Mid on one, Mid to High on zero, and
    High to Low on one. Each state's other binary input loops. The detector starts in Low. Fill
    the sample that could have produced each recorded edge.
  'head':
  - 'Edge'
  - 'Before'
  - 'After'
  - 'Sampled input'
  'rows':
  - - '1'
    - 'Low'
    - 'Low'
    - '?'
  - - '2'
    - 'Low'
    - 'Mid'
    - '?'
  - - '3'
    - 'Mid'
    - 'Mid'
    - '?'
  - - '4'
    - 'Mid'
    - 'High'
    - '?'
  - - '5'
    - 'High'
    - 'High'
    - '?'
  - - '6'
    - 'High'
    - 'Low'
    - '?'
  'values': '01'
  'answer': '011001'
  'explain': |
    Place a space between each pair of consecutive state names. Each space stands for one edge
    and needs one input. The first pair stays in Low. A one leaves Low, so a zero fills that
    space. Low to Mid then requires one. The next pair stays in Mid, where zero would leave for
    High, so its loop requires one. Mid to High uses zero. Staying in High takes zero because
    the exit there uses one. Finally, the return from High to Low supplies the last one.

    Reading across the spaces gives `011001`. You can check the reconstruction by circling the
    three repeated-state pairs. Their source states are Low, Mid and High, with loop labels
    zero, one and zero respectively. Filling the other spaces from the three named exits
    reproduces the trace. Putting a zero at every repeated state would send the controller out
    of Mid one edge early.
- 'type': 'explain'
  'prompt': |
    A builder leaves every self-loop row blank on the cable tester because the state name stays
    the same. Clear and Watch each loop on zero. A one advances Clear to Watch or Watch to
    Fault. Teach the builder how to fill the Watch row for zero. Use samples `1001` from Clear
    to show why that row matters when another fault arrives.
  'rubric':
  - |
    I identified the current state and input that select the Watch loop.
  - |
    I traced the loop to its tip and gave the next-state entry that the register needs at a
    quiet edge.
  - |
    I followed both zeros and the final one, and explained how clearing Watch on zero would
    change the final detection.
---

What belongs in the next-state column when an arrow curls all the way back to the circle it leaves? Trace it with your finger. The tail gives you the state before the sample, the label tells you which input to apply, and the tip gives you the state after the sample. A curved arrow with its tip back at the tail's circle still tells you all three things.

A **self-loop** is a transition whose source and destination are the same state. A **transition table** records the destination for each combination of current state and sampled input. The **next state** is the name you carry forward to start the following row of a trace.

Consider a detector that remembers a first tap while it waits for a second. In Waiting it loops on zero and goes to OneTap on one. In OneTap it loops on zero and goes to Done on one. Here are the rows you need while waiting for the two taps.

| Current state | Sampled input | Next state |
| --- | --- | --- |
| Waiting | 0 | Waiting |
| Waiting | 1 | OneTap |
| OneTap | 0 | OneTap |
| OneTap | 1 | Done |

Start in Waiting and sample `1001` from the left. The first sample puts you in OneTap. Both middle samples use the third row, leaving the first tap on record. The final one therefore takes you to Done. If you leave the third row blank because nothing moves, someone building the circuit has no instruction for the two quiet samples. If you write Waiting there, the final tap becomes a new first tap. Repeating the state name in the destination cell captures the detector's promise to remember.

### Remember

- Start a table row at the tail of the arrow.
- Use the loop's input label to choose the row it fills.
- Write the state name again for a loop, then use it for the next sample.
