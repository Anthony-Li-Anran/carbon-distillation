![Carbon Distillation](assets/creation-parchment.png)

# Carbon Distillation

[中文](README.md) · [Download v0.1.0](https://github.com/Anthony-Li-Anran/carbon-distillation/releases/tag/v0.1.0) · [MIT](LICENSE)

Train a skill with an AI tutor, then try it on your own. Carbon Distillation keeps track of what you attempted, what help you received, and what you can do independently. It lets you take a detour to learn a prerequisite and return to the task that prompted the question.

## Try it

Paste the [standalone instructions](Carbon-Distillation.txt) into a chat and add your goal. The instructions are in Chinese and ask the tutor to respond in your language. No runtime dependencies. For a skills client, unpack the release ZIP and place the carbon-distillation folder in its skills directory.

> I can follow someone else's reasoning but struggle to explain my own decisions. Give me 15 minutes of practice. Stop when I can independently explain the trade-offs in a new scenario.

![Training data, adaptive control, learning activities and portable state](assets/overview-framework.png)

## Run a session

- Start with `/init` or describe a goal. Use `/data` to organize materials and `/config` to adjust the budget.
- Use `/pretrain` to fill a prerequisite gap, `/back` to return, and `/train` to practice. Only substantive attempts count as steps.
- Inspect `/status` or `/log`. Use `/eval` to guide practice and `/benchmark` for an independent assessment. Asking for help during a test moves the affected task into practice.
- Take the skill into a real task with `/deploy`. Revisit weak spots with `/replay`. Natural language works if your client reserves slash commands.

## Resume anywhere

Save the JSON from `/pause`. Load the instructions in a fresh chat, type `/resume`, and attach the JSON. A regular `/checkpoint` lets the current run continue. A `/freeze` snapshot starts a separate branch when restored. Try the [sample](references/checkpoint.example.json) or inspect the [schema](references/checkpoint.schema.json).

Keep personal checkpoints private. Snapshots do not provide tamper protection or automatic synchronization. Behavior depends on the host model. Cross-model consistency and long-term learning outcomes remain unverified.

## Contribute

Share an original exercise, a training recipe or a failure case using synthetic examples. See the [contribution guide](CONTRIBUTING.md) and [method template](methods/README.md). Do not include personal training logs or restricted materials.
