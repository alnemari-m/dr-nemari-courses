---
title: Deciding which histories share a state
part: true
code: DLD-17.1
course: Digital Logic Design
lecture: 17
lecture_title: Finite-state models
idea: Two input histories can share a state if their outputs agree for every possible continuation.
youtube: ''
prev: DLD-16.4
next: DLD-17.2
tries:
- code: Question 1 of 5
  q: 'A recycling kiosk starts with zero credits, adds one per can, and issues a voucher as soon as it has three credits, spending all three. An idle input holds the credits and issues nothing. Four input histories from startup contain 1, 2, 4 and 7 cans respectively, each followed by an idle input. What is the smallest number of states these four histories can end in if histories sharing a state must issue vouchers on the same steps for every possible continuation?

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Work out what the next customer inherits. After one can the kiosk has one credit. After two it has two credits. Four cans have already paid for one voucher and left one credit. Seven cans have paid for two vouchers and also left one credit. The final idle input leaves all four balances as they were.


    The histories of one, four and seven cans can all share a state. Give any two of them the same next input. An idle leaves both balances at one, and a can takes both balances to two. They issue the same output and still have equal balances. You can repeat that argument one input at a time for as long as the continuation lasts. The vouchers issued before the final idle have already gone to customers.


    Try merging the two-credit history into that group. A single additional can makes the two-credit kiosk issue a voucher, while the one-credit kiosk just adds a credit. That one continuation separates the histories, so the minimum for the four given histories is **2**. Answering 1 because all four kiosks are quiet on the final idle overlooks what the next can reveals. A physical kiosk can use its credit register to remember exactly how far the customer is from the next voucher.

    '
- code: Question 2 of 5
  q: 'A headset selector accepts L, R or T. L and R select that ear and produce output zero. T leaves the selection alone and outputs one if the right ear is selected. Can the histories `LRR` and `RLR` share a state for every future key sequence? Enter yes or no.

    '
  answer: 'yes'
  accept:
    text:
    - 'yes'
    - 'Yes'
  explain: 'Read each history to the last selection. The final R in the first history selects the right ear. The final R in the second history selects that same ear, even though the previous key there was L. If T comes next, both selectors report one and keep the right ear selected. If L comes next, both report zero and select the left ear. R likewise gives both a zero output and the same right selection.


    After any one of the three keys, the selections still agree. That lets you use exactly the same reasoning at the following key, however long the test lasts. The answer is **yes**. Answering no because the last two keys differ would make sense for a headset that reports a double tap. This selector has no command that can ask whether the last R was a repeat.

    '
- code: Question 3 of 5
  q: 'A two-stage delay holds the last two sampled bits, oldest on the left. Each new sample first reports the oldest stored bit, then discards it and appends the new input. Two histories leave the words `01` and `00`. What is the shortest common continuation that can make the reports differ, measured as a decimal number of new samples?

    '
  answer: '2'
  accept:
    num: 2
  explain: 'On the first new sample, look at the left position of each stored word. Both contain zero there, so both reports must be zero. Write a one for the first new input as a trial. The words then become `11` and `01`. On the second new sample their left positions give different reports, one and zero. Either choice of the second input works because its value is appended after that report.


    This gives both halves of a shortest-length argument. The matching left positions rule out every continuation of length one. The trial supplies a continuation of length **2** that succeeds. You can also trace the original right position through the delay. It takes one shift to bring that position to the front and one more sample to report it. An answer of one confuses a difference visible inside the register with a difference visible at the report output.

    '
- code: Question 4 of 5
  q: 'A reader reports one on each sample that completes `001` in its input stream. One history is `10`, the other is `11`. Which numbered continuation gives different report sequences when appended to both histories? Read left to right. Trial 1 is `1`, trial 2 is `00`, trial 3 is `01`, and trial 4 is `10`. Enter the decimal trial number.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Start each trial with fresh copies of the two histories. A single one gives the endings `101` and `111`, so trial 1 gives equal reports. In trial 2 both new bits are zero. A report of one needs a one at the end of the marker, so neither sample in that trial can produce a hit.


    In trial **3**, the new zero leaves two zeros at the end of the first stream. The same zero leaves `10` at the end of the second stream. The new one therefore completes `001` only in the first stream. The two report sequences are `01` and `00`. In trial 4 the initial one fails in both streams just as it did in trial 1, and the final zero cannot complete the marker. Choosing trial 2 because it supplies the two zeros of the marker stops the comparison before any output can reveal that preparation.

    '
- code: Question 5 of 5
  q: 'At each tick a lamp first reports one if any of the previous three samples is one. It then shifts in the new bit. Consider all eight possible three-bit histories, oldest bit on the left. How many unordered pairs of distinct histories can share a state for every future input sequence? Enter a decimal pair count.

    '
  answer: '7'
  accept:
    num: 7
  explain: 'Feed zeros to see how long the lamp can keep reporting an old one. Word `000` gives no high reports. Word `100` gives one. The two words ending in `10` give two high reports. The four words ending in `1` give three. Histories from different groups therefore have a continuation that separates them.


    Within each group, the most recent one is in the same position, or both words are empty of ones. Any older one drops out first and cannot extend the light. A new zero ages the most recent one equally in both words, and a new one takes its place in both. That proves sharing works within a group for arbitrary future inputs. The two singletons contribute no pairs. The group of two contributes one, and the group of four contributes $3+2+1=6$, giving **7** pairs. An answer of four counts groups, including groups too small to supply a pair.

    '
---

How much of an input stream does a circuit need to remember to tell you when a switch changes position? Imagine keeping a notebook of every switch reading. At the next sample you use just the last line. Two notebooks can disagree on every earlier line and still tell you exactly the same thing about the next change.

A **history** is the sequence of inputs the circuit has already seen. A **continuation** is a sequence of inputs you might give it from this point on. A **state** records enough about the history to determine how the circuit responds from here. To decide whether two histories can share a state, give both the same continuation and compare their outputs at each step. They can share if the outputs agree for every possible continuation.

Try histories `001` and `111`, read from left to right. Both leave the switch at one. Now supply `101`. The first new reading repeats the saved one, so the change indicator gives zero. The next reading changes from one to zero, then the final reading changes from zero to one. Both notebooks therefore predict `011`. To cover other continuations, look at one step. Starting with equal saved bits and receiving the same new bit gives equal change indications. It also leaves the same new bit in both notebooks. You can repeat that argument for as many steps as you like.

Where does a shortcut break? Histories `00` and `11` both end with a repeated reading, so both last reported “no change.” Append a single one. Only the first history now reports a change.

### Remember

- Compare outputs starting from the point where you want to merge histories.
- One continuation with different outputs rules out a shared state.
- To justify sharing, show what stays equal after either possible next input.
