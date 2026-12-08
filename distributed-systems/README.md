# Distributed Systems

For systems students moving from one machine to several, this course studies services whose participants can fail independently and observe events in different orders. You will specify a replicated service, test it under message delay and restart, and apply the same reasoning to the communication and recovery costs of distributed model training and serving.

20 lectures × 90 minutes · 30 hours · English · Track: Systems and compilers

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Operating Systems](../operating-systems/) supplies concurrency and persistence. [Computer Networks](../computer-networks/) supplies transport, routing, and latency models.

## Learning outcomes

- Specify the observable guarantees of a distributed read or write.
- Derive causal order from a history of local and message events.
- Trace leader election and log commitment under a crash-failure model.
- Test a replicated service against a reference specification.
- Estimate collective communication and recovery costs for a sharded workload.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Failure and timing models | Crash-stop and recovery · Partial synchrony · Network partitions |
| 2 | Remote calls | Serialization · Deadlines · Ambiguous completion |
| 3 | Retry semantics | Idempotent methods · Request identifiers · Deduplication state |
| 4 | Clocks and order | Clock skew · Lamport timestamps · Vector clocks |
| 5 | Consistent cuts | Process histories · Channel state · Distributed snapshots |
| 6 | Replication contracts | Linearizability · Sequential consistency · Causal consistency |
| 7 | Primary–backup replication | Replication lag · Synchronous acknowledgment · Failover ambiguity |
| 8 | Quorum replication | Read/write intersection · Version selection · Concurrent writes |
| 9 | Consensus foundations | Agreement and validity · Safety and liveness · Limits in asynchronous systems |
| 10 | Raft elections | Terms and votes · Election timeouts · Leader completeness |
| 11 | Replicated logs | Prefix matching · Commit rules · State-machine application |
| 12 | Storage and recovery | Write-ahead logs · Snapshots · Replay after restart |
| 13 | Distributed transactions | Atomic commitment · Two-phase commit · Coordinator recovery |
| 14 | Ordering transactions | Serializability · Two-phase locking · Optimistic validation |
| 15 | Partitioning data | Range and hash partitioning · Rebalancing · Hot keys |
| 16 | Eventually consistent data | Convergence · Version vectors · Mergeable counters and sets |
| 17 | Training across workers | Synchronous data parallelism · Ring all-reduce · Stragglers |
| 18 | Sharded model execution | Tensor and pipeline partitions · Microbatches · Checkpoint recovery |
| 19 | Serving across replicas | Request routing · Batch queues · Tail latency under load |
| 20 | Checking histories | Invocation and completion events · Reference state machines · Short counterexample histories |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Implement retryable increments in a Go service with persistent request identifiers. Check a history containing lost replies and client retries.
- Build a deterministic Python event simulator for a three-node replicated log. Assert prefix agreement under delayed messages and a leader restart.
- Run a local etcd cluster. Record successful and timed-out requests during leader changes, and check a short history against a single-register specification.
- Use PyTorch distributed with the Gloo backend on local CPU processes. Compare all-reduce time at different payload sizes and measure recovery from a saved training checkpoint.

## Readings

- Maarten van Steen and Andrew S. Tanenbaum. *Distributed Systems*, 4th edition. [Free electronic edition](https://www.distributed-systems.net/index.php/books/ds4/).
- Martin Kleppmann. *Designing Data-Intensive Applications*, 1st edition.

---

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
