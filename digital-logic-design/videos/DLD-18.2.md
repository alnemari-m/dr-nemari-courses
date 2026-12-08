---
title: Assigning one-hot state bits
part: true
code: DLD-18.2
course: Digital Logic Design
lecture: 18
lecture_title: Implementing controllers
idea: A one-hot controller uses one flip-flop per state, with only the current state’s flip-flop set.
youtube: ''
prev: DLD-18.1
next: DLD-18.3
tries:
- code: Question 1 of 5
  q: 'A one-hot greenhouse controller has four states called Idle, Mist, Soak and Vent. It starts in Idle, and its states just after the next three rising edges are Mist, Mist and Vent. Comparing settled register outputs before and after each edge, how many individual state flip-flop changes occur in total? Count a flip-flop again if it changes on a later edge.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Give each state its own column on paper. In the starting row, put a one under Idle and zeros under Mist, Soak and Vent. In the row after the first edge, Mist must be the only column containing a one. Two entries changed between the rows. Idle fell from one to zero and Mist rose from zero to one.


    On the second edge the controller stays in Mist, so all four entries keep their values. On the third edge the controller enters Vent. This time Mist falls and Vent rises. Adding the changes for the three edges gives $2 + 0 + 2 = 4$. You can also count down the columns. Idle changes once, Mist changes twice, Soak stays low throughout and Vent changes once. The column totals give the same answer.


    An answer of 2 counts just the two times a new state becomes active. In a one-hot register, entering a different state requires clearing the bit for the state being left as well as setting the bit for the destination. Leaving both bits set would claim that the greenhouse was in two states at once. A one-hot greenhouse controller can use its Mist flip-flop output directly as a misting request.

    '
- code: Question 2 of 5
  q: 'A one-hot tester lists its five state wires from left to right as Load, Seal, Mark, Test and Eject. It currently occupies Test. What is the settled register word? Enter exactly five bits in the listed order.

    '
  answer: '00010'
  accept:
    text:
    - '00010'
    - '0b00010'
    - 0B00010
  explain: 'Draw five boxes and label them in the order in the question. Test belongs above the fourth box from the left. Put a one in that box because the tester currently occupies Test. Each other state is inactive, so put zeros under Load, Seal, Mark and Eject. The word read across the boxes is `00010`. Keeping all five positions in the answer preserves the label attached to each bit.


    To check the result, start at the right end. The rightmost wire belongs to Eject and is low. Its neighbor belongs to Test and is high. All three wires farther left must then be low to give one active state. The answer `01000` also contains exactly one high bit, so it passes a quick count of ones. Checking position reveals that it selects Seal.

    '
- code: Question 3 of 5
  q: 'A board has 12 spare flip-flops. A three-state feeder and an independent five-state cutter each need their own one-hot state register. After both registers are installed, how many of the 12 flip-flops remain free? Enter a decimal flip-flop count.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Give the feeder three named wires, one for each of its states. Each wire comes from a different flip-flop. Give the cutter five more named wires. The feeder and cutter can occupy states at the same time, so each keeps its own active bit within its own register. Together the registers use $3+5=8$ flip-flops. Subtracting that from the available twelve leaves **4** free.


    You can check the allocation by numbering the spare flip-flops. Assign positions one through three to the feeder and four through eight to the cutter. Positions nine through twelve have no assignment. An answer of ten would count just the two bits that happen to hold a one at a particular instant. Each position holding a zero also occupies a flip-flop, ready to hold a one when the corresponding machine enters that state.

    '
- code: Question 4 of 5
  q: 'A machine has five one-hot state bits, but a recorder shows only the first three. At four settled readings it displays, in order, `000`, `010`, `101` and `100`. Which reading proves the full word is invalid, regardless of the two hidden bits? Enter the decimal reading number, starting at 1.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Start by looking for a visible violation that no assignment to the hidden wires could repair. Reading 3 contains two visible ones. Even setting both hidden bits to zero leaves two states asserted. Setting either hidden bit to one makes the problem worse. That makes reading **3** decisive on its own.


    Try constructing a legal completion for each of the other readings. For `000`, let one hidden bit be one and the other zero. That gives exactly one high wire in the full register. For `010` and `100`, set both hidden bits to zero. In each case the visible one can be the sole active state. Choosing reading 1 because all the displayed bits are zero treats the recorder as if it showed the whole word. The question asks which reading proves a fault even when the hidden wires take the most favorable values.

    '
- code: Question 5 of 5
  q: 'Start with any valid five-bit one-hot state word and invert exactly one of its five bits. Across all choices of starting state and flipped bit, how many distinct invalid words can result? Count each final word once. Enter a decimal word count.

    '
  answer: '11'
  accept:
    num: 11
  explain: 'First consider flipping the active bit. That action produces `00000` from any starting state, so it contributes one distinct word. The other possibility is to flip an inactive bit. The result then has two ones. Every choice of two different positions is possible because either position could have held the original one.


    Count the two-position choices from left to right. If the leftmost one is in the first position, there are four choices for the other one. If it is in the second position, there are three choices. Continuing gives $4+3+2+1=10$ words with two ones. Add the all-zero word to get **11** invalid words. An answer of 25 counts five possible flips for each of five starting states. Several flips lead to identical words. For example, `11000` can arise from both `10000` and `01000`, but the final register reading reveals just one pattern.

    '
---

Could you tell which state a controller occupies by probing a single wire for that state? Give each state its own flip-flop. In a valid stored word exactly one flip-flop holds a one, and its position tells you which state is active. The other flip-flops hold zeros until the controller needs one of the states they represent.

A **one-hot encoding** assigns one bit position to each named state. An **active state bit** is the one in the position belonging to the current state. A **valid word** is a complete register reading that satisfies the encoding. Before reading a trace, write the state names over their bit positions. The drawing might put the first state on either end of the register.

Consider a door with the bit positions Closed, Opening, Open and Closing, in that order from left to right. Four named states require four flip-flops. Here is what you see as someone opens the door and leaves it open.

| Observation | Closed | Opening | Open | Closing |
| --- | --- | --- | --- | --- |
| Before the request | 1 | 0 | 0 | 0 |
| During travel | 0 | 1 | 0 | 0 |
| Fully open | 0 | 0 | 1 | 0 |
| Another tick while open | 0 | 0 | 1 | 0 |

In the third reading, a probe on the Open wire alone tells you that state is active, provided the register holds a valid word. Checking validity takes a look at the other wires as well. If Opening also reads one after the edge settles, the word claims two current states. Clearing all four bits when the door rests creates another problem. Closed already has its own assigned bit, and a word with no one anywhere loses that information.

### Remember

- Budget one flip-flop for each state, including a resting state.
- Read the position of the one using the stated wire order.
- Check for exactly one asserted bit in each settled register word.
