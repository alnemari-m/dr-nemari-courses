---
title: Holding a register with enable
part: true
code: DLD-15.3
course: Digital Logic Design
lecture: 15
lecture_title: Register structures
idea: When enable is low, selecting the register’s own output as its next input preserves the word across a clock edge.
youtube: ''
prev: DLD-15.2
next: DLD-15.4
tries:
- code: Question 1 of 5
  q: 'A vending machine''s four-bit price register has a multiplexer that selects the price switches when load enable is 1 and the register''s own output when enable is 0. Starting at 9 cents, the register loads 6 cents on a rising edge with enable high. The switches then move to 13 cents and enable settles low. What unsigned decimal value, in cents, is on the register''s data pins just before the next rising edge?

    '
  answer: '6'
  accept:
    num: 6
  explain: 'Trace the stored price first, because that price supplies one of the two multiplexer inputs. Before the first edge it is nine. At that edge enable is high and the price on the switches is six, so the register captures six. After its output settles, the feedback wires carry six back to the multiplexer.


    Now inspect both sources just before the next edge. The switch input to the multiplexer carries thirteen, or `1101` in four bits. The feedback input carries six, or `0110`. With enable low the multiplexer connects the feedback input to the register''s data pins. Following the selected wires all the way from the output through the multiplexer gives six cents at those pins. Sampling them on the upcoming edge will simply load the same price again. This is how a register can hold its word even while its clock keeps running.


    An answer of thirteen assumes the switches are connected directly to the data pins. They reach those pins through a selection that currently chooses the stored price. Nine was the starting price and was replaced at the first enabled edge. In a vending machine this circuit lets the operator adjust the switches while the displayed price continues to use the last loaded setting.

    '
- code: Question 2 of 5
  q: 'A register holds `011` and its external input stays at `110`. Its active-high load enable pulses high and returns low entirely between two rising clock edges, meeting setup and hold at both. Does the stored word change during this test? Answer yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
  explain: 'Follow the input selector first. While enable is low the feedback path puts `011` at the data pins. During the pulse the selector connects the external word, so `110` can appear at those pins. The clock has no rising edge during this interval. When the pulse ends, the selector returns to feedback and the data pins again read `011` before the next sample.


    Now trace just the storage elements. At the first rising edge they capture their own outputs. At the next rising edge they do the same thing. Each captured word is `011`, and the outputs hold between samples, so the answer is no. Answering yes would give the enable transition the job of a clock edge. Enable can prepare a different word to be sampled, but the register needs an active edge while that choice is in place to store it.

    '
- code: Question 3 of 5
  q: 'A panel has three independent four-bit settings. Each setting has its own load enable and must hold any old word while its four input switches change. Use one single-bit two-input multiplexer per data pin that needs to choose between switch and feedback. How many multiplexers does the panel need? Enter a decimal count.

    '
  answer: '12'
  accept:
    num: 12
  explain: 'Start with one setting. Its lowest data pin needs a choice between the lowest switch and the lowest stored bit. Repeat that wiring for the other three positions. The four multiplexers can use the same enable wire because the whole setting loads together. Each still carries a different data bit at its output. One setting therefore uses four single-bit multiplexers.


    There are three separate settings, so the total is $3\times4=12$. To check, count the data pins on the flip-flops. Twelve pins each need two possible sources, and each allowed multiplexer drives one selected bit. A count of three works for a diagram that draws a whole four-bit selector as one box. Opening each of those boxes reveals four single-bit selectors, which are the parts counted in this budget.

    '
- code: Question 4 of 5
  q: 'A mixer setting starts at decimal 2. At six rising edges, the pairs (load enable, external setting) are $(0,6),(1,2),(1,5),(0,7),(1,5),(1,3)$. Low enable selects feedback. On how many of these edges does the stored setting change value? Enter a decimal count.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'The first edge selects feedback and keeps the initial two. The second selects the external setting, but that setting is also two. The third edge loads five and gives the first change. The fourth selects feedback, so the seven on the external input passes unused. On the fifth edge the register loads five again. The sixth loads three, which gives the second change.


    A shorter check is to cross out the disabled edges and list the enabled loads after the initial setting. The resulting list is two initially, then two, five, five and three. Only the boundaries from two to five and from five to three change the stored value. An answer of four counts how often enable is high. The selector allows the external bits through on all four of those edges, including the two occasions when they already match the stored bits.

    '
- code: Question 5 of 5
  q: 'A four-bit register has a feedback wiring error. With enable low, bit 3 samples the old bit 1 and bit 1 samples the old bit 3. Bits 2 and 0 feed back correctly. The register starts at `1100` in $Q_3,Q_2,Q_1,Q_0$ order. Enable stays low for five rising edges. What is the final word? Enter exactly four bits in that same order.

    '
  answer: '0110'
  accept:
    text:
    - '0110'
    - '0b0110'
    - 0B0110
  explain: 'Label the initial positions before you move either bit. Bit 3 starts at one and bit 1 starts at zero. The first disabled edge therefore puts zero in bit 3 and one in bit 1. Bit 2 keeps its one and bit 0 keeps its zero. Reading all four positions gives `0110`. At the second edge the two crossed wires exchange those bits again, restoring `1100`.


    Two edges take the register back to its starting word. Four edges do this twice, leaving one more exchange on edge five. The result is `0110`. To check a single pin, follow the original bit 3. It visits bit 1 on every odd edge and bit 3 on every even edge. An answer of `1100` assumes that selecting any feedback path automatically holds the word. Holding all possible words requires each selected path to return a bit to its own position.

    '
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
