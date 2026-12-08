# Edge AI

For embedded programmers who want to put a classifier beside a sensor, this course follows a gesture-recognition task from windowed accelerometer data to integer inference on a microcontroller. You will build the classifier, fit its working memory into SRAM, and decide whether its accuracy, response time, and energy use meet the application budget.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Embedded systems and edge · Course code: EDGE

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Embedded Systems Programming](../embedded-systems-programming/) supplies firmware builds, buffer management, and on-target measurements. Basic Python and vector arithmetic are assumed. The course introduces supervised training through the gesture task.

## Learning outcomes

- Split sensor recordings by subject or session to estimate generalization.
- Train a compact classifier and select an operating threshold.
- Calibrate integer inference and locate the first layer with excessive numerical error.
- Account for model storage, activation memory, and firmware overhead.
- Measure the accuracy, latency, and energy of a streaming decision on a device.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read EDGE-LL.V (lecture, video).

### L01 · Defining an edge task

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-01.1 | Choose a decision interval | A 50-millisecond decision interval gives the classifier 20 opportunities per second to report a gesture. |
| EDGE-01.2 | Count false alarms per hour | Dividing false trigger events by hours of background recording gives the nuisance alarm rate. |
| EDGE-01.3 | Budget flash for the model | The space available for model storage is the device’s flash capacity minus firmware and other reserved flash. |
| EDGE-01.4 | Fit inference into SRAM | If firmware reserves 40 KiB of a 64 KiB SRAM, at most 24 KiB remains for inference. |

### L02 · Collecting examples

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-02.1 | Draw a gesture class boundary | A labeling rule specifies which observable movements count as the same gesture. |
| EDGE-02.2 | Record session identity | Attaching subject and session identifiers to each recording keeps its windows traceable to the collection conditions. |
| EDGE-02.3 | Collect background in motion | Background examples must include ordinary movements that resemble the target gesture. |
| EDGE-02.4 | Find a gap in coverage | A table of background activities by session reveals whether every walking example came from the same outing. |

### L03 · Windowing sensor streams

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-03.1 | Set the sample cadence | At 100 Hz, each new accelerometer sample advances the stream by 10 milliseconds. |
| EDGE-03.2 | Choose the window hop | The hop is the number of new samples between successive window starts. |
| EDGE-03.3 | Label a boundary window | A minimum gesture occupancy rule gives mixed windows a consistent label. |
| EDGE-03.4 | Calculate overlap on the stream | A 100-sample window advanced by 25 samples shares 75 samples with its predecessor. |

### L04 · Evaluation splits

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-04.1 | Hold out whole subjects | Keeping every session from a test subject out of training measures generalization to unseen people. |
| EDGE-04.2 | Keep sessions intact | Windows from one recording share session conditions even when they contain no common samples. |
| EDGE-04.3 | Read recall by class | Per-class recall reveals missed gestures that overall accuracy can hide when background windows dominate. |
| EDGE-04.4 | Spot leakage in overlapping windows | Randomly splitting two adjacent windows can put the same accelerometer samples in training and testing. |

### L05 · A first trainable baseline

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-05.1 | Normalize features using training data | The baseline standardizes each feature using the mean and standard deviation estimated on training windows. |
| EDGE-05.2 | Compute a linear logit | A class logit is the bias plus a weighted sum of the normalized window features. |
| EDGE-05.3 | Interpret cross-entropy | For a single labeled window, cross-entropy is the negative logarithm of the softmax probability assigned to its true class. |
| EDGE-05.4 | Update one baseline weight | With a gradient of 2 and a learning rate of 0.1, a gradient descent step reduces the weight by 0.2. |

### L06 · Compact neural networks

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-06.1 | Slide a temporal filter | A one-dimensional convolution applies the same learned filter at successive positions within an accelerometer window. |
| EDGE-06.2 | Filter each axis independently | A depthwise temporal convolution learns filters that operate on individual input channels. |
| EDGE-06.3 | Mix channels at one instant | The pointwise stage of a separable block combines depthwise outputs at each time step. |
| EDGE-06.4 | What max pooling keeps | Global max pooling preserves each channel’s strongest response but discards when it occurred. |

### L07 · Training and selection

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-07.1 | Estimate a mini-batch gradient | Averaging loss gradients over a mini-batch gives one estimate of the update direction. |
| EDGE-07.2 | Select a checkpoint | Selecting the checkpoint with the lowest validation loss can retain an earlier model when training loss keeps falling. |
| EDGE-07.3 | Choose an operating threshold | Sweeping a gesture score threshold on continuous validation sessions shows the tradeoff between missed gestures and false triggers. |
| EDGE-07.4 | Apply a false alarm budget | Three false triggers during two background hours rule out that threshold for a budget of one false alarm per hour. |

### L08 · Counting resources

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-08.1 | Calculate parameter storage | Each parameter tensor occupies its element count multiplied by the number of bytes per element. |
| EDGE-08.2 | Count convolution operations | In a dense temporal convolution, each output value costs one multiply–accumulate per filter tap per input channel. |
| EDGE-08.3 | Trace activation lifetimes | Peak live activation memory occurs when the total bytes of tensors still needed by the computation is greatest. |
| EDGE-08.4 | Find the peak at a layer | A layer that simultaneously needs distinct 6 KiB input and 8 KiB output buffers requires at least 14 KiB for activations. |

### L09 · Quantization arithmetic

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-09.1 | Interpret the quantization scale | Adjacent integer codes in an affine quantized tensor represent real values one scale unit apart. |
| EDGE-09.2 | Encode real zero | The zero point is the integer code for real zero, including when padding a quantized accelerometer window. |
| EDGE-09.3 | Accumulate an integer dot product | An int8 convolution sums products of zero-point-adjusted inputs and weights in an int32 accumulator. |
| EDGE-09.4 | Decode a quantized gesture score | With a scale of 0.125 and a zero point of −3, integer code 5 represents a real score of 1. |

### L10 · Post-training calibration

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-10.1 | Choose representative calibration windows | Calibration windows should span the activation values that gestures and background movements produce under deployment preprocessing. |
| EDGE-10.2 | Understand the clipping range | Narrowing the calibration range gives finer resolution within it but saturates more values outside it. |
| EDGE-10.3 | Compare corresponding layer outputs | Layerwise error becomes interpretable when integer activations are dequantized into the same units as their floating-point counterparts. |
| EDGE-10.4 | Locate the first excessive error | On a fixed window, the first layer exceeding its error tolerance identifies where to begin investigating quantization drift. |

### L11 · Quantization-aware training

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-11.1 | Simulate quantization during training | Fake quantization exposes the forward pass to the rounding and clipping expected during integer inference. |
| EDGE-11.2 | Pass gradients through rounding | Within the clipping range, a straight-through estimator passes gradients through rounding as if rounding were the identity. |
| EDGE-11.3 | Learn weights under simulated rounding | Floating-point master weights can accumulate small training updates until a weight crosses into the next quantization bin. |
| EDGE-11.4 | Measure recovered gesture accuracy | Comparing calibrated and quantization-aware integer models on identical held-out windows measures the accuracy change from retraining. |

### L12 · Pruning and width selection

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-12.1 | Remove a convolution channel | Pruning an output channel removes its filter and the corresponding inputs from layers that consume it. |
| EDGE-12.2 | Count sparse index bytes | Sparse storage saves space only when omitted weights outweigh the metadata needed to locate retained weights. |
| EDGE-12.3 | Match sparsity to the kernel | A block-sparse kernel can skip a whole block of zeros while still multiplying isolated zero weights in retained blocks. |
| EDGE-12.4 | Time a narrower gesture model | Comparing cycle counts on the same Cortex-M board shows whether reducing channel width actually speeds up inference. |

### L13 · Converting a model

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-13.1 | Check operator compatibility | Every operator in the converted graph needs a target kernel that supports its data types and operator version. |
| EDGE-13.2 | Fix the input shape | A fixed accelerometer window gives the converter concrete time and channel dimensions for the model input. |
| EDGE-13.3 | Export a reproducible test vector | A saved input window paired with expected outputs gives the converted classifier a reproducible numerical test. |
| EDGE-13.4 | Catch an axis swap | A test window with distinct values on each axis can expose a channel ordering error that an all-zero window hides. |

### L14 · Microcontroller runtimes

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-14.1 | Register the required operators | TensorFlow Lite for Microcontrollers uses an operator resolver to map model operators to kernel implementations. |
| EDGE-14.2 | Plan the tensor arena | The runtime can reuse arena space for activation tensors whose lifetimes do not overlap. |
| EDGE-14.3 | Identify persistent allocations | Persistent operator state occupies arena memory across successive gesture inferences. |
| EDGE-14.4 | Size reusable scratch space | Two sequential kernels needing 2 KiB and 3 KiB of scratch can share one suitably aligned 3 KiB region. |

### L15 · Optimized kernels

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-15.1 | Match a layer to CMSIS-NN | A supported quantized layer can use a CMSIS-NN primitive optimized for the target Cortex-M core. |
| EDGE-15.2 | Align a kernel buffer | Passing a one-byte offset into an aligned int8 buffer violates a kernel’s four-byte alignment requirement. |
| EDGE-15.3 | Compare reference and optimized outputs | Running identical quantized inputs through both kernels exposes numerical differences at their output. |
| EDGE-15.4 | Measure the kernel speedup | Dividing reference cycles by optimized cycles for the same layer on the same board gives the measured speedup. |

### L16 · Streaming firmware

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-16.1 | Retain samples in a ring | A fixed-size ring retains the newest accelerometer samples by overwriting the oldest entry when full. |
| EDGE-16.2 | Schedule windows by sample count | After the first full window, each hop of new samples makes the next inference window ready. |
| EDGE-16.3 | Match the training features | Comparing firmware and training features for identical raw samples reveals preprocessing differences before inference. |
| EDGE-16.4 | Read across the ring boundary | If slot 6 holds the oldest sample in a full eight-slot ring, chronological order runs from 6 through 7, then 0–5. |

### L17 · Decision logic

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-17.1 | Separate entry and exit thresholds | Hysteresis keeps a gesture active until its score drops below an exit threshold lower than the entry threshold. |
| EDGE-17.2 | Debounce a candidate gesture | Requiring the entry condition to persist for a minimum interval suppresses shorter score spikes. |
| EDGE-17.3 | Distinguish background from unknown motion | Background labels describe known non-gesture activity, while an unknown decision lets the classifier decline to identify a movement. |
| EDGE-17.4 | Measure the debounce delay | Requiring three consecutive qualifying scores spaced 50 milliseconds apart delays acceptance by 100 milliseconds after the first qualifying score. |

### L18 · On-target profiling

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-18.1 | Count cycles around a kernel | The difference between cycle counter readings around a kernel measures elapsed processor cycles, including any intervening interrupts. |
| EDGE-18.2 | Account for peak SRAM | On heap-free firmware with one stack, peak SRAM use combines fixed allocations with the measured stack high-water mark. |
| EDGE-18.3 | Integrate energy over a decision interval | Integrating board voltage times current over one full decision interval gives the energy consumed during that interval. |
| EDGE-18.4 | Calculate energy from a trace | At 3 volts, a mean current of 4 milliamps over a 50-millisecond decision interval costs 0.6 millijoules. |

### L19 · Robustness in use

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-19.1 | Rotate the accelerometer axes | Rotating the sensor redistributes the same physical acceleration among its three measured components. |
| EDGE-19.2 | Detect sampling jitter | Variation in successive timestamp differences reveals timing irregularities that a mean sample rate can hide. |
| EDGE-19.3 | Compare errors across subjects | Computing gesture recall separately for each held-out subject shows whose gestures the model misses most often. |
| EDGE-19.4 | Measure sensitivity to orientation | Applying a fixed rotation to held-out acceleration vectors isolates its effect on predictions for otherwise identical windows. |

### L20 · Deployment acceptance

| Video | Title | The one idea |
| --- | --- | --- |
| EDGE-20.1 | Replay held-out sessions continuously | Replaying whole sessions through the firmware preserves the decision history that determines whether a gesture triggers an event. |
| EDGE-20.2 | Check the response deadline | The longest measured delay from gesture completion to a correct trigger tests the response deadline for detected gestures. |
| EDGE-20.3 | Check the linked firmware footprint | Acceptance requires both the linked image to fit flash and peak working memory to fit available SRAM. |
| EDGE-20.4 | State the tested operating envelope | A release tested only with a wrist-mounted sensor at 100 Hz should list that mounting and cadence as conditions of acceptance. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Collect or replay labeled accelerometer sessions and train a linear baseline in scikit-learn. Compare random-window and subject-held-out estimates.
- Train a small temporal CNN in TensorFlow and export a fully integer model with representative calibration windows. Compare logits and class decisions on held-out inputs.
- Deploy the model with TensorFlow Lite for Microcontrollers on a Cortex-M board. Record the arena size, linked flash size, and cycles per window.
- Replay a continuous session through the firmware. Report missed gestures, false triggers per hour, and latency from gesture completion to decision.
- Compare a channel-pruned model with the dense baseline. Measure target latency and calculate energy per decision from a current trace.

## Readings

- Pete Warden and Daniel Situnayake. *TinyML: Machine Learning with TensorFlow Lite on Arduino and Ultra-Low-Power Microcontrollers*, 1st edition.
- Vivienne Sze, Yu-Hsin Chen, Tien-Ju Yang, and Joel S. Emer. *Efficient Processing of Deep Neural Networks*, 1st edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
