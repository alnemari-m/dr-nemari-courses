---
'title': 'Checking a high output'
'part': true
'code': 'DLD-01.4'
'course': 'Digital Logic Design'
'lecture': 1
'lecture_title': 'Logic levels and bits'
'idea': 'A guaranteed high output of 2.4 V leaves 0.4 V of margin above a receiver’s 2.0 V high threshold.'
'youtube': ''
'prev': 'DLD-01.3'
'next': 'DLD-02.1'
'lab':
- 'type': 'guess'
  'prompt': |
    A board sends at least $2.40$ V for high. Its display promises high from $2.00$ V upward. If you could dial up the cable loss in steps of $0.01$ V, what is the **last** loss at which every allowed board still guarantees a high?
  'options':
  - |
    $0.39$ V
  - |
    $0.40$ V
  - |
    $0.41$ V
  'reveal': |
    Set the board to its weakest permitted high, $2.40$ V, and follow the signal to the display. With a $0.39$ V drop the display gets $2.01$ V. Turn the dial one more click and the display gets exactly $2.00$ V. Its promise starts at that voltage, so the last safe loss is **$0.40$ V**. A board that sends a stronger high will still clear the threshold at the same loss.

    One more click would let the weak board deliver $1.99$ V. You might still see a high on your particular display, but the specification lets another display behave differently there. Stopping at $0.39$ V makes the opposite error by giving up a click the display explicitly allows. The difference between the minimum high output and the minimum recognized high input tells you the total loss you can plan for along the connection.
- 'type': 'choice'
  'prompt': |
    A beacon driver has a $3.30$ V supply and lists $3.05$ V typical and $2.70$ V minimum for its high output under load. Pick the sending voltage you could count on even for a driver that only just passes its test.
  'options':
  - |
    $3050$ mV
  - |
    $3300$ mV
  - |
    $2700$ mV
  'correct': 2
  'explain': |
    Picture a driver that just passes the high-output test. The manufacturer allows its pin to be as low as $2.70$ V under the stated conditions, so your calculation has to work even from that starting point. Convert this voltage into the units on the test sheet. Each volt is $1000$ mV, giving $2.70\times1000=2700$ mV. Enter **2700 mV** for the sending pin.

    An answer of $3050$ mV takes the typical value. If the driver on the bench actually sends $2700$ mV, that choice gives you a fictitious $350$ mV to spend on losses. Using the $3300$ mV supply would give even more apparent room. The output specification gives a separate number for the pin precisely because a high under load can sit below the supply voltage.
- 'type': 'input'
  'prompt': |
    A pump panel guarantees at least $2.4$ V on its RUN wire when high, and the indicator input recognizes any voltage at or above $2.0$ V as high. A connector can drop the signal by as much as $0.25$ V. After that worst-case drop, how much further could the voltage fall and still guarantee a high reading? Enter the exact number of millivolts.
  'answer': '150'
  'accept':
    'num': 150
  'explain': |
    Take the smallest high voltage the panel promises, $2.4$ V. Subtract the largest connector drop, $0.25$ V, to find the smallest voltage you can count on at the indicator. That gives $2.15$ V. From there the signal can fall to $2.0$ V while the indicator still has to read high. The remaining distance is $2.15-2.00=0.15$ V, or **150 mV**.

    You can check the calculation by starting from the receiver and working back toward the panel. To deliver exactly $2.00$ V after both losses, the panel must supply $2.00+0.15+0.25=2.40$ V. It promises that much even in the worst case. If the extra loss were 151 mV, a panel delivering its minimum could put the indicator at $1.999$ V. At that point the high reading would depend on the particular receiver.

    The tempting answer of 400 mV is the whole difference between the panel's guaranteed high and the indicator's threshold. The connector has already used 250 mV of that allowance. This is also why a larger voltage measured on a single panel would be a poor starting point for the design. Engineers budget these drops when a board has to send a dependable high level through a cable to an indicator on a front panel.
- 'type': 'input'
  'prompt': |
    A door display guarantees a high reading from $2.15$ V upward. The cable between its driver and input can lose up to $180$ mV. What is the smallest guaranteed high-output voltage the driver can specify and still meet the display's requirement? Enter a whole number of millivolts.
  'answer': '2330'
  'accept':
    'num': 2330
  'explain': |
    Mark the required voltage at the receiving end first. The display needs $2150$ mV after the cable has taken its share. To find what the driver must provide, put the largest cable loss back into that voltage. The sending pin needs to guarantee at least $2150+180=2330$ mV. A driver with a minimum high output of **2330 mV** meets the requirement.

    Send that value down the cable as a check. Taking away $180$ mV delivers exactly $2150$ mV, and equality qualifies as high. A driver promising just $2329$ mV could deliver $2149$ mV after the same loss. The tempting subtraction $2150-180=1970$ mV goes the wrong way along the cable. It would make the proposed sending voltage lower than the display needs even before any drop takes place.
- 'type': 'grid'
  'prompt': |
    An old link sends at least $2.90$ V for high and needs $2.50$ V at its reader. Its replacement sends at least $2.70$ V and needs $2.25$ V. Try each cable drop on both links. Mark $1$ when high is still guaranteed and $0$ when the guarantee is lost. Does the replacement really have less margin?
  'head':
  - 'Drop (V)'
  - 'Old link passes?'
  - 'Replacement passes?'
  'rows':
  - - '0.40'
    - '?'
    - '?'
  - - '0.43'
    - '?'
    - '?'
  - - '0.45'
    - '?'
    - '?'
  'values': '01'
  'answer': '110101'
  'explain': |
    With a $0.40$ V drop the old reader gets at least $2.50$ V and the replacement gets at least $2.30$ V. Both pass. At $0.43$ V the old link can fall to $2.47$ V, below its threshold. The replacement still delivers at least $2.27$ V, so only its column gets a one. At $0.45$ V the old link can fall to $2.45$ V while the replacement just meets its $2.25$ V requirement. The replacement passes this row too.

    The claim that the replacement has less margin is **false**. The old link allows $2.90-2.50=0.40$ V of loss and the replacement allows $2.70-2.25=0.45$ V. Looking only at the new driver would suggest that its weaker high costs you $0.20$ V. The new reader's threshold drops by $0.25$ V, which more than makes up for that loss.
- 'type': 'grid'
  'prompt': |
    Test all six transmitter–display pairs with a cable that loses $150$ mV. Each row gives the transmitter's minimum high. Each display is named for the voltage it needs at its pin. Mark $1$ if the pair guarantees high after the loss and $0$ otherwise. How many pairs pass?
  'head':
  - 'Transmitter (mV)'
  - '2050 mV display'
  - '2350 mV display'
  'rows':
  - - '2200'
    - '?'
    - '?'
  - - '2500'
    - '?'
    - '?'
  - - '2700'
    - '?'
    - '?'
  'values': '01'
  'answer': '101111'
  'explain': |
    Subtract the cable loss from each transmitter's minimum output before choosing a display. The three receiving-end voltages are $2050$, $2350$, and $2550$ mV. The first reaches the threshold of the $2050$ mV display exactly and falls short of the other. The second reaches both thresholds, including the higher one exactly. The third clears both. Counting working pairs gives $1+2+2=5$, so **5** pairs guarantee a high reading.

    You can also count by display. All three transmitters can deliver at least $2050$ mV at the far end. Only the two larger transmitters can deliver at least $2350$ mV there. A count of three can arise from throwing out both pairs that land exactly on a threshold. In each of those cases the cable has used the entire high margin, and the voltage still qualifies as high.
- 'type': 'explain'
  'prompt': |
    A technician measures a $3.30$ V supply and budgets $1.30$ V of loss for a display that needs $2.00$ V. The board guarantees $2.40$ V on its high output. Walk the technician from the sending pin to the receiving pin and correct the budget.
  'rubric':
  - |
    I identified the weakest promised pin voltage and explained why the supply reading cannot replace it.
  - |
    I calculated the $0.40$ V budget and described what the display sees when all of it is used.
  - |
    I tested a larger loss on a board sending exactly its minimum and said which guarantee is lost.
---

A board promises to send at least $2.4$ V for high. Its display needs at least $2.0$ V to recognize high. How much voltage can disappear along the connection while the display still has to read a one? This time, start at the lowest permitted sending voltage and follow the signal downward.

The **minimum high-output voltage**, $V_{OH(\min)}$, is the lowest voltage the driver guarantees when it sends high under the stated conditions. The **minimum high-input voltage**, $V_{IH(\min)}$, is the lowest arriving voltage the receiver guarantees it will read as high. The **high noise margin** measures the distance the worst permitted high can fall before reaching the receiver's high threshold. Subtract the threshold from the output guarantee to get $NM_H=V_{OH(\min)}-V_{IH(\min)}$.

For this board and display, the distance is $2.4-2.0=0.4$ V. Try a loss of $0.3$ V along the connection. Starting from $2.4$ V leaves $2.1$ V at the display, so the high is guaranteed. A loss of exactly $0.4$ V puts the pin at $2.0$ V, which still qualifies. With a loss of $0.41$ V, the same board could deliver $1.99$ V at the display. That falls below the high guarantee even if the particular display on your bench still shows a one.

Where does using the board's supply voltage break down? A board powered at $3.3$ V can meet its output specification while sending only $2.4$ V. Counting from the supply would give you credit for voltage the driver never promises to put on the wire.

### Remember

- Locate the driver's lowest guaranteed high output.
- Subtract the receiver's high threshold to find the high noise margin.
- Check the receiving pin after the largest allowed voltage drop.
