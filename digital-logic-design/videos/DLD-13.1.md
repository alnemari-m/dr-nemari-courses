---
'title': 'Holding state with feedback'
'part': true
'code': 'DLD-13.1'
'course': 'Digital Logic Design'
'lecture': 13
'lecture_title': 'Storing a bit'
'idea': 'Cross-coupled NOR gates retain one of two stable states when both set and reset are low.'
'youtube': ''
'prev': 'DLD-12.4'
'next': 'DLD-13.2'
'lab':
- 'type': 'guess'
  'prompt': |
    Two powered alarm panels have identical SET and RESET buttons. You press SET on the left panel
    and RESET on the right, wait for both lamps to settle, then release both buttons. Each panel
    uses two NOR gates, with each gate feeding the other. What will you see once your hands are off?
  'options':
  - |
    Both lamps will be dark.
  - |
    The left lamp will be lit and the right lamp dark.
  - |
    The lamps will alternate as the signal travels around each loop.
  'reveal': |
    The left lamp stays lit and the right lamp stays dark. To see how the left panel keeps its one,
    start at the wire coming back from the lamp. A high on either input of a NOR gate forces its
    output low. The lit lamp therefore keeps the companion gate low. That low returns to the gate
    driving the lamp. Its other input, RESET, is also low, so the lamp gate keeps driving a one.

    Now follow the loop on the right. RESET forced the lamp low. With SET released, the low lamp
    lets the companion gate drive a one, which keeps the lamp low after RESET is released.
    Predicting two dark lamps would make sense for lamps powered directly through the buttons. Here
    the panels stay powered, and the two feedback wires on each panel sustain the state established
    by the last button press.
- 'type': 'choice'
  'prompt': |
    A kiln's test panel uses the same active-high NOR latch. A new test must start with a stored
    zero, even if the last operator left a one. Choose the single button to press, hold until the
    gates settle, then release.
  'options':
  - |
    SET ($S$)
  - |
    RESET ($R$)
  'correct': 1
  'explain': |
    Try the harder starting case first. If the last operator left a one on $Q$, the button you
    choose must be able to force that output low. Pressing R supplies a one directly to the NOR gate
    driving $Q$. A NOR with a one on either input produces zero. With S released, the other gate
    then sees two zeros and drives its output high. That high feeds back and keeps $Q$ low when you
    release R.

    If the previous operator already left a zero, the very same button preserves that state through
    the press and release. This covers both possible starting bits. Pressing S would force the
    companion output low and establish a one on $Q$. Simply finding both buttons released when you
    walk up to the panel also leaves the previous operator's bit in place.
- 'type': 'grid'
  'prompt': |
    On a leak alarm, a high $Q$ lights the warning. Follow this sequence from top to bottom on the
    active-high NOR latch. Let the gates settle after each action and set the lamp bit for that row.
    What does the last release leave on the lamp?
  'head':
  - 'Button action'
  - 'S'
  - 'R'
  - 'Q'
  'rows':
  - - 'Press reset'
    - '0'
    - '1'
    - '?'
  - - 'Release reset'
    - '0'
    - '0'
    - '?'
  - - 'Press set'
    - '1'
    - '0'
    - '?'
  - - 'Release set'
    - '0'
    - '0'
    - '?'
  'values': '01'
  'answer': '0011'
  'explain': |
    Start at the first pair, where reset is high. It forces the warning output $Q$ to zero.
    Releasing reset gives the first visit to $(0,0)$. With both controls idle, the latch holds the
    zero established by reset. The next pair asserts set and leaves reset low, so the warning output
    becomes one. The last pair releases set, leaving the latch holding that one.

    You can check the last step at the gates themselves. When the latch is set, $Q$ is high and the
    companion output is low. The NOR gate that produces $Q$ receives reset and the companion output.
    Both are zero, so this gate continues to produce one. That one feeds back to the other NOR gate
    and keeps its output low even after set returns to zero. The two gate outputs thus provide
    exactly the inputs needed to sustain this state.

    A common answer is zero because both external controls finish at zero. The trace visits that
    same input pair twice, once after reset and once after set. Feedback lets those two visits have
    different results. A leak detector can use this behavior to keep a warning visible after a brief
    sensor signal has ended, until someone resets the alarm.
- 'type': 'bits'
  'prompt': |
    Two independent NOR latches, A and B, have settled with both buttons released. Each has a lamp
    pin $Q$ and a companion pin $X$ that feeds back to the lamp gate. You measure $Q_A=0$ and
    $X_B=0$. Set the four probe bits in connector order, $Q_A, X_A, Q_B, X_B$, from left to right.
  'width': 4
  'show': 'none'
  'answer': '0110'
  'explain': |
    Take latch A first. The gate driving its companion pin reads set and $Q_A$. Both wires carry
    zero, so that gate drives $X_A$ high. The first two answer positions are therefore zero and one.
    Check the return path on A. The high on $X_A$ is sufficient to keep the gate driving $Q_A$ low
    while reset stays low.

    On latch B the measurement is on the companion pin. Its zero reaches the NOR gate driving $Q_B$,
    whose other input is the released reset. That gate sees two zeros and drives $Q_B$ high. Read
    this pair with $Q_B$ first to get one and zero. Putting the two pairs together gives `0110`.
    Writing `0101` would treat both probe readings as measurements of $Q$. The labels on the probes
    matter even though each individual latch has the same two possible stable states.
- 'type': 'grid'
  'prompt': |
    A technician saved four independent readings from a cross-coupled NOR latch. Use the tester to
    replay each reading. Its $Q$ and $X$ switches stand in for the two feedback wires. Set all four
    switches to the recorded levels and check what each gate would drive. Mark 1 if **both** lamps
    match the recorded $Q,X$ pair, or 0 if a gate must change.
  'circuit':
    'inputs':
    - 'S'
    - 'R'
    - 'Q'
    - 'X'
    'gates':
    - 'id': 'lampGate'
      'type': 'NOR'
      'in':
      - 'R'
      - 'X'
    - 'id': 'companionGate'
      'type': 'NOR'
      'in':
      - 'S'
      - 'Q'
    'outputs':
      'Q out': 'lampGate'
      'X out': 'companionGate'
  'head':
  - 'Row'
  - 'S'
  - 'R'
  - 'Q'
  - 'X'
  - 'Can stay?'
  'rows':
  - - '1'
    - '0'
    - '0'
    - '1'
    - '0'
    - '?'
  - - '2'
    - '1'
    - '0'
    - '1'
    - '0'
    - '?'
  - - '3'
    - '0'
    - '1'
    - '0'
    - '1'
    - '?'
  - - '4'
    - '0'
    - '0'
    - '0'
    - '0'
    - '?'
  'values': '01'
  'answer': '1110'
  'explain': |
    Read each row as a claim that the gates could sit at those levels. In row one, the high on $Q$
    holds $X$ low. That low together with a low reset keeps $Q$ high. Row two has the same output
    pair, this time with set actively forcing $X$ low. In row three reset forces $Q$ low, which lets
    the companion gate drive a one. All three pairs agree with the inputs to both gates.

    Try leaving the wires as drawn in row four. The gate driving $Q$ sees reset low and $X$ low. It
    must produce one. The gate driving $X$ also sees two low inputs. The proposed pair of zeros
    therefore cannot persist as a settled state. Picking row one because a one seems to require a
    pressed set button would miss the role of the feedback wire in holding that one.
- 'type': 'input'
  'prompt': |
    Five active-high NOR latches currently store `11110`. One command can either reset all five
    together or set exactly one chosen latch. A command releases before the next and each latch
    settles. What is the smallest number of commands that leaves `01011` in the same left-to-right
    order? Enter a decimal count.
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    Compare the leftmost bit in the two words. It starts high and has to finish low. Every
    individual set command either raises a bit or leaves it high. The only available command that
    can clear the leftmost bit is the common reset. Give that command first and all five bits become
    zero. Now set positions two, four and five, counting positions from the left. Feedback holds
    each completed bit while you work on the next. The result is the requested word in four
    commands.

    To check the minimum, consider the instant just after the last common reset in any successful
    sequence. All three ones in the target must be created after that instant, and each set command
    can create at most one. Those three commands plus the reset are unavoidable. Counting just the
    three positions that differ between the original words overlooks the fact that clearing one
    position also clears the ones you hoped to keep.
- 'type': 'explain'
  'prompt': |
    A technician sees both buttons released and wants to infer the lamp reading from a truth table
    with just $S$ and $R$ as inputs. Walk them through two button histories and use the NOR gates to
    explain the two readings.
  'rubric':
  - |
    I followed a set pulse through release and named the resulting lamp and companion bits.
  - |
    I followed a reset pulse through release and named the other settled pair.
  - |
    I traced one feedback loop through both gates and explained why the same released buttons can
    preserve either bit.
---

How can a pushbutton leave a lamp on after you take your finger off the button? Give the circuit a way to feed the lamp's current state back into the gates that drive it. Then releasing the button can leave the gates with exactly the inputs they need to keep the lamp on.

A **NOR gate** produces one when both its inputs are zero. In a **cross-coupled NOR latch**, each of two NOR gates sends its output to one input of the other gate. Call the lamp output $Q$ and the other output $X$. The gate driving $Q$ reads $R$ and $X$. The gate driving $X$ reads $S$ and $Q$. **Set** ($S$) requests a stored one. **Reset** ($R$) requests a stored zero. Each request is active high. Use one request at a time and let the gates settle. Asserting both forces both outputs low. Releasing them together leaves the final bit uncertain.

| Button action | $S$ | $R$ | Settled $Q$ | Settled $X$ |
| --- | --- | --- | --- | --- |
| Press reset | 0 | 1 | 0 | 1 |
| Release reset | 0 | 0 | 0 | 1 |
| Press set | 1 | 0 | 1 | 0 |
| Release set | 0 | 0 | 1 | 0 |

Follow the wires on the last two rows. Pressing set forces $X$ low. With reset already low, both inputs to the gate driving the lamp are now zero, so $Q$ rises. When you release set, the high on $Q$ still reaches the gate driving $X$ and keeps $X$ low. This is a **stable state**. Each gate produces a level that sustains the level on the other gate.

A truth table that assigns a single lamp value to the two released buttons breaks on the second and fourth rows. The buttons look identical to you, yet the feedback wires carry different values. To predict the lamp in either row, you need its history.

### Remember

- Set establishes a one and reset establishes a zero.
- With both requests low, either stored bit can persist.
- Check a proposed state by following the feedback through both NOR gates.
