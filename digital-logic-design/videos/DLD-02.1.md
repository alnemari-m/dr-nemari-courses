---
'title': 'Reading binary place values'
'part': true
'code': 'DLD-02.1'
'course': 'Digital Logic Design'
'lecture': 2
'lecture_title': 'Positional number systems'
'idea': 'Each bit contributes its value times the power of two assigned to its position.'
'youtube': ''
'prev': 'DLD-01.4'
'next': 'DLD-02.2'
'lab':
- 'type': 'guess'
  'prompt': |
    A scale shows $00101$ for five grams. Slide both lit bits one place to the left, so it now shows $01010$. Each pattern is an unsigned number of grams. Predict the new reading before adding up the positions.
  'options':
  - |
    Five grams
  - |
    Seven grams
  - |
    Ten grams
  'reveal': |
    The scale will read **ten grams**. Look first at the lit bit on the far right of the original word. It supplied one gram. Moving it one place left puts it in a position worth two grams. The other lit bit moves from a position worth four grams into one worth eight. The new reading is the sum of the two new contributions, $8+2=10$ grams.

    Five grams would make sense if every lit bit always contributed the same amount. Seven grams would mean each of the two moves added one gram. You can see why that fails by following just the bit that used to supply four grams. Its move alone added four grams. In unsigned binary the ones place sits at the right, and each step left doubles the weight. Here both contributions double, so their sum doubles too.
- 'type': 'bits'
  'prompt': |
    A diagnostic display reads $001010$. Isolate the contribution of its leftmost **set** bit. Recreate the word, then switch off the other set bit. Leave all six positions in place and read the isolated contribution on the unsigned display.
  'width': 6
  'answer': '001000'
  'show': 'unsigned'
  'explain': |
    Find the first one as you read the display from left to right. It occupies the third space in the six-bit word. To give that space its weight, work from the right end, where the weights begin at one. The second position from the right has weight two, the third has weight four, and the fourth has weight eight. That fourth position is the one you marked. Its contribution is **8**.

    Check your choice by covering the other set bit and leaving all six positions visible. What remains is $001000$, with three positions to the right of the one. Its value is $2^3=8$. An answer of ten includes the weight of the other one as well. Ten is the value of the complete diagnostic word, while the question asks for the contribution from just one position.
- 'type': 'input'
  'prompt': |
    A warehouse scanner displays a bin number as the unsigned binary word $1011010$, with the rightmost bit in the ones place. Which bin number should appear on the decimal pick list? Enter the exact decimal integer.
  'answer': '90'
  'accept':
    'num': 90
  'explain': |
    Put a weight under each of the seven bits in $1011010$. Start at the right with one and double for every position to the left. Reading across from the left now gives weights of $64$, $32$, $16$, $8$, $4$, $2$, and $1$. The first bit is set, the second is clear, and the next two are set. Those positions contribute $64+16+8=88$. Of the last three bits only the twos bit is set, bringing the scanner's reading to **bin 90**.

    Try reading the shorter prefix $101101$. Its set bits give $32+8+4+1=45$. This explains the tempting answer of 45 if the scanner's last zero gets dropped. Putting that zero back on the right shifts every one to a weight twice as large, so the full word gives $2\times45=90$. The zero has no weight to add of its own, yet its position matters to every bit on its left.
- 'type': 'input'
  'prompt': |
    A parts scale shows $00110$ units. Someone copies this as $01100$, moving both set bits one place to the left. Both readings are unsigned binary with the ones place at the right. By how many units does the copy exceed the original? Enter a decimal integer.
  'answer': '6'
  'accept':
    'num': 6
  'explain': |
    Put the same row of weights under each five-bit reading. From left to right the weights are $16$, $8$, $4$, $2$, and $1$. The original reading selects the fours and twos places, giving $4+2=6$ units. The copy selects the eights and fours places, giving $8+4=12$ units. Subtract the original from the copy to get an increase of $12-6=6$ units.

    You can also follow the two set bits separately. Moving the one from the fours place to the eights place adds four units. Moving the one from the twos place to the fours place adds two more. Together those changes add **6** units. An answer of twelve gives the final reading on the copy. To describe how far that reading moved, you have to account for the six units the original already contained.
- 'type': 'bits'
  'prompt': |
    Repair an unsigned stock tag. From left to right you can read $1\,\square\,0\,1\,0$. The stock sheet says $26$. Set the full five-bit tag so it agrees with both the surviving marks and the count.
  'width': 5
  'answer': '11010'
  'show': 'none'
  'explain': |
    Keep a space for the smudge while you line up the five weights. They read $16$, $8$, $4$, $2$, and $1$ from left to right. Among the visible bits, the ones contribute $16$ and $2$, and the two zeros contribute nothing. The part you can see therefore accounts for $18$ units. The stock sheet calls for $26$, leaving $26-18=8$ units to account for.

    The smudged position has precisely that weight. Put a **$1$** there and the value becomes $16+8+2=26$. Trying a zero leaves the total at $18$. A zero might look plausible if you count the second position from the left as the twos place and notice that the visible word already has a two. Place values grow as you move left from the right edge. On this tag the second position from the left is the eights place.
- 'type': 'input'
  'prompt': |
    One panel reads the unsigned six-bit setting $101100$ in the intended order. A second panel reads all six positions in reverse order. Each panel treats the rightmost bit it sees as the ones place. What is the absolute difference between their displayed decimal values? Enter a decimal integer.
  'answer': '31'
  'accept':
    'num': 31
  'explain': |
    Give the intended setting the weights $32$, $16$, $8$, $4$, $2$, and $1$ from left to right. Its three set bits contribute $32+8+4=44$. Now reverse the order of all six bits, including the two zeros at the end. The second panel sees $001101$. With its own ones place at the right, it reads $8+4+1=13$. The two readings differ by $44-13=31$.

    For a shorter check, follow the middle two ones through the reversal. They exchange the fours and eights positions, so together they still contribute twelve. Only the original leftmost one changes the total contribution from the three ones. It moves from the $32$ place to the ones place, accounting for the entire difference of **31**. Guessing zero because both panels receive three ones misses what the positions of those ones contribute.
- 'type': 'explain'
  'prompt': |
    A scanner operator copies $1011010$ as $101101$ because the final zero “adds nothing.” Explain how you would read the original label and give the operator a quick way to predict the effect of losing that position.
  'rubric':
  - |
    I assigned weights from the right, doubling at each position, including zeros.
  - |
    I showed which weights give $90$ for the original label.
  - |
    I explained why removing the trailing zero moves every set bit to half its previous weight and gives $45$.
---

A scale sends $10110$ to its display. How does the display know how many grams to show? The two devices agree to use **unsigned binary**, a way to write whole numbers from zero upward using just the digits zero and one. Each bit has a **place value**, the amount a one in that position contributes to the number. A zero contributes nothing, while keeping its position in the word.

Start at the right with the ones place. Move left and double the place value at each step. You get $1$, $2$, $4$, $8$, $16$, and so on. If you number the positions from zero on the right, position $k$ has weight $2^k$. Counting from zero makes the rightmost weight $2^0=1$. A **set bit** is a bit whose value is one. To read the word, add the weights of its set bits.

Suppose each unit on the scale stands for one gram. Line up the digits with their weights before you start adding.

| Bit on the wire | $1$ | $0$ | $1$ | $1$ | $0$ |
| --- | --- | --- | --- | --- | --- |
| Place value | $16$ | $8$ | $4$ | $2$ | $1$ |
| Contribution in grams | $16$ | $0$ | $4$ | $2$ | $0$ |

The display shows $16+4+2=22$ grams. Where does skipping the zeros break down? If you squeeze those three ones together, you read $111$ and get seven grams. Removing positions changes the weights of the ones that move. To check the scale quickly, look at the rightmost zero. Every selected weight is at least two and is even, so an odd reading would signal a mistake.

### Remember

- Give the rightmost position weight one.
- Double the weight for each step to the left, including steps past zeros.
- Add only the weights under ones.
