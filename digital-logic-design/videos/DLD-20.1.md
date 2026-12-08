---
'title': 'Tracking a pattern prefix'
'part': true
'code': 'DLD-20.1'
'course': 'Digital Logic Design'
'lecture': 20
'lecture_title': 'A sequence detector'
'idea': 'Each state in the Mealy detector records the longest suffix of the input history that is a proper prefix of 101.'
'youtube': ''
'prev': 'DLD-19.4'
'next': 'DLD-20.2'
'lab':
- 'type': 'guess'
  'prompt': |
    Feed `011` into a reader looking for `101` and pause the tape. You may leave one part of the
    tape visible as a head start for the next bit. Which part should the reader remember?
  'options':
  - |
    The older `01`, because it already contains two bits of the marker.
  - |
    The final `1`, because it could start a marker here.
  - |
    Nothing, because the second `1` interrupted the first attempt.
  'reveal': |
    Put a finger on the newest bit of `011` and try extending the tape with a zero and then a one.
    The last three bits now read `101`. The marker began at the one under your finger. Clearing the
    reader when the second one arrived would lose that start. Keeping the older pair would also be
    misleading. It stops before the newest sample, and a future bit can only attach at the current
    end of the tape.

    Work backward from the pause to decide how much to keep. The last two bits are `11`, while a
    two-bit start of the marker would have to be `10`. The last bit on its own is `1`, which does
    fit. That comparison gives the reader a general rule. Keep the longest ending of the history
    that can still serve as the beginning of the marker.
- 'type': 'grid'
  'prompt': |
    Make state cards for a Mealy detector that signals `101` as it arrives. Mark `1` beside each
    proper prefix that needs a card and `0` beside any candidate to leave out. Include the reset
    state.
  'head':
  - 'Candidate'
  - 'Needs a card?'
  'rows':
  - - 'Empty string'
    - '?'
  - - '1'
    - '?'
  - - '10'
    - '?'
  - - '101'
    - '?'
  'values': '01'
  'answer': '1110'
  'explain': |
    Write the marker left to right and place a pencil mark before its first character. The
    characters to the left of the mark form the empty prefix, so you need one card even before any
    bits have arrived. Slide the mark past the first one to get the prefix `1`. Slide it past the
    zero to get `10`. Both prefixes can occur at the end of a sampled history and each gets a card.

    There are **3** cards altogether. You can also label them by the number of bits already
    available toward completing the marker. The possible lengths strictly below three are zero, one
    and two. Four cards would include the whole string `101` as another proper prefix. The Mealy
    detector signals the completion on the arriving bit, so the list of partial prefixes has no
    length-three entry.
- 'type': 'grid'
  'prompt': |
    Both trials start with a trailing `1` in state One. One bit arrives in each trial. The logger
    shows the state afterward. Fill the missing input for each row. Ten means the detector
    remembers a trailing `10`.
  'head':
  - 'Before'
  - 'After'
  - 'Input'
  'rows':
  - - 'One'
    - 'One'
    - '?'
  - - 'One'
    - 'Ten'
    - '?'
  'values': '01'
  'answer': '10'
  'explain': |
    Try the two possible extensions of the stored one. Appending zero gives `10`, exactly the
    two-bit beginning of the marker. Appending one gives `11`. Its final one can begin a marker, so
    the state name is still One. That assigns a one to the input in the first row and a zero in the
    second.

    For a check, put a pencil mark under the bit that starts the remembered prefix before the edge.
    In the first row the mark needs to move right onto a fresh one. In the second row it can stay
    put while a zero extends the prefix it marks. Choosing zero in the first row because the old
    one is still somewhere in the stream would make the detector miss the longer available ending.
    The state describes the best starting point at this particular edge.
- 'type': 'grid'
  'prompt': |
    A diagnostic reader receives `110`, then one more `0`. At each pause mark exactly one state
    with `1` and the other two with `0`. Choose the longest ending of the history that is a proper
    prefix of `101`.
  'head':
  - 'History'
  - 'Empty (length 0)'
  - 'One (length 1)'
  - 'Ten (length 2)'
  'rows':
  - - '1'
    - '?'
    - '?'
    - '?'
  - - '11'
    - '?'
    - '?'
    - '?'
  - - '110'
    - '?'
    - '?'
    - '?'
  - - '1100'
    - '?'
    - '?'
    - '?'
  'values': '01'
  'answer': '010010001100'
  'explain': |
    The first one starts a marker. The second one starts a fresh candidate, so both of the first
    two rows select One. Adding zero gives the history `110`, which ends in `10`. Select Ten in
    that row. Now append the last zero. The two bits on the right are `00`, so the two-bit prefix
    fails. The last bit is zero, so the one-bit prefix fails as well. Select Empty. The final
    length is **0**.

    Check that last transition by imagining the next input is one. If the reader still held Ten, it
    would report a completed marker on this new bit. The last three actual bits would be `001`, so
    that report would be false. Keeping length two after the last zero amounts to saving a partial
    marker that ended one sample ago. Each saved prefix must reach the present end of the stream.
- 'type': 'choice'
  'prompt': |
    A test fixture saved the history `00110`. Choose a replacement history that leaves the reader
    in the same prefix state for `101`. Start from reset and read each option left to right.
  'options':
  - |
    A. `1001`
  - |
    B. `0100`
  - |
    C. `01110`
  'correct': 2
  'explain': |
    Underline the final two bits of the saved history. They are `10`, the longest proper prefix the
    detector can store. Choice A ends in `01`, leaving only its final one available to start a
    marker. Choice B ends in `00`, which leaves the empty prefix. Choice C ends in `10` and
    therefore restores precisely the state of the saved history. The fixture should use **C**.

    As a check, supply one more input bit, a one, after each candidate. With the saved history or
    C, that bit immediately completes a marker. With A, the new ending is `11`, and with B the new
    one only starts a marker. B may look promising because it contains `10` inside it. The zero
    that comes after that pair has already used the next input position, so a future one cannot
    finish that earlier attempt.
- 'type': 'grid'
  'prompt': |
    An overlapping `101` detector starts with prefix length zero and keeps a final `1` after a
    match. A logger recovered the stored length after each edge but lost the input trace. Fill in
    the five missing samples.
  'head':
  - 'Edge'
  - 'Length after'
  - 'Input'
  'rows':
  - - '1'
    - '0'
    - '?'
  - - '2'
    - '1'
    - '?'
  - - '3'
    - '1'
    - '?'
  - - '4'
    - '2'
    - '?'
  - - '5'
    - '0'
    - '?'
  'values': '01'
  'answer': '01100'
  'explain': |
    Read each change from the previous length to the newly logged length. From reset, the first
    zero length means the input was zero, since a one would already have started the prefix. The
    move from zero to one at the second edge needs a one. Remaining at length one on the third edge
    needs another one. It replaces the earlier starting bit. The rise to length two at the fourth
    edge needs a zero to make `10`.

    At the last edge the stored suffix is `10`. Another zero leaves the history ending in `00`,
    with no nonempty prefix available. A one would leave at least a trailing one, so zero is the
    only candidate. The five input bits are `01100`. Checking the endings one by one reproduces the
    log. Simply writing whether each length is positive would give `01110`, which wrongly assigns a
    one to the edge that extends `1` to `10`.
- 'type': 'explain'
  'prompt': |
    Explain to someone building a `101` reader how to discard old bits safely. Use `1100` as an
    example and tell them what a one on the following edge would do.
  'rubric':
  - |
    I listed the possible proper prefixes, including the empty string.
  - |
    I used the newest end of the input to choose the longest prefix that fits.
  - |
    I traced what the two successive zeros do to the saved state.
  - |
    I described the new start available on the following one.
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
