---
'title': 'Assigning binary state codes'
'part': true
'code': 'DLD-18.1'
'course': 'Digital Logic Design'
'lecture': 18
'lecture_title': 'Implementing controllers'
'idea': 'Three controller states fit in a two-bit binary state register with one unused code.'
'youtube': ''
'prev': 'DLD-17.4'
'next': 'DLD-18.2'
'lab':
- 'type': 'guess'
  'prompt': |
    A sampler must remember which of Rest, Draw and Seal it occupies, even while every input
    stays quiet. You can wire flip-flops to store a binary word and give each state its own
    word. Which is the smallest register you could use?
  'options':
  - |
    One flip-flop, by treating a low wire as the resting state.
  - |
    Three flip-flops, by giving each state its own wire.
  - |
    Two flip-flops, with one stored word left over.
  'reveal': |
    Try making the assignment card with a single switch. Put Rest beside zero and Draw beside
    one. To add Seal you would have to erase a name or let one reading mean two things.
    Changing the order of the names leaves you with the same shortage. Now add a second switch.
    For each setting of the first you have two choices for the second, giving four
    distinguishable readings in total.

    For example, assign `10` to Rest, `00` to Draw and `11` to Seal. Read the card backwards
    from any of those three patterns and you get a unique name. The fourth pattern, `01`, has
    no assigned state. Two flip-flops are therefore sufficient, and the failed one-switch card
    shows why two is the minimum. Using three flip-flops and raising one wire per state works
    too, but overlooks the possibility of naming states with combinations of switch settings.
- 'type': 'choice'
  'prompt': |
    A lifting fixture assigns `00` to Home, `10` to Grip and `11` to Lift. A technician reads
    the two state probes in the same order as the card and sees `10`. Which state should they
    record?
  'options':
  - |
    Home
  - |
    Grip
  - |
    Lift
  'correct': 1
  'explain': |
    Write the probe word beside the three entries on the assignment card. The left bit is one,
    so Home drops out straight away. Grip and Lift both use a one in that position. Read the
    right bit to settle the choice. Its zero agrees with Grip, while Lift requires a one there.
    Both observed positions therefore identify **Grip**.

    You can check by working back from the name. If the register were loaded with the code
    specified for Grip, a probe reading the two wires in their printed order would display
    exactly the observed word. A common answer is Lift because the pattern has unsigned value
    two, which suggests position two in a list numbered from zero. The designer supplies an
    explicit code for each name. The order in which the three names appear on the card has no
    effect on those assignments.
- 'type': 'bits'
  'prompt': |
    A washer uses the smallest binary register for three states. The assignment card lists
    unsigned decimal codes Fill = 2, Wash = 0 and Drain = 3. Set the two switches to the
    **unused** word and read its unsigned value. The left bit has weight two.
  'width': 2
  'answer': '01'
  'show': 'unsigned'
  'explain': |
    Work out the register width before looking for the gap. One flip-flop offers two possible
    stored values, so two states would have to share a value if you tried to fit Fill, Wash and
    Drain into one bit. Two flip-flops offer $2^2 = 4$ different patterns. That is enough room
    for all three states to have different codes, with one pattern left over.

    Write the four two-bit patterns in order. They are `00`, `01`, `10` and `11`, with unsigned
    decimal values 0 through 3. Put Wash next to `00`, Fill next to `10` and Drain next to
    `11`. The entry with no name beside it is `01`, which has decimal value **1**. A quick
    check is to cross out 2, 0 and 3 on the list of four possible decimal values. Only 1
    remains.

    An answer of 3 assumes the designer assigned codes in sequence from zero and left the
    highest code free. Here the designer chose 3 for Drain. A state code is a label, so its
    numerical position says nothing by itself about when the washer enters that state. In a
    washer controller, the logic that opens the drain valve can decode the particular pattern
    assigned to Drain.
- 'type': 'input'
  'prompt': |
    A valve controller gains a ninth operating state. Every state needs a distinct binary word
    and there are no reserved codes. What is the smallest state register width it can use?
    Enter a decimal number of bits.
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    Start at three bits because two bits give only four possible words. With three bits there
    are $2^3=8$ choices. You can assign those words to eight states one at a time, but the
    ninth state would need a word already in use. Add a fourth bit and there are $2^4=16$
    distinct words. Nine fit, and the failure at three bits proves that **4** is the smallest
    width.

    You can see where the extra bit is needed by assigning consecutive unsigned codes beginning
    at zero. The eighth state gets `111`. The ninth needs the next value, eight, written
    `1000`. Use four positions for every state in this assignment, padding the smaller values
    on the left. Answering three because the controller only gained a single state misses the
    boundary. The old eight states already used every word the three positions could hold.
- 'type': 'grid'
  'prompt': |
    A service probe hides the left bit. The assigned three-bit words are `001`, `010`, `100`,
    `101`, `110` and `111`. For each visible reading, try each value of the hidden bit. Mark
    one if the completed word belongs to a state, zero otherwise. Which readings could
    represent a pair of states? Count each indistinguishable pair once.
  'head':
  - 'Visible reading'
  - 'Possible with hidden 0'
  - 'Possible with hidden 1'
  'rows':
  - - '00'
    - '?'
    - '?'
  - - '01'
    - '?'
    - '?'
  - - '10'
    - '?'
    - '?'
  - - '11'
    - '?'
    - '?'
  'values': '01'
  'answer': '01111101'
  'explain': |
    For a visible `00`, restore the hidden bit at the left. The possibilities are `000` and
    `100`. Only the second word appears on the assignment card, so mark zero then one in the
    first row. For `01`, both `001` and `101` appear. For `10`, the list likewise contains both
    `010` and `110`. Finally, only `111` can give the visible reading `11` because `011` has no
    assigned state.

    A row with two marks gives one unordered pair of states that look identical on the probe.
    There are **two pairs**. Check by covering the first digit of each word on the card and
    looking for duplicate endings. Only `01` and `10` occur twice. Counting four mistakes the
    number of states affected for the number of distinct pairs. Observing either member of a
    pair creates the same ambiguity about its partner.
- 'type': 'input'
  'prompt': |
    An instrument needs five measurement states and two service states. In every binary state
    code the leftmost bit must be 0 for measurement and 1 for service. All codes have the same
    width. What is the smallest total width that permits distinct codes under this rule? Enter
    a decimal number of bits, including the leftmost bit.
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    Reserve the leftmost bit before assigning any names. Inside the measurement group that bit
    is fixed at zero, so the remaining positions alone have to distinguish five states. Two
    remaining bits give only four endings. Three remaining bits give eight endings, enough for
    the five measurement names and also enough to distinguish the two service names within
    their own group. Adding back the fixed group bit gives **4** bits in all.

    To check that four works, give the measurement states the words `0000` through `0100` in
    unsigned order. Give the two service states `1000` and `1001`. No code appears twice. An
    answer of three comes from putting all seven names in one pool and observing that eight
    codes are available. Exactly four of the three-bit codes begin with zero, so that pool runs
    out of permitted measurement codes while it still has unused service codes.
- 'type': 'explain'
  'prompt': |
    You hand a technician the sampler's card with `10` for Rest, `00` for Draw and `11` for
    Seal. They plan to add one to the word when the sampler moves from Rest to Draw. Use the
    probes to explain what the technician should expect and why this register has a spare
    pattern.
  'rubric':
  - |
    I showed why one bit cannot distinguish three states and counted the patterns available
    with two bits.
  - |
    I gave the unused word and showed how to recognize it on the probes.
  - |
    I predicted the stored word after the move to Draw and decoded what adding one to Rest
    would actually select.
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
