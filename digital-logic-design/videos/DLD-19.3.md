---
'title': 'Debouncing a synchronized button'
'part': true
'code': 'DLD-19.3'
'course': 'Digital Logic Design'
'lecture': 19
'lecture_title': 'Asynchronous inputs'
'idea': 'A debouncer accepts a new button level only after synchronized samples agree on that level for the required interval.'
'youtube': ''
'prev': 'DLD-19.2'
'next': 'DLD-19.4'
'lab':
- 'type': 'guess'
  'prompt': |
    You’re holding down a button. The controller shows it as pressed and needs three lows in a row
    to accept a release. Its next six synchronized samples are `001000`, earliest first. Predict
    when the pressed lamp first goes dark.
  'options':
  - |
    On sample 1, when the first low arrives.
  - |
    On sample 4, when the third low arrives.
  - |
    On sample 6, at the end of the last group of lows.
  'reveal': |
    Keep a tally beside the pressed lamp. The first two zeros bring the tally to one and then two.
    The one on sample 3 agrees with the level the controller still accepts, so the tally returns to
    zero. Samples 4, 5 and 6 now supply three lows in succession. The lamp goes dark on sample 6,
    when the evidence for release is complete.

    Slide a window three samples wide over the strip to check. Its first view is `001`, then `010`,
    then `100`. Only the final view reads `000`. Turning the lamp off on sample 4 would spend two
    samples of evidence collected before the contact bounced back high. Turning it off on the first
    low would let each short bounce appear as a release. Synchronization delivers the readings on
    the receiving clock. The tally decides when those readings justify changing the displayed
    level.
- 'type': 'grid'
  'prompt': |
    A recorder shows a foot pedal as pressed (`1`). Four consecutive synchronized lows are required
    for release, and no lows are pending. Fill in the pressed lamp after each new reading to decide
    whether it still shows pressed at the end.
  'head':
  - 'Sample'
  - 'Pedal'
  - 'Lamp after sample'
  'rows':
  - - '1'
    - '0'
    - '?'
  - - '2'
    - '0'
    - '?'
  - - '3'
    - '1'
    - '?'
  'values': '01'
  'answer': '111'
  'explain': |
    The pedal starts with an accepted high level. The first low reading supplies one piece of
    evidence for a release and the second supplies another. The circuit needs four in a row before
    it changes the accepted level. At this point it still shows pressed. The high reading agrees
    with that accepted level, so it clears the pending release count. The answer is **yes**.

    You can check the result without a counter by asking whether the three supplied readings
    contain any complete group of four lows. They cannot, and the initial condition rules out a
    group that started before them. A no answer could come from taking a majority vote. Two of
    these three readings do say low. The pedal uses a consecutive-sample rule, though, so a
    majority of low readings within a short group cannot authorize a release.
- 'type': 'input'
  'prompt': |
    A pushbutton is accepted as high. Its debouncer takes one synchronized reading every 2 ms and
    requires five consecutive lows to accept a release. The first low of a clean release run is
    sampled at 18 ms. How much time elapses from that sample until the accepted level changes?
    Enter a whole number of milliseconds.
  'answer': '8'
  'accept':
    'num': 8
  'explain': |
    Put a mark at 18 ms and write one beside it for the first low already sampled. The marks at 20,
    22, 24 and 26 ms get the counts two, three, four and five. On the mark at 26 ms the required
    run is complete and the accepted level goes low. The time from the first mark to that last one
    is $26-18=8$ ms.

    Counting the gaps gives the same result. Five sample marks have four gaps between them, each
    two milliseconds long. An answer of ten milliseconds includes a gap leading up to the first low
    reading. The question starts the stopwatch at the instant that reading is already available. If
    you started timing at the mechanical movement of the button, you would also need to know where
    that movement fell relative to the sampling instants.
- 'type': 'grid'
  'prompt': |
    A game-show buzzer starts with an accepted level of `0` and no pending highs. A change needs
    three consecutive synchronized samples opposite to the accepted level. Fill the accepted level
    after every sample so the first accepted press appears on its actual edge.
  'head':
  - 'Sample'
  - 'Buzzer'
  - 'Accepted'
  'rows':
  - - '1'
    - '1'
    - '?'
  - - '2'
    - '1'
    - '?'
  - - '3'
    - '0'
    - '?'
  - - '4'
    - '1'
    - '?'
  - - '5'
    - '0'
    - '?'
  - - '6'
    - '1'
    - '?'
  - - '7'
    - '1'
    - '?'
  - - '8'
    - '1'
    - '?'
  - - '9'
    - '1'
    - '?'
  'values': '01'
  'answer': '000000011'
  'explain': |
    While the accepted level is zero, keep a pencil tally of consecutive ones. Samples 1 and 2
    bring the tally to one and then two. Sample 3 is zero, so that run ends and the tally returns
    to zero. Sample 4 starts a fresh run with a single one. The zero at sample 5 ends it.
    Throughout these five samples the accepted output stays low.

    Samples 6, 7 and 8 are all high. They bring the tally to one, two and three with no
    interruption, so the accepted output changes at sample **8**. Sample 9 agrees with the newly
    accepted level. You can check the edge number by sliding a three-sample window along the
    readings. The first window containing only ones begins at sample 6, and the debouncer has the
    evidence from that whole window when it reads sample 8.

    A tempting answer is 4 because that is where the third high sample appears if you count every
    one since startup. The low reading at sample 3 is evidence that the earlier two highs failed
    the stability test. A physical buzzer button can bounce several times when pressed, and this
    rule lets the controller recognize a press once the synchronized contact readings hold steady.
- 'type': 'grid'
  'prompt': |
    A bench switch starts with accepted level `0` and no pending change. It needs two consecutive
    opposite readings for a press and the same for a release. Fill the accepted level after each
    reading. Watch where the output changes direction.
  'head':
  - 'Sample'
  - 'Switch'
  - 'Accepted'
  'rows':
  - - '1'
    - '1'
    - '?'
  - - '2'
    - '1'
    - '?'
  - - '3'
    - '0'
    - '?'
  - - '4'
    - '1'
    - '?'
  - - '5'
    - '0'
    - '?'
  - - '6'
    - '0'
    - '?'
  - - '7'
    - '0'
    - '?'
  - - '8'
    - '1'
    - '?'
  - - '9'
    - '1'
    - '?'
  - - '10'
    - '0'
    - '?'
  'values': '01'
  'answer': '0111100011'
  'explain': |
    The opening pair of ones takes the switch high on sample 2. Sample 3 is a single low and sample
    4 brings the reading back high, clearing that release attempt. Samples 5 and 6 are both low, so
    sample 6 takes the accepted level low. The extra low at sample 7 agrees with the new level.
    Samples 8 and 9 are both high, accepting another press. The last low starts a release attempt
    that has only one reading.

    The accepted changes are a rise, a fall and a rise, for a total of **3**. As a check, write the
    accepted level after every sample. The result is `0111100011`, starting from zero before the
    first character. Counting every change of direction on the input would also count the brief low
    at sample 3 and the final low at sample 10. Neither lasts long enough to change the output.
- 'type': 'input'
  'prompt': |
    A button requires the same unknown number of consecutive opposite readings to accept a press or
    a release. Starting low with no pending change, four synchronized highs leave its output low
    throughout. One low follows. The next five highs have taken the output high by the fifth. The
    button then reads low, low, high, low. How many additional consecutive lows are needed now to
    accept release? Enter a decimal sample count.
  'answer': '4'
  'accept':
    'num': 4
  'explain': |
    Use the first run to put a lower bound on the threshold. Four highs in a row would have caused
    a press at any threshold of four or less. The output stays low, so the threshold is at least
    five. The single low clears that run. The fresh run of five highs succeeds, so the threshold is
    at most five. Together those observations fix it at five samples.

    Now start with the accepted high level. The first two lows count toward a release. The high
    between the second and last lows clears that evidence. The last low starts a new run of length
    one, leaving $5-1=4$ additional lows to supply. An answer of two would count all three lows in
    the final group toward the same release. Reading the group backward from its end makes the
    interruption visible as soon as you reach the high.
- 'type': 'explain'
  'prompt': |
    Imagine a foot pedal that chatters during release. Explain how to turn its synchronized
    readings into one release event. Give your partner a short sample sequence with an interruption
    and point to the sample that finally counts.
  'rubric':
  - |
    I stated the initial accepted level and the required run length.
  - |
    I showed how a reading equal to the accepted level clears a pending run.
  - |
    I kept the displayed level steady through the interruption and identified the sample that
    changes it.
  - |
    I distinguished the synchronized contact reading from the accepted pedal level.
---

How can one press of a button look like several presses even after its signal goes through a synchronizer? As the contacts touch, they can spring apart and touch again. A synchronizer can faithfully deliver several of those changes to the receiving clock. To decide when the user has pressed or released the button, look for a level that persists across a run of samples.

**Contact bounce** means the electrical contact opens and closes repeatedly during one mechanical action. A **debouncer** keeps the last accepted level until enough consecutive synchronized readings support a change. Its **pending count** records how many readings in a row have disagreed with the accepted level. A reading that agrees with the accepted level clears that count.

Take an active-high button that you are already holding down. The accepted level is one. The circuit requires three consecutive readings before it accepts a release. Read the columns left to right. Each count is the value kept after processing that sample.

| Sample number | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Synchronized level | 0 | 0 | 1 | 0 | 0 | 0 |
| Pending count | 1 | 2 | 0 | 1 | 2 | 0 |
| Accepted level | 1 | 1 | 1 | 1 | 1 | 0 |

Sample 3 agrees with the stored one. The early pair of zeros loses its claim on the count. Sample 6 supplies the third zero in the new run, so the circuit accepts the release and clears the count on that sample. Adding up zeros from both runs would report a release at sample 4, just one sample after the button last read high.

### Remember

- Feed the debouncer readings from the synchronized signal.
- Keep the accepted level through an interrupted run.
- Change the output on the sample that completes the required run.
