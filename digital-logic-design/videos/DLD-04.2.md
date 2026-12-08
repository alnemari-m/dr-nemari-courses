---
'title': 'Moving a negation through a gate'
'part': true
'code': 'DLD-04.2'
'course': 'Digital Logic Design'
'lecture': 4
'lecture_title': 'Boolean functions'
'idea': 'De Morgan’s laws exchange AND and OR when a negation moves from the output to both inputs.'
'youtube': ''
'prev': 'DLD-04.1'
'next': 'DLD-04.3'
'lab':
- 'type': 'guess'
  'prompt': |
    A queue lamp currently lights when neither lane holds a customer. A new sensor on each lane goes high when that lane is empty. Predict which wiring will keep the lamp working when you replace the old sensors.
  'options':
  - |
    Run the two empty signals into OR.
  - |
    Run the two empty signals into AND.
  - |
    Run the two empty signals into NOR.
  'reveal': |
    Use AND. Picture a customer waiting in the left lane while the right lane is empty. The new sensors read zero and one. The lamp must stay dark because there is still someone to serve. Exchanging the lanes gives the same result. Once that last customer leaves, both sensors read one. This is the first time both lanes are empty together, and their AND turns the lamp on.

    You can check the wiring from the old sensors. An OR of the two occupied signals was high whenever anyone was waiting. Flipping its output produced the empty-queue lamp. With the new sensors, each input has already been flipped. Moving the original output inversion through the OR changes the combining gate to AND. Keeping OR on the new signals would let the empty lane light the lamp even while a customer waited in the other lane.
- 'type': 'circuit'
  'prompt': |
    The dryer must show WAIT unless the door is closed and the filter is seated. Its new switches are $O$ (door open) and $U$ (filter unseated), each high on a fault. Probe the hidden gate that drives WAIT. Try a single fault and both faults together before you name it.
  'inputs':
  - 'O'
  - 'U'
  'gates':
  - 'id': 'g1'
    'type': 'OR'
    'in':
    - 'O'
    - 'U'
  'outputs':
    'WAIT': 'g1'
  'mode': 'mystery'
  'probes': 3
  'options':
  - 'AND'
  - 'NAND'
  - 'OR'
  - 'XOR'
  'answer': 'OR'
  'explain': |
    Imagine opening the door while leaving the filter seated. The dryer must show WAIT because the closed-door requirement has failed. The two new bits are then 1 and 0. Now close the door and pull the filter out. WAIT must still appear, this time with the new bits at 0 and 1. Either failure is enough. If both things are wrong, the dryer must also show WAIT. An **OR** gate gives exactly those three high outputs. With both parts in place, both new bits are zero and the gate clears WAIT.

    In symbols, let $D$ mean door closed and $F$ mean filter seated. Permission to run is $DF$, so WAIT is $\overline{DF}$. De Morgan’s law gives the same signal as $\overline{D}+\overline{F}$. Here the bar means negation and the plus sign means OR. The change of gate follows from the rule that a single failed requirement is enough to prevent the pair of requirements from being met.

    Keeping an AND between the inverted inputs would require two failures at once. With just the door open, for example, that gate would see 1 and 0 and incorrectly clear WAIT. XOR passes each single-fault test but clears WAIT when both faults are present. Sampling that row distinguishes XOR from the gate in the box.
- 'type': 'input'
  'prompt': |
    An audio console is quiet when neither microphone is live. It has two new wires that each read $1$ when their own microphone is muted, and each microphone is either muted or live. Which gate combines the new wires to signal quiet? Enter AND or OR.
  'answer': 'AND'
  'accept':
    'text':
    - 'AND'
    - 'AND gate'
  'explain': |
    Take one muted microphone and one live microphone. The new wires then read one and zero, yet the console still carries sound. Exchanging the microphones gives the same outcome. For the quiet signal to turn on, the first microphone must be muted and the second must also be muted. An **AND** gives one for that pair of ones and zero on each mixed pair. When both microphones are live, both mute wires read zero and the AND again correctly gives zero.

    Check from the live side of the console. An OR of the two live bits says that sound is present. Inverting that single result says that the console is quiet. Moving the inversion across the OR changes it into an AND fed by the two mute bits. Choosing OR for the mute wires would make muting either microphone sufficient, even with someone still speaking into the other live microphone.
- 'type': 'grid'
  'prompt': |
    A parcel line blocks a tray when inspection is requested ($I=1$) or its label is missing ($L=0$). CLEAR inverts that whole OR. Move the inversion through the OR and fill the two resulting AND pins for the tray shown. Keep the inspection pin first.
  'head':
  - 'Inspection (I)'
  - 'Label present (L)'
  - 'Inspection-side pin'
  - 'Label-side pin'
  'rows':
  - - '1'
    - '1'
    - '?'
    - '?'
  'values': '01'
  'answer': '01'
  'explain': |
    Write down what the two original OR inputs mean. The inspection input is $I$ itself. The missing-label input is $\overline{L}$ because a zero on the label wire means the label is absent. Moving the output negation to both OR inputs gives an AND. Its first pin receives $\overline{I}$, meaning no inspection is requested. Its second pin receives the negation of the missing-label signal, which is simply $L$, meaning a label is present.

    With the specified readings, inspection is requested and the label is present. The first pin therefore reads zero and the second reads one, in the requested order **$01$**. As a check, the AND must keep CLEAR low because the inspection request alone blocks this tray. The answer $00$ can result from flipping each of the two raw sensor bits. Apply the inversion to each actual OR input. The label signal already passes through one negation before it reaches the original gate.
- 'type': 'circuit'
  'prompt': |
    A tester numbers $PQ=00,01,10,11$ as rows $0,1,2,3$. SPEC implements $\overline{PQ}$ and PATCH implements $\overline{P}+Q$. Toggle the inputs in row order. Stop on the **first** row where the lamps disagree and leave that pair set for the check.
  'inputs':
  - 'P'
  - 'Q'
  'gates':
  - 'id': 'g1'
    'type': 'NAND'
    'in':
    - 'P'
    - 'Q'
  - 'id': 'g2'
    'type': 'NOT'
    'in':
    - 'P'
  - 'id': 'g3'
    'type': 'OR'
    'in':
    - 'g2'
    - 'Q'
  'outputs':
    'SPEC': 'g1'
    'PATCH': 'g3'
  'mode': 'target'
  'target':
    'SPEC': 1
    'PATCH': 0
  'explain': |
    On the first two rows $P$ is zero. The original pair can never have both inputs high there, so its negated AND is one. The replacement also gives one on both rows because $\overline{P}$ already supplies a one to its OR. On the next row, $P=1$ and $Q=0$. The specified AND is zero and its negation is one. The replacement sees $\overline{P}=0$ and $Q=0$, giving zero. Leave the switches at $10$, which selects **row 2**, the first disagreement.

    De Morgan’s law explains why the first two tests hide the mistake. The correct replacement would use $\overline{Q}$ on the second OR pin. You can observe the difference between $Q$ and $\overline{Q}$ at the output only when the first OR pin is zero. That requires $P=1$. Row 3 also exposes the error, so it is a plausible answer if you test the two-high case first. In the specified order row 2 has already exposed it.
- 'type': 'input'
  'prompt': |
    A drawing has $Y=\overline{(A+B)(C+\overline{D})}$. Move the outer negation inward through each gate until negations sit only on individual input wires. Cancel double negations. If only plain $A,B,C,D$ are supplied, how many one-input NOT gates does the rewritten drawing need? Enter the exact decimal count.
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    Treat each parenthesis as one input to the outer AND. Negating that AND gives the OR of two negated groups, $\overline{A+B}$ and $\overline{C+\overline{D}}$. Move the bar across the first inner OR and you get an AND fed by $\overline{A}$ and $\overline{B}$. Move the other bar across its OR and you get an AND fed by $\overline{C}$ and $D$. The second inversion on the $D$ path cancels the first. Only $A$, $B$ and $C$ need a NOT gate, giving **3 gates**.

    Check the result by describing when each original group fails. The first fails when both $A$ and $B$ are zero. The second fails when $C$ is zero and $D$ is one, since a one on $D$ clears the original $\overline{D}$. Those failure tests use three low-going conditions and one plain high condition. Counting four inverters would treat $D$ like the other three wires and reverse the required sense of the second failure test.
- 'type': 'explain'
  'prompt': |
    A technician tries to replace $\overline{AB}$ with an AND of the two inverted inputs. Use one switch setting to show them the fault. Describe the working replacement, then tell them what changes if the original bar covers an OR instead.
  'rubric':
  - |
    I chose a mixed input pair and traced both the specified and proposed outputs.
  - |
    I named the combining gate and the two wire levels that reproduce the negated AND.
  - |
    I explained why a single failed requirement is enough to raise that output.
  - |
    I gave the corresponding input and gate changes for a negated OR.
---

How can a panel tell you that a queue is empty using two signals that each say a lane is empty? Start with the original wires. Let $A$ and $B$ be one when their respective lanes hold a customer. An **OR** gives one when at least one input is one, including when both are one. A **NOT** flips a bit, so negating the output of that OR gives an empty-queue indicator. It is on in just one situation, when both lanes are empty.

Now name the two lane-empty signals $\overline{A}$ and $\overline{B}$. To light the indicator, both must be one. That calls for an **AND**, which gives one only when both inputs are one. **De Morgan’s laws** let you move a negation across a gate by swapping AND with OR and negating each input. The bar covers everything underneath it. Here the original rule is $\overline{A+B}$, and the new rule is $\overline{A}\,\overline{B}$.

Try $A=1$ and $B=0$. The original OR sees a customer and its negated output is zero. The empty signals are zero and one, so their AND also gives zero. This mixed row exposes the mistake of keeping the OR while negating both wires. That version would announce an empty queue just because one lane is empty.

The other law follows the same reasoning. A pair of requirements fails as soon as either member fails. In symbols, $\overline{AB}=\overline{A}+\overline{B}$. You can test it by meeting just one requirement and watching the failure signal stay high.

**Remember**

- Find the whole group covered by the negation.
- Exchange AND and OR as you move the negation through the gate.
- Negate each input once, canceling a pair of negations on the same signal.
