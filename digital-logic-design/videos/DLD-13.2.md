---
title: Following data through a latch
part: true
code: DLD-13.2
course: Digital Logic Design
lecture: 13
lecture_title: Storing a bit
idea: An active-high D latch follows its data input while enabled and holds the last value when the enable falls.
youtube: ''
prev: DLD-13.1
next: DLD-13.3
tries:
- code: Question 1 of 5
  q: 'A label printer''s active-high D latch starts with data, enable, and output all low. Data rises at $2\,\text{ns}$ and falls at $16\,\text{ns}$, while enable is high from $5$ to $12\,\text{ns}$ and again from $20$ to $26\,\text{ns}$. Treat changes as instantaneous and assume each input holds its value between the stated changes. For how many whole nanoseconds is the output high between $0$ and $26\,\text{ns}$?

    '
  answer: '15'
  accept:
    num: 15
  explain: 'The data rises first, while enable is still low. The latch holds its initial zero at that point. At 5 ns enable rises and opens the latch. Since data is already high, the output goes high immediately in this ideal timing trace. It follows the high data through the whole first open interval.


    At 12 ns the latch closes with a one at its input. That one is the value it holds while closed. The data line falls at 16 ns, but the stored output continues to read one. At 20 ns enable rises again. The open latch now sees the low data and the output falls. This gives a single continuous high interval from 5 ns to 20 ns, lasting $20-5=15$ ns. You can split it into seven nanoseconds following high data and eight more holding the captured one.


    An answer of seven nanoseconds counts only the first interval with enable high. A falling enable closes the latch on the last data value, so the output can keep a one throughout a disabled interval. In a printer, a latch can hold the last selected print setting steady while the shared data line changes to carry a different setting.

    '
- code: Question 2 of 5
  q: 'A test lamp reads the output of an ideal active-high D latch. Initially $D=E=Q=0$. Enable rises at $3\,\text{ns}$ and falls at $12\,\text{ns}$. Data rises at $7\,\text{ns}$ and stays high through closing. At what time does the lamp first go high? Assume zero delay and enter the time in whole nanoseconds.

    '
  answer: '7'
  accept:
    num: 7
  explain: 'At the start the lamp is dark and the latch is closed. Opening it at three nanoseconds connects the current data level to the output. Data is still low then, so opening produces no visible change at the lamp. Keep the data and enable traces alongside one another as you advance the time. At seven nanoseconds the data changes to one while the latch is still open. With zero delay in this example, the lamp receives that one at seven nanoseconds.


    One way to check the timing is to mark the first instant at which enable and data are both high. Before that instant the latch, which started at zero, has had no opportunity to acquire a one. Waiting until twelve nanoseconds would place the lamp''s rise at closing. By then it has already been lit for five nanoseconds. Closing accounts for why it stays lit afterward.

    '
- code: Question 3 of 5
  q: 'An ideal active-high D latch starts at zero. Enable is high from $2$ to $8\,\text{ns}$ and from $14$ to $18\,\text{ns}$. Data starts low, rises at $5$, falls at $10$ and rises again at $16\,\text{ns}$. What does $Q$ read at $3,11,15,20\,\text{ns}$, in that order? Enter exactly four bits.

    '
  answer: '0101'
  accept:
    text:
    - '0101'
    - '0b0101'
    - 0B0101
  explain: 'At the first reading the latch has just opened and the first data rise is still ahead. That gives a zero at three nanoseconds. The rise at five passes through the open latch. Closing at eight leaves that one stored. Although data falls at ten, the latch is closed at eleven, so the second reading is one. When the latch opens again at fourteen, it finds data low and the output falls. The reading at fifteen is therefore zero.


    The data rise at sixteen reaches the output before the second closing. That closing preserves a one through the reading at twenty. In time order the four readings give `0101`. As a check, the two readings made while open match the data at the probes'' own times. For the two readings made while closed, look back to the most recent closing. Reading the live data at eleven would incorrectly erase the one captured at eight.

    '
- code: Question 4 of 5
  q: 'A designer replaces an active-high D latch with an AND gate driven by $E$ and $D$. Both outputs start low. The settled $(E,D)$ readings in rows 1 through 5 are $(0,0),(1,0),(1,1),(0,1),(0,0)$, in order. In which row do the two outputs first disagree? Enter the decimal row number.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Keep one column for the latch and another for the AND gate. Row one begins with both outputs low. Raising enable in row two admits low data to the latch and also leaves the AND output low. In row three data goes high with enable high. Both circuits drive a one. Up through this row, every entry in the two columns agrees, which makes the proposed replacement look plausible.


    In row four the enable drops while data stays high. The latch closes on the one it just acquired. The low enable input forces the AND output to zero, giving the first disagreement in row four. Row five would also show different outputs because the latch still holds its one. Choosing row five waits for a data movement while closed. The behavior has already diverged at the act of closing, even with the data wire steady.

    '
- code: Question 5 of 5
  q: 'Two ideal latches read the same data wire and both start at zero. A is open from $2$ to $9\,\text{ns}$ and B from $7$ to $14\,\text{ns}$. Data starts low, rises at $4$, falls at $8$, rises at $11$, and falls at $16\,\text{ns}$. How many output transitions occur in total on A and B? Count a simultaneous change on both pins twice. Enter a decimal count.

    '
  answer: '5'
  accept:
    num: 5
  explain: 'Trace A alone first. It opens with data low, takes the rise at four, and takes the fall at eight. It closes on zero at nine. Its trace therefore contributes two changes. B is still closed at four. When it opens at seven, data is already high, so B rises on opening. It falls with the data at eight and rises with the data at eleven. B closes on one at fourteen and keeps that one when data falls at sixteen. B contributes three changes, giving five across the two pins.


    You can count by event time to check the sum. There is one output change at four, one at seven, two at eight and one at eleven. An answer of four can come from looking only at times when the common data wire moves. Opening B makes a previously stored zero give way to the one waiting on its data input.

    '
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
