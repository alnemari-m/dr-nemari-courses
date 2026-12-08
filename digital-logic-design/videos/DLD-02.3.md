---
'title': 'Grouping bits into hexadecimal digits'
'part': true
'code': 'DLD-02.3'
'course': 'Digital Logic Design'
'lecture': 2
'lecture_title': 'Positional number systems'
'idea': 'Starting at the right of a binary integer, each group of four bits maps to one hexadecimal digit.'
'youtube': ''
'prev': 'DLD-02.2'
'next': 'DLD-02.4'
'lab':
- 'type': 'guess'
  'prompt': |
    A six-bit cable address reads $100011$. You have room for two hex digits on the tag. Which tag would let a technician recover exactly the same address value?
  'options':
  - |
    23
  - |
    8C
  - |
    83
  'reveal': |
    Write **23** on the tag. To see what the technician will recover, give each hex digit four places. The two becomes $0010$ and the three becomes $0011$. Put the groups next to one another to get $00100011$. Cover the first two zeros and the six original bits are still in their original places, counting from the right.

    The low digit of the tag holds the ones, twos, fours, and eights places. Those belong to the final $0011$ in the address, which is why you take groups of four starting at the right edge. Taking the first four bits instead gives an eight and leaves $11$ at the end. Filling that piece out to $1100$ gives the tempting tag $\mathtt{8C}$. Decode it and you get $10001100$. The two new zeros on the right have shifted every original bit two places left, multiplying the value by four.
- 'type': 'choice'
  'prompt': |
    A cable label ends in the four bits $1100$, most significant bit first. Which single hex digit would let a technician recover those four positions from the service tag?
  'options':
  - |
    $\mathtt{B}$
  - |
    $\mathtt{C}$
  - |
    $3$
  - |
    $\mathtt{D}$
  'correct': 1
  'explain': |
    Read the cable label from the most significant bit toward the ones place. The first one contributes eight and the second contributes four. Both remaining bits are clear, so the tag digit has to represent twelve. Starting after nine, count A for ten, B for eleven, and **C for twelve**. To check it in reverse, build twelve out of the four weights. Eight and four use up the whole amount, giving back the switches $1100$.

    If you picked three, your first two switches counted as one and two. That would put the ones place at the wrong end of the label. The digit three expands to $0011$, which would light the opposite pair of switches. Picking B or D puts you one digit away in the hex alphabet. Anchoring A to ten lets you count the steps to twelve without guessing where the letters begin.
- 'type': 'bits'
  'prompt': |
    A recorder lists its channel as hex $\mathtt{6B}$. Set all eight switches in the order they should appear on a wiring drawing, with the most significant switch on the left. Each tag digit gets four positions.
  'width': 8
  'answer': '01101011'
  'show': 'none'
  'explain': |
    Give each character on the recorder four spaces on the drawing. For the first digit, six uses the weights four and two. In the order eight, four, two, one, its bits are $0110$. For the second digit, hex $\mathtt{B}$ means eleven. Choose eight, two, and one to make eleven, giving $1011$. Join the two groups in recorder order and you get **$01101011$**.

    To check the drawing, cover its right half. The first four switch positions read back as six. Cover the left half and the last four read as eleven. A seven-digit answer can look reasonable because dropping the first zero leaves the same unsigned value. On this drawing every position corresponds to a physical switch. The leading zero tells you to set the first switch low and keeps the boundary between the two groups in the right place.
- 'type': 'bits'
  'prompt': |
    Use the live hex display to dial in $\mathtt{A6}$ on the eight-switch panel. Number the positions $7$ down to $0$ from left to right. Set positions $4$ and $3$ to one, keeping the other six as they were. Submit the new pattern and read the updated tag.
  'width': 8
  'answer': '10111110'
  'show': 'hex'
  'explain': |
    Expand the display into two groups before touching the switches. Hex $\mathtt{A}$ is $1010$ in positions seven through four, and six is $0110$ in positions three through zero. Position four is the last bit of the left group. Setting it changes $1010$ to $1011$, the hex digit $\mathtt{B}$. Position three is the first bit of the right group. Setting it changes $0110$ to $1110$, the hex digit $\mathtt{E}$. Reading across gives **$\mathtt{BE}$**.

    You can check the changes within the individual digits. The left digit gains one local unit, going from ten to eleven. The right digit gains eight local units, going from six to fourteen. Changing only the right digit and reporting $\mathtt{AE}$ would miss the switch in position four. The two switches are adjacent on the panel, but the boundary between hex digits runs right between them.
- 'type': 'choice'
  'prompt': |
    A six-bit port address reads $110101$. A technician takes $1101$ from the left and fills the last pair, $01$, out to $0100$. They label the port $\mathtt{D4}$. Does that preserve the unsigned address value?
  'options':
  - |
    Yes. Each original bit was copied in order.
  - |
    No. The zeros added after the last bit change the value.
  'correct': 1
  'explain': |
    Start at the ones place of $110101$ and take the last four bits together. They are $0101$, which gives the low hex digit five. The remaining bits are $11$. Supply two leading zeros to get $0011$, giving the high hex digit three. The entry that preserves the address is $\mathtt{35}$, so the answer about $\mathtt{D4}$ is **no**.

    Check the technician's entry in the other direction. Hex $\mathtt{D}$ expands to $1101$ and four expands to $0100$. The full entry reads $11010100$, the original address with two zeros appended on the right. Appending them moves every original bit to a place worth four times as much. Saying “yes” because the six original digits are all visible misses that change in position. Even the final bit gives a quick clue. The original address ends in one and is odd, while the reconstructed address ends in zero and is even.
- 'type': 'input'
  'prompt': |
    A lighting desk shows the ten-bit fixture address $1011011110$ in binary, but the technician's patch sheet uses hexadecimal. How should this address appear on the sheet? Enter exactly three hex digits, including any leading zero if needed (for example, $\mathtt{0A7}$).
  'answer': '2DE'
  'accept':
    'text':
    - '2DE'
    - '2de'
    - '2De'
    - '2dE'
    - '0x2DE'
    - '0x2de'
    - '0x2De'
    - '0x2dE'
    - '0X2DE'
    - '0X2de'
    - '0X2De'
    - '0X2dE'
  'explain': |
    Start at the right edge of the address and take four bits at a time. The last four are $1110$. The four immediately to their left are $1101$, leaving $10$ at the front. The written order of the groups is therefore $10\,|\,1101\,|\,1110$. For the first group you can picture two extra zeros on the left, giving $0010$. Those zeros occupy higher places and add nothing to the value.

    Read each group with weights 8, 4, 2 and 1. The first gives 2. The middle group gives $8+4+1=13$, written D in hexadecimal. The last gives $8+4+2=14$, written E. Together they give **2DE**. You can check the patch sheet entry by reading back its three digits as $0010$, $1101$, and $1110$. Removing the two padding zeros recovers all ten original bits in order.

    Starting the groups at the left can lead to B78. To make that answer you would partition the first eight bits as $1011$ and $0111$, then extend the last $10$ to $1000$. Adding zeros on the right moves the original bits to higher places and multiplies the address by four. Technicians use hex on patch sheets because each digit can be traced back to a small group of address bits on a fixture.
- 'type': 'explain'
  'prompt': |
    You have to hand a technician the six-bit address $110101$ on a hex tag. Teach them how to make the tag, then show them how to detect a tag made by padding the wrong end.
  'rubric':
  - |
    I grouped four bits from the right and used leading zeros to complete the short group.
  - |
    I translated both groups in their original order and checked the tag by expanding it back to bits.
  - |
    I explained how zeros added on the right change the weights and used that to diagnose the wrong tag.
---

A cable tag has room for three characters. How can you copy the binary address $1010111001$ onto it and still recover the address? **Hexadecimal**, or hex, is a way to write a number using sixteen digit values. The symbols run from $0$ through $9$, followed by $\mathtt{A}$ through $\mathtt{F}$ for ten through fifteen. Four bits can represent that same range, so one hex digit can stand for exactly four binary positions.

A group of four bits is called a **nibble**. To find the nibbles in an integer, mark off groups of four starting at the right edge, where the ones place lives. Keep the groups in their written order. If you run out of bits in the leftmost group, use **left padding**. This means supplying just enough zeros on the left to fill that group. Each added bit contributes zero and every original bit keeps its weight.

For the tag, take $1001$ from the right, then $1011$, leaving $10$ at the left. Read the completed groups from left to right.

| Four bits | Value within group | Hex digit |
| --- | --- | --- |
| $0010$ | $2$ | $2$ |
| $1011$ | $8+2+1=11$ | $\mathtt{B}$ |
| $1001$ | $8+1=9$ | $9$ |

The tag reads $\mathtt{2B9}$. To check it, expand each digit into four bits, then drop the two padding zeros to recover the original ten positions. Where does starting at the left break down? It leaves a short group on the right. Filling that group by appending zeros moves the original ones away from the ones place and gives the tag a different address.

### Remember

- Mark groups of four from the right edge of a binary integer.
- Fill a short leftmost group with leading zeros.
- Translate each group in place using the weights $8$, $4$, $2$, and $1$.
