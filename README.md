![Carbon Distillation · 碳基蒸馏](assets/creation-parchment.png)

<h1 align="center">这次，轮到我们来让自己蒸馏 AI！</h1>

<p align="center">
  <a href="https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/Anthony-Li-Anran/carbon-distillation?label=release&amp;color=283B66&amp;labelColor=42352F"></a>
  <a href="https://github.com/Anthony-Li-Anran/carbon-distillation/actions/workflows/check.yml"><img alt="Build checks" src="https://github.com/Anthony-Li-Anran/carbon-distillation/actions/workflows/check.yml/badge.svg?branch=main"></a>
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-986032?labelColor=42352F"></a>
  <a href="Carbon-Distillation.txt"><img alt="No runtime dependencies" src="https://img.shields.io/badge/dependencies-0-34685B?labelColor=42352F"></a>
</p>

<p align="center"><strong><a href="README.en.md">English</a>　·　<a href="Carbon-Distillation.txt">复制训练指令</a>　·　<a href="https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest/download/carbon-distillation.zip">下载 Skill</a>　·　<a href="https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new">分享蒸馏配方</a></strong></p>

<p align="center">AI 讲的时候，懂了。关掉对话框，第一步是啥来着？</p>

**Carbon Distillation（碳基蒸馏）** 把你变成那个正在训练的“碳基小模型”。你先试，AI 看你卡在哪儿，再决定该补基础、给提示，还是换个场景让你独立上手。

## 先练一轮

打开你平时用的 AI，复制[完整训练指令](Carbon-Distillation.txt)，在末尾加一句想学什么，一起发送。**不用安装，也不用记命令。**

**📚 期末还有三天，课件倒是一次没落，全下载了。**

```text
这是我的复习资料。先挑一个重点让我试试。
会的就跳过，卡住了再补基础。一次只练一个点。
```

有课件就一起发，没有也可以直接说科目和考试范围。

<details>
<summary>🎤 想练表达？脑子里一整套方案，开口只剩“然后……然后……”</summary>

```text
你当一个只有 30 秒的听众。听我讲完，告诉我你记住了什么。
先别替我改稿，让我自己再讲一遍。
```

</details>

<details>
<summary>✍️ 想写点东西，今天不想考试</summary>

```text
陪我试试怎么把同一个场景写得更有悬念。
我先写两句，你告诉我从哪里开始好奇。别打分，也别提前揭晓你的写法。
```

</details>

## 跑题了也能接着练

> **你**　等一下，为什么点单用 “I’d like”？<br>
> **AI**　它是 “I would like” 的缩写，点单时听起来更客气。回到刚才那家咖啡店，你还没告诉店员要不要加冰。<br>
> **你**　刚才那句是你教的。换个地方，这次别提示。<br>
> **AI**　好。你走进一家面包店，想买两个牛角包，其中一个单独装袋。你会怎么说？

| 直接跟 AI 说 | 接下来会发生什么 |
|---|---|
| “先补一下这个概念。” | 记下当前任务，补完基础再回来。 |
| “我到底哪儿还不会？” | 分开看独立完成的部分、用过的提示和还没试过的内容。 |
| “开安静模式。” | 收起常规日志，保留关键反馈。 |
| “今天先到这，给我存个档。” | 导出进度、已给的提示和下次接着练的内容。 |

> [!TIP]
> **换聊天也能续上。** 把存档整段复制到自己的笔记里。新聊天中贴上[训练指令](Carbon-Distillation.txt)和存档，说“从上次停下的地方继续”。附件可能需要重新上传，个人存档请自己保管。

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

<img align="right" width="88" src="assets/logo.png" alt="Carbon Distillation">

**不会写代码也能贡献，蒸糊了也算。** 点下面任意一项，填几句话就行。

- [**蒸馏经验 ↗**](https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new?title=%5B%E8%92%B8%E9%A6%8F%E7%BB%8F%E9%AA%8C%5D+&body=%2A%2A%E6%88%91%E7%BB%83%E7%9A%84%E6%98%AF%2A%2A%0A%0A%0A%2A%2A%E6%9C%80%E7%AE%A1%E7%94%A8%E7%9A%84%E4%B8%80%E6%8B%9B%2A%2A%0A%0A%0A%2A%2A%E5%90%8E%E6%9D%A5%E6%88%91%E8%83%BD%E7%8B%AC%E7%AB%8B%E5%81%9A%E5%88%B0%2A%2A%0A%0A)　哪种练法让你第一次关掉 AI 也能自己搞定？
- [**训练数据集 ↗**](https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new?title=%5B%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%E9%9B%86%5D+&body=%2A%2A%E9%80%82%E5%90%88%E8%B0%81%2A%2A%0A%0A%0A%2A%2A%E6%A0%B7%E4%BE%8B%E6%88%96%E9%93%BE%E6%8E%A5%2A%2A%0A%0A%0A%2A%2A%E6%9D%A5%E6%BA%90%E4%B8%8E%E4%BD%BF%E7%94%A8%E8%AE%B8%E5%8F%AF%2A%2A%0A%0A)　有一组专治“我以为我会了”的原创练习？
- [**炸炉实录 ↗**](https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new?title=%5B%E7%82%B8%E7%82%89%E5%AE%9E%E5%BD%95%5D+&body=%2A%2A%E6%88%91%E6%98%AF%E6%80%8E%E4%B9%88%E7%BB%83%E7%9A%84%2A%2A%0A%0A%0A%2A%2A%E5%93%AA%E9%87%8C%E7%BF%BB%E8%BD%A6%E4%BA%86%2A%2A%0A%0A%0A%2A%2A%E5%B8%8C%E6%9C%9B%E6%80%8E%E4%B9%88%E6%94%B9%2A%2A%0A%0A)　练了三天，AI 的解题水平突飞猛进，自己依然不会？

投稿会公开显示，请隐去个人信息，只分享有权公开的材料。

[贡献指南](CONTRIBUTING.md) · [社区资源](community/README.md) · [方法卡模板](methods/README.md)

<details>
<summary>协议、验证与版本说明</summary>

- [Skill 入口](SKILL.md) · [八阶段协议](references/lifecycle.md) · [训练调度](references/control.md) · [训练分析](references/analytics.md)
- [学习状态](references/state.md) · [Checkpoint JSON Schema v3](references/checkpoint.schema.json)
- [版本说明](CHANGELOG.md) · [对话测试场景](tests/scenarios.md)

公开测试版已做模拟对话和安装包检查。不同模型的执行效果可能有差异，长期学习效果仍待验证。存档格式校验只检查数据结构。

</details>
