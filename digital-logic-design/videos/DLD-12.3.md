---
title: Enumerating the decoder inputs
part: true
code: DLD-12.3
course: Digital Logic Design
lecture: 12
lecture_title: Describing combinational logic
idea: A testbench that applies BCD values zero through nine exercises every specified decimal input of the seven-segment decoder.
youtube: ''
prev: DLD-12.2
next: DLD-12.4
tries:
- code: Question 1 of 5
  q: 'A station clock''s seven-segment decoder has specified outputs for BCD digits 0 through 9. Its testbench applies the four-bit input codes for decimal values 8, 0, 3, 12, 1, 9, 5, 3, 7, 2, 15, and 4, in that order. Which single decimal value should the testbench apply next to finish exercising every specified input?

    '
  answer: '6'
  accept:
    num: 6
  explain: 'Make a row of ten boxes and label them with the digits from zero through nine. Each box stands for one input for which the decoder has a specified segment pattern. Cross off 8, 0, and 3 as you read the first three tests. Skip 12 because it falls outside the digit range. Cross off 1, 9, and 5. The next 3 reaches a box you already crossed off. Finish by marking 7 and 2, skipping 15, and marking 4.


    Reading the marked labels in order gives 0, 1, 2, 3, 4, 5, 7, 8, and 9. The gap is at 6. Applying decimal 6, represented on the four input wires by `0110`, gives the decoder a chance to produce the pattern for that last digit. The testbench can then compare that pattern with the segments expected for a six.


    Answering 10 because it comes after 9 would use another of the unused BCD codes. Four wires can carry sixteen different patterns, while a single decimal digit uses just ten of them. Repeating a digit also adds a test without covering another digit. A hardware team can use this same checklist when testing a clock display that must show every numeral correctly.

    '
- code: Question 2 of 5
  q: 'A testbench visits every four-bit input exactly once. The decoder specification assigns a seven-segment pattern only to BCD digits 0 through 9. How many visits have no required segment pattern in this specification? Enter a decimal count.

    '
  answer: '6'
  accept:
    num: 6
  explain: 'Four independent inputs give $2^4=16$ possible settings. The decimal digits use ten of those settings because the list starts at zero and includes nine. Subtract their ten visits from the sixteen visits in the sweep. That leaves six visits for which the specification supplies no required display pattern.


    You can count from the other end by writing the unused input labels as integers. They are ten, eleven, twelve, thirteen, fourteen and fifteen. A count of seven usually comes from subtracting nine from sixteen. Nine is the value on the last specified row, while ten is the number of specified rows. The simulator might show a particular combination of lit segments for each of the six extra codes. Seeing such a combination does not give you a reference pattern against which you can judge that visit.

    '
- code: Question 3 of 5
  q: 'A decoder test begins at $6\,\text{ns}$. It applies each BCD digit in ascending order and holds each vector for exactly $4\,\text{ns}$, including the final vector. At what time has the test completed all ten holds? Enter the time in whole nanoseconds.

    '
  answer: '46'
  accept:
    num: 46
  explain: 'The first vector is the code for zero and its interval runs from 6 to 10 ns. The second vector, for one, occupies the next four nanoseconds. Continue one interval per digit through nine. There are ten complete intervals, so the total time spent holding vectors is forty nanoseconds. Add the starting time to get $6+40=46$ ns at the end of the test.


    To check the endpoint, mark the start of the final vector. Nine earlier vectors have already used $9\times4=36$ ns, so digit nine first reaches the input at 42 ns. It then gets its own four nanoseconds. Answering 42 ns would count all the changes from one digit to the next, but would give the last digit no time on the input before declaring the test finished.

    '
- code: Question 4 of 5
  q: 'A technician applies `0000`, `0001`, `0010`, `0100` and `1000`, and waits for the decoder after each. Every input pin has seen both zero and one. Can the technician claim that every specified BCD input has been exercised? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'Read the patterns as whole input words. The list applies the digits zero, one, two, four and eight. Each of the four places gets its own turn as the only one, which explains the technician''s observation about the pins. The list still contains only five of the ten specified words. For example, digit three needs the ones and twos places high together, and none of the five tests creates that combination. The answer is no.


    Imagine a decoder that gives the correct segments on nine digits and displays a blank for three. It would look correct on every visit in this run because three never appears. A yes answer gives credit for seeing each input level somewhere. To exercise a truth-table row you have to apply its entire pattern at one time. Observations on individual wires at different times cannot create that test vector.

    '
- code: Question 5 of 5
  q: 'A pattern generator starts at `0000`, then repeatedly adds 3 and keeps the low four bits. Each resulting code is a visit, including a full hold for any unused BCD code. Count `0000` as visit 1. How many visits have elapsed when the generator first finishes holding every specified digit from 0 through 9 at least once? Enter a decimal count.

    '
  answer: '14'
  accept:
    num: 14
  explain: 'Follow the generator and keep a separate checklist for the digits. The first six visits give zero, three, six, nine, twelve and fifteen. Four of those are decimal digits. Adding three to fifteen gives eighteen, whose low four bits represent two. Visits seven through eleven then give two, five, eight, eleven and fourteen. The specified digits still missing at that point are one, four and seven.


    Adding three to fourteen wraps the input to one for visit twelve. The next two additions give four and seven. Seven completes the checklist on visit fourteen. You can check the count by separating the visits into the ten required digits and the four extra inputs twelve, fifteen, eleven and fourteen. An answer of ten assumes every visit advances the checklist. An answer of sixteen waits for a full cycle, even though the remaining two codes in that cycle are both unused.

    '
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
