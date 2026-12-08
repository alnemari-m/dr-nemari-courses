---
'title': 'Driving a wire with assign'
'part': true
'code': 'DLD-12.1'
'course': 'Digital Logic Design'
'lecture': 12
'lecture_title': 'Describing combinational logic'
'idea': 'A Verilog continuous assignment drives a net with the value of its right-hand expression as its operands change.'
'youtube': ''
'prev': 'DLD-11.4'
'next': 'DLD-12.2'
'lab':
- 'type': 'guess'
  'prompt': |
    A lift has one button in the hall and one in the cabin. Its one-bit call wire is driven by
    `assign call_lift = hall | cabin;`. With both buttons down, the wire is high. You release the hall
    button, then the cabin button. What will a probe read after each release has settled?
  'options':
  - |
    Low after the first release, then low after the second.
  - |
    High after the first release, then low after the second.
  - |
    High after both releases.
  'reveal': |
    Keep a finger on the cabin button and trace its wire. The vertical bar asks whether either button is
    down. When you release the hall button, the cabin wire still supplies a one, so the call wire stays
    high. When you lift your other finger, both inputs are zero. The same connection now drives a zero. The
    two settled probe readings are high and then low.

    You can check this by replacing the Verilog line with a drawing of a two-input OR gate and moving the
    switches on that drawing. Predicting a low on the first release treats the hall button as if it could
    cancel a call from the cabin. Predicting a high on the second release would require some way to remember
    the earlier call. This assignment keeps driving the result of the expression using the buttons in their
    current positions.
- 'type': 'grid'
  'prompt': |
    The loading dock uses `assign green = parked & clear;`. All three wires carry one bit. Follow the dock
    log from top to bottom on the switches. Predict each settled green reading, probe it, and fill the cell.
    Count the changes as you go, starting from the settled first row.
  'circuit':
    'inputs':
    - 'parked'
    - 'clear'
    'gates':
    - 'id': 'g'
      'type': 'AND'
      'in':
      - 'parked'
      - 'clear'
    'outputs':
      'green': 'g'
  'head':
  - 'Dock event'
  - 'parked'
  - 'clear'
  - 'green'
  'rows':
  - - 'Start'
    - '0'
    - '0'
    - '?'
  - - 'Truck parks'
    - '1'
    - '0'
    - '?'
  - - 'Dock clears'
    - '1'
    - '1'
    - '?'
  - - 'Truck leaves'
    - '0'
    - '1'
    - '?'
  - - 'Clearance ends'
    - '0'
    - '0'
    - '?'
  'values': '01'
  'answer': '00100'
  'explain': |
    The continuous assignment connects the green wire to the result of a one-bit AND. To draw the wire's
    trace, work out the value of the expression at each step, including the starting point. That first value
    gives you something to compare with the value after the first input move.

    The five readings are `00100`.

    Read down the green column. When the truck parks, the uncleared dock keeps the lamp low. Clearing the
    dock while the truck is parked makes the wire rise. When the truck leaves, the wire falls. Removing
    clearance from the empty dock then leaves the lamp low. That makes two changes, one rise on the way into
    the lit condition and one fall on the way out.

    Four is a tempting count because the inputs move four times. The assignment keeps driving the value of
    its expression through all four moves, and two of the moves produce the same result as the preceding
    row. In hardware the same behavior comes from an AND gate wired directly to the lamp driver, so a change
    of either sensor can affect the lamp as soon as the gate responds.
- 'type': 'bits'
  'prompt': |
    A pattern generator uses `assign stripe = ink ^ mask;`. The caret applies XOR to each pair of bits. Keep
    `ink` at `101` and change `mask` from `011` to `111`. Set the probe bits to the new settled `stripe`,
    most significant bit on the left.
  'width': 3
  'answer': '010'
  'show': 'none'
  'explain': |
    Use the mask present after the change. XOR gives one in each position where the two operand bits differ.
    On the left, both bits are one and the result is zero. In the middle the ink bit is zero and the mask
    bit is one, giving one. The right pair again contains two ones, giving zero. The result on the three
    wires in the requested order is `010`.

    Since the new mask is all ones, you can also check the result by flipping every ink bit. This turns
    `101` into `010`. A probe that shows `110` would be giving the result for the original mask, `011`.
    Leaving the ink alone does not freeze the pattern. The mask is an operand of the same continuous
    assignment, and changing it updates the value driven onto the stripe wires.
- 'type': 'circuit'
  'mode': 'play'
  'prompt': |
    The file lists `assign alarm = ~ok;` **above** `assign ok = lid & seal;`. A classmate says the alarm
    will wait for the lid to move. Test that claim. Raise the lid with the seal low, then raise the seal
    while holding the lid high. Watch both lamps. Try the remaining switch settings to complete the table.
  'inputs':
  - 'lid'
  - 'seal'
  'gates':
  - 'id': 'k'
    'type': 'AND'
    'in':
    - 'lid'
    - 'seal'
  - 'id': 'inv'
    'type': 'NOT'
    'in':
    - 'k'
  'outputs':
    'ok': 'k'
    'alarm': 'inv'
  'explain': |
    Draw a wire from the output of the AND to the input of the inverter. With the lid high and the seal low
    the AND gives zero, so the alarm starts high. Raising the seal gives the AND two high inputs. Its output
    wire `ok` takes the value one. That wire is the operand of the alarm assignment, so the inverter now
    drives the alarm low. The alarm falls with the lid still high. The other two rows, with the lid low,
    both give a low `ok` and a high alarm.

    Try substituting the settled input values into both assignments. A high alarm would require a low `ok`,
    which is inconsistent with the AND of two ones. Reading the file as a list of one-time actions gives the
    wrong prediction because it treats the first line as finished before the second line drives its wire.
    Both lines describe connections that keep driving their results.
- 'type': 'grid'
  'prompt': |
    An audio selector uses `assign tone = sel ? right_tone : left_tone;`. A high select chooses the right
    input. Work down the four settled readings. Fill the tone probe that is connected to the output of the
    assignment.
  'head':
  - 'sel'
  - 'left_tone'
  - 'right_tone'
  - 'tone'
  'rows':
  - - '0'
    - '1'
    - '0'
    - '?'
  - - '0'
    - '1'
    - '1'
    - '?'
  - - '1'
    - '0'
    - '1'
    - '?'
  - - '1'
    - '1'
    - '0'
    - '?'
  'values': '01'
  'answer': '1110'
  'explain': |
    Work across each row by reading the selector first. The first two selector values are zero, so use the
    left tone for those readings. The left tone is high both times. The change at the right input during the
    second reading cannot change the value chosen in that row. The selector is high in the third and fourth
    rows, so copy the right tone, first a one and then a zero. Together the four samples give `1110`.

    You can check the last two readings by covering up the left column with your finger. It changes from
    zero to one, while the wire actually being selected goes the opposite way. Reading `1101` would follow
    the left column for all four readings. The conditional expression has the same settled behavior as a
    multiplexer whose select pin is wired to `sel`.
- 'type': 'circuit'
  'mode': 'target'
  'prompt': |
    Recreate two readings from a tester. The assignments are `assign pair = a ^ b;`,
    `assign lamp = pair & enable;`, and `assign tag = a & enable;`. Set the three switches so the tester
    sees **lamp high** and **tag low** at the same time.
  'inputs':
  - 'a'
  - 'b'
  - 'enable'
  'gates':
  - 'id': 'pair'
    'type': 'XOR'
    'in':
    - 'a'
    - 'b'
  - 'id': 'l'
    'type': 'AND'
    'in':
    - 'pair'
    - 'enable'
  - 'id': 't'
    'type': 'AND'
    'in':
    - 'a'
    - 'enable'
  'outputs':
    'lamp': 'l'
    'tag': 't'
  'target':
    'lamp': 1
    'tag': 0
  'explain': |
    Begin at the high lamp. The AND that drives it requires a one on both pins, which fixes `enable` at one
    and `pair` at one. Now follow that same enable wire to the tag assignment. With the enable high, the tag
    has the value of `a`. The tester sees a low tag, so `a` must be zero. For the XOR with that zero to
    produce the high pair signal, `b` must be one.

    Put the bits back in connector order to get `011`. Substituting that word gives a high XOR result, a
    high lamp and a low tag. A tempting alternative is `101`. It also gives a high pair result and passes
    the lamp check, but it gives the tag two high inputs. Using both probe readings removes the ambiguity
    that the lamp alone leaves.
- 'type': 'explain'
  'prompt': |
    A classmate reads each `assign` once, top to bottom, and thinks the first wire keeps its old value. Talk
    them through the lid-and-seal experiment. Then give a switch movement from the loading dock where an
    input changed but the green wire held its level.
  'rubric':
  - |
    I treated each assignment as a wire driven by the current expression.
  - |
    I traced the seal change through ok to the alarm even though the alarm line appeared first.
  - |
    I used the other dock input to explain one unchanged green reading.
---

How do you tell Verilog that a wire should always carry the result of a gate? Picture a two-input OR with a probe on its output. The probe follows the gate whenever either input changes. A line starting with `assign` lets you describe that connection by naming the output on the left and giving the calculation on the right.

A **net** is a connection that carries a driven value. In Verilog you can declare a net with `wire`. A **continuous assignment** drives a net with the current value of an expression. The **operands** are the signals or values that the expression uses. Read the equals sign from right to left to trace how a value gets to the named wire.

Suppose two buttons can call a lift. Each button gives a one while pressed. Declare `wire call_lift;` and write `assign call_lift = hall | cabin;`. The vertical bar is the Verilog bitwise OR operator. With single-bit buttons you can read the result straight from the OR truth table.

| Action | Hall | Cabin | Call wire after settling |
| --- | --- | --- | --- |
| Both released | 0 | 0 | 0 |
| Press hall | 1 | 0 | 1 |
| Press cabin too | 1 | 1 | 1 |
| Release hall | 0 | 1 | 1 |
| Release cabin | 0 | 0 | 0 |

If you read `assign` as a one-time copy at startup, you predict a zero through the whole example. If you expect every button movement to toggle the call, you miss the two middle actions that leave the expression high. Draw the gates named by the expression and evaluate them with the buttons in their current positions.

### Remember

- Declare the driven connection as a wire.
- Read the right-hand expression using the current operand values.
- A change of an operand can leave the driven value the same.
