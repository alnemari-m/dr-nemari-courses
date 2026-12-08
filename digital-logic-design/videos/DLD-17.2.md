---
title: Reading a Moore output
part: true
code: DLD-17.2
course: Digital Logic Design
lecture: 17
lecture_title: Finite-state models
idea: A Moore state diagram labels each state with its output because the current state alone determines that output.
youtube: ''
prev: DLD-17.1
next: DLD-17.3
tries:
- code: Question 1 of 5
  q: 'A cabinet''s Moore fan controller commands one fan on in Quiet, two in Cool and three in Boost. It starts in Quiet, where a warm reading at a rising edge takes it to Cool. That edge samples warm, then halfway to the next edge the reading changes to hot, which will take Cool to Boost when sampled. Once the hot reading has settled and before the next edge, how many fans does the controller command on?

    '
  answer: '2'
  accept:
    num: 2
  explain: 'Place a pencil on Quiet to represent the state stored before the first edge. When that edge samples warm, follow the warm arrow once and put the pencil on Cool. The output attached to Cool commands two fans on. Now move along the time axis to the instant the sensor changes to hot. No further rising edge has occurred, so the pencil is still on Cool and its output is still **2**.


    In a Moore diagram the state has two jobs here. Its name lets you find the possible next moves, and its output label tells you what the controller commands during its stay there. The hot reading picks the outgoing arrow that the controller will follow if the reading remains hot until the next edge. You can cover all the outgoing arrows with a sheet of paper and still read the present fan command from the Cool label alone.


    An answer of 3 moves the pencil along the hot arrow as soon as the sensor reading changes. Three fans will be called for once an edge actually places the controller in Boost. A cabinet fan controller can use this arrangement to keep a command steady through sensor changes between clock edges.

    '
- code: Question 2 of 5
  q: 'A bag sealer''s Moore diagram labels one circle `Hold/10`. Its command bits are clamp, heater from left to right, and one means on. The state register holds Hold. Which actuator is on? Enter clamp or heater.

    '
  answer: clamp
  accept:
    text:
    - clamp
    - Clamp
  explain: 'Put the two actuator names above the two positions in the word. The left position belongs to the clamp and contains a one. The right position belongs to the heater and contains a zero. Since a one turns its actuator on, the active actuator is the **clamp**. The word after the slash is already the complete command for a stay in Hold. You can do the reading even if someone covers every arrow leaving that circle.


    As a wiring check, imagine touching a probe first to the clamp command and then to the heater command. The two readings in that order must reproduce the printed word. Answering heater would give zero at the first probe and one at the second, reproducing the word `01`. Reading output positions in the stated order matters even when the state name sounds like a hint.

    '
- code: Question 3 of 5
  q: 'A copier has Moore labels `Ready/0`, `Read/1`, `Write/1` and `Done/0` for its busy lamp. It starts in Ready. Four edges leave it in Read, Write, Write and Done. A probe samples the lamp once at startup and once after each edge settles. Enter exactly five bits, earliest reading on the left.

    '
  answer: '01110'
  accept:
    text:
    - '01110'
    - '0b01110'
    - 0B01110
  explain: 'Make space for five readings and put Ready above the first space. Its label fills that space with zero. At the first edge the copier enters Read, which supplies a one. The second edge changes the state to Write. Look up Write separately even though its lamp also reads one. The third edge leaves the copier in Write for a second reading of one. Done supplies the last zero. Reading the spaces in time order gives `01110`.


    You can check the middle of the trace by asking when a person watching just the lamp sees it switch. It lights as the copier leaves Ready and goes dark as the copier enters Done. The change from Read to Write leaves it lit throughout. An answer of `01100` turns the lamp off on the repeated visit to Write. The lamp indicates occupancy of a busy state on every reading, including a second reading in the same state.

    '
- code: Question 4 of 5
  q: 'A scanner has Moore labels `Park/1` and `Sweep/0` for its cover-release signal. Each log row is taken after settling and lists the current state, the request input and the reported release bit. Which decimal row number has the wrong release bit?


    | Row | State | Request | Release |

    | --- | --- | --- | --- |

    | 1 | Park | 0 | 1 |

    | 2 | Sweep | 1 | 0 |

    | 3 | Park | 1 | 0 |

    | 4 | Sweep | 0 | 0 |

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Cover the request column while you reconstruct the release column. In row 1 the register holds Park, so the cover can be released and the recorded one agrees. Row 2 names Sweep, whose release bit is zero. Row 3 again names Park, so its release entry should be one. Row 4 is another Sweep reading and correctly carries zero. The first and only disagreement with the printed state labels is row **3**.


    There is a second way to spot the problem. Collect the two Park readings and compare them. They claim different outputs during stays in the same state, and the Park label tells you which claim is wrong. It is tempting to accept row 3 on the grounds that a request might start a sweep. Even if it does select that next move, the row explicitly records Park as the stored state at the observation time.

    '
- code: Question 5 of 5
  q: 'A camera''s Moore shutter is open in Expose and Hold, closed in Dark. Dark goes to Expose on 1 and stays on 0. Expose always goes to Hold. Hold goes to Dark on 0 and stays on 1. Starting in Dark, rising edges at 6, 12, 18, 24 and 30 ns sample `11001` from left to right. Assume zero delay. During the observation from 9 to 34 ns, for how many whole nanoseconds is the shutter open? Enter a decimal duration in ns.

    '
  answer: '13'
  accept:
    num: 13
  explain: 'The one at 6 ns moves the camera into Expose and opens the shutter. At 12 ns the state changes to Hold. Both labels call for an open shutter, so this edge lies inside one continuous exposure. The zero at 18 ns takes Hold to Dark and closes the shutter. The next zero at 24 ns keeps it closed. The one at 30 ns starts another exposure that continues past the end of the observation.


    Intersect those open intervals with the time the observer is watching. The first contributes $18-9=9$ ns and the second contributes $34-30=4$ ns. Together they give **13** ns. As a check, the full observation lasts 25 ns and the only closed stretch inside it lasts 12 ns. An answer of 16 includes the three nanoseconds from 6 to 9 when the shutter was already open but the observation had yet to begin.

    '
---

When an index sensor comes on, does a label printer immediately turn on its print head? You can answer by locating the print command on the controller diagram. If the command is written inside a state circle, read the circle the printer currently occupies. The sensor reading tells you which arrow the controller can take at the next active edge.

A **Moore output** is an output whose value is fixed by the current state. The **current state** is the state held in the register. A **state label** such as `Turn/10` gives the state name and its output word. Here the left bit controls the turntable motor and the right bit controls the print head. Each bit keeps that meaning everywhere in the drawing.

| Observation | Current state label | Motor | Print head |
| --- | --- | --- | --- |
| Before the start edge | Home/00 | 0 | 0 |
| After the start edge settles | Turn/10 | 1 | 0 |
| Index sensor rises between edges | Turn/10 | 1 | 0 |
| After the edge that samples index settles | Print/01 | 0 | 1 |

Put a finger on Home. The start edge moves your finger to Turn, so the motor runs while the label comes into position. When the sensor rises, find the arrow from Turn to Print. Leave your finger on Turn until the edge that samples the sensor. Once the state change settles, read both bits inside Print. That procedure also works when two neighboring circles happen to carry the same output.

Following the arrow with your finger as soon as the sensor rises starts the print head early. The sensor has selected a destination, but the state register still holds Turn during that part of the trace.

### Remember

- Read the settled command from the occupied circle.
- Use the sampled input to choose a move at the active edge.
- Two states can have the same output and still have different next moves.
