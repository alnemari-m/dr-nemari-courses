---
'title': 'Decoding terminal count'
'part': true
'code': 'DLD-16.2'
'course': 'Digital Logic Design'
'lecture': 16
'lecture_title': 'Counters and dividers'
'idea': 'A zero-based modulo-ten up-counter is at terminal count whenever its stored value is nine.'
'youtube': ''
'prev': 'DLD-16.1'
'next': 'DLD-16.3'
'lab':
- 'type': 'guess'
  'prompt': |
    A decimal lap display has a lamp labeled “last digit.” The runner reaches 9 and pauses. You keep the
    clock running with counting disabled for two more rising edges. Once the signals settle, what do you
    expect the lamp to do?
  'options':
  - |
    Light for the first interval at 9, then go dark on the next edge.
  - |
    Stay lit for the entire pause at 9.
  - |
    Stay dark until the counter is enabled to leave 9.
  'reveal': |
    Read the four digit wires while the runner is paused. Their weights are eight, four, two and one, so
    nine appears as `1001`. A terminal-count decoder checks those wires for the last digit of the cycle.
    The pattern matches when the runner first reaches nine. Both disabled edges leave the same pattern in
    the register, so the lamp stays lit through the entire pause. An enabled edge that takes the digit to
    zero will finally change what the decoder sees.

    Compare two photographs taken a clock period apart during the pause. Both show exactly the same levels
    on every wire feeding the lamp. A lamp that went dark after just one interval would need information
    about when the runner arrived. Waiting for enable would require an enable wire at the lamp. Testing the
    stored digit alone gives the same high reading in both photographs.
- 'type': 'choice'
  'prompt': |
    The dial stores 8 and count enable is high. The technician marks terminal count high just before the
    coming rising edge. Choose the pair of terminal-probe readings just before that edge and after the new
    digit settles.
  'options':
  - |
    High before, high after
  - |
    Low before, low after
  - |
    Low before, high after
  'correct': 2
  'explain': |
    Write down the word being tested at the instant of the mark. The output pins of the dial still carry
    eight, or `1000`. The terminal decoder asks whether those pins carry nine, or `1001`. The units bit
    fails the comparison, so the line is low and the technician's high mark is incorrect.

    Advance the trace by one rising edge as a check. With increment enabled, the register now takes nine.
    Once the count and its decoder have settled, the units bit is high and the terminal line goes high.
    Moving that level back to the earlier instant would make the decoder report a number the register still
    has to capture. The high enable explains what the next edge will do. The present terminal reading comes
    from the digit that already appears on the dial.
- 'type': 'grid'
  'prompt': |
    The lap display starts at 8 and advances modulo ten on enabled edges. Probe the raw terminal line
    *after* the digit settles at each edge. Fill in the levels so you can count how many high readings one
    visit to the last digit produces.
  'head':
  - 'Edge'
  - 'Count enable'
  - 'Terminal after'
  'rows':
  - - '1'
    - '1'
    - '?'
  - - '2'
    - '0'
    - '?'
  - - '3'
    - '0'
    - '?'
  - - '4'
    - '1'
    - '?'
  - - '5'
    - '1'
    - '?'
  'values': '01'
  'answer': '11100'
  'explain': |
    First write down the digit the probe will see after each edge. The first enable advances the digit from
    8 to 9. The next two enables are both zero, so the second and third readings are taken with 9 still on
    the display. The fourth edge advances from 9 to 0, and the fifth advances from 0 to 1. The five stored
    digits, in order, are 9, 9, 9, 0 and 1.

    The terminal-count decoder answers a question about the stored digit. Has the counter reached the last
    number in its cycle? There are ten digits starting at zero, so the last one is nine. Comparing the five
    digits with nine gives high, high, high, low, low. That makes **3** high readings. Another way to count
    them is to mark the edge that enters nine and the edge that leaves it. All the readings from the first
    edge up to and including the third fall within that single stay at nine.

    An answer of 1 counts arrivals at nine. The probe can read a high level several times during one
    arrival and stay. On a physical lap display, the same decoder could keep a “last digit” indicator lit
    while the operator pauses the count.
- 'type': 'input'
  'prompt': |
    A bench tester can drive any four-bit code onto a decimal terminal decoder. It must light only for
    `1001`. The four required signals, $Q_3,\overline{Q_2},\overline{Q_1},Q_0$, are already available. With
    only two-input AND gates and free wires, what is the smallest number of gates needed? Enter a decimal
    gate count.
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    Each available signal is one when its own bit matches the target digit. Pair the first two signals at
    one AND gate. Pair the other two at a second gate. These intermediate results tell you whether the
    upper pair and lower pair each match. A third AND combines them, so the lamp lights only when all four
    bit tests succeed.

    For a lower bound, start with four separate tests that all have to affect the output. Each two-input
    AND can combine two groups of tests into one, reducing the number of groups by one. Getting from four
    groups to one takes at least three gates, which the paired circuit achieves. An answer of two leaves
    two separate pair results or leaves one input untested. An untested bit could be flipped on the bench
    and the lamp would incorrectly keep reporting nine.
- 'type': 'grid'
  'prompt': |
    A technician builds the smaller decoder on the board. Drive Q3 through Q0 with each forced code,
    highest weight first. Record the lamp levels in order, starting at decimal 10. Find the first unused
    code that the lamp mistakes for 9.
  'circuit':
    'inputs':
    - 'Q3'
    - 'Q2'
    - 'Q1'
    - 'Q0'
    'gates':
    - 'id': 'outer'
      'type': 'AND'
      'in':
      - 'Q3'
      - 'Q0'
    'outputs':
      'Lamp': 'outer'
  'head':
  - 'Forced decimal'
  - 'Q3 Q2 Q1 Q0'
  - 'Lamp'
  'rows':
  - - '10'
    - '1010'
    - '?'
  - - '11'
    - '1011'
    - '?'
  - - '12'
    - '1100'
    - '?'
  - - '13'
    - '1101'
    - '?'
  - - '14'
    - '1110'
    - '?'
  - - '15'
    - '1111'
    - '?'
  'values': '01'
  'answer': '010101'
  'explain': |
    The simplified test looks only at the outer two bits. Testing decimal ten first puts `1010` on the
    pins. The leftmost bit is high but the units bit is zero, so the indicator stays dark. The next value,
    eleven, is `1011`. Both outer bits are high. The indicator lights even though the weight-two bit is
    also high and the full pattern differs from nine.

    You can check the result by listing what the simplified circuit recognizes. Requiring the weight-eight
    bit limits the code to the upper half of the four-bit range. Requiring the units bit limits it further
    to odd values. The resulting values are nine, eleven, thirteen and fifteen. Only nine belongs to the
    normal decimal cycle. Answering ten assumes that every unused code gives a false indication. An unused
    code only triggers this particular circuit when its two tested bits match.
- 'type': 'input'
  'prompt': |
    A four-bit modulo-ten counter advances from `0111` to `1000`. Measured from the clock edge, $Q_2$ falls
    at $1\,\text{ns}$, $Q_1$ falls at $2\,\text{ns}$, $Q_3$ rises at $3\,\text{ns}$ and $Q_0$ falls at
    $7\,\text{ns}$. Each changes only once. An ideal zero-delay decoder is high exactly for `1001`. For how
    many whole nanoseconds does it falsely indicate nine during this transition?
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    Write the pin values in order from $Q_3$ through $Q_0$. Starting at `0111`, the first fall makes `0011`
    and the second makes `0001`. At 3 ns the weight-eight bit rises while the units bit is still one. The
    pins now read `1001`, and the ideal decoder goes high. At 7 ns the units bit falls, giving the final
    `1000` and taking the decoder low. The high interval lasts $7-3=4$ ns.

    You can also find the interval by intersecting the four requirements for nine. Both middle bits are
    already zero by 2 ns. The left bit becomes one at 3 ns, and the right bit remains one only until 7 ns.
    Zero nanoseconds is tempting if you compare just the settled digits seven and eight. A decoder wired to
    the individual output pins also responds to a matching pattern that appears while those pins settle.
- 'type': 'explain'
  'prompt': |
    A lab partner says that a high lamp on the exact four-bit decoder proves the register has settled at 9.
    Explain how to interpret two traces, one with a counter paused at 9 and one during the measured
    transition from 7 to 8. Describe where you would put a cursor on each.
  'rubric':
  - |
    I identified the four-bit pattern tested by an exact terminal decoder.
  - |
    I explained why the lamp stays high across disabled edges during a pause at 9.
  - |
    I identified the matching pattern between 3 and 7 ns on the transition and explained why the settled
    endpoints miss it.
---

How does a circuit know that a decimal counter is already showing the last digit? Read the word at the counter's output pins. In a cycle that starts at zero and contains ten digits, the last digit is nine. A circuit that recognizes the binary pattern for nine can keep an indicator lit for the entire interval the counter spends there.

The **stored count** is the number on the counter outputs after they settle. **Terminal count** is a level that is high whenever that number equals the last value in the cycle. A **decoder** tests the bits of a word for a chosen pattern. For a four-bit binary count, write the weights above the wires in the order eight, four, two, one. Nine uses eight and one, giving the pattern `1001`.

Imagine a dial that pauses briefly at the end of a turn. Read the stored digit, then work out what its terminal indicator shows.

| Dial reading | Stored bits | Terminal indicator |
| --- | --- | --- |
| Approaching the end | 1000 | 0 |
| Last digit | 1001 | 1 |
| Still at the last digit | 1001 | 1 |
| Back at the start | 0000 | 0 |

On the second row the outer bits are high and the middle bits are low. All four required levels match. On the third row the same levels are still present, so the indicator stays lit even though the dial makes no progress. If you light the indicator as soon as the weight-eight bit rises, it lights a count too soon. Eight and nine share that bit, and the units bit distinguishes them. If you instead wait for the bits to spell ten, the normal counting sequence never lights the indicator at all.

### Remember

- Compare the stored word with the final legal digit.
- In four-bit binary, nine has ones at weights eight and one.
- Read terminal count as a level for as long as the digit stays at nine.
