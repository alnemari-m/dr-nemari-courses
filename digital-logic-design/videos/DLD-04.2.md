---
title: Moving a negation through a gate
part: true
code: DLD-04.2
course: Digital Logic Design
lecture: 4
lecture_title: Boolean functions
idea: De Morgan’s laws exchange AND and OR when a negation moves from the output to both inputs.
youtube: ''
prev: DLD-04.1
next: DLD-04.3
tries:
- code: Question 1 of 5
  q: 'A dryer shows WAIT unless its door is closed and its filter is seated. You move the output negation onto the two inputs, giving one bit for “door open” and another for “filter unseated,” each 1 when its condition is true. Which single two-input gate should combine these new bits to reproduce WAIT for all four cases? Enter the gate name.

    '
  answer: OR
  accept:
    text:
    - OR
    - OR gate
  explain: 'Imagine opening the door while leaving the filter seated. The dryer must show WAIT because the closed-door requirement has failed. The two new bits are then 1 and 0. Now close the door and pull the filter out. WAIT must still appear, this time with the new bits at 0 and 1. Either failure is enough. If both things are wrong, the dryer must also show WAIT. An **OR** gate gives exactly those three high outputs. With both parts in place, both new bits are zero and the gate clears WAIT.


    In symbols, let $D$ mean door closed and $F$ mean filter seated. Permission to run is $DF$, so WAIT is $\overline{DF}$. De Morgan’s law gives the same signal as $\overline{D}+\overline{F}$. Here the bar means negation and the plus sign means OR. The change of gate follows from the rule that a single failed requirement is enough to prevent the pair of requirements from being met.


    Keeping an AND between the inverted inputs would require two failures at once. With just the door open, for example, that gate would see 1 and 0 and incorrectly clear WAIT. Panel circuits use this equivalence to combine switches whose signals already go high when a cover opens or a removable part comes loose.

    '
- code: Question 2 of 5
  q: 'An audio console is quiet when neither microphone is live. It has two new wires that each read $1$ when their own microphone is muted, and each microphone is either muted or live. Which gate combines the new wires to signal quiet? Enter AND or OR.

    '
  answer: AND
  accept:
    text:
    - AND
    - AND gate
  explain: 'Take one muted microphone and one live microphone. The new wires then read one and zero, yet the console still carries sound. Exchanging the microphones gives the same outcome. For the quiet signal to turn on, the first microphone must be muted and the second must also be muted. An **AND** gives one for that pair of ones and zero on each mixed pair. When both microphones are live, both mute wires read zero and the AND again correctly gives zero.


    Check from the live side of the console. An OR of the two live bits says that sound is present. Inverting that single result says that the console is quiet. Moving the inversion across the OR changes it into an AND fed by the two mute bits. Choosing OR for the mute wires would make muting either microphone sufficient, even with someone still speaking into the other live microphone.

    '
- code: Question 3 of 5
  q: 'A parcel line blocks a tray if inspection is requested ($I=1$) or the label is missing ($L=0$). CLEAR is the negation of that OR. After moving the negation, an AND takes the inspection-side input first and the label-side input second. For $I=1,L=1$, which two bits reach the AND? Enter exactly two binary digits in pin order.

    '
  answer: '01'
  accept:
    text:
    - '01'
    - '0b01'
    - 0B01
  explain: 'Write down what the two original OR inputs mean. The inspection input is $I$ itself. The missing-label input is $\overline{L}$ because a zero on the label wire means the label is absent. Moving the output negation to both OR inputs gives an AND. Its first pin receives $\overline{I}$, meaning no inspection is requested. Its second pin receives the negation of the missing-label signal, which is simply $L$, meaning a label is present.


    With the specified readings, inspection is requested and the label is present. The first pin therefore reads zero and the second reads one, in the requested order **$01$**. As a check, the AND must keep CLEAR low because the inspection request alone blocks this tray. The answer $00$ can result from flipping each of the two raw sensor bits. Apply the inversion to each actual OR input. The label signal already passes through one negation before it reaches the original gate.

    '
- code: Question 4 of 5
  q: 'A panel specifies $F=\overline{PQ}$. Its replacement computes $\overline{P}+Q$, with $+$ meaning OR. The tester numbers input pairs $PQ=00,01,10,11$ as rows $0,1,2,3$ respectively. Which is the first row on which the replacement disagrees with the specification? Enter the decimal row number.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'On the first two rows $P$ is zero. The original pair can never have both inputs high there, so its negated AND is one. The replacement also gives one on both rows because $\overline{P}$ already supplies a one to its OR. On the next row, $P=1$ and $Q=0$. The specified AND is zero and its negation is one. The replacement sees $\overline{P}=0$ and $Q=0$, giving zero. The first disagreement is therefore **row 2**.


    De Morgan’s law explains why the first two tests hide the mistake. The correct replacement would use $\overline{Q}$ on the second OR pin. You can observe the difference between $Q$ and $\overline{Q}$ at the output only when the first OR pin is zero. That requires $P=1$. Row 3 also exposes the error, so it is a plausible answer if you test the two-high case first. In the specified order row 2 has already exposed it.

    '
- code: Question 5 of 5
  q: 'A drawing has $Y=\overline{(A+B)(C+\overline{D})}$. Move the outer negation inward through each gate until negations sit only on individual input wires. Cancel double negations. If only plain $A,B,C,D$ are supplied, how many one-input NOT gates does the rewritten drawing need? Enter the exact decimal count.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Treat each parenthesis as one input to the outer AND. Negating that AND gives the OR of two negated groups, $\overline{A+B}$ and $\overline{C+\overline{D}}$. Move the bar across the first inner OR and you get an AND fed by $\overline{A}$ and $\overline{B}$. Move the other bar across its OR and you get an AND fed by $\overline{C}$ and $D$. The second inversion on the $D$ path cancels the first. Only $A$, $B$ and $C$ need a NOT gate, giving **3 gates**.


    Check the result by describing when each original group fails. The first fails when both $A$ and $B$ are zero. The second fails when $C$ is zero and $D$ is one, since a one on $D$ clears the original $\overline{D}$. Those failure tests use three low-going conditions and one plain high condition. Counting four inverters would treat $D$ like the other three wires and reverse the required sense of the second failure test.

    '
---

How can a panel tell you that a queue is empty using two signals that each say a lane is empty? Start with the original wires. Let $A$ and $B$ be one when their respective lanes hold a customer. An **OR** gives one when at least one input is one, including when both are one. A **NOT** flips a bit, so negating the output of that OR gives an empty-queue indicator. It is on in just one situation, when both lanes are empty.

Now name the two lane-empty signals $\overline{A}$ and $\overline{B}$. To light the indicator, both must be one. That calls for an **AND**, which gives one only when both inputs are one. **De Morgan’s laws** let you move a negation across a gate by swapping AND with OR and negating each input. The bar covers everything underneath it. Here the original rule is $\overline{A+B}$, and the new rule is $\overline{A}\,\overline{B}$.

Try $A=1$ and $B=0$. The original OR sees a customer and its negated output is zero. The empty signals are zero and one, so their AND also gives zero. This mixed row exposes the mistake of keeping the OR while negating both wires. That version would announce an empty queue just because one lane is empty.

The other law follows the same reasoning. A pair of requirements fails as soon as either member fails. In symbols, $\overline{AB}=\overline{A}+\overline{B}$. You can test it by meeting just one requirement and watching the failure signal stay high.

**Remember**

- Find the whole group covered by the negation.
- Exchange AND and OR as you move the negation through the gate.
- Negate each input once, canceling a pair of negations on the same signal.
