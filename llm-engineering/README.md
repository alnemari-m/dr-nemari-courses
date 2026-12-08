# LLM Engineering

For engineers who understand decoder models, this course builds a local question-answering service over a document collection and measures where its answers, latency, and cost come from. You will implement retrieval and tool use, evaluate grounded answers, and load-test a serving configuration against an explicit service objective.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Machine learning and AI · Course code: LLME

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[LLMs from Scratch](../llms-from-scratch/) supplies tokenization, decoder inference, and key/value caching. Be comfortable with Python, HTTP requests, and basic testing.

## Learning outcomes

- Define an evaluation set with answerable and unanswerable queries.
- Measure retrieval recall independently of answer quality.
- Constrain tool calls with schemas, permissions, and bounded execution.
- Calculate inference memory and token throughput under concurrent load.
- Select a deployment configuration using measured quality, latency, and cost.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read LLME-LL.V (lecture, video).

### L01 · Service requirements

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-01.1 | Draw the task boundary | The service answers factual questions about its document collection and leaves requests to change catalog records outside its scope. |
| LLME-01.2 | Define a latency objective | A p95 latency target sets a deadline that at least 95% of requests must meet under a specified load. |
| LLME-01.3 | Set a grounded-answer target | A quality target specifies the minimum fraction of answerable queries that must receive a correct answer supported by the collection. |
| LLME-01.4 | Apply the p95 deadline | If only 94 of 100 requests finish within two seconds, the service misses a two-second p95 target at that load. |

### L02 · The inference interface

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-02.1 | Format messages with a chat template | The model’s chat template turns role-labeled messages into a prompt with the role markers the model saw during training. |
| LLME-02.2 | Reserve room for the answer | Subtracting the tokens reserved for generation from the context limit gives the maximum formatted prompt length. |
| LLME-02.3 | Specify the response contract | A response schema specifies the fields and types a client can expect in an answer with citations. |
| LLME-02.4 | Fit evidence into the prompt | In a 4,096-token window, 900 tokens of prompt overhead and a 700-token output reserve leave 2,496 tokens for evidence. |

### L03 · A local serving baseline

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-03.1 | Load the local model once | Keeping the model loaded in llama.cpp lets successive requests reuse the same weights in memory. |
| LLME-03.2 | Stream a partial answer | Streaming lets the client display generated text while the model is still decoding the answer. |
| LLME-03.3 | Define a stop sequence | A configured stop sequence tells the server where to end a completion even when the model could generate more text. |
| LLME-03.4 | Trace a cancelled request | Closing a client stream saves further decode work only if cancellation reaches the server’s generation loop. |

### L04 · Building an evaluation set

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-04.1 | Sample the intended workload | Sampling each query type in proportion to its expected frequency gives the evaluation set a representative task mix. |
| LLME-04.2 | Write a reference answer | A reference answer records the facts a correct response must contain while allowing different wording. |
| LLME-04.3 | Label unanswerable queries | A query is unanswerable from the collection when its documents lack evidence for a required part of the answer. |
| LLME-04.4 | Build a distractor case | A catalog entry with no listed weight tests abstention when it is the only evidence supplied for a weight question. |

### L05 · Retrieval by terms

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-05.1 | Look up terms in postings lists | An inverted index maps each term to a postings list identifying the passages that contain it. |
| LLME-05.2 | Rank term matches with BM25 | BM25 combines term rarity with a length-adjusted frequency score that gives diminishing returns for repeated matches within a passage. |
| LLME-05.3 | Define passage recall at k | Recall at k is the fraction of a query’s known relevant passages present in its first k results. |
| LLME-05.4 | Measure recall with SQLite FTS5 | If SQLite FTS5 returns three of four known relevant passages among its first five results, recall at five is 75%. |

### L06 · Retrieval by vectors

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-06.1 | Normalize embeddings for cosine search | For unit-length query and passage embeddings, their dot product equals their cosine similarity. |
| LLME-06.2 | Limit the neighbor search | Restricting which vectors an approximate search examines can exclude a true nearest neighbor. |
| LLME-06.3 | Budget for index memory | A flat FAISS index stores four bytes per embedding dimension, so each 768-dimensional float32 vector occupies 3,072 bytes. |
| LLME-06.4 | Check approximate neighbors against exact results | If eight of the approximate top ten appear in the exact top ten, neighbor recall at ten is 80%. |

### L07 · Preparing documents

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-07.1 | Keep headings with their passages | Including the section heading in each chunk preserves context that a passage would otherwise lose when retrieved on its own. |
| LLME-07.2 | Assign stable document IDs | A persistent document ID lets a catalog entry keep its identity across edits to its text. |
| LLME-07.3 | Refresh a changed document | Refreshing one document requires replacing its previous set of indexed chunks with the set produced from its current text. |
| LLME-07.4 | Check for stale passages | Shortening a catalog entry exposes a refresh bug if a search can still retrieve a passage removed by the edit. |

### L08 · Retrieval pipelines

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-08.1 | Fuse lexical and vector rankings | Reciprocal rank fusion combines lexical and vector results using each passage’s rank, so the two scoring scales can differ. |
| LLME-08.2 | Rerank a candidate set | A reranker scores retrieved candidates against the query to decide which passages reach the answer model. |
| LLME-08.3 | Deduplicate overlapping context | Removing repeated source spans from retrieved chunks frees prompt tokens for distinct evidence. |
| LLME-08.4 | Find the reranker’s recall limit | A known source passage missing from the combined candidate set cannot appear in the reranked results. |

### L09 · Grounded generation

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-09.1 | Select evidence for a claim | Answering a catalog weight question requires evidence tying the requested item to a weight and its unit. |
| LLME-09.2 | Cite the supporting span | A span citation points to the exact text in a source passage that supports the accompanying claim. |
| LLME-09.3 | Choose an abstention threshold | An abstention threshold sets the minimum evidence score the service requires before answering a query. |
| LLME-09.4 | Test a misleading match | A catalog passage giving only an item’s shipping weight leaves a question about its unpackaged weight unsupported. |

### L10 · Evaluating answers

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-10.1 | Score support claim by claim | Each factual claim needs its own evidence judgment because a single answer can mix supported and unsupported claims. |
| LLME-10.2 | Measure agreement between reviewers | Raw agreement is the fraction of independently labeled claims for which two reviewers assign the same support label. |
| LLME-10.3 | Calibrate a model-based grader | Human-labeled examples provide a reference for choosing the score threshold at which a model-based grader accepts a claim as supported. |
| LLME-10.4 | Count false acceptances | If a grader accepts three of twenty claims humans labeled unsupported, its false positive rate on those claims is 15%. |

### L11 · Tool interfaces

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-11.1 | Type the catalog lookup arguments | A typed lookup signature specifies which identifier a caller must supply and what type that identifier must have. |
| LLME-11.2 | Validate before calling the tool | A strict Pydantic schema can reject a malformed lookup request before it reaches the catalog. |
| LLME-11.3 | Return an explicit error result | A distinct error result lets the controller recognize a failed lookup without interpreting free text. |
| LLME-11.4 | Look up a missing item | A pytest case with a valid but absent catalog ID checks that the tool returns its designated not-found result. |

### L12 · Bounded agent execution

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-12.1 | Specify allowed state transitions | An explicit state machine limits which action the controller may take at each stage of a tool request. |
| LLME-12.2 | Enforce a step budget | Counting retries against the controller’s step budget places an upper bound on tool attempts per request. |
| LLME-12.3 | Make retries idempotent | An idempotent tool operation has the same intended effect on application state whether it runs once or several times. |
| LLME-12.4 | Retry a timed-out lookup | A retried read-only lookup may return updated data while leaving the catalog untouched on both attempts. |

### L13 · Trust boundaries

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-13.1 | Treat retrieved text as data | Instructions embedded in a retrieved passage carry no authority to change the service’s policy. |
| LLME-13.2 | Scope tool permissions | Read-only catalog credentials prevent the lookup tool from changing records even when the model requests an update. |
| LLME-13.3 | Filter documents by caller access | Retrieval must enforce the caller’s document permissions before any passage enters the model’s context. |
| LLME-13.4 | Test retrieval across access levels | Running the same query as two users with different permissions checks whether restricted passages reach an unauthorized user’s context. |

### L14 · Serving memory

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-14.1 | Estimate weight memory | Multiplying the parameter count by the bytes per parameter gives the weight storage required at a uniform precision. |
| LLME-14.2 | Account for the key/value cache | Each retained token adds keys and values at every attention layer, so longer sequences need more cache storage. |
| LLME-14.3 | Derive a context limit from memory | Dividing available cache bytes by cache bytes per token gives a memory bound on a single sequence’s retained context. |
| LLME-14.4 | Size the cache for concurrent requests | At 128 KiB of cache per token, four independent 4,096-token sequences require 2 GiB of cache. |

### L15 · Scheduling inference

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-15.1 | Separate prefill from decode | Prefill processes known prompt tokens in parallel before decoding generates successive tokens one at a time. |
| LLME-15.2 | Batch at each decoding step | Continuous batching lets a waiting request join as soon as capacity opens at a decoding step. |
| LLME-15.3 | Identify head-of-line blocking | Under first-come, first-served scheduling, a long prompt at the queue head can delay shorter requests behind it. |
| LLME-15.4 | Measure a short request’s queueing delay | Comparing queue time for the same short request alone and behind a long prefill isolates the wait that prefill imposes. |

### L16 · Inference optimization

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-16.1 | Quantize model weights | Storing groups of weights with fewer bits and a shared scale reduces weight memory at the cost of approximation error. |
| LLME-16.2 | Reuse a cached prefix | Requests with identical initial tokens can reuse cached keys and values for that prefix under the same model configuration. |
| LLME-16.3 | Verify speculative tokens | Speculative decoding lets the target model verify several proposed tokens in one pass and keep the accepted prefix. |
| LLME-16.4 | Measure draft token acceptance | Accepting 30 of 50 proposed draft tokens yields a 60% acceptance rate on that workload. |

### L17 · Scaling services

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-17.1 | Route requests across replicas | Routing by estimated token workload accounts for differences in request length that a simple count of active requests hides. |
| LLME-17.2 | Control admission at capacity | An admission limit caps in-flight requests so the service can keep accepted work within its measured capacity. |
| LLME-17.3 | Propagate backpressure upstream | Backpressure signals saturation to the producer so it can slow the rate at which it submits work. |
| LLME-17.4 | Trace a saturated queue | With all serving slots occupied, admitting 30 requests per second while completing 20 adds ten queued requests per second. |

### L18 · Observability

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-18.1 | Measure time to first token | Client-observed time to first token runs from sending the request to receiving the first generated token. |
| LLME-18.2 | Measure inter-token latency | Inter-token latency measures the elapsed time between successive generated tokens at the same observation point. |
| LLME-18.3 | Attribute latency with request traces | Recording stage boundaries under one request ID shows where that request spent time before its first token arrived. |
| LLME-18.4 | Locate a first-token delay | A sequential trace with 450 milliseconds of retrieval in a 600-millisecond first-token wait attributes 75% of that wait to retrieval. |

### L19 · Changing a deployment

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-19.1 | Version the retrieval index | Recording an immutable index version with each request identifies which collection snapshot supplied its retrieved passages. |
| LLME-19.2 | Evaluate a canary deployment | Comparing citation support on a small randomized canary against the current deployment tests whether the candidate preserves answer quality. |
| LLME-19.3 | Define a rollback trigger | A rollback criterion ties a measured regression over a specified window to a decision to restore the previous deployment. |
| LLME-19.4 | Apply a canary rollback rule | A canary with 87 supported claims out of 100 triggers a rollback rule requiring at least 90% support in that window. |

### L20 · Service acceptance

| Video | Title | The one idea |
| --- | --- | --- |
| LLME-20.1 | Score held-out answers | Scoring a frozen configuration on untouched queries estimates how well its answers generalize beyond the cases used for tuning. |
| LLME-20.2 | Measure latency at matched concurrency | Comparing Locust p95 latencies at matched concurrency and query mix tests which configuration meets the service deadline under load. |
| LLME-20.3 | Calculate cost per successful answer | Cost per successful answer divides total serving cost, including failed attempts, by the number of answers meeting the success criteria. |
| LLME-20.4 | Choose a serving configuration | If both configurations meet quality and latency targets, $10 for 1,000 successful answers beats $9 for 750 on cost per success. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Serve a small open-weight model locally with llama.cpp. Record first-token latency, decode speed, and memory across three prompt lengths.
- Build a citation-bearing retrieval service with SQLite FTS5 and FAISS. Compare lexical, vector, and hybrid recall using queries with known source passages.
- Implement a read-only catalog lookup with Pydantic schemas and a bounded Python controller. Use pytest to check malformed arguments, timeouts, and repeated requests.
- Create a grounded-answer evaluation set with distractor passages and unanswerable queries. Score citation support and abstention separately and review disagreements.
- Load-test the service with Locust. Compare two batching or quantization configurations at matched concurrency and report quality alongside p50 and p95 latency.

## Readings

- Chip Huyen. *AI Engineering: Building Applications with Foundation Models*, 1st edition.
- Sebastian Raschka. *Build a Large Language Model (From Scratch)*, 1st edition.
- Martin Kleppmann. *Designing Data-Intensive Applications*, 1st edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
