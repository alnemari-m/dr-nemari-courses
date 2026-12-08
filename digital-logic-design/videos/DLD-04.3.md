---
'title': 'Building a complete gate set'
'part': true
'code': 'DLD-04.3'
'course': 'Digital Logic Design'
'lecture': 4
'lecture_title': 'Boolean functions'
'idea': 'NAND is functionally complete because NAND gates can implement NOT, AND and OR.'
'youtube': ''
'prev': 'DLD-04.2'
'next': 'DLD-04.4'
'lab':
- 'type': 'guess'
  'prompt': |
    Your parts drawer holds only two-input NAND gates. You may wire an output to several pins, even the two pins of the same gate. Which entries on a parts list for NOT, AND and OR could you replace with networks from this drawer?
  'options':
  - |
    Only NOT.
  - |
    NOT and AND.
  - |
    All three, including OR.
  'reveal': |
    All three can come from the drawer. Start with one switch feeding both pins of a NAND. When the switch is low, the gate sees two zeros and gives one. When the switch is high, it sees two ones and gives zero. That gives you an inverter. Next feed two different switches into a NAND and invert its output with the tied-pin trick. The lamp now lights exactly when both switches are high. You have an AND.

    OR takes a different placement of the inverters. Invert each switch first, then send the two inverted wires into one NAND. Its output goes low only when both inverted wires are high, which happens when both original switches are low. Stopping after NOT and AND overlooks this use of inversion on the incoming wires. Once all three operations are available, you can test each desired truth-table row and combine the successful tests.
- 'type': 'circuit'
  'prompt': |
    A NAND has switch $P$ on one pin and a jumper $J$ on the other. Find a fixed jumper level that makes $Y$ invert $P$. Try the jumper with $P$ low, then raise $P$ and check that $Y$ falls. Leave $P$ high with the working jumper setting.
  'inputs':
  - 'P'
  - 'J'
  'gates':
  - 'id': 'g1'
    'type': 'NAND'
    'in':
    - 'P'
    - 'J'
  'outputs':
    'Y': 'g1'
  'mode': 'target'
  'target':
    'Y': 0
  'explain': |
    Start with the switch high. An inverter must now produce zero. A NAND has just one way to produce zero, which is to have a one on each input. The switch already supplies the first one, so the jumper must supply the other. With the jumper set to **$1$**, try the second switch position. The input pair becomes zero and one. That pulls the AND part low, and the NAND output goes high, as required.

    You can also think of the fixed one as keeping the AND part open to the changing switch. AND with one reproduces the switch value, leaving the output inversion to flip it. A jumper set to zero might appear to work if you only try the low switch position. It forces the output high on that test, but it would keep the output high after the switch rises too. Trying both rows distinguishes a working inverter from a constant output.
- 'type': 'input'
  'prompt': |
    A glue dispenser should run exactly when both its trigger and its contact switch are pressed. Each switch supplies 1 when pressed, and the dispenser runs on 1. You have only two-input NAND gates and may connect any signal to both pins of a gate. What is the smallest number of gates you need, as a decimal count?
  'answer': '2'
  'accept':
    'num': 2
  'explain': |
    Feed the two switches into a NAND gate. When both switches are pressed, its output is 0. When either switch is released, its output is 1. This gate already distinguishes the one case we care about from the other three, but its output has the opposite sense from the dispenser's run input.

    Use a second NAND gate and connect the first gate's output to both its pins. With two copies of 0 as inputs, it produces 1. With two copies of 1, it produces 0. The second gate therefore inverts the first result. For the two pressed switches the signal goes from 0 between the gates to 1 at the dispenser. For every other switch setting it goes from 1 to 0. The two gates together implement AND.

    To see why **2** is the minimum, try the tempting answer of one gate. When both switches are pressed, every available switch wire is high. Whichever wires you attach to that NAND, it sees two ones and produces exactly the wrong output. A direct wire also fails because it can sense only one switch. This construction gives us NOT and AND using NAND alone, and De Morgan’s law lets us build OR from those operations as well. On a dispenser board, two gates from a single NAND chip can provide the required active-high run signal.
- 'type': 'choice'
  'prompt': |
    Keep an existing two-input AND block intact. You can insert one tied-input NAND on each incoming wire and one on the outgoing wire. Which set of insertions turns the block into OR?
  'options':
  - |
    Two gates, one on each input.
  - |
    One gate on the output.
  - |
    Two gates, one on the first input and one on the output.
  - |
    Three gates, one on each input and one on the output.
  'correct': 3
  'explain': |
    Use De Morgan’s law starting from the desired OR. Its output can be made by inverting the AND of the two inverted inputs. Insert one tied-input NAND on each incoming wire. Your existing block now computes the AND of those two inverted signals. Insert another tied-input NAND on its output. The result is high whenever either original input is high. That uses **3 extra gates**, with the working AND block already provided.

    You can check why every insertion matters by counting high rows. An AND fed by two independent inputs is high on just one row. Inverting either input changes which row that is, so an output inversion is necessary to get the three high rows of OR. The lone low row after that last inversion must be $00$. Both inputs to the middle AND must therefore become ones when both original inputs are zero. Adding only the two input inverters would leave the circuit high on $00$ instead.
- 'type': 'circuit'
  'prompt': |
    Set the ticket switches to expose a missed pass. A paid ticket ($P=1$) should pass if it is unused ($Q=0$). The board inverts $Q$ with a tied-input NAND, then puts that wire and $P$ into another NAND. Find the valid ticket for which the board’s PASS lamp stays dark.
  'inputs':
  - 'P'
  - 'Q'
  'gates':
  - 'id': 'g1'
    'type': 'NAND'
    'in':
    - 'Q'
    - 'Q'
  - 'id': 'g2'
    'type': 'NAND'
    'in':
    - 'P'
    - 'g1'
  'outputs':
    'PASS': 'g2'
  'mode': 'target'
  'target':
    'PASS': 0
  'explain': |
    Work from the ticket rule first. A ticket passes only if it is paid and unused. That fixes both input bits, giving $P=1$ and $Q=0$. Now trace that pair through the student’s gates. The tied-input NAND sees two zeros and sends out one. The final gate receives that one together with the one from $P$. Two ones make a NAND produce zero, so **$10$** has exactly the requested mismatch.

    You can also start from the unexpected zero at the final gate. It proves that both of its input pins are high. One comes directly from the paid signal. The other can be high only if the used signal is low. Choosing $11$ would confuse the inverted wire inside the circuit with the raw used bit on the ticket. To produce the intended pass signal, the student needs the AND of the two final inputs. A further tied-input NAND could invert the existing final output to give that AND.
- 'type': 'input'
  'prompt': |
    A board takes independent bits $P,Q$. It needs NOT $P$, NOT $Q$, NAND of $P,Q$, and AND of $P,Q$ on four separate wires at the same time. Only plain $P,Q$ are available. Each two-input NAND has one output wire, which can feed several pins. What is the minimum number of NAND gates? Enter the exact decimal count.
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    Use one tied-input gate on $P$ and another on $Q$. Those give you the first two outputs. A third gate takes plain $P$ and $Q$, supplying their NAND. Branch that third output to the board connector and to both pins of a fourth gate. The fourth gate inverts it, giving the required AND while the original NAND value remains available. This is a working design with **4 gates**.

    To see why three cannot do the job, write each required output over the rows $00,01,10,11$. The four columns read $1100$, $1010$, $1110$ and $0001$. Each column differs from all the others and from each plain input column, $0011$ or $0101$. A wire can deliver its value to several places, but every branch of it carries the same column. Three gate outputs could therefore supply at most three of these distinct new columns. Sharing the third output saves rebuilding the NAND inside the AND circuit.
- 'type': 'explain'
  'prompt': |
    A teammate can make a lamp for one switch with NANDs and wonders how that could ever scale to a whole truth table. Walk them from the tied-pin inverter to a way of lighting a lamp on any chosen set of rows.
  'rubric':
  - |
    I traced both switch levels through a tied-input NAND to show how it makes NOT.
  - |
    I described where to put an inverter to recover AND from NAND.
  - |
    I described how to wire OR and checked when its final NAND goes low.
  - |
    I explained how plain and inverted inputs can select one row with AND and how OR can join the selected rows.
---

Could you finish a drawing that calls for three kinds of gate if the parts drawer contains only NAND gates? A **NAND** takes the AND of its two inputs and inverts the result. Its output goes low only on the row with two high inputs. Start by connecting one signal to both input pins. These **tied inputs** always have the same value, so the only rows the gate ever sees are $00$ and $11$. It gives one on the first row and zero on the second. You now have a way to build a NOT gate.

Use that inverter on the output of another NAND and you get an AND. For example, suppose a recorder needs a light for “enabled and sound present.” With enable at one and sound at zero, the first NAND gives one. The tied-input gate takes that one to zero, leaving the light off. When sound goes high as well, the first gate gives zero and the second gives one. Leaving out that second gate would light the indicator on the very rows where recording should be off.

To get OR, use the identity $A+B=\overline{\overline{A}\,\overline{B}}$. You already have a way to generate each inverted input, and the bar over their product calls for a NAND. This makes NAND **functionally complete**. You can build any Boolean function with copies of that one gate type. To see the connection to a truth table, imagine testing for each row that needs a one. NOT and AND can test for the input settings on a row. OR can combine the successful tests.

**Remember**

- Tying both NAND pins to one signal inverts it.
- Inverting a NAND output restores the AND of its inputs.
- Once NOT, AND and OR have NAND implementations, you can replace each of them in a larger drawing.
