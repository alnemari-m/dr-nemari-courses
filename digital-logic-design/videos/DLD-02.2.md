---
'title': 'Finding the unsigned range'
'part': true
'code': 'DLD-02.2'
'course': 'Digital Logic Design'
'lecture': 2
'lecture_title': 'Positional number systems'
'idea': 'An unsigned word of n bits represents every integer from zero through 2ⁿ − 1.'
'youtube': ''
'prev': 'DLD-02.1'
'next': 'DLD-02.3'
'lab':
- 'type': 'guess'
  'prompt': |
    An eight-slot tray sends its part count in an ordinary three-bit unsigned field. Empty is a valid count. What do you predict when the operator adds the eighth part?
  'options':
  - |
    The count fits exactly in three bits.
  - |
    The count needs a fourth bit.
  'reveal': |
    The eighth part is the first one that **needs a fourth bit**. Try counting with three places. The empty tray uses $000$, one part uses $001$, and seven parts light up every place, $111$. The weights are four, two, and one. With every place already lit you can report seven, and there is no unused place worth eight. Adding the eighth part would change the written count to $1000$.

    It is easy to match eight slots to eight patterns and assume the tray fits. Imagine writing a slip of paper for every possible count, starting with a slip for an empty tray. When you get to the slip marked eight, you have written nine slips. Only eight fit in a three-bit code. Counting from zero uses the first pattern before the operator has put a single part into the tray.
- 'type': 'bits'
  'prompt': |
    A ticket dispenser records the number of tickets left as an unsigned six-bit word. Zero means the roll is empty. Set the switches for the **largest** roll count the dispenser can record and read the ticket count on the live display.
  'width': 6
  'answer': '111111'
  'show': 'unsigned'
  'explain': |
    To make the largest unsigned value, put a 1 in every position. Each place has a positive weight, so replacing any of those ones with a zero could only decrease the count. The six places, from the left, are worth 32, 16, 8, 4, 2 and 1 ticket. Together they give $32+16+8+4+2+1=63$. A roll with **63 tickets** can therefore be described by the field.

    Check that boundary by looking at the next ticket. Recording 64 would require a 1 in the next place to the left and zeros in the six places you already have. The dispenser would need seven bits to display that number in ordinary unsigned binary.

    A frequent answer is 64 because six bits give $2^6=64$ distinct patterns. Count the labels on those patterns starting with the empty roll. Zero takes the first label, one takes the second, and 63 takes the sixty-fourth. Counting possible labels answers a different question from finding the largest number printed on a label. This matters when choosing the width of a hardware count field. A dispenser that must distinguish every count from empty through a full roll of 64 tickets has to represent 65 different quantities.
- 'type': 'input'
  'prompt': |
    A weather station assigns each probe a different four-bit unsigned number. Zero is a valid probe number and every pattern is available. How many probes can have distinct numbers at the same time? Enter a decimal count.
  'answer': '16'
  'accept':
    'num': 16
  'explain': |
    Each probe number has four positions, and you can choose zero or one independently in each position. That makes $2\times2\times2\times2=16$ different settings. Because the station allows every setting and needs one per probe, it can identify **16** probes at the same time.

    Write the endpoints to check what that count includes. The all-zero pattern identifies the first probe. The all-ones pattern represents $8+4+2+1=15$ and identifies the last probe. The numbers from zero through fifteen include both endpoints. You can pair them off as zero with one, two with three, and so on through fourteen with fifteen, giving eight pairs. An answer of fifteen takes the number on the last probe as the count of probes. That misses the probe you can already connect using the all-zero number.
- 'type': 'input'
  'prompt': |
    A five-bit unsigned field already holds a page count of $28$. How many more one-page increases can it record before the next increase would require a wider field? Enter a decimal count of increases.
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    Find the last value the field can hold. Five bits give $2^5=32$ patterns. With zero as the first count, the largest count is $32-1=31$. The field already holds $28$, so the available increase is $31-28=3$ pages. You can make **3** increases and still have a value that fits.

    Count the actual changes to check the boundary. The first increase takes the field to $29$, the second to $30$, and the third to $31$. The fourth would require $32$, whose binary representation has a one in the next place beyond the five available bits. An answer of four may come from counting $28$, $29$, $30$, and $31$ as four steps. Those are four readings, including the starting reading. Only the moves between successive readings add a page.
- 'type': 'grid'
  'prompt': |
    A wristband has four bits and must store the locker number printed on the door. Test the installer's claim that lockers $1$ through $16$ all fit because locker zero is unused. Build the last two numbers under their place weights. The $16$ column represents the extra position you would have to add to the band.
  'head':
  - 'Locker'
  - '16'
  - '8'
  - '4'
  - '2'
  - '1'
  'rows':
  - - '15'
    - '?'
    - '?'
    - '?'
    - '?'
    - '?'
  - - '16'
    - '?'
    - '?'
    - '?'
    - '?'
    - '?'
  'values': '01'
  'answer': '0111110000'
  'explain': |
    For locker fifteen, choose eight, four, two, and one. Together these give $15$, so the row reads $01111$ and the four positions on the band are sufficient. For locker sixteen, those same four weights still add up to only fifteen. Put a one in the new sixteens position and clear the other four. That row reads $10000$, and its first bit falls outside the wristband.

    The installer's answer should be **no**. Four bits give sixteen different patterns. The first of those patterns, $0000$, has the unsigned value zero. Leaving it unused cannot increase the highest value the other patterns can represent. You could design a different system in which a reader looks up $0000$ and opens locker sixteen. That would assign the locker a special code. This wristband has to carry the actual number on the door, so substituting that code would break the requirement.
- 'type': 'input'
  'prompt': |
    A sensor message has $12$ bits to divide between two independent unsigned fields and any spare bits. One field must store every count from $0$ through $39$ and the other every count from $0$ through $20$. Each field gets its smallest usable whole-bit width. How many bits are spare? Enter a decimal count of bits.
  'answer': '1'
  'accept':
    'num': 1
  'explain': |
    Size the first field on its own. Five bits cover zero through $31$, which leaves counts $32$ through $39$ without room. Six bits cover zero through $63$, so six is the smallest width that works. Now size the second field. Four bits stop at $15$, while five reach $31$ and can store $20$. These two fields use $6+5=11$ of the twelve bits, leaving **1** bit spare.

    You can check the allocation by counting choices. The first field needs forty patterns and the second needs twenty-one. Each field must get enough whole positions for its own set of patterns. An answer of two spare bits could come from allocating five bits to each count. The second field would have unused patterns, but those patterns belong to its five positions. They cannot extend the first field to represent $39$.
- 'type': 'explain'
  'prompt': |
    A colleague has bought a four-bit counter for a tray that can hold sixteen parts. They say the sixteen patterns cover the tray. Use the empty and full readings to explain whether the purchase meets the requirement and how you would size a counter for another tray.
  'rubric':
  - |
    I gave the number of required counts when both zero and sixteen are included.
  - |
    I showed the largest four-bit value and the pattern needed for sixteen.
  - |
    I described how to choose the smallest width whose maximum covers the required count.
---

A tray holds eight parts. Can a three-bit field show how many parts are in it, including when it is empty? The field has eight different patterns. To decide whether they suffice, start writing the quantities you need to distinguish, beginning with the empty tray.

A **word** is a group of bits you read together. Its **width** is the number of bit positions in that group. In an **unsigned range**, the first value is zero and each set bit adds its positive place value. For a three-bit word the weights are $4$, $2$, and $1$. Turn every bit off and $000$ represents zero. Turn every bit on and $111$ represents $4+2+1=7$. The patterns between those endpoints supply each intervening integer. The tray can hold one more part than this field can report.

You can see where the next value goes by writing $1000$. That new place on the left has weight eight. In general, a width of $n$ bits gives $2^n$ patterns because every added position doubles the choices. Counting up from zero gives the last pattern the value $2^n-1$. To hold this tray count you need a fourth bit, even if the tray spends most of its time partly full.

Where does “eight patterns is enough for eight parts” break down? Empty, one part, two parts, and so on through eight parts make nine different quantities. Use the largest quantity that must appear when checking a width, and remember to count zero when finding how many values a range contains.

### Remember

- An unsigned word can always represent zero.
- A width of $n$ bits gives $2^n$ distinct values and a maximum of $2^n-1$.
- Include both ends of the required range when choosing a width.
