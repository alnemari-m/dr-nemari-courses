# Computer Vision

For students with deep learning experience, this course combines geometric models of image formation with learned models for recognition. You will calibrate a camera, recover a geometric relationship from noisy correspondences, and evaluate a detection or segmentation model on both accuracy and inference cost.

20 lectures × 90 minutes · 30 hours · English · Track: Machine learning and AI

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Deep Learning](../deep-learning/) supplies convolution, attention, and neural-network training. Its linear algebra background is used in the camera geometry exercises.

## Learning outcomes

- Predict how camera intrinsics and pose affect image coordinates.
- Estimate a homography and reject inconsistent point correspondences.
- Train a classifier with image transformations appropriate to its labels.
- Evaluate detection and segmentation with task-specific metrics.
- Measure the effect of resolution and quantization on edge inference.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Image formation | Pinhole projection · Intrinsics and extrinsics · Sensor sampling |
| 2 | Radiometry and color | Exposure · Gamma encoding · Color space conversion |
| 3 | Filtering and scale | Gaussian smoothing · Separable filters · Image pyramids |
| 4 | Edges and corners | Spatial derivatives · Nonmaximum suppression · Structure tensor |
| 5 | Local correspondence | Patch descriptors · Nearest-neighbor matching · Ratio test |
| 6 | Image alignment | Homogeneous coordinates · Homography estimation · RANSAC inliers |
| 7 | Camera calibration | Planar calibration targets · Lens distortion · Reprojection error |
| 8 | Two-view geometry | Epipolar lines · Fundamental matrix · Triangulation |
| 9 | Stereo depth | Rectification · Disparity search · Occlusion handling |
| 10 | Optical flow | Brightness constancy · Aperture problem · Coarse-to-fine estimation |
| 11 | Visual recognition | Dataset partitions · Transfer learning · Augmentation invariances |
| 12 | Convolutional backbones | Receptive fields · Residual stages · Feature pyramids |
| 13 | Vision transformers | Patch embeddings · Positional information · Attention cost with resolution |
| 14 | Object detection | Box parameterization · Anchor assignment · Nonmaximum suppression |
| 15 | Detection evaluation | Intersection over union · Precision–recall matching · Average precision |
| 16 | Semantic segmentation | Encoder–decoder structure · Upsampling · Pixelwise loss |
| 17 | Segmentation evaluation | Mean intersection over union · Boundary errors · Class imbalance |
| 18 | Video tracking | Motion prediction · Data association · Identity switches |
| 19 | Edge vision | Input resizing · Integer inference · Preprocessing latency |
| 20 | Model assessment | Domain shift · Small-object performance · Accuracy and latency curves |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Calibrate a camera with OpenCV and checkerboard views. Plot reprojection residuals by image position and evaluate on held-out views.
- Build a panorama alignment with OpenCV feature matching and RANSAC. Inspect residuals on a planar scene and on a scene with parallax.
- Fine-tune a compact segmentation model in PyTorch. Compare classwise IoU and boundary errors before and after a resolution change.
- Export a detector to ONNX Runtime. Compare floating-point and quantized inference on the same CPU and report average precision for small objects as well as full-pipeline latency.

## Readings

- Richard Szeliski. *Computer Vision: Algorithms and Applications*, 2nd edition. [Free electronic edition](https://szeliski.org/Book/).
- Ian Goodfellow, Yoshua Bengio, and Aaron Courville. *Deep Learning*, 1st edition. [Free online](https://www.deeplearningbook.org/).

---

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
