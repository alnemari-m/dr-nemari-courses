# Edge AI

▶ **Lectures on YouTube:** [Edge AI playlist](https://www.youtube.com/playlist?list=PLHL3uWGiI1Io)

For embedded programmers who want to put a classifier beside a sensor, this course follows a gesture-recognition task from windowed accelerometer data to integer inference on a microcontroller. You will build the classifier, fit its working memory into SRAM, and decide whether its accuracy, response time, and energy use meet the application budget.

20 lectures × 90 minutes · 30 hours · English · Track: Embedded systems and edge

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Embedded Systems Programming](../embedded-systems-programming/) supplies firmware builds, buffer management, and on-target measurements. Basic Python and vector arithmetic are assumed. The course introduces supervised training through the gesture task.

## Learning outcomes

- Split sensor recordings by subject or session to estimate generalization.
- Train a compact classifier and select an operating threshold.
- Calibrate integer inference and locate the first layer with excessive numerical error.
- Account for model storage, activation memory, and firmware overhead.
- Measure the accuracy, latency, and energy of a streaming decision on a device.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Defining an edge task | Decision interval · False alarms per hour · Flash and SRAM ceilings |
| 2 | Collecting examples | Class definitions · Session metadata · Background activity coverage |
| 3 | Windowing sensor streams | Sample cadence · Window overlap · Boundary labels |
| 4 | Evaluation splits | Subject-wise holdout · Session leakage · Class imbalance |
| 5 | A first trainable baseline | Feature normalization · Linear logits · Cross-entropy and gradient updates |
| 6 | Compact neural networks | One-dimensional convolution · Depthwise separable blocks · Pooling over time |
| 7 | Training and selection | Mini-batches · Validation loss · Threshold selection |
| 8 | Counting resources | Parameter bytes · Multiply–accumulate counts · Peak live activations |
| 9 | Quantization arithmetic | Affine scales · Zero points · Integer accumulation |
| 10 | Post-training calibration | Representative windows · Clipping ranges · Layerwise error |
| 11 | Quantization-aware training | Simulated rounding · Straight-through gradients · End-to-end accuracy |
| 12 | Pruning and width selection | Channel pruning · Sparse metadata · Hardware-supported speedups |
| 13 | Converting a model | Operator compatibility · Static shapes · Test-vector export |
| 14 | Microcontroller runtimes | Operator registration · Tensor arena allocation · Persistent versus scratch buffers |
| 15 | Optimized kernels | CMSIS-NN primitives · Alignment requirements · Reference-kernel comparison |
| 16 | Streaming firmware | Sample ring · Window scheduling · Feature parity with training |
| 17 | Decision logic | Hysteresis · Debounce intervals · Unknown and background classes |
| 18 | On-target profiling | Kernel cycle counts · Peak SRAM · Energy per decision |
| 19 | Robustness in use | Sensor orientation · Sampling jitter · Per-subject error analysis |
| 20 | Deployment acceptance | Replay of held-out sessions · Deadline and memory checks · Documented operating envelope |

Videos are published on the channel as each lecture is released.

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

Part of the Dr. Nemari courses · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
