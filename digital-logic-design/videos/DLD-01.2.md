---
title: Encoding choices with bits
part: true
code: DLD-01.2
course: Digital Logic Design
lecture: 1
lecture_title: Logic levels and bits
idea: Two bits provide four distinct patterns that can label four choices.
youtube: ''
prev: DLD-01.1
next: DLD-01.3
tries:
- code: Question 1 of 5
  q: 'A sample carousel uses two selection wires to label four trays, with the blue wire''s bit written first. Three trays already have labels $10$, $00$, and $11$. What label must the fourth tray use so that every tray can be selected separately? Enter exactly two bits, keeping any leading zero (for example, $10$).

    '
  answer: '01'
  accept:
    text:
    - '01'
    - '0b01'
    - 0B01
  explain: 'Hold the blue wire at 0 and see what the other wire can do. It can be 0, which gives the label $00$, or it can be 1, which gives $01$. Only the first of those labels has a tray assigned to it. Now hold the blue wire at 1. The two possibilities are $10$ and $11$, and both are taken. That leaves **$01$** for the fourth tray. To select it, you drive the blue wire low and the other wire high.


    Each choice on the first wire can be paired with either choice on the second. That gives $2\times2=4$ possible labels, just enough for the four trays. Imagine what would happen if two trays shared a label. The operator would set exactly the same wire levels to request either one. The carousel could see both levels perfectly and still have no way to tell which tray the operator wanted.


    Writing $10$ would reverse the wire order and select an existing tray. The leading zero in $01$ records a real setting for the blue wire, so it belongs in the answer. On a board with two mode selection pins, a technician uses the same kind of label to set each pin to its specified level.

    '
- code: Question 2 of 5
  q: 'A cable tester writes its white probe''s bit first and its green probe''s bit second. Green reads low and white reads high. Use $0$ for low and $1$ for high. What label goes in the log? Enter exactly two binary digits.

    '
  answer: '10'
  accept:
    text:
    - '10'
    - '0b10'
    - 0B10
  explain: 'Draw two spaces for the log entry and write the probe names above them. White goes over the left space because the tester''s instructions put white first. Its probe reads high, so put a one there. Green goes over the right space. Its low level supplies a zero. Reading across the two spaces gives **$10$**.


    You can check the entry by giving the two digits to someone who has the tester''s instructions. The first digit tells that person to look for a high level on white, and the second predicts a low level on green. Both predictions match the measurements. Writing $01$ instead follows the order in which the question reports the measurements. Someone using the tester''s wire order would take that entry to mean white was low and green was high.

    '
- code: Question 3 of 5
  q: 'A sign controller reads two independent mode pins. The pair $11$ always opens a service menu. Each ordinary display mode needs its own pair, and all other pairs are available. How many ordinary modes can the sign offer? Enter a decimal count.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'List the settings the sign can see when it looks at both pins. With the first pin low, the second pin gives you $00$ and $01$. With the first pin high, it gives you $10$ and $11$. Cross out $11$ because the controller already has an instruction for that setting. You can give each of the three remaining pairs to a different display mode. The sign can offer **3** ordinary modes.


    An answer of four counts every available wire setting, including the one that opens the service menu. Suppose you tried to offer a fourth ordinary mode using that same pair. An operator requesting the mode would put both pins high, exactly what a technician does to enter service. The controller sees identical levels in those two cases, so it cannot tell which action to take.

    '
- code: Question 4 of 5
  q: 'A headset selects four sources with $00$, $01$, $10$, and $11$, one pair per source. A replacement cable exchanges the two selection wires. Across the four possible settings, how many still select the intended source? Enter a decimal count.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Follow the two levels through the replacement cable. Sending $00$ still delivers $00$ because both wires carry low. Sending $11$ still delivers $11$ because both carry high. Now send $01$. The high level arrives in the first position and the low in the second, so the headset sees $10$. Sending $10$ produces the reverse error. Only the two settings with equal levels still reach their own rows, giving **2** correct selections.


    It is easy to expect all four settings to fail because both wires have moved. Try tracing a low level from either end of a pair of low wires. The physical route changes, but the two values at the headset stay the same. This gives you a way to test the replacement cable. A test using only $00$ and $11$ could miss the exchange entirely.

    '
- code: Question 5 of 5
  q: 'A projector reads its two pins as left then right. Its modes are $00$ blank, $01$ preview, $10$ show, and $11$ grid. You move from preview to show with separate switches. The left switch reaches its new setting while the right one still has its old setting. Which mode does the projector read at that instant? Enter the one-word mode name.

    '
  answer: grid
  accept:
    text:
    - grid
  explain: 'Write the starting and finishing pairs one above the other. Preview starts with the left pin low and the right pin high. Show needs the left pin high and the right pin low. At the instant in the question, take the new left bit from the show row and the old right bit from the preview row. That leaves both pins high. The projector looks up $11$ and selects **grid**.


    You can trace the complete sequence as a check. It reads $01$ before the left switch moves, $11$ while only the left switch has moved, and $10$ after the right switch follows. Guessing “blank” would give a plausible intermediate mode for the opposite switching order. To reach $00$ from preview, the right pin would have to go low while the left pin was still low. The specified order rules that out.

    '
---

How can a recorder select any of four inputs using just two wires? A **bit** is a choice between two values, $0$ and $1$. On each selection wire you can send a low level for $0$ or a high level for $1$. Read the two wires together and their levels give an **ordered pair**, a label with one position for each wire.

Call the wires blue and white, and agree to write blue first. Hold blue low. White can be low or high, giving the pairs $00$ and $01$. Hold blue high and try the same two settings of white. You now have $10$ and $11$ as well. Each of the two choices on blue goes with each of the two choices on white, for $2\times 2=4$ different labels.

A **codebook** is the agreed list matching each label with its meaning. Here is one you can use to set the recorder.

| Blue, white | Selected input |
| --- | --- |
| $00$ | Microphone |
| $01$ | Guitar |
| $10$ | Keyboard |
| $11$ | Room monitor |

To record the guitar, find its row, hold blue low and set white high. If you send those same levels to a recorder wired for this table tomorrow, you select the guitar again. The name of the instrument comes from the table. You could use the same four patterns to label four entirely different things on a second device.

Where does counting the high wires break down? Guitar and keyboard each put exactly one wire high. Only the position of that high level tells them apart. Dropping the first zero from the guitar's label would hide which wire must be low.

### Remember

- Keep the wire order fixed when writing a label.
- Two independent bits give four distinct pairs.
- Give choices that must be distinguishable different labels.
