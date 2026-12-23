![Carbon Distillation · 碳基蒸馏](assets/creation-parchment.png)

<h1 align="center">This time, we’re the student model. Let’s distill AI!</h1>

<p align="center">
  <a href="https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/Anthony-Li-Anran/carbon-distillation?label=release&amp;color=283B66&amp;labelColor=42352F"></a>
  <a href="https://github.com/Anthony-Li-Anran/carbon-distillation/actions/workflows/check.yml"><img alt="Build checks" src="https://github.com/Anthony-Li-Anran/carbon-distillation/actions/workflows/check.yml/badge.svg?branch=main"></a>
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-986032?labelColor=42352F"></a>
  <a href="Carbon-Distillation.txt"><img alt="No runtime dependencies" src="https://img.shields.io/badge/dependencies-0-34685B?labelColor=42352F"></a>
</p>

<p align="center"><strong><a href="README.md">中文</a>　·　<a href="Carbon-Distillation.txt">Copy the prompt</a>　·　<a href="https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest/download/carbon-distillation.zip">Download Skill</a>　·　<a href="https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new">Share a recipe</a></strong></p>

<p align="center"><em>It all made sense five minutes ago. Then I closed the chat.</em></p>

**Carbon Distillation** gives your AI a job as a practice partner. You’re the small carbon-based model, powered by snacks, sleep, and the occasional breakthrough.

You try first. The AI offers a hint when you get stuck. Once you think you’ve got it, the hints disappear and the situation changes.

## 🍵 Pick something to brew

Paste the [training instructions](Carbon-Distillation.txt) into your usual AI chat. **Don’t hit send yet.** Add your goal at the end, or borrow one below. The instructions are in Chinese and ask the tutor to respond in your language.

**📚 Finals in three days. All the knowledge is safely stored in my Downloads folder.**

```text
My exam is in three days. Pick one important idea from my notes and let me try it.
Skip what I know. If I’ve memorized the question, change it up and catch me out.
```

Attach your notes or tell the AI what the exam covers.

<details>
<summary>🎤 In my head it’s a TED Talk. Out loud it’s “so, basically…”</summary>

```text
Give me 30 seconds to explain an idea. Tell me what you think my point was.
If that’s news to both of us, let me try again before you rewrite anything.
```

</details>

<details>
<summary>✍️ I’m writing a mystery. Will I finish it? Nobody knows.</summary>

```text
Read my opening. Where did you want to turn the page?
Where did you want to check your phone? Leave the writing to me. No scores today.
```

</details>

## ☕ I went down a grammar rabbit hole. Where’s my coffee?

> **You**　I’m practicing ordering in English. I want an iced Americano with light ice.<br>
> **AI**　Try starting with “I’d like…”<br>
> **You**　Wait, why “would”? Is that a conditional?<br>
> **AI**　“I’d like” is short for “I would like.” Here it’s a polite way to ask for something.<br>
> **You**　Right. Where were we?<br>
> **AI**　At the counter. **You still haven’t asked for light ice.**

That’s a sample detour. The tutor keeps your place and remembers which hints you needed.

## 🧪 The barista is fluent. How about you?

![Training data, adaptive control, learner evidence and checkpoints](assets/overview-framework.png)

You’ve nailed “I’d like…” ten times. Then the barista asks “For here or to go?” and suddenly you miss subtitles.

| Stage | What actually happens |
|---|---|
| **Training · T** | Peek at an example, then order the coffee yourself. |
| **Validation · V** | Try another drink. The order goes well, but the follow-up throws you. Practice that next. |
| **Benchmark · B** | Walk into an unfamiliar bakery. Order two croissants and get one wrapped separately, without hints. |

Ask for help anytime. If you get a hint during the benchmark, that item becomes practice. You get a fresh scenario for the next independent attempt.

## 💤 Carbon-based models need sleep

Say **“Pause and give me a checkpoint.”** Save the whole reply in your notes. The curly braces are for the next AI.

In a fresh chat, paste the [instructions](Carbon-Distillation.txt) and your checkpoint, then say **“Pick up where we left off.”** You may need to reattach files. Keep personal checkpoints private.

<details>
<summary>🎛️ Prefer knobs and dials? Install the Skill and try the commands</summary>

Unzip the [Skill package](https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest/download/carbon-distillation.zip) into your client’s skills directory. In a new Codex chat, type `$carbon-distillation` followed by your goal.

A **run** tracks one goal. A **step** counts an actual attempt. Checking the log five times earns you exactly zero steps.

| In plain English | Commands |
|---|---|
| Start a project and bring my notes | `/init` · `/data` |
| Turns out I only have 20 minutes | `/config` |
| Back up. I missed a prerequisite. | `/pretrain` |
| Got it. Back to practice. | `/back` · `/train` |
| What can I do on my own? Show me the receipts. | `/status` · `/log` |
| Check my progress, then test me without hints | `/eval` · `/benchmark` |
| Head to a real café, then revisit the tricky parts | `/deploy` · `/replay` |
| Save, pause, or resume | `/checkpoint` · `/pause` · `/resume` |
| Try another approach from here | `/freeze` |
| I forgot every command on this list | `/help` |

Restoring a regular checkpoint continues the run. Restoring a frozen one starts a branch with the same history of materials and hints. You can branch a run, but you can’t unsee an answer. Try the [sample checkpoint](references/checkpoint.example.json).

</details>

## ⚗️ What did you distill?

<img align="right" width="88" src="assets/logo.png" alt="Carbon Distillation">

**No code required. Failed experiments welcome.** Pick a link to open a draft.

- [**Field notes ↗**](https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new?title=%5BField+notes%5D+&body=%2A%2AWhat+I+practiced%2A%2A%0A%0A%0A%2A%2AWhat+helped%2A%2A%0A%0A%0A%2A%2AWhat+I+did+independently%2A%2A%0A%0A)　What finally clicked once you closed the chat?
- [**Dataset ↗**](https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new?title=%5BDataset%5D+&body=%2A%2AWho+it+helps%2A%2A%0A%0A%0A%2A%2ASamples+or+link%2A%2A%0A%0A%0A%2A%2ASource+and+reuse+terms%2A%2A%0A%0A)　Share original exercises that reveal a memorized answer.
- [**Lab mishap ↗**](https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new?title=%5BLab+mishap%5D+&body=%2A%2AWhat+I+tried%2A%2A%0A%0A%0A%2A%2AWhat+happened%2A%2A%0A%0A%0A%2A%2AWhat+I+expected%2A%2A%0A%0A)　Three days of practice and only the AI got better?

Issues are public. Use fictional examples and share only materials you can distribute.

See the [contribution guide](CONTRIBUTING.md), [community resources](community/README.md) and [method template](methods/README.md).

<details>
<summary>📜 A peek inside the still</summary>

This public beta has been tested with simulated conversations and installation checks. Behavior varies by model. Long-term outcomes remain unverified. See the [protocol](SKILL.md), [checkpoint schema](references/checkpoint.schema.json), [test scenarios](tests/scenarios.md) and [release notes](CHANGELOG.md).

</details>
