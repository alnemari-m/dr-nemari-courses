# Distributed Systems

For systems students moving from one machine to several, this course studies services whose participants can fail independently and observe events in different orders. You will specify a replicated service, test it under message delay and restart, and apply the same reasoning to the communication and recovery costs of distributed model training and serving.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Systems and compilers · Course code: DIST

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Operating Systems](../operating-systems/) supplies concurrency and persistence. [Computer Networks](../computer-networks/) supplies transport, routing, and latency models.

## Learning outcomes

- Specify the observable guarantees of a distributed read or write.
- Derive causal order from a history of local and message events.
- Trace leader election and log commitment under a crash-failure model.
- Test a replicated service against a reference specification.
- Estimate collective communication and recovery costs for a sharded workload.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read DIST-LL.V (lecture, video).

### L01 · Failure and timing models

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-01.1 | What survives a crash | A crash-stop process never returns, while a recovering process can restart from its durable state. |
| DIST-01.2 | When timing bounds begin to hold | In one model of partial synchrony, message and processing delays obey bounds after an unknown stabilization time. |
| DIST-01.3 | Partitions between live replicas | A network partition can prevent two groups of replicas from communicating while both groups keep running. |
| DIST-01.4 | A heartbeat arrives late | A missed heartbeat deadline can make a slow replica look identical to a crashed one. |

### L02 · Remote calls

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-02.1 | Encoding an increment request | A shared wire format tells the receiver how to decode a counter key and increment amount from bytes. |
| DIST-02.2 | Sharing a deadline across calls | A downstream call inherits only the time remaining in the original request’s budget. |
| DIST-02.3 | The increment with no reply | After a timeout, the client cannot tell whether the server applied the increment and lost the reply. |
| DIST-02.4 | Reading the counter after timeout | With two clients incrementing the same counter, observing one increment does not identify which request succeeded. |

### L03 · Retry semantics

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-03.1 | Setting a counter twice | Setting a counter to a fixed value is idempotent because repeating the assignment has the same effect as applying it once. |
| DIST-03.2 | One identifier per logical request | Reusing a unique request identifier across attempts lets the server distinguish a retry from a second identical increment. |
| DIST-03.3 | Remembering the result across crashes | Atomically persisting the increment and its result under the request identifier lets the Go service answer retries after restart. |
| DIST-03.4 | When deduplication records expire | If the service forgets a request identifier too soon, a delayed retry can apply the original increment a second time. |

### L04 · Clocks and order

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-04.1 | A reply dated before its request | Clock skew can give a reply an earlier wall-clock timestamp than the request that caused it. |
| DIST-04.2 | Ordering causes with Lamport timestamps | If one event happened before another in the causal order, its Lamport timestamp is smaller. |
| DIST-04.3 | Comparing vector clocks | One event causally precedes another exactly when its vector is componentwise no greater and strictly smaller in some component. |
| DIST-04.4 | Two increments with incomparable clocks | Increments stamped (2, 1) and (1, 2) are concurrent because neither vector dominates the other. |

### L05 · Consistent cuts

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-05.1 | Cutting process histories | A cut through process histories is consistent if it includes every causal predecessor of every event it includes. |
| DIST-05.2 | Messages in flight | A channel’s state at a cut contains messages whose sends are included but whose receives are still outside the cut. |
| DIST-05.3 | Recording channels with snapshot markers | On each reliable FIFO channel, a process records messages arriving after its local snapshot and before that channel’s marker. |
| DIST-05.4 | Finding a missing transfer | A snapshot taken between debit and delivery preserves the total balance when it counts the transfer still in the channel. |

### L06 · Replication contracts

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-06.1 | Linearizability and real time | Linearizability places each operation at one instant between invocation and response while satisfying the object’s sequential specification. |
| DIST-06.2 | Preserving each client’s program order | Sequential consistency requires one legal operation order that preserves each client’s program order. |
| DIST-06.3 | Making dependencies visible | Causal consistency makes a write visible to a client only once its causal dependencies are visible to that client. |
| DIST-06.4 | A stale read under sequential consistency | With one write, sequential consistency allows another client’s first read to return the initial value even after the writer finishes. |

### L07 · Primary–backup replication

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-07.1 | Reading from a lagging backup | A backup can return an older value while an acknowledged write still awaits replication from the primary. |
| DIST-07.2 | Waiting for a durable backup | Waiting for the backup to persist a write before acknowledging it preserves that write if the primary alone crashes. |
| DIST-07.3 | Fencing the former primary | Fencing prevents a former primary from accepting authoritative writes after a backup takes over. |
| DIST-07.4 | An increment survives failover | If the backup persisted an increment before the primary crashed, retrying it without deduplication can increase the counter again. |

### L08 · Quorum replication

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-08.1 | When reads intersect writes | In a fixed replica set, every read quorum intersects every write quorum if their sizes sum to more than the replica count. |
| DIST-08.2 | Choosing among returned versions | With totally ordered version tags, a quorum reader selects the value with the greatest tag among its replies. |
| DIST-08.3 | Breaking ties between concurrent writes | Including a unique writer identifier in a version tag breaks ties when concurrent writers choose the same counter. |
| DIST-08.4 | A quorum that misses the write | Among four replicas, a write acknowledged by two can be invisible to a read served by the other two. |

### L09 · Consensus foundations

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-09.1 | Agreement across decisions | Agreement requires that no two processes decide different values in the same consensus instance. |
| DIST-09.2 | Which decisions are valid | Under proposal validity, every decided value must have been proposed by some participant. |
| DIST-09.3 | Safety without progress | A protocol that never decides can preserve agreement forever while violating the liveness requirement that correct participants eventually decide. |
| DIST-09.4 | The limit of asynchronous consensus | In a fully asynchronous system with even one possible crash, every deterministic consensus protocol admits an execution that never decides. |

### L10 · Raft elections

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-10.1 | One leader per term | A majority election yields at most one Raft leader per term because each server grants at most one vote per term. |
| DIST-10.2 | Breaking a split vote | Randomized election timeouts give one candidate a chance to collect a majority before its rivals start campaigning. |
| DIST-10.3 | Comparing candidates’ logs | A Raft voter compares last log terms first and uses last log index to break ties when judging candidate freshness. |
| DIST-10.4 | Which replicas can lead after commitment | If a Raft leader commits an increment and then crashes, its successor must already have that increment in its log when elected. |

### L11 · Replicated logs

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-11.1 | Matching a log prefix | If two Raft logs contain entries with the same index and term, their prefixes through that index match. |
| DIST-11.2 | Committing a current-term entry | A Raft leader can advance its commit index once a majority stores an entry from its current term at that index. |
| DIST-11.3 | Applying committed entries in order | Replicas starting in the same state reach the same state by applying the same committed prefix of deterministic commands in order. |
| DIST-11.4 | Overwriting an isolated leader’s increment | In the three-node simulator, a new leader can replace an uncommitted increment stored only on the former leader. |

### L12 · Storage and recovery

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-12.1 | Logging before data reaches disk | Write-ahead logging requires the log record for a change to reach durable storage before the corresponding data page does. |
| DIST-12.2 | Snapshotting an applied prefix | A state-machine snapshot records the state after a specific applied log index, which marks the recovery boundary. |
| DIST-12.3 | Replaying the committed suffix | After restoring a snapshot, a replica rebuilds its state by applying subsequent committed entries in index order. |
| DIST-12.4 | Replaying one increment twice | Starting replay at the snapshot’s last applied index double-counts an increment already reflected in the saved counter. |

### L13 · Distributed transactions

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-13.1 | One decision across shards | Atomic commitment gives every participating shard the same final outcome for a transaction. |
| DIST-13.2 | What a prepared vote promises | In two-phase commit, a participant that votes yes must remain able to commit even after it crashes and recovers. |
| DIST-13.3 | Recovering the coordinator’s decision | Logging the commit decision durably before announcing it lets a restarted coordinator resend the same decision. |
| DIST-13.4 | A prepared shard loses contact | A prepared shard unable to learn the decision can block because a timeout alone cannot justify aborting. |

### L14 · Ordering transactions

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-14.1 | Matching a serial execution | A serializable execution has the same observable effect as some serial ordering of its committed transactions. |
| DIST-14.2 | Two phases of locking | Two-phase locking ensures conflict serializability by requiring each transaction to acquire all its locks before releasing its first lock. |
| DIST-14.3 | Validating an optimistic read | An optimistic transaction can validate its read set at commit time by checking whether another committed transaction changed what it read. |
| DIST-14.4 | Two increments lose an update | Two committed transactions that each read zero and write one cannot represent any serial execution of those increments. |

### L15 · Partitioning data

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-15.1 | Scanning a range partition | Range partitioning lets a scan contact only shards whose key intervals overlap the requested range. |
| DIST-15.2 | Hashing keys to shards | Hash partitioning uses a key’s hash to select its shard, so neighboring keys can land on different shards. |
| DIST-15.3 | Moving a live partition | When a partition moves, its new owner must account for writes accepted by the old owner during the copy. |
| DIST-15.4 | One counter dominates the load | Adding hash partitions cannot spread writes to one hot counter while all writes for its key go to one owner. |

### L16 · Eventually consistent data

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-16.1 | Converging after writes stop | Once updates stop and all updates propagate, eventually consistent replicas agree on the value. |
| DIST-16.2 | Detecting concurrent versions | Incomparable version vectors identify versions that were updated without either incorporating the other’s changes. |
| DIST-16.3 | Merging a grow-only counter | Taking the maximum of each replica’s increment component merges grow-only counters without counting a retransmitted update twice. |
| DIST-16.4 | Adding during a set removal | In an observed-remove set, a concurrent addition survives because the removal names only the addition tags it has seen. |

### L17 · Training across workers

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-17.1 | One gradient from many workers | With equal local batch sizes, averaging the workers’ mean gradients gives the mean gradient for the combined batch. |
| DIST-17.2 | Summing gradients around a ring | Ring all-reduce sums gradient chunks during reduce-scatter and circulates the finished chunks during all-gather so every worker receives the sum. |
| DIST-17.3 | Counting bytes in ring all-reduce | In a four-worker ring all-reduce, each worker sends six quarter-sized chunks, totaling one and a half gradient buffers. |
| DIST-17.4 | Timing a late Gloo worker | Delaying one worker before a synchronous Gloo all-reduce can increase the time its peers spend inside the collective. |

### L18 · Sharded model execution

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-18.1 | Splitting a matrix multiplication | Splitting a weight matrix across its output columns lets each worker compute a distinct slice of the layer’s output. |
| DIST-18.2 | Passing activations between stages | Pipeline partitioning assigns successive layers to different workers, which pass activations across stage boundaries. |
| DIST-18.3 | Filling a pipeline with microbatches | Splitting a batch into microbatches lets different pipeline stages process different microbatches at the same time. |
| DIST-18.4 | Restarting from mixed checkpoint shards | Loading parameter shards from different training steps can reconstruct a model state that never existed at a step boundary. |

### L19 · Serving across replicas

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-19.1 | Routing to a shorter queue | With identical replicas and equal service times, routing to the shorter waiting queue can reduce a request’s wait. |
| DIST-19.2 | Waiting to fill a batch | A longer batching window can increase batch size at the cost of extra waiting time for early arrivals. |
| DIST-19.3 | Measuring tail latency under load | End-to-end latency percentiles must include time spent in the serving queue to capture the delays clients experience under load. |
| DIST-19.4 | Reading the 99th percentile | If 980 of 1,000 requests finish in 20 milliseconds and the rest take 200 milliseconds, the 99th percentile is 200 milliseconds. |

### L20 · Checking histories

| Video | Title | The one idea |
| --- | --- | --- |
| DIST-20.1 | Recording each operation’s interval | Pairing invocation and completion events reveals which calls overlap and which must retain their real-time order. |
| DIST-20.2 | Specifying a single register | In the reference state machine, a read returns the last value written or the initial value if no write precedes it. |
| DIST-20.3 | Checking a timed-out write | A linearizability checker must allow a timed-out write with unknown outcome to have taken effect. |
| DIST-20.4 | A two-call counterexample in etcd | With no other writes, an etcd read invoked after a successful write of one cannot legally return zero under linearizability. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Implement retryable increments in a Go service with persistent request identifiers. Check a history containing lost replies and client retries.
- Build a deterministic Python event simulator for a three-node replicated log. Assert prefix agreement under delayed messages and a leader restart.
- Run a local etcd cluster. Record successful and timed-out requests during leader changes, and check a short history against a single-register specification.
- Use PyTorch distributed with the Gloo backend on local CPU processes. Compare all-reduce time at different payload sizes and measure recovery from a saved training checkpoint.

## Readings

- Maarten van Steen and Andrew S. Tanenbaum. *Distributed Systems*, 4th edition. [Free electronic edition](https://www.distributed-systems.net/index.php/books/ds4/).
- Martin Kleppmann. *Designing Data-Intensive Applications*, 1st edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
