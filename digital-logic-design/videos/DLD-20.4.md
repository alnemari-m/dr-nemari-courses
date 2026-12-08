---
'title': 'Checking transition coverage'
'part': true
'code': 'DLD-20.4'
'course': 'Digital Logic Design'
'lecture': 20
'lecture_title': 'A sequence detector'
'idea': 'Recording each current state and input bit in cocotb reveals which detector transitions the short test sequences exercise.'
'youtube': ''
'prev': 'DLD-20.3'
'next': null
'lab':
- 'type': 'guess'
  'prompt': |
    From reset, your cocotb test drives `101` and gets a match. You extend that same run by `01`
    and see a second match. The detector keeps its final one after each hit. How many previously
    untested arrows do those last two data edges exercise?
  'options':
  - |
    Two, since each extra edge drives an input.
  - |
    One, since the extension produces one more match.
  - |
    Zero, since both moves already occurred in this run.
  'reveal': |
    Label each move by the state on entry and the bit being driven. The first three drives use
    Empty with one, One with zero, and Ten with one. Here One remembers a trailing one, and Ten
    remembers a trailing one followed by zero. Completing the first match leaves the detector in
    One. The extension takes One with zero and then Ten with one. Both arrows already have a mark
    beside them, so the two extra edges contribute zero new arrows.

    Draw three state rows and two input columns to check. A second mark in a filled cell can tell
    you how often that transition ran. It cannot fill another cell. Counting the second match as a
    new arrow mixes two measurements. The match counter really did advance, while the set of
    distinct source-state and input pairs stayed the same.
- 'type': 'choice'
  'prompt': |
    The cocotb test drives zero while the detector is in One. Immediately after the rising edge the
    state is Ten. Pick the coverage cell for this data edge.
  'options':
  - |
    Row Ten, column 0
  - |
    Row One, column 0
  'correct': 1
  'explain': |
    To identify the transition, stand at the tail of the arrow just before the clock samples the
    data. The given source state is One. From there the sampled zero extends the remembered one to
    a trailing `10`, so the arrow arrives at Ten. The cell that identifies what the test tried has
    row **One** and column zero. Its destination supplies a check on the result of trying it.

    For another check, look up what a mark under zero in row Ten would mean. It would say the
    detector already remembered `10` and then received a zero. That history ends in `00` and would
    take the detector to Empty. Picking Ten because it is easy to read after the edge would give
    the coverage report credit for a different arrow, one whose outcome the test never observed on
    this edge.

    In cocotb, drive the bit while the clock is low. Once it settles, save the state and bit for
    the upcoming rising edge. On a data edge, add the saved pair to your coverage set. After the
    edge, compare the settled state with the expected destination. A failed comparison still
    leaves a record of the pair that exposed the error.
- 'type': 'grid'
  'prompt': |
    Drive `00101` from Empty. One remembers `1`, Ten remembers `10`, and a match keeps its final
    one. Start with a blank coverage table. At each edge mark `1` if its (state before, input) pair
    is new in this run or `0` if it repeats. Decide whether the run covers all six pairs.
  'head':
  - 'Data edge'
  - 'Input'
  - 'New pair?'
  'rows':
  - - '1'
    - '0'
    - '?'
  - - '2'
    - '0'
    - '?'
  - - '3'
    - '1'
    - '?'
  - - '4'
    - '0'
    - '?'
  - - '5'
    - '1'
    - '?'
  'values': '01'
  'answer': '10111'
  'explain': |
    The first zero leaves Empty on its zero loop and earns a mark. The next zero takes that same
    loop and contributes the only repeat. Sample 3 is the first time Empty sees one. Sample 4 is
    the first time One sees zero, and sample 5 is the first time Ten sees one. Those last three
    data edges each add a cell. The new-pair column therefore reads `10111`, with four distinct
    pairs recorded.

    Does that cover all six? **No.** One still needs a visit with input one, and Ten still needs a
    visit with input zero. Even five different visits could have covered at most five cells in five
    samples. A report that lists all three states and both input levels can look complete if you
    check each list separately. To exercise the loop in One, for example, a one must arrive while
    the detector already remembers one.
- 'type': 'grid'
  'prompt': |
    Reset before each of two runs and keep the same coverage table across them. First drive `1010`,
    then drive `011`, earliest bit first. The detector keeps a trailing `1` after a match. Fill `1`
    for each (state before edge, input) pair exercised by either run and `0` for each missing pair.
    Skip reset edges.
  'head':
  - 'State before edge'
  - 'Input 0'
  - 'Input 1'
  'rows':
  - - 'Empty'
    - '?'
    - '?'
  - - 'One'
    - '?'
    - '?'
  - - 'Ten'
    - '?'
    - '?'
  'values': '01'
  'answer': '111101'
  'explain': |
    Trace the first run with a finger on the row you are leaving. The opening one marks Empty under
    input one. The zero marks One under zero, and the next one marks Ten under one. The match
    leaves the detector in One, so the final zero revisits the cell for One under zero. Keep those
    marks while you put your finger back on Empty for the second run.

    The first zero in `011` marks Empty under zero. The following one revisits Empty under one. The
    last one adds the loop from One under one. Both cells are now filled in the first two rows.
    Only the one column is filled in the Ten row, leaving **one** untested pair. Seven data edges
    can look sufficient for six cells if you count repeated visits. Check the gap directly in the
    input tapes. Neither run drives a zero immediately after reaching Ten. Driving `100` from reset
    would do it.
- 'type': 'grid'
  'prompt': |
    Pause a run in One. Only (One, 1) and (Ten, 0) remain uncovered. One and Ten remember `1` and
    `10`. Empty remembers no prefix. The detector keeps the last one on a `101` match. Fill the
    next three drives in order to cover both missing pairs without a reset.
  'head':
  - 'Signal'
  - 'First edge'
  - 'Second edge'
  - 'Third edge'
  'rows':
  - - 'Input'
    - '?'
    - '?'
    - '?'
  'values': '01'
  'answer': '100'
  'explain': |
    Start in One, where the desired input one is available immediately. Drive it to mark the first
    missing pair. That edge leaves the state at One because the newest one can still begin a
    marker. Drive zero next to reach Ten. Now the final zero is sampled from Ten and marks the
    second missing pair. Reading those drives in order gives `100`.

    To check uniqueness, try starting with zero instead. That takes you to Ten. A second zero could
    cover Ten on zero, but it would land you in Empty with only one edge left. Reaching One from
    Empty would use that last edge before you could exercise its loop. A second one from Ten would
    bring you back to One while still leaving both pairs uncovered. Choosing `010`, for example,
    visits both named states without ever driving the required bit from either of them.
- 'type': 'input'
  'prompt': |
    Starting from Empty, you want one uninterrupted cocotb input sequence that exercises all six
    pairs in an overlapping `101` detector. Count only data edges. Empty on 0 or 1 goes to Empty or
    One, One on 0 or 1 goes to Ten or One, and Ten on 0 or 1 goes to Empty or One, respectively.
    What is the minimum sequence length? Enter a decimal bit count.
  'answer': '7'
  'accept':
    'num': 7
  'explain': |
    Both arrows out of Ten must be tested. Each visit to Ten lets you take just one of those
    arrows, and each arrow leaves Ten. From reset the only way into Ten is the zero arrow out of
    One. You therefore have to use (One, 0) at least twice. Six distinct pairs plus at least one
    repeated visit require at least seven data edges.

    To show that **7** is attainable, run `0110100` from Empty. The first two bits exercise Empty
    on zero and Empty on one. The third bit takes the loop in One. The fourth takes One to Ten, and
    the fifth exercises Ten on one. The sixth takes One to Ten for the second time, and the seventh
    exercises Ten on zero. That fills every cell. An answer of six counts the cells correctly but
    ignores the edges you must take to get back into position for the second departure from Ten.
- 'type': 'explain'
  'prompt': |
    A teammate sees a passing match check and calls the detector fully tested. Explain how you
    would collect transition coverage in cocotb, identify a missing arrow, and drive a short
    sequence to exercise it.
  'rubric':
  - |
    I said when to drive the input and when to save the source state and bit for a data edge.
  - |
    I counted each distinct pair once across runs and skipped reset edges.
  - |
    I named a missing pair and traced a sequence from a known state that visits it.
  - |
    I explained what a coverage mark records and how to check the observed result.
---

Your test sees the detector raise its match bit at the right time. Which arrows in the state diagram did that test actually try? For a detector with three states and a single input bit, draw a grid with a row for each state and a column for each bit. Every data sample identifies one cell. Even a sample that leaves the state unchanged exercises an arrow.

**Transition coverage** records which arrows the tests exercise. The **source state** is the state stored just before an edge processes a data bit. In **cocotb**, a Python testbench can drive the simulated inputs and record what the circuit sees. Set the input while the clock is low. Once it settles, read the state and bit as values and keep the pair for the upcoming rising edge. If `seen` is a Python set, `seen.add((state_before, bit))` keeps one entry however often you visit that cell. Skip edges used for reset.

Take a run from Empty with input `1001`. One means the state for a trailing `1` and Ten means the state for a trailing `10`.

| Sample | Source state | Input | Cell visit |
| --- | --- | --- | --- |
| 1 | Empty | 1 | First |
| 2 | One | 0 | First |
| 3 | Ten | 0 | First |
| 4 | Empty | 1 | Repeat |

Four data edges exercise three distinct arrows. Reading the updated state after the first edge would give One and put that visit in the wrong row. A separate check compares each observed result with the expected result. A cell earns its coverage mark when the test exercises it, even if that comparison uncovers an error.

### Remember

- Log the pre-edge state with the input for that same edge.
- Count each distinct pair once across the runs.
- Compare the marked cells with all six arrows, including loops.
