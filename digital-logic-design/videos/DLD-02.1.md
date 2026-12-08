---
title: Reading binary place values
part: true
code: DLD-02.1
course: Digital Logic Design
lecture: 2
lecture_title: Positional number systems
idea: Each bit contributes its value times the power of two assigned to its position.
youtube: ''
prev: DLD-01.4
next: DLD-02.2
tries:
- code: Question 1 of 5
  q: 'A warehouse scanner displays a bin number as the unsigned binary word $1011010$, with the rightmost bit in the ones place. Which bin number should appear on the decimal pick list? Enter the exact decimal integer.

    '
  answer: '90'
  accept:
    num: 90
  explain: 'Write a place value under each bit. Start with 1 under the rightmost bit and double the value each time you move one position to the left. Keep the zeros in place as you line up the two rows.


    | Bit, left to right | 1 | 0 | 1 | 1 | 0 | 1 | 0 |

    | --- | --- | --- | --- | --- | --- | --- | --- |

    | Place value | 64 | 32 | 16 | 8 | 4 | 2 | 1 |


    The leftmost 1 contributes 64. The next two ones contribute 16 and 8, and the last 1 contributes 2. Adding gives $64+16+8+2=90$, so the scanner is pointing you to **bin 90**. To check the size, look at the first two places alone. The bin number includes 64 and skips 32. Even if all five smaller bits were set, they could add only 31, so the answer has to fall between 64 and 95.


    The answer 45 can arise if you drop the final zero before assigning the weights. The shorter word $101101$ does represent 45. Appending a zero on its right moves every original bit into a place worth twice as much, giving $2\times45=90$. That also explains why the final zero tells you immediately that this bin number must be even. A scanner can send a bin number over a set of wires this way, with each wire carrying the bit for one place in the number.

    '
- code: Question 2 of 5
  q: 'A diagnostic display shows the six-bit unsigned word $001010$. The rightmost position is the ones place. How much does the leftmost set bit contribute to the displayed value? Enter its weight as a decimal integer.

    '
  answer: '8'
  accept:
    num: 8
  explain: 'Find the first one as you read the display from left to right. It occupies the third space in the six-bit word. To give that space its weight, work from the right end, where the weights begin at one. The second position from the right has weight two, the third has weight four, and the fourth has weight eight. That fourth position is the one you marked. Its contribution is **8**.


    Check your choice by covering the other set bit and leaving all six positions visible. What remains is $001000$, with three positions to the right of the one. Its value is $2^3=8$. An answer of ten includes the weight of the other one as well. Ten is the value of the complete diagnostic word, while the question asks for the contribution from just one position.

    '
- code: Question 3 of 5
  q: 'A parts scale shows $00110$ units. Someone copies this as $01100$, moving both set bits one place to the left. Both readings are unsigned binary with the ones place at the right. By how many units does the copy exceed the original? Enter a decimal integer.

    '
  answer: '6'
  accept:
    num: 6
  explain: 'Put the same row of weights under each five-bit reading. From left to right the weights are $16$, $8$, $4$, $2$, and $1$. The original reading selects the fours and twos places, giving $4+2=6$ units. The copy selects the eights and fours places, giving $8+4=12$ units. Subtract the original from the copy to get an increase of $12-6=6$ units.


    You can also follow the two set bits separately. Moving the one from the fours place to the eights place adds four units. Moving the one from the twos place to the fours place adds two more. Together those changes add **6** units. An answer of twelve gives the final reading on the copy. To describe how far that reading moved, you have to account for the six units the original already contained.

    '
- code: Question 4 of 5
  q: 'A smudge hides the second bit from the left on a five-bit unsigned stock tag. You can read $1\,\square\,0\,1\,0$, with the ones place at the right. The decimal stock count is $26$. What bit belongs in the covered position? Enter exactly one binary digit.

    '
  answer: '1'
  accept:
    text:
    - '1'
    - '0b1'
    - 0B1
  explain: 'Keep a space for the smudge while you line up the five weights. They read $16$, $8$, $4$, $2$, and $1$ from left to right. Among the visible bits, the ones contribute $16$ and $2$, and the two zeros contribute nothing. The part you can see therefore accounts for $18$ units. The stock sheet calls for $26$, leaving $26-18=8$ units to account for.


    The smudged position has precisely that weight. Put a **$1$** there and the value becomes $16+8+2=26$. Trying a zero leaves the total at $18$. A zero might look plausible if you count the second position from the left as the twos place and notice that the visible word already has a two. Place values grow as you move left from the right edge. On this tag the second position from the left is the eights place.

    '
- code: Question 5 of 5
  q: 'One panel reads the unsigned six-bit setting $101100$ in the intended order. A second panel reads all six positions in reverse order. Each panel treats the rightmost bit it sees as the ones place. What is the absolute difference between their displayed decimal values? Enter a decimal integer.

    '
  answer: '31'
  accept:
    num: 31
  explain: 'Give the intended setting the weights $32$, $16$, $8$, $4$, $2$, and $1$ from left to right. Its three set bits contribute $32+8+4=44$. Now reverse the order of all six bits, including the two zeros at the end. The second panel sees $001101$. With its own ones place at the right, it reads $8+4+1=13$. The two readings differ by $44-13=31$.


    For a shorter check, follow the middle two ones through the reversal. They exchange the fours and eights positions, so together they still contribute twelve. Only the original leftmost one changes the total contribution from the three ones. It moves from the $32$ place to the ones place, accounting for the entire difference of **31**. Guessing zero because both panels receive three ones misses what the positions of those ones contribute.

    '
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
