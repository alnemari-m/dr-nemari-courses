---
'title': 'Excluding one row with a maxterm'
'part': true
'code': 'DLD-05.2'
'course': 'Digital Logic Design'
'lecture': 5
'lecture_title': 'Canonical forms'
'idea': 'A maxterm ORs one literal per input and equals zero on exactly its chosen row.'
'youtube': ''
'prev': 'DLD-05.1'
'next': 'DLD-05.3'
'lab':
- 'type': 'guess'
  'prompt': |
    A paper feeder must pause on $ABC=101$ and run on every other setting. Each of three test wires goes high when its sensor **differs** from the pause code. How would you combine the wires to drive the run lamp?
  'options':
  - |
    Use AND so all three differences must be present.
  - |
    Use OR so one difference is enough.
  - |
    Use XOR so an odd number of differences starts the feeder.
  'reveal': |
    At the pause code, every sensor agrees with its stored bit. All three difference wires read zero and an OR leaves the run lamp dark. Move the middle sensor to get $111$. The middle wire now reads one, so the OR starts the feeder. Change the last sensor as well. Two differences are present and the OR still runs the feeder, as both of these settings are allowed.

    An AND would leave the feeder paused after the first change. XOR would pass that first test, then pause it after the second change because two is even. The OR has exactly one way to go low. To build its three inputs directly, invert the first and last sensors so that their ones on $101$ become zeros. The middle sensor already supplies a zero there. That OR of one literal per sensor is a maxterm.
- 'type': 'choice'
  'prompt': |
    The locker accepts every status code except $ABC=110$. Choose the inverter harness for its three-input OR gate. Any wire left out of the harness connects directly.
  'options':
  - |
    One inverter, on C.
  - |
    Three inverters, one on each wire.
  - |
    Two inverters, on A and B.
  - |
    Two inverters, on B and C.
  'correct': 2
  'explain': |
    Work backward from the rejected code. The acceptance output must be zero there, and an OR can be zero only when every one of its inputs is zero. Call the status bits $A$, $B$, and $C$ from left to right. On row $110$, $A$ and $B$ are both 1. To get zeros at the first two OR inputs, use $\overline{A}$ and $\overline{B}$. The third bit $C$ is already 0, so its wire goes into the OR with its value unchanged. The count of negated literals is **2**.

    Check the three nearest codes, each differing from $110$ in one bit. On $010$ the literal $\overline{A}$ rises to 1. On $100$ it is $\overline{B}$ that rises. On $111$ the plain $C$ rises. Any more distant code changes at least one of these bits too, so at least one input of the OR is high on every accepted row.

    An answer of 1 usually comes from negating only the bit that is zero in $110$. That choice would make all three literals high on the very row you need to reject. It is the rule for matching a row with an AND. A maxterm instead gives a hardware validity check a single row on which to drive its acceptance signal low.
- 'type': 'bits'
  'prompt': |
    A hose tester rejects only $ABC=100$ using a single maxterm. Apply $110$ at its connector. Set the three probe bits to the levels **at the OR inputs**, after any inversion, in $A,B,C$ wire order.
  'width': 3
  'answer': '010'
  'show': 'none'
  'explain': |
    Build the gate for the rejected code before applying the actual one. At $100$ the first input bit is one, so invert it to get a zero at the gate. The other two input bits already equal zero on that row. Their wires go straight to the gate. The signals you would measure with three probes are therefore $\overline{A}$, $B$ and $C$, in that order.

    Apply the actual code $110$. Its first one becomes zero, its second one passes through, and its last zero passes through. The probe readings are **$010$**. You can check each reading by comparing its bit with the forbidden word. Only the middle position differs, so only the middle OR input should be high. Reporting $110$ would give the levels at the tester connector. The first probe sits on the other side of an inverter from that connector.
- 'type': 'input'
  'prompt': |
    A selector passes on $\overline{P}+Q+R+\overline{S}$. Hold $P=1$ and sweep the eight settings of $Q,R,S$. How many settings pass?
  'answer': '7'
  'accept':
    'num': 7
  'explain': |
    With $P$ held high, the first literal supplies a constant zero to the OR gate. The remaining three switches give eight different settings. To make the pass signal zero, you have to make each remaining literal zero at once. This requires $Q=0$, $R=0$ and $S=1$. Only one of the eight settings meets all three requirements, leaving **7** that pass.

    Count the accepting cases directly as a check. Four settings have $Q=1$ and pass immediately. Of the four with $Q=0$, two have $R=1$ and also pass. Of the two left with both middle bits zero, the one with $S=0$ passes through $\overline{S}$. Adding those counts gives $4+2+1=7$. An answer of eight treats the high level on the fixed switch as enough to guarantee a pass. That level reaches the OR gate through an inverter.
- 'type': 'circuit'
  'prompt': |
    A healthy battery tester rejects only $ABCD=1011$. On the faulty board the OR input for $C$ is held low. Find the extra rejected code by setting the switches so **Healthy** accepts and **Faulty** rejects. A high lamp means accept.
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
  - 'id': 'nd'
    'type': 'NOT'
    'in':
    - 'D'
  - 'id': 'nc'
    'type': 'NOT'
    'in':
    - 'C'
  - 'id': 'ab'
    'type': 'OR'
    'in':
    - 'na'
    - 'B'
  - 'id': 'other'
    'type': 'OR'
    'in':
    - 'ab'
    - 'nd'
  - 'id': 'allChecks'
    'type': 'OR'
    'in':
    - 'other'
    - 'nc'
  'outputs':
    'Healthy': 'allChecks'
    'Faulty': 'other'
  'mode': 'target'
  'target':
    'Healthy': 1
    'Faulty': 0
  'explain': |
    The three working inputs still report a difference whenever $A$, $B$ or $D$ differs from the forbidden code. A word can therefore be rejected only if $A=1$, $B=0$ and $D=1$. Fix those bits on paper and leave a space for $C$. Filling the space with one gives $1011$, the intended rejection. Filling it with zero gives **$1001$**, the extra rejection.

    Trace that extra word through a healthy tester. It differs from $1011$ only at $C$, where the maxterm uses $\overline{C}$. The zero in the word would normally produce a one on that wire and make the OR accept. Holding the wire low removes the only signal that would have rescued this word. A guess of $1111$ changes the second bit instead. The working $B$ input would still detect that difference and make the tester accept.
- 'type': 'input'
  'prompt': |
    A six-pin plug rejects only $101101$. Build its maxterm from plain pin signals, separate NOT gates for inversions, and two-input OR gates to join the six literals. What is the minimum total gate count for this construction?
  'answer': '9'
  'accept':
    'num': 9
  'explain': |
    Number the pins from the left. Pins one, three, four and six are high on the forbidden code. Each needs a NOT gate so its literal reaches zero on that code. Pins two and five are low there and can feed the OR connections directly. That uses four gates before the six signals are joined.

    Pair the six literals to get three OR results. Join two of those results and then join the remaining result. This takes $3+1+1=5$ OR gates, giving **9** gates altogether. To check the minimum, count how many separate signals still need joining. Each two-input OR replaces two signals with one, reducing the count by one. Going from six signals to one needs five such reductions. Stopping at five gates pays for all the joins but assumes that inverted signals are available at the plug. The four NOT gates supply those signals.
- 'type': 'explain'
  'prompt': |
    A classmate built a single OR gate with one literal per bit to reject $ABC=011$, but inverted only $A$. Talk them through choosing each wire. Use the forbidden code and a one-switch change to demonstrate your repair.
  'rubric':
  - |
    I explained why every OR input must read zero on the forbidden code.
  - |
    I identified the plain wire and both inverted wires and traced them on $011$.
  - |
    I changed one switch, named the wire that rose, and explained why the same reasoning covers every allowed code.
---

How can one gate accept every input word except a particular one? Compare each input with its value in the forbidden word. Arrange for a difference to produce a one. Feed those signals to an OR gate and the circuit accepts as soon as it finds any difference. The forbidden word is the one case in which every signal entering the gate is zero.

A **maxterm** is an OR of one literal per input that equals zero on exactly one row. A **sum** in Boolean notation means OR, so a plus sign between two literals lets either one make the result high. You choose the polarity of each literal by asking what makes it zero on the row you want to exclude.

Suppose a paper feeder must pause on sensor code $ABC=101$ and run on the other seven codes. Its run output must be zero on $101$. The first sensor is high there, so invert $A$ to put a zero at the OR gate. The middle sensor is already low, so use $B$ directly. Invert the last sensor, giving the sum $\overline{A}+B+\overline{C}$. Check $101$ and the three inputs to the OR are all zero. Change the code to $111$ and the middle input rises. Change it to $100$ instead and the last input rises. Either change is enough to let the paper move.

**Where it breaks.** Using the minterm rule here would give $A+\overline{B}+C$. Try it on the forbidden word. All three literals are one, and the feeder runs precisely when you need it to pause.

**Remember**

- Start from the row where the output must be zero.
- Invert each input that is one on that row.
- Check that changing any bit of the excluded word makes the OR high.
