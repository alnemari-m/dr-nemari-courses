---
'title': 'Decoding an address'
'part': true
'code': 'DLD-08.1'
'course': 'Digital Logic Design'
'lecture': 8
'lecture_title': 'Routing and encoding'
'idea': 'An enabled active-high binary decoder raises the output line indexed by its input code.'
'youtube': ''
'prev': 'DLD-07.4'
'next': 'DLD-08.2'
'lab':
- 'type': 'guess'
  'prompt': |
    An enabled decoder lights the bell for address $10$. Leave the high address switch alone and flip the low switch so the address becomes $11$. Once the wires settle, which bells will be lit?
  'options':
  - 'Bell 2 alone'
  - 'Bells 2 and 3 together'
  - 'Bell 3 alone'
  'reveal': |
    Bell 3 will be the only one lit. At the first address the high switch contributes two and the low switch contributes zero, giving bell 2. Moving the low switch adds one to the address while the decoder stays enabled. Bell 3 now has the exact switch pattern it needs. Bell 2 loses the low level that was part of its own selection condition.

    Check by following the wire to bell 2. That wire can go high only while the decoder is enabled, the high address switch is on and the low address switch is off. Leaving both bells lit would mean that bell 2 was still responding after the last of its three conditions failed. A decoder checks a complete address for each output. Two addresses can share the same high bit and still belong to different bells.
- 'type': 'grid'
  'prompt': |
    Hold the address of an active-high two-to-four decoder at $11$. First press its active-high enable, then release it. Fill the four tray lamps for each reading. How many stay lit after the release?
  'head':
  - 'Enable'
  - 'Y3'
  - 'Y2'
  - 'Y1'
  - 'Y0'
  'rows':
  - - '1'
    - '?'
    - '?'
    - '?'
    - '?'
  - - '0'
    - '?'
    - '?'
    - '?'
    - '?'
  'values': '01'
  'answer': '10000000'
  'explain': |
    Address $11$ contributes two plus one, so with enable high the decoder selects tray 3. The table puts that tray on the left. Set the first row to $1000$. Release the enable while keeping both address inputs high. Every output needs permission from enable before it can select its tray. The second row reads $0000$, giving **zero** high tray lines after the release.

    Check the change at each kind of lamp. Tray 3 recognizes the address in both readings and loses enable in the second. The other trays each require a different address and stay dark throughout. Leaving one lamp lit in the second row assumes a decoder must always point to a tray whenever the address wires carry a number. The address wires still carry the number three, but the separate enable wire controls whether that number can reach a tray as a selection.
- 'type': 'input'
  'prompt': |
    An enabled, active-high decoder selects one of eight parts drawers numbered 0 through 7. A technician reads the address pins from lowest weight to highest and finds $A_0=1$, $A_1=1$ and $A_2=0$. Which drawer's select line goes high? Enter its decimal drawer number.
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    Put each pin reading next to its place weight. Pin $A_0$ contributes one unit because it is high. Pin $A_1$ contributes two units because it is also high. Pin $A_2$ would contribute four units if it were high, but its reading is zero. The address is therefore $1+2+0=3$. An enabled decoder with active-high outputs raises the line with that address, so drawer **3** gets the high select signal.

    You can verify the choice at the output line itself. Line 3 is the one wired to recognize address $011$ when the bits are written in the usual order $A_2A_1A_0$. It needs a low on the pin with weight four and highs on both pins with smaller weights. All three conditions hold. Every other drawer's address differs on at least one pin and its line stays low.

    Answering 6 comes from copying the technician's three readings straight across the page as $110$ and giving the first reading the four's-place weight. The pin labels tell you which weight to use even when someone visits the pins in a different order. A parts cabinet can use this decoder to send a pick signal to the lamp above one particular drawer.
- 'type': 'circuit'
  'prompt': |
    A technician captured $0100$ on an enabled decoder’s output pins, read in $Y_3Y_2Y_1Y_0$ order. Recreate that exact lamp pattern. Toggle the address switches $A_1,A_0$, with $A_1$ the high bit.
  'inputs':
  - 'A1'
  - 'A0'
  'gates':
  - 'id': 'g1'
    'type': 'NOT'
    'in':
    - 'A1'
  - 'id': 'g2'
    'type': 'NOT'
    'in':
    - 'A0'
  - 'id': 'g3'
    'type': 'AND'
    'in':
    - 'g1'
    - 'g2'
  - 'id': 'g4'
    'type': 'AND'
    'in':
    - 'g1'
    - 'A0'
  - 'id': 'g5'
    'type': 'AND'
    'in':
    - 'A1'
    - 'g2'
  - 'id': 'g6'
    'type': 'AND'
    'in':
    - 'A1'
    - 'A0'
  'outputs':
    'Y3': 'g6'
    'Y2': 'g5'
    'Y1': 'g4'
    'Y0': 'g3'
  'mode': 'target'
  'target':
    'Y3': 0
    'Y2': 1
    'Y1': 0
    'Y0': 0
  'explain': |
    Place the four output labels directly above the probe digits. The left digit belongs to $Y_3$ and is low. The next digit belongs to $Y_2$ and is high, and the last two digits are low. The decoder has therefore selected line 2. Its input address is the two-bit representation of that index. To make two, set the bit with weight two and clear the bit with weight one. In $A_1A_0$ order this gives $10$.

    Check the answer by running it through the decoder in the forward direction. Address $10$ satisfies the condition for $Y_2$, and all three other lines require a different value on at least one address pin. It recreates the probe reading. An answer of $01$ treats the second digit from the left as line 1. Counting up from zero works here if you start at the end actually labeled $Y_0$, which is the right end.
- 'type': 'grid'
  'prompt': |
    A display lights when either $Y_2$ or $Y_3$ of an active-high two-to-four decoder goes high. Enable is active high. Fill the display readings from top to bottom after the signals settle at each setting.
  'head':
  - 'Reading'
  - 'Enable'
  - 'Decimal address'
  - 'Display'
  'rows':
  - - 'First'
    - '1'
    - '2'
    - '?'
  - - 'Second'
    - '0'
    - '3'
    - '?'
  - - 'Third'
    - '1'
    - '1'
    - '?'
  - - 'Fourth'
    - '1'
    - '3'
    - '?'
  'values': '01'
  'answer': '1001'
  'explain': |
    Walk through the readings in time order. In the first reading the decoder is enabled and selects line 2, which can light the display. Write a one. In the second reading the address moves to 3, but enable is low. All four lines are low, so write a zero. In the third reading enable is back high and line 1 is selected. That line has no connection to the display, giving another zero. The final reading selects line 3 with enable high, giving a one. The four levels read $1001$.

    Check by considering the two addresses that can reach the display. Their binary forms are $10$ and $11$, so they share a high address bit in the two's place. The display needs both that bit and enable high. Only the first and fourth readings meet both conditions. The answer $1101$ would light the display on the disabled reading just because its address belongs to the right pair.
- 'type': 'input'
  'prompt': |
    A board decodes $A_2A_1A_0$ with two active-high two-to-four decoders. Both read $A_1A_0$. Within each bank addresses 0 through 3 go to consecutive lines in order, starting at line 0 in the lower bank and line 4 in the upper bank. By mistake, both active-high enables connect to $A_2$. At address $101$, which extra line goes high alongside the intended line? Enter its decimal line index.
  'answer': '1'
  'accept':
    'num': 1
  'explain': |
    Split the address according to the board wiring. The leading one reaches both enable pins, so both banks respond. The two local address inputs see $01$, which picks the second line of each bank. In the upper bank that is line $4+1=5$, the intended line for address $101$. In the lower bank it is line $0+1=1$. The extra line is therefore $1$.

    A check is to put the two active line numbers back into three-bit form. Lines 1 and 5 have labels $001$ and $101$. They have identical last two bits, so their local decoders cannot distinguish them using those bits alone. The enable wiring normally separates the banks by allowing the lower one to respond only when $A_2=0$. Answering 5 traces the upper bank correctly but reports the intended selection. The fault appears at the corresponding local position in the other bank.
- 'type': 'explain'
  'prompt': |
    An installer wants eight drawer lamps from two four-line decoders. Explain how the address and enables should work. Use address $101$ to show what the installer would see if both enables were tied to the high address bit.
  'rubric':
  - 'I used the low two address bits to locate a lamp within each bank.'
  - 'I explained which bank the high bit should enable at zero and which it should enable at one.'
  - 'I identified the intended lamp and the extra lamp at address $101$ and traced why both light with the faulty wiring.'
---

How can two address switches ring just one of four bells? Give each bell its own wire and have a circuit check which address is on the switches. If the operator is allowed to ring a bell, the wire for that address goes high. All the other bell wires stay low.

A **binary decoder** takes an input code and selects the output line whose index equals that code's unsigned value. An **active-high output** makes its selection by going to one. An **enable** controls whether the decoder can make any selection. In this example the enable $E$ is also active high, so $E=1$ lets the addressed bell ring and $E=0$ keeps every bell quiet.

Label the switches $A_1A_0$, with weights two and one, and connect the bells to $Y_0$ through $Y_3$. Try address $10$. Its value is $1\times2+0\times1=2$. If the operator holds the enable button down, line $Y_2$ rings bell 2. Read the same address again after the button is released.

| $E$ | $A_1A_0$ | $Y_3$ | $Y_2$ | $Y_1$ | $Y_0$ |
| --- | --- | --- | --- | --- | --- |
| $1$ | $10$ | $0$ | $1$ | $0$ | $0$ |
| $0$ | $10$ | $0$ | $0$ | $0$ | $0$ |

A tempting wiring error is to connect the high address bit straight to bell 2. Try changing the address from $10$ to $11$ while enable stays high. The upper address bit stays high on both settings, but the second setting belongs to bell 3. Line $Y_2$ has to test the low address bit as well as the high one and the enable. Each bell has its own combination of switch positions that completes the selection.

**Remember**

- Check the enable level before reading the address.
- Give each address pin its labeled place weight.
- An enabled active-high decoder raises exactly the indexed line.
