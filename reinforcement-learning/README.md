# Reinforcement Learning

For students who can train a neural network, this course develops methods for choosing actions when rewards depend on a sequence of decisions. You will solve small control problems exactly, use those solutions to check learning algorithms, and evaluate deep agents under a fixed budget of environment interactions.

20 lectures × 90 minutes · 30 hours · English · Track: Machine learning and AI

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@mohammedalnemari7225).

## Prerequisites

[Deep Learning](../deep-learning/) supplies gradient-based training, function approximation, and PyTorch. Its probability and optimization background is assumed.

## Learning outcomes

- Specify states, rewards, and termination for a Markov decision process.
- Derive and implement Bellman evaluation and optimality updates.
- Compare on-policy and off-policy targets on the same transition.
- Estimate a policy gradient and reduce its variance with a baseline.
- Evaluate policies across seeds with a fixed interaction budget.

## Lecture plan

| # | Lecture (90 min) | Topics |
| ---: | --- | --- |
| 1 | Sequential decisions | Agent–environment interface · Reward timing · Discounted return |
| 2 | Bandits | Sample-average estimates · Epsilon-greedy choice · Upper confidence bounds |
| 3 | Markov decision processes | Transition kernels · Markov state · Stationary policies |
| 4 | Value functions | State and action values · Bellman expectation equations · Discounted occupancy |
| 5 | Planning by evaluation | Finite-horizon recursion · Iterative policy evaluation · Stopping residuals |
| 6 | Optimal control | Policy improvement · Policy iteration · Value iteration |
| 7 | Monte Carlo prediction | First-visit returns · Every-visit estimates · Sampling variance |
| 8 | Temporal-difference prediction | TD errors · Bootstrapped targets · Step-size selection |
| 9 | Learning control | SARSA · Q-learning · Exploratory behavior policies |
| 10 | Multistep methods | n-step returns · Eligibility traces · Bias–variance tradeoff |
| 11 | Off-policy evaluation | Importance ratios · Weighted estimates · Coverage assumptions |
| 12 | Function approximation | Feature vectors · Semi-gradient updates · Projected value estimates |
| 13 | Deep Q-networks | Experience replay · Target networks · Terminal masking |
| 14 | Value estimation bias | Maximization bias · Double Q-learning · Target diagnostics |
| 15 | Policy gradients | Likelihood-ratio identity · Reward-to-go · State-dependent baselines |
| 16 | Actor–critic methods | Learned critics · Advantage estimates · Bootstrapping bias |
| 17 | Policy updates in practice | Probability ratios · Clipped objectives · Entropy regularization |
| 18 | Model-based learning | Learned transitions · Dyna planning · Compounding model error |
| 19 | Partial observability | Observation aliasing · Belief states · Recurrent policies |
| 20 | Evaluation and reproducibility | Independent training seeds · Truncation versus termination · Interval estimates for return |

Videos are published on the channel as each lecture is released.

## Labs / assignments

- Write a NumPy value-iteration solver for a stochastic gridworld. Report the Bellman residual and compare its policy with exhaustive evaluation on a tiny grid.
- Compare SARSA and Q-learning on Gymnasium’s CliffWalking environment. Report training return separately from evaluation of each greedy policy.
- Train a PyTorch DQN on CartPole and ablate the target network. Keep environment steps fixed and test how time-limit truncation affects the targets.
- Implement a policy gradient agent with and without a learned baseline. Compare gradient variability and return over independent seeds.

## Readings

- Richard S. Sutton and Andrew G. Barto. *Reinforcement Learning: An Introduction*, 2nd edition. [Free online from the authors](http://incompleteideas.net/book/the-book-2nd.html).
- Mykel J. Kochenderfer, Tim A. Wheeler, and Kyle H. Wray. *Algorithms for Decision Making*, 1st edition. [Free online](https://algorithmsbook.com/decisionmaking/).

---

Part of Engineering with Dr. Nemari · YouTube: @mohammedalnemari7225 · nawahmedia.com/channels/dr-nemari/
