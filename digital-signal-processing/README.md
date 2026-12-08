# Digital Signal Processing

For engineering students working with sampled audio or sensor data, this course connects frequency-domain reasoning with filters that run at a fixed sample rate. You will design a filter from a specification, interpret its measured response, and quantify how finite word length changes its behavior on a small processor.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Embedded systems and edge · Course code: DSP

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

Complex numbers, trigonometry, geometric series, elementary calculus, and basic Python programming. Familiarity with C is useful for the fixed-point lab.

## Learning outcomes

- Predict the discrete frequencies produced by sampling and aliasing.
- Relate an LTI system’s impulse response to its frequency response.
- Choose FFT length and window for a stated resolution requirement.
- Design FIR and IIR filters against passband and stopband tolerances.
- Bound fixed-point error and measure execution cost per sample.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read DSP-LL.V (lecture, video).

### L01 · Discrete-time signals

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-01.1 | Delaying a sequence | A delay of three samples moves the value at index zero to index three. |
| DSP-01.2 | Reading phase increments | A complex exponential advances by a fixed phase angle per sample equal to its angular frequency in radians per sample. |
| DSP-01.3 | Wrapping discrete frequency | Frequencies separated by an integer multiple of 2π radians per sample produce identical unit complex exponentials. |
| DSP-01.4 | Tracing a four-sample tone | A phase step of π/2 carries a unit tone through 1, j, −1 and −j before it repeats. |

### L02 · Sampling and reconstruction

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-02.1 | Locating spectral replicas | Uniform impulse sampling creates spectral replicas spaced by the sample rate. |
| DSP-02.2 | Reconstructing a baseband signal | An ideal low-pass filter with suitable gain recovers the original signal when its spectrum lies strictly inside the first Nyquist band. |
| DSP-02.3 | Filtering before the sampler | An analog anti-alias filter attenuates interference before sampling can fold it into the sensor band. |
| DSP-02.4 | Predicting a tone’s alias | At an 8 kHz sample rate, zero-phase cosines at 6 kHz and 2 kHz produce identical samples. |

### L03 · Linear time-invariant systems

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-03.1 | Testing superposition | A linear system maps every weighted sum of inputs to the same weighted sum of their outputs. |
| DSP-03.2 | Testing shift invariance | Delaying any input to a time-invariant system delays its output by exactly the same number of samples. |
| DSP-03.3 | Building outputs from impulses | Each input sample contributes a scaled, shifted copy of the impulse response to an LTI system’s convolution sum. |
| DSP-03.4 | Convolving a two-sample pulse | Convolving the pulse [1, 1] with the two-tap impulse response [1, −1] gives [1, 0, −1]. |

### L04 · Difference equations

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-04.1 | Reading feedforward terms | Each feedforward coefficient weights an input sample at the delay specified by its index. |
| DSP-04.2 | Following a feedback term | The recursion y[n] = x[n] + 0.5y[n−1] halves the previous output at each step once the input becomes zero. |
| DSP-04.3 | Setting initial conditions | The filter’s state at startup determines its output when every subsequent input sample is zero. |
| DSP-04.4 | Updating a causal one-pole filter | A causal one-pole implementation uses the stored previous output to compute the current output before overwriting that state. |

### L05 · The z-transform

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-05.1 | Locating poles and zeros | After common factors cancel, numerator and denominator roots of a rational transfer function locate its finite zeros and poles, respectively. |
| DSP-05.2 | Choosing the region of convergence | For a causal rational impulse response, the z-transform converges outside the outermost pole. |
| DSP-05.3 | Testing BIBO stability | A discrete-time LTI system is BIBO stable exactly when the region of convergence of its impulse response includes the unit circle. |
| DSP-05.4 | Checking a pole at 1.1 | A causal filter with a pole at 1.1 is unstable because its region of convergence excludes the unit circle. |

### L06 · Frequency response

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-06.1 | Transforming the impulse response | The DTFT of a stable LTI system’s impulse response gives its frequency response. |
| DSP-06.2 | Predicting tone amplitude | In sinusoidal steady state, the frequency response magnitude at the tone frequency scales its amplitude. |
| DSP-06.3 | Predicting tone phase | In sinusoidal steady state, the frequency response angle at the tone frequency adds to its input phase. |
| DSP-06.4 | Measuring delay from phase slope | An unwrapped phase slope of −3 radians per radian/sample corresponds to a group delay of three samples. |

### L07 · The discrete Fourier transform

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-07.1 | Locating frequency bins | DFT bin k samples the spectrum at k times the sample rate divided by the transform length, modulo the sample rate. |
| DSP-07.2 | Recognizing circular convolution | The inverse DFT of two multiplied N-point spectra gives the N-point circular convolution of their sequences. |
| DSP-07.3 | Sampling the spectrum more finely | Zero padding samples the same finite record’s DTFT on a finer frequency grid. |
| DSP-07.4 | Padding to prevent wraparound | Padding a 64-sample block and a 17-tap filter to 80 samples lets their DFT product represent the full linear convolution. |

### L08 · Fast Fourier transforms

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-08.1 | Splitting even and odd samples | A radix-two decimation-in-time FFT splits an N-point DFT into two half-length transforms of even-indexed and odd-indexed samples. |
| DSP-08.2 | Applying a twiddle factor | The twiddle factor supplies the phase shift due to the odd samples’ one-sample offset. |
| DSP-08.3 | Computing a butterfly | A radix-two butterfly adds and subtracts the same twiddle-weighted odd term to produce a pair of output bins. |
| DSP-08.4 | Counting butterflies in 1024 points | A 1024-point radix-two FFT uses 512 butterflies in each of ten stages, for 5120 butterflies. |

### L09 · Spectral measurements

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-09.1 | Explaining off-bin leakage | Under a rectangular window, a tone between DFT bins spreads energy into neighboring bins. |
| DSP-09.2 | Resolving neighboring tones | For two equal-strength tones, a narrower window main lobe helps separate their spectral peaks. |
| DSP-09.3 | Interpreting equivalent noise bandwidth | Multiplying a flat noise power spectral density by the window’s equivalent noise bandwidth gives the expected noise power in a gain-normalized bin. |
| DSP-09.4 | Measuring leakage around an audio tone | At 48 kHz, shifting a cosine from 1500 to 1510 Hz produces leakage in a 1024-point rectangular-window FFT. |

### L10 · Random signals

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-10.1 | Interpreting autocorrelation at a lag | For a real wide-sense stationary signal, autocorrelation at a given lag is the expected product of samples separated by that lag. |
| DSP-10.2 | Relating correlation to power spectra | For a wide-sense stationary signal, the DTFT of its autocorrelation gives its power spectral density. |
| DSP-10.3 | Averaging periodograms with Welch’s method | Welch’s method reduces spectral estimate variance by averaging windowed segment periodograms. |
| DSP-10.4 | Choosing a Welch segment length | With a fixed sensor record and window family, shorter Welch segments broaden the main lobe and can merge nearby spectral peaks. |

### L11 · Filter specifications

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-11.1 | Bounding passband ripple | Upper and lower gain limits define the acceptable response at every frequency in the passband. |
| DSP-11.2 | Translating stopband attenuation | Relative to unity gain, 60 dB of minimum stopband attenuation requires a magnitude response no greater than 0.001 throughout the stopband. |
| DSP-11.3 | Finding the transition width | For a low-pass filter, subtracting the passband edge from the stopband edge gives the available transition width. |
| DSP-11.4 | Checking a measured ripple peak | A low-pass response reaching +0.12 dB anywhere in a passband specified at ±0.10 dB fails its ripple requirement. |

### L12 · FIR design

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-12.1 | Deriving delay from tap symmetry | A real symmetric N-tap FIR has a group delay of (N−1)/2 samples wherever its frequency response is nonzero. |
| DSP-12.2 | Windowing an ideal sinc | Multiplying a centered ideal low-pass sinc by a finite window produces a finite set of FIR taps. |
| DSP-12.3 | Minimizing peak weighted error | A linear-phase equiripple design minimizes the largest weighted approximation error across the specified bands for a fixed tap count. |
| DSP-12.4 | Budgeting delay for sensor filtering | At 8 kHz, a symmetric 65-tap low-pass FIR uses 4 ms of the sensor’s delay budget. |

### L13 · IIR design

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-13.1 | Choosing a Butterworth prototype | A Butterworth low-pass prototype has a squared magnitude response that is maximally flat at zero frequency. |
| DSP-13.2 | Mapping stable analog poles | The bilinear transformation maps poles in the open left half of the analog s-plane inside the digital unit circle. |
| DSP-13.3 | Prewarping a critical frequency | Prewarping chooses the analog edge that the bilinear transformation will map to the specified digital edge. |
| DSP-13.4 | Placing a biquad cutoff | At 8 kHz sampling, a desired 2 kHz digital cutoff prewarps to an analog prototype cutoff of 16000 radians per second. |

### L14 · Implementation structures

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-14.1 | Storing transposed biquad state | A direct form II transposed biquad carries two partial sums forward as its state. |
| DSP-14.2 | Cascading second-order sections | Factoring a high-order IIR into second-order sections confines each denominator coefficient’s effect on pole locations to its own section. |
| DSP-14.3 | Scaling between sections | Scaling one section down and the next up by reciprocal gains reduces the intermediate level while preserving the exact-arithmetic transfer function. |
| DSP-14.4 | Finding hidden saturation | A biquad with DC gain three clips its Q15 output on a constant half-scale input even if the next section attenuates it. |

### L15 · Multirate systems

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-15.1 | Filtering before decimation | A low-pass decimator suppresses frequencies above the new Nyquist limit before downsampling folds them into baseband. |
| DSP-15.2 | Removing interpolation images | After zero insertion, a low-pass interpolation filter suppresses spectral images of the original baseband. |
| DSP-15.3 | Grouping taps by phase | An M-branch polyphase decomposition groups FIR taps by their index modulo M. |
| DSP-15.4 | Decimating audio by three | A polyphase decimator converting 48 kHz audio to 16 kHz skips the FIR sums for the two discarded outputs per triplet. |

### L16 · Block processing

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-16.1 | Adding overlapping output tails | Overlap-add adds each filtered block’s tail to the overlapping samples of subsequent filtered blocks. |
| DSP-16.2 | Discarding circular wraparound | With an M-tap FIR and M−1 reused input samples per block, overlap-save discards the first M−1 circular convolution outputs. |
| DSP-16.3 | Counting block collection delay | A processor collecting B fresh samples waits B−1 sample intervals after the first arrival before the block is complete. |
| DSP-16.4 | Testing an overlap-save boundary | Placing an impulse at a block’s last sample makes the expected output across the boundary a shifted copy of the FIR taps. |

### L17 · Time–frequency analysis

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-17.1 | Localizing spectra with the STFT | Each short-time Fourier transform frame gives the spectrum of a windowed segment of the signal. |
| DSP-17.2 | Setting the hop size | The hop size sets the spacing between successive frame centers in samples. |
| DSP-17.3 | Reading spectrogram intensity | On a power spectrogram, a 10 dB increase between frames at one frequency represents ten times the power in that bin. |
| DSP-17.4 | Tracking a rising audio tone | A rising ridge in an audio chirp’s spectrogram traces how its dominant frequency changes over time. |

### L18 · Fixed-point arithmetic

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-18.1 | Interpreting signed Q15 samples | A signed 16-bit Q15 sample represents its stored integer divided by 32768. |
| DSP-18.2 | Quantizing feedback coefficients | Rounding a biquad’s denominator coefficients moves its poles and can push a pole outside the unit circle. |
| DSP-18.3 | Recognizing zero-input limit cycles | Rounding in a recursive filter can sustain a periodic nonzero output after the input becomes zero. |
| DSP-18.4 | Predicting a one-count limit cycle | With feedback gain 0.75 and zero input, rounding each Q15 output to nearest can keep a one-count state at one indefinitely. |

### L19 · Real-time kernels

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-19.1 | Wrapping a delay line | Advancing a circular buffer’s write index modulo its length lets each new sample overwrite the oldest one. |
| DSP-19.2 | Saturating a multiply-accumulate result | A saturating MAC clamps an out-of-range multiply-accumulate result to the nearest representable limit. |
| DSP-19.3 | Computing cycles per sample | Dividing processor clock frequency by sample rate gives the total cycle budget between successive sample arrivals. |
| DSP-19.4 | Checking a measured kernel deadline | At 48 MHz and 48 kHz sampling, a 1050-cycle kernel overruns the 1000-cycle sample interval even before interrupt overhead. |

### L20 · Filter acceptance

| Video | Title | The one idea |
| --- | --- | --- |
| DSP-20.1 | Measuring swept-sine gain | A stepped sine sweep estimates gain at each test frequency from the settled output-to-input amplitude ratio. |
| DSP-20.2 | Constructing a worst-case FIR input | For inputs bounded by ±A, a real FIR reaches peak output when samples equal A times the signs of the reversed taps. |
| DSP-20.3 | Measuring buffering and execution latency | Timestamping an input sample’s arrival and its corresponding output sample’s release measures the implementation latency. |
| DSP-20.4 | Measuring Q15 error against float | The largest absolute difference between aligned Q15 and floating-point outputs in common units gives peak numerical error for the test vector. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Use SciPy to sample several tones above and below Nyquist. Predict the aliases and measure window-dependent leakage in the FFT.
- Design a low-pass FIR and a biquad cascade for the same band limits. Compare ripple, group delay, and multiplications per sample.
- Implement overlap-save convolution with NumPy. Verify block boundaries against direct convolution and measure the latency tradeoff.
- Port a filter to Q15 C with GCC or CMSIS-DSP. Run full-scale and low-amplitude test vectors and report saturation counts and error relative to float.

## Readings

- Alan V. Oppenheim and Ronald W. Schafer. *Discrete-Time Signal Processing*, 3rd edition.
- Richard G. Lyons. *Understanding Digital Signal Processing*, 3rd edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
