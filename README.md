![Carbon Distillation · 碳基蒸馏](assets/creation-parchment.png)

# <img src="assets/logo.png" width="42" height="42" align="absmiddle" alt=""> Carbon Distillation · 碳基蒸馏

[English](README.en.md) · [下载 Skill](https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest/download/carbon-distillation.zip) · [普通聊天版](Carbon-Distillation.txt) · [参与贡献](CONTRIBUTING.md) · [MIT](LICENSE)

**像训练模型一样，训练自己。**

跟着 AI 看懂了，换个问题还能自己做出来吗？碳基蒸馏把机器学习里的训练、验证和存档机制带进日常学习。你可以随时追问、补基础，再回到原来的任务。AI 会记录哪些地方给过提示，并用新情境检验你能否独立完成。

## 快速开始

| 使用方式 | 如何开始 |
|---|---|
| 普通 AI 聊天 | 复制[单文件指令](Carbon-Distillation.txt)全文，末尾加上学习目标，发到同一个对话里。无需安装。 |
| 支持 Skill 的客户端 | 解压 [Skill 安装包](https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest/download/carbon-distillation.zip)，将 `carbon-distillation` 文件夹放入客户端的技能目录。新开会话，在 Codex 中用 `$carbon-distillation` 调用。 |

试着从一个具体的困难开始。

> 我读论文时能看懂实验结果，但常常判断不出它能不能支持作者的结论。今天有 20 分钟。先让我自己评一段，再根据我漏掉的地方带我练。

只想探索也可以。比如“我想试试同一段故事的不同写法，先别打分”。说“安静模式”可以收起常规训练日志。

## 训练总览

![训练控制器根据学习者的实际表现、所获帮助与能力缺口调整下一轮任务。学习状态可保存和恢复。](assets/overview-framework.png)

一次学习项目称为 **Run**。每次实际尝试记为一个 **Step**。追问、看示范和查进度都不增加步数。

假设你看到新模型准确率更高，就判断新方法更好。AI 提醒你检查两个模型的训练时长，你才发现它们用了不同的训练预算。接下来，这条记录会影响材料的选择。

| 样本用途 | AI 如何使用它 |
|---|---|
| **T · 训练** | 保留刚才的提示记录，让你修改原来的判断。 |
| **V · 验证** | 换一组实验，观察你会不会主动检查比较条件，再决定是否需要补练。 |
| **B · 独立评测** | 按约定的标准，用未参与练习或策略调整的材料验收。若中途获得相关提示，该样本转为练习。 |

你可以从任意阶段进入。已经会的内容可以跳过，达到约定目标就停。

## 常用操作

直接说你想做什么，或用下面的命令。若客户端占用了斜杠命令，可以输入“训练命令 /status”。

| 你想做什么 | 命令 |
|---|---|
| 开始学习、整理材料、调整预算 | `/init` · `/data` · `/config` |
| 补前置知识、返回主线、继续练习 | `/pretrain` · `/back` · `/train` |
| 查看现状、回顾每次尝试 | `/status` · `/log` |
| 验证进展、独立验收 | `/eval` · `/benchmark` |
| 用到实际任务中、回练薄弱项 | `/deploy` · `/replay` |
| 查看命令说明 | `/help` |

## 保存与续训

输入 `/pause`，保存返回的 JSON。在新对话里加载同一套指令，输入 `/resume` 并附上存档，就能接着上次未完成的任务继续。

想边练边存，用 `/checkpoint`。想从同一个起点尝试另一套策略，用 `/freeze`。恢复冻结快照会创建新分支，保留此前看过的材料和得到的提示。可以用[示例存档](references/checkpoint.example.json)试跑。

**存档由你保管。** 它可能包含作品片段和学习记录，请勿公开提交。不同平台不会自动同步。冻结只保留当时的记录，文件仍可编辑。

## 参与贡献

一道原创练习、一份训练配方，或一次训练失效的具体例子，都可以帮助改进这个项目。欢迎用虚构材料复现问题，参考[贡献指南](CONTRIBUTING.md)、[社区资源](community/README.md)和[方法卡模板](methods/README.md)。

<details>
<summary>协议、验证与版本说明</summary>

- [Skill 入口](SKILL.md) · [八阶段协议](references/lifecycle.md) · [训练调度](references/control.md) · [训练分析](references/analytics.md)
- [学习状态](references/state.md) · [Checkpoint JSON Schema v3](references/checkpoint.schema.json)
- [版本说明](CHANGELOG.md) · [对话测试场景](tests/scenarios.md)

公开测试版已做模拟对话和安装包检查。不同模型的执行效果可能有差异，长期学习效果仍待验证。存档格式校验只检查数据结构。

</details>
