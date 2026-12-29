/* Carbon Distillation Training Board — Built-in Valid v3 Demo Datasets */
(function (global) {
  "use strict";

  const DEMO_SETS = {
    branch: {
      id: "branch",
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
            goal: "独立把冗长活动通知压缩为一条可执行短句",
            criteria: "删掉客套，保留受众限定、截止时间、动作与入口",
            tools: "不看范例",
            budget: "25分钟，自报耗时",
            changes: []
          },
          cursor: {
            main: "SFT 示范 → OPD 局部修订 → V 独立验证 → B 盲测",
            stack: [],
            pending: "先看 T1 示范，再独立压缩 T2 通知",
            help: null,
            needs: []
          },
          data: {
            plan: "T 2 示范仿做，V 1 撤助验证，B 1 陌生情境保留",
            actual: "T 1 已备好，尚无提交",
            reserve: "保留 B1（候补确认情境族），未启用",
            samples: [
              "T1 自拟 门卡通知 未启用",
              "B1 自拟 候补转正确认 未启用"
            ]
          },
          evidence: {
            baseline: null,
            log: [],
            unknown: [
              "能否在不扩大受众的情况下删除客套",
              "能否在陌生情境独立保留全部执行条件"
            ]
          },
          strategy: {
            method: "SFT 示范准备",
            reason: "尚无独立尝试，先提供最小合格范例",
            expect: "仿做时至少保留时间与动作条件",
            next: "展示 T1 门卡通知示范，发出 T2 等待首稿"
          }
        },
        {
          format: "carbon-distillation",
          version: 3,
          id: "R1-s2-c1",
          kind: "frozen",
          label: "撤助前冻结",
          parent: "R1-s0-c1",
          run: "R1",
          status: "active",
          phase: "P4",
          step: 2,
          config: {
            goal: "独立把冗长活动通知压缩为一条可执行短句",
            criteria: "删掉客套，保留受众限定、截止时间、动作与入口",
            tools: "不看范例",
            budget: "25分钟，已用约10分钟（自报）",
            changes: []
          },
          cursor: {
            main: "SFT 仿做后转陌生情境独立验证",
            stack: [
              "P4 | T2 原文含「还没选场次的同学」限定，首稿扩大成「大家」，已追问后果。"
            ],
            pending: "V1 报名已结束。只有收到候补转正短信的人需要操作。今晚八点关闭确认入口，按钮在小程序「我的活动」里。",
            help: "T1 示范删客套；T2 首稿后追问已报名者是否需重复报名",
            needs: []
          },
          data: {
            plan: "T 2 示范仿做，V 1 撤助验证，B 1 陌生情境保留",
            actual: "T 2 已练，V 1 已发未答",
            reserve: "B1（设备借还情境族）隔离保留，未启用",
            samples: [
              "T1 自拟 门卡通知 示范已见",
              "T2 自拟 场次登记 已见，首稿后提示",
              "V1 自拟 候补转正 已发未答",
              "B1 自拟 设备归还 未启用"
            ]
          },
          evidence: {
            baseline: "倾向用「大家」泛化受众以缩短句长",
            log: [
              "1 T2 示范后 首稿保留时间渠道选项，但把受众扩大成大家",
              "2 T2 提示后 第二稿恢复「还没选场次的同学」限定"
            ],
            unknown: [
              "无提示下能否独立保留受众限定",
              "陌生情境下是否漏掉入口位置"
            ]
          },
          strategy: {
            method: "SFT 内嵌 OPD，准备撤助验证",
            reason: "Step 1 出现受众扩大，Step 2 提示后修正，尚无独立证据",
            expect: "V1 独立保留限定与入口；若再漏受众则切 /distill 做对照",
            next: "等待 V1 独立提交，再决定回主线或做受众对照"
          }
        },
        {
          format: "carbon-distillation",
          version: 3,
          id: "R1-s3-c1",
          kind: "export",
          label: "主线验证后",
          parent: "R1-s2-c1",
          run: "R1",
          status: "paused",
          phase: "P5",
          step: 3,
          config: {
            goal: "独立把冗长活动通知压缩为一条可执行短句",
            criteria: "删掉客套，保留受众限定、截止时间、动作与入口",
            tools: "不看范例",
            budget: "25分钟，预算暂耗尽（自报）",
            changes: [
              "Step 2 后约定 V1 全程无提示独立作答"
            ]
          },
          cursor: {
            main: "主线停在 V1 独立复核后，等待 B1 验收",
            stack: [],
            pending: "准备在下次新情境中启用 B1 设备归还通知进行盲测",
            help: "T1 示范与 T2 提示（V1 无提示）",
            needs: []
          },
          data: {
            plan: "T 2，V 1，B 1",
            actual: "T 2，V 1 独立完成，B 1 待启用",
            reserve: "B1（设备归还情境族）保持隔离未泄题",
            samples: [
              "T1 自拟 门卡通知 示范已见",
              "T2 自拟 场次登记 已见，首稿后提示",
              "V1 自拟 候补转正 已见（无提示完成）",
              "B1 自拟 设备归还 未启用"
            ]
          },
          evidence: {
            baseline: "倾向用「大家」泛化受众以缩短句长",
            log: [
              "1 T2 示范后 首稿保留时间渠道选项，但把受众扩大成大家",
              "2 T2 提示后 第二稿恢复「还没选场次的同学」限定",
              "3 V1 独立 保留「收到候补短信者」限定与今晚八点截止，但漏写入口路径"
            ],
            unknown: [
              "陌生情境下是否漏掉入口位置"
            ]
          },
          strategy: {
            method: "暂停保存 · 待切 /process 查字段漏项",
            reason: "Step 3 已独立守住受众限定，但漏掉「我的活动」入口",
            expect: "下轮先用轻自查清单核对四个要素再撤掉清单",
            next: "恢复后先补一次入口位置对照，再启用 B1"
          }
        },
        {
          format: "carbon-distillation",
          version: 3,
          id: "R2-s4-c1",
          kind: "export",
          label: "分支盲测收敛",
          parent: "R1-s2-c1",
          run: "R2",
          status: "passed",
          phase: "P5",
          step: 4,
          config: {
            goal: "独立把冗长活动通知压缩为一条可执行短句",
            criteria: "删掉客套，保留受众限定、截止时间、动作与入口",
            tools: "不看范例",
            budget: "追加15分钟对照分支（自报）",
            changes: [
              "从冻结件 R1-s2-c1 分叉，改用 /distill 受众正反例对照"
            ]
          },
          cursor: {
            main: "分支完成 B1 独立盲测",
            stack: [],
            pending: null,
            help: "继承 R1-s2-c1 的 T1/T2 帮助记录",
            needs: []
          },
          data: {
            plan: "加 1 组受众对照后独立跑 V1 与 B1",
            actual: "T 2，V 1 独立，B 1 独立盲测通过",
            reserve: "B1 已使用并归档；后续需新情境族",
            samples: [
              "T1 自拟 门卡通知 示范已见",
              "T2 自拟 场次登记 已见，首稿后提示",
              "V1 自拟 候补转正 已见（独立完成）",
              "B1 自拟 设备归还 已见（盲测独立完成）"
            ]
          },
          evidence: {
            baseline: "倾向用「大家」泛化受众以缩短句长",
            log: [
              "1 T2 示范后 首稿保留时间渠道选项，但把受众扩大成大家",
              "2 T2 提示后 第二稿恢复「还没选场次的同学」限定",
              "3 V1 独立 保留受众限定、八点截止、确认动作与小程序入口",
              "4 B1 独立 陌生设备归还通知一次保留全部四项执行条件"
            ],
            unknown: []
          },
          strategy: {
            method: "/distill 对照后撤助验收",
            reason: "Step 3 与 Step 4 在不同情境族均无提示满足全部条件",
            expect: "短期目标收敛；隔周可用 /replay 检查保持情况",
            next: "已达标，等待用户决定是否开启隔周 /replay"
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
    },
    opd: {
      id: "opd",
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
        }
      ]
    }
  };

  global.CD_DEMO = DEMO_SETS;
})(window);
