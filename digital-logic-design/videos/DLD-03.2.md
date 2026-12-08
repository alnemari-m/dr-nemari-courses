---
'title': 'Extending a signed word'
'part': true
'code': 'DLD-03.2'
'course': 'Digital Logic Design'
'lecture': 3
'lecture_title': 'Signed arithmetic'
'idea': 'Copying the sign bit into each new high position preserves the two’s complement value.'
'youtube': ''
'prev': 'DLD-03.1'
'next': 'DLD-03.3'
'lab':
- 'type': 'guess'
  'prompt': |
    A four-bit sensor reads $1011$. A seven-bit display receives those same four wires on its right, with three spare sockets on the left. Which prefix will make both instruments show the same signed reading?
  'options':
  - |
    $000$
  - |
    $101$
  - |
    $111$
  'reveal': |
    Use $111$. Read the sensor first. Its leftmost wire contributes $-8$, and the last two wires contribute three, so the reading you want to keep is $-5$. On the wider display the old sign wire now lands in a position worth $+8$. Filling the three spare sockets with ones contributes $-64+32+16=-16$. Together with the old wire that gives $-8$ again. The last two wires add their three just as they did on the sensor.

    A second check is to widen one socket at a time. With a single new one on the left, the original sign contribution becomes $-16+8=-8$. Each further copy repeats the same trade at the next width. Zero padding would give $0001011$, which the display reads as positive eleven. Copying the first three sensor wires would also change the value. All three new sockets need the level of the original sign wire.
- 'type': 'bits'
  'prompt': |
    A six-bit depth sensor sends the two’s complement value $100101$. Its ten-bit receiver already has those six wires connected on the right. Set **only the four new high bits** so that the depth correction stays the same.
  'width': 4
  'answer': '1111'
  'show': 'none'
  'explain': |
    The source provides six wires. Align them with the six lowest positions of the receiver, which leaves four positions to fill at the top. Every one of those positions takes its value from the same source wire, the original sign bit. That wire carries one, so the four new bits read **$1111$**. The old sign bit remains in the six-bit group that follows the prefix.

    Check just the high part of the resulting value. The old sign contribution was $-32$. After wiring the receiver, the four new ones and the old sign bit together contribute $-512+256+128+64+32=-32$. The trailing bits can therefore keep exactly the same contribution as before. Using $1001$ as the prefix would copy the first four digits of the reading in order. That scheme takes values from several different wires, even though every new position needs a copy of the single wire that specifies the sign.
- 'type': 'bits'
  'prompt': |
    The wheel sensor sends a five-bit two’s complement correction of $10110$. This time you control the whole eight-bit register. Set all eight switches so the robot applies the original correction.
  'width': 8
  'answer': '11110110'
  'show': 'none'
  'explain': |
    Keep the five bits $10110$ together on the right. The move from five places to eight opens three new positions on the left. Look at the original sign bit, the 1 at the start of $10110$. Copy it into each open position. Reading the three copies followed by the original word gives **$11110110$**.

    Check what happened to the value. In five bits the leading 1 was worth $-16$ and the other set bits contributed $4+2$. The original correction was $-10$. In eight bits the sign position has moved. The four leading ones in the new word now contribute $-128+64+32+16=-16$, exactly the contribution of the old sign bit. The trailing bits still contribute six, so the controller still sees $-10$. This is why copying the sign bit works even though the weight of the sign position changes with the width.

    The word $00010110$ is a tempting answer if you are used to widening unsigned numbers. Its eight-bit sign bit is zero, and the old leading 1 now contributes positive 16. The controller would read $16+4+2=22$ and apply a correction in the opposite direction. Hardware uses sign extension when a narrow sensor reading feeds a wider arithmetic unit that must preserve its direction and size.
- 'type': 'bits'
  'prompt': |
    Work backward from the audio log. The recorder sign-extended a four-bit sample and stored $11111001$. Set its four input switches to the sample that would reproduce this entry.
  'width': 4
  'answer': '1001'
  'show': 'none'
  'explain': |
    Start at the right edge, where the recorder keeps the original ones place. Take four bits from that end and you get $1001$. There are four more bits on the left of the log entry, one for each extra position the recorder provides. All four are ones. That agrees with the sign wire of the recovered sample, so extending **$1001$** again reproduces the entire entry.

    There is a value check that also tells you whether the dividing line is in the right place. The eight-bit entry has unsigned value $249$, which becomes $249-256=-7$ when read as signed. Four-bit $1001$ gives $-8+1=-7$ too. Taking the leftmost four bits would give $1111$, or $-1$. Those four bits look like a complete negative sample on their own, but every one of them is a copy made by the recorder. The two zeros that distinguish this sample from $-1$ are both in the original four bits on the right.
- 'type': 'input'
  'prompt': |
    A six-bit two’s complement load correction is $101101$. A receiver widens it to nine bits by inserting three zeros on the left. By how many counts is the receiver’s signed reading above the intended reading? Enter the difference as a positive decimal integer.
  'answer': '64'
  'accept':
    'num': 64
  'explain': |
    Before widening, the first one contributes $-32$. The other set bits contribute $8+4+1=13$, so the intended correction is $-19$. The receiver stores $000101101$. Its sign position is clear and the original leading one now falls in a positive place worth $32$. The displayed correction is $32+13=45$. Going from the intended $-19$ to the displayed $45$ is an increase of **64 counts**.

    You can find the error without adding any of the three smaller contributions. Their places and values agree in both readings, so they cancel when you take the difference. The whole change is the move from $-32$ to $+32$, a distance of $64$. An error of $32$ would make sense if the receiver had simply lost the negative contribution. Here the offending bit still contributes, and the positive contribution it makes in its new role accounts for the other half of the error.
- 'type': 'input'
  'prompt': |
    A nine-bit signed log entry is $111011011$. It was produced by sign extension. What is the shortest original two’s complement width that could produce this exact entry? Enter the decimal number of bits.
  'answer': '7'
  'accept':
    'num': 7
  'explain': |
    Undo the extension one position at a time. You may remove the first bit when it agrees with the bit immediately to its right. The second bit then becomes the sign bit, and making a fresh copy would restore exactly what you removed. Starting with $111011011$, one removal leaves $11011011$. A second leaves $1011011$. Now the leading one is followed by zero, so the next removal would change the sign. The shortest source has **7 bits**.

    Check the point where stripping all the leading ones would go wrong. The seven-bit candidate is worth $-64+16+8+2+1=-37$. Removing its sign bit gives $011011$, which represents $27$. A six-bit signed word can only go down to $-32$, so no other six-bit choice can rescue that reading either. Of the three consecutive ones at the start of the log, two can be recreated as copies. The third must stay to tell the receiver which value to copy.
- 'type': 'explain'
  'prompt': |
    Two four-bit channels send $0101$ and $1011$. A technician wants to widen both to six bits by grounding the two spare wires. Show them what to wire for each channel and explain why the display reading survives.
  'rubric':
  - |
    I kept each four-bit word in the four rightmost positions.
  - |
    I gave the six-bit word for each channel and identified the source of its two new bits.
  - |
    I checked the negative reading by adding the high-position weights at each width.
  - |
    I explained which channel can use grounded wires and what goes wrong on the other channel.
---

A sensor sends four bits for a reading, but the display has room for seven. Which three bits go in the empty places if the display is to show the same signed number? Start by putting the original word against the right edge of the new field. That keeps its ones place in the ones column and its twos place in the twos column. The decision you have left to make concerns only the new positions on the left.

**Sign extension** means filling every new high position with a copy of the original sign bit. Try it on a four-bit reading of $1011$. The sign bit is one, so put $111$ in front of the four original bits. The display now holds $1111011$. To see why this works, track the bit that used to contribute $-8$. In the wider word that wire has weight $+8$. Together with the three new ones it contributes $-64+32+16+8=-8$. The two ones at the right still add three, leaving the reading at $-5$.

**Zero extension** means filling the new high positions with zeros. For a signed word beginning with zero, this gives exactly the copies that sign extension calls for. The shortcut breaks on the sensor reading above. Putting zeros in front gives $0001011$, which the display reads as positive eleven. You can spot the problem before doing any arithmetic because a negative input has turned into a positive display reading.

**Remember**

- Keep every original bit, including the old sign bit, in its place counting from the right.
- Fill as many positions as the increase in width requires.
- Read both words with their own signed weights to check that the value survives.
