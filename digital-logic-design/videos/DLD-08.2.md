---
'title': 'Checking a one-hot signal'
'part': true
'code': 'DLD-08.2'
'course': 'Digital Logic Design'
'lecture': 8
'lecture_title': 'Routing and encoding'
'idea': 'A one-hot word has exactly one asserted bit, so 0110 violates the encoding.'
'youtube': ''
'prev': 'DLD-08.1'
'next': 'DLD-08.3'
'lab':
- 'type': 'guess'
  'prompt': |
    A tool panel promises to tell you which single tool to pick. It usually shows $0100$. On Monday it shows $0110$. On Tuesday it shows $0000$. Which readings should make you stop and check the panel?
  'options':
  - 'Monday only'
  - 'Both Monday and Tuesday'
  - 'Tuesday only'
  'reveal': |
    Stop on both days. On Monday the two middle lamps point to different tools. Following the first lit lamp you see could hide a second instruction to pick a different tool. On Tuesday there is no lit lamp to follow at all. The ordinary reading works because the one lit position identifies a tool and the three dark positions rule out every other tool.

    You can check the decision even with the tool names covered. Count each lit position once in each reading. The usual panel has a count of one, Monday has two and Tuesday has zero. A one-hot panel promises a count of exactly one every time it claims to make a selection. Flagging only Monday checks for conflicting instructions while overlooking the missing selection on Tuesday. Flagging only Tuesday amounts to accepting any panel with at least one lamp on.
- 'type': 'choice'
  'prompt': |
    A six-bin rack accepts one-hot labels. Which candidate would select exactly one bin when plugged into the rack?
  'options':
  - 'Candidate 1 · $011000$'
  - 'Candidate 2 · $000010$'
  - 'Candidate 3 · $101001$'
  'correct': 1
  'explain': |
    Scan the first candidate from left to right. The second and third digits are both one, so this label would select two bins. The second candidate has just one high digit, with four zeros before it and one zero after it. It points to one bin. The third candidate has a high at each end and another high inside the word, so it would point to three bins. Only candidate $2$ fits the rule.

    You can check by imagining a tag with a single hole punched in it, one possible hole position per bin. The second pattern can be made with one punch. The first and third each need extra punches. Choosing candidate 1 because its two high digits form one continuous patch treats neighboring wires as a single signal. Each digit belongs to a different bin, even when two lit positions happen to sit next to each other.
- 'type': 'bits'
  'prompt': |
    A one-hot cursor starts at $001000$ on a strip of six lamps, written left to right. Set the toggles to its **final** position after moving two places to the right. Leave every other lamp dark.
  'width': 6
  'answer': '000010'
  'show': 'none'
  'explain': |
    Number the visible positions from one on the left to six on the right. The one in the starting word occupies the third position. One move takes the selection to the fourth position, and the second move takes it to the fifth. Put a one in the fifth place and zeros in each of the other five places. The full strip now reads $000010$.

    Check by walking backward along the printed result. The lit lamp has one dark lamp to its right. Two places to its left is the former lit lamp, now dark. This also confirms the one-hot condition at the destination because only one lamp is on. Writing $001010$ would leave a mark at the starting place as well as the destination. That pattern shows where the cursor has been, but it no longer identifies a single current position.
- 'type': 'grid'
  'prompt': |
    Inspect each rail-panel reading. Set the fault flag to 1 for a violation of the one-hot rule and to 0 for a legal route selection. Treat each reading as a fresh inspection.
  'head':
  - 'Check'
  - 'Route wires'
  - 'Fault'
  'rows':
  - - '1'
    - '0000'
    - '?'
  - - '2'
    - '0010'
    - '?'
  - - '3'
    - '1001'
    - '?'
  - - '4'
    - '0100'
    - '?'
  - - '5'
    - '1110'
    - '?'
  'values': '01'
  'answer': '10101'
  'explain': |
    The empty panel in the first check identifies no route, so raise the fault flag. The next reading has a single high wire and identifies one route. In the third check the two ends of the panel are both high, so raise the flag again. The fourth reading has a single high wire. The fifth has three highs, so it earns one fault flag for that inspection. The five flags read $10101$, for **three** violations.

    Check the decisions by writing down every legal four-wire reading. Moving a single one from right to left gives $0001$, $0010$, $0100$ and $1000$. Only the second and fourth readings in the log occur on that list. A count of two faults catches the competing routes in checks three and five but lets the empty panel through. A passenger looking at that first reading still has no route to follow.
- 'type': 'circuit'
  'prompt': |
    A student wired **Accept** to the XOR of all four route wires and claims it recognizes one-hot words. **Pair** lights whenever routes $R_3$ and $R_2$ are both active. Can an illegal word pass? Find a setting that lights both Pair and Accept.
  'inputs':
  - 'R3'
  - 'R2'
  - 'R1'
  - 'R0'
  'gates':
  - 'id': 'g1'
    'type': 'XOR'
    'in':
    - 'R3'
    - 'R2'
  - 'id': 'g2'
    'type': 'XOR'
    'in':
    - 'R1'
    - 'R0'
  - 'id': 'g3'
    'type': 'XOR'
    'in':
    - 'g1'
    - 'g2'
  - 'id': 'g4'
    'type': 'AND'
    'in':
    - 'R3'
    - 'R2'
  'outputs':
    'Pair': 'g4'
    'Accept': 'g3'
  'mode': 'target'
  'target':
    'Pair': 1
    'Accept': 1
  'explain': |
    Turn on the two routes watched by Pair. With the other routes off, the first XOR has two high inputs and outputs zero. The second XOR also outputs zero. Turn on just one of the two remaining routes. The second XOR now outputs one and the final XOR passes that one through. Both $1110$ and $1101$ light the two requested lamps. Each selects three routes, so the answer to whether the checker rejects every illegal word is **no**.

    To check the result another way, start with four low wires and flip them high one at a time. Each flip reverses the parity of the number of active wires. The XOR lamp lights after the first flip and again after the third. Testing only single routes and pairs makes the checker look convincing because both kinds of test produce the expected reading. A three-route test exposes the fault.
- 'type': 'input'
  'prompt': |
    A four-wire panel starts at any legal one-hot word. Exactly one of its four bits then flips. Across all starting words and all flip positions, how many distinct faulty words can result? Count each final word once and enter a decimal count.
  'answer': '7'
  'accept':
    'num': 7
  'explain': |
    Separate the flips according to the bit they touch. A flip on the lit wire turns it off. Any of the four starting words then ends at $0000$, giving just one distinct outcome of this kind. A flip on a dark wire turns on a second lamp. The final word can have its two ones at any pair of positions. There are three pairs involving the first position, two more involving the second, and one remaining pair involving the third and fourth. That makes six two-high words, for $1+6=7$ distinct faults.

    As a check, consider the sixteen possible four-bit words. Exclude the four legal words, the four words with three highs and the one word with four highs. The seven remaining words all occur by the flips described above. Answering 16 by multiplying four starts by four flip positions counts routes to a fault. For example, the starts $0001$ and $0010$ can both end at $0011$.
- 'type': 'explain'
  'prompt': |
    A student says a four-wire XOR lamp proves a panel is one-hot. Explain how you would test that claim and what a checker for exactly one active route has to establish.
  'rubric':
  - 'I used a specific legal word and identified its selected route in a stated wire order.'
  - 'I gave a multiple-route word that passes XOR and traced the XOR reading.'
  - 'I explained why a complete check must catch the empty panel as well as every panel with competing routes.'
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
