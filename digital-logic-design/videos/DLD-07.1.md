---
title: Taking a cofactor
part: true
code: DLD-07.1
course: Digital Logic Design
lecture: 7
lecture_title: Building with multiplexers
idea: Fixing one input at zero or one gives a cofactor expressed in the remaining inputs.
youtube: ''
prev: DLD-06.4
next: DLD-07.2
tries:
- code: Question 1 of 5
  q: 'A museum case sounds its alarm if the door is open ($D=1$) with the service key out ($K=0$), or whenever vibration is detected ($V=1$). A technician holds the key in ($K=1$) and labels the four remaining input rows by the binary word $DV$, with $D$ as the high bit. Which decimal row numbers sound the alarm with the key held in? Enter them in increasing order, separated by commas.

    '
  answer: '1,3'
  accept:
    text:
    - '1,3'
    - '1, 3'
  explain: 'Hold $K$ at one before testing either sensor. For the door to sound the alarm, the door must be open and the key must be out. The technician has made the second condition false. Vibration still sounds the alarm regardless of the key. The rule that remains after fixing an input this way is called a cofactor. With the key fixed, only the door and vibration bits contribute to the new row numbers.


    | Row | Door $D$ | Vibration $V$ | Alarm with key in |

    | --- | --- | --- | --- |

    | 0 | 0 | 0 | 0 |

    | 1 | 0 | 1 | 1 |

    | 2 | 1 | 0 | 0 |

    | 3 | 1 | 1 | 1 |


    Read the last column and keep the row numbers beside its ones. The answer is **1,3**. You can also get the list from the row labels alone once you know the reduced rule. Vibration is the low bit of $DV$, so the accepted labels end in one whether the door bit is zero or one.


    A list of 1,2,3 usually includes row 2 because the door is open there. That row would indeed sound the alarm with the key out. With the key in, it has neither an enabled door alarm nor any vibration. In an alarm panel, a service key can let someone open the case while leaving vibration detection active.

    '
- code: Question 2 of 5
  q: 'A reading light comes on when the wall switch $P$ or the desk switch $Q$ is on. You hold $P=0$ and fill in the zero-cofactor column. What are its entries for $Q=0$ and then $Q=1$? Enter exactly two bits, first entry on the left.

    '
  answer: '01'
  accept:
    text:
    - '01'
    - '0b01'
    - 0B01
  explain: 'Start with the desk switch off. Both switches are now off, so neither one supplies the condition that lights the lamp. Write a zero in the first row. Leave the wall switch where it is and turn on the desk switch. One switch is enough to light the lamp, so the second row gets a one. Reading the two entries in the order the question gives produces $01$.


    You can check both entries by substituting into the OR rule. Putting zero on one input of an OR gate makes its output follow the other input. The desk switch visits zero and one, so the output makes the same two visits. Writing $00$ would mean that holding the wall switch off also disables the desk switch. That would make sense for two switches that both have to be on. Here either switch can turn on the light by itself.

    '
- code: Question 3 of 5
  q: 'A tester numbers its original rows by the word $ABCD$, with $A$ the high bit. After fixing $C=0$, it labels the reduced rows by $ABD$. Which original row supplies the output for reduced row $ABD=101$? Enter one decimal row number from 0 to 15.

    '
  answer: '9'
  accept:
    num: 9
  explain: 'Put the letters above four empty places in their original order. The reduced label supplies a one for $A$, a zero for $B$ and a one for $D$. Fill the open place between $B$ and $D$ with the fixed value of $C$. Reading all four places gives $1001$. The high bit contributes eight, and the low bit contributes one, so the tester needs original row $9$.


    A check is to start in the original table at the rows beginning with $10$. Those rows are 8 through 11. Rows 8 and 9 have $C=0$, and only the second of those has the requested $D=1$. Answering 5 simply converts $101$ to decimal. Five locates the entry on the smaller sheet. The output copied into that entry comes from the larger sheet, where there is still a place for $C$ in every row label.

    '
- code: Question 4 of 5
  q: 'A marker lights on original rows 1, 2, 3 and 6 of a three-bit table $ABC$ ($A$ high), and stays dark elsewhere. For $B=1$, a student writes the output column $1010$ in ascending $AC$ order, first entry on the left. Exactly one entry is wrong. Enter its decimal reduced row number from 0 to 3.

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Write the four reduced labels down the page as $00$, $01$, $10$ and $11$. Slip a one into the middle of each label to restore $B$. This gives $010$, $011$, $110$ and $111$, which are original rows 2, 3, 6 and 7. The marker lights on the first three of those rows. Its correct column reads $1110$. Compare the columns from the left. The second entry on the student''s sheet is zero where the marker should light.


    The second entry carries reduced label $01$, so the requested decimal row number is $1$. You can confirm the fault directly at that position. Reduced row 1 sets $A=0$ and $C=1$. Together with the fixed middle one this selects original row 3, which is on the list. An answer of 3 identifies the source of the entry in the original table. The correction belongs beside row 1 on the student''s reduced sheet.

    '
- code: Question 5 of 5
  q: 'A four-switch panel lights on decimal rows 1, 2, 4, 7, 9, 11, 12 and 14 of $ABCD$ ($A$ high), and stays dark elsewhere. Hold $BCD$ steady and flip $A$ from zero to one. For how many of the eight settings of $BCD$ does the light change? Enter a decimal count of settings.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Make two lists using the same three-bit labels. With $A=0$, the lit entries have $BCD$ values 1, 2, 4 and 7. With $A=1$, subtract eight from each lit original row in the upper half. The second list then reads 1, 3, 4 and 6. Labels 1 and 4 light on both lists, so they keep the lamp on during the flip. Labels 0 and 5 occur on neither list and keep it off.


    That leaves 2 and 7, which go dark, and 3 and 6, which light up. The answer is $4$ settings. A quick way to check is to start with the eight lit entries across both lists. Each shared label contributes two entries and produces no change. Removing both copies of each shared label leaves four entries belonging to just one list. An answer of 2 counts only the settings that switch the light on and misses the two settings that switch it off.

    '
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
