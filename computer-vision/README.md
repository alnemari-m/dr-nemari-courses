# Computer Vision

For students with deep learning experience, this course combines geometric models of image formation with learned models for recognition. You will calibrate a camera, recover a geometric relationship from noisy correspondences, and evaluate a detection or segmentation model on both accuracy and inference cost.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Machine learning and AI · Course code: CV

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Deep Learning](../deep-learning/) supplies convolution, attention, and neural-network training. Its linear algebra background is used in the camera geometry exercises.

## Learning outcomes

- Predict how camera intrinsics and pose affect image coordinates.
- Estimate a homography and reject inconsistent point correspondences.
- Train a classifier with image transformations appropriate to its labels.
- Evaluate detection and segmentation with task-specific metrics.
- Measure the effect of resolution and quantization on edge inference.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read CV-LL.V (lecture, video).

### L01 · Image formation

| Video | Title | The one idea |
| --- | --- | --- |
| CV-01.1 | Project a point through a pinhole | Dividing a point’s lateral camera coordinates by its depth gives its normalized image coordinates. |
| CV-01.2 | Express a point in camera coordinates | Camera extrinsics rotate and translate world coordinates into the camera frame before projection. |
| CV-01.3 | Map normalized coordinates to pixels | The intrinsic matrix maps normalized image coordinates to pixels using focal lengths in pixels, the principal point, and any axis skew. |
| CV-01.4 | Sample a checkerboard edge | A sensor pixel integrates light across its area, so a pixel straddling a black–white edge can record gray. |

### L02 · Radiometry and color

| Video | Title | The one idea |
| --- | --- | --- |
| CV-02.1 | Predict the effect of exposure time | For a steady scene, doubling exposure time doubles the expected photoelectron count in an unsaturated pixel. |
| CV-02.2 | Read a gamma encoding curve | Gamma encoding allocates more code values to a given intensity interval in shadows than in highlights. |
| CV-02.3 | Convert linear RGB to luminance | Relative luminance in linear sRGB is a weighted sum of the channels, with green carrying the largest weight. |
| CV-02.4 | Average black and white in sRGB | Averaging black and white in linear light gives relative luminance 0.5, which sRGB encodes near 0.735. |

### L03 · Filtering and scale

| Video | Title | The one idea |
| --- | --- | --- |
| CV-03.1 | Choose a Gaussian smoothing scale | Increasing the Gaussian standard deviation averages intensities over a wider neighborhood and attenuates finer detail. |
| CV-03.2 | Separate a Gaussian filter | Successive horizontal and vertical Gaussian convolutions apply the same filter as convolution with their two-dimensional product kernel. |
| CV-03.3 | Build a Gaussian pyramid | Each coarser pyramid level samples a low-pass filtered version of the preceding level on a coarser grid. |
| CV-03.4 | Downsample a one-pixel checkerboard | Keeping every second row and column of a one-pixel checkerboard without prefiltering samples only one color. |

### L04 · Edges and corners

| Video | Title | The one idea |
| --- | --- | --- |
| CV-04.1 | Estimate the image gradient | Horizontal and vertical intensity differences estimate a gradient pointing in the direction of steepest intensity increase. |
| CV-04.2 | Thin an edge response | Nonmaximum suppression thins an edge by retaining gradient magnitudes that are locally maximal along the gradient direction. |
| CV-04.3 | Detect corners with the structure tensor | Two large structure tensor eigenvalues indicate a patch whose intensities change under small shifts in every direction. |
| CV-04.4 | Test a straight checkerboard edge | Shifting a patch along a straight checkerboard edge barely changes its intensities, leaving one structure tensor eigenvalue small. |

### L05 · Local correspondence

| Video | Title | The one idea |
| --- | --- | --- |
| CV-05.1 | Describe a patch relative to its mean | Subtracting a patch’s mean from each pixel makes its descriptor invariant to a uniform additive brightness offset. |
| CV-05.2 | Find the nearest descriptor | Nearest-neighbor matching proposes the point in the other image whose descriptor has the smallest distance to the query descriptor. |
| CV-05.3 | Test a match against its runner-up | The ratio test accepts a match when the nearest descriptor distance is sufficiently small relative to the second-nearest distance. |
| CV-05.4 | Match a repeating checkerboard pattern | Similar patches at different checkerboard corners can give nearly equal nonzero match distances, pushing the ratio toward one. |

### L06 · Image alignment

| Video | Title | The one idea |
| --- | --- | --- |
| CV-06.1 | Recover pixels from homogeneous coordinates | Dividing the first two homogeneous coordinates by the nonzero third coordinate recovers the pixel location. |
| CV-06.2 | Estimate a homography from four matches | Four point pairs determine a homography up to scale when no three points in either image are collinear. |
| CV-06.3 | Count RANSAC inliers | RANSAC scores a candidate panorama homography by counting matches whose reprojection errors fall below a chosen threshold. |
| CV-06.4 | Inspect parallax in a panorama | When the camera translates, a homography fitted to a wall can misalign foreground objects because their image motion depends on depth. |

### L07 · Camera calibration

| Video | Title | The one idea |
| --- | --- | --- |
| CV-07.1 | Tilt a planar calibration target | Viewing a checkerboard at different tilts gives independent constraints on camera intrinsics through the plane-to-image homographies. |
| CV-07.2 | Model radial lens distortion | Radial distortion scales a point’s displacement from the distortion center by a factor that depends on its radius. |
| CV-07.3 | Measure checkerboard reprojection error | A corner’s reprojection error is the pixel distance between its observed position and the position predicted by the calibrated camera. |
| CV-07.4 | Plot residuals on held-out views | A radial pattern in held-out checkerboard residuals can reveal lens distortion that the calibration model missed. |

### L08 · Two-view geometry

| Video | Title | The one idea |
| --- | --- | --- |
| CV-08.1 | Trace an epipolar line | A viewing ray from the first camera generally projects to a line of possible matches in the second image. |
| CV-08.2 | Apply the fundamental matrix | Multiplying a homogeneous point from the first image by the fundamental matrix gives its epipolar line in the second image. |
| CV-08.3 | Triangulate a matched point | Triangulation estimates a point’s 3D position from corresponding image points and the two camera projection matrices. |
| CV-08.4 | Inspect nearly parallel viewing rays | When viewing rays meet at a small angle, a small pixel error can produce a large depth error. |

### L09 · Stereo depth

| Video | Title | The one idea |
| --- | --- | --- |
| CV-09.1 | Rectify a stereo pair | Horizontal stereo rectification warps both images so corresponding epipolar lines lie on the same row. |
| CV-09.2 | Search a row for disparity | A block matcher estimates disparity by finding the horizontal shift with the lowest patch matching cost. |
| CV-09.3 | Convert disparity to depth | In rectified stereo with aligned principal points, depth equals focal length in pixels times baseline divided by disparity. |
| CV-09.4 | Flag occluded stereo pixels | A failed left–right disparity consistency check flags unreliable depth where an occluded point has no counterpart. |

### L10 · Optical flow

| Video | Title | The one idea |
| --- | --- | --- |
| CV-10.1 | Follow intensity across frames | Brightness constancy assumes a moving scene point retains its image intensity between frames. |
| CV-10.2 | Measure motion through an aperture | Along a straight edge, brightness constancy constrains only the flow component perpendicular to the edge. |
| CV-10.3 | Refine flow across pyramid levels | Coarse-to-fine estimation warps a finer image using upscaled flow so the next estimate only needs to correct the residual displacement. |
| CV-10.4 | Track a sixteen-pixel translation | At quarter resolution, a sixteen-pixel translation spans four pixels, putting it within a four-pixel search radius. |

### L11 · Visual recognition

| Video | Title | The one idea |
| --- | --- | --- |
| CV-11.1 | Partition images by scene | Keeping all frames of a scene in one partition prevents near-duplicate views from inflating test accuracy. |
| CV-11.2 | Fine-tune a pretrained backbone | Fine-tuning updates pretrained features using labeled examples from the target recognition task. |
| CV-11.3 | Identify label-preserving transformations | Reusing a class label after augmentation assumes the transformation preserves the property that defines the class. |
| CV-11.4 | Flip a directional arrow | Horizontally flipping a left-turn arrow changes its direction, so retaining its original class gives an incorrect training label. |

### L12 · Convolutional backbones

| Video | Title | The one idea |
| --- | --- | --- |
| CV-12.1 | Trace a receptive field | A feature’s receptive field covers the input pixels that can influence it through the preceding layers. |
| CV-12.2 | Follow a residual block | Within a residual stage, each block adds its learned transformation to a shortcut with matching dimensions. |
| CV-12.3 | Combine features in a pyramid | A feature pyramid combines upsampled deep features with finer backbone features to supply semantic information at multiple scales. |
| CV-12.4 | Measure an object in feature cells | A sixteen-pixel object spans about four cells at stride four but only one cell at stride sixteen. |

### L13 · Vision transformers

| Video | Title | The one idea |
| --- | --- | --- |
| CV-13.1 | Embed an image patch | A shared linear projection maps each flattened image patch to a token vector. |
| CV-13.2 | Give patch tokens a position | Adding a position embedding lets a transformer distinguish identical patches at different grid locations. |
| CV-13.3 | Count attention scores | A global self-attention head computes one score for each ordered token pair, so the score count grows quadratically with token count. |
| CV-13.4 | Double the image dimensions | With patch size fixed, doubling image width and height produces four times as many patches and sixteen times as many patch-to-patch scores. |

### L14 · Object detection

| Video | Title | The one idea |
| --- | --- | --- |
| CV-14.1 | Parameterize a bounding box | A center position, width, and height specify an axis-aligned bounding box in a chosen coordinate system. |
| CV-14.2 | Assign training targets to anchors | An overlap-based assignment rule selects which anchors learn to predict each ground-truth box. |
| CV-14.3 | Suppress duplicate detections | Classwise nonmaximum suppression keeps the highest-scoring remaining box and discards same-class neighbors whose overlap with it exceeds a threshold. |
| CV-14.4 | Inspect two overlapping pedestrians | Boxes around two different pedestrians can overlap enough for nonmaximum suppression to discard a correct detection. |

### L15 · Detection evaluation

| Video | Title | The one idea |
| --- | --- | --- |
| CV-15.1 | Compute box intersection over union | Box IoU divides the area where two boxes overlap by the area of their union. |
| CV-15.2 | Match detections in score order | In descending score order, a detection earns a true positive by matching an unmatched same-class object at or above the IoU threshold. |
| CV-15.3 | Read average precision from a curve | At a fixed IoU threshold, 101-point average precision averages interpolated precision at 101 equally spaced recall levels from zero to one. |
| CV-15.4 | Score a duplicate detection | With one labeled object and two detections of it, counting both detections gives precision of one-half and recall of one. |

### L16 · Semantic segmentation

| Video | Title | The one idea |
| --- | --- | --- |
| CV-16.1 | Decode features into pixel predictions | A segmentation decoder maps spatially coarse encoder features to a dense grid of class scores. |
| CV-16.2 | Upsample a class score map | Bilinear upsampling estimates each class score from nearby coarse scores using weights determined by position. |
| CV-16.3 | Penalize pixelwise classification errors | Pixelwise cross-entropy penalizes low predicted probability for the ground-truth class at each labeled pixel. |
| CV-16.4 | Resize a training mask | Nearest-neighbor resizing copies existing class IDs, preserving valid categorical targets when resizing a mask for training. |

### L17 · Segmentation evaluation

| Video | Title | The one idea |
| --- | --- | --- |
| CV-17.1 | Compute IoU for one class | Class IoU divides the count of pixels labeled and predicted as that class by the count in either set. |
| CV-17.2 | Average IoU across classes | Mean IoU gives each evaluated class equal weight regardless of its pixel count. |
| CV-17.3 | Score an all-background mask | If background covers 99% of labeled pixels, an all-background prediction achieves 99% pixel accuracy while missing every foreground pixel. |
| CV-17.4 | Locate boundary errors after resizing | Overlaying predicted contours from two input resolutions on the original annotation shows where resizing changes boundary alignment. |

### L18 · Video tracking

| Video | Title | The one idea |
| --- | --- | --- |
| CV-18.1 | Predict a track’s next position | A constant-velocity tracker predicts the next center by adding velocity times the frame interval to the current center. |
| CV-18.2 | Associate detections with tracks | Data association pairs detections with predicted tracks using a cost such as the distance between their box centers. |
| CV-18.3 | Identify a track identity switch | An identity switch occurs when a ground-truth object previously matched to one track receives a different track ID. |
| CV-18.4 | Resolve a crossing with appearance | When two pedestrians cross, a difference in shirt color can distinguish assignments with nearly identical motion costs. |

### L19 · Edge vision

| Video | Title | The one idea |
| --- | --- | --- |
| CV-19.1 | Resize for a fixed detector input | Uniform scaling followed by padding fits a frame into a fixed input shape while preserving object proportions. |
| CV-19.2 | Compute a convolution with integers | Quantized convolution accumulates products of zero-point-adjusted activation and weight codes in a wider integer before rescaling the result. |
| CV-19.3 | Time detector preprocessing | Timing from decoded frame to input tensor isolates the preprocessing cost excluded from an inference-only measurement. |
| CV-19.4 | Measure quantization speedup on CPU | Dividing floating-point by quantized full-pipeline latency gives the speedup for identical frames on the same CPU using ONNX Runtime. |

### L20 · Model assessment

| Video | Title | The one idea |
| --- | --- | --- |
| CV-20.1 | Measure performance under domain shift | Evaluating a fixed detector on labeled deployment images shows how its performance changes from the original test domain. |
| CV-20.2 | Evaluate small-object detection | Average precision for small objects can reveal losses from input resizing that aggregate average precision conceals. |
| CV-20.3 | Plot accuracy against latency | Each tested detector configuration contributes a point pairing its average precision with its measured full-pipeline latency. |
| CV-20.4 | Choose a detector under a deadline | Among tested configurations meeting the latency budget on the target CPU, select the one with the highest small-object average precision. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Calibrate a camera with OpenCV and checkerboard views. Plot reprojection residuals by image position and evaluate on held-out views.
- Build a panorama alignment with OpenCV feature matching and RANSAC. Inspect residuals on a planar scene and on a scene with parallax.
- Fine-tune a compact segmentation model in PyTorch. Compare classwise IoU and boundary errors before and after a resolution change.
- Export a detector to ONNX Runtime. Compare floating-point and quantized inference on the same CPU and report average precision for small objects as well as full-pipeline latency.

## Readings

- Richard Szeliski. *Computer Vision: Algorithms and Applications*, 2nd edition. [Free electronic edition](https://szeliski.org/Book/).
- Ian Goodfellow, Yoshua Bengio, and Aaron Courville. *Deep Learning*, 1st edition. [Free online](https://www.deeplearningbook.org/).

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
