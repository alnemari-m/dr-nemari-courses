---
title: Tracing two overlapping matches
part: true
code: DLD-20.3
course: Digital Logic Design
lecture: 20
lecture_title: A sequence detector
idea: In a Mealy detector, sampling 10101 produces a match on the third and fifth samples because the occurrences share a one.
youtube: ''
prev: DLD-20.2
next: DLD-20.4
tries:
- code: Question 1 of 5
  q: 'A test jack feeds `01010` and then `110101` to an overlapping Mealy detector for `101`, one bit per rising edge, left to right with no gap. The detector starts with no bits matched, and a counter starting at zero adds one on each sample that completes the marker. What decimal value does the counter hold after all eleven samples?

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Join the two printed groups to make `01010110101` and number the bits from 1 through 11. The leading zero cannot start a marker. The one at sample 2 starts a match, sample 3 supplies the zero, and sample 4 completes `101`. Count one hit and keep the final one as a possible beginning. Samples 5 and 6 then supply a zero and a one, giving the second hit. This match crosses the break between the two printed groups.


    Sample 7 gives another one. The most recent one can begin a marker, so sample 8 extends it to `10` and sample 9 completes the third hit. Keep the one at sample 9, take the zero at 10 and complete the fourth hit at 11. The counter therefore holds **4**. As a check, slide a window three bits wide along the stream, moving it only one place each time. The windows equal to `101` start at samples 2, 4, 7 and 9.


    An answer of 2 can come from crossing out all three bits of each marker as soon as it is found. Crossing out the last one loses the matches starting at 4 and 9. A hardware event counter driven by the detector''s match output can count each completion even when two events share a sampled bit.

    '
- code: Question 2 of 5
  q: 'A Mealy detector for `101` already remembers `10` when a trace begins. The next two sampled inputs are both one. What match bits does the trace record at those two samples? Enter exactly two binary digits, earliest first.

    '
  answer: '10'
  accept:
    text:
    - '10'
    - '0b10'
    - 0B10
  explain: 'Carry the stated prefix into the first visible column. The stored `10` and the incoming one together form `101`, so the match bit in that column is one. The detector keeps the completing one as a possible new start. When the next one arrives, the two latest bits are now `11`. The newest one can start another attempt, but this sample does not finish a marker. Its match bit is zero, giving the trace `10`.


    Check by writing enough of the previous history to expose both three-bit windows. The known suffix and the two new bits give `1011`. Its windows ending on the observed samples are `101` and `011`. An answer of `00` treats the start of the visible trace as a reset. Hiding the earlier columns from view does not erase the prefix that the circuit already holds.

    '
- code: Question 3 of 5
  q: 'A receiver starts with an empty `101` detector and reads `010101` left to right, one bit on each rising edge. The first edge is at 5 ns and the clock period is 10 ns. At what time does an edge sample the second match? Give a whole number of nanoseconds.

    '
  answer: '55'
  accept:
    num: 55
  explain: 'Number the six sampled bits from one. Sample 1 is zero. Samples 2, 3 and 4 contain the first `101`, so the first match occurs on sample 4. Its final one starts a new attempt. Sample 5 supplies the middle zero and sample 6 supplies the completing one. The edge for sample 6 is five clock periods after the first edge, at $5+5\times10=55$ ns.


    You can put the six times directly under the input bits as a check. The times are 5, 15, 25, 35, 45 and 55 ns. The first marker spans the edges from 15 to 35 ns and the second spans those from 35 to 55 ns. An answer of 65 ns counts six full periods after the initial edge. The receiver has already sampled the first of its six bits at the initial 5 ns mark.

    '
- code: Question 4 of 5
  q: 'An overlapping `101` detector starts empty. A trace pairs the eight input samples `10110101` with reported match bits `00100110`, earliest at the left of each row. Number samples from 1. What is the first sample number at which the reported match is wrong? Enter a decimal sample number.

    '
  answer: '7'
  accept:
    num: 7
  explain: 'Check the report from left to right so a later error cannot hide the first one. The first two samples have too little history to finish a marker. Sample 3 completes `101`, matching the first reported high. Sample 4 is another one following the completed marker, so it starts a new attempt. Sample 5 extends it to `10` and sample 6 completes a second match. The reported bits through sample 6 are therefore correct.


    At sample **7** the input is zero. Every `101` ends in one, so a high match bit at that position is impossible. For a full check, the markers end at 3, 6 and 8, giving the expected row `00100101`. An answer of eight catches the missing high at the very end. It overlooks the extra high one sample earlier, on the zero that only prepares the final match.

    '
- code: Question 5 of 5
  q: 'In a trace from reset, two input samples are unreadable. The input row is `10??101` and the reliable match row from an overlapping `101` detector is `0010001`. Each column is one sample, earliest on the left. Which two bits replace the question marks? Enter exactly two binary digits in arrival order.

    '
  answer: '11'
  accept:
    text:
    - '11'
    - '0b11'
    - 0B11
  explain: 'Start with the high match bit at sample 3. The first two visible input bits are `10`, and only a one can complete the marker. That fixes the first missing bit at one. Now inspect sample 5, where the visible input is also one. If sample 4 were zero, samples 3 through 5 would be `101`. The detector would report another match at sample 5, yet the reliable match row is low there. This forces the second missing bit to be one too.


    Substitute `11` into the gap to get `1011101`. The first three samples and last three samples each finish a marker. The three windows ending between those hits are `011`, `111` and `110`, which all give zero. Trying `10` in the gap preserves the two reported hits but inserts an extra one between them. Low entries in a match trace constrain the missing data as well.

    '
---

If the input is `10101`, on which samples does the detector actually report a match? Write one column per sampled bit and keep the columns even after the first match. You need the information at the edge that finishes each marker. In this trace a one belongs in the match row whenever the current bit completes `101` with the two bits immediately before it.

The **current state** tells you which prefix is stored going into a sample. The **sampled match bit** is the Mealy output for that current state and the input bit at that edge. The **next state** is the prefix carried into the following column. Begin in Empty and read the input from left to right. Each column gives the output sampled at one edge. The input may change between edges, so the columns alone cannot tell you how long the match wire stays high. The state names One and Ten mean that the stored prefix is `1` or `10`, respectively.

| Sample | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Input | 1 | 0 | 1 | 0 | 1 |
| Current state | Empty | One | Ten | One | Ten |
| Match | 0 | 0 | 1 | 0 | 1 |
| Next state | One | Ten | One | Ten | One |

Follow sample 3 down its column. Ten and the incoming one produce a match. The one also becomes the prefix for sample 4. That zero extends it to Ten, so sample 5 produces another match. A check with a three-bit window gives the same result. Its successive complete views are `101`, `010` and `101`. Jumping three places after the first hit skips the window that begins on the shared one.

### Remember

- Pair each input with the state stored before its sampling edge.
- Put the match bit in the column of the completing input.
- Slide the checking window one sample at a time so overlapping hits stay visible.
