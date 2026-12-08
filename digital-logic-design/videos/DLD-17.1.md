---
'title': 'Deciding which histories share a state'
'part': true
'code': 'DLD-17.1'
'course': 'Digital Logic Design'
'lecture': 17
'lecture_title': 'Finite-state models'
'idea': 'Two input histories can share a state if their outputs agree for every possible continuation.'
'youtube': ''
'prev': 'DLD-16.4'
'next': 'DLD-17.2'
'lab':
- 'type': 'guess'
  'prompt': |
    A switch logger flashes whenever a new reading differs from its previous reading. One
    logger has seen `001`, another `111`, oldest bit first. You control both with the same
    switch from now on. Can you make just one logger flash?
  'options':
  - |
    Yes, by sampling a zero next.
  - |
    Yes, if I choose a long enough sequence.
  - |
    No, the two lamps will flash together on every future sample.
  'reveal': |
    Try zero first. Each logger compares that zero with the one at the end of its own record,
    so both flash. Both now remember zero. If you try one first instead, each logger sees a
    repeat, both lamps stay dark, and both remember one. On either branch the saved readings
    agree again. You could hand the switch to someone else after that first sample and the same
    argument would still apply at their next sample.

    The prediction is that the lamps will always flash together. Looking for a longer test is
    tempting because the two written records disagree in two places. To expose either
    difference, the logger would need a way to consult those older places. Its comparison uses
    only the most recent reading, and each new sample replaces that reading in both loggers.
    That single saved bit is enough state for this job.
- 'type': 'choice'
  'prompt': |
    On a headset, L and R select that ear and output zero. T keeps the selection and outputs
    one for right, zero for left. One headset has seen `LRR`, the other `RLR`. Which lab note
    settles whether they can share a state for every future key sequence?
  'options':
  - |
    No. One history ends in a repeated press and the other ends in a change of ear.
  - |
    Yes. They both hold right, and every next key gives them the same output and leaves the
    same selection.
  - |
    Yes. The last press produced zero on both headsets, so comparing the selections is
    unnecessary.
  'correct': 1
  'explain': |
    Read each history to the last selection. The final R in the first history selects the right
    ear. The final R in the second history selects that same ear, even though the previous key
    there was L. If T comes next, both selectors report one and keep the right ear selected. If
    L comes next, both report zero and select the left ear. R likewise gives both a zero output
    and the same right selection.

    After any one of the three keys, the selections still agree. That lets you use exactly the
    same reasoning at the following key, however long the test lasts. The answer is **yes**.
    Answering no because the last two keys differ would make sense for a headset that reports a
    double tap. This selector has no command that can ask whether the last R was a repeat.
- 'type': 'grid'
  'prompt': |
    A recycling kiosk starts empty. Each can adds a credit. On the third credit it issues a
    voucher and spends all three. Idle holds the balance and issues nothing. Each row starts
    after the indicated number of cans and an idle. Feed **two more cans**. Mark a voucher on
    that sample with one and silence with zero. Which histories behave alike? Use the rows to
    decide how many states the four histories need.
  'head':
  - 'Cans before idle'
  - 'First new can'
  - 'Second new can'
  'rows':
  - - '1'
    - '?'
    - '?'
  - - '2'
    - '?'
    - '?'
  - - '4'
    - '?'
    - '?'
  - - '7'
    - '?'
    - '?'
  'values': '01'
  'answer': '01100101'
  'explain': |
    After one can and an idle the customer has one credit. The first new can brings the balance
    to two without a voucher. The second brings it to three, pays out, and leaves zero credits.
    That row reads `01`. Starting from two credits moves the payout to the first new can. The
    second can then starts a fresh balance, giving `10`. Four and seven cans leave one credit
    each after the earlier payouts, so both remaining rows read `01`.

    These four histories need just **two states**. To check that the three one-credit histories
    can share, try either next input. Idle preserves the common balance, and a can gives each
    the same new balance and payout. Repeat that argument at each later sample. Merging all
    four because the final idle was quiet would fail on the very first new can. Only the
    two-credit customer gets a voucher then.
- 'type': 'grid'
  'prompt': |
    Two delay registers hold `01` and `00`, oldest bit on the left. At each sample the register
    reports its oldest bit, drops it, then appends the new bit. Send `10` to both, left bit
    first. Fill the two probe readings at each sample and find the earliest difference.
  'head':
  - 'Sample'
  - 'New bit'
  - 'Report from initial 01'
  - 'Report from initial 00'
  'rows':
  - - '1'
    - '1'
    - '?'
    - '?'
  - - '2'
    - '0'
    - '?'
    - '?'
  'values': '01'
  'answer': '0010'
  'explain': |
    At the first sample read the left bit of each stored pair. Both probes show zero. Now shift
    in the first input, one. The register that held `01` becomes `11`, and the one that held
    `00` becomes `01`. At the second sample their left bits give one and zero respectively. The
    incoming zero gets appended only after you have taken those readings.

    This trace establishes that **two samples** suffice to distinguish the histories. To see
    that two is also the shortest possible length, try changing the first input. Neither choice
    can affect the bit already at the front when the first report is made. A common answer of
    one comes from noticing that the two starting words already differ on the right. That
    position is a full shift away from the output. It reaches the front after the first report
    and becomes visible at the second.
- 'type': 'choice'
  'prompt': |
    A reader reports one on a sample that completes `001` and zero otherwise. Start each trial
    with fresh copies of the histories `10` and `11`. Which continuation, appended to both,
    makes their **new reports** differ?
  'options':
  - |
    Trial 1 — `1`
  - |
    Trial 2 — `00`
  - |
    Trial 3 — `01`
  - |
    Trial 4 — `10`
  'correct': 2
  'explain': |
    Start each trial with fresh copies of the two histories. A single one gives the endings
    `101` and `111`, so trial 1 gives equal reports. In trial 2 both new bits are zero. A
    report of one needs a one at the end of the marker, so neither sample in that trial can
    produce a hit.

    In trial **3**, the new zero leaves two zeros at the end of the first stream. The same zero
    leaves `10` at the end of the second stream. The new one therefore completes `001` only in
    the first stream. The two report sequences are `01` and `00`. In trial 4 the initial one
    fails in both streams just as it did in trial 1, and the final zero cannot complete the
    marker. Choosing trial 2 because it supplies the two zeros of the marker stops the
    comparison before any output can reveal that preparation.
- 'type': 'input'
  'prompt': |
    At each tick a lamp first reports one if any of the previous three samples is one. It then
    shifts in the new bit. Consider all eight possible three-bit histories, oldest bit on the
    left. How many unordered pairs of distinct histories can share a state for every future
    input sequence? Enter a decimal pair count.
  'answer': '7'
  'accept':
    'num': 7
  'explain': |
    Feed zeros to see how long the lamp can keep reporting an old one. Word `000` gives no high
    reports. Word `100` gives one. The two words ending in `10` give two high reports. The four
    words ending in `1` give three. Histories from different groups therefore have a
    continuation that separates them.

    Within each group, the most recent one is in the same position, or both words are empty of
    ones. Any older one drops out first and cannot extend the light. A new zero ages the most
    recent one equally in both words, and a new one takes its place in both. That proves
    sharing works within a group for arbitrary future inputs. The two singletons contribute no
    pairs. The group of two contributes one, and the group of four contributes $3+2+1=6$,
    giving **7** pairs. An answer of four counts groups, including groups too small to supply a
    pair.
- 'type': 'explain'
  'prompt': |
    A teammate wants to merge two histories whenever their last lamp readings agree. Use the
    switch logger to show how that rule can fail. Then explain how you would convince the
    teammate that a different pair really can share a state.
  'rubric':
  - |
    I gave two histories with the same last lamp reading and identified their saved switch
    bits.
  - |
    I applied the same next input to both and described the two different reports.
  - |
    For a pair that can share, I explained why either next input gives equal reports and leaves
    equal saved bits for the following sample.
---

How much of an input stream does a circuit need to remember to tell you when a switch changes position? Imagine keeping a notebook of every switch reading. At the next sample you use just the last line. Two notebooks can disagree on every earlier line and still tell you exactly the same thing about the next change.

A **history** is the sequence of inputs the circuit has already seen. A **continuation** is a sequence of inputs you might give it from this point on. A **state** records enough about the history to determine how the circuit responds from here. To decide whether two histories can share a state, give both the same continuation and compare their outputs at each step. They can share if the outputs agree for every possible continuation.

Try histories `001` and `111`, read from left to right. Both leave the switch at one. Now supply `101`. The first new reading repeats the saved one, so the change indicator gives zero. The next reading changes from one to zero, then the final reading changes from zero to one. Both notebooks therefore predict `011`. To cover other continuations, look at one step. Starting with equal saved bits and receiving the same new bit gives equal change indications. It also leaves the same new bit in both notebooks. You can repeat that argument for as many steps as you like.

Where does a shortcut break? Histories `00` and `11` both end with a repeated reading, so both last reported “no change.” Append a single one. Only the first history now reports a change.

### Remember

- Compare outputs starting from the point where you want to merge histories.
- One continuation with different outputs rules out a shared state.
- To justify sharing, show what stays equal after either possible next input.
