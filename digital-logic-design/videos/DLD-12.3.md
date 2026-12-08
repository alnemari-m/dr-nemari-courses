---
'title': 'Enumerating the decoder inputs'
'part': true
'code': 'DLD-12.3'
'course': 'Digital Logic Design'
'lecture': 12
'lecture_title': 'Describing combinational logic'
'idea': 'A testbench that applies BCD values zero through nine exercises every specified decimal input of the seven-segment decoder.'
'youtube': ''
'prev': 'DLD-12.2'
'next': 'DLD-12.4'
'lab':
- 'type': 'guess'
  'prompt': |
    A testbench has held the BCD inputs for digits 0 through 8 on a station clock, once each. The board has
    room for one more test before you sign off input coverage. Which test would you spend it on?
  'options':
  - |
    Hold `1000` a second time to give the highest input pin another turn.
  - |
    Hold `1001` long enough to inspect the settled segments.
  - |
    Hold `1010` because a decimal decoder needs ten tests.
  'reveal': |
    Label ten spaces on the bench with the digits the clock must display. The nine tests already run fill
    the spaces for zero through eight. The unfilled space is nine. Its four-bit BCD code is `1001`, a one in
    the eights place and a one in the ones place. Holding that word gives the segments time to settle so you
    can inspect the pattern for the last digit.

    Try each of the other proposed tests against the same list. Another hold on `1000` returns to eight, a
    space you already filled. The word `1010` represents the integer ten on four binary wires. A single
    decimal digit in this decoder has no specified pattern for that code. Either choice would bring the test
    count to ten while leaving nine unchecked. Once all ten digit inputs have been held, you can judge the
    display by comparing what lit on each visit with its expected pattern.
- 'type': 'input'
  'prompt': |
    A second testbench sweeps all sixteen four-bit inputs exactly once. This decoder's specification assigns
    segment patterns only to BCD digits 0 through 9. How many visits in the sweep have no required segment
    pattern?
  'answer': '6'
  'accept':
    'num': 6
  'explain': |
    Four independent inputs give $2^4=16$ possible settings. The decimal digits use ten of those settings
    because the list starts at zero and includes nine. Subtract their ten visits from the sixteen visits in
    the sweep. That leaves six visits for which the specification supplies no required display pattern.

    You can count from the other end by writing the unused input labels as integers. They are ten, eleven,
    twelve, thirteen, fourteen and fifteen. A count of seven usually comes from subtracting nine from
    sixteen. Nine is the value on the last specified row, while ten is the number of specified rows. The
    simulator might show a particular combination of lit segments for each of the six extra codes. Seeing
    such a combination does not give you a reference pattern against which you can judge that visit.
- 'type': 'grid'
  'prompt': |
    The technician has held `0000`, `0001`, `0010`, `0100`, and `1000` and waited for the decoder each time.
    Every pin has seen both levels. Audit the ten required digit rows. Mark **1** if the whole input word
    was applied and **0** if that test is still missing.
  'head':
  - 'Digit'
  - 'BCD input'
  - 'Exercised?'
  'rows':
  - - '0'
    - '0000'
    - '?'
  - - '1'
    - '0001'
    - '?'
  - - '2'
    - '0010'
    - '?'
  - - '3'
    - '0011'
    - '?'
  - - '4'
    - '0100'
    - '?'
  - - '5'
    - '0101'
    - '?'
  - - '6'
    - '0110'
    - '?'
  - - '7'
    - '0111'
    - '?'
  - - '8'
    - '1000'
    - '?'
  - - '9'
    - '1001'
    - '?'
  'values': '01'
  'answer': '1110100010'
  'explain': |
    Read the patterns as whole input words. The list applies the digits zero, one, two, four and eight. Each
    of the four places gets its own turn as the only one, which explains the technician's observation about
    the pins. The list still contains only five of the ten specified words. For example, digit three needs
    the ones and twos places high together, and none of the five tests creates that combination. Five
    coverage cells must still read zero.

    Imagine a decoder that gives the correct segments on nine digits and displays a blank for three. It
    would look correct on every visit in this run because three never appears. A yes answer gives credit for
    seeing each input level somewhere. To exercise a truth-table row you have to apply its entire pattern at
    one time. Observations on individual wires at different times cannot create that test vector.
- 'type': 'input'
  'prompt': |
    A decoder test starts at 6 ns. It applies BCD digits 0 through 9 in ascending order and holds each
    vector for exactly 4 ns, including the final vector. At what time on the trace, in nanoseconds, has the
    last full hold finished?
  'answer': '46'
  'accept':
    'num': 46
  'explain': |
    The first vector is the code for zero and its interval runs from 6 to 10 ns. The second vector, for one,
    occupies the next four nanoseconds. Continue one interval per digit through nine. There are ten complete
    intervals, so the total time spent holding vectors is forty nanoseconds. Add the starting time to get
    $6+40=46$ ns at the end of the test.

    To check the endpoint, mark the start of the final vector. Nine earlier vectors have already used
    $9\times4=36$ ns, so digit nine first reaches the input at 42 ns. It then gets its own four nanoseconds.
    Answering 42 ns would count all the changes from one digit to the next, but would give the last digit no
    time on the input before declaring the test finished.
- 'type': 'bits'
  'prompt': |
    The station clock's tester applied the four-bit codes for 8, 0, 3, 12, 1, 9, 5, 3, 7, 2, 15, and 4 in
    that order. Set the input pins to the single BCD digit still missing from the log. The leftmost pin has
    weight eight.
  'width': 4
  'answer': '0110'
  'show': 'unsigned'
  'explain': |
    Make a row of ten boxes and label them with the digits from zero through nine. Each box stands for one
    input for which the decoder has a specified segment pattern. Cross off 8, 0, and 3 as you read the first
    three tests. Skip 12 because it falls outside the digit range. Cross off 1, 9, and 5. The next 3 reaches
    a box you already crossed off. Finish by marking 7 and 2, skipping 15, and marking 4.

    Reading the marked labels in order gives 0, 1, 2, 3, 4, 5, 7, 8, and 9. The gap is at 6. Applying
    decimal 6, represented on the four input wires by `0110`, gives the decoder a chance to produce the
    pattern for that last digit. The testbench can then compare that pattern with the segments expected for
    a six.

    Answering 10 because it comes after 9 would use another of the unused BCD codes. Four wires can carry
    sixteen different patterns, while a single decimal digit uses just ten of them. Repeating a digit also
    adds a test without covering another digit. A hardware team can use this same checklist when testing a
    clock display that must show every numeral correctly.
- 'type': 'input'
  'prompt': |
    A generator starts at `0000`. After each full hold it adds 3 and keeps only the four low bits. Every
    code gets a hold, including unused BCD codes. Count `0000` as visit 1. On which visit does it first
    finish holding every specified digit from 0 through 9?
  'answer': '14'
  'accept':
    'num': 14
  'explain': |
    Follow the generator and keep a separate checklist for the digits. The first six visits give zero,
    three, six, nine, twelve and fifteen. Four of those are decimal digits. Adding three to fifteen gives
    eighteen, whose low four bits represent two. Visits seven through eleven then give two, five, eight,
    eleven and fourteen. The specified digits still missing at that point are one, four and seven.

    Adding three to fourteen wraps the input to one for visit twelve. The next two additions give four and
    seven. Seven completes the checklist on visit fourteen. You can check the count by separating the visits
    into the ten required digits and the four extra inputs twelve, fifteen, eleven and fourteen. An answer
    of ten assumes every visit advances the checklist. An answer of sixteen waits for a full cycle, even
    though the remaining two codes in that cycle are both unused.
- 'type': 'explain'
  'prompt': |
    A teammate runs ten decoder tests and every observed digit looks fine. Explain how you would audit the
    input log before agreeing that every specified digit was exercised. Give a concrete example of a run
    that could look good with a digit still missing.
  'rubric':
  - |
    I identified all ten required BCD words, including both endpoints.
  - |
    I explained how repeats or unused codes can hide a missing digit in the visit count.
  - |
    I gave each digit time to settle and distinguished applying it from checking its segment pattern.
---

How do you know your seven-segment decoder has had a chance to display every decimal digit? Make the list at the input of the decoder. A decimal display has ten specified input rows. If you apply each of those rows and give the output time to settle, you can inspect a display pattern for every digit on the list.

**Binary-coded decimal (BCD)** represents one decimal digit with its four-bit binary code. A **testbench** is simulation code that drives inputs and observes a circuit. A **test vector** here is one four-bit setting that the testbench applies to the digit input. Codes from `0000` through `1001` stand for zero through nine. Four wires also support six higher codes whose segment patterns are unspecified in this decoder.

Suppose a simulated decoder settles within four nanoseconds. Give each digit five nanoseconds. In this Verilog example `digit` is the four-bit testbench signal connected to the decoder, and the simulation time unit is one nanosecond.

```verilog
integer d;
initial begin
  for (d = 0; d < 10; d = d + 1) begin
    digit = d;
    #5;
  end
end
```

At time zero the decoder receives `0000`. At $5\,\text{ns}$ it receives `0001`. The last pass drives `1001` at $45\,\text{ns}$ and leaves time to inspect the settled pattern before the loop ends. If you use `d < 9` as the loop test, the simulation still runs and each pattern you see could look right. Digit nine never reaches the decoder. Checking which inputs you applied catches that omission. Comparing the observed segments with their expected values is a separate check you can make on each visit.

### Remember

- Include both decimal endpoints, zero and nine.
- Give each vector enough time to produce a settled output.
- Count distinct specified codes when you check input coverage.
