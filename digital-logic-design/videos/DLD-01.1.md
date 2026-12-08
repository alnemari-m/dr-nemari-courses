---
title: Reading a logic level
part: true
code: DLD-01.1
course: Digital Logic Design
lecture: 1
lecture_title: Logic levels and bits
idea: Input thresholds specify which voltages a receiver must recognize as low or high.
youtube: ''
prev: null
next: DLD-01.2
tries:
- code: Question 1 of 5
  q: 'A greenhouse controller guarantees a low reading at or below $0.80$ V and a high reading at or above $2.00$ V. Its five voltage samples, numbered 1 through 5 in time order, are $0.65$, $0.80$, $1.40$, $2.00$, and $2.35$ V. At which sample can you first guarantee a high reading? Enter the sample number.

    '
  answer: '4'
  accept:
    num: 4
  explain: 'Start with sample 1 and use the two limits printed for the controller input. Sample 1 is $0.65$ V, which falls inside the guaranteed low range. Sample 2 is $0.80$ V. The words “at or below” include the endpoint, so the controller must read this sample as low too.


    At sample 3 the voltage has risen to $1.40$ V. A tempting answer is 3 because this is the first sample above the low limit. But the specification leaves a gap between the two guarantees. A particular controller might already read high at that voltage. Another controller meeting the very same specification could still read low. The voltage alone cannot settle which reading you would get.


    Sample 4 reaches $2.00$ V. The high guarantee includes its endpoint, so **sample 4** is the first one you can mark high with confidence. Sample 5 is also high, but waiting for it would skip a sample that already meets the requirement. Notice that the samples tell you when you can guarantee the reading, even though they never tell you the exact voltage where this particular controller switches. Engineers use these input limits when deciding whether a sensor can deliver a dependable signal to a controller pin.

    '
- code: Question 2 of 5
  q: 'A label printer recognizes a control input as low at or below $0.60$ V and high at or above $1.70$ V. A settled input measures exactly $0.60$ V. Which reading does the specification guarantee? Enter one word, low, high, or unknown.

    '
  answer: low
  accept:
    text:
    - low
  explain: 'Find the upper end of the printer''s low range and compare the measured voltage with it. Both numbers are $0.60$ V. The words “at or below” include a measurement exactly on the limit, so the printer must recognize this input as **low**. You can mark a zero beside this measurement on the test sheet.


    It helps to imagine moving the test setting in steps of one hundredth of a volt. At $0.59$ V the low guarantee applies. It still applies one step higher at $0.60$ V. Only at the next setting, $0.61$ V, do you leave that guarantee while still falling short of the high threshold. Answering “unknown” for the original setting would move the boundary down by one step and discard a voltage that the printer''s specification explicitly covers.

    '
- code: Question 3 of 5
  q: 'An intercom input guarantees low through $500$ mV and high from $1400$ mV upward. A log contains settled readings of $490$, $500$, $510$, $1390$, and $1400$ mV. For how many readings does the specification leave the bit unspecified? Enter a decimal count.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Make one pass through the log and cross off each reading that has a guarantee. At $490$ mV the voltage is below the low limit. At $500$ mV it sits exactly on that limit, so you can cross off both of the first two readings as low. At the other end, the reading of $1400$ mV meets the high limit exactly. Cross it off as high.


    The remaining readings are $510$ mV and $1390$ mV. Each is above $500$ mV and below $1400$ mV. That leaves **2** entries whose bits you cannot determine from the specification. A count of four would include both endpoints in the gap. To check your count, put the entries back into three piles. Two guaranteed lows, two unspecified readings and one guaranteed high account for all five entries in the log.

    '
- code: Question 4 of 5
  q: 'Two instruments share a wire that measures $1.75$ V at both inputs. Meter A guarantees low through $0.65$ V and high from $1.70$ V. Meter B guarantees low through $0.80$ V and high from $1.90$ V. Does that reading guarantee high on both meters? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
  explain: 'Read the voltage against meter A''s limits first. The wire is $0.05$ V above A''s high threshold, so A must recognize a high input. Now keep the voltage fixed and change the specification you are reading. At meter B, $1.75$ V falls above its low limit and below its high threshold. B could read high there, but its specification leaves that reading open. The answer to the question about both meters is **no**.


    Saying “yes” because the instruments share a wire assumes that equal voltages give equal guarantees on different inputs. Imagine increasing the voltage at both pins together. Once it reaches $1.90$ V, it clears the high requirement for both meters. That larger of the two thresholds is the first voltage covered by both high guarantees. The actual test point falls $0.15$ V short.

    '
- code: Question 5 of 5
  q: 'A bench source has settings spaced $10$ mV apart, starting at zero. The voltage at a sensor input can be anywhere within $30$ mV of the setting. The sensor guarantees low through $700$ mV and high from $1800$ mV. What is the largest setting that guarantees low for every allowed error? Enter a whole number of millivolts.

    '
  answer: '670'
  accept:
    num: 670
  explain: 'Start at the source setting and imagine the error taking the voltage upward. That end of the possible readings comes closest to leaving the low range. For a setting of $s$ millivolts, the highest voltage that can reach the input is $s+30$ millivolts. Keep that quantity at or below $700$. Subtracting $30$ gives a setting of at most **670 mV**, which is available on the source.


    Test that choice at both extremes. The input can range from $640$ to $700$ mV, so the whole interval falls in the guaranteed low range. The next available setting, $680$ mV, could deliver $710$ mV and loses the guarantee. Setting the dial to $700$ mV just because the sensor accepts that reading overlooks the difference between the number on the dial and the voltage at the pin.

    '
---

A meter on an input pin reads $1.20$ V. What bit can you write next to that reading? You need one more piece of information to answer. Find the input specification for the device connected to that end of the wire. This device, the **receiver**, assigns a digital meaning to the voltage at its pin.

Look for two limits. The **maximum low-input voltage**, $V_{IL(\max)}$, is the highest voltage the receiver guarantees it will recognize as low. The **minimum high-input voltage**, $V_{IH(\min)}$, is the lowest voltage it guarantees it will recognize as high. Within the input's operating range, a voltage at or below the first limit means low, or $0$. A voltage at or above the second means high, or $1$.

Suppose a desk lamp's control input specifies limits of $0.70$ V and $1.80$ V. A meter records three settled voltages at the pin. Read the measurements in time order. Cover the last column and see what you can promise at each point.

| Sample | Input voltage | Guaranteed reading |
| --- | --- | --- |
| 1 | $0.70$ V | Low |
| 2 | $1.20$ V | Unspecified |
| 3 | $1.80$ V | High |

Where does choosing the nearest limit break down? Sample 2 lies closer to the low limit, yet it exceeds the highest voltage covered by the low guarantee. It also falls below the high guarantee. A particular lamp might respond to this sample. The two limits alone leave its response open. At samples 1 and 3, equality is enough to settle the question.

### Remember

- Look up the limits for the pin that receives the voltage.
- Include each limit in its guaranteed range.
- Leave the bit unspecified when the voltage lies strictly between the limits.
