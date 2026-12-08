---
title: Assigning binary state codes
part: true
code: DLD-18.1
course: Digital Logic Design
lecture: 18
lecture_title: Implementing controllers
idea: Three controller states fit in a two-bit binary state register with one unused code.
youtube: ''
prev: DLD-17.4
next: DLD-18.2
tries:
- code: Question 1 of 5
  q: 'A washer uses the smallest binary state register that can represent its three states. Fill, Wash and Drain have been assigned the unsigned decimal codes 2, 0 and 3, respectively. What is the unsigned decimal value of the one unused register code?

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Work out the register width before looking for the gap. One flip-flop offers two possible stored values, so two states would have to share a value if you tried to fit Fill, Wash and Drain into one bit. Two flip-flops offer $2^2 = 4$ different patterns. That is enough room for all three states to have different codes, with one pattern left over.


    Write the four two-bit patterns in order. They are `00`, `01`, `10` and `11`, with unsigned decimal values 0 through 3. Put Wash next to `00`, Fill next to `10` and Drain next to `11`. The entry with no name beside it is `01`, which has decimal value **1**. A quick check is to cross out 2, 0 and 3 on the list of four possible decimal values. Only 1 remains.


    An answer of 3 assumes the designer assigned codes in sequence from zero and left the highest code free. Here the designer chose 3 for Drain. A state code is a label, so its numerical position says nothing by itself about when the washer enters that state. In a washer controller, the logic that opens the drain valve can decode the particular pattern assigned to Drain.

    '
- code: Question 2 of 5
  q: 'A lifting fixture assigns `00` to Home, `10` to Grip and `11` to Lift. Its two-bit state probe settles at `10`. Which state does it occupy? Enter Home, Grip or Lift.

    '
  answer: Grip
  accept:
    text:
    - Grip
    - grip
  explain: 'Write the probe word beside the three entries on the assignment card. The left bit is one, so Home drops out straight away. Grip and Lift both use a one in that position. Read the right bit to settle the choice. Its zero agrees with Grip, while Lift requires a one there. Both observed positions therefore identify **Grip**.


    You can check by working back from the name. If the register were loaded with the code specified for Grip, a probe reading the two wires in their printed order would display exactly the observed word. A common answer is Lift because the pattern has unsigned value two, which suggests position two in a list numbered from zero. The designer supplies an explicit code for each name. The order in which the three names appear on the card has no effect on those assignments.

    '
- code: Question 3 of 5
  q: 'A valve controller gains a ninth operating state. Every state needs a distinct binary word and there are no reserved codes. What is the smallest state register width it can use? Enter a decimal number of bits.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Start at three bits because two bits give only four possible words. With three bits there are $2^3=8$ choices. You can assign those words to eight states one at a time, but the ninth state would need a word already in use. Add a fourth bit and there are $2^4=16$ distinct words. Nine fit, and the failure at three bits proves that **4** is the smallest width.


    You can see where the extra bit is needed by assigning consecutive unsigned codes beginning at zero. The eighth state gets `111`. The ninth needs the next value, eight, written `1000`. Use four positions for every state in this assignment, padding the smaller values on the left. Answering three because the controller only gained a single state misses the boundary. The old eight states already used every word the three positions could hold.

    '
- code: Question 4 of 5
  q: 'A service probe accidentally hides the left bit of a three-bit state register. Six states have the distinct codes `001`, `010`, `100`, `101`, `110` and `111`. How many unordered pairs of these states become indistinguishable on the two visible wires? Enter a decimal pair count.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Copy just the right two bits of each assigned code. In the order given, the probe shows `01`, `10`, `00`, `01`, `10` and `11`. Collect equal readings. The reading `01` could come from the pair `001` and `101`. The reading `10` could come from `010` and `110`. Each of the other readings occurs just once, so the total is **2** pairs.


    Another check is to flip the hidden bit in each code beginning with zero and look for its partner in the list. Both such codes find a partner. Every ambiguous pair must contain one code beginning with zero and one beginning with one, since the two visible positions agree. An answer of four counts the individual states in the ambiguous groups. The question counts a pair just once, whichever member of it happened to produce the probe reading.

    '
- code: Question 5 of 5
  q: 'An instrument needs five measurement states and two service states. In every binary state code the leftmost bit must be 0 for measurement and 1 for service. All codes have the same width. What is the smallest total width that permits distinct codes under this rule? Enter a decimal number of bits, including the leftmost bit.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Reserve the leftmost bit before assigning any names. Inside the measurement group that bit is fixed at zero, so the remaining positions alone have to distinguish five states. Two remaining bits give only four endings. Three remaining bits give eight endings, enough for the five measurement names and also enough to distinguish the two service names within their own group. Adding back the fixed group bit gives **4** bits in all.


    To check that four works, give the measurement states the words `0000` through `0100` in unsigned order. Give the two service states `1000` and `1001`. No code appears twice. An answer of three comes from putting all seven names in one pool and observing that eight codes are available. Exactly four of the three-bit codes begin with zero, so that pool runs out of permitted measurement codes while it still has unused service codes.

    '
---

How can a controller with three named states store its position in a register made of bits? Give each name a different word. The register holds one word at a time, and the rest of the circuit reads that word using the same assignment. You can choose the words before you work out any gates.

A **state code** is the bit pattern assigned to one state. The **register width** is the number of bit positions available to store a code. An **unused code** is a pattern of that width to which the designer assigns no state. Each extra position doubles the number of possible patterns, since you can attach a zero or a one to each word you already have.

Try a sampler with the states Rest, Draw and Seal. A single bit gives you only two choices. Giving the third state either choice would make it indistinguishable from a state you already named. With two bits you have $2^2=4$ choices. Make an assignment card for the technician reading the register.

| Stored word | Meaning |
| --- | --- |
| 00 | Draw |
| 01 | Unused |
| 10 | Rest |
| 11 | Seal |

When the sampler goes from Rest to Draw, its register changes from `10` to `00`. To predict that word, look up the destination of the move and copy its code. Adding one to the old word would take you to `11`, which actually means Seal. The order of the states in a process comes from the transition rules. Choosing consecutive numbers as labels can make a table easy to read, but the hardware must still follow the specified moves.

### Remember

- Give different states different words of the same width.
- Choose the smallest width $b$ with $2^b$ at least as large as the state count.
- Mark spare patterns on the assignment card so you can recognize them in a trace.
