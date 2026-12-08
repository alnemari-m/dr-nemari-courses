---
title: Keeping the overlap in 101
part: true
code: DLD-20.2
course: Digital Logic Design
lecture: 20
lecture_title: A sequence detector
idea: When the detector recognizes 101, it keeps the final one as the first bit of a possible new match.
youtube: ''
prev: DLD-20.1
next: DLD-20.3
tries:
- code: Question 1 of 5
  q: 'A data logger raises a flag on the final bit of the serial marker `101` and allows markers to overlap. Starting with no bits matched, it samples `1101` from left to right. Immediately after the flag on the fourth sample, what is the fewest number of additional sampled bits that could produce another flag?

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Number the samples received so far. Samples 2, 3 and 4 are `101`, so sample 4 completes a marker. Circle that last one. It is also the first bit the next marker would need, and the detector is allowed to use one sample in both matches. The next two required bits are therefore a zero and a one. If sample 5 is zero and sample 6 is one, samples 4, 5 and 6 form the next marker. That gives a way to raise the flag again with **2** additional bits.


    To show that two is the minimum, try to make a marker end on sample 5. Its first two bits would already have to be samples 3 and 4. Those samples are `01`, whereas the first two bits of the marker must be `10`. Neither choice for sample 5 can repair that difference. The overlap saves exactly one bit.


    An answer of 3 starts a fresh search after the flag and waits for all three bits again. That throws away the circled one even though it is in the right position to start another match. A serial data logger that keeps this overlap can flag both markers when a device sends them with a shared boundary bit.

    '
- code: Question 2 of 5
  q: 'A diagram editor offers three destinations named Empty, One and Ten for the states remembering nothing, `1` and `10`. You draw the match arrow for an overlapping `101` detector from Ten on an input of one. Which destination should its arrowhead touch? Enter Empty, One or Ten.

    '
  answer: One
  accept:
    text:
    - One
    - one
    - ONE
  explain: 'Put the input one beside the two bits remembered in Ten. The completed string is `101`, so this arrow does signal a match. To place the arrowhead, look again at the right end of that string. The two bits there are `01`, so Ten would claim the wrong ending. The rightmost bit alone is a one. That is the prefix represented by **One**, and it is available for the next sample to extend.


    Check the destination by imagining that a zero arrives next. The two newest samples would then be a one followed by a zero, exactly what the Ten state describes. From One the zero makes that move possible. Choosing Empty immediately after the match would discard the bit needed to make the move. A successful match clears the need to finish the old marker while leaving its last sample available.

    '
- code: Question 3 of 5
  q: 'A protocol sketch places a second `101` so that its first two samples are the last two samples of the first `101`. Both markers must keep their printed bit order. Can that two-sample overlap occur in any binary stream? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'Write the first marker across positions one, two and three. To share its last two positions, the second marker would have to start at position two. The first marker specifies zero at that position. The second marker requires a one at its own start, which is the very same position on the stream. One sample cannot carry both values, so the answer is **no**.


    Compare the two-bit groups as a check. The old marker offers the suffix `01` and the new marker needs the prefix `10`. Finding a zero and a one in each group does not make their orders agree. A yes answer might come from the familiar drawing where the markers do share a bit. That drawing starts the second marker at position three, where both markers call for a one. Moving it one place earlier changes which bits have to agree.

    '
- code: Question 4 of 5
  q: 'A serial test word contains six copies of `101` in a chain. The first bit of each later copy is the last bit of the previous copy. The word begins with the first copy and ends with the sixth. How many bit positions does the test word occupy? Enter a decimal bit count.

    '
  answer: '13'
  accept:
    num: 13
  explain: 'Reserve three positions for the first copy of the marker. Its final one already occupies the position where the second copy begins. Extending the word by a zero and a one is enough to finish that second copy. Its last one is now available for the third. Repeat that extension for each of the five copies that follow the first. You use $3+5\times2=13$ positions.


    As a check, label the starting positions of the six copies. They are 1, 3, 5, 7, 9 and 11. The sixth copy occupies positions 11, 12 and 13, and the word ends there. An answer of eighteen allocates three fresh positions for every copy, counting each of the five shared boundary bits twice. Subtracting those five double counts from eighteen gives the same length as building the word forward.

    '
- code: Question 5 of 5
  q: 'From reset, compare an overlapping `101` detector with a faulty copy that always returns to Empty immediately after a match. All other transitions agree. Four independent tests send (1) `101001`, (2) `101101`, (3) `110101`, and (4) `010011`. Which test gives different match outputs between the two detectors? Enter the decimal test number.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Look at what arrives after each first match. In test 1 the first marker is followed by `001`. A detector keeping the shared one can use the first zero, but the second zero breaks that attempt. Neither detector finds another match. In test 2 a complete fresh `101` follows the first one. Its opening one puts both detectors in the same state, so they both find the second match.


    Test **3** contains markers at positions 2 through 4 and 4 through 6. After position 4, the correct detector keeps that one and uses the remaining `01` to finish the second marker. The faulty detector gets only `01` from Empty and misses it. Test 4 never contains a complete marker, so it never reaches the faulty transition. Choosing test 2 just because it has two matches overlooks whether their sampled positions actually overlap.

    '
---

When a detector calls out a match for `101`, where should the next search start? Look at the bit that completes the match. It is a one, exactly the bit that could start another marker. The detector can report what has just finished and remember what has just begun on the same sample.

An **overlap** occurs when two occurrences of the marker use at least one of the same sampled bits. The **match output** on a Mealy transition tells you that the input at this step completes the marker. The **destination state** tells you which useful suffix is available after the step. Read those two pieces of the arrow separately. One describes the completed event and the other prepares the following decision.

Suppose a serial reader starts empty and receives `00101`. Number the samples from one. The first two zeros leave the reader empty. Sample 3 supplies the first one, and sample 4 extends it to `10`. The one at sample 5 takes the match arrow. To find where to draw its tip, examine the suffixes of the completed marker. Its last two bits are `01`, which cannot start `101`. Its last bit is `1`, which can. The arrow therefore ends in the state for a trailing one.

If the next sample is zero, the reader already has `10` available across samples 5 and 6. Sending the match arrow back to the empty state would leave the reader empty on that zero. Both versions could correctly report the first marker while only one remembers the start that the next zero extends.

### Remember

- Signal the match when a one completes the stored `10`.
- Give the shared final one a place in the next state.
- Check the arrow's output and its destination independently.
