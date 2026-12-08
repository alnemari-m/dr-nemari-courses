# Machine Learning

For students with a mathematical foundation and some Python experience, this course studies how to fit a predictor and estimate its error on new observations. You will build regression, classification, and clustering models, compare them with honest baselines, and explain which conclusions the evaluation supports.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Machine learning and AI · Course code: ML

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Mathematics for Machine Learning](../mathematics-for-machine-learning/) supplies matrix operations, probability, gradients, and optimization. Be able to load tabular data and write functions in Python.

## Learning outcomes

- Define a prediction target and choose a split that reflects deployment.
- Derive and fit linear and logistic regression models.
- Select a regularization strength without using the final test labels.
- Compare classifiers using calibrated probabilities and decision costs.
- Interpret clustering or dimensionality reduction against explicit assumptions.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read ML-LL.V (lecture, video).

### L01 · Formulating a learning problem

| Video | Title | The one idea |
| --- | --- | --- |
| ML-01.1 | One observation per sale | When the target is a sale price, each row represents a sale, so one house can appear several times. |
| ML-01.2 | Which facts are available before sale? | A house-price predictor can use the asking price if it is known when the prediction is made. |
| ML-01.3 | Empirical risk as average loss | Empirical risk is the average loss a predictor incurs on a specified sample. |
| ML-01.4 | Train and test on different sales | Testing a house-price model on sales excluded from training estimates its error on new sales from the same population. (ready: a011) |

### L02 · Evaluation design

| Video | Title | The one idea |
| --- | --- | --- |
| ML-02.1 | Give each split a job | Training data fit the model, validation data guide choices, and test data evaluate the chosen procedure. |
| ML-02.2 | Keep repeated houses together | To estimate error on unseen houses, assign all sales of each house to the same split. |
| ML-02.3 | Predict later sales from earlier ones | A temporal split mimics forecasting by placing evaluation sales after the sales used for training. |
| ML-02.4 | How preprocessing leaks information | Fitting an imputer before splitting lets held-out observations influence the values used to train the predictor. |

### L03 · Linear regression

| Video | Title | The one idea |
| --- | --- | --- |
| ML-03.1 | Fit taxi fares from scratch | Least squares chooses the base fare and per-mile rate that minimize the sum of squared fare residuals. (ready: a012) |
| ML-03.2 | Read a residual plot | A curved pattern in mean residuals across trip distances suggests the fitted line misses structure in the fare. |
| ML-03.3 | Predict one new fare | Under Gaussian regression assumptions, a new fare’s prediction interval accounts for trip-to-trip variation and uncertainty in the fitted mean. |
| ML-03.4 | Measure prediction interval coverage | The fraction of held-out fares inside their prediction intervals estimates coverage for trips like those tested. |

### L04 · Regularization

| Video | Title | The one idea |
| --- | --- | --- |
| ML-04.1 | Shrink noisy house-price coefficients | Ridge (L2) and lasso (L1) shrink noisy house-price coefficients, with lasso able to set individual coefficients exactly to zero. (ready: a017) |
| ML-04.2 | Why units change the penalty | Rescaling floor area changes the coefficient needed for the same prediction, so its penalty depends on the units. |
| ML-04.3 | Trace a coefficient path | A coefficient path plots each fitted coefficient against penalty strength while holding the training data fixed. |
| ML-04.4 | Ridge with duplicate features | With a positive ridge penalty, identical standardized predictors receive equal coefficients because sharing their weight minimizes the squared penalty. |

### L05 · Fitting by optimization

| Video | Title | The one idea |
| --- | --- | --- |
| ML-05.1 | Compute a batch gradient | The gradient of mean training loss is the average of the individual observations’ loss gradients. |
| ML-05.2 | One gradient step on taxi fares | Gradient descent updates the fare coefficients by subtracting the loss gradient multiplied by the learning rate. (ready: a013) |
| ML-05.3 | Learn from one trip | The loss gradient for one uniformly sampled trip is an unbiased estimate of the mean training loss gradient. |
| ML-05.4 | When small updates mislead | A tiny learning rate can make coefficient updates look negligible even when the gradient norm is large. |

### L06 · Logistic classification

| Video | Title | The one idea |
| --- | --- | --- |
| ML-06.1 | Predict passing from study hours | Logistic regression models the log odds of passing as a linear function of study hours. (ready: a014) |
| ML-06.2 | Score the observed outcome | Binary cross-entropy assigns a loss equal to the negative log probability the classifier gave the observed outcome. |
| ML-06.3 | Compare losses on the same predictions | On the same binary outcomes, MSE stays bounded while cross-entropy grows without bound as a wrong prediction approaches certainty. (ready: a015) |
| ML-06.4 | Move the pass threshold | A student with predicted pass probability 0.6 is classified as passing at a 0.5 cutoff and failing at 0.7. |

### L07 · Generative classifiers

| Video | Title | The one idea |
| --- | --- | --- |
| ML-07.1 | How priors tilt a prediction | Posterior odds equal prior odds multiplied by the likelihood ratio for the observed features. |
| ML-07.2 | When Gaussian boundaries are linear | Gaussian classes with a shared invertible covariance matrix have a linear decision boundary because their quadratic terms cancel. |
| ML-07.3 | What naive Bayes assumes | Naive Bayes multiplies feature likelihoods under the assumption that features are conditionally independent within each class. |
| ML-07.4 | Count the same evidence twice | Duplicating an informative feature makes naive Bayes apply its likelihood ratio twice. |

### L08 · Nearest neighbors

| Video | Title | The one idea |
| --- | --- | --- |
| ML-08.1 | Set the distance scale | Standardizing features makes a one-standard-deviation change in each feature contribute equally to squared Euclidean distance. |
| ML-08.2 | Choose the neighborhood size | Increasing the neighbor count averages responses over a wider neighborhood and smooths local fluctuations. |
| ML-08.3 | When distances look alike | As independent standardized noise coordinates accumulate, relative differences in Euclidean distance typically shrink. |
| ML-08.4 | Measure the cost of irrelevant features | Comparing held-out neighbor errors before and after adding random features measures how those features affect prediction on the same cases. |

### L09 · Decision trees

| Video | Title | The one idea |
| --- | --- | --- |
| ML-09.1 | Score a candidate split | A tree scores a split by subtracting the children’s sample-weighted average impurity from the parent’s impurity. |
| ML-09.2 | Read a path through a tree | Each split along a path adds a condition that an observation must satisfy to reach that leaf. |
| ML-09.3 | Put a price on leaves | Cost-complexity pruning chooses the subtree that minimizes training error plus a penalty per leaf. |
| ML-09.4 | When the first split gains nothing | In balanced XOR data, splitting on either binary feature alone leaves the class proportions unchanged in both children. |

### L10 · Ensemble methods

| Video | Title | The one idea |
| --- | --- | --- |
| ML-10.1 | Average bootstrap trees | Averaging trees fitted to bootstrap samples reduces the variance contributed by fluctuations they do not share. |
| ML-10.2 | Give each split fewer features | Sampling candidate features at each split can reduce correlation among trees dominated by the same strong predictor. |
| ML-10.3 | Fit the negative gradient | Each gradient boosting step fits a learner to the negative loss gradient with respect to the current predictions. |
| ML-10.4 | Score out-of-bag predictions | Each training case gets an out-of-bag prediction by aggregating only trees whose bootstrap samples omitted that case. |

### L11 · Margin methods

| Video | Title | The one idea |
| --- | --- | --- |
| ML-11.1 | Find the widest separating margin | For separable classes, the maximum-margin hyperplane maximizes the distance to the nearest training point. |
| ML-11.2 | Allow margin violations | A slack variable measures how far a training point falls short of the required functional margin. |
| ML-11.3 | Use a kernel as an inner product | A kernel evaluates an inner product in a feature space without requiring explicit feature coordinates. |
| ML-11.4 | Separate the diagonals of a square | At the four corners (±1, ±1), the product of the coordinates is positive on one diagonal and negative on the other. |

### L12 · Generalization

| Video | Title | The one idea |
| --- | --- | --- |
| ML-12.1 | Decompose squared prediction error | Expected squared test error at a fixed input equals squared bias plus prediction variance plus irreducible noise. |
| ML-12.2 | Capacity within a model family | Stronger ridge regularization limits how closely a linear fit can follow fluctuations in the training responses. |
| ML-12.3 | Read the learning curve | A falling validation error as training size grows suggests that additional observations from the same population may improve prediction. |
| ML-12.4 | Fit ten points with polynomials | On ten noisy points, a low-degree polynomial can miss curvature while a high-degree polynomial can follow individual noise fluctuations. (ready: a016) |

### L13 · Model selection

| Video | Title | The one idea |
| --- | --- | --- |
| ML-13.1 | Score a candidate across folds | Cross-validation scores each observation using a fit that excluded its fold, then aggregates the held-out losses. |
| ML-13.2 | Set a search budget | With a fixed number of fits, evaluating each setting on more folds leaves room to try fewer hyperparameter settings. |
| ML-13.3 | Evaluate tuning with nested cross-validation | Nested cross-validation evaluates the tuning procedure by scoring each selected model on an outer fold withheld throughout selection. |
| ML-13.4 | Why the winning score looks good | Choosing the smallest among noisy validation errors favors settings whose estimated errors happened to fluctuate downward. |

### L14 · Classification evaluation

| Video | Title | The one idea |
| --- | --- | --- |
| ML-14.1 | Why disease prevalence changes precision | At a fixed ROC point with some false positives, lower disease prevalence reduces precision while recall stays constant. (ready: a020) |
| ML-14.2 | Trace the precision–recall curve | Each threshold yields a precision–recall pair by changing which patients count as positive predictions. |
| ML-14.3 | Check probability calibration | If disease probabilities are calibrated, about one fifth of patients assigned a probability near 0.2 should have the disease. |
| ML-14.4 | Choose a threshold from costs | If only errors incur costs and a miss costs four times a false alarm, predict disease above 20% calibrated probability. |

### L15 · Principal components

| Video | Title | The one idea |
| --- | --- | --- |
| ML-15.1 | Find the first principal direction | The leading eigenvector of the sample covariance matrix gives the direction of greatest sample variance. |
| ML-15.2 | When units rotate a component | Converting one feature from meters to centimeters can change the leading direction of covariance-based PCA. |
| ML-15.3 | Whiten principal component scores | Dividing each positive-variance component score by its standard deviation gives uncorrelated scores with unit variance. |
| ML-15.4 | Measure reconstruction error | For centered data, the squared reconstruction error of one observation equals the sum of its squared scores along discarded components. |

### L16 · Clustering

| Video | Title | The one idea |
| --- | --- | --- |
| ML-16.1 | Group customers around centroids | K-means seeks to minimize the total squared distance from each customer profile to its assigned group’s centroid. (ready: a019) |
| ML-16.2 | Why starting centroids matter | Different starting centroids can lead the same k-means algorithm to partitions with different final objective values. |
| ML-16.3 | Read a silhouette score | A negative silhouette means a point is closer on average to a neighboring cluster than to its fellow cluster members. |
| ML-16.4 | Where centroid assignments break down | Nearest-centroid assignment gives straight boundaries, so two centroids cannot separate an inner customer cluster from a surrounding ring. |

### L17 · Mixture models

| Video | Title | The one idea |
| --- | --- | --- |
| ML-17.1 | Model customers as a mixture | A Gaussian mixture represents customer profiles with a weighted sum of Gaussian densities, one for each latent group. |
| ML-17.2 | Compute assignment probabilities | The expectation step computes each component’s posterior probability for an observation using the current mixture parameters. |
| ML-17.3 | Update a component mean | The maximization step updates each Gaussian mean by weighting observations by their posterior probabilities for that component. |
| ML-17.4 | Compare fits from different starts | Different initializations can take expectation–maximization to different local maxima of the same mixture likelihood. |

### L18 · Missing and categorical data

| Video | Title | The one idea |
| --- | --- | --- |
| ML-18.1 | Impute from comparable houses | Imputing floor areas from comparable houses assumes recorded areas represent missing areas among houses with the same observed features. |
| ML-18.2 | Keep track of missing values | A missingness indicator lets a price model distinguish an imputed floor area from an identical recorded value. |
| ML-18.3 | Encode neighborhoods without ordering them | One-hot encoding represents neighborhood membership with indicator columns without assigning neighborhoods a numerical rank. |
| ML-18.4 | An unseen neighborhood at prediction time | With a dropped reference category, encoding an unknown neighborhood as all zeros makes it indistinguishable from the reference neighborhood. |

### L19 · Interpreting a fitted model

| Video | Title | The one idea |
| --- | --- | --- |
| ML-19.1 | Shuffle one feature | The change in held-out loss after shuffling a feature measures how much the fitted predictor relies on its original values. |
| ML-19.2 | When shuffling creates implausible houses | Shuffling floor area independently of room count can create unrealistic houses, complicating the interpretation of permutation importance. |
| ML-19.3 | Measure error within each subgroup | Computing mean absolute error separately by neighborhood shows which neighborhoods have larger typical price errors. |
| ML-19.4 | How a pooled score hides errors | Doubling mean absolute error from $5,000 to $10,000 in 2% of sales adds just $100 to the overall average, all else equal. |

### L20 · Comparative study

| Video | Title | The one idea |
| --- | --- | --- |
| ML-20.1 | Freeze the comparison before testing | Fit the forest, boosted trees, and logistic model and fix their scoring rule before opening the shared test set. |
| ML-20.2 | Compare models on the same cases | Computing a loss difference for each test case compares two predictors under exactly the same mix of case difficulties. |
| ML-20.3 | Bootstrap the paired loss difference | Resampling independent test cases with both models’ losses together gives a bootstrap interval for their mean loss difference. |
| ML-20.4 | When the deployment mix changes | If neighborhoods have different mean errors, a change in their sales shares can change overall error even with fixed neighborhood errors. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Derive ridge coefficients and implement the solver in NumPy. Compare fitted values with scikit-learn across collinear and well-conditioned designs.
- Build a scikit-learn preprocessing and classification pipeline. Compare random and grouped splits and trace one source of optimistic error.
- Compare a forest, boosted trees, and logistic regression with nested cross-validation. Choose a threshold from validation costs and report held-out calibration.
- Fit k-means and a Gaussian mixture to synthetic data with unequal covariance. Plot assignments and measure their stability under different initializations.

## Readings

- Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani, and Jonathan Taylor. *An Introduction to Statistical Learning: with Applications in Python*, 1st edition. [Free online](https://www.statlearning.com/).
- Christopher M. Bishop. *Pattern Recognition and Machine Learning*, 1st edition. [Free online](https://www.microsoft.com/en-us/research/publication/pattern-recognition-machine-learning/).

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
