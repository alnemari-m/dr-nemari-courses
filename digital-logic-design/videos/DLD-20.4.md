---
title: Checking transition coverage
part: true
code: DLD-20.4
course: Digital Logic Design
lecture: 20
lecture_title: A sequence detector
idea: Recording each current state and input bit in cocotb reveals which detector transitions the short test sequences exercise.
youtube: ''
prev: DLD-20.3
next: null
tries:
- code: Question 1 of 5
  q: 'A cocotb test resets an overlapping `101` detector before each of two runs, then drives `1010` in the first run and `011` in the second, left to right. The three states record no match (the reset state), a trailing `1`, or a trailing `10`. On each data edge the test logs the state just before the edge and the sampled input bit, skipping reset edges. How many of the six possible (current state, input) pairs are still untested after both runs?

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Make a table with one row per state and one column per input bit. For each sample, put a mark in the cell for the state you are leaving and the bit you are reading. In the first run, the initial 1 marks the no-match row under 1. The zero marks the `1` row under 0. The next one marks the `10` row under 1 and completes the marker. Its final one is kept for overlap, so the final zero visits the `1` row under 0 again.


    Reset puts the second run back in the no-match row. Its initial zero marks that row under 0 and leaves the state there. The following one visits the same row under 1. The last one is sampled from the `1` state, adding a mark under 1 in that row.


    | State before sample | Input 0 | Input 1 |

    | --- | --- | --- |

    | No match | Seen | Seen |

    | Trailing `1` | Seen | Seen |

    | Trailing `10` | Missing | Seen |


    Only **1** pair is missing. An answer of 0 based on having tried seven bits counts repeated visits as new coverage. Neither run supplies a zero immediately after reaching the `10` state. An engineer testing a hardware detector could add the short sequence `100` from reset to exercise that missing transition.

    '
- code: Question 2 of 5
  q: 'A cocotb test drives a zero while an overlapping `101` detector is in One. After the rising edge the state reads Ten. The coverage table has rows Empty, One and Ten for the state before the edge, and columns for the input bit. Which row should get the mark under zero for this edge? Enter Empty, One or Ten.

    '
  answer: One
  accept:
    text:
    - One
    - one
    - ONE
  explain: 'To identify the transition, stand at the tail of the arrow just before the clock samples the data. The given source state is One. From there the sampled zero extends the remembered one to a trailing `10`, so the arrow arrives at Ten. The cell that identifies what the test tried has row **One** and column zero. Its destination supplies a check on the result of trying it.


    For another check, look up what a mark under zero in row Ten would mean. It would say the detector already remembered `10` and then received a zero. That history ends in `00` and would take the detector to Empty. Picking Ten because it is easy to read after the edge would give the coverage report credit for a different arrow, one whose outcome the test never observed on this edge.

    '
- code: Question 3 of 5
  q: 'A test from reset sends `00101` to an overlapping `101` detector. Its report lists all three prefix states as visited and both input levels as driven. Does this run exercise every (source state, input) pair? Read the bits left to right and enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'Follow the samples, writing down the state before each move. Both opening zeros exercise the loop from Empty on zero. The first one exercises Empty on one. The next zero exercises One on zero, reaching Ten. The final one exercises Ten on one and completes a match. The row labels Empty, One and Ten all occur, and each of the two column labels occurs somewhere. Two cells still have no mark, One on one and Ten on zero.


    The answer is **no**. You can check it from the test length alone. There are six pairs, and five data edges can exercise at most five distinct pairs, even if nothing repeats. A yes answer usually comes from checking the state list and the input list separately. To exercise the loop in One, for example, the test has to supply a one specifically while the detector already remembers a one.

    '
- code: Question 4 of 5
  q: 'A cocotb run pauses with an overlapping `101` detector in One. Its only uncovered pairs are (One, 1) and (Ten, 0). Empty, One and Ten remember nothing, `1` and `10` respectively. What three-bit continuation covers both pairs without reset? Enter exactly three binary digits, earliest first.

    '
  answer: '100'
  accept:
    text:
    - '100'
    - '0b100'
    - 0B100
  explain: 'Start in One, where the desired input one is available immediately. Drive it to mark the first missing pair. That edge leaves the state at One because the newest one can still begin a marker. Drive zero next to reach Ten. Now the final zero is sampled from Ten and marks the second missing pair. Reading those drives in order gives `100`.


    To check uniqueness, try starting with zero instead. That takes you to Ten. A second zero could cover Ten on zero, but it would land you in Empty with only one edge left. Reaching One from Empty would use that last edge before you could exercise its loop. A second one from Ten would bring you back to One while still leaving both pairs uncovered. Choosing `010`, for example, visits both named states without ever driving the required bit from either of them.

    '
- code: Question 5 of 5
  q: 'Starting from Empty, you want one uninterrupted cocotb input sequence that exercises all six pairs in an overlapping `101` detector. Count only data edges. Empty on 0 or 1 goes to Empty or One, One on 0 or 1 goes to Ten or One, and Ten on 0 or 1 goes to Empty or One, respectively. What is the minimum sequence length? Enter a decimal bit count.

    '
  answer: '7'
  accept:
    num: 7
  explain: 'Both arrows out of Ten must be tested. Each visit to Ten lets you take just one of those arrows, and each arrow leaves Ten. From reset the only way into Ten is the zero arrow out of One. You therefore have to use (One, 0) at least twice. Six distinct pairs plus at least one repeated visit require at least seven data edges.


    To show that **7** is attainable, run `0110100` from Empty. The first two bits exercise Empty on zero and Empty on one. The third bit takes the loop in One. The fourth takes One to Ten, and the fifth exercises Ten on one. The sixth takes One to Ten for the second time, and the seventh exercises Ten on zero. That fills every cell. An answer of six counts the cells correctly but ignores the edges you must take to get back into position for the second departure from Ten.

    '
---

Your test sees the detector raise its match bit at the right time. Which arrows in the state diagram did that test actually try? For a detector with three states and a single input bit, draw a grid with a row for each state and a column for each bit. Every data sample identifies one cell. Even a sample that leaves the state unchanged exercises an arrow.

**Transition coverage** records which arrows the tests exercise. The **source state** is the state stored just before an edge processes a data bit. In **cocotb**, a Python testbench can drive the simulated inputs and record what the circuit sees. Set the input while the clock is low. Once it settles, read the state and bit as values and keep the pair for the upcoming rising edge. If `seen` is a Python set, `seen.add((state_before, bit))` keeps one entry however often you visit that cell. Skip edges used for reset.

Take a run from Empty with input `1001`. One means the state for a trailing `1` and Ten means the state for a trailing `10`.

| Sample | Source state | Input | Cell visit |
| --- | --- | --- | --- |
| 1 | Empty | 1 | First |
| 2 | One | 0 | First |
| 3 | Ten | 0 | First |
| 4 | Empty | 1 | Repeat |

Four data edges exercise three distinct arrows. Reading the updated state after the first edge would give One and put that visit in the wrong row. A separate check compares each observed result with the expected result. A cell earns its coverage mark when the test exercises it, even if that comparison uncovers an error.

### Remember

- Log the pre-edge state with the input for that same edge.
- Count each distinct pair once across the runs.
- Compare the marked cells with all six arrows, including loops.
