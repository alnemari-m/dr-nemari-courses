---
'title': 'Implementing Shannon expansion'
'part': true
'code': 'DLD-07.2'
'course': 'Digital Logic Design'
'lecture': 7
'lecture_title': 'Building with multiplexers'
'idea': 'A two-input multiplexer implements Shannon expansion when its select input chooses between the function’s zero and one cofactors.'
'youtube': ''
'prev': 'DLD-07.1'
'next': 'DLD-07.3'
'lab':
- 'type': 'guess'
  'prompt': |
    An inspection lamp should follow contact $T$ in inspection mode and stay dark in normal service. A selector connects its output to the left pin in inspection and the right pin in service. What would you clip to those pins, left to right?
  'options':
  - 'A low wire, then the contact'
  - 'The contact, then a low wire'
  - 'The contact, then a high wire'
  'reveal': |
    Clip the contact to the left pin and a low wire to the right pin. Close the contact and move the selector. In inspection the left pin carries a one, so the lamp lights. In service the right pin supplies zero and the lamp goes dark. Open the contact and try both modes again. Both pins now carry zero, just as both modes require.

    Each clip supplies the answer for a whole mode, including every position of the contact. A multiplexer can reconstruct the original lamp rule by passing the answer for whichever mode the switch selects. Swapping the clips is easy to miss if you test with the contact open. Close it and the swap makes both modes behave incorrectly. Tying the service pin high would cause a different failure. The lamp would stay on in service even after you opened the contact.
- 'type': 'grid'
  'prompt': |
    A beacon must shine steadily at $S=0$ and follow pushbutton $T$ at $S=1$. The mux passes $I_0$ at zero and $I_1$ at one. Fill the data-pin levels for both button positions. Look down each column to find the pin you can tie high.
  'head':
  - 'Button T'
  - 'Pin I0'
  - 'Pin I1'
  'rows':
  - - '0'
    - '?'
    - '?'
  - - '1'
    - '?'
    - '?'
  'values': '01'
  'answer': '1011'
  'explain': |
    With the button released, the steady mode still calls for light. Put one on the pin that the zero setting selects. In the other mode the beacon should follow the released button, so put zero on the one pin. Press the button and repeat the test. The steady mode still needs one, and now the button mode needs one too. The two rows read $10$ and $11$.

    Follow the columns down the board. Both entries at $I_0$ are high, so **pin 0** can be tied high. The entries at $I_1$ follow $T$, which means a wire from the button supplies that whole column. A tempting wiring choice is to tie pin 1 high because the constant level is one. Release the button in mode one to see the error. That connection would leave the beacon shining when the released button calls for darkness.
- 'type': 'bits'
  'prompt': |
    At the loading bay, normal mode ($S=0$) rings for either call button. Quiet mode ($S=1$) needs both. Hold the left button down and leave the right button up. Set the two mux data levels for those same button positions. The left toggle feeds $I_0$ and the right feeds $I_1$.
  'width': 2
  'answer': '10'
  'show': 'none'
  'explain': |
    Keep the buttons just as they are while you work out what each mode promises. A pressed left button is enough to ring the chime in normal mode. If you put the selector at zero now, the output should be one. Since the multiplexer connects $I_0$ to its output at that setting, the normal-mode circuit must deliver a one to $I_0$.

    Next imagine moving only the selector to one. The right button is still up, so the requirement for both buttons to be down fails. The chime should be silent in quiet mode. That places a zero on $I_1$. Reading the pins in the requested order gives **10**. The two digits describe levels present on two separate data pins for the same pair of button positions.

    This is how a multiplexer implements Shannon expansion. One data pin carries the answer the whole circuit would give with its select variable fixed at zero. The other carries the answer with that variable fixed at one. The select wire chooses which answer reaches the output. Entering 01 reverses the pin order and would silence the normal chime with the left button pressed. A physical chime controller can wire the buttons to an OR gate and an AND gate and select between their outputs with a mode switch.
- 'type': 'circuit'
  'prompt': |
    A printer marks decimal rows 1, 3, 5 and 6 of $PQS$, with $P$ the high bit. Its mux selects on $S$. The box hides the gate feeding $I_1$ from $P,Q$. Predict which rows it marks with $S=1$, then probe two $PQ$ settings that help you identify the gate.
  'inputs':
  - 'P'
  - 'Q'
  'gates':
  - 'id': 'g1'
    'type': 'NAND'
    'in':
    - 'P'
    - 'Q'
  'outputs':
    'Mark': 'g1'
  'mode': 'mystery'
  'probes': 2
  'options':
  - 'AND'
  - 'OR'
  - 'XOR'
  - 'NOR'
  - 'NAND'
  'answer': 'NAND'
  'explain': |
    Hold the final address bit at one to see the four printer rows that belong to this pin. In ascending $PQ$ order the addresses are 1, 3, 5 and 7. The printer marks the first three and leaves the last blank. The box therefore gives a low only when both inputs are high. An AND followed by an inverter has precisely that behavior, so the gate is NAND.

    Two probes can distinguish it even without the printer’s row list. At $PQ=00$ a mark leaves NOR and NAND as possibilities. Try $01$ next. NOR would go low as soon as either input is high, while NAND stays high until both are high. OR is an easy guess if you only try the two mixed rows, since both OR and NAND mark both of them. Returning to $00$ separates those two proposals immediately.
- 'type': 'circuit'
  'prompt': |
    The display should be in mode zero, passing $I_0=K$. A broken select wire instead holds it in mode one, passing $I_1=K+M$. **Good** shows the requested display and **Stuck** shows the faulty one. Set $K,M$ so Good is dark and Stuck is lit.
  'inputs':
  - 'K'
  - 'M'
  'gates':
  - 'id': 'g1'
    'type': 'BUF'
    'in':
    - 'K'
  - 'id': 'g2'
    'type': 'OR'
    'in':
    - 'K'
    - 'M'
  'outputs':
    'Good': 'g1'
    'Stuck': 'g2'
  'mode': 'target'
  'target':
    'Good': 0
    'Stuck': 1
  'explain': |
    In the requested mode the display should copy $K$. The fault sends it the OR of $K$ and $M$ instead. Start with $K=1$. Both data pins already carry a one, whatever you do to $M$, so neither row with a leading one reveals which pin the display is reading. With $K=0$, the intended pin stays low. You can make the other pin high by setting $M=1$. The two readings now differ, which exposes the stuck select wire.

    Read $KM=01$ as decimal row $1$. You can verify uniqueness by writing the two data columns in row order. They read $0011$ and $0111$, with just the second entry different. Row 3 is an easy wrong choice because it puts a high level on every available data input to the OR gate. That also puts a high on the direct $K$ wire, so a working display and a faulty display would look identical.
- 'type': 'input'
  'prompt': |
    A mux selected by $S$ implements a function high on rows 0, 1, 2 and 7 of $SPQ$ ($S$ high), low elsewhere. Build its two data signals from $P,Q$ using two-input AND gates and one-input NOT gates. A gate output can feed several pins. What is the minimum number of gates outside the mux? Enter a decimal gate count.
  'answer': '2'
  'accept':
    'num': 2
  'explain': |
    Split the table between rows 3 and 4, where the select bit changes. In the upper-numbered half, only row 7 is high. The remaining bits there are $PQ=11$, so $I_1$ needs the AND of $P$ and $Q$. In the lower half the high rows are 0, 1 and 2. These cover exactly the other three settings of $PQ$. The signal for $I_0$ is the inverse of the signal for $I_1$.

    Place one AND gate, send its output directly to $I_1$, and branch that same output to a NOT gate feeding $I_0$. This uses $2$ gates. To see why one gate cannot do it, consider the signals already available. Neither raw input has either required truth column, and the two required columns differ from one another. A single extra gate supplies only one new column. Counting three gates builds the AND a second time on the inverted branch, even though its value is already available on a wire.
- 'type': 'explain'
  'prompt': |
    Talk a partner through building a two-mode chime from two buttons and a mux. Tell them where each button rule goes, how the mode switch selects it, and how you would catch two crossed data leads.
  'rubric':
  - 'I derived the normal and quiet data signals by holding the mode at zero and one in turn.'
  - 'I named the pin for each rule and traced one mode setting to the chime.'
  - 'I picked button positions that give different levels on the two pins and described the effect of swapping them.'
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
