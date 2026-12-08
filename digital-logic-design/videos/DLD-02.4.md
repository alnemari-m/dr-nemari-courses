---
title: Converting 45 to binary
part: true
code: DLD-02.4
course: Digital Logic Design
lecture: 2
lecture_title: Positional number systems
idea: The binary representation of 45 is 101101 because the set bits contribute 32, 8, 4 and 1.
youtube: ''
prev: DLD-02.3
next: DLD-03.1
tries:
- code: Question 1 of 5
  q: 'A camera flash timer waits $2$ ms per count and needs a delay of exactly $90$ ms. What unsigned count should you load into its eight-bit setting? Enter exactly eight binary digits, keeping the leading zeros (for example, $00000110$).

    '
  answer: '00101101'
  accept:
    text:
    - '00101101'
    - '0b00101101'
    - 0B00101101
  explain: 'Divide the requested delay by the time for one count. The setting must represent $90/2=45$ counts. Write down the eight available places in order from left to right. They have weights 128, 64, 32, 16, 8, 4, 2 and 1. Start with the largest weight you can take without going over 45. Both 128 and 64 are too large, so the first two bits are zero.


    Take 32 and you have $45-32=13$ left. Skip 16, take 8 to leave 5, then take 4 to leave 1. Skip 2 and take the final 1. Reading those decisions in their original positions gives **$00101101$**. This method works because each smaller bit has a fixed weight, and the bits you take must account for the entire count. You can check the result in units of time. The four selected places give delays of 64, 16, 8 and 2 ms, which add to 90 ms.


    Loading $01011010$ would put the decimal number 90 itself into the timer. At two milliseconds per count the flash would wait 180 ms. Hardware timers often specify a time per count, so the value a device needs in its setting depends on that interval as well as on the desired delay.

    '
- code: Question 2 of 5
  q: 'A menu setting must represent decimal $45$. You turn on its $32$-unit switch and have not touched any smaller switches yet. How many units must the smaller switches still supply? Enter the remainder as a decimal integer.

    '
  answer: '13'
  accept:
    num: 13
  explain: 'Separate the quantity you want from the part you have already entered. The target is forty-five units. Turning on the switch with weight thirty-two accounts for thirty-two of those units. Subtract once to find the work left for the other switches. The remainder is $45-32=13$, so the smaller switches must supply **13** units.


    You can check that remainder with the switches you still have. Sixteen is already too much, but eight, four, and one make thirteen exactly. Together with the switch already on, those choices give $32+8+4+1=45$. A tempting answer is sixteen because sixteen is the weight printed over the next switch. That number tells you which switch to test next. The remainder tells you whether to turn it on. Since sixteen exceeds thirteen, you leave that switch off and try eight.

    '
- code: Question 3 of 5
  q: 'A sound module needs the unsigned decimal setting $22$. Its five switches have weights $16$, $8$, $4$, $2$, and $1$ from left to right. What setting should you enter? Enter exactly five binary digits, with the $16$-unit switch first.

    '
  answer: '10110'
  accept:
    text:
    - '10110'
    - '0b10110'
    - 0B10110
  explain: 'Start with the largest available switch. Take sixteen from twenty-two and you have six units left. Eight would exceed six, so leave the eights switch off. Take four to leave two. Two fits the remainder exactly, so take it and reach zero. Leave the ones switch off. In the stated switch order your decisions are on, off, on, on, off, giving **$10110$**.


    Read the setting back by adding just the weights under its ones. They give $16+4+2=22$, and every switch has a recorded value. The answer $10101$ can creep in if you leave the twos switch off when the remainder equals two. That would make the last one stand for a single unit and give only $16+4+1=21$. Equality is a reason to take the weight. It lets you finish the conversion with all smaller positions clear.

    '
- code: Question 4 of 5
  q: 'An apprentice converts decimal $53$ using the largest fitting weight at each row. The table shows the remainder they write after each decision. Which row is the first to have a wrong remainder? Enter its decimal row number.


    | Row | Weight tested | Remainder written |

    | --- | --- | --- |

    | 1 | $32$ | $21$ |

    | 2 | $16$ | $5$ |

    | 3 | $8$ | $5$ |

    | 4 | $4$ | $1$ |

    | 5 | $2$ | $0$ |

    | 6 | $1$ | $0$ |

    '
  answer: '5'
  accept:
    num: 5
  explain: 'At row one, taking $32$ from $53$ leaves $21$. Sixteen fits at row two, leaving $5$. The eight tested on row three is larger than five, so the apprentice correctly copies the remainder there. Four fits on row four and reduces five to one. Now compare the weight on row five with that single remaining unit. Two is too large. The twos bit must be zero, and the remainder must stay at one. The first incorrect entry is **row 5**.


    To check, total the weights taken through row four. They supply $32+16+4=52$. Skipping two adds nothing to that subtotal, so one unit still separates it from the target of fifty-three. Picking row six because the conversion finishes at zero would miss the earlier error. A correct conversion also finishes at zero, but only after taking the final weight of one on row six.

    '
- code: Question 5 of 5
  q: 'A six-switch calibration panel is set for decimal $45$. It must now represent decimal $48$ using the same unsigned weights, $32$ down to $1$ from left to right. How many individual switches must change position? Enter a decimal count of switches.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Work out both settings in the same six positions. Forty-five takes $32$, skips $16$, takes $8$ and $4$, skips $2$, and takes $1$. The original pattern is $101101$. For forty-eight, take $32$ first and the remainder is $16$. Taking sixteen finishes the job, so the new pattern is $110000$. Compare each position. The $16$ switch goes on, while the $8$, $4$, and $1$ switches go off. The $32$ and $2$ switches keep their settings. That makes **4** changes.


    Check what those physical moves do to the value. Turning off the three smaller switches removes $8+4+1=13$ units. Turning on the other switch adds sixteen, giving a net increase of three units as required. An answer of three confuses the increase in the represented number with the number of switches that move. A single switch can add or remove several units because its position determines its weight.

    '
---

Which switches do you turn on to enter decimal $45$ on a six-bit panel? Start with the quantity you want and decide, one position at a time, which binary weights you need. The **remainder** is the amount you still have to represent after accounting for the positions you have already chosen. It begins at $45$ and must end at zero.

Write the six **place weights** above the switches. These are the amounts the individual switches contribute when set, from $32$ at the left to $1$ at the right. Work from largest to smallest. When a weight fits in the remainder, write a one and subtract it. When it is too large, write a zero and carry the whole remainder to the next position.

| Weight | Decision | Remainder after decision |
| --- | --- | --- |
| $32$ | Take it | $45-32=13$ |
| $16$ | Skip it | $13$ |
| $8$ | Take it | $13-8=5$ |
| $4$ | Take it | $5-4=1$ |
| $2$ | Skip it | $1$ |
| $1$ | Take it | $1-1=0$ |

Read the decisions in order and the panel setting is $101101$. Check the switch values directly. The four switches you turn on contribute $32+8+4+1=45$. Why take $32$ first? Even turning on every smaller switch would give only $16+8+4+2+1=31$. Skipping a weight that fits can leave an amount the remaining switches cannot supply.

Where does recording only the successful subtractions break down? A list of four ones tells you how many switches are on, but loses their positions. Write down the zero when you skip $16$ and again when you skip $2$ so the technician can set the right switches.

### Remember

- Try each available weight once, largest first.
- Subtract a weight only when you put a one in its position.
- Check that the remainder is zero and the selected weights add to the target.
