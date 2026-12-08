---
title: Checking a one-hot signal
part: true
code: DLD-08.2
course: Digital Logic Design
lecture: 8
lecture_title: Routing and encoding
idea: A one-hot word has exactly one asserted bit, so 0110 violates the encoding.
youtube: ''
prev: DLD-08.1
next: DLD-08.3
tries:
- code: Question 1 of 5
  q: 'A rail panel should report exactly one selected route on four active-high wires. During five separate checks it reports $0000$, $0010$, $1001$, $0100$ and $1110$, in that order. How many of the five readings should the panel flag as violations of the one-hot rule?

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Treat each reading as a picture of four route wires at the same instant. Count the high wires within that picture, then start the count again for the next reading. A count of exactly one means there is a single route to indicate. Every other count fails the rule.


    | Reading | High wires | What the panel sees |

    | --- | --- | --- |

    | $0000$ | 0 | No route |

    | $0010$ | 1 | One route |

    | $1001$ | 2 | Two routes |

    | $0100$ | 1 | One route |

    | $1110$ | 3 | Three routes |


    The first, third and fifth checks each produce a fault, for a total of **3**. The three highs in the last word cause a single fault indication because the panel makes one decision per four-wire reading. Another way to check is to list the four words a healthy panel is allowed to show. They are $0001$, $0010$, $0100$ and $1000$. Only two of the five readings appear on that list, leaving three to flag.


    A count of 2 catches the two readings with competing routes and lets $0000$ pass. Four low wires do avoid selecting two routes together, but they also leave the panel without the one selection its specification requires. In a route display, a one-hot check can drive a fault indicator both when a selected route disappears and when an extra route line lights up alongside it.

    '
- code: Question 2 of 5
  q: 'A six-bin rack requires one-hot labels. Candidate 1 is $011000$, candidate 2 is $000010$ and candidate 3 is $101001$. Which candidate can label a single bin under that rule? Enter the decimal candidate number, 1, 2 or 3.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Scan the first candidate from left to right. The second and third digits are both one, so this label would select two bins. The second candidate has just one high digit, with four zeros before it and one zero after it. It points to one bin. The third candidate has a high at each end and another high inside the word, so it would point to three bins. Only candidate $2$ fits the rule.


    You can check by imagining a tag with a single hole punched in it, one possible hole position per bin. The second pattern can be made with one punch. The first and third each need extra punches. Choosing candidate 1 because its two high digits form one continuous patch treats neighboring wires as a single signal. Each digit belongs to a different bin, even when two lit positions happen to sit next to each other.

    '
- code: Question 3 of 5
  q: 'A one-hot cursor reads $001000$ on a strip of six lamps, written left to right as you see them. Move the single selection two places to the right and leave every other lamp off. What is the new strip reading? Enter exactly six bits in the same left-to-right order.

    '
  answer: '000010'
  accept:
    text:
    - '000010'
    - '0b000010'
    - 0B000010
  explain: 'Number the visible positions from one on the left to six on the right. The one in the starting word occupies the third position. One move takes the selection to the fourth position, and the second move takes it to the fifth. Put a one in the fifth place and zeros in each of the other five places. The full strip now reads $000010$.


    Check by walking backward along the printed result. The lit lamp has one dark lamp to its right. Two places to its left is the former lit lamp, now dark. This also confirms the one-hot condition at the destination because only one lamp is on. Writing $001010$ would leave a mark at the starting place as well as the destination. That pattern shows where the cursor has been, but it no longer identifies a single current position.

    '
- code: Question 4 of 5
  q: 'A student checks four active-high route wires by XORing them all together and accepting whenever the result is one. Every legal one-hot word passes. Does this checker reject every illegal word as well? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'Try a word with more than one high wire. Two highs can be misleading as a test because XOR of two ones is zero, which does reject the word. Try three highs, for example $1110$. From the left, the first two ones give zero. Combining that zero with the third one gives one. Combining with the last zero keeps the result at one. The checker accepts a word that selects three routes, so the answer is no.


    Another way to see the problem is to keep track of what each high wire does to the running XOR. It flips the result once. Starting from zero, any odd number of flips leaves a one. Both one and three are odd, and both counts are possible on four wires. A yes answer can come from testing every single-route word and the all-zero word. Those tests never ask the checker to distinguish one asserted route from three.

    '
- code: Question 5 of 5
  q: 'A four-wire panel starts at any legal one-hot word. Exactly one of its four bits then flips. Across all starting words and all flip positions, how many distinct faulty words can result? Count each final word once and enter a decimal count.

    '
  answer: '7'
  accept:
    num: 7
  explain: 'Separate the flips according to the bit they touch. A flip on the lit wire turns it off. Any of the four starting words then ends at $0000$, giving just one distinct outcome of this kind. A flip on a dark wire turns on a second lamp. The final word can have its two ones at any pair of positions. There are three pairs involving the first position, two more involving the second, and one remaining pair involving the third and fourth. That makes six two-high words, for $1+6=7$ distinct faults.


    As a check, consider the sixteen possible four-bit words. Exclude the four legal words, the four words with three highs and the one word with four highs. The seven remaining words all occur by the flips described above. Answering 16 by multiplying four starts by four flip positions counts routes to a fault. For example, the starts $0001$ and $0010$ can both end at $0011$.

    '
---

If a panel promises to point to exactly one tool, what should you check before following its lights? Put the levels of all the tool wires side by side. There must be a high level somewhere, and once you have found it, every other wire must be low. The position of the high level then tells you which tool to take.

A **one-hot word** represents a choice by setting exactly one bit to one. An **asserted bit** is a bit at its active level, which is one for the signals here. The **Hamming weight** of a binary word is its count of ones. You can find the weight by touching each high entry once, even if you have no labels for the wires. A legal one-hot word has weight one.

Suppose the tool panel has four wires, ordered $T_3T_2T_1T_0$. Check each reading on its own before trying to name a tool.

| Reading | Asserted tools | Weight | Decision |
| --- | --- | --- | --- |
| $0100$ | Tool 2 | $1$ | Accept |
| $0110$ | Tools 2 and 1 | $2$ | Reject |
| $0000$ | None | $0$ | Reject |

On the middle row you could point to tool 2 and stop searching. That would leave an equally clear instruction to take tool 1. An OR gate across the wires makes exactly this mistake as a checker. It goes high as soon as any tool is present. On the last row, a check that only looks for pairs of lit lamps also fails because it finds no conflict. A complete check catches both ways of breaking the panel's promise.

**Remember**

- Count asserted bits within one reading at a time.
- Accept a word only when the count is exactly one.
- Read the position of the single one to identify the selection.
