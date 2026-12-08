---
title: Distinguishing request zero from idle
part: true
code: DLD-08.4
course: Digital Logic Design
lecture: 8
lecture_title: Routing and encoding
idea: A valid bit distinguishes an asserted request at index zero from an idle encoder that also outputs code zero.
youtube: ''
prev: DLD-08.3
next: DLD-09.1
tries:
- code: Question 1 of 5
  q: 'A help-desk panel reads an encoder that reports code zero when idle and raises its valid bit whenever a request is present. Five readings of (decimal code, valid bit) are $(0,0)$, $(0,1)$, $(2,1)$, $(0,0)$ and $(0,1)$. For how many of these readings should the lamp for help station 0 be on?

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Look at the valid bit first. In the first reading it is zero, so the code pins are showing the idle value and every station lamp should be off. The second reading has the same code on those pins, but now valid is one. There is a real request to display, and the code identifies station 0. Its lamp should light for this reading.


    In the third reading, valid is one again, but the code identifies station 2. That reading belongs to a different lamp. The fourth reading repeats the idle case, and the fifth repeats the genuine request for station 0. Only the second and fifth readings satisfy both conditions for the station 0 lamp, giving **2**. As a check, there are three valid readings altogether. Removing the one for station 2 leaves two for station 0.


    Counting every appearance of code zero gives 4. Two of those appearances happen with valid low, when there is no station to identify. Keeping the idle value on the code wires costs no station its number because the extra valid wire carries the missing piece of information. A hardware panel can use that wire to enable its lamp decoder only while a request is present.

    '
- code: Question 2 of 5
  q: 'A four-station encoder sends a three-bit word $VC_1C_0$, with active-high valid $V$ on the left and the winning index on the other two wires. It sends all zeros when idle. Station 0 now makes the only request. What word is sent? Enter exactly three bits in the stated order.

    '
  answer: '100'
  accept:
    text:
    - '100'
    - '0b100'
    - 0B100
  explain: 'Decide whether there is a request before filling in the two index positions. Station 0 really is calling, so the leftmost position must be one. There is only one caller to choose from, and its station number has two-bit representation $00$. Place those two zeros after the valid bit. The three wires together read $100$.


    A check is to imagine releasing the station''s button again. The number pins already carry the idle code, so they can stay at zero. The valid wire drops, turning the complete word back into $000$, the specified idle report. Entering $001$ could come from putting the valid bit on the right or from copying the position of the high request wire onto the output. This connector has a specified field order. The two index pins carry the number of the active station, and the separate left pin tells the reader that the number is meaningful.

    '
- code: Question 3 of 5
  q: 'An idle encoder drives valid low and code $00$. When any station calls, valid goes high and the two-bit code gives the winning station, 0 through 3. Four records give (valid, code) as $(1,11)$, $(0,00)$, $(0,10)$ and $(1,00)$. Exactly one record is impossible for this encoder. Enter its decimal position from 1 to 4.

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Read each record as a claim about the caller. The first record has valid high, so code $11$ can report station 3. The second has valid low and the specified idle code $00$. The third also has valid low, which says there is no caller, yet its code pins carry $10$. This particular encoder promises to put zeros there whenever it is idle. The two fields in that record cannot have arisen together. The fourth has valid high and code $00$, a perfectly ordinary call from station 0. The impossible record is number $3$.


    As a check, list the reports the encoder can make. There is one idle report and there are four reports with valid high, one per station. A low valid paired with $10$ appears nowhere on the list. Choosing record 4 would throw away the distinction the extra wire provides between a call from station 0 and an empty system.

    '
- code: Question 4 of 5
  q: 'A four-input encoder reports $C_1C_0=00$ when idle and the winning index otherwise. A board has access to its code pins and to raw request $R_0$. It forms a proposed valid signal by ORing $R_0$, $C_1$ and $C_0$. Will this signal correctly report request presence for every settled input combination, including simultaneous requests? Enter yes or no.

    '
  answer: 'yes'
  accept:
    text:
    - 'yes'
    - 'Yes'
    - 'YES'
  explain: 'Split the possibilities by what the encoder reports. If the winning index is 1, 2 or 3, its two-bit code contains at least one high bit. The proposed OR therefore gives one, as required for a real request. If the winner is station 0, both code pins are low. Winning requires station 0 itself to be requesting, so $R_0$ supplies the missing one. These cases cover every nonempty input, including combinations in which a second request loses to the winner.


    That leaves idle. The code is $00$ by specification and $R_0$ is low along with every request. The OR gives zero, so the answer is yes. A no answer would be correct for a board that looked at the two code pins alone. This board has exactly the additional observation needed for code zero. With that code, the level on $R_0$ separates an actual winner at index zero from idle.

    '
- code: Question 5 of 5
  q: 'Three independent four-station encoders each output code $00$ when idle. All three currently show $00$. You cannot see their individual valid bits, but a lamp wired to the OR of those bits is on. How many distinct combinations of the three individual valid bits fit the observations? Enter a decimal count of combinations.

    '
  answer: '7'
  accept:
    num: 7
  explain: 'Give each encoder two possible explanations for its zero code. It can be idle, with valid low, or it can be reporting its own station 0, with valid high. The encoders are independent, so before looking at the lamp there are $2\times2\times2=8$ combinations of valid bits. Each is physically possible by pressing or releasing the station 0 button at each encoder. The shared lamp excludes exactly one combination, the setting where all three are idle. That leaves $7$.


    You can count again by the number of encoders with valid high. Exactly one can be active in three different positions. Exactly two can be active in three ways, one for each choice of the idle encoder. All three can be active in one way. Adding those counts gives seven. An answer of 3 interprets the shared lamp as saying exactly one encoder has a caller. An OR lamp lights just as readily for two or three callers.

    '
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
