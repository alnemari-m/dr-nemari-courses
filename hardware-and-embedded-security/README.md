# Hardware and Embedded Security

For firmware and hardware engineers, this course examines how a device establishes trust at reset, limits access while running, and recovers after an interrupted update. You will analyze physical and software threats to a field sensor, configure isolation and signed updates, and assemble test evidence for the device’s security claims.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Embedded systems and edge · Course code: HWSEC

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Embedded Systems Programming](../embedded-systems-programming/) supplies startup code, memory maps, interrupts, and embedded debugging.

## Learning outcomes

- Identify assets and trust boundaries across a device’s life cycle.
- Specify which code and keys must be trusted at each boot stage.
- Design a signed update policy with rollback protection and recovery.
- Evaluate isolation between privileged services and an unprivileged application.
- Interpret leakage measurements and fault coverage when assessing countermeasures.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read HWSEC-LL.V (lecture, video).

### L01 · A field sensor’s trust boundaries

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-01.1 | Custody at the field site | Moving the sensor from the factory to a field site changes who can physically reach its ports. |
| HWSEC-01.2 | What identifies a sensor? | A device identity lets the receiver distinguish one sensor from another even when both report the same reading. |
| HWSEC-01.3 | Following a reading | A reading crosses a trust boundary when it passes from the sensor to a gateway under different administrative control. |
| HWSEC-01.4 | Who sets the sampling rate? | Tracing a sampling command back to its source shows whose authority the sensor must check before changing its behavior. |

### L02 · Threat models

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-02.1 | Remote and physical reach | Network access puts the sensor’s command interface within reach, while physical access puts board connectors within reach. |
| HWSEC-02.2 | Stating an adversary’s capabilities | A threat model specifies what an adversary can observe or change at each accessible interface. |
| HWSEC-02.3 | Assumptions behind a claim | A security claim that depends on trusted servicing applies only while the servicing assumption holds. |
| HWSEC-02.4 | Revisiting the locked enclosure | If a threat model relies on a locked enclosure, moving the sensor to an open mount changes its physical access assumptions. |

### L03 · Hardware roots of trust

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-03.1 | Trust at the reset vector | When reset enters immutable boot ROM, field firmware updates cannot replace the first instructions the processor executes. |
| HWSEC-03.2 | One-time-programmable state | Once programmed, a fuse bit retains its value even if the sensor’s firmware is replaced. |
| HWSEC-03.3 | The boot trust anchor | A boot trust anchor gives the verifier an independently trusted reference for deciding which signing key to accept. |
| HWSEC-03.4 | Matching a key to its fuse | Boot ROM can authenticate a candidate public key by matching its hash to the digest provisioned in fuses. |

### L04 · Cryptographic building blocks

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-04.1 | Hashing firmware bytes | Comparing a firmware image’s cryptographic hash with a trusted digest checks whether the image has the expected contents. |
| HWSEC-04.2 | Who can compute a MAC? | Any holder of the shared MAC key can generate a valid tag for a sensor message. |
| HWSEC-04.3 | Verifying a digital signature | A public key lets the sensor verify a firmware signature while the publisher retains the private signing key. |
| HWSEC-04.4 | An image and its accompanying digest | A digest delivered with an image over the same unauthenticated channel gives the sensor no independent evidence of origin. |

### L05 · Key management

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-05.1 | Provisioning a device key | A provisioning ceremony binds a particular device to its intended key before the device leaves manufacturing. |
| HWSEC-05.2 | Separating keys by purpose | A telemetry key cannot authorize firmware updates when the bootloader trusts a separate signing key. |
| HWSEC-05.3 | Revoking signing authority | A verifier enforces revocation by rejecting signatures from a key its current policy no longer authorizes. |
| HWSEC-05.4 | An offline sensor misses a revocation | A disconnected sensor that relies on a cached revocation list can continue accepting a key revoked since its last synchronization. |

### L06 · Authenticated boot

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-06.1 | What the manifest authenticates | A signed manifest can bind an image digest to the board model authorized to run it. |
| HWSEC-06.2 | Which bytes are covered? | The authenticated digest must cover every image byte the bootloader will treat as executable code. |
| HWSEC-06.3 | Verification before control transfer | The bootloader transfers control only after authenticating the image that will execute. |
| HWSEC-06.4 | An unsigned Zephyr image | With signed images required, MCUboot must reject an unsigned Zephyr image even when its header and layout are valid. |

### L07 · Firmware updates

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-07.1 | The rollback floor | A protected monotonic counter lets the bootloader reject correctly signed images whose security version falls below the accepted minimum. |
| HWSEC-07.2 | Staging in the inactive slot | An A/B updater writes the candidate to the inactive slot so the running image survives an interrupted download. |
| HWSEC-07.3 | Confirming a trial image | An MCUboot test swap becomes permanent when the trial image is confirmed. |
| HWSEC-07.4 | Power loss between writes | Interrupting each persistent write in the Python A/B model tests whether recovery always selects a verified image. |

### L08 · Identity and attestation

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-08.1 | Binding identity to a key | A device certificate binds a device identity to a public key under the issuer’s signature. |
| HWSEC-08.2 | A fresh challenge | Including the verifier’s fresh, unpredictable nonce in signed evidence ties the response to the current challenge. |
| HWSEC-08.3 | What a measurement describes | A firmware measurement identifies the bytes covered by the measurement at the time they were measured. |
| HWSEC-08.4 | Appraising the sensor’s firmware | Comparing an authenticated firmware measurement with approved reference values lets the verifier judge whether the measured image meets its policy. |

### L09 · Privilege separation

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-09.1 | Instructions that require privilege | The processor restricts instructions that change protection settings to privileged execution. |
| HWSEC-09.2 | A service with narrow authority | A privileged service can expose a sampling operation while keeping the peripheral registers under its own control. |
| HWSEC-09.3 | Permissions for the sampling thread | Least privilege gives the sampling thread only the permissions its assigned work requires. |
| HWSEC-09.4 | Checking the caller’s device handle | A Zephyr system call must check that the calling user thread has permission to use the requested kernel object. |

### L10 · Memory protection

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-10.1 | MPU regions and permissions | An MPU region assigns access permissions to an address range that the processor can enforce on a user thread. |
| HWSEC-10.2 | Keeping data nonexecutable | An execute-never permission prevents the processor from fetching instructions from the sensor’s sample buffer. |
| HWSEC-10.3 | Where DMA permissions apply | A CPU-local MPU cannot restrict DMA transfers because the DMA controller issues its own bus transactions. |
| HWSEC-10.4 | One buffer across two domains | A Zephyr ztest can check that a user thread faults when reading a buffer mapped exclusively into another memory domain. |

### L11 · Trusted execution

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-11.1 | Secure and nonsecure memory | Security attribution determines which memory ranges nonsecure code can access. |
| HWSEC-11.2 | Entry through a call gateway | A secure gateway gives nonsecure code a designated entry point into a secure service. |
| HWSEC-11.3 | Validating a shared buffer | Before reading a nonsecure request, the secure service must check that the caller can read the entire supplied range. |
| HWSEC-11.4 | When a shared request changes | Validating and using the same private copy prevents later changes to shared request fields from invalidating the service’s checks. |

### L12 · Device interfaces

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-12.1 | Debug policy in the field | The sensor’s debug policy specifies which operations a technician may perform in the deployed lifecycle state. |
| HWSEC-12.2 | Manufacturing mode privileges | The sensor can restrict factory provisioning commands to its manufacturing state. |
| HWSEC-12.3 | Authorizing a lifecycle transition | A lifecycle controller permits a state change only when the transition’s authorization conditions hold. |
| HWSEC-12.4 | Debug policy after reset | A reset test checks whether the sensor enforces its deployed debug restrictions from the start of the next boot. |

### L13 · Side-channel models

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-13.1 | Timing as an observation | The time a sensor takes to answer a request can reveal which secret-dependent branch it took. |
| HWSEC-13.2 | Switching activity and power | Changes in switching activity can make instantaneous power consumption depend on the data a circuit processes. |
| HWSEC-13.3 | Public and secret inputs | A leakage model identifies which inputs the observer already knows and which values must remain secret. |
| HWSEC-13.4 | Timing packets of different lengths | A timing difference explained by public packet length alone gives no evidence that processing time depends on the sensor’s key. |

### L14 · Measuring leakage

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-14.1 | Fixed and random trace groups | A fixed-versus-random test groups traces by whether the measured operation received a fixed input or a randomly chosen one. |
| HWSEC-14.2 | Reading Welch’s t-statistic | At each sample, Welch’s t-statistic expresses the difference between group means in units of its estimated standard error. |
| HWSEC-14.3 | Trace count and measurement uncertainty | At fixed population variances, quadrupling the independent trace count in each group halves the standard error of the mean difference. |
| HWSEC-14.4 | Repeating a synthetic trace measurement | Repeating the fixed-versus-random comparison with independent synthetic noise tests whether a peak recurs at the same sample. |

### L15 · Leakage countermeasures

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-15.1 | Keeping branches independent of secrets | Constant-time control flow requires branch decisions, including loop exits, to be independent of secret data. |
| HWSEC-15.2 | Memory addresses can affect timing | Even with a fixed instruction sequence, secret-dependent memory addresses can change execution time on a cached processor. |
| HWSEC-15.3 | The assumption behind masking | In two-share Boolean masking, a fresh uniform mask drawn independently of the secret makes either share alone statistically independent of it. |
| HWSEC-15.4 | What a quiet trace test shows | A first-order Welch test can miss leakage that appears only in combinations of samples. |

### L16 · Fault models and defenses

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-16.1 | Transient faults and lasting effects | A transient disturbance can leave an incorrect value in a register after the disturbance ends. |
| HWSEC-16.2 | Checking redundant state | Comparing independently maintained copies of a boot state can detect corruption that makes the copies disagree. |
| HWSEC-16.3 | Choosing a fail-safe transition | A boot controller can route inconsistent state to recovery before an image receives control. |
| HWSEC-16.4 | When both copies agree | A fault that changes both copies to the same incorrect value escapes a simple equality check. |

### L17 · Randomness in devices

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-17.1 | Locating the entropy source | Oscillator jitter supplies entropy when unpredictable variation in edge timing changes which bit the sampler reads. |
| HWSEC-17.2 | What conditioning can concentrate | A deterministic conditioner can concentrate the available entropy into fewer output bits. |
| HWSEC-17.3 | Health checks before first use | Startup health checks examine raw noise samples for evidence of source failure before the sensor uses the entropy source. |
| HWSEC-17.4 | A source stuck at startup | A repetition count test signals failure when a run of identical raw samples reaches its configured cutoff. |

### L18 · Supply-chain assurance

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-18.1 | Tracing a component’s provenance | A component lot identifier links a sensor board to the manufacturing and custody records for that lot. |
| HWSEC-18.2 | Reproducing a firmware build | Given the same sources, toolchain, and build instructions, an independent builder can reproduce the firmware byte for byte in the specified environment. |
| HWSEC-18.3 | Signing the release record | A signed release record binds the publisher’s approval to a specific firmware digest. |
| HWSEC-18.4 | A timestamp changes the digest | Embedding the current build time can give two builds of the same sensor firmware different digests. |

### L19 · Recovery and retirement

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-19.1 | Rotating a device key | The verifier must recognize the replacement device key before the sensor relies on it for authentication. |
| HWSEC-19.2 | Who authorizes recovery? | An independently provisioned recovery key lets the sensor authenticate recovery images after its ordinary update key is revoked. |
| HWSEC-19.3 | Erasing stored credentials | Decommissioning must cover every persistent copy of the sensor’s private key, including copies made during servicing. |
| HWSEC-19.4 | Closing the retired identity | Removing a retired sensor’s identity from the gateway’s allowlist ends its authorization there even if a credential copy survives. |

### L20 · Assurance case

| Video | Title | The one idea |
| --- | --- | --- |
| HWSEC-20.1 | Matching evidence to a claim | The sensor’s linker map supports a claim about key placement by identifying the memory region assigned to key storage. |
| HWSEC-20.2 | Defining a negative acceptance test | A negative boot test passes only if the sensor refuses to execute the deliberately unsigned test image. |
| HWSEC-20.3 | Recording residual risk | The assurance case records the physical access risks that remain after the deployed debug policy takes effect. |
| HWSEC-20.4 | Limits of the A/B recovery model | An A/B model that treats flash writes as atomic leaves recovery from a partially programmed flash word untested. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Map the trust boundaries of a Zephyr sensor application and inspect its linker map with GNU binutils. Document which regions can contain keys or executable code.
- Use MCUboot and Zephyr on a supported emulated board to check signed image acceptance, rejection of an unsigned image, and recovery after an unconfirmed update.
- Configure Zephyr user mode on an MPU-capable target. Write ztest cases that exercise the documented permissions of two memory domains.
- Use NumPy and SciPy to compare two labeled sets of synthetic power traces. Report the t-statistic, the effect of sample size, and the limits of the leakage claim.
- Model an A/B update state machine in Python. Interrupt each persistent write in turn and assert that recovery selects a verified image.

## Readings

- Swarup Bhunia and Mark Tehranipoor. *Hardware Security: A Hands-on Learning Approach*, 1st edition.
- Ross Anderson. *Security Engineering: A Guide to Building Dependable Distributed Systems*, 3rd edition. [Free chapters](https://www.cl.cam.ac.uk/archive/rja14/book.html).

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
