# Deep Learning

For students who have trained conventional predictors, this course develops neural networks from differentiable programs to convolutional, recurrent, and attention-based models. You will derive gradients, implement training loops in PyTorch, and use small controlled experiments to distinguish optimization failures from poor generalization.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Machine learning and AI · Course code: DL

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Machine Learning](../machine-learning/) supplies supervised objectives, train/validation splits, and regularization. Its mathematical prerequisites are used throughout.

## Learning outcomes

- Derive gradients through a computation graph and verify them numerically.
- Build and train convolutional, recurrent, and attention-based networks.
- Diagnose problems with gradient scale, normalization, and learning rate.
- Implement masking and batching for variable-length sequences.
- Compare training runs under a fixed data and compute budget.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read DL-LL.V (lecture, video).

### L01 · A neural classifier

| Video | Title | The one idea |
| --- | --- | --- |
| DL-01.1 | Learning AND with a perceptron | A perceptron learns AND by adjusting its weights and bias until only the input pair (1, 1) crosses its threshold. (ready: a021) |
| DL-01.2 | Why XOR needs a hidden layer | Two hidden threshold units can detect the two positive XOR cases separately, which one affine threshold cannot do. (ready: a022) |
| DL-01.3 | Four activations on one input | At input −1, sigmoid, tanh, ReLU, and GELU output approximately 0.27, −0.76, 0, and −0.16, respectively. (ready: a023) |
| DL-01.4 | Classifying digits with softmax | For a digit image, softmax cross-entropy equals the negative log probability the classifier assigns to the correct digit. (ready: a026) |

### L02 · Computation graphs

| Video | Title | The one idea |
| --- | --- | --- |
| DL-02.1 | Saving values for the backward pass | For a product of two activations, the backward pass needs each factor’s forward value to compute the gradient for the other. |
| DL-02.2 | How PyTorch builds the graph | PyTorch autograd records differentiable operations as they execute, so a conditional contributes only its executed branch to the graph. (ready: a025) |
| DL-02.3 | Adding gradients at a fork | When an intermediate feeds two operations, its loss gradient is the sum of the contributions arriving along both branches. |
| DL-02.4 | Computing a vector–Jacobian product | A reverse pass seeded with (2, 1) returns twice the first output’s input gradient plus the second output’s input gradient. |

### L03 · Implementing backpropagation

| Video | Title | The one idea |
| --- | --- | --- |
| DL-03.1 | Backpropagation by hand | In a two-layer network, summing products of local derivatives along each weight’s paths to the loss gives its derivative. (ready: a024) |
| DL-03.2 | Undoing a broadcast | A bias broadcast across a batch receives the sum of the upstream gradients over the batch dimension. |
| DL-03.3 | Reusing a weight | A shared weight receives one gradient contribution per use, even when its uses occur in different layers. |
| DL-03.4 | Checking one derivative numerically | At a smooth point, the loss difference between opposite small weight perturbations divided by their separation approximates the weight’s derivative. |

### L04 · Training loops

| Video | Title | The one idea |
| --- | --- | --- |
| DL-04.1 | Building a mini-batch | Averaging per-example gradients over a uniformly sampled mini-batch gives an unbiased estimate of the full training set’s mean gradient. |
| DL-04.2 | Clearing gradients between updates | PyTorch accumulates gradients across backward calls, so each independent mini-batch update needs cleared gradient buffers. |
| DL-04.3 | Keeping optimizer state | Recreating a momentum optimizer at every update erases the velocity that carries information from earlier mini-batches. |
| DL-04.4 | Validating the digit classifier | Switching the classifier to evaluation mode disables dropout, making repeated predictions independent of dropout masks. |

### L05 · Gradient-based optimization

| Video | Title | The one idea |
| --- | --- | --- |
| DL-05.1 | How momentum builds velocity | Gradients that point in a consistent direction reinforce one another in the momentum buffer. |
| DL-05.2 | How Adam scales a step | Adam divides each coordinate’s bias-corrected first moment by its bias-corrected root second moment plus a small constant. |
| DL-05.3 | Decaying the learning rate | Lowering the learning rate shrinks the update produced by a given optimizer direction. |
| DL-05.4 | When descent oscillates | On the loss w², plain gradient descent with learning rate one sends each nonzero weight to its negative on every update. |

### L06 · Signal propagation

| Video | Title | The one idea |
| --- | --- | --- |
| DL-06.1 | Why zero initialization fails | Identically zero weights and biases leave hidden units in the same layer indistinguishable under ordinary gradient descent. (ready: a027) |
| DL-06.2 | Choosing the scale from fan-in | For a bias-free ReLU layer, independent symmetric weights with variance 2/fan-in preserve the average input second moment in expectation. |
| DL-06.3 | Gradients through fifty layers | Across fifty layers, repeated multiplication by layer Jacobians can shrink or amplify a gradient by orders of magnitude. (ready: a028) |
| DL-06.4 | Clipping a gradient by hand | Clipping the gradient (6, 8) to a maximum Euclidean norm of five yields (3, 4), preserving its direction. |

### L07 · Regularizing networks

| Video | Title | The one idea |
| --- | --- | --- |
| DL-07.1 | Shrinking weights with each update | With plain SGD, weight decay shrinks each weight by a fixed fraction at a given learning rate before adding the data-gradient step. |
| DL-07.2 | Training with dropout | Dropout randomly removes activations during training, forcing downstream units to work with different subsets of their inputs. |
| DL-07.3 | Choosing an early stopping checkpoint | Keeping the checkpoint with the lowest validation loss can recover a better classifier than taking the final training iterate. |
| DL-07.4 | Reading a weight decay experiment | On a fixed digit split, stronger weight decay can lower validation loss even as unpenalized training loss rises. |

### L08 · Normalization and residuals

| Video | Title | The one idea |
| --- | --- | --- |
| DL-08.1 | Using running statistics at inference | At inference, batch normalization with stored running statistics normalizes the same image identically across different batches. |
| DL-08.2 | Comparing normalization on one network | Batch normalization couples training examples through shared statistics, while layer normalization computes statistics within each example. (ready: a029) |
| DL-08.3 | How ResNet passes gradients | An identity shortcut adds a direct gradient path that bypasses the residual branch. (ready: a030) |
| DL-08.4 | Zeroing the residual branch | With a zero residual branch, a block that applies ReLU after addition clips negative inputs despite its identity shortcut. |

### L09 · Convolutional layers

| Video | Title | The one idea |
| --- | --- | --- |
| DL-09.1 | Sliding a filter over a cat | Sliding the same 3×3 filter over a cat image records each patch’s response at its position in a feature map. (ready: a031) |
| DL-09.2 | Spacing samples with stride | A stride of two moves the filter two input positions between adjacent outputs along that axis. |
| DL-09.3 | Padding the image boundary | For a stride-one 3×3 convolution without dilation, one pixel of padding on each side preserves the image dimensions. |
| DL-09.4 | From edges to faces | Pooling neighboring edge responses expands the receptive field, letting later feature maps combine evidence across a face. (ready: a032) |

### L10 · Image classifiers

| Video | Title | The one idea |
| --- | --- | --- |
| DL-10.1 | Matching shapes in a residual block | A strided projection on the shortcut can match the residual branch’s spatial dimensions and channel count for addition. |
| DL-10.2 | Choosing label-preserving augmentations | Rotating a handwritten six by half a turn can produce a nine, making the original label unreliable for training. |
| DL-10.3 | Pooling a whole feature map | Global average pooling reduces each feature map to one number, allowing the same classifier weights to process different spatial sizes. |
| DL-10.4 | Measuring augmentation on a fixed split | Comparing compact CNNs with the same split and training settings isolates the effect of enabling augmentation on validation error. |

### L11 · Learning representations

| Video | Title | The one idea |
| --- | --- | --- |
| DL-11.1 | Reconstructing through a bottleneck | A narrow autoencoder code must retain information the decoder needs to reconstruct the training inputs. |
| DL-11.2 | Choosing positive pairs | Treating two views of an image as a positive pair encourages their embeddings to agree despite the transformation between views. |
| DL-11.3 | Separating negative pairs | In a contrastive softmax loss, a highly similar negative competes more strongly with the positive than a dissimilar negative does. |
| DL-11.4 | Measuring distance between embeddings | For unit-length embeddings, cosine similarity and Euclidean distance give the same nearest-neighbor ranking. |

### L12 · Recurrent networks

| Video | Title | The one idea |
| --- | --- | --- |
| DL-12.1 | Updating a recurrent state | A recurrent network applies the same update to the previous hidden state and current input at every time step. |
| DL-12.2 | Backpropagating through time | Unrolling a recurrence reveals one contribution to the shared weight gradient from each time step that uses the weight. |
| DL-12.3 | Detaching the hidden state | Detaching a hidden state preserves its value for the next segment while cutting the gradient path across the boundary. |
| DL-12.4 | Testing a delayed label | For a final loss at step 20, detaching after step 10 cuts off its gradient to the input at step one. |

### L13 · Gated sequence models

| Video | Title | The one idea |
| --- | --- | --- |
| DL-13.1 | Writing to an LSTM cell | The input gate scales the candidate update before it is added to the LSTM cell state. |
| DL-13.2 | Following the cell state gradient | Along the direct cell-state path, the retained gradient is scaled by the product of the intervening forget gates. |
| DL-13.3 | Batching unequal sequence lengths | Packing sequences by their true lengths prevents padding from updating the recurrent state. |
| DL-13.4 | Selecting the final valid state | For three tokens followed by right padding, the forward LSTM output at zero-based index two contains the last valid hidden state. |

### L14 · Attention

| Video | Title | The one idea |
| --- | --- | --- |
| DL-14.1 | Scoring keys against a query | In scaled dot-product attention, each query scores a key by their dot product divided by the square root of the key dimension. |
| DL-14.2 | Mixing values with softmax | Softmax turns a query’s scores into nonnegative weights summing to one, so its output is a weighted average of values. |
| DL-14.3 | Masking future positions | A causal mask excludes future keys before softmax so earlier positions cannot attend to later tokens. |
| DL-14.4 | Checking a padding mask | With padding keys masked, appending right padding leaves the attention output for a valid query unchanged. |

### L15 · Transformers

| Video | Title | The one idea |
| --- | --- | --- |
| DL-15.1 | Projecting into multiple heads | Each attention head learns its own query and key projections, so heads can assign different weights to the same token pair. |
| DL-15.2 | Encoding token positions | Adding position encodings gives self-attention access to token order even when the same token appears twice. |
| DL-15.3 | Applying the feed-forward block | The feed-forward sublayer adds a learned nonlinear update to each token representation using weights shared across positions. |
| DL-15.4 | Swapping tokens without position encodings | Without positional information or masks, swapping two input tokens swaps their transformer encoder outputs when dropout is disabled. |

### L16 · Transfer learning

| Video | Title | The one idea |
| --- | --- | --- |
| DL-16.1 | Fitting a classifier on frozen features | Training a linear classifier on frozen embeddings tests how well a linear boundary in that representation separates the target classes. |
| DL-16.2 | Choosing how deeply to fine-tune | Unfreezing an earlier block allows target-task gradients to change the features that all later blocks receive. |
| DL-16.3 | Spotting a mismatch between domains | If a frozen encoder maps two target classes to identical embeddings, a new classifier cannot recover the lost distinction. |
| DL-16.4 | Measuring the benefit of fine-tuning | Comparing frozen and fine-tuned copies of one pretrained encoder on a fixed target split measures the validation gain or cost of adaptation. |

### L17 · Numerical precision

| Video | Title | The one idea |
| --- | --- | --- |
| DL-17.1 | Accumulating products in higher precision | Accumulating low-precision products in a higher-precision sum reduces rounding error across a long dot product. |
| DL-17.2 | Scaling the loss before backpropagation | Scaling the loss before backpropagation can keep small gradients representable until they are unscaled for the optimizer step. |
| DL-17.3 | Stabilizing log-sum-exp | Subtracting the maximum logit before exponentiation and adding it back after the logarithm prevents exponential overflow in log-sum-exp. |
| DL-17.4 | When a small addend disappears | In float16, 4096 plus one rounds back to 4096 because the next larger representable value is 4100. |

### L18 · Training at scale

| Video | Title | The one idea |
| --- | --- | --- |
| DL-18.1 | Accumulating uneven micro-batches | When losses depend only on individual examples, weighting micro-batch mean gradients by their sample fractions reproduces the full-batch mean gradient. |
| DL-18.2 | Averaging gradients across workers | For equal local batch sizes, averaging workers’ local mean gradients gives the global mean gradient at the shared weights. |
| DL-18.3 | Saving an update boundary | Resuming the same update sequence requires restoring every state that affects the next step, including optimizer, sampler, and random-generator state. |
| DL-18.4 | Comparing the first resumed update | With deterministic operations, comparing parameters after the first resumed update against an uninterrupted run can expose missing checkpoint state. |

### L19 · Diagnosing failures

| Video | Title | The one idea |
| --- | --- | --- |
| DL-19.1 | Overfitting a tiny batch | Failure to fit a tiny, consistently labeled batch with ample model capacity points to a training problem before generalization is tested. |
| DL-19.2 | Reading gradients layer by layer | Gradient histograms concentrated near zero in early layers but spread out in later layers suggest attenuation during backpropagation. |
| DL-19.3 | Ablating the CNN shortcut | Toggling only the compact CNN’s shortcut and comparing validation errors across matched seeds isolates the shortcut’s effect. |
| DL-19.4 | Telling overfitting from stalled training | Falling training loss alongside rising validation loss on a fixed split indicates worsening generalization despite continued optimization. |

### L20 · Architecture comparison

| Video | Title | The one idea |
| --- | --- | --- |
| DL-20.1 | Matching parameter counts across architectures | Adjusting model widths to match trainable parameter counts controls parameter budget when comparing a gated recurrent classifier with a transformer. |
| DL-20.2 | Comparing learning curves at equal compute | Plotting validation error against cumulative training compute reveals which architecture reaches a target error within the available budget. |
| DL-20.3 | Grouping errors by example type | Computing error rates within example types reveals failure patterns that a single overall error rate can hide. |
| DL-20.4 | Testing errors across sequence lengths | If recurrent and transformer classifiers excel at different sequence lengths, changing the length distribution can reverse their overall accuracy ranking. |

Videos are published on the channel as each one is released.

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

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
