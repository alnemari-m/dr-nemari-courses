---
title: Matching one row with a minterm
part: true
code: DLD-05.1
course: Digital Logic Design
lecture: 5
lecture_title: Canonical forms
idea: A minterm ANDs one literal per input and equals one on exactly its chosen row.
youtube: ''
prev: DLD-04.4
next: DLD-05.2
tries:
- code: Question 1 of 5
  q: 'A wildlife camera has four test switches, read as $A,B,C,D$ with $A$ the most significant bit. Its focus lamp follows the single minterm $\overline{A}B\overline{C}D$. What is the decimal number of the only switch setting that lights the lamp? Enter an exact decimal integer.

    '
  answer: '5'
  accept:
    num: 5
  explain: 'The four letters in the product give four requirements for lighting the lamp. Each letter, with or without a bar, is a literal. Because the product is an AND, all four literals must have value 1 on the chosen row. Start with $\overline{A}$. For that literal to have value 1, the switch $A$ itself must be 0. Next comes plain $B$, so $B$ must be 1. The bar on $C$ requires a 0 at that switch, and plain $D$ requires a 1.


    Put the switch values back into the specified order. The pattern is $0101$, with weights 8, 4, 2, and 1. The two set switches contribute $4+1=5$, so the setting number is **5**. Change any one switch on this row and its literal becomes zero. Since every input appears in the minterm, any other row must fail at least one of the four requirements.


    The answer 10 corresponds to $1010$. That reverses the meaning of the bars by setting the barred switches to 1 and the plain switches to 0. On that row even the first literal is already zero, so the lamp stays dark. A hardware address decoder can use a minterm in the same way to select one device for exactly one address.

    '
- code: Question 2 of 5
  q: 'A label printer has three test wires. Each is high exactly when its own switch matches the service setting. Which single three-input gate should combine the wires so the service light comes on only for a complete match? Enter the gate name.

    '
  answer: AND
  accept:
    text:
    - AND
    - AND gate
  explain: 'Follow the test wires from the switches toward the service light. With all switches in the requested positions, each test produces a one. The combining gate must give one on three high inputs. Now move just the middle switch. Its test wire goes low while the other two stay high. That one failed test has to turn the light off. The same argument applies whichever switch you move.


    An **AND** gate has exactly that behavior. You can also count its high rows. Of the eight possible patterns on three test wires, only $111$ makes AND high, so only the complete match can select service mode. An OR gate looks plausible if you try only the correct setting, since it also lights up on $111$. On $101$ it keeps the light on even though the middle switch fails its test.

    '
- code: Question 3 of 5
  q: 'A badge reader pulses when the four contacts match $1010$, in the order printed on the badge. Four badges pass the reader in this order, $1011$, $0010$, $1010$, $1000$. What outputs does the reader produce? Enter exactly four binary digits, one per badge in time order, with the first on the left (for example, $1001$).

    '
  answer: '0010'
  accept:
    text:
    - '0010'
    - '0b0010'
    - 0B0010
  explain: 'Compare each badge with the one pattern the reader accepts. The first badge has the correct first three contacts, but the last contact is one where the reader expects zero. Write a zero for that badge. The second badge starts with zero where the reader expects one, so write a second zero. The third badge matches all four positions. Write a one. The fourth badge has zero in the third position where the reader expects one, giving a final zero.


    The result is **$0010$**. To check the order, number the badges from the front of the line. Only badge three matches, so only position three from the left can contain a one. Writing $1010$ would copy the accepted badge itself. A digit in the requested answer records the outcome of an entire comparison, so four badges supply four output digits.

    '
- code: Question 4 of 5
  q: 'A test panel should select setting $KLMN=1010$ using $K\overline{L}M\overline{N}$. During a repair, the wire for $\overline{L}$ is replaced by plain $L$. Across all sixteen settings, on how many rows does the repaired output disagree with the intended output? Enter the exact decimal row count.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Start with the three wires the repair leaves in place. Both versions need $K=1$, $M=1$ and $N=0$. If any of those conditions fails, both versions give zero and the row cannot contribute to the count. With those three conditions satisfied, there are just two settings to examine because $L$ can take either value.


    At $1010$ the original gate sees four high inputs. The repaired gate sees a zero from plain $L$, so the panel loses its intended selection. At $1110$ the repaired gate sees four ones and selects a setting that the original gate rejects. That makes **2** disagreements. Counting one is tempting because the repair changes only one wire. Follow the high row of each minterm separately and you see both consequences of that wire change. One row loses a high output and a different row gains one.

    '
- code: Question 5 of 5
  q: 'A sound booth should unlock only for five switch bits $ABCDE=01001$. During a test, the two AND inputs that check $C$ and $D$ are both held high, regardless of the switch positions. How many additional switch settings can unlock the booth? Enter the exact decimal count, excluding the intended setting.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'The first, second and fifth tests still operate, so an accepted word must start with $01$ and end with $1$. Holding the other two gate inputs high makes their tests pass for either position of their switches. List the middle pair $CD$ as $00$, $01$, $10$ and $11$. Inserting those pairs gives four accepted words, $01001$, $01011$, $01101$ and $01111$.


    The first word already opens the booth under the original rule. Removing it from the list leaves **3** additional settings. You can check this by starting at the intended setting and asking how it can go wrong while still passing. A change at $C$ alone passes, a change at $D$ alone passes, and changing both together also passes. An answer of two counts only the single-switch changes. There is no working test left that could catch the combined change.

    '
---

How can a circuit recognize one switch setting even when the next setting differs by just one switch? Give each switch its own test. Make each test produce a one when that switch has the requested value, and feed the test results to an AND gate. The gate goes high when every switch matches.

A **literal** is an input variable or its inverse. A **minterm** is an AND of literals that uses each input exactly once and selects one truth-table row. A bar over a variable means that you invert its value. Writing the literals next to each other means that you AND them.

Suppose a telescope opens its calibration shutter only on setting $010$, with switches in the order $A,B,C$. Start at the left. You want a one at the first AND input when $A=0$, so connect $\overline{A}$. You want a one at the second input when $B=1$, so connect $B$ directly. The last switch needs to be zero, so connect $\overline{C}$. At $010$ the three wires entering the gate carry $111$, and the product $\overline{A}B\overline{C}$ gives one. At $011$ the first two wires still carry ones, but the last carries zero. The shutter stays closed.

**Where it breaks.** It is tempting to skip the switches shown as zeros and connect only $B$. Try $110$. The second switch is on, so that circuit opens the shutter even though the first switch is wrong. A zero on the chosen row gives you a test to make, just as a one does.

**Remember**

- Fix the input order before reading the chosen row.
- Use a plain literal for a one and an inverted literal for a zero.
- Flip any single input on the matching row and the minterm goes low.
