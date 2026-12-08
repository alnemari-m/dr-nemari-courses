# Mathematics for Machine Learning

For students preparing to read machine learning derivations, this course connects geometry, uncertainty, and optimization through the problem of fitting a model to noisy observations. You will derive an estimator, implement it with numerical linear algebra, and diagnose when the data make its parameters hard to determine.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Foundations · Course code: MML

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

High-school algebra, functions, logarithms, and elementary single-variable derivatives. Basic Python is useful for the numerical assignments.

## Learning outcomes

- Determine whether a linear system has a unique solution.
- Use orthogonal projections and decompositions to solve least-squares problems.
- Differentiate a scalar loss with respect to vectors and matrices.
- Compute conditional probabilities, expectations, and likelihoods.
- Estimate how scaling, noise, and conditioning affect an iterative solver.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read MML-LL.V (lecture, video).

### L01 · Vectors and features

| Video | Title | The one idea |
| --- | --- | --- |
| MML-01.1 | A moviegoer’s rating vector | A moviegoer’s ratings form a feature vector when each coordinate consistently refers to the same movie. (ready: a001) |
| MML-01.2 | Combining feature vectors | A linear combination weights each feature vector by a scalar and adds the results coordinate by coordinate. |
| MML-01.3 | Comparing two song playlists | The dot product scores overlap between two playlists by multiplying their play counts for each song and summing across songs. (ready: a002) |
| MML-01.4 | When play counts double | Doubling all counts in one playlist doubles its dot product with another, even though its song proportions stay fixed. |

### L02 · Matrices as maps

| Video | Title | The one idea |
| --- | --- | --- |
| MML-02.1 | Rotating and stretching a photo | A matrix rotates or stretches a photo by applying the same linear map to each pixel’s position vector. (ready: a003) |
| MML-02.2 | Reading a matrix by columns | Column $j$ of a matrix gives the image of the $j$th standard basis vector under its linear map. |
| MML-02.3 | Composing layers in a recommender | In a recommender with three linear layers, the product of their matrices maps user features directly to predicted ratings. (ready: a004) |
| MML-02.4 | Changing a photo’s coordinate basis | Solving $Bc=x$ gives a photo point’s coordinates in the new basis whose vectors form the columns of $B$. |

### L03 · Solving systems

| Video | Title | The one idea |
| --- | --- | --- |
| MML-03.1 | Eliminating one variable | Subtracting a multiple of one equation from another can cancel a variable while preserving the solution set. |
| MML-03.2 | Counting pivots | A consistent system has a unique solution exactly when its pivot count, the rank, equals the number of unknowns. |
| MML-03.3 | Finding invisible coefficient changes | The null space of a design matrix consists of all coefficient changes that leave its predictions unchanged. |
| MML-03.4 | Two identical feature columns | When two feature columns coincide, increasing one coefficient and decreasing the other by the same amount preserves every prediction. |

### L04 · Geometry of approximation

| Video | Title | The one idea |
| --- | --- | --- |
| MML-04.1 | Measuring feature distance | The Euclidean distance between two feature vectors is the square root of the sum of their squared coordinate differences. |
| MML-04.2 | Finding perpendicular directions | The orthogonal complement of a subspace consists of the vectors whose dot product with every vector in that subspace is zero. |
| MML-04.3 | Finding the closest prediction | The orthogonal projection of a target onto a feature subspace minimizes the Euclidean distance from that target within the subspace. |
| MML-04.4 | Projecting onto one feature | For a nonzero feature column $u$, the closest prediction to $y$ along the line spanned by $u$ is $u(u^\top y)/(u^\top u)$. |

### L05 · Least squares

| Video | Title | The one idea |
| --- | --- | --- |
| MML-05.1 | Checking the residual | At a least-squares solution, the residual has zero dot product with every feature column. |
| MML-05.2 | Deriving the normal equations | Writing residual orthogonality as $X^\top(y-X\beta)=0$ gives the normal equations $X^\top X\beta=X^\top y$. |
| MML-05.3 | Solving least squares with QR | For a full-column-rank design with reduced QR factorization $X=QR$, the least-squares coefficients solve the triangular system $R\beta=Q^\top y$. |
| MML-05.4 | When feature columns nearly coincide | For nearly collinear, linearly independent feature columns, forming $X^\top X$ squares the spectral condition number and increases sensitivity to roundoff. |

### L06 · Eigenstructure

| Video | Title | The one idea |
| --- | --- | --- |
| MML-06.1 | Directions a matrix preserves | An eigenvector is a nonzero vector that a matrix sends to a scalar multiple of itself. |
| MML-06.2 | Orthogonality from symmetry | Eigenvectors of a real symmetric matrix are orthogonal whenever their eigenvalues differ. |
| MML-06.3 | Working in an eigenbasis | In an orthonormal eigenbasis, a real symmetric matrix acts diagonally, scaling each coordinate by its eigenvalue. |
| MML-06.4 | Applying a map repeatedly | After $k$ applications of a symmetric matrix, each eigenvector component has been multiplied by its eigenvalue raised to the power $k$. |

### L07 · Singular value decomposition

| Video | Title | The one idea |
| --- | --- | --- |
| MML-07.1 | Matching input and output directions | Each singular triplet satisfies $Av_i=\sigma_i u_i$, so the input direction $v_i$ maps to the output vector $\sigma_i u_i$. |
| MML-07.2 | Measuring sensitivity with singular values | For a full-column-rank design, the largest singular value divided by the smallest gives its spectral condition number. |
| MML-07.3 | Keeping the strongest singular directions | Keeping the $k$ largest singular values and their vectors minimizes Frobenius error among approximations of rank at most $k$. |
| MML-07.4 | Measuring image reconstruction error | For a grayscale image, the squared Frobenius error after truncation equals the sum of squares of the discarded singular values. |

### L08 · Principal components

| Video | Title | The one idea |
| --- | --- | --- |
| MML-08.1 | Centering observations | Subtracting the sample mean vector from every observation moves the data centroid to the origin. |
| MML-08.2 | Computing sample covariance | For $n>1$ centered observations stored as rows of $X$, the sample covariance matrix is $X^\top X/(n-1)$. |
| MML-08.3 | Finding the highest-variance direction | A unit eigenvector of the sample covariance matrix with the largest eigenvalue maximizes the sample variance of projected observations. |
| MML-08.4 | Measuring explained variance | If sample covariance eigenvalues are 9, 4, and 3, the first two components retain 13/16 of the total variance. |

### L09 · Local linear models

| Video | Title | The one idea |
| --- | --- | --- |
| MML-09.1 | Cake height and oven temperature | At a given oven setting, the derivative gives the local rate at which cake height changes with temperature. (ready: a005) |
| MML-09.2 | Climbing a foggy hill | On a foggy hill, the gradient of elevation points toward steepest ascent wherever the slope is nonzero. (ready: a007) |
| MML-09.3 | Slope along a chosen direction | The directional derivative of a differentiable loss along a unit vector is the gradient’s dot product with that vector. |
| MML-09.4 | Predicting a perturbed loss | A first-order Taylor estimate adds the gradient’s dot product with a small parameter change to the current loss. |

### L10 · Differentiating compositions

| Video | Title | The one idea |
| --- | --- | --- |
| MML-10.1 | Sensitivity through three gears | In a train of three gears, the chain rule multiplies angular sensitivities along the path from input to output. (ready: a006) |
| MML-10.2 | Reading a Jacobian | Each Jacobian entry gives the local rate of change of one output with respect to one input while other inputs stay fixed. |
| MML-10.3 | Propagating a loss gradient backward | Multiplying the loss’s row gradient at a layer’s output by its Jacobian gives the row gradient at its input. |
| MML-10.4 | Checking a logistic gradient | Dividing the logistic loss difference between coefficient settings $w_j+h$ and $w_j-h$ by $2h$ estimates that gradient component. |

### L11 · Curvature

| Video | Title | The one idea |
| --- | --- | --- |
| MML-11.1 | How the gradient changes | The Hessian collects the second partial derivatives that describe how the gradient changes near a point. |
| MML-11.2 | Curvature along one direction | At a point with Hessian $H$, the quadratic form $d^\top H d$ gives the second directional derivative along a unit vector $d$. |
| MML-11.3 | Recognizing a strict local minimum | For a twice continuously differentiable loss, a positive definite Hessian at a stationary point guarantees a strict local minimum. |
| MML-11.4 | When curvature vanishes | At zero, $x^4$ and $-x^4$ both have zero slope and curvature, so the Hessian alone cannot distinguish their extrema. |

### L12 · Random variables

| Video | Title | The one idea |
| --- | --- | --- |
| MML-12.1 | Mapping outcomes to numbers | A random variable assigns a numerical value to each outcome in a sample space. |
| MML-12.2 | Adding probability masses | For a discrete random variable, summing the masses of its possible values in an event gives that event’s probability. |
| MML-12.3 | Measuring probability across an interval | For a measurement with a probability density, interval probability equals the area under the density over that interval. |
| MML-12.4 | Reading a noise threshold | The cumulative distribution at a threshold gives the probability that a noise reading falls at or below it. |

### L13 · Several variables

| Video | Title | The one idea |
| --- | --- | --- |
| MML-13.1 | Reading a joint probability table | Each cell in a discrete joint probability table gives the probability of one particular pair of values occurring together. |
| MML-13.2 | Marginalizing over labels | Summing a joint probability table over all possible labels gives the marginal distribution of the observed feature. |
| MML-13.3 | Conditioning on a feature | Dividing a feature row by its positive row total gives the conditional distribution of labels for that feature value. |
| MML-13.4 | Bayes’ rule in a spam filter | A spam filter updates prior spam odds by multiplying by the likelihood ratio for an observed word. (ready: a008) |

### L14 · Moments and dependence

| Video | Title | The one idea |
| --- | --- | --- |
| MML-14.1 | How classroom heights vary | In a classroom height distribution, variance is the mean squared distance of heights from the class mean. (ready: a009) |
| MML-14.2 | Averaging a linear prediction | The expectation of a weighted sum of features equals the same weighted sum of their expectations, even when the features are dependent. |
| MML-14.3 | Reading a covariance matrix | Entry $(i,j)$ of a covariance matrix is the expected product of the deviations of features $i$ and $j$ from their means. |
| MML-14.4 | When zero covariance hides dependence | A standard normal variable and its square have zero covariance even though knowing the variable determines its square. |

### L15 · Gaussian models

| Video | Title | The one idea |
| --- | --- | --- |
| MML-15.1 | Measuring distance in a Gaussian | Within a nonsingular Gaussian, density falls with the squared Mahalanobis distance $(x-\mu)^\top\Sigma^{-1}(x-\mu)$ from its mean. |
| MML-15.2 | Transforming a Gaussian vector | If $X$ has Gaussian distribution $\mathcal{N}(\mu,\Sigma)$, then $AX+b$ is Gaussian with mean $A\mu+b$ and covariance $A\Sigma A^\top$. |
| MML-15.3 | Reading a covariance ellipse | A Gaussian covariance ellipse has axes along covariance eigenvectors and semiaxis lengths proportional to the square roots of their eigenvalues. |
| MML-15.4 | When a Gaussian collapses | Duplicating a Gaussian feature puts every observation on a line, so the resulting pair has no two-dimensional probability density. |

### L16 · Estimating parameters

| Video | Title | The one idea |
| --- | --- | --- |
| MML-16.1 | Maximizing log likelihood | For independent observations, maximizing the sum of their log likelihoods gives the same estimates as maximizing the product of their likelihoods. |
| MML-16.2 | Fitting under Gaussian noise | With independent zero-mean Gaussian errors of common variance, the maximum likelihood fit minimizes the sum of squared residuals. |
| MML-16.3 | Scoring a binary label | For a binary label $y$, the Bernoulli likelihood $p^y(1-p)^{1-y}$ selects the probability the model assigned to the observed outcome. |
| MML-16.4 | Guessing a word in 20 questions | Averaging predicted word costs $-\log_2 q(w)$ over the true word distribution gives cross-entropy, whose minimum is that distribution’s entropy. (ready: a010) |

### L17 · Prior information

| Video | Title | The one idea |
| --- | --- | --- |
| MML-17.1 | Updating a parameter distribution | Multiplying the prior density by the likelihood and normalizing gives the posterior density over model parameters. |
| MML-17.2 | Choosing the posterior mode | A maximum a posteriori estimate maximizes the sum of the log likelihood and the log prior density. |
| MML-17.3 | Deriving the ridge penalty | For independent Gaussian errors of common variance, an isotropic zero-mean Gaussian coefficient prior turns maximum a posteriori fitting into ridge regression. |
| MML-17.4 | Shrinking a single coefficient | For a unit-norm feature and no intercept, adding $\lambda\beta^2$ to the residual sum of squares divides the least-squares estimate by $1+\lambda$. |

### L18 · First-order optimization

| Video | Title | The one idea |
| --- | --- | --- |
| MML-18.1 | Recognizing a convex loss | A convex loss lies on or below every chord of its graph, so every local minimum is global. |
| MML-18.2 | Taking a gradient step | Gradient descent subtracts the gradient scaled by a positive step size from the current parameter vector. |
| MML-18.3 | Choosing a stable step size | For $L(w)=aw^2/2$ with $a>0$, gradient descent converges to zero from every starting point exactly when $0<\eta<2/a$. |
| MML-18.4 | Rescaling a feature | In intercept-free, one-feature least squares, multiplying the feature by ten divides the stable step-size bound by one hundred. |

### L19 · Constraints

| Video | Title | The one idea |
| --- | --- | --- |
| MML-19.1 | Defining feasible coefficients | A norm bound restricts feasible coefficient vectors to a ball of the specified radius. |
| MML-19.2 | Balancing gradients at a constraint | At a constrained optimum with one smooth equality and nonzero constraint gradient, the objective gradient is proportional to the constraint gradient. |
| MML-19.3 | Projecting onto a Euclidean ball | Euclidean projection onto an origin-centered Euclidean ball leaves feasible vectors unchanged and scales outside vectors radially to the boundary. |
| MML-19.4 | Constraining a gradient update | Under a radius-two Euclidean constraint centered at the origin, a gradient step proposing coefficients $(3,4)$ lands at $(1.2,1.6)$ after projection. |

### L20 · Stochastic optimization

| Video | Title | The one idea |
| --- | --- | --- |
| MML-20.1 | Estimating a gradient from examples | For a mean training loss, averaging gradients from uniformly sampled examples gives an unbiased estimate of the full gradient. |
| MML-20.2 | Measuring mini-batch gradient variance | At fixed coefficients, averaging $b$ example gradients sampled independently with replacement reduces each component’s variance to $1/b$ of its single-example value. |
| MML-20.3 | Checking stationarity during noisy updates | The full gradient norm at a ridge iterate measures how closely the coefficients satisfy the first-order optimality condition. |
| MML-20.4 | Comparing full and mini-batch updates | Plotting full ridge loss against example gradients computed shows which batch size reduces loss more for the same gradient budget. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Use NumPy to solve nearly collinear least-squares problems by QR and by normal equations. Relate coefficient error to the condition number.
- Implement rank-k image reconstruction with NumPy’s SVD. Plot storage cost and reconstruction error as k varies.
- Derive the gradient of logistic loss, then check it against central differences over several step sizes in Python.
- Fit ridge regression with full-batch and mini-batch updates. Use Matplotlib to compare loss against gradient evaluations at three feature scales.

## Readings

- Marc Peter Deisenroth, A. Aldo Faisal, and Cheng Soon Ong. *Mathematics for Machine Learning*, 1st edition. [Free online](https://mml-book.com/).
- Gilbert Strang. *Introduction to Linear Algebra*, 5th edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
