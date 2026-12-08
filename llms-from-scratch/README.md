# LLMs from Scratch

For students who have implemented neural networks, this course builds a small decoder-only language model from tokenization to instruction tuning. You will train the whole model on a modest text corpus, verify its causal behavior, and distinguish the effects of data preparation, architecture, and decoding on its output.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Machine learning and AI · Course code: LLMS

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Deep Learning](../deep-learning/) supplies backpropagation, attention, and training loops. Be able to manipulate batched tensors in PyTorch.

## Learning outcomes

- Train a reversible byte-level tokenizer and measure its compression.
- Implement causal multi-head attention and test it for future-token leakage.
- Pretrain a decoder with shifted targets and evaluate held-out token loss.
- Generate text with cached decoding and controlled sampling.
- Fine-tune on instruction–response pairs and assess changes on a fixed prompt set.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read LLMS-LL.V (lecture, video).

### L01 · The next-token task

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-01.1 | Factor a sequence probability | The chain rule expresses sequence probability as a product of next-token probabilities conditioned on successive prefixes. |
| LLMS-01.2 | Train on the observed prefix | Teacher forcing predicts each next token from the preceding tokens in the training text. |
| LLMS-01.3 | Measure surprise in bits | A token assigned probability one eighth contributes three bits to the sequence’s negative log likelihood. |
| LLMS-01.4 | Score a passage per byte | A passage that occupies 80 UTF-8 bytes and costs 120 bits to predict scores 1.5 bits per byte. |

### L02 · Building a corpus

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-02.1 | Preserve document boundaries | Recording where each public-domain work ends lets the sampler identify windows that cross from one work into another. |
| LLMS-02.2 | Filter near-duplicate editions | Keeping one edition per cluster of documents with high word-sequence overlap filters out copies with minor edits. |
| LLMS-02.3 | Hold out whole documents | Splitting documents before creating windows keeps excerpts from the same work in one partition. |
| LLMS-02.4 | Audit overlap across splits | A near-duplicate edition in the training split can make held-out loss look artificially low. |

### L03 · Tokenization units

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-03.1 | Inspect Unicode code points | A displayed character such as an accented letter can consist of multiple Unicode code points. |
| LLMS-03.2 | Start with UTF-8 bytes | A vocabulary containing all 256 byte values can represent any UTF-8 text. |
| LLMS-03.3 | Reserve a document boundary token | A dedicated token ID lets the corpus builder mark where a document ends. |
| LLMS-03.4 | Encode a literal boundary marker | Encoding the printed marker as ordinary bytes keeps quoted text distinguishable from an inserted document boundary. |

### L04 · Byte-pair encoding

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-04.1 | Choose the next merge | Each BPE training step merges an adjacent token pair with the highest count in the current corpus representation. |
| LLMS-04.2 | Apply learned merges in order | To encode new text, repeatedly merge the available pair with the earliest learned rank. |
| LLMS-04.3 | Round-trip multilingual text | Concatenating the byte strings for all token IDs before UTF-8 decoding recovers characters split across tokens. |
| LLMS-04.4 | Measure bytes per token | Dividing held-out text bytes by emitted text tokens measures how much source text each token covers on average. |

### L05 · Training examples

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-05.1 | Shift labels by one | Four consecutive tokens supply three input–target pairs when each input predicts its successor. |
| LLMS-05.2 | Set the window stride | Moving a fixed-length window by less than its length reuses tokens across training examples. |
| LLMS-05.3 | Isolate packed documents | A causal attention mask restricted to each document prevents later documents from reading earlier ones in a packed window. |
| LLMS-05.4 | Trace the label across a boundary | Even with attention isolated, the last position of one document predicts the next document’s first token unless that target is masked. |

### L06 · Embeddings and positions

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-06.1 | Look up a token vector | A token ID selects one row of the embedding matrix each time it appears. |
| LLMS-06.2 | Add a learned position vector | Adding a vector indexed by position gives two occurrences of the same token different input representations. |
| LLMS-06.3 | Tie the output weights | With tied weights, each vocabulary logit uses the dot product between the hidden state and that token’s input embedding. |
| LLMS-06.4 | Find the position table’s limit | A table with 512 position vectors has no row for zero-based position 512. |

### L07 · Scaled dot-product attention

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-07.1 | Score keys with a query | The dot product of a projected query and a projected key scores a pair of token positions. |
| LLMS-07.2 | Scale the attention logits | Dividing by the square root of the key dimension controls score variance at initialization. |
| LLMS-07.3 | Mask future keys before softmax | Setting future scores to negative infinity before softmax assigns zero probability to future keys. |
| LLMS-07.4 | Mix two value vectors | Attention weights of 0.75 and 0.25 yield three quarters of the first projected value vector plus one quarter of the second. |

### L08 · Multi-head attention

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-08.1 | Reshape projections into heads | Reshaping and transposing projected tokens gives each head its own sequence of feature vectors. |
| LLMS-08.2 | Batch the attention products | Treating batch and head as separate leading dimensions computes every head’s attention independently in parallel. |
| LLMS-08.3 | Project the concatenated heads | The output projection mixes features from all heads into one model-width vector per token. |
| LLMS-08.4 | Trace a head through concatenation | Labeling head outputs by position reveals whether a reshape groups features from different tokens into the same vector. |

### L09 · A decoder block

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-09.1 | Normalize before each sublayer | In a pre-normalized block, each sublayer receives a normalized copy of the residual stream. |
| LLMS-09.2 | Add a residual update | Residual addition gives each sublayer a direct path for carrying its input forward. |
| LLMS-09.3 | Expand the feed-forward layer | At each position, the feed-forward network expands the feature vector, applies a nonlinearity, and projects back to model width. |
| LLMS-09.4 | Trace a zero update | If both sublayers output zeros, a pre-normalized decoder block returns its input exactly. |

### L10 · Assembling the model

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-10.1 | Stack decoder blocks | Each decoder block takes the preceding block’s sequence of hidden states as its input. |
| LLMS-10.2 | Produce vocabulary logits | The output layer maps each final hidden state to one unnormalized score per vocabulary token. |
| LLMS-10.3 | Count distinct trainable parameters | Summing the element counts of distinct trainable tensors counts a tied embedding matrix only once. |
| LLMS-10.4 | Count the savings from weight tying | With 8,000 vocabulary entries and 128 features, sharing the input and output matrix saves 1,024,000 parameters. |

### L11 · Testing the forward pass

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-11.1 | Assert the logit shape | Using distinct batch and sequence lengths makes an accidental swap of those axes visible in the output shape. |
| LLMS-11.2 | Perturb a future token | With dropout disabled, changing one input token must leave all logits at earlier positions unchanged. |
| LLMS-11.3 | Compare against reference attention | Matching a reference on identical queries, keys, values, scaling, and masks checks the numerical output of the attention implementation. |
| LLMS-11.4 | Check the first causal row | With dropout disabled, the first causal attention row returns the first value vector because only its own key is visible. |

### L12 · Pretraining loop

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-12.1 | Compute token cross-entropy | Each shifted target contributes the negative log probability that the decoder assigns to the observed next token. |
| LLMS-12.2 | Group parameters for AdamW | Separate AdamW groups let weight matrices receive weight decay while biases and normalization parameters are exempt. |
| LLMS-12.3 | Accumulate before the optimizer step | Summing microbatch gradients before stepping lets multiple forward passes contribute to one parameter update. |
| LLMS-12.4 | Weight unequal microbatches | Dividing each microbatch’s summed token loss by the update’s total valid target count gives every scored token equal weight. |

### L13 · Controlling training

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-13.1 | Schedule the learning rate | A warmup-and-decay schedule raises the learning rate to a peak and then lowers it over subsequent optimizer steps. |
| LLMS-13.2 | Measure the gradient norm | The global gradient norm measures the combined magnitude of gradients across trainable parameters. |
| LLMS-13.3 | Save the next step’s state | Reproducing the next training step requires saving model, optimizer, schedule, random generator, and data-order state at an update boundary. |
| LLMS-13.4 | Verify a resumed update | Under deterministic execution, comparing parameters after one resumed update with an uninterrupted run tests checkpoint restoration. |

### L14 · Evaluating likelihood

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-14.1 | Average over held-out targets | Corpus loss per token is the summed negative log likelihood divided by the number of scored targets. |
| LLMS-14.2 | Convert loss to perplexity | Exponentiating mean token loss in natural-log units gives token perplexity. |
| LLMS-14.3 | Identify the unit of prediction | Changing the tokenizer changes the prediction unit, so token perplexities from different tokenizers are not directly comparable. |
| LLMS-14.4 | Compare tokenizers on identical bytes | Scoring the same passage with matching boundary conventions gives both tokenizations a common denominator for bits per byte. |

### L15 · Decoding distributions

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-15.1 | Adjust the temperature | Dividing logits by a positive temperature below one concentrates probability on higher-scoring tokens. |
| LLMS-15.2 | Sample from the top k | Top-k sampling renormalizes probabilities over the k highest-scoring tokens. |
| LLMS-15.3 | Select a nucleus by probability | Nucleus sampling keeps the shortest prefix of tokens sorted by decreasing probability whose cumulative mass reaches the threshold. |
| LLMS-15.4 | Trace a nucleus cutoff | For probabilities 0.60, 0.25, and 0.15, a threshold of 0.80 retains two tokens with total mass 0.85. |

### L16 · Efficient generation

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-16.1 | Prefill the prompt | A causal forward pass processes the entire prompt in parallel and supplies the logits for the first generated token. |
| LLMS-16.2 | Reuse cached keys and values | Each decoder layer stores previous keys and values so a new query can attend to the prefix without recomputing them. |
| LLMS-16.3 | Offset the next position | For an unpadded prefix of length n starting at zero, the next token uses position index n during cached decoding. |
| LLMS-16.4 | Check cached logits against recomputation | With dropout disabled, cached decoding should match full-prefix next-token logits within numerical tolerance at every step. |

### L17 · Instruction data

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-17.1 | Format an instruction prompt | Using the same template during tuning and generation puts the response cue in a familiar context. |
| LLMS-17.2 | Score only response targets | Response-only loss excludes prompt targets while keeping prompt tokens visible as context for the answer. |
| LLMS-17.3 | Teach the model to stop | Including the end token as a supervised target after the answer teaches the model when to stop. |
| LLMS-17.4 | Mask padding by position | When padding shares the end-token ID, masking by padding position preserves the genuine end token as a training target. |

### L18 · Parameter-efficient tuning

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-18.1 | Freeze the base weights | Freezing pretrained weights keeps their values fixed while the optimizer updates the adapter parameters. |
| LLMS-18.2 | Factor a weight update | Two trainable matrices with inner dimension r represent a weight update of rank at most r. |
| LLMS-18.3 | Merge the adapter | Adding the scaled adapter matrix product to the base weight folds the learned update into one linear map. |
| LLMS-18.4 | Test the merged model | With dropout disabled, matching logits within numerical tolerance on a fixed prompt checks that merging preserved the adapter’s output. |

### L19 · Behavioral evaluation

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-19.1 | Hold out prompt families | Reserving whole prompt families tests whether instruction tuning transfers to forms of request absent from training. |
| LLMS-19.2 | Define a scoring rubric | A rubric maps observable properties of an answer to a score that evaluators can apply consistently. |
| LLMS-19.3 | Check for memorized responses | Long verbatim matches between generated answers and tuning examples flag possible memorization. |
| LLMS-19.4 | Compare tuning methods prompt by prompt | Scoring full tuning and low-rank adaptation on the same held-out prompts gives a paired comparison under one rubric. |

### L20 · Model report

| Video | Title | The one idea |
| --- | --- | --- |
| LLMS-20.1 | Report the training token budget | Counting non-padding training tokens across updates includes repeated passes through the public-domain corpus. |
| LLMS-20.2 | Isolate an ablation variable | Holding the split and training budget fixed lets a controlled ablation test the effect of one design choice. |
| LLMS-20.3 | Record how a sample was generated | A reproducible sample record identifies the checkpoint, tokenizer, prompt, decoding settings, random seed, and execution environment. |
| LLMS-20.4 | Interpret an ablation across seeds | An ablation that lowers held-out loss on one seed and raises it on another gives mixed evidence for the change. |

Videos are published on the channel as each one is released.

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

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
