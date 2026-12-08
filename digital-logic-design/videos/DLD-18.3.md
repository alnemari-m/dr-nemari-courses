---
'title': 'Deriving a next-state bit'
'part': true
'code': 'DLD-18.3'
'course': 'Digital Logic Design'
'lecture': 18
'lecture_title': 'Implementing controllers'
'idea': 'In a one-hot controller, ORing the conditions for all incoming transitions gives the destination state bit’s next value.'
'youtube': ''
'prev': 'DLD-18.2'
'next': 'DLD-18.4'
'lab':
- 'type': 'guess'
  'prompt': |
    Sound is one of a player's one-hot state bits. Two arrows point into Sound. Ready enters
    Sound on a high key, and Sound loops on a low key. The player is already in Sound and the
    key is low. What should a probe see on the Sound flip-flop's data pin just before the next
    edge?
  'options':
  - |
    Zero, since the Ready-to-Sound arrow is inactive.
  - |
    Zero, since a high bit already stored in Sound can hold itself through the edge.
  - |
    One, because the selected loop ends at Sound. Stored data will be sampled again.
  'reveal': |
    Put a finger on Sound and follow its low-key arrow. The tip lands back at Sound, so the
    register must still show Sound after the edge. A D flip-flop copies the level on its data
    pin when the edge arrives. For its output to stay high across this edge, that pin has to be
    high beforehand. The loop supplies a reason to drive a one even while the Ready path is
    quiet.

    Now move your finger to Ready and raise the key. The other arrow points to Sound and calls
    for the very same data value. Each arrow contributes a test of its source state together
    with its key level. Either successful test must raise the pin. Wiring only the arrival from
    Ready would let the player start playing once, then clear its Sound bit on a low key
    precisely when the drawing says to keep playing.
- 'type': 'circuit'
  'prompt': |
    These two press wires already test complete incoming transitions to Stamp. The hidden gate
    must raise the data pin for either arrival, even if a bench test forces both wires high.
    Probe once with a single arrival, then with both high. Which gate is installed?
  'inputs':
  - 'L'
  - 'R'
  'gates':
  - 'id': 'join'
    'type': 'OR'
    'in':
    - 'L'
    - 'R'
  'outputs':
    'Stamp': 'join'
  'mode': 'mystery'
  'probes': 2
  'options':
  - 'AND'
  - 'OR'
  - 'XOR'
  'answer': 'OR'
  'explain': |
    Call the two wires the left arrival and the right arrival. With both low, no arrival
    selects Stamp, so its data input should be low. Raise only the left wire and Stamp should
    load a one. The right wire alone should do the same. The bench test with both wires high
    still indicates at least one way to reach Stamp, so the required result there is also one.
    Those four cases give the truth table of **OR**.

    An AND gate would block each single arrival while waiting for the other one. That loses two
    ordinary ways of entering the state. XOR can look plausible when the two arrivals come from
    different bits of a valid one-hot register, since only one source bit is active at a time.
    Forcing both arrival wires high exposes the difference. XOR would turn off exactly where
    the stated test still requires a one.
- 'type': 'choice'
  'prompt': |
    A one-hot printer has exactly one arrow into Pack on input zero. Hold the input low and
    activate Feed, Ink, Dry and Pack in turn. The Pack data pin reads `0100`, one bit per test.
    Which state wire should feed the AND gate for that arrow?
  'options':
  - |
    Feed
  - |
    Ink
  - |
    Dry
  - |
    Pack
  'correct': 1
  'explain': |
    Write the four readings underneath the four source names. The first zero says that entering
    the test in Feed supplies no arrival at Pack. The second reading is one, and for that test
    Ink is the only high state bit. The third and fourth readings are zero when Dry and Pack
    are active. Since exactly one incoming arrow is specified for a zero input, its source must
    be **Ink**.

    Check by imagining an AND gate with the Ink state bit on one pin and the inverted external
    input on the other. During these tests the inverted input stays high, so the gate follows
    the Ink bit and reproduces all four readings. Answering Pack confuses the name on the
    flip-flop being tested with the source of the arrow. An AND term using Pack would give a
    one on the fourth test and leave the second test at zero.
- 'type': 'grid'
  'prompt': |
    A sorter's only arrows into Divert are Scan on one, Retry on zero, and a loop from Divert
    on one. Predict each path and the Divert data pin just before the edge. Test a row on the
    circuit by raising only its named state wire (S = Scan, R = Retry, D = Divert) and setting
    X to the sampled input. Start each row fresh. Count the checks that would load Divert.
  'head':
  - 'Current'
  - 'X'
  - 'Scan path'
  - 'Retry path'
  - 'Loop'
  - 'Load Divert'
  'rows':
  - - 'Scan'
    - '1'
    - '?'
    - '?'
    - '?'
    - '?'
  - - 'Retry'
    - '1'
    - '?'
    - '?'
    - '?'
    - '?'
  - - 'Divert'
    - '1'
    - '?'
    - '?'
    - '?'
    - '?'
  - - 'Retry'
    - '0'
    - '?'
    - '?'
    - '?'
    - '?'
  'values': '01'
  'answer': '1001000000110101'
  'explain': |
    In the first check, Scan and the input are both high. Its AND gate supplies one, the two
    other paths give zero, and the Divert data pin reads one. In the second check Retry is
    active, but its path requires a low input. With the input high all three paths are quiet.
    In the third check Divert itself is active and the input is high. The loop alone supplies
    one. In the fourth, Retry receives the low input it needs, so only the Retry path supplies
    one.

    Read down the data column and count the three edges that would load Divert. You can check
    the count by tracing destinations directly on the drawing. Of the four state and input
    pairs, only Retry with one has no arrowhead at Divert. A count of two usually drops the
    loop. If you disconnect that path, the controller would clear its Divert bit on the very
    edge meant to keep it there.
  'circuit':
    'inputs':
    - 'S'
    - 'R'
    - 'D'
    - 'X'
    'gates':
    - 'id': 'low'
      'type': 'NOT'
      'in':
      - 'X'
    - 'id': 'scan'
      'type': 'AND'
      'in':
      - 'S'
      - 'X'
    - 'id': 'retry'
      'type': 'AND'
      'in':
      - 'R'
      - 'low'
    - 'id': 'loop'
      'type': 'AND'
      'in':
      - 'D'
      - 'X'
    - 'id': 'arrive'
      'type': 'OR'
      'in':
      - 'scan'
      - 'retry'
    - 'id': 'next'
      'type': 'OR'
      'in':
      - 'arrive'
      - 'loop'
    'outputs':
      'Load': 'next'
- 'type': 'grid'
  'prompt': |
    Ready goes to Mark on one and stays on zero. Mark loops on zero and goes to Send on one.
    Send goes to Mark on zero and to Ready on one. Start in Ready. At each rising edge, fill
    the Mark **data pin just before the edge**, then carry the destination forward to the next
    row.
  'head':
  - 'Edge'
  - 'Sampled input'
  - 'Mark data'
  'rows':
  - - '1'
    - '1'
    - '?'
  - - '2'
    - '0'
    - '?'
  - - '3'
    - '1'
    - '?'
  - - '4'
    - '0'
    - '?'
  - - '5'
    - '0'
    - '?'
  'values': '01'
  'answer': '11011'
  'explain': |
    Mark has three ways to receive a one. Ready can send a one on input one, Mark can keep a
    one on input zero, and Send can return a one on input zero. The first edge sees Ready and
    one, so the data pin is high and the controller enters Mark. The second sees Mark and zero,
    keeping the pin high. The third sees Mark and one. This takes the exit to Send, so the Mark
    data pin is low.

    The fourth edge sees Send and zero, which brings the pin high and returns the controller to
    Mark. The final zero selects the loop again. The five data readings give `11011`. To check
    the timing, list the destinations Mark, Mark, Send, Mark and Mark. The data pin must
    already hold a one before every edge that loads Mark. Writing a leading zero would record
    the initial Mark register output instead of the data waiting to be sampled.
- 'type': 'input'
  'prompt': |
    Three different one-hot states enter Fill on input 1. Fill also loops on 0. These are the
    only arrivals. Design A uses one two-input AND per arrow and joins their outputs with
    two-input OR gates. Design B first ORs the three source bits for the input-1 arrows, tests
    input 1 once, then includes the loop. Both input polarities are free wires. How many
    two-input gates does B save over A? Enter a decimal gate count.
  'answer': '2'
  'accept':
    'num': 2
  'explain': |
    Count Design A from the arrowheads inward. Four incoming arrows need four AND gates. To
    join four results using two-input OR gates, combine two pairs and then combine the pair
    results. That takes three OR gates, bringing the total to seven.

    In Design B two OR gates combine the three source bits into one signal. An AND with the
    input then tests whether one of those three sources can enter Fill. A separate AND tests
    the Fill bit with the inverted input for its loop. One final OR joins the two possible
    arrivals. That gives five gates and a saving of $7-5=2$. As a cross-check, each design uses
    three OR gates in total. The entire saving comes from replacing three identical input-value
    tests on the separate source paths with one shared test. A saving of three would eliminate
    all three AND gates on those paths and leave no gate checking the input.
- 'type': 'explain'
  'prompt': |
    A player can enter Sound from Ready on a high key and stay in Sound on a low key. These are
    its only arrivals. Teach a builder how to wire Sound's data pin. Give them a two-edge bench
    test that would catch a missing loop connection.
  'rubric':
  - |
    I identified the source bit and key level for each incoming path, including the loop.
  - |
    I explained how AND tests each path and why OR joins the results at the data pin.
  - |
    I started in Ready, specified both key samples, and predicted the data reading and stored
    Sound bit at each edge.
---

What should you wire to the data input of a particular state flip-flop? Put a finger on that state's circle and trace every arrow whose tip reaches it. Each arrow gives one way to load a one into the flip-flop. If any one of those ways applies, the state must be active after the edge.

An **incoming transition** is an arrow that ends at the state you are building. Its **condition** is true when its source state is active and its input test succeeds. The **next-state bit** is the value waiting at the destination flip-flop's data input for the next active edge. Use AND to check the parts of each conditional arrow and OR to collect the ways of reaching the destination.

Imagine a player's Sound state. An arrow arrives from Ready when the key $k$ is one, and a loop at Sound keeps the player there while the key is zero. These are the only arrows into Sound. Write $R$ for the current Ready bit and $S$ for the current Sound bit. The data input for Sound is $D_S=(R\land k)\lor(S\land\lnot k)$.

| Current state | Key | Ready arrival | Sound loop | Data for Sound |
| --- | --- | --- | --- | --- |
| Ready | 1 | 1 | 0 | 1 |
| Sound | 0 | 0 | 1 | 1 |
| Sound | 1 | 0 | 0 | 0 |

Follow the first two rows on successive edges. The first loads Sound, and the second loads a one again so the sound continues. Leaving the loop out of your wiring makes the player fall out of Sound during that second sample. A state flip-flop samples its data input even when the intended diagram move keeps the same state.

### Remember

- Find every arrowhead at the destination, including loops.
- Use the currently stored source bit in each arrow's condition.
- OR the incoming conditions to find what the destination bit loads.
