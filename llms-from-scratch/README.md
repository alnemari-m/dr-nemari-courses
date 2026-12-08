# LLMs from Scratch

For students who have implemented neural networks, this course builds a small decoder-only language model from tokenization to instruction tuning. You will train the whole model on a modest text corpus, verify its causal behavior, and distinguish the effects of data preparation, architecture, and decoding on its output.

20 lectures × 90 minutes · 30 hours · English · Track: Machine learning and AI

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Deep Learning](../deep-learning/) supplies backpropagation, attention, and training loops. Be able to manipulate batched tensors in PyTorch.

## Learning outcomes

- Train a reversible byte-level tokenizer and measure its compression.
- Implement causal multi-head attention and test it for future-token leakage.
- Pretrain a decoder with shifted targets and evaluate held-out token loss.
- Generate text with cached decoding and controlled sampling.
- Fine-tune on instruction–response pairs and assess changes on a fixed prompt set.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | The next-token task | Autoregressive factorization · Teacher forcing · Bits per byte |
| 2 | Building a corpus | Document boundaries · Near-duplicate filtering · Held-out documents |
| 3 | Tokenization units | Unicode text · UTF-8 bytes · Special-token boundaries |
| 4 | Byte-pair encoding | Pair counts · Merge order · Encoding and decoding tests |
| 5 | Training examples | Shifted labels · Sliding windows · Packing and boundary choices |
| 6 | Embeddings and positions | Token lookup · Learned position vectors · Tied output weights |
| 7 | Scaled dot-product attention | Query/key/value projections · Logit scaling · Causal masking |
| 8 | Multi-head attention | Head reshaping · Batched products · Output projection |
| 9 | A decoder block | Pre-normalization · Residual paths · Feed-forward expansion |
| 10 | Assembling the model | Layer stacking · Output logits · Parameter accounting |
| 11 | Testing the forward pass | Shape invariants · Future-token perturbation · Reference attention comparison |
| 12 | Pretraining loop | Token cross-entropy · AdamW parameter groups · Gradient accumulation |
| 13 | Controlling training | Warmup and decay · Gradient norms · Checkpoint resumption |
| 14 | Evaluating likelihood | Token-weighted averages · Perplexity · Tokenizer-dependent comparisons |
| 15 | Decoding distributions | Temperature · Top-k sampling · Nucleus sampling |
| 16 | Efficient generation | Prefill and decode · Key/value caches · Position offsets |
| 17 | Instruction data | Prompt templates · Response-only loss · Padding and end tokens |
| 18 | Parameter-efficient tuning | Frozen base weights · Low-rank adapters · Adapter merging |
| 19 | Behavioral evaluation | Held-out prompt families · Scoring rubrics · Memorization checks |
| 20 | Model report | Training token budget · Ablation evidence · Reproducible sample settings |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Write a byte-level BPE tokenizer in Python. Test round trips on multilingual text and report bytes per token on held-out documents.
- Build a decoder block in PyTorch using explicit matrix operations. Compare with a reference attention function and test that future tokens cannot alter earlier logits.
- Pretrain a small decoder on a public-domain text collection. Save the split and tokenizer, plot held-out loss per token, and verify a resumed checkpoint.
- Implement a key/value cache and three sampling policies. Check cached logits against full-prefix logits before benchmarking tokens per second.
- Instruction-tune the model on a small openly licensed prompt set. Compare full tuning and low-rank adaptation using the same held-out rubric.

## Readings

- Sebastian Raschka. *Build a Large Language Model (From Scratch)*, 1st edition.
- Ian Goodfellow, Yoshua Bengio, and Aaron Courville. *Deep Learning*, 1st edition. [Free online](https://www.deeplearningbook.org/).

---

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
