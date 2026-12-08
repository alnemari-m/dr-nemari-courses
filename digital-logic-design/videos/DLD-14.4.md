---
'title': 'Calculating the minimum clock period'
'part': true
'code': 'DLD-14.4'
'course': 'Digital Logic Design'
'lecture': 14
'lecture_title': 'Synchronous timing'
'idea': 'At zero skew, 2 ns maximum clock-to-Q, 7 ns maximum logic delay and 1 ns setup give a 10 ns minimum period.'
'youtube': ''
'prev': 'DLD-14.3'
'next': 'DLD-15.1'
'lab':
- 'type': 'guess'
  'prompt': |
    Launch a bit at time zero. The sender can take 2 ns to change $Q$, then the logic can take 7 ns
    to settle the receiving pin. The receiver needs 1 ns of setup and both registers see the same
    clock with zero skew. Where would you place the earliest guaranteed next rising edge?
  'options':
  - |
    8 ns after launch
  - |
    9 ns after launch
  - |
    10 ns after launch
  'reveal': |
    Place the receiving edge ten nanoseconds after launch. At the two-nanosecond mark the sender can
    just be putting the bit on its output pin. Give that bit the full seven nanoseconds it may need
    in the gates. It can reach its final value at the receiving data pin as late as the
    nine-nanosecond mark. One more quiet nanosecond at that pin brings you to ten, where the next
    edge can sample it.

    Check the tempting nine-nanosecond setting by drawing its setup interval. The receiver would
    need the bit settled at eight, while the gates may legally take until nine. The eight-nanosecond
    setting would budget for logic and setup but would leave out the time spent getting the new bit
    out of the sender. With zero skew, the distance between the launch edge and the following
    capture edge is one clock period. Here the entire trip, including setup, fits in a
    ten-nanosecond period.
- 'type': 'input'
  'prompt': |
    Two flip-flops with zero clock skew transfer a bit in one $12\,\text{ns}$ cycle. The sender's
    maximum clock-to-$Q$ delay is $2\,\text{ns}$ and the receiver needs $3\,\text{ns}$ of setup.
    What is the largest maximum logic delay you can allow between them? Enter whole nanoseconds.
  'answer': '7'
  'accept':
    'num': 7
  'explain': |
    Put the launch at zero and the next capture at twelve. Reserve the final three nanoseconds for
    the receiving pin to remain steady, giving a data deadline at nine nanoseconds. At the other
    end, the sender can take until two nanoseconds after launch to place the new value on its
    output. The time available to the logic stretches from two to nine. That makes seven nanoseconds
    the largest maximum delay the gates can have.

    Run the limiting case forward to check the budget. Two nanoseconds in the sender followed by
    seven in the gates gets the bit to the receiving pin at nine. It can then sit there for the
    required three before the next clock edge. Allowing nine nanoseconds to the logic would give it
    the entire interval from launch to the setup deadline, using the same two nanoseconds twice.
- 'type': 'grid'
  'prompt': |
    Two scoreboard registers share a rising-edge clock with zero skew. Clock-to-$Q$ can take 3 ns,
    and setup takes 2 ns. A bit can use a short logic path of at most 5 ns or a long one of at most
    8 ns. For each proposed one-cycle period mark 1 for a path guaranteed to meet setup and 0
    otherwise. Find the first period that works on both.
  'head':
  - 'Period (ns)'
  - 'Short path'
  - 'Long path'
  'rows':
  - - '9'
    - '?'
    - '?'
  - - '10'
    - '?'
    - '?'
  - - '12'
    - '?'
    - '?'
  - - '13'
    - '?'
    - '?'
  'values': '01'
  'answer': '00101011'
  'explain': |
    Start at the launch edge. The sender can use three nanoseconds before the bit enters either
    path. On the short path it can reach the data pin at eight nanoseconds and finish the
    two-nanosecond setup interval at ten. On the long path those times are eleven and thirteen. Nine
    is too early for either path. At ten and at twelve, only the short path is guaranteed ready.
    Thirteen is the first period that covers both.

    Work backward from twelve to test the row just before both marks turn to one. Its setup deadline
    is ten. The short route delivers by eight, but the long route can still be settling at eleven.
    Adding both logic delays into a single total would give eighteen nanoseconds and reject a period
    that works. Each bit travels through one of those two logic paths. The common clock has to allow
    for the slower complete trip.
- 'type': 'choice'
  'prompt': |
    A one-cycle path at zero skew has a 12 ns period. The sender's clock-to-$Q$ is typically 2 ns
    and at most 3 ns. Logic is typically 5 ns and at most 8 ns. The receiver needs 2 ns of setup.
    Which timing claim can you sign off from these specifications?
  'options':
  - |
    Setup is guaranteed because the typical transfer uses 9 ns including setup.
  - |
    Setup is guaranteed because 8 ns in the logic leaves 4 ns for the typical sender and setup.
  - |
    Setup can fail because the latest permitted arrival leaves only 1 ns before the edge.
  'correct': 2
  'explain': |
    A guarantee has to cover the slowest transfer allowed by the specifications. Take the launch
    edge as time zero. A sender taking its full three nanoseconds followed by logic taking its full
    eight can deliver the new bit at eleven. With the capture at twelve, this gives only one
    nanosecond of quiet data before the edge. The receiver requires two, so this transfer can miss
    setup even with both parts operating within their specifications.

    Check the same limit from the receiver. Its deadline is ten nanoseconds after launch, and the
    largest allowed sender and logic delays add up to eleven. A period of thirteen would cover that
    arrival and the required setup interval. Using the two typical values gives a total of nine
    after adding setup, which makes twelve look generous. Typical timings can describe a successful
    trial while still leaving a slower trial within specification that misses the deadline.
- 'type': 'input'
  'prompt': |
    Three independent one-cycle paths use a common $12\,\text{ns}$ period and zero skew. Each row
    lists its own sender maximum, logic maximum and receiver setup time. How much can you shorten
    the common period and still meet setup on every path? Enter the greatest reduction in whole
    nanoseconds.

    | Path | Clock-to-$Q$ (ns) | Logic (ns) | Setup (ns) |
    | --- | --- | --- | --- |
    | A | 4 | 2 | 1 |
    | B | 1 | 6 | 2 |
    | C | 2 | 3 | 3 |
  'answer': '3'
  'accept':
    'num': 3
  'explain': |
    Keep each bit on its own path when you add the delays. A needs $4+2+1=7$ nanoseconds from launch
    edge to capture edge. B needs $1+6+2=9$, and C needs $2+3+3=8$. The common clock must give each
    transfer enough time, so nine nanoseconds is the shortest usable period. Starting from twelve,
    you can take away three nanoseconds.

    Check by computing the spare time separately in each row using the original period. A has five
    nanoseconds to spare, B has three and C has four. A common reduction spends that same amount of
    time on every path, so B is the first to run out. Taking the largest entry in each column would
    combine A's sender, B's logic and C's receiver. That would give thirteen nanoseconds for a path
    no bit travels. Path B sets the actual nine-nanosecond limit, so the clock can give up three.
- 'type': 'choice'
  'prompt': |
    A sender takes at most 2 ns to change $Q$. Its shared logic block takes at most 3 ns, then
    branch A takes at most 5 ns and branch B at most 4 ns. Both receivers need 1 ns of setup. At
    zero skew, which single change lets **both** capture in a 9 ns cycle?
  'options':
  - |
    Reduce branch A from 5 to 3 ns.
  - |
    Reduce the shared block from 3 to 1 ns.
  - |
    Reduce the sender's maximum clock-to-$Q$ delay from 2 to 1 ns.
  'correct': 1
  'explain': |
    At a nine-nanosecond period both receivers have a data deadline eight nanoseconds after launch.
    With the original sender taking two nanoseconds, the shared block and the chosen branch together
    get six. Option one makes A fit that allowance because its logic now takes three plus three. B
    still takes three plus four, so shortening A alone leaves one receiver late.

    Option two makes the common part take one nanosecond. A then uses one plus five for its logic,
    and B uses one plus four. Both fit the six available. Their full period requirements including
    clock-to-output and setup become nine and eight nanoseconds. Finally, option three gives the
    logic seven nanoseconds by speeding up the sender. The original shared block and A together need
    eight, so A still fails. Option two is the single change that gives both receivers their full
    setup time at the target period.
- 'type': 'explain'
  'prompt': |
    A teammate wants to set the clock period to the time the last signal reaches the receiving pin.
    Use the scoreboard's 3 ns sender, 5 and 8 ns alternative paths, and 2 ns setup requirement to
    explain how you would set a shared clock with zero skew.
  'rubric':
  - |
    I started at launch and gave the latest data arrival for each complete path.
  - |
    I placed the receiver's quiet interval before capture and gave the minimum common period.
  - |
    I explained why the two alternatives are timed separately and showed what goes wrong if the
    next edge lands at the latest arrival.
---

How far apart must two rising edges be for one flip-flop to send a bit and another to capture it reliably on the next edge? Follow the bit all the way from the sending clock pin to the receiving data pin. Then allow the quiet time that the receiver needs before its clock samples.

The **launch edge** tells the sending flip-flop to put its new bit on $Q$. Its **maximum clock-to-$Q$ delay** bounds how late that bit can appear. The **maximum logic delay** bounds the additional time the gates can take to settle at the receiver. The **setup time** belongs to the receiving flip-flop. With **zero clock skew**, corresponding clock edges arrive at both flip-flops together. For a transfer taking one cycle, the time from launch to the next capture edge equals one clock period.

Put the launch edge at zero on a timing sketch. Suppose the sender can take $2\,\text{ns}$, the logic can take $7\,\text{ns}$ and the receiver requires $1\,\text{ns}$ of setup. Mark the latest change on $Q$ at $2\,\text{ns}$. Count seven more and the final data can arrive as late as $9\,\text{ns}$. The next edge must wait until at least $10\,\text{ns}$ so the receiver gets its full quiet nanosecond. The minimum period for setup is $T_{\min}=2+7+1=10\,\text{ns}$.

A period of nine nanoseconds looks sufficient if you stop the calculation at data arrival. With that choice the latest permitted arrival would coincide with the sampling edge. Work backward from ten instead. The receiver's deadline is nine, exactly when the sending flip-flop and gates together can guarantee the new value.

### Remember

- Include the sending flip-flop, the logic on the path and the receiving setup time.
- Use maximum delays to check the latest data arrival.
- For several paths, the period must cover the largest complete path total.
