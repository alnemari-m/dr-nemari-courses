---
'title': 'Wiring OR with NAND gates'
'part': true
'code': 'DLD-04.4'
'course': 'Digital Logic Design'
'lecture': 4
'lecture_title': 'Boolean functions'
'idea': 'Inverting each input with a tied-input NAND and feeding both results into a third NAND implements OR.'
'youtube': ''
'prev': 'DLD-04.3'
'next': 'DLD-05.1'
'lab':
- 'type': 'guess'
  'prompt': |
    Each of two buttons drives both pins of its own NAND. Those gates feed a third NAND connected to a bell. Predict which button presses ring the bell once the signals settle.
  'options':
  - |
    Only pressing both buttons together.
  - |
    Pressing either button, including both together.
  - |
    Pressing exactly one button.
  'reveal': |
    Either button rings the bell, and holding both keeps it ringing. Start with both released. Each first-stage NAND sees two zeros and sends a one down its wire. That puts two ones at the last NAND, so the bell is quiet. Press just the left button. Its gate now sees two ones, dropping its output to zero. The last gate can no longer see two ones, so the bell rings. The same argument works for the right button by itself.

    To distinguish “either” from “exactly one,” hold both buttons down. Both wires going into the last gate now read zero. A NAND needs two high pins to produce zero, so it still gives one here. The tempting exactly-one prediction treats the two low wires as if their effects canceled. Each low wire is already sufficient to keep the last NAND away from its one silent input combination.
- 'type': 'circuit'
  'prompt': |
    Trace the door chime with switches $A$ (left) and $B$ (right). Left and Right tap the outputs of the tied-input gates. Ring taps the last NAND. Visit all four switch pairs. Pause at $AB=01$ and count how many of the three gate outputs are high.
  'inputs':
  - 'A'
  - 'B'
  'gates':
  - 'id': 'g1'
    'type': 'NAND'
    'in':
    - 'A'
    - 'A'
  - 'id': 'g2'
    'type': 'NAND'
    'in':
    - 'B'
    - 'B'
  - 'id': 'g3'
    'type': 'NAND'
    'in':
    - 'g1'
    - 'g2'
  'outputs':
    'Left': 'g1'
    'Right': 'g2'
    'Ring': 'g3'
  'mode': 'play'
  'explain': |
    Follow each button wire to its own gate before looking at the chime output. On the left, the tied inputs put 0 on both NAND pins. A NAND produces 0 only with two high inputs, so this gate produces 1. On the right, the pressed button puts 1 on both pins. That gate produces 0. Each tied-input gate has inverted the value on its button wire.

    The third NAND now sees 1 from the left and 0 from the right. Since those inputs are not both high, its output is 1. In the order left gate, right gate, final gate, the three outputs are 1, 0, and 1. That gives **2** high gate outputs. An answer of 1 can come from counting just the gate that rings the chime. The high output on the left branch counts too, even though the left button itself is at 0.

    You can check the final gate by asking when it would be silent. It needs two high inputs to produce zero, which the two input gates can supply together only when both buttons are low. That makes the whole circuit behave as OR. On $10$ the high intermediate signal moves to the right branch. On $11$ both intermediate signals go low and the chime still rings.
- 'type': 'circuit'
  'prompt': |
    You can see the button levels and the readings at the final NAND’s two pins. Left and Right are the probes on those pins. Reproduce the technician’s reading of zero on **both** probes by setting buttons $A$ and $B$, then check your setting.
  'inputs':
  - 'A'
  - 'B'
  'gates':
  - 'id': 'g1'
    'type': 'NAND'
    'in':
    - 'A'
    - 'A'
  - 'id': 'g2'
    'type': 'NAND'
    'in':
    - 'B'
    - 'B'
  - 'id': 'g3'
    'type': 'NAND'
    'in':
    - 'g1'
    - 'g2'
  'outputs':
    'Left': 'g1'
    'Right': 'g2'
    'Ring': 'g3'
  'mode': 'target'
  'target':
    'Left': 0
    'Right': 0
    'Ring': 1
  'explain': |
    Follow the first probe wire back to the gate on button $A$. That gate has both pins connected to the same button. A zero at its output requires both pins high, so $A$ must read one. The second probe wire comes from the matching gate on $B$. Its zero gives the same information about the second button. In button order the readings at the sources must therefore be **$11$**.

    Test that answer in the forward direction. Two pressed buttons put a pair of ones on each tied-input gate, giving the measured pair of zeros. The final NAND then produces one, consistent with a call being present. Answering $00$ would simply copy the probe readings to the button labels. With both buttons released, the two inverter outputs would instead be high, and the final gate would give zero. The location of the probe tells you whether to read a wire as a button level or its inverse.
- 'type': 'input'
  'prompt': |
    A panel must light for request $A$ or request $B$. It already supplies a wire $N$ that is low when $A$ is present and high otherwise. Its other wire is plain $B$, high when requested. Wire the usual final NAND with $N$ directly on one pin. Including that final gate, how many two-input NANDs do you need? Enter the exact decimal count.
  'answer': '2'
  'accept':
    'num': 2
  'explain': |
    The final NAND needs two inputs that report the absence of their respective requests. The panel already gives you the first of those on $N$. Connect it straight through. For the second pin, run $B$ into both inputs of a NAND so the output is high when $B$ is absent. You have used one gate to invert $B$ and one to combine the two signals, giving **2 gates** in all.

    Check the wiring with no requests present. The panel supplies one on $N$ and zero on $B$, so the new inverter provides one on the second final pin. The light correctly stays off. Either request drops its corresponding final pin to zero and turns the light on. The familiar count of three assumes both starting wires go high on a request. Inverting $N$ again would undo the inversion the panel already supplies. Using just the final NAND would also fail the no-request test because plain $B$ would put zero on its pin.
- 'type': 'grid'
  'prompt': |
    The tied-input NAND on $A$ is stuck high at its output. The inverter on $B$ and the final NAND still work. Test each button pair on paper. Fill the intended OR output and the actual lamp bit, then find the request the panel misses.
  'head':
  - 'Button A'
  - 'Button B'
  - 'Intended'
  - 'Actual'
  'rows':
  - - '0'
    - '0'
    - '?'
    - '?'
  - - '0'
    - '1'
    - '?'
    - '?'
  - - '1'
    - '0'
    - '?'
    - '?'
  - - '1'
    - '1'
    - '?'
    - '?'
  'values': '01'
  'answer': '00111011'
  'explain': |
    Begin with the condition for the observed failure. The final NAND can hold the indicator off only if both of its inputs are high. The broken branch supplies one high pin all the time. For the other pin to be high, the working inverter on $B$ must receive zero. With $B=0$, the correct OR would light only if $A=1$. Together those requirements give the unique missed request, **$10$**.

    You can check the rest of the table without tracing every gate again. Whenever $B$ goes high, its inverter sends a zero to the final NAND and the indicator lights, whatever $A$ does. Whenever $B$ is low, both final pins are high and the indicator stays dark. The faulty panel therefore follows $B$ alone. Reading down the rows gives $0101$ in the actual column and $0111$ in the intended column. Picking $00$ would give an input where the light is indeed off, but that row meets the specification. A fault test needs a row where the observed behavior differs from the intended OR.
- 'type': 'input'
  'prompt': |
    A desk needs three separate indicators for $A$ OR $B$, $A$ OR $C$, and $B$ OR $C$. Only plain $A,B,C$ are supplied. Use the two inverted inputs and final NAND for each OR. A tied-input NAND’s output can feed several gates. With each inverted wire built just once, how many two-input NANDs serve the desk? Enter the exact decimal count.
  'answer': '6'
  'accept':
    'num': 6
  'explain': |
    Make one inverted wire for each different request on the desk. That takes three tied-input gates, one for $A$, one for $B$ and one for $C$. Feed the inverted $A$ and $B$ wires into the first indicator’s NAND. Branch the inverted $A$ wire to the second indicator’s NAND and connect inverted $C$ there too. The remaining indicator’s NAND takes branches from inverted $B$ and inverted $C$. Each indicator has its own final gate. The three input gates and three final gates bring the count to **6 gates**.

    Check by starting from three separately built OR circuits. At three gates per circuit that would use nine gates. Each original request occurs in two pairs, which means each of the three input inverters was built twice. Removing one duplicate for each request saves three gates, leaving six. Sharing a final gate as well would join two indicator outputs that need to differ. For instance, raising $A$ alone should light the first two indicators while leaving the $B$ OR $C$ indicator off.
- 'type': 'explain'
  'prompt': |
    After a repair, both pins of the final NAND on a two-button chime lead back to the inverter on $A$. Explain how to expose that wiring error with a button test, then tell the technician where each pin belongs.
  'rubric':
  - |
    I traced both final pins to show which button the faulty chime follows.
  - |
    I picked a button pair that distinguishes the faulty wiring from a working OR and gave both bell readings.
  - |
    I connected a different inverted button signal to each final pin.
  - |
    I used the final NAND’s only low-output row to explain when the repaired bell will be silent.
---

How do you wire an OR when the only gates on the board are two-input NANDs? Start at the output you want. Either request should turn the output on, so the only low row should be the one with both requests low. Your last NAND goes low only when both its pins are high. The connections you need are the ones that turn the original pair of low requests into a pair of highs at those pins.

Take a request wire $A$ to both pins of the first NAND. This **tied-input NAND** acts as an inverter and supplies $\overline{A}$. Do the same with $B$ on a second NAND to get $\overline{B}$. Connect those two gate outputs to separate pins of the **final NAND**, the gate that combines the inverted signals. Check the stable levels at all three outputs as you try each input pair.

| Original $AB$ | First NAND | Second NAND | Final NAND |
| --- | --- | --- | --- |
| $00$ | $1$ | $1$ | $0$ |
| $01$ | $1$ | $0$ | $1$ |
| $10$ | $0$ | $1$ | $1$ |
| $11$ | $0$ | $0$ | $1$ |

For example, on $11$ both first-stage outputs go low. Even one low pin would make the final NAND give one, so it gives one with both pins low as well. The table reproduces the OR column, including the case where both requests arrive together. The wiring breaks if you take both final pins from the same inverter. That last gate then undoes just one inversion. Moving the other request wire between low and high can never affect the output.

**Remember**

- Give each original input its own tied-input NAND.
- Feed one inverted copy of each different signal to the final NAND.
- Start a wiring check on $00$, then try each request by itself to exercise both paths.
