# Mathematics for Machine Learning

▶ **Lectures on YouTube:** [Mathematics for Machine Learning playlist](https://www.youtube.com/playlist?list=PLfggTLkgK6nY)

For students preparing to read machine learning derivations, this course connects geometry, uncertainty, and optimization through the problem of fitting a model to noisy observations. You will derive an estimator, implement it with numerical linear algebra, and diagnose when the data make its parameters hard to determine.

20 lectures × 90 minutes · 30 hours · English · Track: Foundations

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

High-school algebra, functions, logarithms, and elementary single-variable derivatives. Basic Python is useful for the numerical assignments.

## Learning outcomes

- Determine whether a linear system has a unique solution.
- Use orthogonal projections and decompositions to solve least-squares problems.
- Differentiate a scalar loss with respect to vectors and matrices.
- Compute conditional probabilities, expectations, and likelihoods.
- Estimate how scaling, noise, and conditioning affect an iterative solver.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Vectors and features | Coordinate representations · Linear combinations · Dot products |
| 2 | Matrices as maps | Matrix multiplication · Composition of maps · Change of basis |
| 3 | Solving systems | Elimination · Rank and pivots · Null spaces |
| 4 | Geometry of approximation | Norms and distances · Orthogonal complements · Projections |
| 5 | Least squares | Residual orthogonality · Normal equations · QR factorization |
| 6 | Eigenstructure | Eigenvectors · Symmetric matrices · Spectral theorem |
| 7 | Singular value decomposition | Singular directions · Rank truncation · Condition number |
| 8 | Principal components | Centering observations · Sample covariance · Explained variance |
| 9 | Local linear models | Directional derivatives · Gradients · First-order Taylor expansion |
| 10 | Differentiating compositions | Jacobians · Vector–Jacobian products · The chain rule |
| 11 | Curvature | Hessians · Quadratic forms · Second-order optimality conditions |
| 12 | Random variables | Sample spaces · Mass and density functions · Cumulative distributions |
| 13 | Several variables | Marginalization · Conditional probability · Bayes’ rule |
| 14 | Moments and dependence | Linearity of expectation · Covariance matrices · Independence |
| 15 | Gaussian models | Multivariate normal density · Linear transformations · Covariance ellipses |
| 16 | Estimating parameters | Log likelihood · Maximum likelihood · Gaussian noise and least squares · Bernoulli likelihood for binary labels |
| 17 | Prior information | Priors and posteriors · Maximum a posteriori estimation · Ridge regularization |
| 18 | First-order optimization | Convexity · Gradient descent · Step size and convergence |
| 19 | Constraints | Feasible sets · Lagrange multipliers · Projection onto a norm ball |
| 20 | Stochastic optimization | Mini-batch gradients · Gradient variance · Convergence diagnostics |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Use NumPy to solve nearly collinear least-squares problems by QR and by normal equations. Relate coefficient error to the condition number.
- Implement rank-k image reconstruction with NumPy’s SVD. Plot storage cost and reconstruction error as k varies.
- Derive the gradient of logistic loss, then check it against central differences over several step sizes in Python.
- Fit ridge regression with full-batch and mini-batch updates. Use Matplotlib to compare loss against gradient evaluations at three feature scales.

## Readings

- Marc Peter Deisenroth, A. Aldo Faisal, and Cheng Soon Ong. *Mathematics for Machine Learning*, 1st edition. [Free online](https://mml-book.com/).
- Gilbert Strang. *Introduction to Linear Algebra*, 5th edition.

---

Part of the Dr. Nemari courses · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
