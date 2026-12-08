---
title: Tracing simultaneous reset and enable
part: true
code: DLD-15.4
course: Digital Logic Design
lecture: 15
lecture_title: Register structures
idea: If synchronous reset has priority over load enable, their simultaneous assertion at the active edge loads the reset value.
youtube: ''
prev: DLD-15.3
next: DLD-16.1
tries:
- code: Question 1 of 5
  q: 'A model railway''s four-bit route register holds decimal 9, and its synchronous reset loads default route 3 with priority over load enable. At a rising edge, reset and enable are both high with route 12 on the data input. After that edge reset goes low, with enable still high and route 12 still present. Which decimal route is stored just before the next rising edge?

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Focus on the edge at which both controls are high. There are two candidate words to capture. The reset control requests the default route, three, and the enabled data input requests route twelve. The priority rule gives the choice to reset whenever it is asserted at a rising edge. The old nine is therefore replaced by three. In four bits, the stored word goes from `1001` to `0011` on that capture.


    Now trace what happens when reset falls. With reset low and enable high, the data input would win if an active edge arrived. The input is twelve, so `1100` is ready for that later capture. Between rising edges the register holds the result of the edge it has already seen. At the requested instant, just before the next edge, the stored route is still three. Marking the clock edges on paper helps keep a pending choice distinct from a completed capture.


    Twelve is the tempting answer if you let enable win the simultaneous request or treat the release of reset as a second load event. This register samples its control choice on a rising clock edge. In a railway control panel, reset priority can select a known default route even when a route-load command is also active.

    '
- code: Question 2 of 5
  q: 'A gate display holds code 3. On the next rising edge its active-high synchronous reset is high and its load enable is low. Its reset value is 5 and reset has priority over enable. A technician predicts that the display will hold code 3 because loading is disabled. Is that prediction correct? Answer yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
  explain: 'Read the reset input at the rising edge. It is high, so the register selects its specified reset value, five. That choice already determines what each flip-flop captures. With reset taking priority, load enable only affects the result on edges where reset is low. The old value of three survives until the reset edge and then gives way to five once the outputs settle. The technician''s prediction is therefore incorrect.


    You can check by filling in both control rows that have reset high. With enable low the selected word is five. With enable high it is still five. The usual hold rule would give three on an edge with both controls low. Applying that rule as soon as you see a low enable skips the higher-priority input. It would make it impossible to reset an idle display until somebody also asked for a load.

    '
- code: Question 3 of 5
  q: 'A register loads decimal 1 whenever enabled and synchronously resets to 6 with higher priority. Enable stays high. Rising edges occur at $10,20,30,40\,\text{ns}$. Reset is high only from $12$ to $18\,\text{ns}$ and from $28$ to $34\,\text{ns}$. All signals meet timing. Record a one if the settled word after an edge equals 6, otherwise a zero. Enter exactly four bits, earliest edge first.

    '
  answer: '0010'
  accept:
    text:
    - '0010'
    - '0b0010'
    - 0B0010
  explain: 'Place the four rising edges on the time axis. At 10 ns the first reset pulse has yet to start, so the register accepts the enabled data value one. At 20 ns the first pulse has already ended. That edge also captures one. In the requested record, each of these data loads earns a zero because the question marks only a stored value of six.


    The second pulse covers the 30 ns edge. Reset wins the simultaneous requests there and the register takes six. At 40 ns the pulse is over, so the register returns to one. The captured words are one, one, six and one, giving the record `0010`. A quick check is to count rising edges inside the two pulses. There is just one. Marking a reset for each pulse would give credit to the first pulse even though the register sees no active clock edge during it.

    '
- code: Question 4 of 5
  q: 'Two registers start each independent test at 3 and have reset value 6. One gives synchronous reset priority, the other gives load priority. Each row lists (reset, enable, data) at one rising edge. Row 1 is $(0,1,1)$, row 2 is $(1,0,5)$, row 3 is $(1,1,6)$ and row 4 is $(1,1,4)$. Which row produces different stored words in the two registers? Enter its decimal row number.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'In row one there is only a load request, so both registers take one. In row two there is only a reset request, so both take their reset word, six. Row three has both requests. The reset-first register selects six as its default. The load-first register selects the value on the data pins, which also happens to be six. Looking at the two outputs after that edge cannot distinguish the choices.


    In row four both requests are active again. This time one source supplies six and the other supplies four. Reset priority gives six, load priority gives four, and the observed words differ. The diagnostic row is therefore row four. Row three is tempting because it is the first collision in the list. A collision reveals priority at the output only when choosing one source produces a different bit pattern from choosing the other.

    '
- code: Question 5 of 5
  q: 'A register has reset priority, reset value 2 and load enable held high. At five rising edges its external data values are 0, 2, 3, 2, 1. The settled words recorded after those edges are 2, 2, 3, 2, 2. How many different five-bit sequences of sampled reset levels fit this record? Enter a decimal count.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'At the first edge a data load would store zero, yet the register stores two. Reset must be high. At the second edge both the data and the reset value are two, so either reset level fits. At the third edge the register stores three. Reset would force two, which means reset must be low. The fourth edge again has two from either source. At the last edge the observed two differs from the data value one, forcing reset high.


    There are two choices at the second edge and two independent choices at the fourth. Multiplying gives four sequences. You can check by writing them in time order as `10001`, `10011`, `11001` and `11011`. Each places a one at the two forced reset edges and a zero at the third edge. An answer of one assumes that seeing the default word always proves a reset. An enabled data load can produce exactly that same word.

    '
---

Which word should a register keep if a reset button and a load request are both active when the clock rises? First identify the rule for this register. Reset takes first choice. When the clock rises with reset high, the register takes its specified default word. You only need to look at enable and the external data when reset is low.

A **synchronous reset** selects a specified word for storage on the active clock edge. The **reset value** is that word, which may contain ones as well as zeros. **Priority** tells you which request determines the result when both requests arrive together. To trace one edge, put a finger on reset first. If it is low, use the familiar enable rule to choose between the external word and the old output.

Suppose a fan controller holds a two-bit speed setting. Its default setting is `01`, its old setting is `11`, and its external request stays at `10`. Read the two controls just before each rising edge. Assume that all the inputs meet timing.

| Edge | Reset | Enable | Selected source | Stored after |
| --- | --- | --- | --- | --- |
| 1 | 1 | 1 | Default setting | 01 |
| 2 | 0 | 0 | Previous output | 01 |
| 3 | 0 | 1 | External request | 10 |

After the first edge the request for `10` is still on the wires. Releasing reset merely makes that request eligible for a future load. The second edge keeps the default because enable is low by then. The third edge finally applies the requested speed. If you check enable first and immediately load whenever it is high, you predict `10` on the first edge. That reverses the specified priority exactly when the two choices differ.

### Remember

- Locate the active clock edge before reading the controls.
- An asserted reset selects the specified default for that edge.
- With reset low, enable chooses between loading and holding.
