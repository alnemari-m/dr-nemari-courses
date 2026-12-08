---
title: Testing equality with the zero flag
part: true
code: DLD-10.3
course: Digital Logic Design
lecture: 10
lecture_title: An arithmetic logic unit
idea: Subtracting equal-width operands yields a zero result exactly when their bit patterns match.
youtube: ''
prev: DLD-10.2
next: DLD-10.4
tries:
- code: Question 1 of 5
  q: 'A parcel reader subtracts a four-bit reference from a four-bit tag and uses the zero flag to detect a match. For three test pairs (tag, reference), $(0,8)$, $(5,5)$ and $(9,1)$ in decimal, a probe shows $000$ on the lowest three result wires every time. For how many pairs should the four-bit zero flag be 1?

    '
  answer: '1'
  accept:
    num: 1
  explain: 'The probe is missing the result wire with weight eight. Work out all four bits for each pair before deciding whether the flag is set. For the first parcel, $0-8$ gives negative eight. Its four-bit result is $1000$, which agrees with the three low zeros on the probe. The remaining high bit keeps the zero flag low.


    The second subtraction is $5-5=0$, so its four result wires read $0000$ and the flag goes high. The last subtraction is $9-1=8$. This gives $1000$ again and leaves the flag low. Only the middle pair raises the flag, for a count of **1**. Answering 3 treats the three wires on the probe as if they showed the whole result.


    There is a quick check that uses the original tags. A four-bit subtraction keeps the remainder after wrapping in steps of sixteen. To leave zero, the difference must be zero or another multiple of sixteen. Two unsigned four-bit values can differ by at most fifteen, so equal inputs are the only way to leave four zeros. Only the two fives match here. In a parcel reader, the ALU can supply an equality signal by checking every wire of the subtraction result for zero.

    '
- code: Question 2 of 5
  q: 'A lock subtracts its five-bit key code $11111$ from each trial code. Trials 1 through 4 supply $01111$, $11110$, $11111$, $10000$, respectively. Which trial raises the zero flag? Enter the decimal trial number.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Read the lock as an equality tester. For the first trial the leftmost bit differs from the key, so subtracting the key cannot leave a zero word. In the second trial the lowest bit differs and the same reasoning applies. The third code agrees with the key at every position. Subtracting it leaves five zero bits and raises the flag. The fourth code has four low zeros where the key has ones, so the flag drops again.


    You can verify trial **3** by translating the codes into unsigned numbers. The trial values are fifteen, thirty, thirty-one and sixteen, while the key is thirty-one. Only the third subtraction gives zero. In particular, trial two leaves a difference of negative one, represented by $11111$ at this width. Seeing the key pattern again on the result wires might look promising, but the flag circuit tests the result against an all-zero word.

    '
- code: Question 3 of 5
  q: 'One device describes its five-bit tag as unsigned decimal $29$. Another describes its five-bit tag as signed two''s complement $-3$. The tags go directly to the inputs of a five-bit subtractor. What is its zero flag? Enter exactly one bit.

    '
  answer: '1'
  accept:
    text:
    - '1'
    - '0b1'
    - 0B1
  explain: 'Write the unsigned tag using five place weights. Twenty-nine uses sixteen, eight, four and one, giving $11101$. For the signed tag, start with positive three, $00011$. Flipping all five bits and adding one gives $11101$ again. The two devices put exactly the same levels on their five wires. Subtracting those two words clears every result bit, so the zero flag is $1$.


    You can also check the signed label directly on the unsigned device''s pattern. Treat the high bit as weight negative sixteen and add eight, four and one for the other set bits. The signed value comes to negative three. Predicting a low flag because twenty-nine and negative three are different integers would assume that the subtractor sees the printed labels. It receives just the two fixed-width words, and an equality test on those words uses every bit exactly as supplied.

    '
- code: Question 4 of 5
  q: 'An eight-bit subtractor feeds a zero detector built only from two-input OR gates followed by one inverter. Combine the eight result wires into one OR output before the inverter. What is the minimum number of two-input OR gates required? Enter a decimal gate count, excluding the inverter.

    '
  answer: '7'
  accept:
    num: 7
  explain: 'Pair the eight result wires and OR each pair. That uses four gates and leaves four signals, each telling you whether either of its original wires is high. Combine those signals in pairs with two more OR gates. The remaining two signals now cover four result bits each. One final OR combines them into the signal that says at least one of the eight bits is high. This construction uses $4+2+1=7$ OR gates.


    To see why that is the minimum, start with eight separate signals to combine. A two-input gate can reduce the number of separate groups by at most one. Going from eight groups to one takes at least seven such combinations. The inverter then raises the zero flag when the combined signal is low. Including it gives eight physical gates in the complete detector, but the requested count includes only the **7** OR gates.

    '
- code: Question 5 of 5
  q: 'A four-bit equality tester holds $A=0110$ and tries every four-bit $B$ once. It computes $A+\overline{B}+1$ but mistakenly reports a match whenever the final carry is high. How many trials report a match for unequal words? Enter a decimal trial count.

    '
  answer: '6'
  accept:
    num: 6
  explain: 'Read the inputs as unsigned so you can track the carry at the boundary of the four-bit word. The inverse of a four-bit value $B$ has value $15-B$. The adder''s full total is therefore $6+(15-B)+1=22-B$. A final carry appears when this total reaches sixteen or more. That happens for the seven values of $B$ from zero through six inclusive.


    Now separate actual matches from false ones. For $B=6$ the full total is sixteen, the stored difference is zero and the reported match happens to be correct. For $B=0$ through $5$ the result wires hold six down to one. All six differences are nonzero even though the carry is high. The number of false matches is **6**. An answer of seven counts every raised carry, including the successful equality test. For $B$ above six there is no carry and the faulty tester reports no match.

    '
---

If an ALU already has a subtractor, how can you use it to tell whether two codes match? Put one code on each operand input, select subtraction and look at the whole result word. Subtracting a value from itself clears every result bit. A circuit that recognizes this one pattern can report equality on a single wire.

The **difference word** is the result of $A-B$ kept at the operand width. The **zero flag** $Z$ is one when every bit of that word is zero. You can build the flag by ORing the result bits together. This gives one whenever any bit is set. Invert that signal to get a high level for a match. The carry beyond the result word has its own wire and plays no part in this test.

Could a nonzero difference wrap all the way around and look like zero? Consider two five-bit codes. Read as unsigned values, both lie between zero and thirty-one, so their difference lies between negative thirty-one and positive thirty-one. For five stored result bits to be zero, the exact difference must be a multiple of thirty-two. Only zero fits both conditions.

Try reference code $10110$ and candidate $10010$. Their values are twenty-two and eighteen. Candidate minus reference is negative four, which leaves $11100$ in five bits. The two zeros on the right might suggest a match if you check just those wires. The upper ones keep $Z$ low. Change the candidate to $10110$ and the entire difference becomes $00000$, raising $Z$.

### Remember

- Compare equal-width codes by subtracting one from the other.
- Include every result bit when forming the zero flag.
- A match is a property of the bit patterns under either signed or unsigned interpretation.
