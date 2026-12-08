---
'title': 'Taking a cofactor'
'part': true
'code': 'DLD-07.1'
'course': 'Digital Logic Design'
'lecture': 7
'lecture_title': 'Building with multiplexers'
'idea': 'Fixing one input at zero or one gives a cofactor expressed in the remaining inputs.'
'youtube': ''
'prev': 'DLD-06.4'
'next': 'DLD-07.2'
'lab':
- 'type': 'guess'
  'prompt': |
    A paint booth runs its fan when the door is closed and either the spray gun or the manual switch is on. Tape the manual switch **on**. Which switch can still change the fan by itself?
  'options':
  - 'Only the door switch'
  - 'Only the spray gun'
  - 'Either the door switch or the spray gun'
  'reveal': |
    Leave the gun idle and close the door. The manual switch already supplies a request for air, so the fan starts. Squeeze the gun and release it again. The request stays high through both moves. Now open the door. Even with the manual request still present, the fan stops. Only the door switch can change the fan while the manual switch is taped on.

    You can check the prediction by making two piles of cases. Every case with the door open gives a stopped fan. Every case with the door closed gives a running fan, whichever way the gun is set. That smaller rule is the **one cofactor** for the manual switch. Crossing the manual switch out of the original rule would leave the gun in charge of asking for air. That predicts a stopped fan behind a closed door with the gun idle, the very first setting we tried.
- 'type': 'grid'
  'prompt': |
    Hold the reading light’s wall switch at $P=0$. Either the wall switch or the desk switch $Q$ can light the lamp. Fill the two lamp cells as you move the desk switch.
  'head':
  - 'Wall P'
  - 'Desk Q'
  - 'Lamp'
  'rows':
  - - '0'
    - '0'
    - '?'
  - - '0'
    - '1'
    - '?'
  'values': '01'
  'answer': '01'
  'explain': |
    Start with the desk switch off. Both switches are now off, so neither one supplies the condition that lights the lamp. Write a zero in the first row. Leave the wall switch where it is and turn on the desk switch. One switch is enough to light the lamp, so the second row gets a one. Reading the two entries in the order the question gives produces $01$.

    You can check both entries by substituting into the OR rule. Putting zero on one input of an OR gate makes its output follow the other input. The desk switch visits zero and one, so the output makes the same two visits. Writing $00$ would mean that holding the wall switch off also disables the desk switch. That would make sense for two switches that both have to be on. Here either switch can turn on the light by itself.
- 'type': 'grid'
  'prompt': |
    The museum alarm sounds if the case door is open ($D=1$) with the service key out ($K=0$), or if it senses vibration ($V=1$). Set $K=1$ on the board and leave it there. Try the four $DV$ settings and fill the alarm column. Which row numbers would a technician circle?
  'head':
  - 'DV row'
  - 'Door D'
  - 'Vibration V'
  - 'Alarm'
  'rows':
  - - '0'
    - '0'
    - '0'
    - '?'
  - - '1'
    - '0'
    - '1'
    - '?'
  - - '2'
    - '1'
    - '0'
    - '?'
  - - '3'
    - '1'
    - '1'
    - '?'
  'values': '01'
  'answer': '0101'
  'circuit':
    'inputs':
    - 'D'
    - 'K'
    - 'V'
    'gates':
    - 'id': 'g1'
      'type': 'NOT'
      'in':
      - 'K'
    - 'id': 'g2'
      'type': 'AND'
      'in':
      - 'D'
      - 'g1'
    - 'id': 'g3'
      'type': 'OR'
      'in':
      - 'g2'
      - 'V'
    'outputs':
      'Alarm': 'g3'
  'explain': |
    Hold the service key in and try the open door with no vibration. The key inverter now supplies zero to the door’s AND gate. Even opening the door fully leaves that gate low. Tap the vibration input and watch the final OR gate. Vibration reaches it on its own wire and can still sound the alarm. Closing the door during vibration leaves the alarm on.

    Across the four rows the alarm therefore copies the vibration bit, giving $0101$. Circle rows **1 and 3**. You can check the row numbers without the drawing. Vibration occupies the units place in $DV$, so each row ending in one must ring. Circling row 2 as well would let an open door sound the alarm during service even with both inputs to the final OR gate low. Pulling the key back out would enable that door path again.
- 'type': 'input'
  'prompt': |
    A tester numbers its original rows by the word $ABCD$, with $A$ the high bit. After fixing $C=0$, it labels the reduced rows by $ABD$. Which original row supplies the output for reduced row $ABD=101$? Enter one decimal row number from 0 to 15.
  'answer': '9'
  'accept':
    'num': 9
  'explain': |
    Put the letters above four empty places in their original order. The reduced label supplies a one for $A$, a zero for $B$ and a one for $D$. Fill the open place between $B$ and $D$ with the fixed value of $C$. Reading all four places gives $1001$. The high bit contributes eight, and the low bit contributes one, so the tester needs original row $9$.

    A check is to start in the original table at the rows beginning with $10$. Those rows are 8 through 11. Rows 8 and 9 have $C=0$, and only the second of those has the requested $D=1$. Answering 5 simply converts $101$ to decimal. Five locates the entry on the smaller sheet. The output copied into that entry comes from the larger sheet, where there is still a place for $C$ in every row label.
- 'type': 'input'
  'prompt': |
    A marker lights on original rows 1, 2, 3 and 6 of a three-bit table $ABC$ ($A$ high), and stays dark elsewhere. For $B=1$, a student writes the output column $1010$ in ascending $AC$ order, first entry on the left. Exactly one entry is wrong. Enter its decimal reduced row number from 0 to 3.
  'answer': '1'
  'accept':
    'num': 1
  'explain': |
    Write the four reduced labels down the page as $00$, $01$, $10$ and $11$. Slip a one into the middle of each label to restore $B$. This gives $010$, $011$, $110$ and $111$, which are original rows 2, 3, 6 and 7. The marker lights on the first three of those rows. Its correct column reads $1110$. Compare the columns from the left. The second entry on the student's sheet is zero where the marker should light.

    The second entry carries reduced label $01$, so the requested decimal row number is $1$. You can confirm the fault directly at that position. Reduced row 1 sets $A=0$ and $C=1$. Together with the fixed middle one this selects original row 3, which is on the list. An answer of 3 identifies the source of the entry in the original table. The correction belongs beside row 1 on the student's reduced sheet.
- 'type': 'input'
  'prompt': |
    A four-switch panel lights on decimal rows 1, 2, 4, 7, 9, 11, 12 and 14 of $ABCD$ ($A$ high), and stays dark elsewhere. Hold $BCD$ steady and flip $A$ from zero to one. For how many of the eight settings of $BCD$ does the light change? Enter a decimal count of settings.
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    Make two lists using the same three-bit labels. With $A=0$, the lit entries have $BCD$ values 1, 2, 4 and 7. With $A=1$, subtract eight from each lit original row in the upper half. The second list then reads 1, 3, 4 and 6. Labels 1 and 4 light on both lists, so they keep the lamp on during the flip. Labels 0 and 5 occur on neither list and keep it off.

    That leaves 2 and 7, which go dark, and 3 and 6, which light up. The answer is $4$ settings. A quick way to check is to start with the eight lit entries across both lists. Each shared label contributes two entries and produces no change. Removing both copies of each shared label leaves four entries belonging to just one list. An answer of 2 counts only the settings that switch the light on and misses the two settings that switch it off.
- 'type': 'explain'
  'prompt': |
    A technician says, “I can cross out a switch on the drawing and use the same smaller table whichever way I tape it.” Use the paint booth to show them how to make and label the two smaller tables.
  'rubric':
  - 'I named the taped switch and described which rows to keep for each of its two settings.'
  - 'I explained what can start the fan with the manual switch off, and what can start it with the switch on.'
  - 'I gave one door and gun setting where moving only the manual switch changes the fan.'
---

What happens to a truth table when you tape one of its switches in place? Imagine a paint booth with three input switches. Taping down one switch still leaves you four ways to set the other two. You can write a smaller table that tells the operator what happens in each of those four cases.

A **cofactor** is the function you get by fixing one input and letting the remaining inputs vary. The **zero cofactor** fixes the chosen input at zero. The **one cofactor** fixes that same input at one. The names tell you where to set the switch. Either table can contain a mixture of output zeros and ones.

Suppose the booth runs its fan when either the spray gun $G$ or the manual switch $M$ is on, provided the door is closed ($C=1$). Hold $M=0$. For each setting of $G$ and $C$, read the fan value in the original rule.

| $GC$ | Fan with $M=0$ | Reason |
| --- | --- | --- |
| $00$ | $0$ | Door open |
| $01$ | $0$ | Door closed, gun off |
| $10$ | $0$ | Door open |
| $11$ | $1$ | Door closed, gun on |

The zero cofactor for $M$ is $GC$, the AND of gun and door. Now hold $M=1$. The manual switch satisfies the requirement for a fan request, and the door still has to be closed. That cofactor is simply $C$. A remaining input can disappear from the rule if both of its settings always give the same result.

Where does crossing out a switch on the drawing go wrong? If you erase $M$ from $G+M$ without recording its setting, you get $G$ both times. At $M=1$ and $G=0$, that shortcut loses the manual request.

**Remember**

- Name the input and the value you fix.
- Keep every combination of the remaining inputs.
- Use the original outputs on the rows that survive.
