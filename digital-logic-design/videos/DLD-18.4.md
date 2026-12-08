---
'title': 'Choosing the detector’s reset state'
'part': true
'code': 'DLD-18.4'
'course': 'Digital Logic Design'
'lecture': 18
'lecture_title': 'Implementing controllers'
'idea': 'Reset places the sequence detector in the state representing zero matched bits, ready to process the first input.'
'youtube': ''
'prev': 'DLD-18.3'
'next': 'DLD-19.1'
'lab':
- 'type': 'guess'
  'prompt': |
    A detector for `011` uses `10` for Empty, `00` for Seen0 and `01` for Seen01. It holds
    Seen01. A rising edge sees reset and a data one together, and reset has priority. Which
    word should the register show after that edge if the next search must start fresh?
  'options':
  - |
    `00`, to clear both storage bits.
  - |
    `10`, to select Empty.
  - |
    `01`, to hold progress until the first fresh sample arrives.
  'reveal': |
    Cover every data sample up to and including the reset edge. How many bits of the new search
    are left on the page? None. The state with that meaning is Empty, and the assignment card
    gives Empty the word `10`. Load that word. The one on the data line at the reset edge would
    normally have completed the old pattern, but reset takes that edge and discards the earlier
    progress.

    Test the choice by releasing reset and sending two ones. Starting in Empty, neither one can
    supply the leading zero of `011`, so the detector stays quiet. Clearing both flip-flops
    would instead load `00`, the assigned word for Seen0. From there the same two fresh ones
    could finish a match with a leading zero that never arrived. The meaning of a reset state
    determines the word you need to put on the register pins.
- 'type': 'bits'
  'prompt': |
    A detector for `010` uses three one-hot wires in this left-to-right order. Zero means the
    first zero matched, ZeroOne means `01` matched, and None means zero bits matched. Set the
    register word that reset must load.
  'width': 3
  'answer': '001'
  'show': 'none'
  'explain': |
    Ask what the detector can claim about the new stream on the reset edge. It has received no
    data for that search, so it can claim neither the initial zero nor the following one. That
    selects None. Find None in the list of register wires. It occupies the rightmost position,
    so set that bit to one and clear the other two. This gives the reset word `001`.

    Check the code by reading it as a state probe. Only None is active, leaving the very first
    data edge free to look for the opening zero. Writing `100` would select a state actually
    named Zero, but that name refers to having seen a data value of zero. It already gives the
    search credit for one sample. Writing three zeros would leave the detector with no active
    one-hot state at all.
- 'type': 'input'
  'prompt': |
    A radio wake-up detector looks for `110` and has already matched the first `1`. Its
    synchronous reset is asserted for one rising edge whose data input is also 1, and reset
    takes priority over sampling data. Reset is then released and the following rising edge
    samples another 1. How many leading bits of `110` are matched just after that first edge
    with reset released?
  'answer': '1'
  'accept':
    'num': 1
  'explain': |
    Put a mark on the two edges mentioned in the question. At the first mark the detector holds
    the state for one matched bit and sees a data bit that would normally extend that match.
    Check reset before following any data arrow. Reset is asserted, so the value loaded on this
    edge is the state for zero matched bits. That state has a specific meaning for the
    detector. It is ready to compare the next data bit with the first bit of the wake-up
    pattern.

    At the second mark reset has been released. The sampled bit is 1, and the first bit of
    `110` is also 1. The detector therefore moves from zero matched bits to **1** matched bit.
    To check, draw a line through all the data up to and including the reset edge. The entire
    input history available since that line consists of a single 1, which is exactly the first
    bit of the pattern.

    An answer of 2 treats the one present on the reset edge as the beginning of a new pair.
    That edge was used to load the starting state, so only the later one contributes a match. A
    radio receiver uses a defined starting state so bits received before a reset cannot supply
    part of a new wake-up command.
- 'type': 'bits'
  'prompt': |
    A detector for `1001` has a reset fault. It starts the new search believing `10` has
    already matched. Set two **fresh input samples** that make it report a hit on the second
    sample. The left switch arrives first.
  'width': 2
  'answer': '01'
  'show': 'none'
  'explain': |
    Write the pattern in four boxes and mark the first two boxes as credited by the faulty
    reset. They contain one and zero. Reading the two unfilled boxes from left to right gives
    zero followed by one. The first fresh zero extends the credited prefix to `100`. The
    following one completes `1001`. The required two fresh bits are therefore `01`.

    Check by joining the prefix claimed at reset to the proposed test input and comparing all
    four positions with the target. A mismatch in either of the new positions would leave too
    few samples to start over and finish by the second edge. A detector correctly reset to
    empty would have seen just the two fresh bits and could not report a four-bit match yet.
    Choosing `10` supplies the beginning of the pattern again, leaving the last two positions
    in the supposed match filled in reverse order.
- 'type': 'grid'
  'prompt': |
    A frame detector starts empty and flags a hit whenever its last three accepted bits are
    `001`. Each high reset clears all progress, skips the data on that rising edge and gives no
    hit. Fill the hit waveform for the nine edges. Look for the first edge that can complete a
    fresh frame.
  'head':
  - 'Edge'
  - 'Data'
  - 'Reset'
  - 'Hit'
  'rows':
  - - '1'
    - '0'
    - '0'
    - '?'
  - - '2'
    - '0'
    - '0'
    - '?'
  - - '3'
    - '1'
    - '1'
    - '?'
  - - '4'
    - '0'
    - '1'
    - '?'
  - - '5'
    - '0'
    - '0'
    - '?'
  - - '6'
    - '1'
    - '0'
    - '?'
  - - '7'
    - '0'
    - '0'
    - '?'
  - - '8'
    - '0'
    - '0'
    - '?'
  - - '9'
    - '1'
    - '0'
    - '?'
  'values': '01'
  'answer': '000000001'
  'explain': |
    Before reset, the first two edges supply the two zeros that could begin a frame. Edge 3
    presents the expected one but uses its clock edge for reset. Edge 4 also loads the empty
    state. Draw a line just after edge 4 and copy the remaining data with its edge numbers.
    Edges 5 and 6 supply zero and one. Those two samples alone cannot complete the frame.

    At edge 7 the three fresh bits ending there are `010`. At edge 8 they are `100`. At edge
    **9** they are `001`, which gives the first hit. As a check, the initial pair of post-reset
    zeros that can be followed immediately by a one occurs on edges 7 and 8. An answer of 6
    spots the printed group at edges 4 through 6. Its first zero fell on the second reset edge
    and never became part of the new search.
- 'type': 'input'
  'prompt': |
    A detector flags each occurrence of `1100`. A test sends any four data bits, applies one
    reset edge with no data, then sends any two fresh bits. A fault makes reset preserve the
    old progress exactly as if the reset edge were skipped. Across all choices of the two data
    strings, how many tests produce a false flag on either fresh sample? Count each test once
    and enter a decimal count.
  'answer': '8'
  'accept':
    'num': 8
  'explain': |
    A correct reset leaves only two fresh bits available, too few for a four-bit flag. For the
    faulty detector, join the old and fresh strings. A flag on the first fresh bit needs the
    old string to end in `110` and the first fresh bit to be zero. The first old bit and the
    second fresh bit are free, giving $2\times2=4$ tests.

    A flag on the second fresh bit needs the old string to end in `11` and the fresh string to
    be `00`. Now the first two old bits are free, again giving four tests. The first group ends
    its old string in zero, and the second group ends it in one. No test belongs to both, so
    the total is **8**. An answer of four can come from checking only the flag at the end of
    the test. A flag on the first fresh sample already exposes that the reset allowed earlier
    bits to count.
- 'type': 'explain'
  'prompt': |
    A detector for `1001` sometimes reports a hit after just two data edges following reset.
    Teach a technician how to tell whether reset is loading the state for `10` already matched.
    Specify the test inputs and what a working board would do.
  'rubric':
  - |
    I explained what progress a reset with priority should leave and when fresh data first
    counts.
  - |
    I gave the two fresh samples and traced the faulty detector from the prefix it claims at
    reset.
  - |
    I predicted the output of a correctly reset detector on the same samples and explained why
    the two traces differ.
---

What should a sequence detector remember on the first clock edge of a new search? Imagine drawing a line across the input trace at reset. A match must begin on the fresh side of that line. Choose the state whose meaning is “zero bits matched,” then look up the register word that represents it.

A **prefix** is a run of bits starting at the beginning of the pattern. A **partial match** records how much of that beginning the detector has seen in the right order. The **reset state** is the state the controller loads to start a search with an empty history. Its binary code is a design choice. Even a pattern beginning with zero needs an actual data sample to claim a match of length one.

Suppose the pattern is `011`. The assignment card gives Empty the code `10`, Seen0 the code `00`, and Seen01 the code `01`. The detector currently holds Seen01. At a rising edge, a synchronous reset takes priority over a data input of one. The edge loads `10` for Empty. Now release reset. If the next three edges sample zero, one and one, the first puts the detector in Seen0, the second puts it in Seen01, and the third completes the pattern. All three matched bits come from the new search.

Where does clearing the register to all zeros break this design? The code `00` tells the detector it already has the leading zero. Two fresh ones could then produce a match even though the new stream only contains `11`. Choosing the reset value by looking up the state's meaning prevents that false report.

### Remember

- Give the new search credit for zero sampled bits.
- Load the assigned word for that empty-history state.
- With priority synchronous reset, the first data sample counts on the first active edge with reset released.
