---
title: Choosing the detector’s reset state
part: true
code: DLD-18.4
course: Digital Logic Design
lecture: 18
lecture_title: Implementing controllers
idea: Reset places the sequence detector in the state representing zero matched bits, ready to process the first input.
youtube: ''
prev: DLD-18.3
next: DLD-19.1
tries:
- code: Question 1 of 5
  q: 'A radio wake-up detector looks for `110` and has already matched the first `1`. Its synchronous reset is asserted for one rising edge whose data input is also 1, and reset takes priority over sampling data. Reset is then released and the following rising edge samples another 1. How many leading bits of `110` are matched just after that first edge with reset released?

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Put a mark on the two edges mentioned in the question. At the first mark the detector holds the state for one matched bit and sees a data bit that would normally extend that match. Check reset before following any data arrow. Reset is asserted, so the value loaded on this edge is the state for zero matched bits. That state has a specific meaning for the detector. It is ready to compare the next data bit with the first bit of the wake-up pattern.


    At the second mark reset has been released. The sampled bit is 1, and the first bit of `110` is also 1. The detector therefore moves from zero matched bits to **1** matched bit. To check, draw a line through all the data up to and including the reset edge. The entire input history available since that line consists of a single 1, which is exactly the first bit of the pattern.


    An answer of 2 treats the one present on the reset edge as the beginning of a new pair. That edge was used to load the starting state, so only the later one contributes a match. A radio receiver uses a defined starting state so bits received before a reset cannot supply part of a new wake-up command.

    '
- code: Question 2 of 5
  q: 'A detector for `010` uses three one-hot bits named Zero, ZeroOne and None, from left to right. Zero means the first zero matched, ZeroOne means the first two bits matched, and None means zero bits matched. Which register word should reset load? Enter exactly three bits in the listed order.

    '
  answer: '001'
  accept:
    text:
    - '001'
    - '0b001'
    - 0B001
  explain: 'Ask what the detector can claim about the new stream on the reset edge. It has received no data for that search, so it can claim neither the initial zero nor the following one. That selects None. Find None in the list of register wires. It occupies the rightmost position, so set that bit to one and clear the other two. This gives the reset word `001`.


    Check the code by reading it as a state probe. Only None is active, leaving the very first data edge free to look for the opening zero. Writing `100` would select a state actually named Zero, but that name refers to having seen a data value of zero. It already gives the search credit for one sample. Writing three zeros would leave the detector with no active one-hot state at all.

    '
- code: Question 3 of 5
  q: 'A detector for `1001` is accidentally reset to the state meaning “already matched `10`.” The correct reset state means zero bits matched. Which two fresh input bits, in order, let the faulty detector report a match on the second sample after reset? Enter exactly two bits, first sample on the left.

    '
  answer: '01'
  accept:
    text:
    - '01'
    - '0b01'
    - 0B01
  explain: 'Write the pattern in four boxes and mark the first two boxes as credited by the faulty reset. They contain one and zero. Reading the two unfilled boxes from left to right gives zero followed by one. The first fresh zero extends the credited prefix to `100`. The following one completes `1001`. The required two fresh bits are therefore `01`.


    Check by joining the prefix claimed at reset to the proposed test input and comparing all four positions with the target. A mismatch in either of the new positions would leave too few samples to start over and finish by the second edge. A detector correctly reset to empty would have seen just the two fresh bits and could not report a four-bit match yet. Choosing `10` supplies the beginning of the pattern again, leaving the last two positions in the supposed match filled in reverse order.

    '
- code: Question 4 of 5
  q: 'A frame detector reports a hit whenever the last three accepted bits are `001`. It starts empty. Edges 1 through 9 present `001001001` from left to right. Synchronous reset is high on edges 3 and 4 only. Each reset edge clears all matched progress and skips that edge''s data. On which numbered edge does the first hit occur? Enter the decimal edge number.

    '
  answer: '9'
  accept:
    num: 9
  explain: 'Before reset, the first two edges supply the two zeros that could begin a frame. Edge 3 presents the expected one but uses its clock edge for reset. Edge 4 also loads the empty state. Draw a line just after edge 4 and copy the remaining data with its edge numbers. Edges 5 and 6 supply zero and one. Those two samples alone cannot complete the frame.


    At edge 7 the three fresh bits ending there are `010`. At edge 8 they are `100`. At edge **9** they are `001`, which gives the first hit. As a check, the initial pair of post-reset zeros that can be followed immediately by a one occurs on edges 7 and 8. An answer of 6 spots the printed group at edges 4 through 6. Its first zero fell on the second reset edge and never became part of the new search.

    '
- code: Question 5 of 5
  q: 'A detector flags each occurrence of `1100`. A test sends any four data bits, applies one reset edge with no data, then sends any two fresh bits. A fault makes reset preserve the old progress exactly as if the reset edge were skipped. Across all choices of the two data strings, how many tests produce a false flag on either fresh sample? Count each test once and enter a decimal count.

    '
  answer: '8'
  accept:
    num: 8
  explain: 'A correct reset leaves only two fresh bits available, too few for a four-bit flag. For the faulty detector, join the old and fresh strings. A flag on the first fresh bit needs the old string to end in `110` and the first fresh bit to be zero. The first old bit and the second fresh bit are free, giving $2\times2=4$ tests.


    A flag on the second fresh bit needs the old string to end in `11` and the fresh string to be `00`. Now the first two old bits are free, again giving four tests. The first group ends its old string in zero, and the second group ends it in one. No test belongs to both, so the total is **8**. An answer of four can come from checking only the flag at the end of the test. A flag on the first fresh sample already exposes that the reset allowed earlier bits to count.

    '
---

What should a sequence detector remember on the first clock edge of a new search? Imagine drawing a line across the input trace at reset. A match must begin on the fresh side of that line. Choose the state whose meaning is “zero bits matched,” then look up the register word that represents it.

A **prefix** is a run of bits starting at the beginning of the pattern. A **partial match** records how much of that beginning the detector has seen in the right order. The **reset state** is the state the controller loads to start a search with an empty history. Its binary code is a design choice. Even a pattern beginning with zero needs an actual data sample to claim a match of length one.

Suppose the pattern is `011`. The assignment card gives Empty the code `10`, Seen0 the code `00`, and Seen01 the code `01`. The detector currently holds Seen01. At a rising edge, a synchronous reset takes priority over a data input of one. The edge loads `10` for Empty. Now release reset. If the next three edges sample zero, one and one, the first puts the detector in Seen0, the second puts it in Seen01, and the third completes the pattern. All three matched bits come from the new search.

Where does clearing the register to all zeros break this design? The code `00` tells the detector it already has the leading zero. Two fresh ones could then produce a match even though the new stream only contains `11`. Choosing the reset value by looking up the state's meaning prevents that false report.

### Remember

- Give the new search credit for zero sampled bits.
- Load the assigned word for that empty-history state.
- With priority synchronous reset, the first data sample counts on the first active edge with reset released.
