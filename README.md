![Carbon Distillation · 碳基蒸馏](assets/creation-parchment.png)

<h1 align="center">这次，轮到我们来让自己蒸馏 AI！</h1>

<p align="center">
  <a href="https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/Anthony-Li-Anran/carbon-distillation?label=release&amp;color=283B66&amp;labelColor=42352F"></a>
  <a href="https://github.com/Anthony-Li-Anran/carbon-distillation/actions/workflows/check.yml"><img alt="Build checks" src="https://github.com/Anthony-Li-Anran/carbon-distillation/actions/workflows/check.yml/badge.svg?branch=main"></a>
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-986032?labelColor=42352F"></a>
  <a href="Carbon-Distillation.txt"><img alt="No runtime dependencies" src="https://img.shields.io/badge/dependencies-0-34685B?labelColor=42352F"></a>
</p>

<p align="center"><strong><a href="README.en.md">English</a>　·　<a href="Carbon-Distillation.txt">复制训练指令</a>　·　<a href="https://anthony-li-anran.github.io/carbon-distillation/">训练监控台</a>　·　<a href="https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest/download/carbon-distillation.zip">下载 Skill</a>　·　<a href="https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new">分享蒸馏配方</a></strong></p>

<p align="center"><em>AI 讲的时候，懂了。关掉对话框，第一步是啥来着？</em></p>

**把训练大模型的方法，拿来训练自己。** AI 当老师，你当那个靠吃饭、睡觉和偶尔顿悟来更新参数的碳基小模型。

比如，先看 AI 打个样（SFT），再让它顺着你的做法找出卡点（在策略蒸馏）。等你觉得自己无敌了，撤掉提示，换道新题。**这回轮到你生成了。**

## 🍵 开炉！你今天想练什么？

打开平时用的 AI，把[这份训练指令](Carbon-Distillation.txt)全文粘进聊天框。**先别按发送。** 在末尾写上你想学什么，或者挑一句下面的开场白，一起发出去。

### 🧬 给自己做一次 SFT，显卡用谁的？

用你平时聊天的 AI 就行。接上面的训练指令，复制这句就能试。

```text
/sft 练习把一段废话压成一句让人知道该干嘛的通知。你先打个样，然后换一段给我。别抢答。
```

**模拟一轮 · 训练样本由 AI 自拟**

> **AI · SFT · T1 → T2**　原文「考虑到最近大家都在搬工位，麻烦各位同事有空的话，在周五之前把旧门卡交给小林。」<br>
> 示范「请各位同事在周五前把旧门卡交给小林。」删客套，留住执行条件。轮到你了。<br>
> 「为了方便安排座位，还没选场次的同学，麻烦今天下午三点前在群里回复上午场或下午场。」<br>
>
> **你**　请大家今天下午三点前在群里回复上午场或下午场。<br>
>
> **AI · Step 1 · T2 · OPD**　时间、地点、选项都在。可是我昨天选过了，看到“大家”，我还得再报一次吗？只改开头试试。<br>
>
> **你**　请还没选场次的同学今天下午三点前在群里回复上午场或下午场。<br>
>
> **AI · Step 2 · T2 → V1**　这回我可以安心潜水了。第二稿有提示，下一条你自己来。下面是活动页的说明，请独立写一条提醒。<br>
> 「报名已结束。只有收到候补转正短信的人需要操作。系统将在今晚八点关闭确认入口，逾期名额自动释放。确认按钮在小程序的‘我的活动’里。」

这里 AI 从 **SFT** 切到了 **OPD**。它沿着你写的那句话，只挑出会让人多报一次的地方。改对了记作同一份练习的第二稿，新任务才看你能不能独立做到。

| 你想怎么练 | 让 AI 怎么教 | 快捷指令 |
|---|---|---|
| 连例子都看不懂 | 只补眼下缺的那块基础，回来接着练 | `/pretrain` |
| 拆开都会，合起来就废 | 单练卡住的衔接，再放回完整任务 | `/midtrain` |
| 答案看懂了，这一步怎么想到的 | 看一遍例解，下一例你来补关键一步，最后撤掉框架 | `/trace` |
| 上周会的东西好像离家出走了 | 先试新变式，卡住再回放旧难点 | `/replay` |
| 先给我打个样 | 示范一个，再换一个交给你 | `/sft` |
| 两个版本都对，该用哪个 | 对比偏好，换个受众再试，守住事实和安全边界 | `/align` |
| 这两种做法到底怎么选 | 对比取舍，改一个条件，看你会不会换招 | `/distill` |
| 我写了一半，别给我重写 | 沿着你的做法找到第一个关键分岔 | `/opd` |
| 结果对了，过程有点玄学 | 检查中间产物，找到哪一步开始靠运气 | `/process` |
| 让我自己试招 | 先说好怎样算赢，每次改一招，看效果和代价 | `/rl` |
| 怎么又栽了 | 翻训练记录，看看下轮该换什么练法 | `/analyze` |

默认自动选。想自己配方？看[训练方法卡](methods/README.md)。也可以把 `/resume` 和[这份存档](references/checkpoint.opd.json)一起发给已加载指令的 AI，接手上面那份写到一半的通知。

**分不清用哪招？** 直接说“我想在不看稿的情况下讲清我的项目，只有十分钟”。想看看自己卡在哪就用 `/eval`，想关掉提示验收就用 `/benchmark`。输入 `/help 全部` 可查完整命令。

### 同样错两次，怎么还给我分班了？

假设四次难度相近的独立练习，你和朋友都对了两次。

- **你**一碰到“仅限某些人”就写成“所有人”。AI 让你对比两条只差一个限定词的通知，找出什么时候能删。
- **朋友**总能说清规则，但有时漏时间，有时漏地点。AI 先看是不是赶时间，再让朋友试一次发出前自查，随后撤掉清单。
- **你俩**后来写通知都稳了，一换成邀请函又翻车。先核对难度，再换材料练迁移，少刷原题。

这就是从**偏差与方差的权衡**借来的思路。连续几次都在改善，才沿这个方向加难度（借鉴 Momentum）。哪一项忽上忽下，就把那一项的步子迈小点（借鉴 Adam）。这些是教学类比，没给你的脑子算梯度。

## 🍱 再来一份？挑个目标开练

**📚 期末还有三天。好消息，课件全下了。坏消息，知识还在下载文件夹里。**

```text
我还有三天考试。先挑一个重点让我试试，会的就跳过。
如果我只会背原题，换个问法抓我个现行。一次练一个点。
```

有课件就一起发。没有也行，告诉 AI 考什么、考到哪儿。

<details>
<summary>🎤 脑内演讲像 TED，开口只剩“然后……然后……”</summary>

```text
你是一个只肯听我讲 30 秒的人。等我讲完，复述你听到的重点。
如果咱俩说的压根不是一件事，先别替我改稿，让我再讲一次。
```

</details>

<details>
<summary>✍️ 想写悬疑，最大的悬念是我能不能写完</summary>

```text
我先写一个开头。你当读者，告诉我从哪一句开始想翻页，
又在哪一句想拿起手机。别替我续写，今天也别打分。
```

</details>

<details>
<summary>🧠 我连自己哪里不会都不知道，能练吗？</summary>

```text
我刚开始学【填个主题】，不知道从哪儿下手。
给我看一个学会后能做的小例子，再挑最简单的一环让我试试。
如果我说“完全看不懂”，请从那一环需要的基础开始教。
```

</details>

## ☕ 从点冰美式一路问到虚拟语气，我的咖啡呢？

> **你**　我想练英语点单。来杯冰美式，少冰。<br>
> **AI**　试着从 “I’d like…” 开始？<br>
> **你**　等下，为什么用 would？这是虚拟语气吗？<br>
> **AI**　这里的 “I’d like” 是 “I would like” 的缩写，点单时用来礼貌地说“我想要”。先记住这个用法就够了。<br>
> **你**　行，刚才练到哪了？<br>
> **AI**　你的冰美式还在柜台。**你还没跟店员说少冰。**

你可以放心追问。AI 会记下你从哪里岔出去、拿过哪些提示，回来时接着练。上面是一段示例对话。

## 🧪 本轮训练结果：店员会了，你呢？

![训练材料、控制器、学习活动与学习状态之间的反馈关系](assets/overview-framework.png)

同一句 “I’d like…”，跟读十遍很顺，店员一问 “For here or to go?” 就开始寻找字幕。于是，下一轮练什么，得看你**到底卡在哪一句**。

| 训练环节 | 咖啡店里发生了什么 |
|---|---|
| **训练 T** · 可以看小抄 | AI 示范怎么说少冰。你自己重新点一遍。 |
| **验证 V** · 把小抄翻过去 | 换杯饮料，你能说清要求，却接不住店员的追问。下一轮专练接话。 |
| **独立评测 B** · 换家店试试 | 去没练过的面包店，买两个牛角包，其中一个单独装袋。全程由你开口。 |

中途想求助？当然可以。拿到关键提示，这一回就算练习，之后另换新场景验收。**咖啡可以掺水，独立完成的记录不能。**

## 💤 碳基模型需要下班，怎么存档？

说一句 **“今天先到这，给我存个档。”** 把 AI 返回的整段文字复制到自己的笔记里。看见一堆大括号也别慌，那是给下一个 AI 看的。

新对话里贴上[训练指令](Carbon-Distillation.txt)和存档，再说 **“接着上次练。”** 原来的附件可能要重新上传。存档由你保管，里面可能有个人信息，别顺手发到公开评论区。

## 📊 碳基训练监控台（零依赖 · `/board`）

想把一堆大括号变成真正的「碳基 TensorBoard」？打开 [**在线训练监控台 ↗**](https://anthony-li-anran.github.io/carbon-distillation/)，粘贴整段 AI 对话或拖入 `checkpoint.json`（全部解析都在浏览器本地完成，绝不上传）：

- **诚实分轨，不造假百分比**：P0–P7 生命周期轨道、独立 vs 受助证据分轨统计、T/V/B 样本暴露与防泄漏提示、返回栈与未验证缺口一目了然。
- **血统分支与版本 Diff**：把多份导出与 `/freeze` 冻结件画成 `parent → id` 有向图，点击任意两节点对比证据增减与策略变化。
- **双主题 + 一键导出模型卡**：默认羊皮纸炼金实验台，右上角一键切换暗夜 TensorBoard；支持导出 **3:4 竖版（小红书/朋友圈）** 和 **16:9 横版（X/GitHub）** 高清 PNG 模型卡，内置「隐私脱敏」开关。
- **AI 宿主直接内嵌预览**：Skill 安装包内置零依赖 `tools/board.py` 与离线模板 `docs/index.html`。在 WorkBuddy、DeepSeek Harness、Codex、Claude Code 或 Antigravity 里说 `/board`（或运行 `python tools/board.py checkpoints/ -o checkpoints/carbon-board.html`），即可生成单文件 HTML 直接在宿主预览窗里看。

<details>
<summary>🎛️ 想亲手调参？展开看 Skill 安装和命令小抄</summary>

解压 [Skill 安装包](https://github.com/Anthony-Li-Anran/carbon-distillation/releases/latest/download/carbon-distillation.zip)，把 `carbon-distillation` 文件夹放进客户端的技能目录。在 Codex 新会话里输入 `$carbon-distillation`，后面接学习目标。

一个学习项目叫 **Run**，你实际尝试一次记一个 **Step**。看示范、问问题、查进度都不计步。反复打开训练日志，和反复打开冰箱一样，里面不会凭空多出东西。

| 你说人话 | AI 也认这些命令 |
|---|---|
| 开个新项目，看看我带了什么资料 | `/init` · `/data` |
| 原计划两小时，现在只剩二十分钟 | `/config` |
| 这一步我连题目都没看懂，先补基础 | `/pretrain` |
| 懂了，回主线继续 | `/back` · `/train` |
| 我到底会了什么？拿记录给我看 | `/status` · `/log` |
| 打开可视化训练面板或导出模型卡 | `/board` |
| 先摸个底，再来场独立测验 | `/eval` · `/benchmark` |
| 去真店里试试，回来再练卡住的地方 | `/deploy` · `/replay` |
| 边练边存、暂停存档、从存档继续 | `/checkpoint` · `/pause` · `/resume` |
| 留个快照，改天换套练法 | `/freeze` |
| 刚才那些命令我一个都没记住 | `/help` |

客户端占用了斜杠命令？直接说上面左栏的话就行。嫌日志太多，可以说“开安静模式”。

`/resume` 加载普通存档时继续原项目，加载冻结快照时开启新分支。已看过的材料和提示记录也会跟过去。毕竟，读档不能把人脑恢复出厂设置。可以拿[示例存档](references/checkpoint.example.json)试跑。

</details>

## ⚗️ 这位炼金术士，你蒸出什么了？

**不会写代码也能贡献，蒸糊了也算。** 点下面任意一项，填几句话就行。

- [**蒸馏经验 ↗**](https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new?title=%5B%E8%92%B8%E9%A6%8F%E7%BB%8F%E9%AA%8C%5D+&body=%2A%2A%E6%88%91%E7%BB%83%E7%9A%84%E6%98%AF%2A%2A%0A%0A%0A%2A%2A%E6%9C%80%E7%AE%A1%E7%94%A8%E7%9A%84%E4%B8%80%E6%8B%9B%2A%2A%0A%0A%0A%2A%2A%E5%90%8E%E6%9D%A5%E6%88%91%E8%83%BD%E7%8B%AC%E7%AB%8B%E5%81%9A%E5%88%B0%2A%2A%0A%0A)　哪种练法让你第一次关掉 AI 也能自己搞定？
- [**训练数据集 ↗**](https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new?title=%5B%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%E9%9B%86%5D+&body=%2A%2A%E9%80%82%E5%90%88%E8%B0%81%2A%2A%0A%0A%0A%2A%2A%E6%A0%B7%E4%BE%8B%E6%88%96%E9%93%BE%E6%8E%A5%2A%2A%0A%0A%0A%2A%2A%E6%9D%A5%E6%BA%90%E4%B8%8E%E4%BD%BF%E7%94%A8%E8%AE%B8%E5%8F%AF%2A%2A%0A%0A)　有一组专治“我以为我会了”的原创练习？
- [**炸炉实录 ↗**](https://github.com/Anthony-Li-Anran/carbon-distillation/issues/new?title=%5B%E7%82%B8%E7%82%89%E5%AE%9E%E5%BD%95%5D+&body=%2A%2A%E6%88%91%E6%98%AF%E6%80%8E%E4%B9%88%E7%BB%83%E7%9A%84%2A%2A%0A%0A%0A%2A%2A%E5%93%AA%E9%87%8C%E7%BF%BB%E8%BD%A6%E4%BA%86%2A%2A%0A%0A%0A%2A%2A%E5%B8%8C%E6%9C%9B%E6%80%8E%E4%B9%88%E6%94%B9%2A%2A%0A%0A)　练了三天，AI 的解题水平突飞猛进，自己依然不会？

投稿会公开显示，请隐去个人信息，只分享有权公开的材料。

[贡献指南](CONTRIBUTING.md) · [社区资源](community/README.md) · [方法卡模板](methods/README.md)

<details>
<summary>📜 想拆开炉子看看？训练协议、测试和版本说明</summary>

- [Skill 入口](SKILL.md) · [八阶段协议](references/lifecycle.md) · [训练调度](references/control.md) · [训练分析](references/analytics.md)
- [学习状态](references/state.md) · [Checkpoint JSON Schema v3](references/checkpoint.schema.json)
- [版本说明](CHANGELOG.md) · [对话测试场景](tests/scenarios.md)

目前做过模拟对话和安装包检查。不同 AI 执行同一份指令时可能有差异，长期学习效果仍待验证。存档校验能查出字段写错，查不出你有没有偷偷瞄答案。

</details>

---

<p align="center">
  <img src="assets/logo.png" width="144" alt="炼金术士正在蒸馏一枚 AI 芯片">
</p>

<p align="center"><em>祝大家都能顺利收敛，早日实现脱机推理。</em></p>
