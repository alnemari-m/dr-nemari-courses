---
'title': 'Keeping the overlap in 101'
'part': true
'code': 'DLD-20.2'
'course': 'Digital Logic Design'
'lecture': 20
'lecture_title': 'A sequence detector'
'idea': 'When the detector recognizes 101, it keeps the final one as the first bit of a possible new match.'
'youtube': ''
'prev': 'DLD-20.1'
'next': 'DLD-20.3'
'lab':
- 'type': 'guess'
  'prompt': |
    A paper-tape reader rings a bell as the last bit of `101` passes the head. You freeze the tape
    at the bell. Which part of that marker could already be in place for the next `101`?
  'options':
  - |
    None of it. The next marker must start after the bell.
  - |
    Its final `1`. The next marker could already have started.
  - |
    Its final `01`. One more bit could complete the next marker.
  'reveal': |
    Write `101` on three squares and put your pencil on the third square. Try placing the first
    square of a second marker directly under the pencil. Both squares call for a one, so they
    agree. Append a zero and then a one. You can now underline two complete markers, one across
    squares 1 to 3 and another across squares 3 to 5. The bell at square 3 reports the first while
    the reader keeps a start for the second.

    To see whether it could keep more, slide the second marker one square farther left. Its opening
    one lands under the zero on square 2. That placement demands two values from one sample.
    Keeping the whole final pair would therefore claim more progress than the tape supports.
    Clearing the reader at the bell would discard the single shared square that does line up.
- 'type': 'choice'
  'prompt': |
    Empty, One and Ten remember nothing, `1` and `10` respectively. Draw the match arrow that
    leaves Ten on an incoming one. Which state should its arrowhead touch in an overlapping `101`
    detector?
  'options':
  - |
    Empty
  - |
    One
  - |
    Ten
  'correct': 1
  'explain': |
    Put the input one beside the two bits remembered in Ten. The completed string is `101`, so this
    arrow does signal a match. To place the arrowhead, look again at the right end of that string.
    The two bits there are `01`, so Ten would claim the wrong ending. The rightmost bit alone is a
    one. That is the prefix represented by **One**, and it is available for the next sample to
    extend.

    Check the destination by imagining that a zero arrives next. The two newest samples would then
    be a one followed by a zero, exactly what the Ten state describes. From One the zero makes that
    move possible. Choosing Empty immediately after the match would discard the bit needed to make
    the move. A successful match clears the need to finish the old marker while leaving its last
    sample available.
- 'type': 'grid'
  'prompt': |
    Place one copy of `101` on samples 1–3 and try to place a second on samples 2–4. Fill in the
    bit each copy demands at the two shared positions. A two-sample overlap works only if the
    entries agree across both rows.
  'head':
  - 'Shared sample'
  - 'First copy needs'
  - 'Second copy needs'
  'rows':
  - - '2'
    - '?'
    - '?'
  - - '3'
    - '?'
    - '?'
  'values': '01'
  'answer': '0110'
  'explain': |
    Read sample 2 first. It holds the middle bit of the first marker, which must be zero. At that
    same position the second marker would begin, so it requires a one. On sample 3 the first marker
    ends with a one and the second marker calls for its middle zero. The two filled rows disagree
    in both positions. The answer to whether this overlap can occur is **no**.

    You can check the alignment without sample numbers by writing the old suffix and the new prefix
    on two strips. The old suffix reads `01` from left to right. The new prefix reads `10` in that
    same direction. Reversing a strip makes the digits look compatible but also reverses the order
    in which that pair would arrive. A one-sample overlap does work because only the final one has
    to agree with the next starting bit.
- 'type': 'input'
  'prompt': |
    A data logger raises a flag on the final bit of the serial marker `101` and allows markers to
    overlap. Starting with no bits matched, it samples `1101` from left to right. Immediately after
    the flag on the fourth sample, what is the fewest number of additional sampled bits that could
    produce another flag?
  'answer': '2'
  'accept':
    'num': 2
  'explain': |
    Number the samples received so far. Samples 2, 3 and 4 are `101`, so sample 4 completes a
    marker. Circle that last one. It is also the first bit the next marker would need, and the
    detector is allowed to use one sample in both matches. The next two required bits are therefore
    a zero and a one. If sample 5 is zero and sample 6 is one, samples 4, 5 and 6 form the next
    marker. That gives a way to raise the flag again with **2** additional bits.

    To show that two is the minimum, try to make a marker end on sample 5. Its first two bits would
    already have to be samples 3 and 4. Those samples are `01`, whereas the first two bits of the
    marker must be `10`. Neither choice for sample 5 can repair that difference. The overlap saves
    exactly one bit.

    An answer of 3 starts a fresh search after the flag and waits for all three bits again. That
    throws away the circled one even though it is in the right position to start another match. A
    serial data logger that keeps this overlap can flag both markers when a device sends them with
    a shared boundary bit.
- 'type': 'input'
  'prompt': |
    A serial test word contains six copies of `101` in a chain. The first bit of each later copy is
    the last bit of the previous copy. The word begins with the first copy and ends with the sixth.
    How many bit positions does the test word occupy? Enter a decimal bit count.
  'answer': '13'
  'accept':
    'num': 13
  'explain': |
    Reserve three positions for the first copy of the marker. Its final one already occupies the
    position where the second copy begins. Extending the word by a zero and a one is enough to
    finish that second copy. Its last one is now available for the third. Repeat that extension for
    each of the five copies that follow the first. You use $3+5\times2=13$ positions.

    As a check, label the starting positions of the six copies. They are 1, 3, 5, 7, 9 and 11. The
    sixth copy occupies positions 11, 12 and 13, and the word ends there. An answer of eighteen
    allocates three fresh positions for every copy, counting each of the five shared boundary bits
    twice. Subtracting those five double counts from eighteen gives the same length as building the
    word forward.
- 'type': 'grid'
  'prompt': |
    Two detectors start from Empty for each test. One keeps the final `1` after each `101` match.
    The faulty copy resets to Empty after each match. All other transitions agree. The first five
    match readings agree in each test. Fill each detector’s match bit on the sixth sample to find
    the test that exposes the fault.
  'head':
  - 'Test'
  - 'Input'
  - 'Keeps the 1'
  - 'Resets on match'
  'rows':
  - - '1'
    - '101001'
    - '?'
    - '?'
  - - '2'
    - '101101'
    - '?'
    - '?'
  - - '3'
    - '110101'
    - '?'
    - '?'
  - - '4'
    - '010011'
    - '?'
    - '?'
  'values': '01'
  'answer': '00111000'
  'explain': |
    In test 1 an initial match leaves the good detector holding one. The next two zeros break that
    attempt, and the last one merely starts another. Both match bits are zero at the end. Test 2
    supplies a fresh `101` after its first marker. Both readers can start at sample 4 and finish at
    sample 6, producing two ones in that row.

    Test **3** contains markers at samples 2 through 4 and 4 through 6. Only the reader that saved
    sample 4 can finish on the remaining `01`. Mark one for that reader and zero for the faulty
    copy. Test 4 never completes a marker, so its final row contains two zeros. As a check,
    underline the last three samples of each test. Both tests 2 and 3 end in a marker, but only
    test 3 needs to reuse a sample from the previous hit. Picking test 2 simply because it contains
    two hits overlooks that distinction.
- 'type': 'explain'
  'prompt': |
    A partner wired the match output correctly but sent the match arrow back to Empty. Explain how
    to expose the fault using a short tape and where to reconnect the arrow.
  'rubric':
  - |
    I identified the source state and the input bit that ring the bell.
  - |
    I compared the ending of the completed marker with the beginning of a new one.
  - |
    I named the destination state and the next bits that can complete another match.
  - |
    I showed an edge where the two versions report different outputs.
---

When a detector calls out a match for `101`, where should the next search start? Look at the bit that completes the match. It is a one, exactly the bit that could start another marker. The detector can report what has just finished and remember what has just begun on the same sample.

An **overlap** occurs when two occurrences of the marker use at least one of the same sampled bits. The **match output** on a Mealy transition tells you that the input at this step completes the marker. The **destination state** tells you which useful suffix is available after the step. Read those two pieces of the arrow separately. One describes the completed event and the other prepares the following decision.

Suppose a serial reader starts empty and receives `00101`. Number the samples from one. The first two zeros leave the reader empty. Sample 3 supplies the first one, and sample 4 extends it to `10`. The one at sample 5 takes the match arrow. To find where to draw its tip, examine the suffixes of the completed marker. Its last two bits are `01`, which cannot start `101`. Its last bit is `1`, which can. The arrow therefore ends in the state for a trailing one.

If the next sample is zero, the reader already has `10` available across samples 5 and 6. Sending the match arrow back to the empty state would leave the reader empty on that zero. Both versions could correctly report the first marker while only one remembers the start that the next zero extends.

### Remember

- Signal the match when a one completes the stored `10`.
- Give the shared final one a place in the next state.
- Check the arrow's output and its destination independently.
