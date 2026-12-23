![Carbon Distillation · 碳基蒸馏](assets/creation-parchment.png)

# <img src="assets/logo.png" width="42" height="42" align="absmiddle" alt=""> Carbon Distillation · 碳基蒸馏

[中文](README.md) · [Download the Skill](https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest/download/carbon-distillation.zip) · [Chat instructions](Carbon-Distillation.txt) · [Contribute](CONTRIBUTING.md) · [MIT](LICENSE)

**Train yourself the way you train a model.**

Can you solve a new problem once the hints are gone? Carbon Distillation brings practice, validation and checkpoints into an AI conversation. It remembers where you needed help, lets you step away to learn a prerequisite, and brings you back to the original task.

## Quick start

- **In a chat**, paste the [standalone instructions](Carbon-Distillation.txt) followed by your goal. The instructions are in Chinese and ask the tutor to respond in your language. No installation required.
- **In a client that supports skills**, unzip the [release package](https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest/download/carbon-distillation.zip) and place the `carbon-distillation` folder in the client's skills directory. Start a fresh chat. In Codex, invoke `$carbon-distillation`.

Try a goal like this one.

> I can read a paper’s results table, but I struggle to tell whether the evidence supports the authors’ claim. I have 20 minutes. Let me review a short passage first, then focus on what I miss.

For open-ended work, ask to explore without scoring. Ask for quiet mode to hide routine logs.

## Training overview

![Observed performance and assistance guide the next activity. Checkpoints preserve learner state.](assets/overview-framework.png)

A **run** tracks one goal. Each substantive attempt counts as a **step**. Questions, demonstrations and status checks don’t advance the counter.

Suppose you credit a higher accuracy score to a new method. Only after a hint do you notice that the models trained for different lengths of time. That detail changes what comes next.

| Sample | How the tutor uses it |
|---|---|
| **T · Training** | Record the hint and let you revise your assessment. |
| **V · Validation** | Check whether you notice unequal conditions in another experiment. Use the result to adjust practice. |
| **B · Benchmark** | Assess independent performance on material held out of practice and tuning. A relevant hint turns that item into practice. |

## Control a run

Use everyday language or type `/help`. You can start at any stage and skip skills you’ve already demonstrated.

- Set a goal with `/init`, organize materials with `/data`, and adjust the budget with `/config`.
- Fill a gap with `/pretrain`, return with `/back`, and continue with `/train`.
- Inspect `/status` or `/log`. Use `/eval` to guide practice and `/benchmark` for an independent assessment.
- Apply the skill with `/deploy` or revisit a weak spot with `/replay`.

## Save and resume

Type `/pause` and keep the JSON. Load the instructions in a new chat, type `/resume`, and attach your checkpoint. Try the [sample](references/checkpoint.example.json).

Use `/checkpoint` to save without stopping. Restore a `/freeze` snapshot to start a separate branch with the same history of materials and hints. Keep personal checkpoints private. Files remain editable and do not sync automatically.

## Contribute

Share an original exercise, training recipe or failure case using fictional details. See the [contribution guide](CONTRIBUTING.md), [community resources](community/README.md) and [method template](methods/README.md).

This public beta has been tested with simulated conversations and installation checks. Behavior varies by model. Long-term outcomes remain unverified. See the [protocol](SKILL.md), [checkpoint schema](references/checkpoint.schema.json), [test scenarios](tests/scenarios.md) and [release notes](CHANGELOG.md).
