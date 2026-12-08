# LLM Engineering

For engineers who understand decoder models, this course builds a local question-answering service over a document collection and measures where its answers, latency, and cost come from. You will implement retrieval and tool use, evaluate grounded answers, and load-test a serving configuration against an explicit service objective.

20 lectures × 90 minutes · 30 hours · English · Track: Machine learning and AI

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[LLMs from Scratch](../llms-from-scratch/) supplies tokenization, decoder inference, and key/value caching. Be comfortable with Python, HTTP requests, and basic testing.

## Learning outcomes

- Define an evaluation set with answerable and unanswerable queries.
- Measure retrieval recall independently of answer quality.
- Constrain tool calls with schemas, permissions, and bounded execution.
- Calculate inference memory and token throughput under concurrent load.
- Select a deployment configuration using measured quality, latency, and cost.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Service requirements | Task boundaries · Latency percentiles · Quality acceptance criteria |
| 2 | The inference interface | Chat templates · Token budgeting · Structured response contracts |
| 3 | A local serving baseline | Model loading · Streaming tokens · Stop and cancellation semantics |
| 4 | Building an evaluation set | Query sampling · Reference answers · Unanswerable cases |
| 5 | Retrieval by terms | Inverted indexes · BM25 · Recall at k |
| 6 | Retrieval by vectors | Embedding normalization · Approximate neighbor search · Index memory |
| 7 | Preparing documents | Structure-aware chunking · Stable document IDs · Index refresh |
| 8 | Retrieval pipelines | Hybrid ranking · Reranking · Context deduplication |
| 9 | Grounded generation | Evidence selection · Citation spans · Abstention thresholds |
| 10 | Evaluating answers | Claim support · Human agreement · Calibrating model-based graders |
| 11 | Tool interfaces | Typed arguments · Schema validation · Error results |
| 12 | Bounded agent execution | Explicit state machines · Step budgets · Idempotent tool calls |
| 13 | Trust boundaries | Untrusted retrieved text · Tool permissions · Document access filters |
| 14 | Serving memory | Weight precision · Key/value cache growth · Context-length limits |
| 15 | Scheduling inference | Prefill versus decode · Continuous batching · Head-of-line blocking |
| 16 | Inference optimization | Weight quantization · Prefix caching · Speculative decoding acceptance |
| 17 | Scaling services | Replica routing · Admission control · Backpressure |
| 18 | Observability | Time to first token · Inter-token latency · Per-request trace attribution |
| 19 | Changing a deployment | Versioned indexes · Canary evaluations · Rollback criteria |
| 20 | Service acceptance | Held-out answer quality · Concurrent-load percentiles · Cost per successful answer |

Videos are published on the channel as each lecture is released.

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

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
