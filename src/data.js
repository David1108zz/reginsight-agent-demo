(function () {
  window.RegInsightData = {
    demoPrompt:
      "请分析《商业银行资产托管业务监管要求》对我行托管业务制度的影响，并结合近三年监管处罚案例提示重点整改方向。",
    modules: [
      {
        id: "regulations",
        title: "外规中心",
        description: "发现、归集与解读监管文件",
        icon: "file-search",
        tint: "blue",
        route: "regulations"
      },
      {
        id: "policies",
        title: "内部制度中心",
        description: "管理制度、条款、版本与标签",
        icon: "book-open",
        tint: "green",
        route: "policies"
      },
      {
        id: "penalties",
        title: "监管处罚",
        description: "汇总处罚案例，分析风险趋势",
        icon: "scale",
        tint: "rose",
        route: "penalties"
      },
      {
        id: "gap-analysis",
        title: "差异分析",
        description: "外规与内规逐条映射，识别 Gap",
        icon: "git-compare",
        tint: "violet",
        route: "gap"
      },
      {
        id: "tasks",
        title: "监管内化任务",
        description: "跟踪识别、解读、映射、整改闭环",
        icon: "workflow",
        tint: "cyan",
        route: "tasks"
      },
      {
        id: "artifacts",
        title: "交付物中心",
        description: "生成报告、矩阵、整改清单和制度草案",
        icon: "file-text",
        tint: "amber",
        route: "artifacts"
      }
    ],
    recommendedQuestions: [
      "分析托管业务监管要求对我行制度的影响",
      "识别这份监管文件中的关键义务",
      "查看近三年托管相关监管处罚趋势",
      "生成外规-内规差异分析报告"
    ],
    models: ["GPT-4.1", "GPT-4.1 mini", "RegInsight 专家模型"],
    historyGroups: [
      {
        label: "今天",
        items: ["托管业务监管影响分析", "系统留痕整改建议", "高风险 Gap 任务派发"]
      },
      {
        label: "本周",
        items: ["监管处罚案例启示", "制度修订条款草案", "管理层演示报告包"]
      }
    ],
    loop: {
      title: "托管业务监管内化闭环",
      businessDomain: "银行托管业务",
      currentRegulationId: "REG-2026-001",
      currentRegulation: "商业银行资产托管业务监管要求",
      policyScope: "4 份核心制度",
      highRiskGapIds: ["GAP-006", "GAP-009"],
      penaltyThemes: ["操作留痕", "资产隔离", "证据留存"],
      deliveryGoal: "整改建议方案、责任分解表、制度修订草案和管理层报告包",
      stages: [
        { id: "identify", label: "外规识别", route: "regulations", status: "已完成" },
        { id: "benchmark", label: "制度对标", route: "policies", status: "已完成" },
        { id: "gap", label: "Gap 分析", route: "gap", status: "已完成" },
        { id: "remediate", label: "整改建议", route: "tasks", status: "进行中" },
        { id: "deliver", label: "报告/报表输出", route: "artifacts", status: "待生成" }
      ]
    },
    moduleQuestions: {
      regulations: [
        "这份外规新增了哪些托管业务义务？",
        "哪些条款涉及系统留痕和证据保存？",
        "资产隔离要求应如何落到制度条款？"
      ],
      policies: [
        "哪些内部制度覆盖托管资产隔离？",
        "日志保存期限在哪些制度里缺口最大？",
        "帮我找出需要修订的制度条款"
      ],
      penalties: [
        "近三年托管相关处罚主要集中在哪些问题？",
        "找出与操作留痕相关的典型案例",
        "这些处罚对制度修订有什么启示？"
      ],
      tasks: [
        "今天应该优先推进哪几个整改任务？",
        "哪些任务需要合规和科技共同处理？",
        "生成一段管理层汇报口径"
      ],
      artifacts: [
        "我需要给管理层看哪些交付物？",
        "哪些交付物适合进入项目周会？",
        "生成制度修订草案后还要补什么材料？"
      ]
    },
    remediationDimensions: [
      {
        id: "policy",
        name: "制度",
        summary: "修订托管业务管理办法，新增适用范围、资产隔离证据和日志留存条款。",
        owner: "合规部 / 托管业务部",
        control: "制度修订草案、条款新旧对照、法律合规复核"
      },
      {
        id: "process",
        name: "流程",
        summary: "补充异常交易复核 SOP、接口异常升级路径和月度抽检闭环。",
        owner: "托管业务部 / 运营管理部",
        control: "复核表、签收记录、整改验证台账"
      },
      {
        id: "system",
        name: "系统",
        summary: "新增关键日志字段、接口调用台账、查询审批和预警规则。",
        owner: "信息科技部",
        control: "字段清单、系统改造影响评估、抽检报表"
      },
      {
        id: "control",
        name: "控制点",
        summary: "设置 C-NEW-012 预防性控制与 C-NEW-013 检测性控制。",
        owner: "合规部 / 内控管理部",
        control: "KCP 编号、控制描述、测试频率和验收标准"
      }
    ],
    deliveryPackage: {
      id: "PKG-001",
      title: "托管业务监管内化整改交付包",
      generatedAt: "演示生成",
      status: "待生成",
      items: [
        {
          id: "PKG-REPORT",
          title: "整改建议综合报告",
          type: "报告",
          source: "整改落地",
          reviewStatus: "待审阅",
          preview:
            "报告汇总外规识别、制度对标、Gap 分析、处罚启示和四维整改方案，适合管理层汇报。"
        },
        {
          id: "PKG-MATRIX",
          title: "外规-内规映射矩阵",
          type: "报表",
          source: "制度对标",
          reviewStatus: "待确认",
          preview:
            "矩阵展示监管义务、匹配制度条款、置信度、满足度、风险等级和复核状态。"
        },
        {
          id: "PKG-ACTION",
          title: "整改行动清单 / 责任分解表",
          type: "表格",
          source: "整改建议",
          reviewStatus: "待责任确认",
          preview:
            "清单拆解责任部门、优先级、截止时间、交付物、验收标准和当前状态。"
        },
        {
          id: "PKG-DRAFT",
          title: "制度修订条款草案",
          type: "草案",
          source: "制度生成",
          reviewStatus: "法律合规复核",
          preview:
            "草案包含新增条款、修订后条款、外规依据和人工复核提醒。"
        },
        {
          id: "PKG-BRIEF",
          title: "监管处罚案例启示简报",
          type: "简报",
          source: "监管处罚",
          reviewStatus: "已生成",
          preview:
            "简报提炼近三年操作留痕、资产隔离和证据归档处罚案例对制度修订的启示。"
        }
      ]
    },
    skills: [
      {
        id: "skill-recognition",
        title: "监管识别",
        status: "已完成",
        summary: "识别为托管业务专项监管文件，来源可信度高。",
        output: "适用对象包括商业银行、托管业务部门、运营管理部门、信息科技部门。",
        details:
          "完成外规范围识别、版本确认和业务域归类，锁定托管业务与数据留痕交叉主题。"
      },
      {
        id: "skill-interpretation",
        title: "监管解读",
        status: "已完成",
        summary: "拆解出 12 项监管义务，覆盖资产隔离、关联交易、系统留痕等主题。",
        output: "监管意图是将托管风险从文本制度推进到流程控制、系统留痕和证据闭环。",
        details:
          "形成 12 条义务清单，并按制度、流程、系统、证据四层标记需要人工复核的敏感点。"
      },
      {
        id: "skill-mapping",
        title: "制度映射",
        status: "已完成",
        summary: "命中 3 份内部制度，形成 9 条映射，5 条待复核。",
        output: "低置信度项集中在异常交易复核、接口调用记录和日志保存期限。",
        details:
          "映射结果覆盖托管业务管理办法、关联交易细则、系统操作规程，保留高风险 Gap 的直接跳转。"
      },
      {
        id: "skill-gap",
        title: "Gap 分析",
        status: "已完成",
        summary: "发现 6 项 Gap，其中 2 项为高风险。",
        output: "高风险 Gap 为适用范围不足、系统留痕证据不完整。",
        details:
          "每个 Gap 都绑定相关处罚标签与案例，支持从条款树、映射矩阵和处罚页之间联动演示。"
      },
      {
        id: "skill-remediation",
        title: "整改落地",
        status: "已生成建议草案",
        summary: "生成制度、流程、系统、控制点四维整改动作。",
        output: "建议优先补充适用范围、异常操作日志、接口调用记录和月度抽检机制。",
        details:
          "可生成制度修订条款、Gap 报告、整改行动清单与处罚启示简报，均标注演示数据和人工复核提醒。"
      }
    ],
    regulations: [
      {
        id: "REG-2026-001",
        title: "商业银行资产托管业务监管要求",
        issuer: "国家金融监督管理总局",
        publishDate: "2026-06-18",
        effectiveDate: "2026-09-01",
        status: "待内化",
        impact: "高",
        owner: "托管业务部",
        themes: ["托管业务", "资产隔离", "关联交易", "数据留痕", "内部控制"],
        summary:
          "要求商业银行强化托管资产隔离、关联交易识别、系统日志留存、外包接口管理和整改闭环。",
        clauses: [
          {
            id: "R-001",
            title: "建立托管资产隔离机制",
            category: "资产隔离",
            text: "商业银行应建立托管资产与自有资产、其他客户资产之间的隔离管理机制。",
            interpretation:
              "监管重点不是只写资产隔离原则，而是要求账户、核算、对账、异常处理均能形成可检查证据。",
            riskSignal: "若制度只覆盖账户开立，未覆盖异常交易复核和对账抽检，容易形成高风险 Gap。",
            suggestedActions: ["补充适用范围", "建立隔离检查台账", "绑定月度抽检证据"],
            keywords: ["资产隔离", "账户", "对账", "控制证据"]
          },
          {
            id: "R-003",
            title: "保留关键操作日志",
            category: "系统留痕",
            text: "托管业务系统应保留关键操作日志、授权记录和异常处理记录。",
            interpretation:
              "需要将日志留存从技术运维要求转化为业务可追溯、合规可抽检、整改可验证的制度义务。",
            riskSignal: "日志字段、保存期限、查询审批和异常处理记录不完整时，处罚关联度较高。",
            suggestedActions: ["定义日志字段", "明确保存期限", "新增异常处理记录模板"],
            keywords: ["日志", "留痕", "授权记录", "异常处理"]
          },
          {
            id: "R-007",
            title: "细化关联交易场景",
            category: "关联交易",
            text: "应建立托管业务下关联交易场景清单，覆盖识别、升级审批和回避要求。",
            interpretation:
              "监管关注关联交易识别是否进入实际业务场景，而不是停留在通用关联方管理制度。",
            riskSignal: "缺少托管专属场景清单会导致审批链路和回避证据不足。",
            suggestedActions: ["建立场景清单", "补充升级审批", "固化回避说明"],
            keywords: ["关联交易", "审批", "利益冲突", "回避"]
          }
        ]
      },
      {
        id: "REG-2025-017",
        title: "银行业金融机构数据安全管理指引",
        issuer: "国家金融监督管理总局",
        publishDate: "2025-12-03",
        effectiveDate: "2026-03-01",
        status: "已解读",
        impact: "中",
        owner: "信息科技部",
        themes: ["数据安全", "权限管理", "日志留存", "外包接口"],
        summary:
          "强调重要数据识别、权限最小化、外部接口管控和安全事件留痕。",
        clauses: [
          {
            id: "D-004",
            title: "重要数据访问留痕",
            category: "数据安全",
            text: "重要数据查询、下载、导出和接口调用应保留访问记录并纳入定期审查。",
            interpretation:
              "托管业务涉及客户资产与交易信息，重要数据访问记录需要同时满足科技审计和业务复核要求。",
            riskSignal: "仅有系统日志但没有业务复核结论时，监管检查中解释力不足。",
            suggestedActions: ["标记重要数据", "接入日志审计", "形成复核结论"],
            keywords: ["数据安全", "接口", "日志", "权限"]
          }
        ]
      },
      {
        id: "REG-2025-009",
        title: "商业银行外包风险管理办法",
        issuer: "国家金融监督管理总局",
        publishDate: "2025-07-28",
        effectiveDate: "2025-10-01",
        status: "映射中",
        impact: "中",
        owner: "运营管理部",
        themes: ["外包管理", "供应商", "接口调用", "责任边界"],
        summary:
          "要求银行明确外包活动责任边界、权限控制、持续监测和退出安排。",
        clauses: [
          {
            id: "O-002",
            title: "外包接口调用台账",
            category: "外包管理",
            text: "涉及客户信息或业务指令的外包接口，应建立调用台账、异常告警和复核机制。",
            interpretation:
              "托管业务外包接口不只归科技管理，也需要托管业务部门确认调用场景和异常处理闭环。",
            riskSignal: "供应商权限、接口失败重试和异常告警没有统一台账时，整改成本较高。",
            suggestedActions: ["补齐接口台账字段", "设置异常升级", "月度抽查供应商权限"],
            keywords: ["外包", "接口", "供应商", "异常告警"]
          }
        ]
      }
    ],
    obligations: [
      {
        id: "R-001",
        title: "建立托管资产隔离机制",
        requirement: "商业银行应建立托管资产与自有资产、其他客户资产之间的隔离管理机制。"
      },
      {
        id: "R-002",
        title: "识别关联交易与利益冲突",
        requirement: "对涉及关联方、利益冲突或重大异常交易的托管业务，应建立识别、审批和留痕机制。"
      },
      {
        id: "R-003",
        title: "保留关键操作日志",
        requirement: "托管业务系统应保留关键操作日志、授权记录和异常处理记录。"
      },
      {
        id: "R-004",
        title: "明确日志保存期限",
        requirement: "关键日志和异常处理记录应明确最短保存期限，并可追溯查询。"
      },
      {
        id: "R-005",
        title: "留存接口调用记录",
        requirement: "涉及托管业务的外包接口和内部系统调用应留存完整调用记录。"
      },
      {
        id: "R-006",
        title: "建立异常交易复核",
        requirement: "重大异常交易应设置独立复核节点，并留存复核结论。"
      },
      {
        id: "R-007",
        title: "细化关联交易场景",
        requirement: "应建立托管业务下关联交易场景清单，覆盖识别、升级审批和回避要求。"
      },
      {
        id: "R-008",
        title: "明确外包管理责任",
        requirement: "外包服务提供方涉及托管业务时，应明确责任边界、权限控制和检查机制。"
      },
      {
        id: "R-009",
        title: "保留授权审批证据",
        requirement: "关键操作、权限变更和例外处理应保留授权审批证据。"
      },
      {
        id: "R-010",
        title: "建立月度抽检机制",
        requirement: "应定期抽检日志、复核记录和接口运行情况，形成闭环整改。"
      },
      {
        id: "R-011",
        title: "归档监管整改证据",
        requirement: "对监管检查发现问题的整改，应归档措施、责任人和验证证据。"
      },
      {
        id: "R-012",
        title: "覆盖跨部门协同",
        requirement: "托管、合规、运营、科技等部门在监管内化中应形成清晰的协同分工。"
      }
    ],
    policies: [
      {
        id: "POL-001",
        title: "托管业务管理办法",
        owner: "托管业务部",
        version: "V3.2",
        status: "需修订",
        effectiveDate: "2025-01-01",
        coverage: 72,
        tags: ["账户管理", "资产核算", "指令处理", "信息披露"],
        gaps: 3,
        clauses: [
          {
            id: "POL-001-2.4",
            title: "资产隔离管理",
            text: "托管资产应独立建账、独立核算，并与本行自有资产和其他客户资产区分管理。",
            matchedRegulations: ["R-001"],
            gap: "未覆盖异常交易复核和隔离证据台账。",
            nextAction: "补充隔离检查证据、抽检频率和责任部门。"
          },
          {
            id: "POL-001-5.6",
            title: "异常交易处理",
            text: "对重大异常交易由业务经办、复核和负责人进行处理确认。",
            matchedRegulations: ["R-006"],
            gap: "复核节点存在，但缺少独立复核结论与证据模板。",
            nextAction: "新增异常交易复核表和系统留痕要求。"
          }
        ]
      },
      {
        id: "POL-002",
        title: "关联交易与利益冲突管理细则",
        owner: "合规部",
        version: "V2.4",
        status: "部分覆盖",
        effectiveDate: "2024-08-15",
        coverage: 68,
        tags: ["关联方识别", "审批流程", "交易回避"],
        gaps: 2,
        clauses: [
          {
            id: "POL-002-3.1",
            title: "关联交易识别",
            text: "业务部门应识别关联方交易并提交合规部门复核。",
            matchedRegulations: ["R-002", "R-007"],
            gap: "缺少托管业务专属场景清单。",
            nextAction: "沉淀托管合同、估值、清算、外包场景下的关联交易识别规则。"
          },
          {
            id: "POL-002-3.4",
            title: "回避与升级审批",
            text: "涉及利益冲突的业务应进行回避说明并按权限升级审批。",
            matchedRegulations: ["R-007"],
            gap: "审批材料未明确留存口径。",
            nextAction: "增加回避说明、审批附件和归档模板。"
          }
        ]
      },
      {
        id: "POL-003",
        title: "托管业务数据安全与系统操作规程",
        owner: "信息科技部",
        version: "V1.8",
        status: "需修订",
        effectiveDate: "2025-04-20",
        coverage: 61,
        tags: ["权限管理", "日志留存", "接口管理", "异常处理"],
        gaps: 1,
        clauses: [
          {
            id: "POL-003-4.2",
            title: "系统操作日志",
            text: "系统应记录用户登录、权限变更、关键操作和异常操作记录。",
            matchedRegulations: ["R-003", "R-009"],
            gap: "日志字段较完整，但保存期限和月度抽检机制不清晰。",
            nextAction: "明确最短保存期限、查询审批和抽检报告模板。"
          },
          {
            id: "POL-003-5.1",
            title: "接口运行管理",
            text: "外部接口异常应由科技部门记录并通知业务部门处理。",
            matchedRegulations: ["R-005", "R-008"],
            gap: "未细化接口调用主体、失败重试和供应商权限记录。",
            nextAction: "建立接口调用台账和异常闭环看板。"
          }
        ]
      },
      {
        id: "POL-004",
        title: "监管检查整改闭环管理办法",
        owner: "合规部",
        version: "V1.5",
        status: "待映射",
        effectiveDate: "2025-09-01",
        coverage: 54,
        tags: ["整改闭环", "证据归档", "责任分解", "验证复核"],
        gaps: 2,
        clauses: [
          {
            id: "POL-004-2.3",
            title: "整改证据归档",
            text: "整改责任部门应提交措施、完成证明和复核意见。",
            matchedRegulations: ["R-010", "R-011", "R-012"],
            gap: "缺少托管场景下的统一证据包和跨部门签收规则。",
            nextAction: "补充整改证据包模板、RACI 和升级路径。"
          }
        ]
      }
    ],
    mappings: [
      {
        id: "MAP-001",
        regulationClause: "R-001",
        requirement: "托管资产应与自有资产和其他客户资产隔离",
        policy: "《托管业务管理办法》第 2.4 条",
        confidence: 86,
        satisfaction: "满足",
        risk: "低",
        review: "已确认",
        gapId: "GAP-006"
      },
      {
        id: "MAP-002",
        regulationClause: "R-002",
        requirement: "关联方交易应建立识别、审批和留痕机制",
        policy: "《关联交易与利益冲突管理细则》第 3.1 条",
        confidence: 68,
        satisfaction: "部分满足",
        risk: "中",
        review: "待复核",
        gapId: "GAP-011"
      },
      {
        id: "MAP-003",
        regulationClause: "R-003",
        requirement: "系统应保留关键操作日志、授权记录和异常处理记录",
        policy: "《托管业务数据安全与系统操作规程》第 4.2 条",
        confidence: 72,
        satisfaction: "部分满足",
        risk: "高",
        review: "待复核",
        gapId: "GAP-009"
      },
      {
        id: "MAP-004",
        regulationClause: "R-004",
        requirement: "关键日志应明确保存期限并可追溯查询",
        policy: "《托管业务数据安全与系统操作规程》第 4.4 条",
        confidence: 61,
        satisfaction: "部分满足",
        risk: "中",
        review: "待复核",
        gapId: "GAP-009"
      },
      {
        id: "MAP-005",
        regulationClause: "R-005",
        requirement: "外包接口和内部调用应留存完整调用记录",
        policy: "《托管业务数据安全与系统操作规程》第 5.1 条",
        confidence: 64,
        satisfaction: "部分满足",
        risk: "中",
        review: "待复核",
        gapId: "GAP-008"
      },
      {
        id: "MAP-006",
        regulationClause: "R-006",
        requirement: "重大异常交易应设置独立复核节点并保留证据",
        policy: "《托管业务管理办法》第 5.6 条",
        confidence: 58,
        satisfaction: "未满足",
        risk: "高",
        review: "待复核",
        gapId: "GAP-006"
      },
      {
        id: "MAP-007",
        regulationClause: "R-007",
        requirement: "建立托管业务关联交易场景清单和回避要求",
        policy: "《关联交易与利益冲突管理细则》第 3.4 条",
        confidence: 66,
        satisfaction: "部分满足",
        risk: "中",
        review: "待复核",
        gapId: "GAP-011"
      },
      {
        id: "MAP-008",
        regulationClause: "R-009",
        requirement: "关键操作、权限变更和例外处理应留存授权审批证据",
        policy: "《托管业务数据安全与系统操作规程》第 4.6 条",
        confidence: 63,
        satisfaction: "部分满足",
        risk: "高",
        review: "待复核",
        gapId: "GAP-009"
      },
      {
        id: "MAP-009",
        regulationClause: "R-012",
        requirement: "托管、合规、运营、科技等部门应形成清晰协同分工",
        policy: "《托管业务管理办法》第 1.6 条",
        confidence: 71,
        satisfaction: "部分满足",
        risk: "中",
        review: "已确认",
        gapId: "GAP-012"
      }
    ],
    gaps: [
      {
        id: "GAP-006",
        title: "适用范围不足",
        risk: "高",
        satisfaction: "部分满足",
        description:
          "现行制度覆盖托管账户和资产核算流程，但对异常交易复核、外包接口协同和资产隔离证据覆盖不足。",
        remediation:
          "补充适用范围条款，明确责任部门、控制动作和资产隔离检查证据要求。",
        relatedPenaltyIds: ["PEN-2024-032", "PEN-2026-004"],
        primaryPenaltyTag: "资产隔离"
      },
      {
        id: "GAP-008",
        title: "接口调用记录颗粒度不足",
        risk: "中",
        satisfaction: "部分满足",
        description:
          "制度要求保留接口运行记录，但未细化外包接口失败重试、调用主体和异常告警记录。",
        remediation:
          "补充接口调用台账字段、失败告警闭环和月度抽查要求。",
        relatedPenaltyIds: ["PEN-2025-041"],
        primaryPenaltyTag: "外包管理"
      },
      {
        id: "GAP-009",
        title: "系统留痕证据不完整",
        risk: "高",
        satisfaction: "部分满足",
        description:
          "制度已有日志留存要求，但未明确异常处理记录、接口调用记录和日志保存期限。",
        remediation:
          "补充异常操作和接口调用记录留存要求，建立月度抽检机制。",
        relatedPenaltyIds: ["PEN-2025-018", "PEN-2025-027"],
        primaryPenaltyTag: "操作留痕"
      },
      {
        id: "GAP-011",
        title: "关联交易审批链路描述不足",
        risk: "中",
        satisfaction: "部分满足",
        description:
          "关联交易审批要求已有原则性规定，但未细化托管业务下的特殊场景。",
        remediation: "补充托管业务关联交易场景清单和审批证据要求。",
        relatedPenaltyIds: ["PEN-2023-011"],
        primaryPenaltyTag: "关联交易"
      },
      {
        id: "GAP-012",
        title: "跨部门协同职责不清",
        risk: "中",
        satisfaction: "部分满足",
        description:
          "托管、合规、运营和科技部门在问题整改、证据归档和例外审批上的协同边界不够清晰。",
        remediation: "建立跨部门协同 RACI 和整改升级路径。",
        relatedPenaltyIds: ["PEN-2024-019"],
        primaryPenaltyTag: "证据留存"
      },
      {
        id: "GAP-013",
        title: "整改验证材料归档不足",
        risk: "低",
        satisfaction: "部分满足",
        description:
          "整改措施已有责任分工，但缺少验证完成后的归档模板和复核证据。",
        remediation: "建立整改验证清单和统一归档模板。",
        relatedPenaltyIds: ["PEN-2024-019"],
        primaryPenaltyTag: "证据留存"
      }
    ],
    penaltySummary: {
      totalCases: 38,
      totalAmount: 2860,
      highFrequencyThemes: ["操作留痕", "资产隔离", "关联交易", "外包管理", "数据安全", "证据归档"],
      relatedHighRiskGaps: 4,
      averageRemediationDays: 45
    },
    penalties: [
      {
        id: "PEN-2025-018",
        institution: "某商业银行分行",
        regulator: "国家金融监督管理总局某地监管局",
        region: "华东",
        date: "2025-11-12",
        amount: 180,
        business: "托管业务",
        violation: "内控管理不到位、系统留痕不足",
        tags: ["操作留痕", "异常交易复核", "证据留存"],
        relatedGaps: ["GAP-009"],
        insight: "制度中已有原则性要求，但系统控制和证据留存不足。",
        details: "监管检查指出异常交易复核与授权记录未形成统一留痕，整改周期 52 天。"
      },
      {
        id: "PEN-2025-027",
        institution: "某全国性股份制银行",
        regulator: "国家金融监督管理总局派出机构",
        region: "华南",
        date: "2025-08-08",
        amount: 220,
        business: "托管业务",
        violation: "关键日志保存期限不明确，异常处理记录缺失",
        tags: ["操作留痕", "数据安全", "证据留存"],
        relatedGaps: ["GAP-009"],
        insight: "日志保存期限和查询闭环缺失会直接影响检查穿透。",
        details: "处罚意见要求补齐系统日志期限、查询审批台账和月度抽检记录。"
      },
      {
        id: "PEN-2024-032",
        institution: "某股份制银行托管中心",
        regulator: "国家金融监督管理总局派出机构",
        region: "华南",
        date: "2024-08-21",
        amount: 260,
        business: "托管业务",
        violation: "托管资产隔离管理不到位",
        tags: ["资产隔离", "账户管理", "控制证据"],
        relatedGaps: ["GAP-006"],
        insight: "账户边界和检查证据不足会放大托管业务检查风险。",
        details: "重点问题集中在资产与自有账户边界说明缺失、对账抽检证据不完整。"
      },
      {
        id: "PEN-2026-004",
        institution: "某城市商业银行托管部",
        regulator: "地方金融监管局",
        region: "华北",
        date: "2026-02-14",
        amount: 150,
        business: "托管业务",
        violation: "异常交易复核和资产隔离证据不足",
        tags: ["资产隔离", "异常交易复核", "控制证据"],
        relatedGaps: ["GAP-006"],
        insight: "适用范围只写到制度原则，未落到复核动作与证据模板。",
        details: "监管要求新增异常交易复核节点和资产隔离证据台账。"
      },
      {
        id: "PEN-2023-011",
        institution: "某城市商业银行",
        regulator: "地方金融监管局",
        region: "华北",
        date: "2023-05-09",
        amount: 95,
        business: "托管业务",
        violation: "关联交易识别和审批不充分",
        tags: ["关联交易", "审批链路", "利益冲突"],
        relatedGaps: ["GAP-011"],
        insight: "关联交易管理需要从制度原则延伸到业务场景清单。",
        details: "处罚意见要求补齐关联交易场景库、回避说明和审批证据。"
      },
      {
        id: "PEN-2025-041",
        institution: "某大型商业银行科技中心",
        regulator: "国家金融监督管理总局某地监管局",
        region: "华东",
        date: "2025-12-02",
        amount: 130,
        business: "托管业务",
        violation: "外包接口异常告警和调用台账不完整",
        tags: ["外包管理", "数据安全", "证据留存"],
        relatedGaps: ["GAP-008"],
        insight: "接口调用记录需要贯穿供应商、业务系统和复核流程。",
        details: "监管要求补建接口异常闭环和供应商权限审批台账。"
      },
      {
        id: "PEN-2024-019",
        institution: "某商业银行总行运营管理部",
        regulator: "国家金融监督管理总局派出机构",
        region: "西南",
        date: "2024-04-26",
        amount: 118,
        business: "托管业务",
        violation: "整改验证材料归档不完整",
        tags: ["证据留存", "整改闭环", "跨部门协同"],
        relatedGaps: ["GAP-012", "GAP-013"],
        insight: "整改验证缺少统一模板时，跨部门交接容易失真。",
        details: "整改完成后缺少统一归档模板和验证签收记录。"
      }
    ],
    tasks: [
      {
        id: "TASK-001",
        title: "外规识别与适用性确认",
        phase: "监管识别",
        owner: "合规部",
        status: "已完成",
        dueDate: "2026-07-10",
        progress: 100,
        priority: "高",
        output: "已确认 REG-2026-001 适用于托管业务、运营管理和信息科技条线。",
        nextAction: "进入义务拆解与内规映射。"
      },
      {
        id: "TASK-002",
        title: "监管义务拆解与标签标注",
        phase: "监管解读",
        owner: "合规部",
        status: "进行中",
        dueDate: "2026-07-12",
        progress: 72,
        priority: "高",
        output: "已拆解 12 项义务，重点标签为资产隔离、操作留痕、关联交易和外包管理。",
        nextAction: "人工复核 R-003、R-006、R-009 三项高敏条款。"
      },
      {
        id: "TASK-003",
        title: "外规-内规映射复核",
        phase: "制度映射",
        owner: "托管业务部",
        status: "待处理",
        dueDate: "2026-07-15",
        progress: 48,
        priority: "高",
        output: "已形成 9 条初始映射，其中 5 条待复核。",
        nextAction: "确认异常交易复核和日志保存期限是否已有制度依据。"
      },
      {
        id: "TASK-004",
        title: "高风险 Gap 整改方案编制",
        phase: "Gap 分析",
        owner: "托管业务部",
        status: "待处理",
        dueDate: "2026-07-18",
        progress: 35,
        priority: "高",
        output: "GAP-006 与 GAP-009 已纳入优先整改清单。",
        nextAction: "输出制度修订条款、控制点和证据模板。"
      },
      {
        id: "TASK-005",
        title: "系统留痕字段与抽检报表确认",
        phase: "整改落地",
        owner: "信息科技部",
        status: "待协同",
        dueDate: "2026-07-22",
        progress: 22,
        priority: "中",
        output: "已识别日志字段、查询审批和接口调用台账缺口。",
        nextAction: "科技、托管、合规三方确认字段口径和抽检频率。"
      },
      {
        id: "TASK-006",
        title: "管理层演示材料生成",
        phase: "整改落地",
        owner: "项目组",
        status: "可生成",
        dueDate: "2026-07-13",
        progress: 80,
        priority: "中",
        output: "可基于当前样例数据生成监管影响摘要、Gap 报告和处罚启示简报。",
        nextAction: "选择交付物并生成演示包。"
      }
    ],
    artifacts: [
      {
        id: "ART-001",
        title: "托管业务监管影响分析摘要",
        type: "Markdown",
        status: "可预览",
        downloadName: "ART-001-托管业务监管影响分析摘要.md",
        previewContent:
          "结论摘要：本次外规影响集中在资产隔离、系统留痕、接口管理和整改闭环四个方向，建议先处理高风险 Gap。"
      },
      {
        id: "ART-002",
        title: "外规-内规条款映射矩阵",
        type: "JSON",
        status: "可下载",
        downloadName: "ART-002-外规内规条款映射矩阵.json",
        previewContent:
          "{\n  \"summary\": \"9 条映射，5 条待复核\",\n  \"highRisk\": [\"MAP-003\", \"MAP-006\", \"MAP-008\"]\n}"
      },
      {
        id: "ART-003",
        title: "托管业务 Gap 分析报告",
        type: "Markdown",
        status: "可预览",
        downloadName: "ART-003-托管业务Gap分析报告.md",
        previewContent:
          "GAP-006 与 GAP-009 为高风险项，分别对应资产隔离和操作留痕主题，建议先落地制度修订条款与抽检机制。"
      },
      {
        id: "ART-004",
        title: "整改行动清单与责任分解",
        type: "TXT",
        status: "可下载",
        downloadName: "ART-004-整改行动清单与责任分解.txt",
        previewContent:
          "1. 托管业务部补充适用范围条款\n2. 信息科技部建立日志留痕抽检\n3. 合规部补充关联交易场景库"
      },
      {
        id: "ART-005",
        title: "制度修订条款草案",
        type: "Markdown",
        status: "可生成",
        downloadName: "ART-005-制度修订条款草案.md",
        previewContent:
          "第一条 为强化托管业务关键操作留痕和资产隔离控制证据，现对制度相关条款补充如下……"
      },
      {
        id: "ART-006",
        title: "监管处罚案例启示简报",
        type: "Markdown",
        status: "可预览",
        downloadName: "ART-006-监管处罚案例启示简报.md",
        previewContent:
          "处罚样例显示，操作留痕不足与资产隔离控制证据不完整是近三年高频问题，应纳入优先整改议程。"
      }
    ]
  };
})();
