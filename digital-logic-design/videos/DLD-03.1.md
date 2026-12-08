---
'title': 'Reading two’s complement'
'part': true
'code': 'DLD-03.1'
'course': 'Digital Logic Design'
'lecture': 3
'lecture_title': 'Signed arithmetic'
'idea': 'In a two’s complement word, the most significant bit has the negative of its usual unsigned weight.'
'youtube': ''
'prev': 'DLD-02.4'
'next': 'DLD-03.2'
'lab':
- 'type': 'guess'
  'prompt': |
    A four-wire position display reads $+3$ at $0011$. You flip only the leftmost switch, giving $1011$. Where do you expect the pointer to land on a four-bit two’s complement scale?
  'options':
  - |
    At $-3$ ticks
  - |
    At $-5$ ticks
  - |
    At $+11$ ticks
  'reveal': |
    It lands at $-5$ ticks. Try clearing the two switches on the right for a moment. With just the leftmost switch on, the word is $1000$. On this four-bit scale that switch contributes $-8$ ticks. Turn the twos switch back on and you move up to $-6$. Turn the ones switch back on and you reach $-5$. The two switches you left alone in the original experiment still contribute the same three ticks.

    You can check the prediction by reading $1011$ as unsigned first. That gives eleven. Changing the weight assigned to the leftmost one from $+8$ to $-8$ takes sixteen away from eleven. Predicting $-3$ treats the switch like a direction arrow in front of a separate distance reading. Try that idea on $1000$ and it would give the pointer a second zero. The signed scale uses that setting for its lowest position.
- 'type': 'input'
  'prompt': |
    A cold-room thermometer reports temperature in whole degrees Celsius as a six-bit two’s complement word. Its display board receives $110101$, most significant bit first. What temperature should the board show? Enter the exact decimal number of degrees Celsius.
  'answer': '-11'
  'accept':
    'num': -11
  'explain': |
    Write the six place values under the word, starting on the right. The first five places you reach have the familiar weights 1, 2, 4, 8 and 16. The sixth place has weight $-32$ in a six-bit two’s complement word. A 1 in that place contributes an actual negative quantity to the sum.

    In $110101$ the two leftmost bits contribute $-32$ and $16$. The bit for 8 is clear, the bit for 4 is set, the bit for 2 is clear, and the bit for 1 is set. The temperature is therefore $-32+16+4+1=-11$ degrees Celsius. To check, read the same pattern as unsigned and you get 53. Changing the leading bit's weight from positive 32 to negative 32 lowers the total by 64, taking you from 53 to **$-11$**.

    A reading of $-21$ comes from treating the leftmost 1 as a minus sign in front of the value of the other five bits. That would be a different encoding. In two’s complement, turning on the leftmost bit contributes $-32$, and each of the other ones still adds its positive place value. Temperature sensing hardware can transmit readings above and below zero on the same six data lines because the display and sensor agree on those weights.
- 'type': 'input'
  'prompt': |
    A seven-bit two’s complement trim setting reads $0100101$. A technician changes only the leftmost bit to $1$. By how many counts does the setting decrease? Enter the size of the decrease as a positive decimal integer.
  'answer': '64'
  'accept':
    'num': 64
  'explain': |
    Start at the right end of the seven-bit setting. The first six places have weights $1$, $2$, $4$, $8$, $16$ and $32$. The remaining place is the sign position, with weight $-64$. Initially that position contributes zero. Setting it to one adds $-64$ to the old total. All six bits to its right stay where they are, so the size of the decrease is **64 counts**.

    You can check the change on the trim scale itself. The starting word selects $32+4+1=37$. After the change the same three positive contributions are still present, giving $-64+37=-27$. Moving from $37$ down to $-27$ takes $64$ counts. An answer of $128$ comes from comparing the unsigned and signed meanings of a word whose leading bit is already one. Here the initial contribution of that bit is zero, so the move starts at zero and ends at $-64$.
- 'type': 'bits'
  'prompt': |
    Set the five switches on a camera mount to move it $6$ steps to the left. Leftward corrections are negative, and the mount reads five-bit two’s complement with the most significant bit on the left.
  'width': 5
  'answer': '11010'
  'show': 'none'
  'explain': |
    The five available weights are $-16$, $8$, $4$, $2$ and $1$. You need a negative correction, so use the $-16$ place first. Work out how far upward you have to move from there to reach $-6$. The distance is ten steps. The $8$ and $2$ places supply exactly those steps, leaving the $4$ and $1$ places clear. In the requested order the setting is **$11010$**.

    Read the result back as an unsigned number and it is $26$. Giving its leading one a negative weight lowers the reading by $32$, which takes $26$ to $-6$. A plausible wrong entry is $10110$, made by writing a leading one followed by the ordinary binary digits for six. On this mount the leading one contributes $-16$ steps and the last four bits would add six steps. That entry would move the camera by $-10$ steps.
- 'type': 'grid'
  'prompt': |
    A four-bit two’s complement dial advances through $0110$, $0111$, $1000$ and $1001$. Compare each new reading with the one just before it. Set **Dropped?** to $1$ whenever the signed value falls, or $0$ otherwise.
  'head':
  - 'Reading reached'
  - 'Previous word'
  - 'New word'
  - 'Dropped?'
  'rows':
  - - '2'
    - '0110'
    - '0111'
    - '?'
  - - '3'
    - '0111'
    - '1000'
    - '?'
  - - '4'
    - '1000'
    - '1001'
    - '?'
  'values': '01'
  'answer': '010'
  'explain': |
    The first two readings have a clear sign bit. Their values come straight from the positive places, giving six and seven. The third reading sets the sign bit and clears all three smaller places. Its value is therefore $-8$. At the fourth reading the ones place comes back on, taking the value from $-8$ to $-7$. The comparisons give $0,1,0$ in the Dropped column. Its only one marks the arrival at **reading 3**.

    Another way to locate it is to watch the leftmost wire. While that bit stays fixed in this particular sequence, the smaller bits increase by one step. At the change from $0111$ to $1000$ the seven positive counts disappear and the sign position starts contributing another eight counts downward. Picking reading 2 would identify the last high reading before the drop. The question asks for the reading at the lower end of that step.
- 'type': 'input'
  'prompt': |
    A pointer must report every whole position from $-16$ through $+16$ ticks, including both endpoints, in two’s complement. What is the smallest word width that works? Enter the exact decimal number of bits.
  'answer': '6'
  'accept':
    'num': 6
  'explain': |
    Try five positions first. Their weights are $-16$, $8$, $4$, $2$ and $1$. With just the sign bit set you can reach the required lower endpoint exactly. To reach as far as possible in the positive direction, clear the sign bit and set everything else. That gives $8+4+2+1=15$. One more positive tick is still required, so the tempting five-bit choice fails at the upper endpoint.

    In six positions the sign weight is $-32$ and there is a positive $16$ place. The word $010000$ reaches the right endpoint and $110000$ reaches the left endpoint. The six-bit signed range covers every integer between them. You can also count the required labels. There are sixteen negative positions, sixteen positive positions and zero, for $33$ labels in all. Five bits supply only $32$ patterns. The working six-bit choice is therefore the smallest, giving **6 bits**.
- 'type': 'explain'
  'prompt': |
    A lab partner sees $1000$ on a four-bit thermometer and calls it “minus zero.” Talk them through that reading, then predict what the thermometer will show if they turn on just the ones bit as well.
  'rubric':
  - |
    I assigned weights to all four positions, including the negative weight on the left.
  - |
    I used the weights to locate $1000$ on the temperature scale.
  - |
    I explained how turning on the ones bit moves that reading by one degree.
  - |
    I identified the single pattern that actually gives zero and explained why.
---

How can the same four wires carry a position to the left of zero as easily as a position to the right? You already know how to read a four-bit unsigned word by adding the weights of its set bits. To read **two’s complement**, the signed encoding used here, change the weight of just one position. The **sign bit** is the leftmost bit. Its weight in a four-bit word is $-8$. The other positions keep their positive weights of $4$, $2$ and $1$.

Suppose a sliding scale reports $1011$ ticks. Line up the weights before attaching a direction to the reading.

| Position, left to right | First | Second | Third | Fourth |
| --- | --- | --- | --- | --- |
| Received bit | $1$ | $0$ | $1$ | $1$ |
| Contribution in ticks | $-8$ | $0$ | $2$ | $1$ |

Starting at $-8$ and moving back up by $2+1$ puts the pointer at $-5$ ticks. You can also start with the unsigned reading of $11$. Replacing a contribution of $+8$ with $-8$ lowers that reading by $16$, giving the same position. With the leftmost bit clear, there is no contribution to replace and the unsigned reading already gives the signed value.

Where does a tempting shortcut break? Reading the first bit as a minus sign in front of the remaining digits gives $-3$ for this word. Try that shortcut on $1000$. It would give a second way to write zero. The weights give that pattern a job of its own, representing $-8$, while $0000$ represents zero.

**Remember**

- Find the word width before assigning a weight to the sign bit.
- Add the positive contributions even when the sign bit is set.
- In four bits, the smallest signed value is $-8$ and the largest is $7$.
