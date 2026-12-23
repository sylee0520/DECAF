<div align="center">

# DECAF

**Cost-based Dynamic Agentic Planning under Budget Constraints**

**ICLR 2027**

Seongyun Lee¹ · Gangwoo Kim² · Çağatay Demiralp²  
Suvodeep Majumder² · Konstantinos Kanellis² · Song Feng²

¹ KAIST AI · ² Amazon

[Project page](https://sylee0520.github.io/DECAF/) · [Paper (PDF)](https://sylee0520.github.io/DECAF/DECAF-v2-ICLR2027.pdf) · [Figures (PDF)](https://sylee0520.github.io/DECAF/DECAF-v2-Figures.pdf) · [Interactive demo](https://sylee0520.github.io/DECAF/#method) · [BibTeX](#citation)

</div>

An agent needs to pay a roommate half the electricity bill. Its first plan finds the bill but uses an outdated contact. **Should the agent start over, look for a cheaper route, or just fix the recipient lookup?** Every extra planning call leaves less money to finish the task.

DECAF gives planning and execution **one shared budget**. It combines useful steps from different drafts, compares the cost of reaching the goal, and keeps verified work when a later step fails.

<p align="center">
  <img src="./docs/method.svg" width="780" alt="Two drafts find the same bill. After merging, either lookup can use the verified payment steps. Querying the app costs 2.0 cents in total versus 4.5 cents for the PDF route. A failed recipient lookup can be retried without fetching the bill again.">
</p>

## How it works

1. **Decide when to stop drafting.** Start with one simulated plan. If no route reaches the goal, add another draft only when the balance can cover both planning and the estimated cost of finishing. Merge states that agree on task-relevant details, such as the account, billing period, and amount.
2. **Choose an affordable path.** Exclude routes that exceed the remaining budget. Rank the rest by discounted progress minus a cost penalty. In the example above, both routes score equally, so querying the app saves 2.5¢. A higher-scoring route can justify paying more.
3. **Repair from the last verified state.** Compare observed progress with the simulation. A failed action, an unaffordable route, or a large enough shortfall triggers a check that the agent can afford to rebuild the remaining steps.

A simulation can be too optimistic. If the first draft appears to reach the goal, DECAF can stop before discovering a better route. [Try the budget slider](https://sylee0520.github.io/DECAF/#method) to see when the two payment routes become affordable.

## Results

Across five benchmarks, DECAF gained **4.2 percentage points in mean accuracy at 0.65× the mean token cost** of TAPE, a fixed-breadth plan-graph planner. These runs had no spending cap. All planners used the same base model and tool interface.

| Benchmark | TAPE accuracy | DECAF accuracy | Gain (pp) | TAPE cost | DECAF cost |
| :-- | --: | --: | --: | --: | --: |
| ALFWorld | 89.1% | **92.7%** | +3.6 | 53.7¢ | **45.9¢** |
| Sokoban | 54.7% | **57.5%** | +2.8 | 75.4¢ | **51.1¢** |
| MuSiQue | 51.3% | **56.7%** | +5.4 | 270.3¢ | **145.7¢** |
| MCP-Universe | 57.5% | 57.5% | 0.0 | 661.5¢ | **464.9¢** |
| AppWorld | 68.3% | **77.3%** | +9.0 | 259.4¢ | **146.7¢** |

Each benchmark gets equal weight. Cost is the mean token charge per task in US cents. The cost ratio divides the two cross-benchmark means.

[Compare all eight planners](https://sylee0520.github.io/DECAF/#results) · [See Table 1](https://sylee0520.github.io/DECAF/DECAF-v2-ICLR2027.pdf#page=5) · [View five-seed confidence intervals](https://sylee0520.github.io/DECAF/DECAF-v2-ICLR2027.pdf#page=6)

### Why did accuracy rise as spending fell?

The gains persisted without a cap, so avoiding a cutoff explains only part of the result. The experiments point to different decisions on different tasks.

- **Draft selectively.** On AppWorld, DECAF averaged 2.3 drafts per task versus 7.0 for TAPE. The share of valid plans rose from 42.5% to 78.8%. Adding adaptive drafting to two other planners, BATS and BAVT, improved accuracy by 5.3 and 5.6 points, respectively.
- **Check whether a repair is worthwhile.** On Sokoban, removing the repair gate raised cost from 51.1¢ to 88.6¢ per task and lowered accuracy from 57.5% to 57.0%. Most of the benefit here came from cheaper recovery.
- **Compare route prices.** On MuSiQue, a retrieval step can cost 0.5¢ for keyword search or 6¢ with reranking. Removing priced selection raised cost by 84.6% and lowered accuracy by 0.7 points.

<p align="center">
  <img src="./docs/ablation.svg" width="780" alt="Removing the repair gate raises cost most on Sokoban and AppWorld. Removing priced selection raises cost most on MuSiQue. The largest accuracy loss on Sokoban comes from removing adaptive breadth.">
</p>

### What should agent builders measure?

**Track correct completions separately from replies.** In a separate AppWorld experiment at the base cap, letting TAPE submit its best available answer cut its no-answer rate from 12% to 1%. Accuracy rose only from 63.5% to 64.8%. DECAF reached 77.1% with the same fallback.

[Explore component interactions](https://sylee0520.github.io/DECAF/#analysis) · [Lessons for agent builders](https://sylee0520.github.io/DECAF/#lessons)

## Repository contents

The [`docs/`](./docs/) directory contains the project website, interactive examples, paper, and figures. The planner implementation and raw experiment logs are not included.

To preview the site locally, run this command from the repository root and open [localhost:8000](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

## Citation

```bibtex
@inproceedings{lee2027decaf,
  title = {{DECAF}: Cost-based Dynamic Agentic Planning under Budget Constraints},
  author = {Lee, Seongyun and Kim, Gangwoo and Demiralp, Çağatay and
            Majumder, Suvodeep and Kanellis, Konstantinos and Feng, Song},
  booktitle = {International Conference on Learning Representations},
  year = {2027}
}
```
