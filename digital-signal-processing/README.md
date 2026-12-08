# Digital Signal Processing

For engineering students working with sampled audio or sensor data, this course connects frequency-domain reasoning with filters that run at a fixed sample rate. You will design a filter from a specification, interpret its measured response, and quantify how finite word length changes its behavior on a small processor.

20 lectures × 90 minutes · 30 hours · English · Track: Embedded systems and edge

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

Complex numbers, trigonometry, geometric series, elementary calculus, and basic Python programming. Familiarity with C is useful for the fixed-point lab.

## Learning outcomes

- Predict the discrete frequencies produced by sampling and aliasing.
- Relate an LTI system’s impulse response to its frequency response.
- Choose FFT length and window for a stated resolution requirement.
- Design FIR and IIR filters against passband and stopband tolerances.
- Bound fixed-point error and measure execution cost per sample.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Discrete-time signals | Sequences and indexing · Complex exponentials · Discrete frequency periodicity |
| 2 | Sampling and reconstruction | Nyquist bands · Spectral replicas · Analog anti-alias filtering |
| 3 | Linear time-invariant systems | Linearity and shifts · Impulse responses · Convolution sums |
| 4 | Difference equations | Feedforward and feedback terms · Initial conditions · Causal realizations |
| 5 | The z-transform | Poles and zeros · Regions of convergence · BIBO stability |
| 6 | Frequency response | DTFT · Magnitude and phase · Group delay |
| 7 | The discrete Fourier transform | Frequency bins · Circular convolution · Zero padding |
| 8 | Fast Fourier transforms | Radix-two butterflies · Twiddle factors · Operation counts |
| 9 | Spectral measurements | Leakage · Window main lobes · Noise bandwidth |
| 10 | Random signals | Autocorrelation · Power spectral density · Welch averaging |
| 11 | Filter specifications | Passband ripple · Stopband attenuation · Transition width |
| 12 | FIR design | Linear-phase symmetry · Windowed sinc design · Equiripple approximation |
| 13 | IIR design | Analog prototypes · Bilinear transformation · Frequency prewarping |
| 14 | Implementation structures | Direct form II transposed · Second-order sections · Section scaling |
| 15 | Multirate systems | Decimation · Interpolation · Polyphase filtering |
| 16 | Block processing | Overlap-add · Overlap-save · Block latency |
| 17 | Time–frequency analysis | Short-time Fourier transform · Hop size · Spectrogram interpretation |
| 18 | Fixed-point arithmetic | Q formats · Coefficient quantization · Limit cycles |
| 19 | Real-time kernels | Circular delay lines · Saturating MACs · Cycle budget per sample |
| 20 | Filter acceptance | Swept-sine response · Worst-case amplitude · Latency and numerical error |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Use SciPy to sample several tones above and below Nyquist. Predict the aliases and measure window-dependent leakage in the FFT.
- Design a low-pass FIR and a biquad cascade for the same band limits. Compare ripple, group delay, and multiplications per sample.
- Implement overlap-save convolution with NumPy. Verify block boundaries against direct convolution and measure the latency tradeoff.
- Port a filter to Q15 C with GCC or CMSIS-DSP. Run full-scale and low-amplitude test vectors and report saturation counts and error relative to float.

## Readings

- Alan V. Oppenheim and Ronald W. Schafer. *Discrete-Time Signal Processing*, 3rd edition.
- Richard G. Lyons. *Understanding Digital Signal Processing*, 3rd edition.

---

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
