---
title: Loading a word in parallel
part: true
code: DLD-15.1
course: Digital Logic Design
lecture: 15
lecture_title: Register structures
idea: A parallel-load register captures all bits of its input word on the same active clock edge.
youtube: ''
prev: DLD-14.4
next: DLD-15.2
tries:
- code: Question 1 of 5
  q: 'A stage-lighting desk has a four-bit scene register that holds decimal 8 and loads its four switches in parallel on each rising edge. At the next rising edge only the switches of weights 4, 2, and 1 are high, and all four inputs meet timing. Later the weight-8 switch turns on too. What unsigned decimal scene number is stored just before the following rising edge?

    '
  answer: '7'
  accept:
    num: 7
  explain: 'Take a snapshot of the switches at the load edge. In order from the largest weight to the smallest, the four levels are zero, one, one, and one. Each position in the register samples its own switch on that same edge. Once the outputs settle, the stored word is therefore `0111`, which has unsigned value $4+2+1=7$.


    Compare this capture with the old scene number. Decimal eight was `1000`, so the highest stored bit goes low and all three lower stored bits go high as a result of this one load. It takes just one active edge to replace all four bits because each switch has a separate path to its own storage bit. Later the highest switch goes high, making the live input word `1111`. By the instant the question asks about, the desk has seen only the one load edge. That edge captured seven.


    An answer of 15 reads the switches at the end of the trace. Those levels can become the next scene if they are still present at the following load edge. In a lighting desk, parallel loading lets an operator prepare a new combination of channels and apply the entire scene with one clocked command.

    '
- code: Question 2 of 5
  q: 'A weather station must capture a one-bit valid flag, a two-bit range setting and a five-bit sensor reading on one rising edge. Every combination of these fields is possible. Using one-bit D flip-flops, how many flip-flops does the smallest parallel-load register need? Enter a decimal count.

    '
  answer: '8'
  accept:
    num: 8
  explain: 'Give the valid flag its own place in the saved word. Give the range setting two more places so it can keep both of its bits. The sensor reading needs five places even when its value happens to have several leading zeros. The total width is $1+2+5=8$ bits. One D flip-flop holds one bit, so eight flip-flops on the shared clock capture the entire weather report in one step.


    To check the minimum, count possible reports. There are two choices for the flag, four for the range and thirty-two for the reading. Together they make $2\times4\times32=256$ reports. Seven flip-flops could distinguish only $128$ of them. An answer of three allocates one flip-flop per field. That would give the five-bit reading just two possible saved values and lose most of the sensor information.

    '
- code: Question 3 of 5
  q: 'A six-bit destination register holds `010110`. All six inputs settle to `111000` before the next parallel load. Comparing settled outputs before and after that edge, how many output pins change logic level? Enter a decimal count.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Write the old word above the incoming word with their left ends aligned. At the first position a zero becomes a one. The second position already holds a one and keeps it. The third goes from zero to one. The fourth and fifth each go from one to zero. The last position keeps its zero. Four positions have different levels after the edge, even though all six flip-flops take a sample.


    You can check the count by taking the bitwise XOR of the two rows. The result is `101110`. Each one marks a pair of different bits, and there are four ones. Counting just the three ones in the incoming word would measure how many pins finish high. That misses falling transitions and includes a pin that was already high before the load.

    '
- code: Question 4 of 5
  q: 'A four-bit register loads on rising edges at $10,20,30,40\,\text{ns}$. Its upper pair of inputs starts at `00`, becomes `10` at $6\,\text{ns}$ and becomes `01` at $26\,\text{ns}$. Its lower pair starts at `00`, becomes `11` at $13\,\text{ns}$ and returns to `00` at $34\,\text{ns}$. All inputs meet timing. At what time does the register capture `1011`? Enter a whole number of nanoseconds.

    '
  answer: '20'
  accept:
    num: 20
  explain: 'Split the wanted word at the boundary between the two pairs. You need `10` on the upper pins and `11` on the lower pins at the same rising edge. The upper pair supplies its part from 6 ns until 26 ns. The lower pair supplies its part from 13 ns until 34 ns. Their common interval runs from 13 ns until 26 ns. It contains just one rising edge, at 20 ns.


    Reading the bus at the four rising edges gives a second check. At 10 ns the lower pair is still zero, giving `1000`. At 20 ns both pairs match. At 30 ns the upper pair has moved on, giving `0111`, and at 40 ns the bus reads `0100`. Choosing 13 ns identifies the instant the target first appears on the input wires. The register captures that combination at the next active edge.

    '
- code: Question 5 of 5
  q: 'Four flip-flops should capture $D_3D_2D_1D_0$ together on a rising edge. Exactly one is wired to sample on the falling edge instead. The old output is `0101`. The data is `1010` at the rise and `0111` at the following fall, meeting timing both times. The settled output reads `1000` after the rise and `1010` after the fall. Which bit has the wrong clock connection? Enter its decimal index, 0 through 3.

    '
  answer: '1'
  accept:
    num: 1
  explain: 'Compare the expected capture `1010` with the word actually seen after the rise, `1000`. Starting at the right with index zero, the mismatch is at index one. That position should take a one but still reads zero. Look back at the old word `0101`. Its bit one is zero, exactly the value a flip-flop waiting for a falling edge would keep.


    Now check the other edge without using the expected rising-edge result. The observed word changes from `1000` to `1010` across the fall. Only the pin with weight two moves, and its new one agrees with bit one of the falling-edge data `0111`. The other three outputs keep their previous levels. Reporting index two would confuse the bit''s weight with its label. In a word indexed from zero, the weight of bit one is $2^1=2$.

    '
---

How can a camera save the settings of several switches at one instant when the operator can move each switch separately? Give each switch its own D flip-flop and connect all the flip-flops to the same clock. At a rising edge, every flip-flop samples the wire at its own data pin. Reading the outputs together gives you the switch settings for that exposure.

A **word** is a group of bits you read together in a specified order. A **parallel-load register** is a bank of flip-flops that captures a whole word on one active edge. The **active edge** is the clock transition that triggers the capture. Draw one data wire per bit and follow it straight across from input to output. The shared clock tells you when to read all those wires.

Suppose the left two bits select a camera filter and the right two select an exposure setting. The register initially holds `0011`. The filter switches move first, then the exposure switches move. Both pairs meet setup and hold at every rising edge. The table shows settled outputs.

| Event | Filter input | Exposure input | Stored word |
| --- | --- | --- | --- |
| Before adjustments | 00 | 11 | 0011 |
| Filter switches move | 10 | 11 | 0011 |
| Clock rises | 10 | 11 | 1011 |
| Exposure switches move | 10 | 01 | 1011 |
| Clock rises again | 10 | 01 | 1001 |

The first exposure really does use the new filter with the old exposure setting. A common mistake is to assume that the register waits until the operator finishes both adjustments. It has no signal telling it what the operator intends. You can predict the saved setting by placing a ruler at the rising edge and reading down all four input traces there.

### Remember

- Give each input bit a storage bit in the same position.
- Read every data wire at the same active edge.
- Between edges, use the word from the last capture.
