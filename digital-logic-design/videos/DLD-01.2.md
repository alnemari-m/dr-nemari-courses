---
'title': 'Encoding choices with bits'
'part': true
'code': 'DLD-01.2'
'course': 'Digital Logic Design'
'lecture': 1
'lecture_title': 'Logic levels and bits'
'idea': 'Two bits provide four distinct patterns that can label four choices.'
'youtube': ''
'prev': 'DLD-01.1'
'next': 'DLD-01.3'
'lab':
- 'type': 'guess'
  'prompt': |
    A recorder reads a blue switch and a white switch to select an input. With just those two switches, how many inputs could you give distinct settings if the recorder can tell which switch is up?
  'options':
  - |
    Two inputs
  - |
    Three inputs
  - |
    Four inputs
  'reveal': |
    You can label **four inputs**. Hold blue down while you try both positions of white. You have just made two settings, both with blue down. Now hold blue up and try both positions of white again. These are two new settings because the recorder can see that blue has moved. Written with blue first, the four settings are $00$, $01$, $10$, and $11$, where one means up.

    Three seems reasonable if you count raised switches. You can have zero, one, or two switches up. Try asking a friend to recreate a setting from the instruction “one switch up.” They still need to know which switch. That missing detail is exactly what lets the recorder distinguish guitar from keyboard, for example. It can assign one instrument to $01$ and the other to $10$, even though both settings have a single raised switch.
- 'type': 'bits'
  'prompt': |
    Set the two toggles to log a cable test. Green reads low and white reads high. The tester's log takes **white first, green second**. Use $1$ for high and $0$ for low.
  'width': 2
  'answer': '10'
  'show': 'none'
  'explain': |
    Draw two spaces for the log entry and write the probe names above them. White goes over the left space because the tester's instructions put white first. Its probe reads high, so put a one there. Green goes over the right space. Its low level supplies a zero. Reading across the two spaces gives **$10$**.

    You can check the entry by giving the two digits to someone who has the tester's instructions. The first digit tells that person to look for a high level on white, and the second predicts a low level on green. Both predictions match the measurements. Writing $01$ instead follows the order in which the question reports the measurements. Someone using the tester's wire order would take that entry to mean white was low and green was high.
- 'type': 'bits'
  'prompt': |
    Give the fourth carousel tray its own setting. The blue wire is the left toggle. The other trays already use $10$, $00$, and $11$. Set the two wires so that only the new tray gets called.
  'width': 2
  'answer': '01'
  'show': 'none'
  'explain': |
    Hold the blue wire at 0 and see what the other wire can do. It can be 0, which gives the label $00$, or it can be 1, which gives $01$. Only the first of those labels has a tray assigned to it. Now hold the blue wire at 1. The two possibilities are $10$ and $11$, and both are taken. That leaves **$01$** for the fourth tray. To select it, you drive the blue wire low and the other wire high.

    Each choice on the first wire can be paired with either choice on the second. That gives $2\times2=4$ possible labels, just enough for the four trays. Imagine what would happen if two trays shared a label. The operator would set exactly the same wire levels to request either one. The carousel could see both levels perfectly and still have no way to tell which tray the operator wanted.

    Writing $10$ would reverse the wire order and select an existing tray. The leading zero in $01$ records a real setting for the blue wire, so it belongs in the answer. On a board with two mode selection pins, a technician uses the same kind of label to set each pin to its specified level.
- 'type': 'input'
  'prompt': |
    A sign controller reads two independent mode pins. The pair $11$ always opens a service menu. Each ordinary display mode needs its own pair, and all other pairs are available. How many ordinary modes can the sign offer? Enter a decimal count.
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    List the settings the sign can see when it looks at both pins. With the first pin low, the second pin gives you $00$ and $01$. With the first pin high, it gives you $10$ and $11$. Cross out $11$ because the controller already has an instruction for that setting. You can give each of the three remaining pairs to a different display mode. The sign can offer **3** ordinary modes.

    An answer of four counts every available wire setting, including the one that opens the service menu. Suppose you tried to offer a fourth ordinary mode using that same pair. An operator requesting the mode would put both pins high, exactly what a technician does to enter service. The controller sees identical levels in those two cases, so it cannot tell which action to take.
- 'type': 'choice'
  'prompt': |
    A projector uses $00$ for blank, $01$ for preview, $10$ for show, and $11$ for grid. Start at preview. On the way to show, the **left** switch moves first. Which mode would you see in a snapshot taken before the right switch moves?
  'options':
  - |
    blank
  - |
    show
  - |
    grid
  - |
    preview
  'correct': 2
  'explain': |
    Write the starting and finishing pairs one above the other. Preview starts with the left pin low and the right pin high. Show needs the left pin high and the right pin low. At the instant in the question, take the new left bit from the show row and the old right bit from the preview row. That leaves both pins high. The projector looks up $11$ and selects **grid**.

    You can trace the complete sequence as a check. It reads $01$ before the left switch moves, $11$ while only the left switch has moved, and $10$ after the right switch follows. Guessing “blank” would give a plausible intermediate mode for the opposite switching order. To reach $00$ from preview, the right pin would have to go low while the left pin was still low. The specified order rules that out.
- 'type': 'grid'
  'prompt': |
    A headset gives each two-bit source setting its own input. A replacement cable crosses the two wires. For each setting sent, fill both bits that arrive. In the last column mark $1$ if the intended source still plays and $0$ if it changes. How many settings survive the swap?
  'head':
  - 'Setting sent'
  - 'Left arrives'
  - 'Right arrives'
  - 'Intended source?'
  'rows':
  - - '00'
    - '?'
    - '?'
    - '?'
  - - '01'
    - '?'
    - '?'
    - '?'
  - - '10'
    - '?'
    - '?'
    - '?'
  - - '11'
    - '?'
    - '?'
    - '?'
  'values': '01'
  'answer': '001100010111'
  'explain': |
    Follow the two levels through the replacement cable. Sending $00$ still delivers $00$ because both wires carry low. Sending $11$ still delivers $11$ because both carry high. Now send $01$. The high level arrives in the first position and the low in the second, so the headset sees $10$. Sending $10$ produces the reverse error. Only the two settings with equal levels still reach their own rows, giving **2** correct selections.

    It is easy to expect all four settings to fail because both wires have moved. Try tracing a low level from either end of a pair of low wires. The physical route changes, but the two values at the headset stay the same. This gives you a way to test the replacement cable. A test using only $00$ and $11$ could miss the exchange entirely.
- 'type': 'explain'
  'prompt': |
    A friend claims a two-wire selector only needs to count how many wires are high. Use a recorder with four input sockets to teach them how to select a socket. Give them a test that would catch a cable with the wires crossed.
  'rubric':
  - |
    I fixed a wire order and gave all four settings different socket labels.
  - |
    I used the two one-high settings to show why counting high wires loses information.
  - |
    I traced one setting through a crossed cable and named the socket it would select instead.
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
