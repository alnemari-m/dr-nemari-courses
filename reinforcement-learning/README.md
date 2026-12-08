# Reinforcement Learning

For students who can train a neural network, this course develops methods for choosing actions when rewards depend on a sequence of decisions. You will solve small control problems exactly, use those solutions to check learning algorithms, and evaluate deep agents under a fixed budget of environment interactions.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Machine learning and AI · Course code: RL

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

[Deep Learning](../deep-learning/) supplies gradient-based training, function approximation, and PyTorch. Its probability and optimization background is assumed.

## Learning outcomes

- Specify states, rewards, and termination for a Markov decision process.
- Derive and implement Bellman evaluation and optimality updates.
- Compare on-policy and off-policy targets on the same transition.
- Estimate a policy gradient and reduce its variance with a baseline.
- Evaluate policies across seeds with a fixed interaction budget.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read RL-LL.V (lecture, video).

### L01 · Sequential decisions

| Video | Title | The one idea |
| --- | --- | --- |
| RL-01.1 | One step of interaction | The agent chooses an action, then the environment returns a reward and the next observation. |
| RL-01.2 | Timing the reward | The reward indexed by t + 1 belongs to the transition caused by the action at time t. |
| RL-01.3 | Discounted return | A reward contributes to return with one factor of the discount for each step of delay. |
| RL-01.4 | Two routes to the goal | With discount 0.9 and only a goal reward of ten, a one-move route gives return ten and a two-move route gives nine. |

### L02 · Bandits

| Video | Title | The one idea |
| --- | --- | --- |
| RL-02.1 | Estimating an arm’s mean reward | An arm’s sample mean updates by adding its latest prediction error divided by its number of pulls. |
| RL-02.2 | Epsilon-greedy choice | An epsilon-greedy policy chooses uniformly at random with probability epsilon and otherwise chooses a greedy action. |
| RL-02.3 | Upper confidence bounds | For a fixed total pull count, an upper confidence bound gives a larger exploration bonus to arms sampled fewer times. |
| RL-02.4 | Counting exploratory choices | With four arms, one greedy arm and epsilon 0.2, the greedy arm is selected with probability 0.85. |

### L03 · Markov decision processes

| Video | Title | The one idea |
| --- | --- | --- |
| RL-03.1 | Transition kernels | The transition kernel gives the probability of each next state given the current state and action. |
| RL-03.2 | The Markov property | Given the current state and action, the distribution of the next state and reward is independent of earlier history. |
| RL-03.3 | Stationary policies | A stationary policy assigns the same action probabilities to a given state at every time step. |
| RL-03.4 | A gridworld with a deadline | Including the remaining moves in the grid state makes termination at a fixed deadline predictable from the current state. |

### L04 · Value functions

| Video | Title | The one idea |
| --- | --- | --- |
| RL-04.1 | State and action values | An action value conditions expected return on the first action, while the state value averages over the policy’s first action. |
| RL-04.2 | The Bellman expectation equation | A state’s value equals the expected immediate reward plus the expected discounted next state value under the policy. |
| RL-04.3 | Discounted occupancy | The unnormalized discounted occupancy of a state is its expected number of visits with each visit discounted from the start. |
| RL-04.4 | Counting visits on a grid | At discount 0.9, visits to a cell at steps zero and two contribute 1.81 to that path’s discounted visit count. |

### L05 · Planning by evaluation

| Video | Title | The one idea |
| --- | --- | --- |
| RL-05.1 | Working backward from the horizon | Starting from terminal values, finite-horizon evaluation works backward one step at a time to compute values at earlier decisions. |
| RL-05.2 | Iterative policy evaluation | Repeated Bellman expectation updates converge to the value of a fixed policy in a finite discounted MDP. |
| RL-05.3 | Measuring the Bellman residual | The Bellman evaluation residual is the largest absolute gap between a state’s estimate and its one-step policy backup. |
| RL-05.4 | Bounding gridworld evaluation error | At discount 0.9, a maximum evaluation residual of 0.02 bounds the error in every grid cell’s value by 0.2. |

### L06 · Optimal control

| Video | Title | The one idea |
| --- | --- | --- |
| RL-06.1 | Greedy policy improvement | Choosing actions greedily with respect to a policy’s exact action values produces a policy at least as good in every state. |
| RL-06.2 | Policy iteration | Policy iteration alternates policy evaluation and greedy improvement until the policy is greedy with respect to its own values. |
| RL-06.3 | Value iteration | Each value iteration update takes the maximum over actions of the expected reward plus discounted next state value. |
| RL-06.4 | Checking a tiny grid exhaustively | Evaluating every deterministic stationary policy on a tiny discounted grid gives exact optimal values for checking value iteration. |

### L07 · Monte Carlo prediction

| Video | Title | The one idea |
| --- | --- | --- |
| RL-07.1 | First-visit returns | First-visit Monte Carlo prediction uses the return following the first visit to a state in each episode that reaches it. |
| RL-07.2 | Every-visit estimates | Every-visit prediction includes a return for each occurrence of the state, including repeated visits within an episode. |
| RL-07.3 | Sampling variance across episodes | For independent first-visit returns with the same finite variance, quadrupling the sample count halves the standard error of the mean. |
| RL-07.4 | A grid cell visited twice | If two visits to a cell yield returns of six and two, the every-visit estimate from that episode is four. |

### L08 · Temporal-difference prediction

| Video | Title | The one idea |
| --- | --- | --- |
| RL-08.1 | Bootstrapped targets | One-step TD prediction uses the observed reward plus the discounted estimate of the next state’s value as its target. |
| RL-08.2 | The TD error | The TD error is the signed difference between the bootstrapped target and the current state value estimate. |
| RL-08.3 | Choosing a step size | In tabular TD, a larger step size gives each new target more weight relative to the previous estimate. |
| RL-08.4 | Updating one grid cell | With target four and current estimate two, a tabular TD update with step size 0.25 raises the estimate to 2.5. |

### L09 · Learning control

| Video | Title | The one idea |
| --- | --- | --- |
| RL-09.1 | The SARSA target | SARSA bootstraps from the value of the next action actually selected by the behavior policy. |
| RL-09.2 | The Q-learning target | Q-learning bootstraps from the largest estimated next action value even when the behavior policy selects another action. |
| RL-09.3 | Exploratory behavior policies | An epsilon-greedy behavior policy gives every action a positive sampling probability at each visited state when epsilon is positive. |
| RL-09.4 | Exploration near the cliff | In CliffWalking, SARSA accounts for future exploratory falls when valuing a route, which can favor a longer path. |

### L10 · Multistep methods

| Video | Title | The one idea |
| --- | --- | --- |
| RL-10.1 | The n-step return | An n-step return combines up to n observed rewards with a discounted bootstrap value if the episode continues. |
| RL-10.2 | Eligibility traces | An eligibility trace lets a current TD error update earlier states according to their decaying eligibility. |
| RL-10.3 | Choosing the backup length | Longer on-policy backups reduce reliance on imperfect value estimates but can increase variance from sampled rewards and transitions. |
| RL-10.4 | A two-step gridworld return | With successive rewards of one and two, discount 0.5 and bootstrap value four, the two-step return is three. |

### L11 · Off-policy evaluation

| Video | Title | The one idea |
| --- | --- | --- |
| RL-11.1 | Trajectory importance ratios | Multiplying target-to-behavior action probability ratios along a trajectory gives its importance weight when both policies share the initial state distribution. |
| RL-11.2 | Weighted importance sampling | Weighted importance sampling divides the sum of weighted returns by the sum of trajectory weights when that sum is positive. |
| RL-11.3 | Checking policy coverage | Trajectory weighting requires the behavior policy to give positive probability to every trajectory the target policy can generate. |
| RL-11.4 | When one trajectory dominates | Two trajectories with returns zero and ten and respective weights one and 99 give a weighted estimate of 9.9. |

### L12 · Function approximation

| Video | Title | The one idea |
| --- | --- | --- |
| RL-12.1 | Feature vectors for states | A linear value estimate is a weighted sum of the components of a state’s feature vector. |
| RL-12.2 | Semi-gradient updates | A semi-gradient TD update treats the bootstrap target as fixed when differentiating the prediction error. |
| RL-12.3 | Projected Bellman estimates | On-policy linear TD seeks a fixed point of the Bellman update projected onto the feature span using state visitation weights. |
| RL-12.4 | Indistinguishable grid cells | Two cells with identical feature vectors must receive the same linear value estimate even if their true values differ. |

### L13 · Deep Q-networks

| Video | Title | The one idea |
| --- | --- | --- |
| RL-13.1 | Experience replay | Sampling stored transitions at random reduces the temporal correlation within a DQN training batch. |
| RL-13.2 | Target networks | Between target network copies, updating the online network leaves the bootstrap value for a given DQN transition fixed. |
| RL-13.3 | Masking terminal transitions | On a transition into a terminal state, the DQN target equals the observed reward. |
| RL-13.4 | CartPole at the time limit | An external CartPole time limit leaves the bootstrap term active, using the final observation before reset. |

### L14 · Value estimation bias

| Video | Title | The one idea |
| --- | --- | --- |
| RL-14.1 | Maximization bias | Taking the maximum of noisy unbiased action estimates can overestimate the largest true action value on average. |
| RL-14.2 | Double Q-learning | Double Q-learning selects the greedy next action with the estimator being updated and evaluates that action with the other estimator. |
| RL-14.3 | Checking predicted greedy values | For a frozen greedy policy, mean rollout returns from a grid cell provide a benchmark for its predicted greedy action value. |
| RL-14.4 | Measuring bias with two actions | For two tied actions with independent, equally likely errors of +1 or −1, maximization adds a bias of 0.5. |

### L15 · Policy gradients

| Video | Title | The one idea |
| --- | --- | --- |
| RL-15.1 | The likelihood-ratio identity | Weighting each trajectory’s log-probability gradient by its return gives a sample whose expectation equals the policy gradient. |
| RL-15.2 | Reward-to-go | Past rewards have zero expected contribution to the score term for the current action, so that term can use reward-to-go. |
| RL-15.3 | State-dependent baselines | Subtracting an action-independent state baseline from the return preserves the expected policy gradient. |
| RL-15.4 | Measuring gradient variability | At a fixed policy, compare a gradient component’s variance across independent batches with and without the learned baseline. |

### L16 · Actor–critic methods

| Video | Title | The one idea |
| --- | --- | --- |
| RL-16.1 | Learning a critic | A state value critic predicts the return expected from each state under the actor’s policy. |
| RL-16.2 | Advantage estimates | An action’s advantage is its action value minus the state value under the same policy. |
| RL-16.3 | Bias from bootstrapping | Using an inaccurate critic in a one-step TD target can bias the actor’s advantage estimate. |
| RL-16.4 | An action below baseline | A terminal reward of one from a CartPole state valued at four gives a one-step advantage estimate of minus three. |

### L17 · Policy updates in practice

| Video | Title | The one idea |
| --- | --- | --- |
| RL-17.1 | Policy probability ratios | The new policy’s probability of a sampled action divided by the old policy’s probability measures its relative change at that state. |
| RL-17.2 | Clipped policy objectives | The clipped surrogate limits the gain from raising the probability of positive-advantage actions or lowering that of negative-advantage actions. |
| RL-17.3 | Entropy regularization | Adding a positive entropy bonus to a maximization objective rewards policies that spread probability across actions. |
| RL-17.4 | Where clipping stops the incentive | With positive advantage and clip width 0.2, raising the ratio from 1.2 to 1.5 leaves that sample’s clipped objective unchanged. |

### L18 · Model-based learning

| Video | Title | The one idea |
| --- | --- | --- |
| RL-18.1 | Learning transition probabilities | Observed next state frequencies estimate a tabular transition distribution for each sampled state and action. |
| RL-18.2 | Dyna planning | Dyna applies additional value updates to transitions generated by its model between interactions with the environment. |
| RL-18.3 | Compounding model error | A prediction error early in a rollout can shift later model inputs toward states poorly represented in the training data. |
| RL-18.4 | Measuring gridworld rollout error | Under a fixed action sequence, comparing predicted and exact cell probabilities after five moves measures the model’s five-step distribution error. |

### L19 · Partial observability

| Video | Title | The one idea |
| --- | --- | --- |
| RL-19.1 | Observation aliasing | Observation aliasing occurs when distinct underlying states produce the same observation. |
| RL-19.2 | Belief states | A belief state represents the conditional distribution over hidden states given the agent’s action and observation history. |
| RL-19.3 | Recurrent policies | A recurrent policy carries information from past interactions into the current decision through its hidden state. |
| RL-19.4 | Inferring motion in CartPole | When CartPole hides angular velocity, successive pole angles reveal which way the pole moved between observations. |

### L20 · Evaluation and reproducibility

| Video | Title | The one idea |
| --- | --- | --- |
| RL-20.1 | Independent training seeds | Independently seeded training runs capture variation in the returns achieved by the learning algorithm. |
| RL-20.2 | Truncation versus termination | An external cutoff ends data collection while leaving future task rewards possible, whereas task termination ends the return. |
| RL-20.3 | Return intervals across seeds | Resampling independent training runs with replacement gives bootstrap means whose percentiles form a confidence interval for mean evaluation return. |
| RL-20.4 | Comparing CartPole at equal budgets | Comparing CartPole agents after equal numbers of environment steps holds the interaction budget fixed even when episode lengths differ. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Write a NumPy value-iteration solver for a stochastic gridworld. Report the Bellman residual and compare its policy with exhaustive evaluation on a tiny grid.
- Compare SARSA and Q-learning on Gymnasium’s CliffWalking environment. Report training return separately from evaluation of each greedy policy.
- Train a PyTorch DQN on CartPole and ablate the target network. Keep environment steps fixed and test how time-limit truncation affects the targets.
- Implement a policy gradient agent with and without a learned baseline. Compare gradient variability and return over independent seeds.

## Readings

- Richard S. Sutton and Andrew G. Barto. *Reinforcement Learning: An Introduction*, 2nd edition. [Free online from the authors](http://incompleteideas.net/book/the-book-2nd.html).
- Mykel J. Kochenderfer, Tim A. Wheeler, and Kyle H. Wray. *Algorithms for Decision Making*, 1st edition. [Free online](https://algorithmsbook.com/decisionmaking/).

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
