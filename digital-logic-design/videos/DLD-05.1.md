---
'title': 'Matching one row with a minterm'
'part': true
'code': 'DLD-05.1'
'course': 'Digital Logic Design'
'lecture': 5
'lecture_title': 'Canonical forms'
'idea': 'A minterm ANDs one literal per input and equals one on exactly its chosen row.'
'youtube': ''
'prev': 'DLD-04.4'
'next': 'DLD-05.2'
'lab':
- 'type': 'guess'
  'prompt': |
    A telescope shutter should open only on switch setting $ABC=010$. You've connected the middle switch to an AND gate. What should the other two inputs to that gate receive?
  'options':
  - |
    The two outside switches, each through an inverter.
  - |
    The two outside switches, each on a straight wire.
  - |
    Two permanent high signals, since both outside digits in the setting are zero.
  'reveal': |
    Try the desired setting first. The middle switch already sends a one. With an inverter on each outside switch, each zero also delivers a one to the gate. The AND sees three ones and opens the shutter. Now flip just the last switch. Its inverter delivers a zero, so the shutter closes even though the other two wires still pass their tests.

    Straight wires would close the shutter on the very setting you wanted. Tying the two inputs high is a subtler mistake. It opens the shutter on $010$, so a test with the correct setting alone would pass. It also opens on $110$, where the first switch is wrong. A minterm gives each switch a test that goes high on the chosen setting. Any other setting fails at least one test, which is enough to close the shutter.
- 'type': 'circuit'
  'prompt': |
    Three wires report whether each printer switch matches its service setting. Probe the hidden combiner with all three matches, then two matches, then just one. Which gate does it behave like? For three inputs, XOR means an odd number of high wires.
  'inputs':
  - 'A'
  - 'B'
  - 'C'
  'gates':
  - 'id': 'ab'
    'type': 'AND'
    'in':
    - 'A'
    - 'B'
  - 'id': 'matched'
    'type': 'AND'
    'in':
    - 'ab'
    - 'C'
  'outputs':
    'Service': 'matched'
  'mode': 'mystery'
  'probes': 3
  'options':
  - 'OR'
  - 'XOR'
  - 'AND'
  'answer': 'AND'
  'explain': |
    Try $111$, $101$ and $100$. The service light reads one, zero and zero. On the first test all three comparisons pass. On the second, the middle switch misses its setting. On the third, only the first switch matches. Both partial matches leave the service light dark. An AND gate gives exactly those readings. Its only high row among the eight possible patterns is the row with three successful comparisons.

    OR is tempting if you try just the full match. It lights there too, but it would also light on $101$ because two comparisons passed. Three-input XOR survives the first two probes. It goes high for three matches and low for two. The single match in the last probe would make XOR high again. That last reading distinguishes a count of odd parity from a test that requires every switch to match.
- 'type': 'circuit'
  'prompt': |
    Set the wildlife camera switches to light **Focus**. Its four tests form $\overline{A}B\overline{C}D$. Read your working switch word as a setting number using weights $8,4,2,1$ from $A$ through $D$.
  'inputs':
  - 'A'
  - 'B'
  - 'C'
  - 'D'
  'gates':
  - 'id': 'na'
    'type': 'NOT'
    'in':
    - 'A'
  - 'id': 'nc'
    'type': 'NOT'
    'in':
    - 'C'
  - 'id': 'left'
    'type': 'AND'
    'in':
    - 'na'
    - 'B'
  - 'id': 'right'
    'type': 'AND'
    'in':
    - 'nc'
    - 'D'
  - 'id': 'match'
    'type': 'AND'
    'in':
    - 'left'
    - 'right'
  'outputs':
    'Focus': 'match'
  'mode': 'target'
  'target':
    'Focus': 1
  'explain': |
    The four letters in the product give four requirements for lighting the lamp. Each letter, with or without a bar, is a literal. Because the product is an AND, all four literals must have value 1 on the chosen row. Start with $\overline{A}$. For that literal to have value 1, the switch $A$ itself must be 0. Next comes plain $B$, so $B$ must be 1. The bar on $C$ requires a 0 at that switch, and plain $D$ requires a 1.

    Put the switch values back into the specified order. The pattern is $0101$, with weights 8, 4, 2, and 1. The two set switches contribute $4+1=5$, so the setting number is **5**. Change any one switch on this row and its literal becomes zero. Since every input appears in the minterm, any other row must fail at least one of the four requirements.

    Setting 10 would put $1010$ on the switches. That reverses the meaning of the bars by setting the barred switches to 1 and the plain switches to 0. On that row even the first literal is already zero, so the lamp stays dark. A hardware address decoder can use a minterm in the same way to select one device for exactly one address.
- 'type': 'grid'
  'prompt': |
    Four badges pass a reader from top to bottom. It pulses only for $1010$. Set the pulse cell for each badge. A near match still has to pass every contact test.
  'head':
  - 'Badge contacts'
  - 'Pulse'
  'rows':
  - - '1011'
    - '?'
  - - '0010'
    - '?'
  - - '1010'
    - '?'
  - - '1000'
    - '?'
  'values': '01'
  'answer': '0010'
  'explain': |
    Compare each badge with the one pattern the reader accepts. The first badge has the correct first three contacts, but the last contact is one where the reader expects zero. Write a zero for that badge. The second badge starts with zero where the reader expects one, so write a second zero. The third badge matches all four positions. Write a one. The fourth badge has zero in the third position where the reader expects one, giving a final zero.

    The result is **$0010$**. To check the order, number the badges from the front of the line. Only badge three matches, so only position three from the left can contain a one. Writing $1010$ would copy the accepted badge itself. A digit in the requested answer records the outcome of an entire comparison, so four badges supply four output digits.
- 'type': 'input'
  'prompt': |
    A test panel selects $KLMN=1010$ with $K\overline{L}M\overline{N}$. A repair connects plain $L$ in place of $\overline{L}$. Across all sixteen settings, on how many rows do the original and repaired outputs disagree?
  'answer': '2'
  'accept':
    'num': 2
  'explain': |
    Start with the three wires the repair leaves in place. Both versions need $K=1$, $M=1$ and $N=0$. If any of those conditions fails, both versions give zero and the row cannot contribute to the count. With those three conditions satisfied, there are just two settings to examine because $L$ can take either value.

    At $1010$ the original gate sees four high inputs. The repaired gate sees a zero from plain $L$, so the panel loses its intended selection. At $1110$ the repaired gate sees four ones and selects a setting that the original gate rejects. That makes **2** disagreements. Counting one is tempting because the repair changes only one wire. Follow the high row of each minterm separately and you see both consequences of that wire change. One row loses a high output and a different row gains one.
- 'type': 'input'
  'prompt': |
    A sound booth unlocks only for $ABCDE=01001$. The AND inputs that test $C$ and $D$ are now held high regardless of the switches. How many **additional** switch settings open the booth?
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    The first, second and fifth tests still operate, so an accepted word must start with $01$ and end with $1$. Holding the other two gate inputs high makes their tests pass for either position of their switches. List the middle pair $CD$ as $00$, $01$, $10$ and $11$. Inserting those pairs gives four accepted words, $01001$, $01011$, $01101$ and $01111$.

    The first word already opens the booth under the original rule. Removing it from the list leaves **3** additional settings. You can check this by starting at the intended setting and asking how it can go wrong while still passing. A change at $C$ alone passes, a change at $D$ alone passes, and changing both together also passes. An answer of two counts only the single-switch changes. There is no working test left that could catch the combined change.
- 'type': 'explain'
  'prompt': |
    A technician says, “To select $ABC=001$, just wire the last switch to the lamp.” Explain how you would wire the selector and show the technician a setting that exposes the shortcut.
  'rubric':
  - |
    I said which two switch signals to invert and which to connect directly.
  - |
    I traced the three literal values through the AND on $001$.
  - |
    I gave a different setting that lights the shortcut and identified the test that rejects it in my circuit.
---

How can a circuit recognize one switch setting even when the next setting differs by just one switch? Give each switch its own test. Make each test produce a one when that switch has the requested value, and feed the test results to an AND gate. The gate goes high when every switch matches.

A **literal** is an input variable or its inverse. A **minterm** is an AND of literals that uses each input exactly once and selects one truth-table row. A bar over a variable means that you invert its value. Writing the literals next to each other means that you AND them.

Suppose a telescope opens its calibration shutter only on setting $010$, with switches in the order $A,B,C$. Start at the left. You want a one at the first AND input when $A=0$, so connect $\overline{A}$. You want a one at the second input when $B=1$, so connect $B$ directly. The last switch needs to be zero, so connect $\overline{C}$. At $010$ the three wires entering the gate carry $111$, and the product $\overline{A}B\overline{C}$ gives one. At $011$ the first two wires still carry ones, but the last carries zero. The shutter stays closed.

**Where it breaks.** It is tempting to skip the switches shown as zeros and connect only $B$. Try $110$. The second switch is on, so that circuit opens the shutter even though the first switch is wrong. A zero on the chosen row gives you a test to make, just as a one does.

**Remember**

- Fix the input order before reading the chosen row.
- Use a plain literal for a one and an inverted literal for a zero.
- Flip any single input on the matching row and the minterm goes low.
