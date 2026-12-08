---
'title': 'Finding the low noise margin'
'part': true
'code': 'DLD-01.3'
'course': 'Digital Logic Design'
'lecture': 1
'lecture_title': 'Logic levels and bits'
'idea': 'The low noise margin is the receiver’s maximum low-input voltage minus the driver’s maximum low-output voltage.'
'youtube': ''
'prev': 'DLD-01.2'
'next': 'DLD-01.4'
'lab':
- 'type': 'guess'
  'prompt': |
    A pedal on your bench sends $0.05$ V when pressed. Replacement pedals may send as much as $0.25$ V for the same low. The reader accepts low through $0.70$ V. What upward voltage bump could you allow on the cable for **every** pedal?
  'options':
  - |
    $0.45$ V
  - |
    $0.65$ V
  - |
    $0.70$ V
  'reveal': |
    Fit the replacement pedal that sends the highest allowed low, $0.25$ V. Turn the disturbance up until the reader is just on its low limit. You have room for $0.70-0.25=0.45$ V. At that setting the reader sees exactly $0.70$ V and must still register the press. Another hundredth of a volt would put this pedal at $0.71$ V. A pedal that started lower has at least as much room for the bump.

    The bench reading makes $0.65$ V look affordable. That bump would indeed take your particular pedal from $0.05$ V to the limit. Try it on the replacement and the reader could see $0.90$ V, outside its low guarantee. This distance from the highest permitted low output to the receiver's low limit is the **low noise margin**. It measures how much interference the low signal can tolerate even on the least favorable allowed unit.
- 'type': 'grid'
  'prompt': |
    A keypad maker allows low outputs through $580$ mV. The reader guarantees low through $550$ mV and the wire adds nothing. Try the measured keypad and two possible replacements. Mark $1$ where the reader **guarantees low** and $0$ where that guarantee runs out. Does every allowed keypad pass?
  'head':
  - 'Keypad output (mV)'
  - 'Guaranteed low?'
  'rows':
  - - '440'
    - '?'
  - - '550'
    - '?'
  - - '580'
    - '?'
  'values': '01'
  'answer': '110'
  'explain': |
    With no voltage change along the wire, you can copy each keypad voltage straight across to the reader. The measured keypad delivers $440$ mV, below the reader's limit, so mark the first row with a one. At $550$ mV the guarantee still holds, giving the second one. The replacement delivering $580$ mV is allowed by the maker, yet it exceeds the reader's limit. Mark that row with a zero. This zero records a failed guarantee check. The reader's actual bit at that voltage is unspecified by the low limit.

    Can you count on every keypad? **No**. Subtract the worst allowed output from the reader's limit and the margin is $550-580=-30$ mV. The link is already short by $30$ mV before any noise arrives. Marking every row as a pass because the measured keypad works would give every replacement the benefit of a measurement made on just one unit.
- 'type': 'choice'
  'prompt': |
    A reader accepts low through $750$ mV. Switch module A can send up to $290$ mV for low and B can send up to $410$ mV. Pick the module that can tolerate the larger upward disturbance across all units meeting its specification.
  'options':
  - |
    Module B
  - |
    Module A
  'correct': 1
  'explain': |
    Use the same finish line for both modules. Each low signal can rise to $750$ mV at the input and still be guaranteed low. For module A the worst starting point is $290$ mV, leaving $750-290=460$ mV. For module B the worst starting point is $410$ mV, leaving $750-410=340$ mV. Module **A** has the larger allowance.

    Try an upward disturbance of $400$ mV to see the difference. Even A's highest allowed low output would reach only $690$ mV. B's highest allowed low output could reach $810$ mV and lose the low guarantee. Choosing B because it has the larger output specification reverses the meaning of that number. A larger allowed voltage on a low output places the signal closer to the upper edge of the low range before any disturbance arrives.
- 'type': 'input'
  'prompt': |
    A freezer door sensor guarantees a low output of at most $0.35$ V, and one unit measures $0.10$ V in the workshop. The alarm input accepts a low up through $0.80$ V. Across all units meeting the specification, what is the largest upward voltage disturbance a low signal can tolerate and still be guaranteed low? Enter the exact number of millivolts.
  'answer': '450'
  'accept':
    'num': 450
  'explain': |
    Picture the unit that starts closest to the receiver's low limit. Its low output could be as high as $0.35$ V and still satisfy the sensor specification. An upward disturbance on the cable adds to that voltage. At the largest disturbance we can allow, the voltage arriving at the alarm will just reach $0.80$ V.

    The distance between the two voltages is $0.80-0.35=0.45$ V. There are 1000 millivolts in a volt, so the low noise margin is **450 mV**. Try that disturbance on the worst allowed unit. The alarm sees $350+450=800$ mV, exactly the highest voltage it promises to read as low. With even 451 mV of disturbance, that same unit could deliver 801 mV, outside the guarantee. A unit starting from a lower voltage has more room.

    An answer of 700 mV comes from subtracting the workshop reading of 100 mV from the 800 mV limit. That calculation describes the room available at the moment of that measurement. Applying it to a unit starting at 350 mV would put the input at 1050 mV. Board designers use the guaranteed low noise margin to judge how much interference a sensor cable can pick up near equipment such as a freezer motor.
- 'type': 'input'
  'prompt': |
    A floor mat sends low through a cable that can add as much as $230$ mV. Its controller accepts low through $720$ mV. You are writing the mat's output specification. What is the largest maximum low-output voltage you can allow and still guarantee low at the controller? Enter a whole number of millivolts.
  'answer': '490'
  'accept':
    'num': 490
  'explain': |
    Work back from the voltage the controller can just accept. When the cable adds its full $230$ mV, the arriving signal can be as high as $720$ mV. Take the cable's contribution out of that total to find how much can come from the mat itself. The highest output you can allow is $720-230=490$ mV. You can therefore specify a maximum low output of **490 mV**.

    Now send that worst allowed voltage forward. It arrives at $490+230=720$ mV, right on the inclusive low limit. Allow a mat with an output just one millivolt higher and the same cable could deliver $721$ mV. An answer of $230$ mV would use the cable pickup as the driver's limit. Such a mat would work, but you could allow a higher output and still meet the controller's requirement.
- 'type': 'input'
  'prompt': |
    A switch sends at most $260$ mV when low. Its first cable can pick up $40$ mV on the way to a reader that accepts low through $680$ mV. Its second cable can pick up $180$ mV on the way to a reader that accepts low through $750$ mV. A test source adds the same upward disturbance to both branches in increments of $50$ mV. With both pickups at their maximum, how many whole increments can you add and still guarantee low on both inputs? Enter a decimal count.
  'answer': '6'
  'accept':
    'num': 6
  'explain': |
    Trace each path once before turning up the test source. The first input can start as high as $260+40=300$ mV, leaving $680-300=380$ mV. The second input can start at $260+180=440$ mV, leaving $750-440=310$ mV. The same added disturbance reaches both, so it has to fit inside the smaller allowance.

    Six increments add $300$ mV. The two inputs then reach at most $600$ mV and $740$ mV, both inside their low ranges. A seventh increment would make the addition $350$ mV. The first reader could still accept its $650$ mV signal, but the second could reach $790$ mV, beyond its limit. The largest count is **6**. Picking the reader with the lower threshold as the limiting one would give seven. That reader has more room left because its cable picks up so much less voltage.
- 'type': 'explain'
  'prompt': |
    A colleague wants to budget cable noise from a single freezer sensor's $100$ mV bench reading. Its specified maximum low is $350$ mV and the alarm accepts low through $800$ mV. Show them how to set a noise allowance they can also use for replacement sensors.
  'rubric':
  - |
    I explained which sensor sets the worst starting voltage and why the measurement looks more favorable.
  - |
    I found the allowable rise from the two limits and explained why reaching the receiver limit is safe.
  - |
    I sent the worst allowed signal through the cable at that rise and at a slightly larger rise.
---

A switch sends a low level down a cable. How far can the voltage rise on its way to the receiver before you lose the guarantee of a low reading? Start at the sending end. The **driver** is the device that puts a voltage on the wire. Its **maximum low-output voltage**, $V_{OL(\max)}$, is the highest voltage it promises to produce when it sends low under the stated operating conditions.

At the other end, find the receiver's **maximum low-input voltage**, $V_{IL(\max)}$. This is the highest arriving voltage that still counts as a guaranteed low. Mark both limits on a voltage scale. The distance upward from the driver's mark to the receiver's mark is the **low noise margin**. Calculate it as $NM_L=V_{IL(\max)}-V_{OL(\max)}$. A positive result tells you how much voltage can be added to the worst allowed low output.

Imagine a foot pedal that sends at most $0.25$ V when pressed. Its reader accepts low through $0.70$ V. The margin is $0.70-0.25=0.45$ V. With a rise of exactly $0.45$ V, even the pedal starting at $0.25$ V delivers just $0.70$ V. Increase the rise to $0.46$ V and that pedal could deliver $0.71$ V, outside the reader's low guarantee.

Where does a budget based on a bench reading break down? Your pedal might measure $0.05$ V and appear to have $0.65$ V of room. A replacement pedal delivering the allowed $0.25$ V would use up the first $0.20$ V of that apparent room before any disturbance reached the wire.

### Remember

- Start with the highest low voltage the driver can deliver.
- Subtract that voltage from the receiver's upper limit for low.
- Check the budget by adding the disturbance back to the driver's low voltage.
