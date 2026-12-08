---
title: Implementing Shannon expansion
part: true
code: DLD-07.2
course: Digital Logic Design
lecture: 7
lecture_title: Building with multiplexers
idea: A two-input multiplexer implements Shannon expansion when its select input chooses between the function’s zero and one cofactors.
youtube: ''
prev: DLD-07.1
next: DLD-07.3
tries:
- code: Question 1 of 5
  q: 'A loading-bay chime rings in normal mode ($S=0$) if either call button is down, and in quiet mode ($S=1$) only if both are down. With the left button down and the right button up, what levels must reach the data pins of a two-input multiplexer that uses $S$ to select the chime rule? Enter exactly 2 bits in $I_0I_1$ order, for example $00$.

    '
  answer: '10'
  accept:
    text:
    - '10'
    - '0b10'
    - 0B10
  explain: 'Keep the buttons just as they are while you work out what each mode promises. A pressed left button is enough to ring the chime in normal mode. If you put the selector at zero now, the output should be one. Since the multiplexer connects $I_0$ to its output at that setting, the normal-mode circuit must deliver a one to $I_0$.


    Next imagine moving only the selector to one. The right button is still up, so the requirement for both buttons to be down fails. The chime should be silent in quiet mode. That places a zero on $I_1$. Reading the pins in the requested order gives **10**. The two digits describe levels present on two separate data pins for the same pair of button positions.


    This is how a multiplexer implements Shannon expansion. One data pin carries the answer the whole circuit would give with its select variable fixed at zero. The other carries the answer with that variable fixed at one. The select wire chooses which answer reaches the output. Entering 01 reverses the pin order and would silence the normal chime with the left button pressed. A physical chime controller can wire the buttons to an OR gate and an AND gate and select between their outputs with a mode switch.

    '
- code: Question 2 of 5
  q: 'A beacon must shine steadily when $S=0$ and follow a pushbutton $T$ when $S=1$. A mux selected by $S$ passes $I_0$ at zero and $I_1$ at one. Which data pin should be tied to a constant high level? Enter the decimal pin index, 0 or 1.

    '
  answer: '0'
  accept:
    num: 0
  explain: 'Hold the mode switch at zero and try both button positions. A released button must leave the beacon shining, and a pressed button must also leave it shining. The whole output column for this setting is one. A wire tied high supplies exactly that column. With the mode switch at zero, the path through the mux starts at $I_0$, so the constant belongs on pin $0$.


    Trace the other mode as a check. At $S=1$, the output needs to change when the button changes. Connecting $T$ to $I_1$ lets the button control the beacon in that mode. A tempting answer is 1 because the value on the constant wire is one. The subscript tells you which select setting opens a path from a pin. The voltage level you put on that pin can be either zero or one.

    '
- code: Question 3 of 5
  q: 'A label printer makes a mark on decimal rows 1, 3, 5 and 6 of $PQS$ ($P$ high), and leaves every other row blank. Its mux uses $S$ as select. Which two-input gate, driven by $P$ and $Q$, should feed $I_1$? Enter one gate name from AND, OR, XOR or NAND.

    '
  answer: NAND
  accept:
    text:
    - NAND
    - nand
  explain: 'For $I_1$, put a one in the last position of $PQS$. Let the first two bits run through $00$, $01$, $10$ and $11$. The resulting printer addresses are $001$, $011$, $101$ and $111$, or 1, 3, 5 and 7. The first three are marked and the last is blank. The gate at this pin must therefore output one until both of its inputs are one. That is the truth table of NAND.


    To check the choice, imagine connecting an AND gate and inverting its output. Only address 7 has $P$ and $Q$ high together among the four addresses under consideration. Inversion makes that address blank and makes the other three print. OR looks plausible if you notice that both mixed pairs print. Try the pair $00$ before choosing it. That pair selects address 1 with $S=1$, and the printer needs a mark there too.

    '
- code: Question 4 of 5
  q: 'A display mux has $I_0=K$ and $I_1=K+M$, where $+$ means OR. The operator requests $S=0$, but a broken select wire holds the mux at $S=1$. Which single $KM$ test row exposes the fault at the output? Treat $K$ as the high bit and enter the decimal row number from 0 to 3.

    '
  answer: '1'
  accept:
    num: 1
  explain: 'In the requested mode the display should copy $K$. The fault sends it the OR of $K$ and $M$ instead. Start with $K=1$. Both data pins already carry a one, whatever you do to $M$, so neither row with a leading one reveals which pin the display is reading. With $K=0$, the intended pin stays low. You can make the other pin high by setting $M=1$. The two readings now differ, which exposes the stuck select wire.


    Read $KM=01$ as decimal row $1$. You can verify uniqueness by writing the two data columns in row order. They read $0011$ and $0111$, with just the second entry different. Row 3 is an easy wrong choice because it puts a high level on every available data input to the OR gate. That also puts a high on the direct $K$ wire, so a working display and a faulty display would look identical.

    '
- code: Question 5 of 5
  q: 'A mux selected by $S$ implements a function high on rows 0, 1, 2 and 7 of $SPQ$ ($S$ high), low elsewhere. Build its two data signals from $P,Q$ using two-input AND gates and one-input NOT gates. A gate output can feed several pins. What is the minimum number of gates outside the mux? Enter a decimal gate count.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Split the table between rows 3 and 4, where the select bit changes. In the upper-numbered half, only row 7 is high. The remaining bits there are $PQ=11$, so $I_1$ needs the AND of $P$ and $Q$. In the lower half the high rows are 0, 1 and 2. These cover exactly the other three settings of $PQ$. The signal for $I_0$ is the inverse of the signal for $I_1$.


    Place one AND gate, send its output directly to $I_1$, and branch that same output to a NOT gate feeding $I_0$. This uses $2$ gates. To see why one gate cannot do it, consider the signals already available. Neither raw input has either required truth column, and the two required columns differ from one another. A single extra gate supplies only one new column. Counting three gates builds the AND a second time on the inverted branch, even though its value is already available on a wire.

    '
---

How can one switch choose between two rules for the same output? Picture a test lamp that should follow a contact during inspection and stay dark during normal operation. You can work out what the lamp should do in each mode, wire up both answers, and let the mode switch choose which answer reaches the lamp.

A **two-input multiplexer**, or mux, passes one of two data signals to a single output. Its **select input** $S$ picks data pin $I_0$ at zero and data pin $I_1$ at one. **Shannon expansion** splits a function into its two cofactors on one variable and uses that variable to select the appropriate cofactor. In gate notation this reads $F=\overline{S}I_0+SI_1$. At either setting of $S$, one product drops out and the other passes its data value.

Take the test lamp with contact $T$. Let $S=0$ mean inspection. Fix $S=0$ first and ask what would work for *every* contact setting. The answer is $T$, so connect the contact wire to $I_0$. Fix $S=1$ next. The lamp must stay dark throughout normal operation, so connect logic zero to $I_1$.

| $T$ | $I_0$ | $I_1$ | Lamp at $S=0$ | Lamp at $S=1$ |
| --- | --- | --- | --- | --- |
| $0$ | $0$ | $0$ | $0$ | $0$ |
| $1$ | $1$ | $0$ | $1$ | $0$ |

A pin swap slips past a test with the contact open because both pins carry zero. Close the contact and try inspection mode. A correctly wired mux passes the high contact level, while the swapped mux passes the constant zero. Choose a test where the two cofactors disagree to tell the connections apart.

**Remember**

- Fix the select variable twice to find the two data signals.
- Connect the zero cofactor to $I_0$ and the one cofactor to $I_1$.
- Read the output from the pin selected at the current setting.
