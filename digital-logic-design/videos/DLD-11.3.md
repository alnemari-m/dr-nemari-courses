---
'title': 'Tracing a static hazard'
'part': true
'code': 'DLD-11.3'
'course': 'Digital Logic Design'
'lecture': 11
'lecture_title': 'Combinational timing'
'idea': 'Unequal delays along reconverging paths can make an output pulse during a single input change that should leave it constant.'
'youtube': ''
'prev': 'DLD-11.2'
'next': 'DLD-11.4'
'lab':
- 'type': 'guess'
  'prompt': |
    A ready lamp is held high by one of two paths into an OR gate. You flip a selector once to hand the job
    to the other path. Both selector positions mean “ready.” Predict what a fast scope might catch during
    the handoff.
  'options':
  - |
    The output stays high on every handoff because both settled readings are high.
  - |
    The output dips on every handoff, whichever path moves first.
  - |
    The output can dip if the old high disappears before the new high arrives.
  'reveal': |
    Draw two strips of time, one for each signal at the OR pins. Suppose the first strip loses its high at 7
    ns and the second picks up its high at 12 ns. During the five nanoseconds between those edges both pins
    read zero. An OR that passes each change one nanosecond later falls at 8 ns and rises at 13 ns. A scope
    can catch that low pulse even though both settled readings say ready. This is a static-1 hazard.

    Now move the incoming high to 6 ns and keep the old fall at 7 ns. At least one pin is high throughout,
    so the OR has no low interval to pass on. Predicting a pulse every time misses that overlap. Predicting
    a perfectly flat trace every time misses the gap. The truth table supplies the end readings for both
    experiments.
- 'type': 'choice'
  'prompt': |
    Three scope captures each include one external input change. The first and last samples are settled.
    Pick the capture that actually shows a static-1 hazard pulse.
  'options':
  - |
    Capture 1 · `1111`
  - |
    Capture 2 · `1001`
  - |
    Capture 3 · `1100`
  'correct': 1
  'explain': |
    Start with the first and last readings of each capture. A visible pulse from a static-1 hazard needs a
    high at both ends, since the intended output for this input change stays high. Captures one and two meet
    that first test. Read their middle samples. The ones in the first capture give no evidence of a dip. In
    the second capture the output reaches zero and returns to one. Those two inner zeros locate the visible
    pulse in capture 2.

    Capture three does have a fall, which makes it an easy one to pick if you look only for an edge. Its
    last reading is a settled zero. The fall takes the output to its new required level. Another check is to
    count the visible changes in capture two. There is one edge leaving the expected level and a second edge
    bringing it back while the external input makes just one change.
- 'type': 'grid'
  'prompt': |
    Two enable paths feed an OR. The old path starts high and falls at 12 ns. The new path starts low and
    rises at 8 ns. Those are the only pin changes. Fill both input levels and their OR at each sampling
    time. Would this handoff give the gate a low interval to pass on?
  'head':
  - 'Time (ns)'
  - 'Old path'
  - 'New path'
  - 'OR of pins'
  'rows':
  - - '6'
    - '?'
    - '?'
    - '?'
  - - '10'
    - '?'
    - '?'
    - '?'
  - - '14'
    - '?'
    - '?'
    - '?'
  'values': '01'
  'answer': '101111011'
  'explain': |
    Break the trace into intervals at the two input edges. Before eight nanoseconds, the old path supplies a
    one. From eight until twelve nanoseconds the new path and the old path both supply ones. After twelve
    nanoseconds the new path continues to supply a one. The OR truth table gives high in all three
    intervals. There is no falling transition in its logic result for a gate delay to pass along, so the
    answer is no.

    A yes answer can come from noticing the four-nanosecond difference and treating any difference in
    arrival times as a pulse. Look at what actually fills those four nanoseconds. The incoming high arrives
    while the outgoing high is still present. If you draw a horizontal bar for each high interval, the bars
    overlap all the way across the handoff. A low pulse would require an uncovered interval.
- 'type': 'input'
  'prompt': |
    A ticket reader implements $AB+\overline{A}C$ with $B=C=1$. When $A$ falls, the $AB$ pin of the final OR
    falls at 13 ns and its $\overline{A}C$ pin rises at 19 ns. The OR reproduces each change of its logic
    result exactly 2 ns later. Measure the width of the low pulse at the reader output, in nanoseconds.
  'answer': '6'
  'accept':
    'num': 6
  'explain': |
    Start with the two ways of keeping the reader ready. Before the change, $A=1$ and $B=1$, so the first
    product supplies a one. After the change has settled, $A=0$ and $C=1$, so the second product supplies a
    one. A truth table predicts ready at both ends of the transition. To find out what happens in between,
    keep the two OR inputs on separate lines in the trace.

    At 13 ns the first line drops to zero. The second is still zero, so the OR gate now sees two zeros. Its
    output falls two nanoseconds later, at 15 ns. At 19 ns the second line rises to one, and the output
    rises at 21 ns. The low pulse lasts $21-15=6$ ns. You can also measure the six-nanosecond gap directly
    at the inputs because the OR gate shifts both ends of that gap by the same amount.

    An answer of 8 ns counts from the first input fall to the final output rise. The output is still high
    for the first two of those nanoseconds. This brief loss of an expected high level is a static hazard. In
    hardware, a fast device listening to the ready line could respond to that pulse during the handoff
    between the two paths.
- 'type': 'grid'
  'prompt': |
    Now probe $Y=(A+B)(\overline{A}+C)$, with $B=C=0$. Raise $A$ from a settled zero. The first OR output
    rises at 4 ns and the second OR output falls at 9 ns. The final AND reproduces each change of its logic
    result exactly 1 ns later. Record the level at its output at each probe time.
  'head':
  - 'Probe time (ns)'
  - 'Y'
  'rows':
  - - '3'
    - '?'
  - - '6'
    - '?'
  - - '12'
    - '?'
  'values': '01'
  'answer': '010'
  'explain': |
    With $A$ initially low, the first OR supplies zero and the second supplies one. Their AND is zero. At
    four nanoseconds the first OR goes high while the second is still high. This gives the AND two ones and
    its output rises at five nanoseconds. At nine nanoseconds the second OR goes low. One nanosecond later
    the AND output returns to zero. The three probes fall before, inside and after that high interval,
    giving `010`.

    You can also move each probe time back by the AND delay and inspect its pins at two, five and eleven
    nanoseconds. Only the middle reading finds both pins high. Answering `000` follows the settled product
    at the two values of $A$ and misses the temporary overlap. Here the expected level is zero, so a pulse
    upward is the visible sign of a static-0 hazard.
- 'type': 'choice'
  'prompt': |
    Pick the layout that **guarantees** a low interval at an ideal OR. Its old product starts high and falls
    once. Its new product starts low and rises once. Both times are measured from the same selector change
    and can vary independently anywhere in their inclusive ranges.
  'options':
  - |
    Layout 1 · old falls at 5–8 ns, new rises at 6–9 ns.
  - |
    Layout 2 · old falls at 8–10 ns, new rises at 4–7 ns.
  - |
    Layout 3 · old falls at 3–5 ns, new rises at 7–9 ns.
  'correct': 2
  'explain': |
    Give the old product its best chance to cover the handoff. Let it stay high until its latest allowed
    fall, and let the new product rise as early as allowed. In layout three those choices give five and
    seven nanoseconds. Even then the OR sees two zeros for two nanoseconds. An earlier fall or a later rise
    can only widen the gap, so layout 3 always produces a low interval.

    In layout two even the latest rise at seven comes before the earliest fall at eight. The two highs
    overlap. Layout one is the tempting wrong choice because a fall at five and a rise at nine do give a
    pulse. Try the equally legal rise at six and fall at eight. The new path takes over in time. That single
    allowed overlap rules out a pulse guarantee for layout one.
- 'type': 'explain'
  'prompt': |
    A teammate sees ready high before and after a selector flip and erases a low pulse from your sketch.
    Reconstruct the ticket-reader trace for them. Then describe one change to the arrival times that would
    let them draw a flat high trace.
  'rubric':
  - |
    I explained why each settled selector position gives a high.
  - |
    I located the gap at the two OR pins and the falling and rising edges at the output.
  - |
    I gave a handoff in which the incoming high arrives in time to keep the output high.
---

How can an output briefly go low when the truth table says it should stay high? Follow a single input along two different routes to the output. One route can stop supplying a one before the other route starts supplying its one. A truth table tells you the settled values on either side of that handoff. To see the gap, you need a timing trace.

**Reconverging paths** are routes that split from the same signal and meet again at a gate. A **static hazard** is the possibility of a temporary pulse when a single input changes between two rows with the same output. In a **static-1 hazard**, the expected level is high and the possible pulse goes low.

Consider $Y=AB+\overline{A}C$. Hold $B=C=1$ and let $A$ rise from zero. At first the second product holds $Y$ high. Eventually the first product holds it high. Suppose the second product falls at $7\,\text{ns}$ and the first rises at $12\,\text{ns}$. For this trace let the OR copy each change in its logic result one nanosecond later.

| Time | What happens |
| --- | --- |
| $7\,\text{ns}$ | Both OR inputs are now low. |
| $8\,\text{ns}$ | The output falls. |
| $12\,\text{ns}$ | The first product goes high. |
| $13\,\text{ns}$ | The output rises again. |

It's tempting to substitute $B=C=1$ and use $A+\overline{A}=1$ to draw a straight high line. That simplification assumes both copies of $A$ describe the same instant. At the OR pins the two products arrive through different gates. If their high times overlap, the OR stays high. If there's a long enough gap, the output shows the pulse in the table.

### Remember

- Check that just one external input changes and the two settled outputs agree.
- Track when each branch changes at the gate where the branches meet.
- Inspect the interval between arrivals as well as the two settled readings.
