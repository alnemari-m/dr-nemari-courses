---
'title': 'Tracing simultaneous reset and enable'
'part': true
'code': 'DLD-15.4'
'course': 'Digital Logic Design'
'lecture': 15
'lecture_title': 'Register structures'
'idea': 'If synchronous reset has priority over load enable, their simultaneous assertion at the active edge loads the reset value.'
'youtube': ''
'prev': 'DLD-15.3'
'next': 'DLD-16.1'
'lab':
- 'type': 'guess'
  'prompt': |
    A fan controller holds speed `11`. Its designer gives synchronous reset first priority and sets the
    default speed to `01`. At a rising edge you press reset and load together while the speed switches read
    `10`. Which speed will be stored when the outputs settle?
  'options':
  - |
    `10`, the requested speed.
  - |
    `01`, the default speed.
  - |
    `11`, the speed from before the two requests.
  'reveal': |
    At the edge, lay the three possible settings side by side. The stored setting supplies `11` for a hold,
    the switches supply `10` for a load, and the reset wiring supplies `01`. Read the reset control first.
    It is high, so the flip-flops take the two bits from the reset wiring. The speed after the edge is
    `01`. Both requests had time to reach the controller. Their priority determines which source the
    flip-flops sample.

    Imagine releasing reset a moment later while leaving load high. The switches can now supply the data
    for a future edge. The fan keeps the default speed until such an edge arrives. Predicting `10` at the
    original edge gives the load control first choice. Predicting `11` assumes the two requests cancel each
    other. The specified priority gives a definite result even in a collision.
- 'type': 'choice'
  'prompt': |
    A gate display holds 3 and synchronously resets to 5. On the next rising edge reset is high, enable is
    low and reset has priority. A technician predicts a hold. Which reading and explanation fit the display
    after the edge?
  'options':
  - |
    3, because a low enable holds the old code.
  - |
    0, because asserting reset clears every storage bit.
  - |
    5, because the reset request selects the wired default.
  'correct': 2
  'explain': |
    Read the reset input at the rising edge. It is high, so the register selects its specified reset value,
    five. That choice already determines what each flip-flop captures. With reset taking priority, load
    enable only affects the result on edges where reset is low. The old value of three survives until the
    reset edge and then gives way to five once the outputs settle. The technician's prediction is therefore
    incorrect.

    You can check by filling in both control rows that have reset high. With enable low the selected word
    is five. With enable high it is still five. The usual hold rule would give three on an edge with both
    controls low. Applying that rule as soon as you see a low enable skips the higher-priority input. It
    would make it impossible to reset an idle display until somebody also asked for a load.
- 'type': 'bits'
  'prompt': |
    The railway's four-bit route register starts at 9. At a rising edge, synchronous reset and load are
    both high. Reset has priority and selects route 3, while the data switches request route 12. Reset then
    goes low with load still high. Set the stored lamps just before the *next* rising edge.
  'width': 4
  'answer': '0011'
  'show': 'unsigned'
  'explain': |
    Focus on the edge at which both controls are high. There are two candidate words to capture. The reset
    control requests the default route, three, and the enabled data input requests route twelve. The
    priority rule gives the choice to reset whenever it is asserted at a rising edge. The old nine is
    therefore replaced by three. In four bits, the stored word goes from `1001` to `0011` on that capture.

    Now trace what happens when reset falls. With reset low and enable high, the data input would win if an
    active edge arrived. The input is twelve, so `1100` is ready for that later capture. Between rising
    edges the register holds the result of the edge it has already seen. At the requested instant, just
    before the next edge, the stored route is still three. Marking the clock edges on paper helps keep a
    pending choice distinct from a completed capture.

    Twelve is the tempting answer if you let enable win the simultaneous request or treat the release of
    reset as a second load event. This register samples its control choice on a rising clock edge. In a
    railway control panel, reset priority can select a known default route even when a route-load command
    is also active.
- 'type': 'grid'
  'prompt': |
    A register loads 1 on enabled edges and synchronously resets to 6 with higher priority. Enable stays
    high. Reset is high from 12 to 18 ns and from 28 to 34 ns, and low otherwise. Place a 1 at each edge
    whose settled output is 6, or a 0 if it is anything else.
  'head':
  - 'Rising edge (ns)'
  - 'Stored output equals 6?'
  'rows':
  - - '10'
    - '?'
  - - '20'
    - '?'
  - - '30'
    - '?'
  - - '40'
    - '?'
  'values': '01'
  'answer': '0010'
  'explain': |
    Place the four rising edges on the time axis. At 10 ns the first reset pulse has yet to start, so the
    register accepts the enabled data value one. At 20 ns the first pulse has already ended. That edge also
    captures one. In the requested record, each of these data loads earns a zero because the question marks
    only a stored value of six.

    The second pulse covers the 30 ns edge. Reset wins the simultaneous requests there and the register
    takes six. At 40 ns the pulse is over, so the register returns to one. The captured words are one, one,
    six and one, giving the record `0010`. A quick check is to count rising edges inside the two pulses.
    There is just one. Marking a reset for each pulse would give credit to the first pulse even though the
    register sees no active clock edge during it.
- 'type': 'choice'
  'prompt': |
    Two registers start each independent trial at 3. Both reset to 6. One gives reset priority and the
    other gives load priority. Choose the one trial that lets you tell the registers apart by observing
    their stored words after a rising edge.
  'options':
  - |
    Row 1 · reset 0, enable 1, data 1
  - |
    Row 2 · reset 1, enable 0, data 5
  - |
    Row 3 · reset 1, enable 1, data 6
  - |
    Row 4 · reset 1, enable 1, data 4
  'correct': 3
  'explain': |
    In row one there is only a load request, so both registers take one. In row two there is only a reset
    request, so both take their reset word, six. Row three has both requests. The reset-first register
    selects six as its default. The load-first register selects the value on the data pins, which also
    happens to be six. Looking at the two outputs after that edge cannot distinguish the choices.

    In row four both requests are active again. This time one source supplies six and the other supplies
    four. Reset priority gives six, load priority gives four, and the observed words differ. The diagnostic
    row is therefore row four. Row three is tempting because it is the first collision in the list. A
    collision reveals priority at the output only when choosing one source produces a different bit pattern
    from choosing the other.
- 'type': 'input'
  'prompt': |
    A register has reset priority, reset value 2 and load enable held high. At five rising edges its
    external data values are 0, 2, 3, 2, 1. The settled words recorded after those edges are 2, 2, 3, 2, 2.
    How many different five-bit sequences of sampled reset levels fit this record? Enter a decimal count.
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    At the first edge a data load would store zero, yet the register stores two. Reset must be high. At the
    second edge both the data and the reset value are two, so either reset level fits. At the third edge
    the register stores three. Reset would force two, which means reset must be low. The fourth edge again
    has two from either source. At the last edge the observed two differs from the data value one, forcing
    reset high.

    There are two choices at the second edge and two independent choices at the fourth. Multiplying gives
    four sequences. You can check by writing them in time order as `10001`, `10011`, `11001` and `11011`.
    Each places a one at the two forced reset edges and a zero at the third edge. An answer of one assumes
    that seeing the default word always proves a reset. An enabled data load can produce exactly that same
    word.
- 'type': 'explain'
  'prompt': |
    A colleague wants to identify which control has priority by watching only the output lamps after one
    rising edge. Design that test with default word 6. Explain why a trace showing a 6 on its own can leave
    the wiring in doubt.
  'rubric':
  - |
    I specified the two control levels to apply together at the edge.
  - |
    I chose a data word and predicted the stored result under each priority rule.
  - |
    I gave a data setting that would hide the difference and explained why both circuits would show 6.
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
