---
'title': 'Catching a swapped segment'
'part': true
'code': 'DLD-12.4'
'course': 'Digital Logic Design'
'lecture': 12
'lecture_title': 'Describing combinational logic'
'idea': 'Comparing the decoder output for digit one against the expected lit segments b and c exposes a swap between c and e.'
'youtube': ''
'prev': 'DLD-12.3'
'next': 'DLD-13.1'
'lab':
- 'type': 'guess'
  'prompt': |
    A scale should draw digit 1 with its upper-right bar b and lower-right bar c. A technician suspects that
    c is crossed with the lower-left bar e. Which observation would expose the swap on an active-high
    display?
  'options':
  - |
    Digit 1 lights exactly two bars.
  - |
    Digit 8 lights all seven bars in their expected positions.
  - |
    On digit 1 the display's c pin is low and its e pin is high.
  'reveal': |
    Trace the two right-hand bars for digit one. The decoder sends a high to b and a high to c. If c and e
    trade destinations, the high intended for the lower-right bar goes to the lower-left bar. The low
    intended for the lower-left bar goes the other way. A probe at the display now finds c low and e high,
    while b still lights in its proper place.

    Counting lit bars would give two on either cable. Each bar that goes dark is balanced by another that
    lights, so that count loses the location of the error. Digit eight supplies an even trickier test. The
    decoder drives both suspect wires high. Cross those two signals and each display pin still gets a high.
    The digit-one pin readings expose the swap because its two suspect signals have different levels.
- 'type': 'choice'
  'prompt': |
    The display passes a comparison on all seven pins for digit 8, which drives every segment high. What
    does that result tell you about a possible swap of c and e?
  'options':
  - |
    It rules out a swap because every pin was checked.
  - |
    It leaves a swap possible because both suspect wires carried a high.
  'correct': 1
  'explain': |
    Trace the two suspect wires while the decoder is driving eight. Output $c$ carries a one and output $e$
    also carries a one. A correct cable delivers one to each matching pin. A crossed cable delivers the one
    from $c$ to pin $e$ and the one from $e$ to pin $c$. Both pins therefore read high in either case, and
    the other five pins have the same sources in both cables. The same seven readings fit both wiring
    arrangements.

    Ruling out the swap gives too much weight to checking all seven positions. The comparison is accurate
    for eight, but eight gives the two suspect wires identical signals to carry. To see how the choice of
    digit matters, picture the decoder changing to one. It then drives $c$ high and $e$ low, so exchanging
    their destinations would put a different level on each of those pins.
- 'type': 'bits'
  'prompt': |
    Send digit 1 to the scale. The decoder raises only b and c, and the cable exchanges c and e. Set the
    seven toggles to the levels at the **display end**. They stand for a, b, c, d, e, f, g from left to
    right. A high lights its bar.
  'width': 7
  'answer': '0100100'
  'show': 'none'
  'explain': |
    Draw two rows with the labels $a$ through $g$, one row for the decoder outputs and one for the display
    pins. For digit one, put a one under $b$ and $c$ in the decoder row and a zero everywhere else. Reading
    that row in the given order gives the expected pattern for a correctly wired display, `0110000`.

    Follow the two high outputs to their destinations. The wire from $b$ still reaches pin $b$, so the
    second position is one. The wire from $c$ reaches pin $e$, so the fifth position is one. To check the
    other side of the swap, trace the low output from $e$ to pin $c$. This puts a zero in the third
    position. The four pins outside those three positions all receive zeros. Reading across the display row
    therefore gives `0100100`, with two segments lit.

    Entering `0110000` would report the signals at the decoder end of the cable. Counting the lit segments
    alone would also miss the wiring mistake because exchanging two wires preserves that count. On a real
    scale, a test that checks each display pin against the expected digit-one pattern can identify both the
    missing high at $c$ and the unexpected high at $e$.
- 'type': 'grid'
  'prompt': |
    For digit 4, the meter expects `0110011` and sees `0100111` in pin order a through g. Fill its flag
    register one pin at a time. Set a flag to **1** wherever the reading disagrees with its expected level
    and **0** wherever it matches.
  'head':
  - 'Pin'
  - 'Expected'
  - 'Observed'
  - 'Flag'
  'rows':
  - - 'a'
    - '0'
    - '0'
    - '?'
  - - 'b'
    - '1'
    - '1'
    - '?'
  - - 'c'
    - '1'
    - '0'
    - '?'
  - - 'd'
    - '0'
    - '0'
    - '?'
  - - 'e'
    - '0'
    - '1'
    - '?'
  - - 'f'
    - '1'
    - '1'
    - '?'
  - - 'g'
    - '1'
    - '1'
    - '?'
  'values': '01'
  'answer': '0010100'
  'explain': |
    Align the words under seven pin labels. At $a$ they both start with zero and at $b$ they both have one,
    so the first two flags are zero. At $c$ the expected one has become a zero, which raises the third flag.
    The $d$ bits agree. At $e$ an expected zero has become a one, so raise the fifth flag. The two ones at
    the end of each word match their partners. Reading the flags in order gives `0010100`.

    You can also form a bitwise XOR of the two words. XOR puts a one wherever its two inputs differ,
    regardless of which word contains the higher bit. Reporting only `0010000` would catch the missing bar
    while ignoring the extra lit bar. A swap of a high and a low produces both kinds of mismatch on the same
    digit.
- 'type': 'grid'
  'prompt': |
    The decoder is correct and only c and e are swapped. Compare the whole display once per digit. Use these
    expected decoder levels to predict the meter's log. Mark **1** for a failed seven-pin comparison and
    **0** for a pass. Count the failing digits.
  'head':
  - 'Digit'
  - 'Expected c'
  - 'Expected e'
  - 'Mismatch?'
  'rows':
  - - '0'
    - '1'
    - '1'
    - '?'
  - - '1'
    - '1'
    - '0'
    - '?'
  - - '2'
    - '0'
    - '1'
    - '?'
  - - '3'
    - '1'
    - '0'
    - '?'
  - - '4'
    - '1'
    - '0'
    - '?'
  - - '5'
    - '1'
    - '0'
    - '?'
  - - '6'
    - '1'
    - '1'
    - '?'
  - - '7'
    - '1'
    - '0'
    - '?'
  - - '8'
    - '1'
    - '1'
    - '?'
  - - '9'
    - '1'
    - '0'
    - '?'
  'values': '01'
  'answer': '0111110101'
  'explain': |
    For each digit, compare its two expected pin levels. If they are equal, exchanging them leaves both pins
    at the expected level. This happens for zero, six and eight, each of which needs both bars lit. Every
    other digit has different entries, so exchanging those entries puts a wrong level on both pins. There
    are ten comparisons and three of them pass, leaving seven mismatches counted by digit.

    To check directly, list the digits for which $c$ should be high and $e$ low. They are one, three, four,
    five, seven and nine. Digit two detects the swap in the other direction because only $e$ should be high.
    That gives six plus one. An answer of fourteen would count two bad pin readings on each failing digit.
    The meter issues one comparison result for the whole seven-pin pattern on each visit.
- 'type': 'choice'
  'prompt': |
    A different cable swaps e with exactly one of b, c, and f. Your only probe is on display pin e. It reads
    high on digit 1, which should light b and c. It also reads high on digit 5, which should light a, c, d,
    f, and g. Which decoder output is wired to your probe?
  'options':
  - |
    b
  - |
    c
  - |
    f
  'correct': 1
  'explain': |
    The probe always reads the decoder wire that the cable routes to pin $e$. It sees a high on digit one,
    so that wire has to be one of the two that the decoder raises for one. This leaves $b$ and $c$ as
    candidates and rules out $f$. On digit five the decoder raises $c$ and $f$ among the original
    candidates. Of the two wires still possible after the first reading, only $c$ is high on five. The
    decoder's c output feeds the display's e pin.

    Check the alternatives by predicting the two probe readings in digit order. Wire $b$ would give high
    then low. Wire $f$ would give low then high. Wire $c$ supplies the observed pair of highs. Guessing $f$
    after seeing it in the digit-five list would discard the evidence from the first reading. Using the same
    physical probe on two different digits tells the two candidate wires apart.
- 'type': 'explain'
  'prompt': |
    A colleague signs off a repair after digit 8 passes and digit 1 lights two bars. Talk them through a pin
    comparison that distinguishes a correctly wired cable from the c/e swap. Tell them exactly where to put
    the probe and what they should read.
  'rubric':
  - |
    I identified the expected b, c and e levels on digit 1 at the display.
  - |
    I traced both swapped wires and predicted the missing high and the unexpected high.
  - |
    I explained why the two-bar count and the digit-8 test can both pass on a crossed cable.
---

Why does a seven-segment display light two bars for digit one and still draw the wrong shape? The testbench needs to check which bars light. Start with the display drawing. Segment $b$ is the upper-right bar, $c$ is the lower-right bar, and $e$ is the lower-left bar. A one needs the two bars on the right. Seeing a bar on the lower left gives you a particular connection to investigate.

An **expected pattern** lists the levels the specification requires at the named display pins. An **observed pattern** lists the levels you actually read at those pins after the digit input settles. A **segment swap** exchanges the destinations of two segment signals. Use the same pin order and signal convention for both patterns. Here a high pin lights its bar.

Apply BCD `0001`. Write the expected row first, then trace a cable that exchanges $c$ and $e$. The high intended for $c$ reaches $e$. The low intended for $e$ reaches $c$.

| Digit one | a | b | c | d | e | f | g |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Expected | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| Observed | 0 | 1 | 0 | 0 | 1 | 0 | 0 |

Compare down the columns. The missing high and the unexpected high identify the two pins to trace back to the decoder. A test that only counts lit bars passes this faulty display because each row contains two ones. Trying another digit can also give a misleading pass if the exchanged signals happen to have equal values for that digit.

### Remember

- Fix the order of the seven pin names before comparing words.
- Check the expected dark bars as well as the expected lit ones.
- Choose a digit that drives the two suspect pins to different levels.
