/* Carbon Distillation Training Board — Official Bilingual v3 Demo Datasets
 *
 * Three curated scenarios grounded directly in README.md, README.en.md,
 * references/checkpoint.opd.json, and references/checkpoint.example.json.
 * Every object validates strictly against references/checkpoint.schema.json.
 */
(function (global) {
  "use strict";

  const DEMO_SETS = {
    zh: {
      coffee: {
        id: "coffee",
        checkpoints: [
          {
            format: "carbon-distillation",
            version: 3,
            id: "R1-s0-c1",
            kind: "export",
            label: "开炉基线",
            parent: null,
            run: "R1",
            status: "active",
            phase: "P0",
            step: 0,
            config: {
              goal: "关掉翻译软件，独立用英语点单并接住店员追问",
              criteria: "说清饮品与甜度/冰量，听懂并自然回应堂食或打包等追问",
              tools: "无字幕、不看提示卡",
              budget: "20分钟，自报耗时",
              changes: []
            },
            cursor: {
              main: "T 冰美式点单示范 → V 换饮品与追问 → B 陌生面包店盲测",
              stack: [],
              pending: "先试着开口点一杯少冰冰美式（I'd like…）",
              help: null,
              needs: []
            },
            data: {
              plan: "T 2 练习，V 2 独立验证，B 1 面包店盲测保留",
              actual: "已备好开场样本，尚无提交",
              reserve: "B1（面包店买牛角包情境族）隔离保留，未启用",
              samples: [
                "T1 自拟 咖啡店点冰美式少冰 未启用",
                "B1 自拟 面包店两个牛角包其中一个单独装袋 未启用"
              ]
            },
            evidence: {
              baseline: null,
              log: [],
              unknown: [
                "能否不看小抄完成主点单并说明少冰",
                "面对店员追问 For here or to go? 时能否独立接话"
              ]
            },
            strategy: {
              method: "SFT 开炉诊断",
              reason: "尚无独立口头记录，先从低成本冰美式点单开始观察",
              expect: "观察卡在句型起手、修饰词还是店员追问",
              next: "给出 T1 示范后，请用户独立重说一遍点单"
            }
          },
          {
            format: "carbon-distillation",
            version: 3,
            id: "R1-s2-c1",
            kind: "frozen",
            label: "虚拟语气岔路冻结",
            parent: "R1-s0-c1",
            run: "R1",
            status: "active",
            phase: "P2",
            step: 2,
            config: {
              goal: "关掉翻译软件，独立用英语点单并接住店员追问",
              criteria: "说清饮品与甜度/冰量，听懂并自然回应堂食或打包等追问",
              tools: "无字幕、不看提示卡",
              budget: "20分钟，已用约8分钟（自报）",
              changes: []
            },
            cursor: {
              main: "咖啡柜台点冰美式，补完少冰要求后转验证",
              stack: [
                "P4 | T1 柜台点单中：用户追问为什么用 would（是不是虚拟语气），已简答 I'd like 是礼貌缩写。你的冰美式还在柜台——还没跟店员说少冰。"
              ],
              pending: "T2 回到柜台：请连起来说出“来杯冰美式，少冰”。",
              help: "T1 示范 I'd like… 起手；插问解释 would 礼貌缩写；T2 提示补上 light ice",
              needs: []
            },
            data: {
              plan: "T 2 练习，V 2 独立验证，B 1 面包店盲测保留",
              actual: "T 2 已见（均含示范或提示），B 1 仍隔离",
              reserve: "B1（面包店牛角包情境族）隔离保留，未启用",
              samples: [
                "T1 自拟 咖啡店点冰美式 示范已见",
                "T2 自拟 咖啡店补少冰 已见，提示后完成",
                "B1 自拟 面包店两个牛角包其中一个单独装袋 未启用"
              ]
            },
            evidence: {
              baseline: "跟读 I'd like 很顺，但容易中途卡在语法解释上",
              log: [
                "1 T1 示范后 跟读 I'd like an iced Americano 顺畅，未带冰量",
                "2 T2 提示后 补上 with light ice，整句完整但依赖句型提示"
              ],
              unknown: [
                "撤掉提示后能否独立点完另一杯饮品",
                "面对店员追问 For here or to go? 时能否独立接话"
              ]
            },
            strategy: {
              method: "P2 短解释收口，准备 /back 回柜台主线",
              reason: "Step 1–2 均带提示；插问已解答，不再展开虚拟语气长讲",
              expect: "撤除提示换新饮品 V1，检查是否能独立点单并接追问",
              next: "冻结此快照以便试不同练法，主线发出 V1 独立验证"
            }
          },
          {
            format: "carbon-distillation",
            version: 3,
            id: "R1-s3-c1",
            kind: "export",
            label: "V1 遇追问卡壳",
            parent: "R1-s2-c1",
            run: "R1",
            status: "paused",
            phase: "P5",
            step: 3,
            config: {
              goal: "关掉翻译软件，独立用英语点单并接住店员追问",
              criteria: "说清饮品与甜度/冰量，听懂并自然回应堂食或打包等追问",
              tools: "无字幕、不看提示卡",
              budget: "20分钟，本轮暂停（自报）",
              changes: [
                "Step 2 后撤除所有提示，用新饮品 V1 检验真实接话"
              ]
            },
            cursor: {
              main: "主线停在 V1 暴露追问缺口，待下次专练接话",
              stack: [],
              pending: "下次恢复后专练店员追问（For here or to go? / Size? / Oat milk?）",
              help: "沿用 R1-s2-c1 的 T1/T2 提示记录（V1 本次无提示）",
              needs: []
            },
            data: {
              plan: "T 2，V 1 已独立试测，B 1 保持隔离",
              actual: "T 2 受助，V 1 独立首测暴露追问缺口，B 1 未启用",
              reserve: "B1（面包店牛角包情境族）保持隔离未泄题",
              samples: [
                "T1 自拟 咖啡店点冰美式 示范已见",
                "T2 自拟 咖啡店补少冰 已见，提示后完成",
                "V1 自拟 换点拿铁少糖（含追问） 已见",
                "B1 自拟 面包店两个牛角包其中一个单独装袋 未启用"
              ]
            },
            evidence: {
              baseline: "跟读 I'd like 很顺，但容易中途卡在语法解释上",
              log: [
                "1 T1 示范后 跟读 I'd like an iced Americano 顺畅，未带冰量",
                "2 T2 提示后 补上 with light ice，整句完整但依赖句型提示",
                "3 V1 独立 主点单顺畅说出饮品和少糖，但遇 For here or to go? 卡壳"
              ],
              unknown: [
                "面对店员追问 For here or to go? 时能否独立接话"
              ]
            },
            strategy: {
              method: "暂停保存 · 下轮切 /midtrain 专练追问衔接",
              reason: "Step 3 已证明主点单可独立完成，真正瓶颈在听懂并回应追问",
              expect: "先单独拆练常见追问再放回完整对话，最后启用 B1 盲测",
              next: "恢复后从店员三连追问切入，不重复刷 I'd like 句型"
            }
          },
          {
            format: "carbon-distillation",
            version: 3,
            id: "R2-s5-c1",
            kind: "export",
            label: "分支专练 → 面包店收敛",
            parent: "R1-s2-c1",
            run: "R2",
            status: "passed",
            phase: "P5",
            step: 5,
            config: {
              goal: "关掉翻译软件，独立用英语点单并接住店员追问",
              criteria: "说清饮品与甜度/冰量，听懂并自然回应堂食或打包等追问",
              tools: "无字幕、不看提示卡",
              budget: "从冻结件分叉，追加12分钟（自报）",
              changes: [
                "从 R1-s2-c1 分叉新建 R2，改用 /midtrain 专练追问与特殊要求衔接"
              ]
            },
            cursor: {
              main: "已完成面包店 B1 独立盲测",
              stack: [],
              pending: null,
              help: "继承 R1-s2-c1 帮助记录；R2 追加 T3 追问衔接提示（V2、B1 全程无提示）",
              needs: []
            },
            data: {
              plan: "T 3 追问专练，V 2 撤助验证，B 1 面包店盲测验收",
              actual: "T 3 受助，V 2 独立通过，B 1 独立盲测通过",
              reserve: "B1 已用于盲测验收并归档；后续复测需新情境族",
              samples: [
                "T1 自拟 咖啡店点冰美式 示范已见",
                "T2 自拟 咖啡店补少冰 已见，提示后完成",
                "T3 自拟 店员追问堂食与杯型 提示后完成",
                "V2 自拟 抹茶拿铁加燕麦奶含追问 已见",
                "B1 自拟 面包店两个牛角包其中一个单独装袋 已见"
              ]
            },
            evidence: {
              baseline: "跟读 I'd like 很顺，但容易中途卡在语法解释上",
              log: [
                "1 T1 示范后 跟读 I'd like an iced Americano 顺畅，未带冰量",
                "2 T2 提示后 补上 with light ice，整句完整但依赖句型提示",
                "3 T3 提示后 拆练 For here or to go? 与杯型追问，能准确回应打包",
                "4 V2 独立 新饮品点单自然回应热饮中杯与打包追问，无提示完成",
                "5 B1 独立 陌生面包店一次点出两个牛角包并要求其中一个单独装袋"
              ],
              unknown: []
            },
            strategy: {
              method: "/midtrain 衔接专练后独立盲测收敛",
              reason: "Step 4（V2）与 Step 5（B1）在跨店新情境均无提示独立达标",
              expect: "当前目标收敛；隔周可用 /replay 换药店或书店检查保持",
              next: "已达标，等待用户决定是否开启隔周 /replay"
            }
          }
        ]
      },
      notices: {
        id: "notices",
        checkpoints: [
          {
            format: "carbon-distillation",
            version: 3,
            id: "R1-s1-c1",
            kind: "frozen",
            label: "等第二稿",
            parent: null,
            run: "R1",
            status: "active",
            phase: "P4",
            step: 1,
            config: {
              goal: "压缩通知",
              criteria: "独立保留执行条件并删掉客套",
              tools: "不看范例",
              budget: null,
              changes: []
            },
            cursor: {
              main: "SFT 仿做后转新情境独立验证",
              stack: [],
              pending: "T2 原文：为了方便安排座位，还没选场次的同学，麻烦今天下午三点前在群里回复上午场或下午场。首稿：请大家今天下午三点前在群里回复上午场或下午场。待改开头。",
              help: "T1 示范删客套保留条件；T2 首稿后追问已报名者是否需重复报名",
              needs: []
            },
            data: {
              plan: "示范、仿做、撤助验证",
              actual: "T 2，用户提交 1 次",
              reserve: "尚未启用",
              samples: [
                "T1 自拟 门卡通知 示范已见",
                "T2 自拟 场次登记 已见，首稿后提示"
              ]
            },
            evidence: {
              baseline: null,
              log: [
                "1 T2 示范后 首稿保留时间渠道选项，扩大了受众"
              ],
              unknown: [
                "独立保留受众限定"
              ]
            },
            strategy: {
              method: "SFT 内嵌 OPD，等待局部修订",
              reason: "Step 1 大家扩大了受众，单次无趋势",
              expect: "修订保留受众限定，仍遗漏则对比两种受众",
              next: "等待 T2 第二稿，修正后撤助，用未见 V 验证"
            }
          },
          {
            format: "carbon-distillation",
            version: 3,
            id: "R1-s3-c1",
            kind: "export",
            label: "偏差：总扩大受众 → /distill",
            parent: "R1-s1-c1",
            run: "R1",
            status: "active",
            phase: "P4",
            step: 3,
            config: {
              goal: "压缩通知",
              criteria: "独立保留执行条件并删掉客套",
              tools: "不看范例",
              budget: "同题对照分支 A（偏差型错误）",
              changes: [
                "对比两条仅差一个受众限定词的通知，不继续刷同模板"
              ]
            },
            cursor: {
              main: "分班 A：系统性偏差，切 /distill 做最小正反例对照",
              stack: [],
              pending: "判断这两句何时能删“还没选场次的同学”：全员发 vs 仅未报名者发",
              help: "T1 示范；T2 首稿后追问已报名者是否需重复报名",
              needs: []
            },
            data: {
              plan: "减少模板重复，补 1 组受众边界对照",
              actual: "T 2，V 2 均独立完成（1 偏错 1 完整）",
              reserve: "保留邀请函跨情境样本，未启用",
              samples: [
                "T1 自拟 门卡通知 示范已见",
                "T2 自拟 场次登记 已见，首稿后提示",
                "V1 自拟 候补确认 已见",
                "V2 自拟 器材借还 已见"
              ]
            },
            evidence: {
              baseline: "易用“大家”代替限定人群以压缩字数",
              log: [
                "1 T2 示范后 首稿保留时间渠道选项，扩大了受众",
                "2 V1 独立 保留时间入口，仍把“仅收到短信者”写成大家",
                "3 V2 独立 全员通知正确保留时间、地点与动作"
              ],
              unknown: [
                "跨情境换邀请函时能否守住受众边界"
              ]
            },
            strategy: {
              method: "/distill 最小正反例对照",
              reason: "同向错误重复出现（偏差类比）：仅靠多练全员题无法修补限定误用",
              expect: "能自行说出删限定词的边界条件，再换陌生限定通知复测",
              next: "用一条全员 + 一条仅限子群的通知做对照，确认判断规则"
            }
          },
          {
            format: "carbon-distillation",
            version: 3,
            id: "R2-s3-c1",
            kind: "export",
            label: "波动：偶漏时间地点 → /process",
            parent: "R1-s1-c1",
            run: "R2",
            status: "active",
            phase: "P4",
            step: 3,
            config: {
              goal: "压缩通知",
              criteria: "独立保留执行条件并删掉客套",
              tools: "不看范例（练习阶段临时试发出前自查）",
              budget: "同题对照分支 B（波动型错误）",
              changes: [
                "固定难度与句长，先排查赶时间，再用 /process 检查中间产物"
              ]
            },
            cursor: {
              main: "分班 B：规则理解但执行波动，切 /process 试轻自查清单",
              stack: [],
              pending: "发通知前先用 4 项小清单核对：谁 / 做什么 / 何时 / 在哪，稳定后撤掉",
              help: "T1 示范；T2 首稿后追问已报名者是否需重复报名",
              needs: []
            },
            data: {
              plan: "保持同难度，加入临时自查再撤除",
              actual: "T 2，V 2 均独立完成（随机漏字段）",
              reserve: "保留邀请函跨情境样本，未启用",
              samples: [
                "T1 自拟 门卡通知 示范已见",
                "T2 自拟 场次登记 已见，首稿后提示",
                "V1 自拟 候补确认 已见",
                "V2 自拟 器材借还 已见"
              ]
            },
            evidence: {
              baseline: "能讲清压缩规则，但快写时偶发遗漏字段",
              log: [
                "1 T2 示范后 首稿保留时间渠道选项，扩大了受众",
                "2 V1 独立 受众准确，但漏写确认截止时间",
                "3 V2 独立 受众与时间准确，但漏写归还地点"
              ],
              unknown: [
                "撤掉发出前自查清单后能否稳定保留全部字段"
              ]
            },
            strategy: {
              method: "/process 发出前自查 → 稳定后撤检查点",
              reason: "规则已知但漏项位置随机（波动类比）：与分支 A 同分不同因，换 /process",
              expect: "先核对是否赶时间；若清单无改善则撤回并重查理解",
              next: "不加难度，先做一次不限时自查提交，随后撤除清单复测"
            }
          }
        ]
      },
      example: {
        id: "example",
        checkpoints: [
          {
            format: "carbon-distillation",
            version: 3,
            id: "R1-s2-c1",
            kind: "frozen",
            label: "基础复查前",
            parent: null,
            run: "R1",
            status: "active",
            phase: "P2",
            step: 2,
            config: {
              goal: "独立比较不同方案的单位成本",
              criteria: "新情境中统一单位并给出正确选择",
              tools: "纸笔",
              budget: "20分钟，耗时未知",
              changes: []
            },
            cursor: {
              main: "比较两个采购方案",
              stack: [
                "P3 | T1 甲3千克24元，乙500克5元，选单位成本较低者。已提示统一单位。"
              ],
              pending: "V1 2升12元，750毫升6元，哪种单位成本更低？说明依据。",
              help: "无",
              needs: []
            },
            data: {
              plan: "先补单位换算，再做独立验证",
              actual: "T 2，V 1 已发未答",
              reserve: "保留不同情境族，未启用",
              samples: [
                "T1 用户提供 采购 已见",
                "T2 自拟 换算 已见",
                "V1 自拟 容量 已发未答"
              ]
            },
            evidence: {
              baseline: "只看总价",
              log: [
                "1 T1 独立 直接选总价较低者",
                "2 T2 提示后 能将千克换算为克"
              ],
              unknown: [
                "跨单位独立比较"
              ]
            },
            strategy: {
              method: "单位换算练习",
              reason: "Step 1 忽略数量差异",
              expect: "撤掉提示后能统一单位",
              next: "等 V1 提交，通过后回 T1，原题保持辅助标记"
            }
          }
        ]
      }
    },
    en: {
      coffee: {
        id: "coffee",
        checkpoints: [
          {
            format: "carbon-distillation",
            version: 3,
            id: "R1-s0-c1",
            kind: "export",
            label: "Baseline",
            parent: null,
            run: "R1",
            status: "active",
            phase: "P0",
            step: 0,
            config: {
              goal: "Order in English and handle barista follow-ups without translation apps",
              criteria: "State drink and ice/sweetness preferences, then respond naturally to follow-up questions",
              tools: "No subtitles or cheat sheet",
              budget: "20 min, self-reported",
              changes: []
            },
            cursor: {
              main: "T iced Americano demo → V drink swap & follow-up → B bakery benchmark",
              stack: [],
              pending: "Try ordering an iced Americano with light ice (I'd like…)",
              help: null,
              needs: []
            },
            data: {
              plan: "T 2 practice, V 2 validation, B 1 isolated bakery holdout",
              actual: "Opening sample ready, zero submissions yet",
              reserve: "B1 (bakery croissant family) isolated and unseen",
              samples: [
                "T1 synthetic Cafe iced Americano light ice unseen",
                "B1 synthetic Bakery two croissants one wrapped separately unseen"
              ]
            },
            evidence: {
              baseline: null,
              log: [],
              unknown: [
                "Can order a drink with light ice without hints",
                "Can respond to 'For here or to go?' independently"
              ]
            },
            strategy: {
              method: "SFT opening check",
              reason: "No independent spoken attempt recorded yet",
              expect: "Spot whether friction is phrasing, modifiers, or follow-up questions",
              next: "Show T1 example, then wait for learner's own attempt"
            }
          },
          {
            format: "carbon-distillation",
            version: 3,
            id: "R1-s2-c1",
            kind: "frozen",
            label: "Grammar Detour Frozen",
            parent: "R1-s0-c1",
            run: "R1",
            status: "active",
            phase: "P2",
            step: 2,
            config: {
              goal: "Order in English and handle barista follow-ups without translation apps",
              criteria: "State drink and ice/sweetness preferences, then respond naturally to follow-up questions",
              tools: "No subtitles or cheat sheet",
              budget: "20 min, ~8 min spent (self-reported)",
              changes: []
            },
            cursor: {
              main: "Return to the coffee counter and finish the light-ice request",
              stack: [
                "P4 | T1 at counter: asked whether 'would' is conditional; answered briefly ('I'd like' is a polite shortcut). You're back at the counter — you still haven't asked for light ice."
              ],
              pending: "T2 back at the counter: say the full iced Americano + light ice order.",
              help: "T1 demo 'I'd like…'; detour clarified 'would'; T2 hinted 'light ice'",
              needs: []
            },
            data: {
              plan: "T 2 practice, V 2 validation, B 1 isolated bakery holdout",
              actual: "T 2 seen (both assisted), B 1 still isolated",
              reserve: "B1 (bakery croissant family) isolated and unseen",
              samples: [
                "T1 synthetic Cafe iced Americano demo seen",
                "T2 synthetic Cafe light ice add-on seen with hint",
                "B1 synthetic Bakery two croissants one wrapped separately unseen"
              ]
            },
            evidence: {
              baseline: "Fluent repeating 'I'd like', easily sidetracked into grammar questions",
              log: [
                "1 T1 after demo repeated 'I'd like an iced Americano', omitted ice level",
                "2 T2 after hint added 'with light ice' — full sentence with prompt scaffold"
              ],
              unknown: [
                "Can order a different drink without hints",
                "Can respond to 'For here or to go?' independently"
              ]
            },
            strategy: {
              method: "Close P2 detour cleanly and /back to counter",
              reason: "Both steps so far used scaffolding; grammar detour answered",
              expect: "Remove hints on V1 to see whether follow-up questions stall flow",
              next: "Freeze here to allow branching; send fresh V1 validation"
            }
          },
          {
            format: "carbon-distillation",
            version: 3,
            id: "R1-s3-c1",
            kind: "export",
            label: "Stalled on Follow-up",
            parent: "R1-s2-c1",
            run: "R1",
            status: "paused",
            phase: "P5",
            step: 3,
            config: {
              goal: "Order in English and handle barista follow-ups without translation apps",
              criteria: "State drink and ice/sweetness preferences, then respond naturally to follow-up questions",
              tools: "No subtitles or cheat sheet",
              budget: "20 min, paused for today (self-reported)",
              changes: [
                "After Step 2, removed all hints for fresh drink validation V1"
              ]
            },
            cursor: {
              main: "Main line paused after V1 exposed a follow-up gap",
              stack: [],
              pending: "Next session: drill barista follow-ups (For here or to go? / Size? / Oat milk?)",
              help: "Inherited T1/T2 hints from R1-s2-c1 (V1 had no hints)",
              needs: []
            },
            data: {
              plan: "T 2, V 1 independent check, B 1 holdout",
              actual: "T 2 assisted, V 1 independent exposed follow-up gap, B 1 unseen",
              reserve: "B1 (bakery croissant family) untouched",
              samples: [
                "T1 synthetic Cafe iced Americano demo seen",
                "T2 synthetic Cafe light ice add-on seen with hint",
                "V1 synthetic Latte less sweet with follow-up seen",
                "B1 synthetic Bakery two croissants one wrapped separately unseen"
              ]
            },
            evidence: {
              baseline: "Fluent repeating 'I'd like', easily sidetracked into grammar questions",
              log: [
                "1 T1 after demo repeated 'I'd like an iced Americano', omitted ice level",
                "2 T2 after hint added 'with light ice' — full sentence with prompt scaffold",
                "3 V1 independent ordered latte less sweet smoothly, stalled on 'For here or to go?'"
              ],
              unknown: [
                "Can respond to 'For here or to go?' independently"
              ]
            },
            strategy: {
              method: "Paused · switch to /midtrain for follow-up transitions",
              reason: "Step 3 proves main order works independently; bottleneck is the follow-up turn",
              expect: "Practice follow-up turns in isolation before re-integrating and running B1",
              next: "Resume directly on 3 rapid barista follow-ups — stop drilling 'I'd like'"
            }
          },
          {
            format: "carbon-distillation",
            version: 3,
            id: "R2-s5-c1",
            kind: "export",
            label: "Branch Replay → Bakery Pass",
            parent: "R1-s2-c1",
            run: "R2",
            status: "passed",
            phase: "P5",
            step: 5,
            config: {
              goal: "Order in English and handle barista follow-ups without translation apps",
              criteria: "State drink and ice/sweetness preferences, then respond naturally to follow-up questions",
              tools: "No subtitles or cheat sheet",
              budget: "Branched from frozen snapshot, +12 min (self-reported)",
              changes: [
                "Branched R2 from frozen R1-s2-c1 to run /midtrain on follow-up turns"
              ]
            },
            cursor: {
              main: "Completed blind bakery benchmark B1",
              stack: [],
              pending: null,
              help: "Inherited R1-s2-c1 hints; added T3 follow-up drill hint (V2 & B1 unassisted)",
              needs: []
            },
            data: {
              plan: "T 3 follow-up drill, V 2 validation, B 1 bakery benchmark",
              actual: "T 3 assisted, V 2 independent pass, B 1 independent blind pass",
              reserve: "B1 archived after blind pass; use a fresh family for delayed replay",
              samples: [
                "T1 synthetic Cafe iced Americano demo seen",
                "T2 synthetic Cafe light ice add-on seen with hint",
                "T3 synthetic Barista follow-up turns seen with hint",
                "V2 synthetic Matcha oat milk with follow-up seen",
                "B1 synthetic Bakery two croissants one wrapped separately seen"
              ]
            },
            evidence: {
              baseline: "Fluent repeating 'I'd like', easily sidetracked into grammar questions",
              log: [
                "1 T1 after demo repeated 'I'd like an iced Americano', omitted ice level",
                "2 T2 after hint added 'with light ice' — full sentence with prompt scaffold",
                "3 T3 after hint practiced 'For here or to go?' and cup size responses",
                "4 V2 independent handled hot medium oat matcha order and to-go follow-up with no hint",
                "5 B1 independent entered unfamiliar bakery, ordered two croissants with one wrapped separately"
              ],
              unknown: []
            },
            strategy: {
              method: "/midtrain transition drill → blind benchmark pass",
              reason: "Both V2 (Step 4) and B1 (Step 5) passed unassisted across new venues",
              expect: "Short-term goal converged; revisit next week via /replay at a new venue",
              next: "Passed — waiting for learner to pick a delayed /replay scenario"
            }
          }
        ]
      },
      notices: {
        id: "notices",
        checkpoints: [
          {
            format: "carbon-distillation",
            version: 3,
            id: "R1-s1-c1",
            kind: "frozen",
            label: "Waiting for draft 2",
            parent: null,
            run: "R1",
            status: "active",
            phase: "P4",
            step: 1,
            config: {
              goal: "Compress rambling announcements into one actionable line",
              criteria: "Drop pleasantries while keeping execution conditions intact",
              tools: "No examples",
              budget: null,
              changes: []
            },
            cursor: {
              main: "SFT imitation → fresh validation without hints",
              stack: [],
              pending: "T2 source: 'Anyone who hasn’t chosen a session yet should reply in the group chat by 3 pm today.' Draft 1: 'Everyone, reply by 3 pm today.' Revise opening.",
              help: "T1 demo dropped pleasantries; T2 draft 1 received a question about duplicate sign-ups",
              needs: []
            },
            data: {
              plan: "Demo, imitate, remove scaffolding",
              actual: "T 2, 1 learner submission",
              reserve: "Not yet used",
              samples: [
                "T1 synthetic Keycard notice demo seen",
                "T2 synthetic Session signup seen with hint"
              ]
            },
            evidence: {
              baseline: null,
              log: [
                "1 T2 after demo kept deadline and options, widened audience to everyone"
              ],
              unknown: [
                "Keep audience qualifiers independently"
              ]
            },
            strategy: {
              method: "OPD inside SFT, waiting for draft 2",
              reason: "Step 1 widened the audience; single sample shows no trend yet",
              expect: "Draft 2 preserves qualifier; otherwise contrast two audiences",
              next: "Wait for T2 draft 2, then validate on unseen V"
            }
          },
          {
            format: "carbon-distillation",
            version: 3,
            id: "R1-s3-c1",
            kind: "export",
            label: "Bias: Over-broad Audience → /distill",
            parent: "R1-s1-c1",
            run: "R1",
            status: "active",
            phase: "P4",
            step: 3,
            config: {
              goal: "Compress rambling announcements into one actionable line",
              criteria: "Drop pleasantries while keeping execution conditions intact",
              tools: "No examples",
              budget: "Branch A (systematic bias)",
              changes: [
                "Switch to minimal contrast pair differing by a single qualifier"
              ]
            },
            cursor: {
              main: "Branch A: systematic bias — /distill boundary pair",
              stack: [],
              pending: "Compare when 'only people who haven’t signed up' may vs. may not be removed",
              help: "T1 demo; T2 draft 1 follow-up question",
              needs: []
            },
            data: {
              plan: "Reduce template drilling, add 1 boundary contrast",
              actual: "T 2, V 2 independent (1 systematic miss, 1 clean)",
              reserve: "Invitation transfer family kept unseen",
              samples: [
                "T1 synthetic Keycard notice demo seen",
                "T2 synthetic Session signup seen with hint",
                "V1 synthetic Waitlist offer seen",
                "V2 synthetic Equipment return seen"
              ]
            },
            evidence: {
              baseline: "Defaults to 'everyone' when shortening notices",
              log: [
                "1 T2 after demo kept deadline and options, widened audience to everyone",
                "2 V1 independent kept time and button, still replaced waitlist-only with 'everyone'",
                "3 V2 independent handled all-hands equipment notice accurately"
              ],
              unknown: [
                "Generalization to invitations with subgroup qualifiers"
              ]
            },
            strategy: {
              method: "/distill minimal contrast pair",
              reason: "Repeated directional error (bias analogy) — more all-hands drills won't fix qualifiers",
              expect: "Learner states qualifier boundary rule, then passes unseen subgroup notice",
              next: "Present one all-hands + one subgroup notice side by side"
            }
          },
          {
            format: "carbon-distillation",
            version: 3,
            id: "R2-s3-c1",
            kind: "export",
            label: "Variance: Dropping Details → /process",
            parent: "R1-s1-c1",
            run: "R2",
            status: "active",
            phase: "P4",
            step: 3,
            config: {
              goal: "Compress rambling announcements into one actionable line",
              criteria: "Drop pleasantries while keeping execution conditions intact",
              tools: "No examples (temporary pre-send checklist)",
              budget: "Branch B (execution variance)",
              changes: [
                "Hold difficulty steady, check time pressure, test /process checklist"
              ]
            },
            cursor: {
              main: "Branch B: rule understood, execution fluctuates — /process",
              stack: [],
              pending: "Run a 4-item check (Who / Action / When / Where) before sending, then fade it",
              help: "T1 demo; T2 draft 1 follow-up question",
              needs: []
            },
            data: {
              plan: "Hold difficulty constant, add temporary check then remove",
              actual: "T 2, V 2 independent (different detail dropped each time)",
              reserve: "Invitation transfer family kept unseen",
              samples: [
                "T1 synthetic Keycard notice demo seen",
                "T2 synthetic Session signup seen with hint",
                "V1 synthetic Waitlist offer seen",
                "V2 synthetic Equipment return seen"
              ]
            },
            evidence: {
              baseline: "Knows the rule, drops random fields when rushing",
              log: [
                "1 T2 after demo kept deadline and options, widened audience to everyone",
                "2 V1 independent nailed audience qualifier, dropped the 8 pm deadline",
                "3 V2 independent kept audience and deadline, dropped return location"
              ],
              unknown: [
                "Stability after removing the pre-send checklist"
              ]
            },
            strategy: {
              method: "/process pre-send check → fade scaffold",
              reason: "Same score as Branch A, different cause (variance analogy) — pick /process",
              expect: "Check pacing first; remove checklist once all 4 fields hold across samples",
              next: "Run one unhurried checked draft, then test again with checklist removed"
            }
          }
        ]
      },
      example: {
        id: "example",
        checkpoints: [
          {
            format: "carbon-distillation",
            version: 3,
            id: "R1-s2-c1",
            kind: "frozen",
            label: "Before basics check",
            parent: null,
            run: "R1",
            status: "active",
            phase: "P2",
            step: 2,
            config: {
              goal: "Compare unit costs of two purchase options independently",
              criteria: "Normalize units in a fresh scenario and pick the lower unit cost",
              tools: "Paper and pen",
              budget: "20 min, actual time unknown",
              changes: []
            },
            cursor: {
              main: "Compare two procurement options",
              stack: [
                "P3 | T1 Option A: 3 kg for ¥24 vs Option B: 500 g for ¥5. Hint given: normalize units."
              ],
              pending: "V1 2 L for ¥12 vs 750 mL for ¥6 — which has the lower unit cost and why?",
              help: "None",
              needs: []
            },
            data: {
              plan: "Patch unit conversion first, then validate independently",
              actual: "T 2, V 1 sent unanswered",
              reserve: "Different scenario family reserved, unseen",
              samples: [
                "T1 user procurement seen",
                "T2 synthetic conversion seen",
                "V1 synthetic volume pending"
              ]
            },
            evidence: {
              baseline: "Only compared total price",
              log: [
                "1 T1 independent picked the lower total price directly",
                "2 T2 after hint converted kilograms to grams correctly"
              ],
              unknown: [
                "Independent cross-unit comparison"
              ]
            },
            strategy: {
              method: "Unit conversion drill",
              reason: "Step 1 ignored quantity difference",
              expect: "Normalizes units without hints",
              next: "Wait for V1 submission; once passed, return to T1 keeping assisted tag"
            }
          }
        ]
      }
    }
  };

  global.CD_DEMO = DEMO_SETS;
})(window);
