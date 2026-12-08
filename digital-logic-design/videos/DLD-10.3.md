---
'title': 'Testing equality with the zero flag'
'part': true
'code': 'DLD-10.3'
'course': 'Digital Logic Design'
'lecture': 10
'lecture_title': 'An arithmetic logic unit'
'idea': 'Subtracting equal-width operands yields a zero result exactly when their bit patterns match.'
'youtube': ''
'prev': 'DLD-10.2'
'next': 'DLD-10.4'
'lab':
- 'type': 'guess'
  'prompt': |
    A four-bit parcel reader subtracts a reference from a tag. The probe on the **lowest three** result
    wires reads $000$. The fourth probe lead is still in your hand. Can you tell whether the tag matches?
  'options':
  - |
    Yes. Three zero wires already prove a match.
  - |
    Only if I also know the final carry.
  - |
    I need to probe the fourth result wire.
  'reveal': |
    Try two tags against a reference of one. A tag of one gives a difference of zero, so the four wires
    show $0000$. A tag of nine gives a difference of eight and the wires show $1000$. The three attached
    leads read exactly the same in both experiments. The spare lead distinguishes them immediately. Only
    the first tag matches the reference.

    Checking final carry also leaves these two tags tied. In four bits the inverse of one is fourteen. The
    adder that performs subtraction forms one plus fourteen plus one on the first trial and nine plus
    fourteen plus one on the second. Both totals reach sixteen and raise carry. Only the first leaves all
    four result wires low. The zero flag joins all four result wires with OR and inverts that signal, so
    one high anywhere in the word rules out a match.
- 'type': 'choice'
  'prompt': |
    A lock subtracts its five-bit key $11111$ from each trial code. Pick the trial on which you expect the
    zero flag to light.
  'options':
  - |
    Trial 1 with code $01111$.
  - |
    Trial 2 with code $11110$.
  - |
    Trial 3 with code $11111$.
  - |
    Trial 4 with code $10000$.
  'correct': 2
  'explain': |
    Read the lock as an equality tester. For the first trial the leftmost bit differs from the key, so
    subtracting the key cannot leave a zero word. In the second trial the lowest bit differs and the same
    reasoning applies. The third code agrees with the key at every position. Subtracting it leaves five
    zero bits and raises the flag. The fourth code has four low zeros where the key has ones, so the flag
    drops again.

    You can verify trial **3** by translating the codes into unsigned numbers. The trial values are
    fifteen, thirty, thirty-one and sixteen, while the key is thirty-one. Only the third subtraction gives
    zero. In particular, trial two leaves a difference of negative one, represented by $11111$ at this
    width. Seeing the key pattern again on the result wires might look promising, but the flag circuit
    tests the result against an all-zero word.
- 'type': 'grid'
  'prompt': |
    The parcel reader subtracts reference from tag in four bits. The detector shown takes the top result
    bit and the OR of the three low bits (**AnyLow**). For each parcel, restore the missing top probe
    reading and set the zero flag. Count the flags you raise.
  'circuit':
    'inputs':
    - 'Top'
    - 'AnyLow'
    'gates':
    - 'id': 'any'
      'type': 'OR'
      'in':
      - 'Top'
      - 'AnyLow'
    - 'id': 'z'
      'type': 'NOT'
      'in':
      - 'any'
    'outputs':
      'Z': 'z'
  'head':
  - 'Tag (decimal)'
  - 'Reference (decimal)'
  - 'Low three bits'
  - 'Top bit'
  - 'Z'
  'rows':
  - - '0'
    - '8'
    - '000'
    - '?'
    - '?'
  - - '5'
    - '5'
    - '000'
    - '?'
    - '?'
  - - '9'
    - '1'
    - '000'
    - '?'
    - '?'
  'values': '01'
  'answer': '100110'
  'explain': |
    The probe is missing the result wire with weight eight. Work out all four bits for each pair before
    deciding whether the flag is set. For the first parcel, $0-8$ gives negative eight. Its four-bit
    result is $1000$, which agrees with the three low zeros on the probe. The remaining high bit keeps the
    zero flag low.

    The second subtraction is $5-5=0$, so its four result wires read $0000$ and the flag goes high. The
    last subtraction is $9-1=8$. This gives $1000$ again and leaves the flag low. Only the middle pair
    raises the flag, for a count of **1**. Answering 3 treats the three wires on the probe as if they
    showed the whole result.

    There is a quick check that uses the original tags. A four-bit subtraction keeps the remainder after
    wrapping in steps of sixteen. To leave zero, the difference must be zero or another multiple of
    sixteen. Two unsigned four-bit values can differ by at most fifteen, so equal inputs are the only way
    to leave four zeros. Only the two fives match here. In a parcel reader, the ALU can supply an equality
    signal by checking every wire of the subtraction result for zero.
- 'type': 'grid'
  'prompt': |
    One device labels its five-bit tag unsigned $29$. Another labels its tag signed $-3$ in two's
    complement. Set the five physical wires for each label. In the last cell set the flag for subtracting
    one tag from the other.
  'head':
  - 'Device label'
  - 'Bit 4'
  - 'Bit 3'
  - 'Bit 2'
  - 'Bit 1'
  - 'Bit 0'
  - 'Z for the pair'
  'rows':
  - - 'Unsigned 29'
    - '?'
    - '?'
    - '?'
    - '?'
    - '?'
    - '—'
  - - 'Signed −3'
    - '?'
    - '?'
    - '?'
    - '?'
    - '?'
    - '?'
  'values': '01'
  'answer': '11101111011'
  'explain': |
    Write the unsigned tag using five place weights. Twenty-nine uses sixteen, eight, four and one, giving
    $11101$. For the signed tag, start with positive three, $00011$. Flipping all five bits and adding one
    gives $11101$ again. The two devices put exactly the same levels on their five wires. Subtracting
    those two words clears every result bit, so the zero flag is $1$.

    You can also check the signed label directly on the unsigned device's pattern. Treat the high bit as
    weight negative sixteen and add eight, four and one for the other set bits. The signed value comes to
    negative three. Predicting a low flag because twenty-nine and negative three are different integers
    would assume that the subtractor sees the printed labels. It receives just the two fixed-width words,
    and an equality test on those words uses every bit exactly as supplied.
- 'type': 'input'
  'prompt': |
    Build the detector for an eight-bit difference word. Combine all eight result wires using only
    two-input OR gates, then invert the final signal once. What is the minimum number of **OR gates**?
    Exclude the inverter.
  'answer': '7'
  'accept':
    'num': 7
  'explain': |
    Pair the eight result wires and OR each pair. That uses four gates and leaves four signals, each
    telling you whether either of its original wires is high. Combine those signals in pairs with two more
    OR gates. The remaining two signals now cover four result bits each. One final OR combines them into
    the signal that says at least one of the eight bits is high. This construction uses $4+2+1=7$ OR
    gates.

    To see why that is the minimum, start with eight separate signals to combine. A two-input gate can
    reduce the number of separate groups by at most one. Going from eight groups to one takes at least
    seven such combinations. The inverter then raises the zero flag when the combined signal is low.
    Including it gives eight physical gates in the complete detector, but the requested count includes
    only the **7** OR gates.
- 'type': 'input'
  'prompt': |
    A faulty equality tester raises “match” whenever $A+\overline{B}+1$ has a final carry. Hold the
    four-bit word $A=0110$ and try each four-bit $B$ once. How many **unequal** trials does it report as
    matches?
  'answer': '6'
  'accept':
    'num': 6
  'explain': |
    Read the inputs as unsigned so you can track the carry at the boundary of the four-bit word. The
    inverse of a four-bit value $B$ has value $15-B$. The adder's full total is therefore
    $6+(15-B)+1=22-B$. A final carry appears when this total reaches sixteen or more. That happens for the
    seven values of $B$ from zero through six inclusive.

    Now separate actual matches from false ones. For $B=6$ the full total is sixteen, the stored
    difference is zero and the reported match happens to be correct. For $B=0$ through $5$ the result
    wires hold six down to one. All six differences are nonzero even though the carry is high. The number
    of false matches is **6**. An answer of seven counts every raised carry, including the successful
    equality test. For $B$ above six there is no carry and the faulty tester reports no match.
- 'type': 'explain'
  'prompt': |
    A technician wants to move the lock's match lead from the zero flag to final carry. Pick two trials,
    one equal and one unequal, to show what would go wrong. Explain why checking every difference bit
    works even when the subtraction wraps.
  'rubric':
  - |
    I worked two same-width examples with equal carry readings and different match decisions.
  - |
    I described how OR followed by inversion checks every stored result bit.
  - |
    I used the word width to explain why two distinct codes cannot differ by a whole wrap.
---

If an ALU already has a subtractor, how can you use it to tell whether two codes match? Put one code on each operand input, select subtraction and look at the whole result word. Subtracting a value from itself clears every result bit. A circuit that recognizes this one pattern can report equality on a single wire.

The **difference word** is the result of $A-B$ kept at the operand width. The **zero flag** $Z$ is one when every bit of that word is zero. You can build the flag by ORing the result bits together. This gives one whenever any bit is set. Invert that signal to get a high level for a match. The carry beyond the result word has its own wire and plays no part in this test.

Could a nonzero difference wrap all the way around and look like zero? Consider two five-bit codes. Read as unsigned values, both lie between zero and thirty-one, so their difference lies between negative thirty-one and positive thirty-one. For five stored result bits to be zero, the exact difference must be a multiple of thirty-two. Only zero fits both conditions.

Try reference code $10110$ and candidate $10010$. Their values are twenty-two and eighteen. Candidate minus reference is negative four, which leaves $11100$ in five bits. The two zeros on the right might suggest a match if you check just those wires. The upper ones keep $Z$ low. Change the candidate to $10110$ and the entire difference becomes $00000$, raising $Z$.

### Remember

- Compare equal-width codes by subtracting one from the other.
- Include every result bit when forming the zero flag.
- A match is a property of the bit patterns under either signed or unsigned interpretation.
