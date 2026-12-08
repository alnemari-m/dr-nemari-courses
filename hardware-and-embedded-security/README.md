# Hardware and Embedded Security

For firmware and hardware engineers, this course examines how a device establishes trust at reset, limits access while running, and recovers after an interrupted update. You will analyze physical and software threats to a field sensor, configure isolation and signed updates, and assemble test evidence for the device’s security claims.

20 lectures × 90 minutes · 30 hours · English · Track: Embedded systems and edge

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Embedded Systems Programming](../embedded-systems-programming/) supplies startup code, memory maps, interrupts, and embedded debugging.

## Learning outcomes

- Identify assets and trust boundaries across a device’s life cycle.
- Specify which code and keys must be trusted at each boot stage.
- Design a signed update policy with rollback protection and recovery.
- Evaluate isolation between privileged services and an unprivileged application.
- Interpret leakage measurements and fault coverage when assessing countermeasures.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | A field sensor’s trust boundaries | Physical custody · Device identity · Data and control flows |
| 2 | Threat models | Remote and physical access · Adversary capabilities · Assurance assumptions |
| 3 | Hardware roots of trust | Immutable boot ROM · One-time-programmable state · Trust anchors |
| 4 | Cryptographic building blocks | Hashes · Message authentication codes · Digital signatures |
| 5 | Key management | Provisioning ceremonies · Key separation · Revocation |
| 6 | Authenticated boot | Signed manifests · Image coverage · Verification before execution |
| 7 | Firmware updates | Version counters · A/B slots · Power-loss recovery |
| 8 | Identity and attestation | Device certificates · Freshness challenges · Measurement claims |
| 9 | Privilege separation | Privileged instructions · Service interfaces · Least privilege |
| 10 | Memory protection | MPU regions · Execute permissions · DMA access boundaries |
| 11 | Trusted execution | Secure and nonsecure attribution · Call gateways · Shared-memory validation |
| 12 | Device interfaces | Debug access policy · Manufacturing modes · Lifecycle state transitions |
| 13 | Side-channel models | Timing observations · Power-dependent switching · Public and secret inputs |
| 14 | Measuring leakage | Fixed and random populations · Welch’s t-statistic · Noise and repeatability |
| 15 | Leakage countermeasures | Constant-time control flow · Masking assumptions · Statistical test limitations |
| 16 | Fault models and defenses | Transient corruption · Redundant state checks · Fail-safe transitions |
| 17 | Randomness in devices | Entropy sources · Conditioning · Startup health checks |
| 18 | Supply-chain assurance | Component provenance · Reproducible builds · Signed release records |
| 19 | Recovery and retirement | Key rotation · Recovery authorization · Secure decommissioning |
| 20 | Assurance case | Claim-to-evidence mapping · Negative acceptance tests · Residual risks |

Videos are published on the channel as each lecture is released.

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

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
