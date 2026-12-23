![Carbon Distillation · 碳基蒸馏](assets/creation-parchment.png)

# <img src="assets/logo.png" width="42" height="42" align="absmiddle" alt=""> Carbon Distillation · 碳基蒸馏

[English](README.en.md) · [复制普通聊天版](Carbon-Distillation.txt) · [下载 Skill](https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest/download/carbon-distillation.zip) · [MIT](LICENSE)

**这次，轮到我们来让自己蒸馏 AI！**

> AI 讲的时候：懂了。<br>
> 关掉对话框：第一步是啥来着？

以前看别人蒸馏大模型，这回你就是那个**碳基小模型**。你带着想学的东西来，AI 陪你练，卡住时给一点提示，练会了就撤。最后换个没见过的场景，看看你能不能自己搞定。

## 打开你平时用的 AI，就能开练

1. 打开 [这份训练指令](Carbon-Distillation.txt)，点右上角的复制按钮，把全文粘进聊天框，先别发送。
2. 在末尾加一句你想学什么，一起发出去。下面挑一句改改就能用。

**📚 期末还有三天，课件倒是一次没落，全下载了。**

```text
这是我的复习资料。先挑一个重点让我试试，会的就跳过，卡住了再补基础。一次只练一个点。
```

记得把手头的资料一起发过去。没有资料也行，告诉 AI 科目和考试范围。

**🎤 脑子里有一整套方案，开口只剩“然后……然后……”。**

```text
我想练习把一件事讲清楚。你当一个只有 30 秒的听众，听我讲完，告诉我你记住了什么。先别替我改稿，让我自己再讲一遍。
```

**✍️ 想写点东西，今天不想考试。**

```text
陪我试试怎么把同一个场景写得更有悬念。我先写两句，你告诉我从哪里开始好奇。别打分，也别提前揭晓你的写法。
```

## 聊着聊着跑题了，怎么办？

假设你正在练英语点单，突然纠结起了语法。

> **你**　等一下，为什么这里用 “I’d like”？<br>
> **AI**　这里的 “I’d like” 是 “I would like” 的缩写，点单时听起来更客气。回到刚才那家咖啡店，你还没告诉店员要不要加冰。<br>
> **你**　刚才那句是你教的。换个地方，这次别提示。<br>
> **AI**　好，刚才那次记作有提示的练习。现在你进了一家面包店，想买两个牛角包，其中一个单独装袋。你会怎么说？

**“回主线”“先给点提示”“我到底哪儿还不会”** 都可以直接说。嫌训练日志太多，就说“开安静模式”。

## 今天先练到这，明天怎么接上？

说 **“暂停，给我一份存档”**，把 AI 返回的那整段文字复制到自己的笔记里。里面有你的进度、拿过的提示，还有没做完的事。

换对话或换 AI 时，先贴回[训练指令](Carbon-Distillation.txt)，再贴上存档，说 **“从上次停下的地方继续”**。存档不会自动同步，原来的附件可能也要重新上传。存档里可能有你的作品和个人信息，请自己保管。

## 训练总览

![训练控制器根据学习者的实际表现、所获帮助与能力缺口调整下一轮任务。学习状态可保存和恢复。](assets/overview-framework.png)

图里的三类材料各有用途。**训练（T）** 可以边看示范边修改，**验证（V）** 用来决定接下来练什么，**独立评测（B）** 留到最后检验能不能自己完成。评测中拿了关键提示，这一项就转为练习，另换新任务验收。

<details>
<summary>已经在用 Skill？展开看安装方法、命令和存档选项</summary>

解压 [Skill 安装包](https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest/download/carbon-distillation.zip)，将 `carbon-distillation` 文件夹放入客户端的技能目录。在 Codex 新会话中输入 `$carbon-distillation`，后面接学习目标。

一个学习项目称为 **Run**。每次实际尝试记为一个 **Step**，追问、看示范和查进度不计步。客户端占用斜杠命令时，可以说“训练命令 /status”。

| 你想做什么 | 命令 |
|---|---|
| 开始学习、整理材料、调整预算 | `/init` · `/data` · `/config` |
| 补前置知识、返回主线、继续练习 | `/pretrain` · `/back` · `/train` |
| 查看现状、回顾每次尝试 | `/status` · `/log` |
| 验证进展、独立验收 | `/eval` · `/benchmark` |
| 用到实际任务中、回练薄弱项 | `/deploy` · `/replay` |
| 查看命令说明 | `/help` |
| 导出、暂停、冻结、恢复 | `/checkpoint` · `/pause` · `/freeze` · `/resume` |

`/checkpoint` 导出 JSON 后继续训练，`/pause` 导出后暂停。用 `/resume` 加载普通存档会接着原项目训练，加载 `/freeze` 生成的快照会新建分支，保留此前的接触和提示记录。可用[示例存档](references/checkpoint.example.json)试跑。

</details>

## ⚗️ 这位炼金术士，你蒸出什么了？

欢迎来交配方。**不会写代码也能贡献，蒸糊了也算。**

- **蒸馏经验**　你让 AI 陪你练了什么？哪句话、哪种练法，让你第一次关掉对话框也能自己搞定？
- **训练数据集**　攒了一组原创练习、容易混淆的例子，或是专治“我以为我会了”的变式题？附上适合谁、怎么用、能否转载就好。
- **炸炉实录**　练了三天，AI 的解题水平突飞猛进，自己依然不会。把翻车过程讲出来，大家一起找找是哪一步出了问题。

[分享我的蒸馏经验或数据集 →](https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new)　直接用大白话写就行。记得隐去个人信息，只分享有权公开的材料。

[贡献指南](CONTRIBUTING.md) · [社区资源](community/README.md) · [方法卡模板](methods/README.md)

<details>
<summary>协议、验证与版本说明</summary>

- [Skill 入口](SKILL.md) · [八阶段协议](references/lifecycle.md) · [训练调度](references/control.md) · [训练分析](references/analytics.md)
- [学习状态](references/state.md) · [Checkpoint JSON Schema v3](references/checkpoint.schema.json)
- [版本说明](CHANGELOG.md) · [对话测试场景](tests/scenarios.md)

公开测试版已做模拟对话和安装包检查。不同模型的执行效果可能有差异，长期学习效果仍待验证。存档格式校验只检查数据结构。

</details>
