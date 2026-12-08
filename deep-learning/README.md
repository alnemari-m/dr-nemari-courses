# Deep Learning

For students who have trained conventional predictors, this course develops neural networks from differentiable programs to convolutional, recurrent, and attention-based models. You will derive gradients, implement training loops in PyTorch, and use small controlled experiments to distinguish optimization failures from poor generalization.

20 lectures × 90 minutes · 30 hours · English · Track: Machine learning and AI

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Machine Learning](../machine-learning/) supplies supervised objectives, train/validation splits, and regularization. Its mathematical prerequisites are used throughout.

## Learning outcomes

- Derive gradients through a computation graph and verify them numerically.
- Build and train convolutional, recurrent, and attention-based networks.
- Diagnose problems with gradient scale, normalization, and learning rate.
- Implement masking and batching for variable-length sequences.
- Compare training runs under a fixed data and compute budget.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | A neural classifier | Affine layers · Nonlinear activations · Softmax cross-entropy |
| 2 | Computation graphs | Forward intermediates · Reverse accumulation · Vector–Jacobian products |
| 3 | Implementing backpropagation | Broadcasted gradients · Shared parameters · Finite-difference checks |
| 4 | Training loops | Mini-batch construction · Optimizer state · Validation mode |
| 5 | Gradient-based optimization | Momentum · Adam · Learning-rate schedules |
| 6 | Signal propagation | Fan-in initialization · Vanishing gradients · Gradient clipping |
| 7 | Regularizing networks | Weight decay · Dropout · Early stopping |
| 8 | Normalization and residuals | Batch statistics · Layer normalization · Identity shortcuts |
| 9 | Convolutional layers | Weight sharing · Stride and padding · Receptive fields |
| 10 | Image classifiers | Residual blocks · Data augmentation · Global pooling |
| 11 | Learning representations | Bottleneck autoencoders · Contrastive pairs · Embedding geometry |
| 12 | Recurrent networks | Hidden-state updates · Backpropagation through time · Truncation |
| 13 | Gated sequence models | LSTM gates · Variable-length batching · Gradient flow through state |
| 14 | Attention | Query/key similarity · Softmax weighting · Mask semantics |
| 15 | Transformers | Multi-head projection · Position encoding · Residual feed-forward blocks |
| 16 | Transfer learning | Frozen features · Fine-tuning depth · Domain mismatch |
| 17 | Numerical precision | Mixed-precision products · Loss scaling · Stable reductions |
| 18 | Training at scale | Gradient accumulation · Data-parallel reduction · Checkpoint restoration |
| 19 | Diagnosing failures | Tiny-batch overfit test · Gradient histograms · Ablation design |
| 20 | Architecture comparison | Matched parameter counts · Learning curves · Error analysis by example type |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Build a small reverse-mode autodiff engine in Python and compare gradients of a shared-weight network with finite differences and PyTorch.
- Train a compact CNN in PyTorch. Use a fixed split to isolate the effects of augmentation, normalization, and residual connections.
- Compare a gated recurrent classifier and a transformer on a sequence task. Test padding masks and measure errors as sequence length changes.
- Resume an interrupted training run from a checkpoint containing optimizer and random-generator state. Quantify any divergence from the uninterrupted run.
- Profile a batch-size sweep with the PyTorch profiler. Report memory, examples per second, and validation error at a common update budget.

## Readings

- Ian Goodfellow, Yoshua Bengio, and Aaron Courville. *Deep Learning*, 1st edition. [Free online](https://www.deeplearningbook.org/).
- Christopher M. Bishop. *Pattern Recognition and Machine Learning*, 1st edition. [Free online](https://www.microsoft.com/en-us/research/publication/pattern-recognition-machine-learning/).

---

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
