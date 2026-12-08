---
'title': 'Holding a register with enable'
'part': true
'code': 'DLD-15.3'
'course': 'Digital Logic Design'
'lecture': 15
'lecture_title': 'Register structures'
'idea': 'When enable is low, selecting the register’s own output as its next input preserves the word across a clock edge.'
'youtube': ''
'prev': 'DLD-15.2'
'next': 'DLD-15.4'
'lab':
- 'type': 'guess'
  'prompt': |
    A calibration register shows `101`. You move its switches to `000` and turn load enable off. The clock
    keeps ticking. A probe on the flip-flops’ data pins still reads `101`. Which wiring would keep that
    reading through the next rising edge?
  'options':
  - |
    Each stored bit loops back to its own data pin while enable is low.
  - |
    The switches drive the data pins and enable blocks the clock.
  - |
    A low enable drives all three data pins low when the clock rises.
  'reveal': |
    Start with the leftmost stored bit. It is a one, and with enable low its selector connects that output
    back to its own data pin. The middle selector does the same for its zero, and the last selector does it
    for its one. The data probe therefore sees `101`. On the rising edge the three flip-flops capture those
    three levels again. That explains how the calibration survives an edge even while every external switch
    is at zero.

    Blocking the clock could preserve a stored word in a different circuit, but the proposed direct switch
    wires would already give this probe `000`. Driving all the data pins low would also give the wrong
    reading and would erase the calibration at the edge. Here enable chooses which of two sources reaches
    each data pin. You can still see the clock rise while the outputs keep their levels.
- 'type': 'bits'
  'prompt': |
    A vending machine's four-bit price register starts at 9 cents and loads 6 cents with enable high. You
    then move the switches to 13 cents and turn enable low, selecting feedback. Set the probe bits on the
    register's data pins just before the next rising edge, highest weight on the left.
  'width': 4
  'answer': '0110'
  'show': 'unsigned'
  'explain': |
    Trace the stored price first, because that price supplies one of the two multiplexer inputs. Before the
    first edge it is nine. At that edge enable is high and the price on the switches is six, so the
    register captures six. After its output settles, the feedback wires carry six back to the multiplexer.

    Now inspect both sources just before the next edge. The switch input to the multiplexer carries
    thirteen, or `1101` in four bits. The feedback input carries six, or `0110`. With enable low the
    multiplexer connects the feedback input to the register's data pins. Following the selected wires all
    the way from the output through the multiplexer gives six cents at those pins. Sampling them on the
    upcoming edge will simply load the same price again. This is how a register can hold its word even
    while its clock keeps running.

    An answer of thirteen assumes the switches are connected directly to the data pins. They reach those
    pins through a selection that currently chooses the stored price. Nine was the starting price and was
    replaced at the first enabled edge. In a vending machine this circuit lets the operator adjust the
    switches while the displayed price continues to use the last loaded setting.
- 'type': 'grid'
  'prompt': |
    The register holds `011` and its switches read `110`. Track just the leftmost bit. On the board, set
    Old to the stored bit and Switch to its external value. Try both EN settings. Fill the selected data
    pin D and the stored output Q as enable pulses entirely between two rising edges. Allow each reading to
    settle.
  'circuit':
    'inputs':
    - 'Old'
    - 'Switch'
    - 'EN'
    'gates':
    - 'id': 'inverted'
      'type': 'NOT'
      'in':
      - 'EN'
    - 'id': 'hold'
      'type': 'AND'
      'in':
      - 'Old'
      - 'inverted'
    - 'id': 'load'
      'type': 'AND'
      'in':
      - 'Switch'
      - 'EN'
    - 'id': 'selected'
      'type': 'OR'
      'in':
      - 'hold'
      - 'load'
    'outputs':
      'D': 'selected'
  'head':
  - 'When'
  - 'EN'
  - 'D'
  - 'Q'
  'rows':
  - - 'After first rising edge'
    - '0'
    - '?'
    - '?'
  - - 'Between edges, pulse high'
    - '1'
    - '?'
    - '?'
  - - 'Between edges, pulse over'
    - '0'
    - '?'
    - '?'
  - - 'After next rising edge'
    - '0'
    - '?'
    - '?'
  'values': '01'
  'answer': '00100000'
  'explain': |
    On the leftmost wire the stored bit is zero and the external switch is one. When EN is zero, the
    feedback branch carries the stored zero to D. Taking a sample at the first rising edge leaves Q at
    zero. Raise EN on the board and the switch branch wins. D now reads one. There is no rising edge during
    this part of the trace, so Q still reads zero.

    Lower EN before the next edge. D returns to the stored zero and the next edge captures it. In order,
    the pairs of readings are `00`, `10`, `00` and `00`. Applying the same reasoning to all three bits
    shows that the stored word stays `011` throughout. Putting a one in the Q column during the pulse would
    treat enable as a clock. You can see the pulse at the data pin even when it leaves no trace in storage.
- 'type': 'input'
  'prompt': |
    A panel has three independent four-bit settings. Each setting has its own load enable and must hold any
    old word while its four input switches change. Use one single-bit two-input multiplexer per data pin
    that needs to choose between switch and feedback. How many multiplexers does the panel need? Enter a
    decimal count.
  'answer': '12'
  'accept':
    'num': 12
  'explain': |
    Start with one setting. Its lowest data pin needs a choice between the lowest switch and the lowest
    stored bit. Repeat that wiring for the other three positions. The four multiplexers can use the same
    enable wire because the whole setting loads together. Each still carries a different data bit at its
    output. One setting therefore uses four single-bit multiplexers.

    There are three separate settings, so the total is $3\times4=12$. To check, count the data pins on the
    flip-flops. Twelve pins each need two possible sources, and each allowed multiplexer drives one
    selected bit. A count of three works for a diagram that draws a whole four-bit selector as one box.
    Opening each of those boxes reveals four single-bit selectors, which are the parts counted in this
    budget.
- 'type': 'grid'
  'prompt': |
    A mixer starts at setting 2. At each rising edge, use the current setting as feedback when enable is 0,
    or take the external setting when enable is 1. Mark each edge that actually changes the stored setting
    with a 1 and each other edge with a 0.
  'head':
  - 'Edge'
  - 'Enable'
  - 'External setting'
  - 'Stored setting changes?'
  'rows':
  - - '1'
    - '0'
    - '6'
    - '?'
  - - '2'
    - '1'
    - '2'
    - '?'
  - - '3'
    - '1'
    - '5'
    - '?'
  - - '4'
    - '0'
    - '7'
    - '?'
  - - '5'
    - '1'
    - '5'
    - '?'
  - - '6'
    - '1'
    - '3'
    - '?'
  'values': '01'
  'answer': '001001'
  'explain': |
    The first edge selects feedback and keeps the initial two. The second selects the external setting, but
    that setting is also two. The third edge loads five and gives the first change. The fourth selects
    feedback, so the seven on the external input passes unused. On the fifth edge the register loads five
    again. The sixth loads three, which gives the second change. The change probe reads `001001` across the
    six edges.

    A shorter check is to cross out the disabled edges and list the enabled loads after the initial
    setting. The resulting list is two initially, then two, five, five and three. Only the boundaries from
    two to five and from five to three change the stored value. An answer of four counts how often enable
    is high. The selector allows the external bits through on all four of those edges, including the two
    occasions when they already match the stored bits.
- 'type': 'bits'
  'prompt': |
    There is a wiring fault on hold. Bit 3 feeds back to bit 1 and bit 1 feeds back to bit 3. Bits 2 and 0
    each feed themselves. Starting from `1100`, keep enable low for five rising edges. Set the final lamps
    in Q3, Q2, Q1, Q0 order.
  'width': 4
  'answer': '0110'
  'show': 'none'
  'explain': |
    Label the initial positions before you move either bit. Bit 3 starts at one and bit 1 starts at zero.
    The first disabled edge therefore puts zero in bit 3 and one in bit 1. Bit 2 keeps its one and bit 0
    keeps its zero. Reading all four positions gives `0110`. At the second edge the two crossed wires
    exchange those bits again, restoring `1100`.

    Two edges take the register back to its starting word. Four edges do this twice, leaving one more
    exchange on edge five. The result is `0110`. To check a single pin, follow the original bit 3. It
    visits bit 1 on every odd edge and bit 3 on every even edge. An answer of `1100` assumes that selecting
    any feedback path automatically holds the word. Holding all possible words requires each selected path
    to return a bit to its own position.
- 'type': 'explain'
  'prompt': |
    A technician sees the data-pin probe flicker during the short enable pulse and says the calibration
    must have changed. Explain how a probe on D and a probe on Q can tell different stories. What timing
    change would let the new switches take effect?
  'rubric':
  - |
    I traced both selector positions using one actual bit from the calibration word.
  - |
    I said what each probe would read during the pulse and at the next rising edge.
  - |
    I described when enable and the new switch levels must be stable for an external load.
---

How can you leave a calibration setting alone while the clock keeps ticking and a technician tries other numbers on the input switches? Let the clock reach every flip-flop as usual. Put a selector in front of each data pin. One choice brings in the corresponding switch bit. The other brings the flip-flop's own output back around to its input. Capturing the same bit again leaves the setting intact.

The **load enable** is the control that chooses whether the register takes a new word on an active edge. A **multiplexer** connects one of two sources to the data pin according to its select input. **Feedback** is the connection from a stored output back to the selector. For an active-high enable, one selects the external word and zero selects feedback. All selectors in the word share this control.

Trace a three-bit calibration register starting at `010`. Read the stored word first, then choose the source for the coming rising edge. Use the first four columns to predict each capture. The last column gives the output once the flip-flops settle.

| Edge | Stored before | Switches | Enable | Data pins before | Stored after |
| --- | --- | --- | --- | --- | --- |
| 1 | 010 | 111 | 0 | 010 | 010 |
| 2 | 010 | 101 | 1 | 101 | 101 |
| 3 | 101 | 000 | 0 | 101 | 101 |

On the third edge, follow the wire from the middle storage bit. It holds zero and receives its own zero again. The two outer bits each receive their own one. Assuming that a low enable sends zeros to every pin would accidentally erase the calibration here. A zero on the selector tells you which path to follow. The bits on that path can form any word the register already holds.

### Remember

- For enable one, trace each external bit to its data pin.
- For enable zero, trace each output back to its own input.
- Count changes to the stored word by comparing successive captures.
