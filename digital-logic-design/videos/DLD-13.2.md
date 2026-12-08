---
'title': 'Following data through a latch'
'part': true
'code': 'DLD-13.2'
'course': 'Digital Logic Design'
'lecture': 13
'lecture_title': 'Storing a bit'
'idea': 'An active-high D latch follows its data input while enabled and holds the last value when the enable falls.'
'youtube': ''
'prev': 'DLD-13.1'
'next': 'DLD-13.3'
'lab':
- 'type': 'guess'
  'prompt': |
    A mixer starts on slow with $D=Q=0$. You raise the latch enable, move the speed switch to fast,
    lower enable, then move the switch back to slow. The switches move one at a time. Predict the
    speed lamp's behavior.
  'options':
  - |
    It stays on slow throughout.
  - |
    It switches to fast and stays there after the last switch movement.
  - |
    It switches to fast, then returns to slow as soon as enable goes low.
  'reveal': |
    The lamp switches to fast while enable is high and keeps showing fast after you lower enable.
    Follow the four movements in order. Raising enable opens the latch while the speed switch still
    asks for slow, so the lamp has no reason to change yet. When you move the switch to fast, the
    latch is still open. The new data reaches the lamp even though enable has been high for a while.

    Lowering enable leaves the fast setting in storage. The final switch movement changes the level
    on the data wire while that stored bit is being held. A prediction of slow throughout treats the
    opening as the only instant the latch can read data. A prediction that the lamp goes dark on
    closing treats enable as a power switch for the lamp. Watch the two separate intervals on the
    trace. The lamp follows the wire throughout the open interval and keeps the last value
    throughout the closed one.
- 'type': 'grid'
  'prompt': |
    A test lamp is connected to an ideal active-high D latch. Initially $D=E=Q=0$. Each row shows
    the inputs just after one switch moves. Fill the lamp trace and find the first time it lights.
    Assume zero delay.
  'head':
  - 'Time (ns)'
  - 'D'
  - 'E'
  - 'Lamp Q'
  'rows':
  - - '3'
    - '0'
    - '1'
    - '?'
  - - '7'
    - '1'
    - '1'
    - '?'
  - - '12'
    - '1'
    - '0'
    - '?'
  'values': '01'
  'answer': '011'
  'explain': |
    At the start the lamp is dark and the latch is closed. Opening it at three nanoseconds connects
    the current data level to the output. Data is still low then, so opening produces no visible
    change at the lamp. Keep the data and enable traces alongside one another as you advance the
    time. At seven nanoseconds the data changes to one while the latch is still open. With zero
    delay in this example, the lamp receives that one at seven nanoseconds.

    One way to check the timing is to mark the first instant at which enable and data are both high.
    Before that instant the latch, which started at zero, has had no opportunity to acquire a one.
    Waiting until twelve nanoseconds would place the lamp's rise at closing. By then it has already
    been lit for five nanoseconds. Closing accounts for why it stays lit afterward.
- 'type': 'grid'
  'prompt': |
    A designer proposes replacing an active-high D latch with the AND gate on this board. Both
    outputs start low. Toggle $E$ and $D$ in the order shown. Copy the gate's lamp into the AND
    column and predict the latch output beside it. Where do the two traces first separate?
  'circuit':
    'inputs':
    - 'E'
    - 'D'
    'gates':
    - 'id': 'gate'
      'type': 'AND'
      'in':
      - 'E'
      - 'D'
    'outputs':
      'Y': 'gate'
  'head':
  - 'Row'
  - 'E'
  - 'D'
  - 'Latch Q'
  - 'AND'
  'rows':
  - - '1'
    - '0'
    - '0'
    - '?'
    - '?'
  - - '2'
    - '1'
    - '0'
    - '?'
    - '?'
  - - '3'
    - '1'
    - '1'
    - '?'
    - '?'
  - - '4'
    - '0'
    - '1'
    - '?'
    - '?'
  - - '5'
    - '0'
    - '0'
    - '?'
    - '?'
  'values': '01'
  'answer': '0000111010'
  'explain': |
    Keep one column for the latch and another for the AND gate. Row one begins with both outputs
    low. Raising enable in row two admits low data to the latch and also leaves the AND output low.
    In row three data goes high with enable high. Both circuits drive a one. Up through this row,
    every entry in the two columns agrees, which makes the proposed replacement look plausible.

    In row four the enable drops while data stays high. The latch closes on the one it just
    acquired. The low enable input forces the AND output to zero, giving the first disagreement in
    row four. Row five would also show different outputs because the latch still holds its one.
    Choosing row five waits for a data movement while closed. The behavior has already diverged at
    the act of closing, even with the data wire steady.
- 'type': 'input'
  'prompt': |
    A label printer's active-high D latch starts with data, enable, and output all low. Data rises
    at $2\,\text{ns}$ and falls at $16\,\text{ns}$, while enable is high from $5$ to $12\,\text{ns}$
    and again from $20$ to $26\,\text{ns}$. Treat changes as instantaneous and assume each input
    holds its value between the stated changes. For how many whole nanoseconds is the output high
    between $0$ and $26\,\text{ns}$?
  'answer': '15'
  'accept':
    'num': 15
  'explain': |
    The data rises first, while enable is still low. The latch holds its initial zero at that point.
    At 5 ns enable rises and opens the latch. Since data is already high, the output goes high
    immediately in this ideal timing trace. It follows the high data through the whole first open
    interval.

    At 12 ns the latch closes with a one at its input. That one is the value it holds while closed.
    The data line falls at 16 ns, but the stored output continues to read one. At 20 ns enable rises
    again. The open latch now sees the low data and the output falls. This gives a single continuous
    high interval from 5 ns to 20 ns, lasting $20-5=15$ ns. You can split it into seven nanoseconds
    following high data and eight more holding the captured one.

    An answer of seven nanoseconds counts only the first interval with enable high. A falling enable
    closes the latch on the last data value, so the output can keep a one throughout a disabled
    interval. In a printer, a latch can hold the last selected print setting steady while the shared
    data line changes to carry a different setting.
- 'type': 'grid'
  'prompt': |
    An ideal active-high latch starts at zero. Enable is high from 2 to 8 ns and from 14 to 18 ns.
    Data starts low, rises at 5, falls at 10 and rises again at 16 ns. The scope has four saved
    probe times. Fill $Q$ at each mark, including the marks when the latch is closed.
  'head':
  - 'Probe time (ns)'
  - 'Enable'
  - 'Stored Q'
  'rows':
  - - '3'
    - '1'
    - '?'
  - - '11'
    - '0'
    - '?'
  - - '15'
    - '1'
    - '?'
  - - '20'
    - '0'
    - '?'
  'values': '01'
  'answer': '0101'
  'explain': |
    At the first reading the latch has just opened and the first data rise is still ahead. That
    gives a zero at three nanoseconds. The rise at five passes through the open latch. Closing at
    eight leaves that one stored. Although data falls at ten, the latch is closed at eleven, so the
    second reading is one. When the latch opens again at fourteen, it finds data low and the output
    falls. The reading at fifteen is therefore zero.

    The data rise at sixteen reaches the output before the second closing. That closing preserves a
    one through the reading at twenty. In time order the four readings give `0101`. As a check, the
    two readings made while open match the data at the probes' own times. For the two readings made
    while closed, look back to the most recent closing. Reading the live data at eleven would
    incorrectly erase the one captured at eight.
- 'type': 'input'
  'prompt': |
    Two ideal latches read the same data wire and both start at zero. A is open from $2$ to
    $9\,\text{ns}$ and B from $7$ to $14\,\text{ns}$. Data starts low, rises at $4$, falls at $8$,
    rises at $11$, and falls at $16\,\text{ns}$. How many output transitions occur in total on A and
    B? Count a simultaneous change on both pins twice. Enter a decimal count.
  'answer': '5'
  'accept':
    'num': 5
  'explain': |
    Trace A alone first. It opens with data low, takes the rise at four, and takes the fall at
    eight. It closes on zero at nine. Its trace therefore contributes two changes. B is still closed
    at four. When it opens at seven, data is already high, so B rises on opening. It falls with the
    data at eight and rises with the data at eleven. B closes on one at fourteen and keeps that one
    when data falls at sixteen. B contributes three changes, giving five across the two pins.

    You can count by event time to check the sum. There is one output change at four, one at seven,
    two at eight and one at eleven. An answer of four can come from looking only at times when the
    common data wire moves. Opening B makes a previously stored zero give way to the one waiting on
    its data input.
- 'type': 'explain'
  'prompt': |
    Your lab partner says an enable pulse gives a D latch just one chance to read its input. Use the
    mixer to show what happens if the speed switch moves twice while enable is high and once after
    it falls. Choose your own switch sequence. Then predict the lamp when you reopen the latch.
  'rubric':
  - |
    I named an initial bit and followed both data changes while the latch was open.
  - |
    I identified the data level present when enable fell and the bit the latch held.
  - |
    I changed the switch once more while closed and predicted what the lamp would show on
    reopening.
---

If a data wire changes twice while a latch is open, which changes reach the output, and what stays there when the latch closes? Think of the enable input as permission for the stored bit to follow the wire. That permission lasts for the entire time the enable is high.

A **D latch** stores one bit supplied at its data input $D$. Its **enable** $E$ controls when the data can update the output $Q$. An active-high latch is **transparent** while $E=1$. Give a change on $D$ time to pass through and you can read the new value at $Q$. When enable goes low the latch enters **hold**. From then until the next opening, the output keeps the last data value present at closing.

Consider a mixer with a latch on its speed-selection bit. Start with the slow setting stored, $Q=0$. Read each row after the change has settled. The switches move one at a time so the data is steady as the latch closes.

| Time (ns) | Event | $D$ | $E$ | $Q$ |
| --- | --- | --- | --- | --- |
| 2 | Enable rises | 0 | 1 | 0 |
| 4 | Data rises | 1 | 1 | 1 |
| 6 | Data falls | 0 | 1 | 0 |
| 9 | Data rises | 1 | 1 | 1 |
| 12 | Enable falls | 1 | 0 | 1 |
| 15 | Data falls | 0 | 0 | 1 |

Trace the three changes between opening and closing. Each one reaches the speed selection. Closing leaves the mixer on its fast setting, which survives the later fall on the switch. A sketch that copies data only at the opening would leave the mixer on slow throughout. You can catch that mistake at the first data rise because enable is still high then.

### Remember

- On opening, the latch follows the level already on its data pin.
- Keep tracing data changes throughout the enabled interval.
- At closing, carry the last data value forward until enable next goes high.
