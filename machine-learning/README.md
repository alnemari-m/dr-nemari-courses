# Machine Learning

For students with a mathematical foundation and some Python experience, this course studies how to fit a predictor and estimate its error on new observations. You will build regression, classification, and clustering models, compare them with honest baselines, and explain which conclusions the evaluation supports.

20 lectures × 90 minutes · 30 hours · English · Track: Machine learning and AI

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Mathematics for Machine Learning](../mathematics-for-machine-learning/) supplies matrix operations, probability, gradients, and optimization. Be able to load tabular data and write functions in Python.

## Learning outcomes

- Define a prediction target and choose a split that reflects deployment.
- Derive and fit linear and logistic regression models.
- Select a regularization strength without using the final test labels.
- Compare classifiers using calibrated probabilities and decision costs.
- Interpret clustering or dimensionality reduction against explicit assumptions.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Formulating a learning problem | Observation units · Features and targets · Empirical risk |
| 2 | Evaluation design | Train/validation/test roles · Grouped and temporal splits · Leakage through preprocessing |
| 3 | Linear regression | Least squares · Residual diagnostics · Prediction intervals under model assumptions |
| 4 | Regularization | Ridge and lasso penalties · Feature scaling · Coefficient paths |
| 5 | Fitting by optimization | Batch gradients · Stochastic updates · Convergence criteria |
| 6 | Logistic classification | Log odds · Cross-entropy loss · Decision thresholds |
| 7 | Generative classifiers | Class priors · Gaussian discriminants · Naive Bayes independence assumptions |
| 8 | Nearest neighbors | Distance scaling · Choice of k · High-dimensional concentration |
| 9 | Decision trees | Impurity reduction · Recursive splitting · Cost-complexity pruning |
| 10 | Ensemble methods | Bootstrap aggregation · Random feature subsets · Gradient boosting |
| 11 | Margin methods | Maximum-margin separator · Slack variables · Kernel functions |
| 12 | Generalization | Bias–variance decomposition · Learning curves · Effective model capacity |
| 13 | Model selection | Cross-validation · Nested evaluation · Hyperparameter search budgets |
| 14 | Classification evaluation | Precision–recall curves · Probability calibration · Cost-sensitive decisions |
| 15 | Principal components | Covariance eigenvectors · Whitening · Reconstruction error |
| 16 | Clustering | K-means objective · Initialization sensitivity · Silhouette analysis |
| 17 | Mixture models | Latent assignments · Expectation–maximization · Local optima |
| 18 | Missing and categorical data | Imputation assumptions · One-hot encoding · Unknown categories |
| 19 | Interpreting a fitted model | Permutation importance · Correlated features · Subgroup errors |
| 20 | Comparative study | Frozen test protocol · Paired bootstrap intervals · Deployment assumptions |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Derive ridge coefficients and implement the solver in NumPy. Compare fitted values with scikit-learn across collinear and well-conditioned designs.
- Build a scikit-learn preprocessing and classification pipeline. Compare random and grouped splits and trace one source of optimistic error.
- Compare a forest, boosted trees, and logistic regression with nested cross-validation. Choose a threshold from validation costs and report held-out calibration.
- Fit k-means and a Gaussian mixture to synthetic data with unequal covariance. Plot assignments and measure their stability under different initializations.

## Readings

- Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani, and Jonathan Taylor. *An Introduction to Statistical Learning: with Applications in Python*, 1st edition. [Free online](https://www.statlearning.com/).
- Christopher M. Bishop. *Pattern Recognition and Machine Learning*, 1st edition. [Free online](https://www.microsoft.com/en-us/research/publication/pattern-recognition-machine-learning/).

---

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
