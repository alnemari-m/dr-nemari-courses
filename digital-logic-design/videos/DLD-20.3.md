---
'title': 'Tracing two overlapping matches'
'part': true
'code': 'DLD-20.3'
'course': 'Digital Logic Design'
'lecture': 20
'lecture_title': 'A sequence detector'
'idea': 'In a Mealy detector, sampling 10101 produces a match on the third and fifth samples because the occurrences share a one.'
'youtube': ''
'prev': 'DLD-20.2'
'next': 'DLD-20.4'
'lab':
- 'type': 'guess'
  'prompt': |
    A logic analyzer records one column per rising edge. The input columns read `10101`, earliest
    on the left. An overlapping Mealy detector starts empty and reports a hit on the sample that
    completes `101`. Predict the five match bits before filling a trace.
  'options':
  - |
    `00100`
  - |
    `00010`
  - |
    `00101`
  'reveal': |
    Hold a three-column window over the start of the input. It takes until column 3 for the window
    to contain a complete marker, so write the first one in column 3. Slide the window one place to
    the right. Columns 2 through 4 read `010` and produce zero. Slide once more. Columns 3 through
    5 read `101`, so column 5 also gets a one. Together with the first two zeros, the match row is
    `00101`.

    To check the timing, pause just before sample 5. The detector already remembers the one from
    sample 3 and the zero from sample 4. The one arriving now supplies the missing bit. Delaying
    the report by a column would move a Mealy result away from the input that produced it. Ending
    the search at the first hit would lose the start in column 3 that the second window uses.
- 'type': 'grid'
  'prompt': |
    A trace begins with the detector already in Ten, remembering `10`. The next two samples are
    both one. Fill the sampled match bits, starting with the first visible edge.
  'head':
  - 'Visible edge'
  - 'Input'
  - 'Match'
  'rows':
  - - '1'
    - '1'
    - '?'
  - - '2'
    - '1'
    - '?'
  'values': '01'
  'answer': '10'
  'explain': |
    Carry the stated prefix into the first visible column. The stored `10` and the incoming one
    together form `101`, so the match bit in that column is one. The detector keeps the completing
    one as a possible new start. When the next one arrives, the two latest bits are now `11`. The
    newest one can start another attempt, but this sample does not finish a marker. Its match bit
    is zero, giving the trace `10`.

    Check by writing enough of the previous history to expose both three-bit windows. The known
    suffix and the two new bits give `1011`. Its windows ending on the observed samples are `101`
    and `011`. An answer of `00` treats the start of the visible trace as a reset. Hiding the
    earlier columns from view does not erase the prefix that the circuit already holds.
- 'type': 'input'
  'prompt': |
    A receiver starts with an empty `101` detector and reads `010101` left to right, one bit on
    each rising edge. The first edge is at 5 ns and the clock period is 10 ns. At what time does an
    edge sample the second match? Give a whole number of nanoseconds.
  'answer': '55'
  'accept':
    'num': 55
  'explain': |
    Number the six sampled bits from one. Sample 1 is zero. Samples 2, 3 and 4 contain the first
    `101`, so the first match occurs on sample 4. Its final one starts a new attempt. Sample 5
    supplies the middle zero and sample 6 supplies the completing one. The edge for sample 6 is
    five clock periods after the first edge, at $5+5\times10=55$ ns.

    You can put the six times directly under the input bits as a check. The times are 5, 15, 25,
    35, 45 and 55 ns. The first marker spans the edges from 15 to 35 ns and the second spans those
    from 35 to 55 ns. An answer of 65 ns counts six full periods after the initial edge. The
    receiver has already sampled the first of its six bits at the initial 5 ns mark.
- 'type': 'input'
  'prompt': |
    A test jack feeds `01010` and then `110101` to an overlapping Mealy detector for `101`, one bit
    per rising edge, left to right with no gap. The detector starts with no bits matched, and a
    counter starting at zero adds one on each sample that completes the marker. What decimal value
    does the counter hold after all eleven samples?
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    Join the two printed groups to make `01010110101` and number the bits from 1 through 11. The
    leading zero cannot start a marker. The one at sample 2 starts a match, sample 3 supplies the
    zero, and sample 4 completes `101`. Count one hit and keep the final one as a possible
    beginning. Samples 5 and 6 then supply a zero and a one, giving the second hit. This match
    crosses the break between the two printed groups.

    Sample 7 gives another one. The most recent one can begin a marker, so sample 8 extends it to
    `10` and sample 9 completes the third hit. Keep the one at sample 9, take the zero at 10 and
    complete the fourth hit at 11. The counter therefore holds **4**. As a check, slide a window
    three bits wide along the stream, moving it only one place each time. The windows equal to
    `101` start at samples 2, 4, 7 and 9.

    An answer of 2 can come from crossing out all three bits of each marker as soon as it is found.
    Crossing out the last one loses the matches starting at 4 and 9. A hardware event counter
    driven by the detector's match output can count each completion even when two events share a
    sampled bit.
- 'type': 'grid'
  'prompt': |
    A detector starts empty. The analyzer records input `10110101` and reports match bits
    `00100110`. Fill the expected match column for an overlapping `101` detector. Compare the
    columns from the top to locate the first bad report.
  'head':
  - 'Sample'
  - 'Input'
  - 'Reported'
  - 'Expected'
  'rows':
  - - '1'
    - '1'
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
    - '1'
    - '0'
    - '?'
  - - '5'
    - '0'
    - '0'
    - '?'
  - - '6'
    - '1'
    - '1'
    - '?'
  - - '7'
    - '0'
    - '1'
    - '?'
  - - '8'
    - '1'
    - '0'
    - '?'
  'values': '01'
  'answer': '00100101'
  'explain': |
    Check the report from left to right so a later error cannot hide the first one. The first two
    samples have too little history to finish a marker. Sample 3 completes `101`, matching the
    first reported high. Sample 4 is another one following the completed marker, so it starts a new
    attempt. Sample 5 extends it to `10` and sample 6 completes a second match. The reported bits
    through sample 6 are therefore correct.

    At sample **7** the input is zero. Every `101` ends in one, so a high match bit at that
    position is impossible. For a full check, the markers end at 3, 6 and 8, giving the expected
    row `00100101`. An answer of eight catches the missing high at the very end. It overlooks the
    extra high one sample earlier, on the zero that only prepares the final match.
- 'type': 'grid'
  'prompt': |
    A trace from reset has lost two input readings. The match row is reliable. Restore the two
    blank input cells so every match bit agrees with an overlapping `101` detector that signals on
    the completing edge.
  'head':
  - 'Sample'
  - 'Input'
  - 'Match'
  'rows':
  - - '1'
    - '1'
    - '0'
  - - '2'
    - '0'
    - '0'
  - - '3'
    - '?'
    - '1'
  - - '4'
    - '?'
    - '0'
  - - '5'
    - '1'
    - '0'
  - - '6'
    - '0'
    - '0'
  - - '7'
    - '1'
    - '1'
  'values': '01'
  'answer': '11'
  'explain': |
    Start with the high match bit at sample 3. The first two visible input bits are `10`, and only
    a one can complete the marker. That fixes the first missing bit at one. Now inspect sample 5,
    where the visible input is also one. If sample 4 were zero, samples 3 through 5 would be `101`.
    The detector would report another match at sample 5, yet the reliable match row is low there.
    This forces the second missing bit to be one too.

    Substitute `11` into the gap to get `1011101`. The first three samples and last three samples
    each finish a marker. The three windows ending between those hits are `011`, `111` and `110`,
    which all give zero. Trying `10` in the gap preserves the two reported hits but inserts an
    extra one between them. Low entries in a match trace constrain the missing data as well.
- 'type': 'explain'
  'prompt': |
    Walk a partner through `10101` from reset with one sample per edge. Explain how to place the
    two highs on the match trace and what the trace tells you about the signal between edges.
  'rubric':
  - |
    I paired each completing input with the prefix held before its edge.
  - |
    I located the two matches by sample number and identified their shared sample.
  - |
    I explained how keeping One after the first hit prepares the next hit.
  - |
    I distinguished the match bits sampled at edges from the duration of a high between edges.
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
