---
'title': 'Distinguishing request zero from idle'
'part': true
'code': 'DLD-08.4'
'course': 'Digital Logic Design'
'lecture': 8
'lecture_title': 'Routing and encoding'
'idea': 'A valid bit distinguishes an asserted request at index zero from an idle encoder that also outputs code zero.'
'youtube': ''
'prev': 'DLD-08.3'
'next': 'DLD-09.1'
'lab':
- 'type': 'guess'
  'prompt': |
    A help-desk encoder displays the winning station’s index and drives $00$ when idle. You arrive to find both index lamps dark. What can you write in the log from those two lamps alone?
  'options':
  - 'The desk is idle.'
  - 'Station 0 has won.'
  - 'Either idle or a win for station 0 fits the reading.'
  'reveal': |
    Two different entries fit the log. Start with every call button released. The desk is idle, so the index lamps read $00$. Now press only the button at station 0. The encoder has a caller and encodes the number of that station in binary. Zero in two bits is still $00$. These two bench tests produce exactly the observation you found on arrival.

    Try adding a third lamp driven by the OR of the call buttons. It stays dark during the first test and lights during the second. That lamp is a valid bit. It tells you whether the index has a winning caller behind it. Recording “idle” every time both index lamps are dark would lose a real call in the second test. Recording “station 0” every time would send someone to an empty desk in the first.
- 'type': 'bits'
  'prompt': |
    Station 0 makes the only call on a four-station encoder. Its connector reads $VC_1C_0$, with active-high valid on the left and the two-bit winning index on the right. The idle word is all zeros. Set the three connector levels for this call.
  'width': 3
  'answer': '100'
  'show': 'none'
  'explain': |
    Decide whether there is a request before filling in the two index positions. Station 0 really is calling, so the leftmost position must be one. There is only one caller to choose from, and its station number has two-bit representation $00$. Place those two zeros after the valid bit. The three wires together read $100$.

    A check is to imagine releasing the station's button again. The number pins already carry the idle code, so they can stay at zero. The valid wire drops, turning the complete word back into $000$, the specified idle report. Entering $001$ could come from putting the valid bit on the right or from copying the position of the high request wire onto the output. This connector has a specified field order. The two index pins carry the number of the active station, and the separate left pin tells the reader that the number is meaningful.
- 'type': 'grid'
  'prompt': |
    The help desk needs one lamp for **station 0**. On the board, $V$ is active-high valid and $C_1C_0$ is the winning index (zero when idle). Recreate each captured reading on the switches and record the station 0 lamp. The log lists the index in decimal.
  'head':
  - 'Reading'
  - 'Decimal index'
  - 'Valid V'
  - 'Station 0 lamp'
  'rows':
  - - 'First'
    - '0'
    - '0'
    - '?'
  - - 'Second'
    - '0'
    - '1'
    - '?'
  - - 'Third'
    - '2'
    - '1'
    - '?'
  - - 'Fourth'
    - '0'
    - '0'
    - '?'
  - - 'Fifth'
    - '0'
    - '1'
    - '?'
  'values': '01'
  'answer': '01001'
  'circuit':
    'inputs':
    - 'V'
    - 'C1'
    - 'C0'
    'gates':
    - 'id': 'g1'
      'type': 'OR'
      'in':
      - 'C1'
      - 'C0'
    - 'id': 'g2'
      'type': 'NOT'
      'in':
      - 'g1'
    - 'id': 'g3'
      'type': 'AND'
      'in':
      - 'V'
      - 'g2'
    'outputs':
      'Lamp': 'g3'
  'explain': |
    Compare the first two readings before moving to the rest of the log. Both have index zero, so the code test inside the lamp circuit succeeds twice. The valid switch is low in the first reading and high in the second. Only the second one lights the lamp. In the third reading valid stays high, but an index of two puts a one on $C_1$ and removes the station 0 selection. The last two readings repeat idle and a call from station 0. The lamp column reads $01001$, giving **two** lit readings.

    Check the count by listing the three readings with valid high. The middle one of those belongs to station 2, leaving two for station 0. Lighting the lamp on all four appearances of code zero would mix two idle reports into the help-desk log. The final AND gate prevents that by checking valid as well.
- 'type': 'input'
  'prompt': |
    An idle encoder drives valid low and code $00$. When any station calls, valid goes high and the two-bit code gives the winning station, 0 through 3. Four records give (valid, code) as $(1,11)$, $(0,00)$, $(0,10)$ and $(1,00)$. Exactly one record is impossible for this encoder. Enter its decimal position from 1 to 4.
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    Read each record as a claim about the caller. The first record has valid high, so code $11$ can report station 3. The second has valid low and the specified idle code $00$. The third also has valid low, which says there is no caller, yet its code pins carry $10$. This particular encoder promises to put zeros there whenever it is idle. The two fields in that record cannot have arisen together. The fourth has valid high and code $00$, a perfectly ordinary call from station 0. The impossible record is number $3$.

    As a check, list the reports the encoder can make. There is one idle report and there are four reports with valid high, one per station. A low valid paired with $10$ appears nowhere on the list. Choosing record 4 would throw away the distinction the extra wire provides between a call from station 0 and an empty system.
- 'type': 'choice'
  'prompt': |
    You can see raw request $R_0$ and the encoder’s two code pins. The code is $00$ at idle and gives the winning index otherwise. A board ORs $R_0,C_1,C_0$ to recover valid. Which verdict covers every settled input, including simultaneous requests?
  'options':
  - 'No. If station 0 loses to another caller, its high request makes valid incorrectly stay high.'
  - 'No. A win by station 0 has two low code pins, so the proposed valid signal misses that call.'
  - 'Yes. A nonzero winner raises a code pin, a win by station 0 raises its request wire, and idle clears all three.'
  'correct': 2
  'explain': |
    Split the possibilities by what the encoder reports. If the winning index is 1, 2 or 3, its two-bit code contains at least one high bit. The proposed OR therefore gives one, as required for a real request. If the winner is station 0, both code pins are low. Winning requires station 0 itself to be requesting, so $R_0$ supplies the missing one. These cases cover every nonempty input, including combinations in which a second request loses to the winner.

    That leaves idle. The code is $00$ by specification and $R_0$ is low along with every request. The OR gives zero, so the answer is yes. A no answer would be correct for a board that looked at the two code pins alone. This board has exactly the additional observation needed for code zero. With that code, the level on $R_0$ separates an actual winner at index zero from idle.
- 'type': 'input'
  'prompt': |
    Three independent four-station encoders each output code $00$ when idle. All three currently show $00$. You cannot see their individual valid bits, but a lamp wired to the OR of those bits is on. How many distinct combinations of the three individual valid bits fit the observations? Enter a decimal count of combinations.
  'answer': '7'
  'accept':
    'num': 7
  'explain': |
    Give each encoder two possible explanations for its zero code. It can be idle, with valid low, or it can be reporting its own station 0, with valid high. The encoders are independent, so before looking at the lamp there are $2\times2\times2=8$ combinations of valid bits. Each is physically possible by pressing or releasing the station 0 button at each encoder. The shared lamp excludes exactly one combination, the setting where all three are idle. That leaves $7$.

    You can count again by the number of encoders with valid high. Exactly one can be active in three different positions. Exactly two can be active in three ways, one for each choice of the idle encoder. All three can be active in one way. Adding those counts gives seven. An answer of 3 interprets the shared lamp as saying exactly one encoder has a caller. An OR lamp lights just as readily for two or three callers.
- 'type': 'explain'
  'prompt': |
    A display sometimes sends a technician to station 0 when nobody called. Explain how to use the encoder’s valid and index wires to drive the station lamp, and give a pair of bench tests that distinguish the two meanings of $00$.
  'rubric':
  - 'I described an idle test and a real station 0 call that put the same levels on the index pins.'
  - 'I traced the valid bit in each test back to the presence or absence of a request.'
  - 'I stated when the station 0 lamp should light and checked a valid call from a different station.'
---

A request display reads $00$. Is station 0 calling, or has everyone gone home? If the encoder puts zero on its code pins when idle, those two situations look identical at the display. Watching the pins longer cannot resolve the question if the inputs stay as they are. A separate wire can tell the display when the code has a caller behind it.

The **index code** is the binary number of the winning request line whenever at least one request is present. **Idle** means all request lines are low. A **valid bit** is a separate signal that goes high when any request is asserted. With active-high requests, an OR across all request inputs produces exactly that bit. Check valid first, then use the index to identify the caller when valid is high.

Take four stations numbered 0 through 3, with the larger index winning when several stations call. Read the request wires in the order $R_3R_2R_1R_0$. The encoder in this example drives code $00$ when idle.

| Requests | Valid | Code | Display |
| --- | --- | --- | --- |
| $0000$ | $0$ | $00$ | Blank |
| $0001$ | $1$ | $00$ | Station 0 |
| $0101$ | $1$ | $10$ | Station 2 |

The first caller changes only the valid wire. When station 2 joins station 0, the code changes and valid stays high. Treating the code pins themselves as a test for a caller loses the entire middle row. A working display can feed valid to the enable of a decoder. The decoder then lights station 0 on the middle row and leaves every station dark on the first.

**Remember**

- Raise valid whenever any request is present.
- With valid high, zero is a real station index.
- With valid low, show the idle indication.
