![Carbon Distillation · 碳基蒸馏](assets/creation-parchment.png)

<h1 align="center">This time, we’re the student model. Let’s distill AI!</h1>

<p align="center">
  <a href="https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/Anthony-Li-Anran/carbon-distillation?label=release&amp;color=283B66&amp;labelColor=42352F"></a>
  <a href="https://github.com/Anthony-Li-Anran/carbon-distillation/actions/workflows/check.yml"><img alt="Build checks" src="https://github.com/Anthony-Li-Anran/carbon-distillation/actions/workflows/check.yml/badge.svg?branch=main"></a>
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-986032?labelColor=42352F"></a>
  <a href="Carbon-Distillation.txt"><img alt="No runtime dependencies" src="https://img.shields.io/badge/dependencies-0-34685B?labelColor=42352F"></a>
</p>

<p align="center"><strong><a href="README.md">中文</a>　·　<a href="Carbon-Distillation.txt">Copy the prompt</a>　·　<a href="https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest/download/carbon-distillation.zip">Download Skill</a>　·　<a href="https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new">Share a recipe</a></strong></p>

Everything makes sense while the AI is explaining it. Then you close the chat. *Wait, how do I start?*

**Carbon Distillation** turns the conversation into practice. The AI offers hints when you get stuck, lets you pause to learn a missing concept, and steps back so you can try a new situation on your own.

## Try it in your usual chat

Paste the [training instructions](Carbon-Distillation.txt) into the chat box. Before you hit send, add something you want to practice. The instructions are in Chinese and ask the tutor to reply in your language.

```text
I want to explain an idea in 30 seconds. Be my audience.
Tell me what you remember after my first attempt, then let me try again before you suggest a rewrite.
```

You can say “give me a hint,” “take me back to what we were doing,” or “try a different scenario without hints.” For creative work, ask to explore without scores.

> [!TIP]
> **Done for today?** Ask for a checkpoint and save the whole reply in your notes. In a fresh chat, paste the instructions and your checkpoint, then say “pick up where we left off.” Keep your notes private. Attachments may need to be uploaded again.

## Training overview

![Observed performance and assistance guide the next activity. Checkpoints preserve learner state.](assets/overview-framework.png)

<details>
<summary>How training works, Skill installation and commands</summary>

**In a client that supports skills**, unzip the [release package](https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest/download/carbon-distillation.zip) and place the `carbon-distillation` folder in the client's skills directory. Start a fresh chat. In Codex, invoke `$carbon-distillation`.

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

</details>

## ⚗️ What did you distill?

<img align="right" width="88" src="assets/logo.png" alt="Carbon Distillation">

**No code required. Failed experiments welcome.** Pick a link to open a draft.

- [**Field notes ↗**](https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new?title=%5BField+notes%5D+&body=%2A%2AWhat+I+practiced%2A%2A%0A%0A%0A%2A%2AWhat+helped%2A%2A%0A%0A%0A%2A%2AWhat+I+did+independently%2A%2A%0A%0A)　What finally clicked once you closed the chat?
- [**Dataset ↗**](https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new?title=%5BDataset%5D+&body=%2A%2AWho+it+helps%2A%2A%0A%0A%0A%2A%2ASamples+or+link%2A%2A%0A%0A%0A%2A%2ASource+and+reuse+terms%2A%2A%0A%0A)　Share original exercises that reveal a memorized answer.
- [**Lab mishap ↗**](https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new?title=%5BLab+mishap%5D+&body=%2A%2AWhat+I+tried%2A%2A%0A%0A%0A%2A%2AWhat+happened%2A%2A%0A%0A%0A%2A%2AWhat+I+expected%2A%2A%0A%0A)　Three days of practice and only the AI got better?

Issues are public. Use fictional examples and share only materials you can distribute.

See the [contribution guide](CONTRIBUTING.md), [community resources](community/README.md) and [method template](methods/README.md).

This public beta has been tested with simulated conversations and installation checks. Behavior varies by model. Long-term outcomes remain unverified. See the [protocol](SKILL.md), [checkpoint schema](references/checkpoint.schema.json), [test scenarios](tests/scenarios.md) and [release notes](CHANGELOG.md).
