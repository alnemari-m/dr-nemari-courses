---
title: Calculating the minimum clock period
part: true
code: DLD-14.4
course: Digital Logic Design
lecture: 14
lecture_title: Synchronous timing
idea: At zero skew, 2 ns maximum clock-to-Q, 7 ns maximum logic delay and 1 ns setup give a 10 ns minimum period.
youtube: ''
prev: DLD-14.3
next: DLD-15.1
tries:
- code: Question 1 of 5
  q: 'Two scoreboard registers share a rising-edge clock with zero skew. The sending register has a maximum clock-to-$Q$ delay of $3\,\text{ns}$, and two alternative logic paths from its output to the receiving register''s input have maximum delays of $5\,\text{ns}$ and $8\,\text{ns}$. The receiver needs $2\,\text{ns}$ of setup time. What minimum clock period meets setup for both paths, in whole nanoseconds?

    '
  answer: '13'
  accept:
    num: 13
  explain: 'Place the launching clock edge at time zero. The new word can take up to 3 ns to appear at the sending register''s output. Starting from that latest launch time, the shorter logic path can finish by $3+5=8$ ns. The longer path can take until $3+8=11$ ns. A clock that works for both routes must allow for the later arrival at the receiving input.


    The arriving value still needs two full nanoseconds of stable time before the next sampling edge. That places the earliest safe next edge at $11+2=13$ ns. With zero skew, both registers see their corresponding clock edges at the same time, so the edge-to-edge interval on this trace is the clock period. Check a 12 ns period by working backward. Its setup deadline would be 10 ns, one nanosecond earlier than the longer path can guarantee.


    An answer of 18 ns comes from adding both logic delays to the clock-to-output delay and the setup time. Adding the path delays would make sense if a change had to pass through one set of gates and then the other. Here the two paths start at the same register output and the delays can elapse in parallel. In a scoreboard chip, the slowest such route can set the shortest usable clock period even when other routes finish early.

    '
- code: Question 2 of 5
  q: 'Two flip-flops with zero clock skew transfer a bit in one $12\,\text{ns}$ cycle. The sender''s maximum clock-to-$Q$ delay is $2\,\text{ns}$ and the receiver needs $3\,\text{ns}$ of setup. What is the largest maximum logic delay you can allow between them? Enter whole nanoseconds.

    '
  answer: '7'
  accept:
    num: 7
  explain: 'Put the launch at zero and the next capture at twelve. Reserve the final three nanoseconds for the receiving pin to remain steady, giving a data deadline at nine nanoseconds. At the other end, the sender can take until two nanoseconds after launch to place the new value on its output. The time available to the logic stretches from two to nine. That makes seven nanoseconds the largest maximum delay the gates can have.


    Run the limiting case forward to check the budget. Two nanoseconds in the sender followed by seven in the gates gets the bit to the receiving pin at nine. It can then sit there for the required three before the next clock edge. Allowing nine nanoseconds to the logic would give it the entire interval from launch to the setup deadline, using the same two nanoseconds twice.

    '
- code: Question 3 of 5
  q: 'A one-cycle path has zero clock skew. Clock-to-$Q$ is typically $2\,\text{ns}$ and at most $3\,\text{ns}$. The logic delay is typically $5\,\text{ns}$ and at most $8\,\text{ns}$. The receiver needs $2\,\text{ns}$ of setup. Do these specifications guarantee setup with a $12\,\text{ns}$ period? Enter yes or no.

    '
  answer: 'no'
  accept:
    text:
    - 'no'
    - 'No'
    - 'NO'
  explain: 'A guarantee has to cover the slowest transfer allowed by the specifications. Take the launch edge as time zero. A sender taking its full three nanoseconds followed by logic taking its full eight can deliver the new bit at eleven. With the capture at twelve, this gives only one nanosecond of quiet data before the edge. The receiver requires two, so the answer is no.


    Check the same limit from the receiver. Its deadline is ten nanoseconds after launch, and the largest allowed sender and logic delays add up to eleven. A period of thirteen would cover that arrival and the required setup interval. Using the two typical values gives a total of nine after adding setup, which makes twelve look generous. Typical timings can describe a successful trial while still leaving a slower trial within specification that misses the deadline.

    '
- code: Question 4 of 5
  q: 'Three independent one-cycle paths use a common $12\,\text{ns}$ period and zero skew. Each row lists its own sender maximum, logic maximum and receiver setup time. How much can you shorten the common period and still meet setup on every path? Enter the greatest reduction in whole nanoseconds.


    | Path | Clock-to-$Q$ (ns) | Logic (ns) | Setup (ns) |

    | --- | --- | --- | --- |

    | A | 4 | 2 | 1 |

    | B | 1 | 6 | 2 |

    | C | 2 | 3 | 3 |

    '
  answer: '3'
  accept:
    num: 3
  explain: 'Keep each bit on its own path when you add the delays. A needs $4+2+1=7$ nanoseconds from launch edge to capture edge. B needs $1+6+2=9$, and C needs $2+3+3=8$. The common clock must give each transfer enough time, so nine nanoseconds is the shortest usable period. Starting from twelve, you can take away three nanoseconds.


    Check by computing the spare time separately in each row using the original period. A has five nanoseconds to spare, B has three and C has four. A common reduction spends that same amount of time on every path, so B is the first to run out. Taking the largest entry in each column would combine A''s sender, B''s logic and C''s receiver. No bit travels through that combination. Nine is the resulting period. Subtract it from twelve to find how much time the clock can give up.

    '
- code: Question 5 of 5
  q: 'A sender feeds a shared logic block followed by two branches to separate receivers. Maximum delays are $2\,\text{ns}$ for clock-to-$Q$, $3\,\text{ns}$ for the shared block, then $5\,\text{ns}$ on A or $4\,\text{ns}$ on B. Both receivers need $1\,\text{ns}$ setup. Which single change guarantees a $9\,\text{ns}$ one-cycle period on both paths at zero skew? Enter the decimal option number.


    1. Reduce branch A from $5$ to $3\,\text{ns}$.

    2. Reduce the shared block from $3$ to $1\,\text{ns}$.

    3. Reduce clock-to-$Q$ from $2$ to $1\,\text{ns}$.

    '
  answer: '2'
  accept:
    num: 2
  explain: 'At a nine-nanosecond period both receivers have a data deadline eight nanoseconds after launch. With the original sender taking two nanoseconds, the shared block and the chosen branch together get six. Option one makes A fit that allowance because its logic now takes three plus three. B still takes three plus four, so shortening A alone leaves one receiver late.


    Option two makes the common part take one nanosecond. A then uses one plus five for its logic, and B uses one plus four. Both fit the six available. Their full period requirements including clock-to-output and setup become nine and eight nanoseconds. Finally, option three gives the logic seven nanoseconds by speeding up the sender. The original shared block and A together need eight, so A still fails. Option two is the single change that gives both receivers their full setup time at the target period.

    '
---

How far apart must two rising edges be for one flip-flop to send a bit and another to capture it reliably on the next edge? Follow the bit all the way from the sending clock pin to the receiving data pin. Then allow the quiet time that the receiver needs before its clock samples.

The **launch edge** tells the sending flip-flop to put its new bit on $Q$. Its **maximum clock-to-$Q$ delay** bounds how late that bit can appear. The **maximum logic delay** bounds the additional time the gates can take to settle at the receiver. The **setup time** belongs to the receiving flip-flop. With **zero clock skew**, corresponding clock edges arrive at both flip-flops together. For a transfer taking one cycle, the time from launch to the next capture edge equals one clock period.

Put the launch edge at zero on a timing sketch. Suppose the sender can take $2\,\text{ns}$, the logic can take $7\,\text{ns}$ and the receiver requires $1\,\text{ns}$ of setup. Mark the latest change on $Q$ at $2\,\text{ns}$. Count seven more and the final data can arrive as late as $9\,\text{ns}$. The next edge must wait until at least $10\,\text{ns}$ so the receiver gets its full quiet nanosecond. The minimum period for setup is $T_{\min}=2+7+1=10\,\text{ns}$.

A period of nine nanoseconds looks sufficient if you stop the calculation at data arrival. With that choice the latest permitted arrival would coincide with the sampling edge. Work backward from ten instead. The receiver's deadline is nine, exactly when the sending flip-flop and gates together can guarantee the new value.

### Remember

- Include the sending flip-flop, the logic on the path and the receiving setup time.
- Use maximum delays to check the latest data arrival.
- For several paths, the period must cover the largest complete path total.
