---
title: Tracking a pattern prefix
part: true
code: DLD-20.1
course: Digital Logic Design
lecture: 20
lecture_title: A sequence detector
idea: Each state in the Mealy detector records the longest suffix of the input history that is a proper prefix of 101.
youtube: ''
prev: DLD-19.4
next: DLD-20.2
tries:
- code: Question 1 of 5
  q: 'A diagnostic reader is looking for the serial marker `101`. It has received `110` from left to right, and the next sampled bit is 0. After that sample, what is the length in bits of the longest suffix of the history that is also a proper prefix of `101`? Enter 0 if no nonempty prefix fits.

    '
  answer: '0'
  accept:
    num: 0
  explain: 'Append the new zero on the right to get the full history `1100`. A prefix starts at the beginning of the marker. The word “proper” leaves out the whole marker, so the candidates are the empty prefix, `1` and `10`. A suffix ends at the newest sample. To find the state, look for the longest candidate whose bits line up exactly with the right end of the history.


    Try the two-bit candidate first. The history ends in `00`, which fails the comparison with `10`. Next try the one-bit candidate. The last bit is 0, which fails the comparison with `1`. Only the empty prefix fits, so the length to enter is **0**. You can see the same result directly from the marker. Every nonempty proper prefix contains a one at its start, and neither of the last two possible starting positions contains a one.


    An answer of 2 saves the `10` that ended at the previous sample. The new zero breaks that partial match. A future bit cannot go back and fill the position where a one was needed. In a diagnostic port, a detector can store this prefix length between samples and look for a command marker without keeping the whole stream.

    '
- code: Question 2 of 5
  q: 'Each state card for a Mealy detector names a different proper prefix of `101` that the detector can currently remember. Include the reset card for an empty history. How many cards do you need? Enter a decimal count.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Write the marker left to right and place a pencil mark before its first character. The characters to the left of the mark form the empty prefix, so you need one card even before any bits have arrived. Slide the mark past the first one to get the prefix `1`. Slide it past the zero to get `10`. Both prefixes can occur at the end of a sampled history and each gets a card.


    There are **3** cards altogether. You can also label them by the number of bits already available toward completing the marker. The possible lengths strictly below three are zero, one and two. Four cards would include the whole string `101` as another proper prefix. The Mealy detector signals the completion on the arriving bit, so the list of partial prefixes has no length-three entry.

    '
- code: Question 3 of 5
  q: 'A marker reader looking for `101` is in the state for a trailing `1`. One data bit arrives. A correct trace shows that the state is still the one for a trailing `1`. What bit arrived? Enter exactly one binary digit.

    '
  answer: '1'
  accept:
    text:
    - '1'
    - '0b1'
    - 0B1
  explain: 'Try zero as the new bit. There was already a one at the end of the history, so appending zero would give a trailing `10`. That is a proper prefix two bits long. The state would have to change to remember it, which rules out zero for this trace. Try one next. The history would then end in `11`. Its last two bits do not match `10`, but its final one does match the first bit of the marker.


    The incoming digit is therefore `1`. Another way to see it is to underline the bit responsible for the state name on each side of the edge. The old underline points to the previous one. The new underline points to the one just received. Choosing zero because it leaves the older one somewhere in the stream overlooks where a suffix has to end.

    '
- code: Question 4 of 5
  q: 'A test fixture can replace a saved input history with another that leaves a `101` detector in the same prefix state. The saved history is `00110`. The choices are A = `1001`, B = `0100` and C = `01110`, all read left to right from reset. Which choice preserves the state? Enter A, B or C.

    '
  answer: C
  accept:
    text:
    - C
    - c
  explain: 'Underline the final two bits of the saved history. They are `10`, the longest proper prefix the detector can store. Choice A ends in `01`, leaving only its final one available to start a marker. Choice B ends in `00`, which leaves the empty prefix. Choice C ends in `10` and therefore restores precisely the state of the saved history. The fixture should use **C**.


    As a check, supply one more input bit, a one, after each candidate. With the saved history or C, that bit immediately completes a marker. With A, the new ending is `11`, and with B the new one only starts a marker. B may look promising because it contains `10` inside it. The zero that comes after that pair has already used the next input position, so a future one cannot finish that earlier attempt.

    '
- code: Question 5 of 5
  q: 'An overlapping `101` detector (after a match it keeps the final 1 as a one-bit prefix) starts with zero matched bits. Its state logger records the proper-prefix lengths just after five successive data edges as 0, 1, 1, 2, 0. What five input bits produced the log? Enter exactly five binary digits, earliest first.

    '
  answer: '01100'
  accept:
    text:
    - '01100'
    - '0b01100'
    - 0B01100
  explain: 'Read each change from the previous length to the newly logged length. From reset, the first zero length means the input was zero, since a one would already have started the prefix. The move from zero to one at the second edge needs a one. Remaining at length one on the third edge needs another one. It replaces the earlier starting bit. The rise to length two at the fourth edge needs a zero to make `10`.


    At the last edge the stored suffix is `10`. Another zero leaves the history ending in `00`, with no nonempty prefix available. A one would leave at least a trailing one, so zero is the only candidate. The five input bits are `01100`. Checking the endings one by one reproduces the log. Simply writing whether each length is positive would give `01110`, which wrongly assigns a one to the edge that extends `1` to `10`.

    '
---

As bits come in one at a time, how much of the stream do you need to remember to recognize `101`? Imagine pausing the input and asking what part of the marker is already in place for the next bit to extend. That part must reach all the way to the pause. An old `10` somewhere in the middle of the stream cannot be joined to the next bit across a gap.

A **prefix** begins at the first bit of the marker. A **proper prefix** stops before the complete marker, so the choices for `101` are the empty string, `1` and `10`. A **suffix** ends at the newest bit of the history. The **state** records the longest suffix that is also one of those proper prefixes. You can give the three states names or use the lengths zero, one and two.

Start with an empty history and read `0110` from the left. Try the longest candidate that fits at the right end of each history.

| History so far | Suffix kept | State length in bits |
| --- | --- | --- |
| `0` | empty | 0 |
| `01` | `1` | 1 |
| `011` | `1` | 1 |
| `0110` | `10` | 2 |

At the third sample, the new one fails to extend the previous one to `10`. It can still start a marker itself. Clearing the state on every mismatch would lose that start and leave you unprepared for the zero at the fourth sample. With the correct state, a one arriving next would complete the marker on that input transition, just as a Mealy diagram puts the output on an arrow.

### Remember

- List the proper prefixes of the marker, including the empty one.
- Compare them with the right end of the sampled history.
- Keep the longest one that fits, even when a longer attempt has just failed.
