---
title: Decoding an address
part: true
code: DLD-08.1
course: Digital Logic Design
lecture: 8
lecture_title: Routing and encoding
idea: An enabled active-high binary decoder raises the output line indexed by its input code.
youtube: ''
prev: DLD-07.4
next: DLD-08.2
tries:
- code: Question 1 of 5
  q: 'An enabled, active-high decoder selects one of eight parts drawers numbered 0 through 7. A technician reads the address pins from lowest weight to highest and finds $A_0=1$, $A_1=1$ and $A_2=0$. Which drawer''s select line goes high? Enter its decimal drawer number.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Put each pin reading next to its place weight. Pin $A_0$ contributes one unit because it is high. Pin $A_1$ contributes two units because it is also high. Pin $A_2$ would contribute four units if it were high, but its reading is zero. The address is therefore $1+2+0=3$. An enabled decoder with active-high outputs raises the line with that address, so drawer **3** gets the high select signal.


    You can verify the choice at the output line itself. Line 3 is the one wired to recognize address $011$ when the bits are written in the usual order $A_2A_1A_0$. It needs a low on the pin with weight four and highs on both pins with smaller weights. All three conditions hold. Every other drawer''s address differs on at least one pin and its line stays low.


    Answering 6 comes from copying the technician''s three readings straight across the page as $110$ and giving the first reading the four''s-place weight. The pin labels tell you which weight to use even when someone visits the pins in a different order. A parts cabinet can use this decoder to send a pick signal to the lamp above one particular drawer.

    '
- code: Question 2 of 5
  q: 'An active-high two-to-four decoder drives four tray lights. Its address is $11$, and its active-high enable is held at zero. How many tray lines are high? Enter a decimal count of lines.

    '
  answer: '0'
  accept:
    num: 0
  explain: 'Start with the enable wire. A zero there disables all four output lines. Address $11$ identifies tray 3 when the decoder is allowed to select a tray. With enable low, the line for tray 3 stays low along with the lines for trays 0, 1 and 2. Counting the high outputs gives $0$.


    You can check the result by writing the conditions at the tray 3 lamp in words. It needs the upper address bit high, the lower address bit high and enable high, all at once. The first two conditions hold and the last one fails. Every other lamp also needs enable high, so none of them can light. An answer of 1 comes from applying the familiar rule that a decoder selects one line per address while skipping the enable condition that makes that rule apply.

    '
- code: Question 3 of 5
  q: 'A working, enabled two-to-four decoder has active-high outputs. A probe attached in $Y_3Y_2Y_1Y_0$ order reads $0100$. What address is on $A_1A_0$, with $A_1$ the high bit? Enter exactly two bits, high bit first.

    '
  answer: '10'
  accept:
    text:
    - '10'
    - '0b10'
    - 0B10
  explain: 'Place the four output labels directly above the probe digits. The left digit belongs to $Y_3$ and is low. The next digit belongs to $Y_2$ and is high, and the last two digits are low. The decoder has therefore selected line 2. Its input address is the two-bit representation of that index. To make two, set the bit with weight two and clear the bit with weight one. In $A_1A_0$ order this gives $10$.


    Check the answer by running it through the decoder in the forward direction. Address $10$ satisfies the condition for $Y_2$, and all three other lines require a different value on at least one address pin. It recreates the probe reading. An answer of $01$ treats the second digit from the left as line 1. Counting up from zero works here if you start at the end actually labeled $Y_0$, which is the right end.

    '
- code: Question 4 of 5
  q: 'A display lights if either $Y_2$ or $Y_3$ of an active-high two-to-four decoder goes high. Four settled readings of (active-high enable, decimal address) are $(1,2)$, $(0,3)$, $(1,1)$ and $(1,3)$. What are the four display levels? Enter exactly four bits, earliest reading on the left.

    '
  answer: '1001'
  accept:
    text:
    - '1001'
    - '0b1001'
    - 0B1001
  explain: 'Walk through the readings in time order. In the first reading the decoder is enabled and selects line 2, which can light the display. Write a one. In the second reading the address moves to 3, but enable is low. All four lines are low, so write a zero. In the third reading enable is back high and line 1 is selected. That line has no connection to the display, giving another zero. The final reading selects line 3 with enable high, giving a one. The four levels read $1001$.


    Check by considering the two addresses that can reach the display. Their binary forms are $10$ and $11$, so they share a high address bit in the two''s place. The display needs both that bit and enable high. Only the first and fourth readings meet both conditions. The answer $1101$ would light the display on the disabled reading just because its address belongs to the right pair.

    '
- code: Question 5 of 5
  q: 'A board decodes $A_2A_1A_0$ with two active-high two-to-four decoders. Both read $A_1A_0$. Within each bank addresses 0 through 3 go to consecutive lines in order, starting at line 0 in the lower bank and line 4 in the upper bank. By mistake, both active-high enables connect to $A_2$. At address $101$, which extra line goes high alongside the intended line? Enter its decimal line index.

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Split the address according to the board wiring. The leading one reaches both enable pins, so both banks respond. The two local address inputs see $01$, which picks the second line of each bank. In the upper bank that is line $4+1=5$, the intended line for address $101$. In the lower bank it is line $0+1=1$. The extra line is therefore $1$.


    A check is to put the two active line numbers back into three-bit form. Lines 1 and 5 have labels $001$ and $101$. They have identical last two bits, so their local decoders cannot distinguish them using those bits alone. The enable wiring normally separates the banks by allowing the lower one to respond only when $A_2=0$. Answering 5 traces the upper bank correctly but reports the intended selection. The fault appears at the corresponding local position in the other bank.

    '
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
